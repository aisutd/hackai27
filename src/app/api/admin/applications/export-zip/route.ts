import path from "node:path";
import JSZip from "jszip";
import { NextRequest, NextResponse } from "next/server";
import { db } from "../../../../../../prisma/db";
import { handle, requireRole } from "@/lib/auth";
import { normalizeKey } from "@/lib/admin-applications";
import { getDownloadUrl } from "@/lib/r2";
import { DOWNLOAD_URL_TTL_SECONDS } from "@/lib/resume";

type CollectionLike<TRow> = {
  where: (arg: unknown) => {
    all: () => Promise<TRow[]>;
    first: () => Promise<TRow | null | undefined>;
  };
};

async function fetchByColumnIn<TRow extends Record<string, unknown>>(
  collection: CollectionLike<TRow>,
  column: "id" | "applicationId",
  values: string[],
): Promise<TRow[]> {
  const uniqueValues = [...new Set(values.filter(Boolean))];
  if (uniqueValues.length === 0) return [];

  try {
    return await collection
      .where((model: Record<string, unknown>, tools: Record<string, unknown>) => {
        const inFn =
          (typeof tools?.in === "function" &&
            (tools.in as (col: unknown, vals: string[]) => unknown)) ||
          (typeof tools?.inArray === "function" &&
            (tools.inArray as (col: unknown, vals: string[]) => unknown));
        if (!inFn) throw new Error("NO_IN_HELPER");
        return inFn(model[column], uniqueValues);
      })
      .all();
  } catch {
    // Fallback when callback IN helper is unavailable
  }

  const results = await Promise.all(
    uniqueValues.map((value) => collection.where({ [column]: value }).first()),
  );
  const rows: TRow[] = [];
  for (const row of results) {
    if (row != null) rows.push(row as TRow);
  }
  return rows;
}

function parseBoolParam(raw: string | null): boolean | undefined {
  if (raw === "true") return true;
  if (raw === "false") return false;
  return undefined;
}

function parseCsvSet(raw: string | null): Set<string> {
  if (!raw) return new Set();
  return new Set(
    raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean),
  );
}

function sanitizeSegment(input: string): string {
  return input
    .trim()
    .replace(/[^a-zA-Z0-9_-]+/g, "_")
    .replace(/^_+|_+$/g, "") || "file";
}

function getNestedValue(obj: unknown, path: string): unknown {
  return path.split(".").reduce<unknown>((acc, part) => {
    if (acc && typeof acc === "object" && part in acc) {
      return (acc as Record<string, unknown>)[part];
    }
    return undefined;
  }, obj);
}

function formatCsvCell(value: unknown): string {
  let strVal = "";
  if (value !== null && value !== undefined) {
    if (value instanceof Date) {
      strVal = value.toISOString();
    } else if (typeof value === "boolean") {
      strVal = value ? "Yes" : "No";
    } else if (Array.isArray(value)) {
      strVal = value
        .map((v) =>
          typeof v === "object" && v !== null ? JSON.stringify(v) : String(v),
        )
        .join("; ");
    } else if (typeof value === "object") {
      strVal = JSON.stringify(value);
    } else {
      strVal = String(value);
    }
  }
  const safeVal = /^[=+\-@\t\r]/.test(strVal) ? `'${strVal}` : strVal;
  return `"${safeVal.replace(/"/g, '""')}"`;
}

export async function GET(req: NextRequest) {
  try {
    await handle(async () => {
      await requireRole(["ORGANIZER", "ADMIN"]);
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unauthorized";
    return new NextResponse(message, { status: 401 });
  }

  const sp = req.nextUrl.searchParams;
  const fieldsRaw = sp.get("fields");

  let selectedFields: string[] = [
    "user.firstName",
    "user.lastName",
    "user.email",
    "application.status",
    "application.major",
    "application.graduationYear",
    "application.shareResumeWithSponsors",
    "resumeFile.fileName",
    "zip.resumePath",
  ];

  if (fieldsRaw) {
    try {
      const parsed = JSON.parse(fieldsRaw);
      if (!Array.isArray(parsed) || parsed.length === 0) {
        return new NextResponse("Invalid fields list", { status: 400 });
      }
      selectedFields = parsed.map(String);
    } catch {
      return new NextResponse("Malformed fields JSON", { status: 400 });
    }
  }

  const hackathonId = sp.get("hackathonId")?.trim() || undefined;
  const waveSet = parseCsvSet(sp.get("wave"));
  const statusSet = parseCsvSet(sp.get("status"));
  const matchStatusSet = parseCsvSet(sp.get("matchStatus"));
  const shirtSizeSet = parseCsvSet(sp.get("shirtSize"));
  const mealGroupSet = parseCsvSet(sp.get("mealGroup"));
  const qLower = sp.get("q")?.trim().toLowerCase() || undefined;
  const duplicatesOnly = parseBoolParam(sp.get("duplicatesOnly")) === true;

  const shareResumeWithSponsors = parseBoolParam(sp.get("shareResumeWithSponsors"));
  const lookingForJobs = parseBoolParam(sp.get("lookingForJobs"));
  const isOver18 = parseBoolParam(sp.get("isOver18"));
  const agreedToTerms = parseBoolParam(sp.get("agreedToTerms"));
  const pictureRelease = parseBoolParam(sp.get("pictureRelease"));

  const baseWhere: Record<string, unknown> = {
    ...(hackathonId ? { hackathonId } : {}),
    ...(waveSet.size === 1 ? { submissionWave: [...waveSet][0] } : {}),
    ...(statusSet.size === 1 ? { status: [...statusSet][0] } : {}),
    ...(shirtSizeSet.size === 1 ? { shirtSize: [...shirtSizeSet][0] } : {}),
    ...(mealGroupSet.size === 1 ? { mealGroup: [...mealGroupSet][0] } : {}),
    ...(shareResumeWithSponsors !== undefined ? { shareResumeWithSponsors } : {}),
    ...(lookingForJobs !== undefined ? { lookingForJobs } : {}),
    ...(isOver18 !== undefined ? { isOver18 } : {}),
    ...(agreedToTerms !== undefined ? { agreedToTerms } : {}),
    ...(pictureRelease !== undefined ? { pictureRelease } : {}),
  };

  const rows = await db.orm.public.HackerApplication.where(baseWhere).all();

  const userIds = rows.map((r) => r.userId);
  const appIds = rows.map((r) => r.id);
  const resumeFileIds = rows
    .map((r) => r.resumeFileId)
    .filter((id): id is string => Boolean(id));

  const [users, snapshots, resumeFiles] = await Promise.all([
    fetchByColumnIn(
      db.orm.public.User as unknown as CollectionLike<Record<string, unknown>>,
      "id",
      userIds,
    ),
    fetchByColumnIn(
      db.orm.public.OrgHistorySnapshot as unknown as CollectionLike<Record<string, unknown>>,
      "applicationId",
      appIds,
    ),
    fetchByColumnIn(
      db.orm.public.File as unknown as CollectionLike<Record<string, unknown>>,
      "id",
      resumeFileIds,
    ),
  ]);

  type UserRow = {
    id: string;
    email?: string | null;
    utdEmail?: string | null;
    utdNetId?: string | null;
    phoneNumber?: string | null;
    firstName?: string | null;
    lastName?: string | null;
  };
  type SnapshotRow = {
    applicationId: string;
    matchStatus?: string | null;
    priorityScore?: number | null;
  };
  type FileRow = {
    id: string;
    fileName: string;
    mimeType: string;
    fileSize: number;
    storageKey: string;
  };

  const userById = new Map((users as unknown as UserRow[]).map((u) => [u.id, u]));
  const snapshotByAppId = new Map(
    (snapshots as unknown as SnapshotRow[]).map((s) => [s.applicationId, s]),
  );
  const fileById = new Map((resumeFiles as unknown as FileRow[]).map((f) => [f.id, f]));

  const filtered = rows.filter((app) => {
    if (waveSet.size > 1 && (!app.submissionWave || !waveSet.has(app.submissionWave))) {
      return false;
    }
    if (statusSet.size > 1 && !statusSet.has(app.status)) return false;
    if (shirtSizeSet.size > 1 && (!app.shirtSize || !shirtSizeSet.has(app.shirtSize))) {
      return false;
    }
    if (mealGroupSet.size > 1 && (!app.mealGroup || !mealGroupSet.has(app.mealGroup))) {
      return false;
    }

    const user = userById.get(app.userId);
    const snap = snapshotByAppId.get(app.id);

    if (matchStatusSet.size > 0) {
      const currentMatch = snap?.matchStatus ?? "UNMATCHED";
      if (!matchStatusSet.has(currentMatch)) return false;
    }

    if (qLower) {
      const haystack = [
        user?.email,
        user?.utdEmail,
        user?.utdNetId,
        user?.firstName,
        user?.lastName,
        app.school,
        app.major,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(qLower)) return false;
    }

    return true;
  });

  // Duplicate detection
  const buckets = new Map<string, string[]>();
  for (const app of filtered) {
    const user = userById.get(app.userId);
    const keys = [
      normalizeKey(user?.email) && `email:${normalizeKey(user?.email)}`,
      normalizeKey(user?.utdNetId) && `netid:${normalizeKey(user?.utdNetId)}`,
      normalizeKey(user?.utdEmail) && `utdEmail:${normalizeKey(user?.utdEmail)}`,
      normalizeKey(user?.phoneNumber) && `phone:${normalizeKey(user?.phoneNumber)}`,
    ].filter((k): k is string => Boolean(k));
    for (const key of keys) {
      const ids = buckets.get(key) ?? [];
      ids.push(app.id);
      buckets.set(key, ids);
    }
  }
  const dupIds = new Set<string>();
  for (const ids of buckets.values()) {
    const unique = [...new Set(ids)];
    if (unique.length > 1) unique.forEach((id) => dupIds.add(id));
  }

  const entries = filtered
    .filter((app) => (duplicatesOnly ? dupIds.has(app.id) : true))
    .map((app) => ({
      app,
      user: userById.get(app.userId) ?? null,
      orgHistory: snapshotByAppId.get(app.id) ?? null,
      resumeFile: app.resumeFileId ? (fileById.get(app.resumeFileId) ?? null) : null,
    }));

  const zip = new JSZip();
  const resumesFolder = zip.folder("resumes")!;
  const usedPaths = new Set<string>();
  const zipPathByAppId = new Map<string, string>();
  const skippedFiles: Array<{ applicationId: string; fileName?: string; reason: string }> = [];

  let includedResumes = 0;

  // Fetch & pack resumes in bounded batches to avoid overwhelming R2 / memory
  const CONCURRENCY = 6;
  for (let i = 0; i < entries.length; i += CONCURRENCY) {
    const batch = entries.slice(i, i + CONCURRENCY);

    await Promise.all(
      batch.map(async ({ app, user, resumeFile }) => {
        if (!app.shareResumeWithSponsors) {
          skippedFiles.push({
            applicationId: app.id,
            fileName: resumeFile?.fileName,
            reason: "No resume-sharing consent",
          });
          return;
        }
        if (!resumeFile?.storageKey) {
          skippedFiles.push({
            applicationId: app.id,
            reason: "No resume file attached",
          });
          return;
        }

        const signedUrl = await getDownloadUrl(
          resumeFile.storageKey,
          DOWNLOAD_URL_TTL_SECONDS,
          resumeFile.fileName,
        );
        if (!signedUrl) {
          skippedFiles.push({
            applicationId: app.id,
            fileName: resumeFile.fileName,
            reason: "Failed to sign R2 download URL",
          });
          return;
        }

        const res = await fetch(signedUrl);
        if (!res.ok) {
          skippedFiles.push({
            applicationId: app.id,
            fileName: resumeFile.fileName,
            reason: `R2 fetch failed (${res.status})`,
          });
          return;
        }

        const arrayBuffer = await res.arrayBuffer();
        const ext =
          path.extname(resumeFile.fileName) ||
          (resumeFile.mimeType === "application/pdf" ? ".pdf" : ".bin");
        const baseName = `${sanitizeSegment(user?.lastName || "Applicant")}_${sanitizeSegment(
          user?.firstName || "User",
        )}_${sanitizeSegment(app.id.slice(-6))}`;

        let candidate = `${baseName}${ext}`;
        let n = 2;
        while (usedPaths.has(candidate.toLowerCase())) {
          candidate = `${baseName}_${n}${ext}`;
          n += 1;
        }
        usedPaths.add(candidate.toLowerCase());

        resumesFolder.file(candidate, arrayBuffer);
        zipPathByAppId.set(app.id, `resumes/${candidate}`);
        includedResumes += 1;
      }),
    );
  }

  // Build CSV manifest (never exposing storageKey by default)
  const fieldsForCsv = selectedFields.filter((f) => f !== "resumeFile.storageKey");
  if (!fieldsForCsv.includes("zip.resumePath")) {
    fieldsForCsv.push("zip.resumePath");
  }

  const csvRows = [
    fieldsForCsv.map((f) => formatCsvCell(f)).join(","),
    ...entries.map(({ app, user, orgHistory, resumeFile }) =>
      fieldsForCsv
        .map((fieldKey) => {
          if (fieldKey === "zip.resumePath") {
            return formatCsvCell(zipPathByAppId.get(app.id) ?? "");
          }
          if (fieldKey.startsWith("application.")) {
            return formatCsvCell(getNestedValue(app, fieldKey.replace(/^application\./, "")));
          }
          if (fieldKey.startsWith("user.")) {
            return formatCsvCell(getNestedValue(user, fieldKey.replace(/^user\./, "")));
          }
          if (fieldKey.startsWith("resumeFile.")) {
            return formatCsvCell(getNestedValue(resumeFile, fieldKey.replace(/^resumeFile\./, "")));
          }
          if (fieldKey.startsWith("orgHistory.")) {
            return formatCsvCell(getNestedValue(orgHistory, fieldKey.replace(/^orgHistory\./, "")));
          }
          return formatCsvCell(getNestedValue(app, fieldKey));
        })
        .join(","),
    ),
  ];

  zip.file("applications.csv", csvRows.join("\n"));
  zip.file(
    "export-manifest.json",
    JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        totalApplications: entries.length,
        includedResumes,
        skippedCount: skippedFiles.length,
        skippedFiles,
      },
      null,
      2,
    ),
  );

  const zipBytes = await zip.generateAsync({ type: "uint8array" });
  const dateStr = new Date().toISOString().split("T")[0];
  const customBase = sp.get("filename")?.replace(/[^a-z0-9_-]/gi, "_");
  const filename = `${customBase || "sponsor_resumes_export"}_${dateStr}.zip`;

  return new NextResponse(Buffer.from(zipBytes), {
    status: 200,
    headers: {
      "Content-Type": "application/zip",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}