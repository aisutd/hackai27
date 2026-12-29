// List/filter applications by wave, status, org match, duplicates
import { NextRequest } from "next/server";
import { db } from "../../../../../prisma/db";
import { handle, requireRole } from "@/lib/auth";
import { listQuerySchema, normalizeKey, parseOrThrow } from "@/lib/admin-applications";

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
          (typeof tools?.in === "function" && (tools.in as (col: unknown, vals: string[]) => unknown)) ||
          (typeof tools?.inArray === "function" &&
            (tools.inArray as (col: unknown, vals: string[]) => unknown));
        if (!inFn) {
          throw new Error("NO_IN_HELPER");
        }
        return inFn(model[column], uniqueValues);
      })
      .all();
  } catch {
    // Fall through to exact-match lookups when callback IN is unavailable.
  }

  const results = await Promise.all(
    uniqueValues.map((value) => collection.where({ [column]: value }).first()),
  );

  const rows: TRow[] = [];
  for (const row of results) {
    if (row != null) rows.push(row);
  }
  return rows;
}

export async function GET(req: NextRequest) {
  return handle(async () => {
    await requireRole(["ORGANIZER", "ADMIN"]);

    const query = parseOrThrow(
      listQuerySchema,
      Object.fromEntries(req.nextUrl.searchParams),
      "Invalid application query parameters.",
    );

    const rows = await db.orm.public.HackerApplication.where({
      ...(query.hackathonId ? { hackathonId: query.hackathonId } : {}),
      ...(query.wave ? { submissionWave: query.wave } : {}),
      ...(query.status ? { status: query.status } : {}),
    }).all();

    const userIds = rows.map((r) => r.userId);
    const appIds = rows.map((r) => r.id);

    const [users, snapshots, reviews] = await Promise.all([
      fetchByColumnIn(db.orm.public.User as unknown as CollectionLike<(typeof rows)[number] extends never ? never : any>, "id", userIds),
      fetchByColumnIn(db.orm.public.OrgHistorySnapshot as unknown as CollectionLike<any>, "applicationId", appIds),
      fetchByColumnIn(db.orm.public.ApplicationReview as unknown as CollectionLike<any>, "applicationId", appIds),
    ]);

    const userById = new Map(users.map((u) => [u.id, u]));
    const snapshotByAppId = new Map(snapshots.map((s) => [s.applicationId, s]));
    const reviewsByAppId = new Map<string, typeof reviews>();
    for (const r of reviews) {
      const list = reviewsByAppId.get(r.applicationId) ?? [];
      list.push(r);
      reviewsByAppId.set(r.applicationId, list);
    }

    const qLower = query.q?.toLowerCase();
    const filtered = rows.filter((app) => {
      const user = userById.get(app.userId);
      const snap = snapshotByAppId.get(app.id);

      if (query.matchStatus && (snap?.matchStatus ?? "UNMATCHED") !== query.matchStatus) {
        return false;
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
        const user = userById.get(app.userId) ?? null;
        const orgHistory = snapshotByAppId.get(app.id) ?? null;
        const appReviews = reviewsByAppId.get(app.id) ?? [];
        const scores = appReviews
          .map((r) => r.score)
          .filter((s): s is number => typeof s === "number");
        const avgReviewScore =
          scores.length > 0
            ? Number((scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(2))
            : null;
        const duplicateKeys = [...(duplicateKeysByAppId.get(app.id) ?? [])];

        return {
          ...app,
          user,
          orgHistory,
          reviews: appReviews,
          avgReviewScore,
          isDuplicate: duplicateKeys.length > 0,
          duplicateKeys,
        };
      })
      .sort((a, b) => {
        const scoreDiff = (b.orgHistory?.priorityScore ?? 0) - (a.orgHistory?.priorityScore ?? 0);
        if (scoreDiff !== 0) return scoreDiff;
        const aSub = a.submittedAt ? new Date(a.submittedAt).getTime() : Number.MAX_SAFE_INTEGER;
        const bSub = b.submittedAt ? new Date(b.submittedAt).getTime() : Number.MAX_SAFE_INTEGER;
        return aSub - bSub;
      })
      .filter((app) => (query.duplicatesOnly === "true" ? app.isDuplicate : true));

    const total = enriched.length;
    const start = (query.page - 1) * query.pageSize;
    const items = enriched.slice(start, start + query.pageSize);

    return {
      items,
      pagination: {
        page: query.page,
        pageSize: query.pageSize,
        total,
        totalPages: Math.ceil(total / query.pageSize),
      },
    };
  });
}