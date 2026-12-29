import { NextRequest, NextResponse } from "next/server";
import { db } from "../../../../../../prisma/db";
import { handle, requireRole } from "@/lib/auth";
import { normalizeKey } from "@/lib/admin-applications";

type CollectionLike<TRow> = {
  where: (arg: unknown) => {
    all: () => Promise<TRow[]>;
    first: () => Promise<TRow | null | undefined>;
  };
};

const FIELD_LABELS: Record<string, string> = {
  // Application core
  "application.id": "Application ID",
  "application.hackathonId": "Hackathon ID",
  "application.status": "Status",
  "application.submissionWave": "Submission Wave",
  "application.qrToken": "QR Token",
  "application.submittedAt": "Submitted At",
  "application.confirmedAt": "Confirmed At",
  "application.decidedAt": "Decided At",
  "application.createdAt": "Created At",
  "application.updatedAt": "Updated At",

  // Academic & recruiting
  "application.school": "School",
  "application.major": "Major",
  "application.year": "Year",
  "application.graduationYear": "Graduation Year",
  "application.levelOfStudy": "Level of Study",
  "application.lookingForJobs": "Looking For Jobs",
  "application.githubUrl": "GitHub URL",
  "application.linkedinUrl": "LinkedIn URL",
  "application.portfolioUrl": "Portfolio URL",
  "application.resumeFileId": "Resume File ID",

  // Resume file
  "resumeFile.fileName": "Resume File Name",
  "resumeFile.mimeType": "Resume MIME Type",
  "resumeFile.fileSize": "Resume File Size",
  "resumeFile.storageKey": "Resume Storage Key",

  // Compliance & logistics
  "application.isOver18": "Over 18",
  "application.agreedToTerms": "Agreed To Terms",
  "application.shareResumeWithSponsors": "Share Resume With Sponsors",
  "application.pictureRelease": "Picture Release",
  "application.shirtSize": "Shirt Size",
  "application.dietaryRestrictions": "Dietary Restrictions",
  "application.dietaryNotes": "Dietary Notes",
  "application.emergencyContactName": "Emergency Contact Name",
  "application.emergencyContactPhone": "Emergency Contact Phone",
  "application.mealGroup": "Meal Group",

  // Demographics
  "application.gender": "Gender",
  "application.race": "Race",

  // User
  "user.id": "User ID",
  "user.clerkId": "Clerk ID",
  "user.email": "Email",
  "user.phoneNumber": "Phone Number",
  "user.utdEmail": "UTD Email",
  "user.utdNetId": "UTD NetID",
  "user.firstName": "First Name",
  "user.lastName": "Last Name",
  "user.discordTag": "Discord Tag",
  "user.role": "User Role",

  // Org history
  "orgHistory.matchStatus": "Org Match Status",
  "orgHistory.matchedBy": "Org Matched By",
  "orgHistory.matchedValue": "Org Matched Value",
  "orgHistory.eventsAttendedCount": "Events Attended",
  "orgHistory.workshopsAttendedCount": "Workshops Attended",
  "orgHistory.totalAttendedCount": "Total Attended",
  "orgHistory.heldPriorMembership": "Held Prior Membership",
  "orgHistory.priorMemberships": "Prior Memberships",
  "orgHistory.hadActiveMembership": "Had Active Membership",
  "orgHistory.priorityScore": "Priority Score",

  // Check-in & reviews
  "checkIn.checkedInAt": "Checked In At",
  "checkIn.method": "Check-In Method",
  "checkIn.isWalkIn": "Walk-In",
  "reviews.count": "Review Count",
  "reviews.avgScore": "Average Review Score",
  "reviews.recommendations": "Review Recommendations",
  "meta.isDuplicate": "Is Duplicate",
  "meta.duplicateKeys": "Duplicate Keys",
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
      strVal = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Chicago",
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "numeric",
        minute: "2-digit",
        timeZoneName: "short",
      }).format(value);
    } else if (typeof value === "boolean") {
      strVal = value ? "Yes" : "No";
    } else if (Array.isArray(value)) {
      strVal = value
        .map((v) =>
          typeof v === "object" && v !== null ? JSON.stringify(v) : String(v),
        )
        .join("; ");
    } else if (typeof value === "object") {
      const obj = value as Record<string, unknown>;
      if (obj.fileName && (obj.url || obj.storageKey || obj.key)) {
        strVal = String(obj.url || obj.storageKey || obj.key || obj.fileName);
      } else {
        strVal = JSON.stringify(value);
      }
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
  if (!fieldsRaw) {
    return new NextResponse("No export fields specified", { status: 400 });
  }

  let selectedFields: string[];
  try {
    const parsed = JSON.parse(fieldsRaw);
    if (!Array.isArray(parsed) || parsed.length === 0) {
      return new NextResponse("Invalid fields list", { status: 400 });
    }
    selectedFields = parsed.map(String);
  } catch {
    return new NextResponse("Malformed fields JSON", { status: 400 });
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

  // Base equality filters supported directly by ORM .where(...)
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
  const hackathonIds = [...new Set(rows.map((r) => r.hackathonId).filter(Boolean))];
  const resumeFileIds = rows
    .map((r) => r.resumeFileId)
    .filter((id): id is string => Boolean(id));

  const [users, snapshots, reviews, checkIns, hackathons, resumeFiles] =
    await Promise.all([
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
        db.orm.public.ApplicationReview as unknown as CollectionLike<Record<string, unknown>>,
        "applicationId",
        appIds,
      ),
      fetchByColumnIn(
        db.orm.public.HackerCheckIn as unknown as CollectionLike<Record<string, unknown>>,
        "applicationId",
        appIds,
      ),
      fetchByColumnIn(
        db.orm.public.Hackathon as unknown as CollectionLike<Record<string, unknown>>,
        "id",
        hackathonIds,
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
  type ReviewRow = {
    applicationId: string;
    score?: number | null;
    recommendation?: string | null;
  };
  type CheckInRow = { applicationId: string };
  type HackathonRow = { id: string; questionsJson?: unknown };
  type FileRow = { id: string };

  const userById = new Map((users as unknown as UserRow[]).map((u) => [u.id, u]));
  const snapshotByAppId = new Map(
    (snapshots as unknown as SnapshotRow[]).map((s) => [s.applicationId, s]),
  );
  const checkInByAppId = new Map(
    (checkIns as unknown as CheckInRow[]).map((c) => [c.applicationId, c]),
  );
  const hackathonById = new Map(
    (hackathons as unknown as HackathonRow[]).map((h) => [h.id, h]),
  );
  const fileById = new Map((resumeFiles as unknown as FileRow[]).map((f) => [f.id, f]));

  const reviewsByAppId = new Map<string, ReviewRow[]>();
  for (const r of reviews as unknown as ReviewRow[]) {
    const list = reviewsByAppId.get(r.applicationId) ?? [];
    list.push(r);
    reviewsByAppId.set(r.applicationId, list);
  }

  // Multi-value enum + text + boolean combination filtering
  const filtered = rows.filter((app) => {
    if (waveSet.size > 1 && (!app.submissionWave || !waveSet.has(app.submissionWave))) {
      return false;
    }
    if (statusSet.size > 1 && !statusSet.has(app.status)) {
      return false;
    }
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

  // Duplicate detection matching your list route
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

  const duplicateKeysByAppId = new Map<string, Set<string>>();
  for (const [key, ids] of buckets.entries()) {
    const uniqueIds = [...new Set(ids)];
    if (uniqueIds.length > 1) {
      for (const id of uniqueIds) {
        const set = duplicateKeysByAppId.get(id) ?? new Set<string>();
        set.add(key);
        duplicateKeysByAppId.set(id, set);
      }
    }
  }

  const enriched = filtered
    .map((app) => {
      const dupKeys = [...(duplicateKeysByAppId.get(app.id) ?? [])];
      return {
        app,
        user: userById.get(app.userId) ?? null,
        orgHistory: snapshotByAppId.get(app.id) ?? null,
        resumeFile: app.resumeFileId ? (fileById.get(app.resumeFileId) ?? null) : null,
        checkIn: checkInByAppId.get(app.id) ?? null,
        hackathon: hackathonById.get(app.hackathonId) ?? null,
        reviews: reviewsByAppId.get(app.id) ?? [],
        isDuplicate: dupKeys.length > 0,
        duplicateKeys: dupKeys,
      };
    })
    .filter((entry) => (duplicatesOnly ? entry.isDuplicate : true))
    .sort((a, b) => {
      const scoreDiff =
        (b.orgHistory?.priorityScore ?? 0) - (a.orgHistory?.priorityScore ?? 0);
      if (scoreDiff !== 0) return scoreDiff;
      const aSub = a.app.submittedAt
        ? new Date(a.app.submittedAt).getTime()
        : Number.MAX_SAFE_INTEGER;
      const bSub = b.app.submittedAt
        ? new Date(b.app.submittedAt).getTime()
        : Number.MAX_SAFE_INTEGER;
      return aSub - bSub;
    });

  // Dynamic question labels from Hackathon.questionsJson
  const questionMap = new Map<string, string>();
  for (const entry of enriched) {
    const qs = Array.isArray(entry.hackathon?.questionsJson)
      ? (entry.hackathon.questionsJson as Array<{ id?: string; label?: string }>)
      : [];
    for (const qItem of qs) {
      if (qItem.id && qItem.label && !questionMap.has(qItem.id)) {
        questionMap.set(qItem.id, qItem.label.trim());
      }
    }
  }

  const csvHeaders = selectedFields.map((fieldKey) => {
    if (fieldKey.startsWith("q_")) {
      const qId = fieldKey.replace(/^q_/, "");
      return formatCsvCell(questionMap.get(qId) ?? qId);
    }
    return formatCsvCell(
      FIELD_LABELS[fieldKey] ?? fieldKey.replace(".", " ").toUpperCase(),
    );
  });

  const csvRows = enriched.map((entry) => {
    const payload =
      entry.app.answersJson &&
      typeof entry.app.answersJson === "object" &&
      !Array.isArray(entry.app.answersJson)
        ? (entry.app.answersJson as Record<string, unknown>)
        : {};

    const scores = entry.reviews
      .map((r) => r.score)
      .filter((s): s is number => typeof s === "number");
    const avgScore =
      scores.length > 0
        ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(2)
        : "";
    const recommendations = entry.reviews
      .map((r) => r.recommendation)
      .filter(Boolean)
      .join("; ");

    return selectedFields.map((fieldKey) => {
      let rawVal: unknown = "";

      if (fieldKey.startsWith("application.")) {
        rawVal = getNestedValue(entry.app, fieldKey.replace(/^application\./, ""));
      } else if (fieldKey.startsWith("user.")) {
        rawVal = getNestedValue(entry.user, fieldKey.replace(/^user\./, ""));
      } else if (fieldKey.startsWith("resumeFile.")) {
        rawVal = getNestedValue(
          entry.resumeFile,
          fieldKey.replace(/^resumeFile\./, ""),
        );
      } else if (fieldKey.startsWith("orgHistory.")) {
        rawVal = getNestedValue(
          entry.orgHistory,
          fieldKey.replace(/^orgHistory\./, ""),
        );
      } else if (fieldKey.startsWith("checkIn.")) {
        rawVal = getNestedValue(entry.checkIn, fieldKey.replace(/^checkIn\./, ""));
      } else if (fieldKey === "reviews.count") {
        rawVal = entry.reviews.length;
      } else if (fieldKey === "reviews.avgScore") {
        rawVal = avgScore;
      } else if (fieldKey === "reviews.recommendations") {
        rawVal = recommendations;
      } else if (fieldKey === "meta.isDuplicate") {
        rawVal = entry.isDuplicate;
      } else if (fieldKey === "meta.duplicateKeys") {
        rawVal = entry.duplicateKeys.join("; ");
      } else if (fieldKey.startsWith("q_")) {
        const qId = fieldKey.replace(/^q_/, "");
        const label = questionMap.get(qId);
        rawVal =
          payload[qId] ??
          (label ? payload[label] : undefined) ??
          payload[fieldKey] ??
          "";
      } else {
        rawVal = getNestedValue(entry.app, fieldKey);
      }

      return formatCsvCell(rawVal);
    });
  });

  const csvContent = [
    csvHeaders.join(","),
    ...csvRows.map((r) => r.join(",")),
  ].join("\n");

  const now = new Date();
  const dateStr = now.toISOString().split("T")[0];
  const timeStr = now
    .toLocaleTimeString("en-US", {
      timeZone: "America/Chicago",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    })
    .replace(/[: ]/g, "-");

  const customBase = sp.get("filename")?.replace(/[^a-z0-9_-]/gi, "_");
  const filename = customBase
    ? `${customBase}.csv`
    : `hackathon_applications_export_${dateStr}_${timeStr}.csv`;

  return new NextResponse(csvContent, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}