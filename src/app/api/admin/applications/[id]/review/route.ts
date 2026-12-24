// Upsert ApplicationReview score & recommendation
import { NextRequest } from "next/server";
import { db } from "../../../../../../../prisma/db";
import { ApiError, handle, requireRole } from "@/lib/auth";
import { parseOrThrow, reviewBodySchema } from "@/lib/admin-applications";

async function upsertReview(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  return handle(async () => {
    const reviewer = await requireRole(["ORGANIZER", "ADMIN"]);
    const { id: applicationId } = await context.params;
    const body = parseOrThrow(reviewBodySchema, await req.json().catch(() => null), "Invalid review payload.");

    const application = await db.orm.public.HackerApplication.where({ id: applicationId }).first();
    if (!application) {
      throw new ApiError(404, "NOT_FOUND", "Application not found.");
    }

    const existing = await db.orm.public.ApplicationReview.where({
      applicationId,
      reviewerId: reviewer.id,
    }).first();

    const review = existing
      ? await db.orm.public.ApplicationReview.where({ id: existing.id }).update({
          ...(body.score !== undefined ? { score: body.score } : {}),
          ...(body.recommendation !== undefined ? { recommendation: body.recommendation } : {}),
          ...(body.notesInternal !== undefined ? { notesInternal: body.notesInternal } : {}),
          updatedAt: new Date(),
        })
      : await db.orm.public.ApplicationReview.create({
          applicationId,
          reviewerId: reviewer.id,
          score: body.score ?? null,
          recommendation: body.recommendation ?? null,
          notesInternal: body.notesInternal ?? null,
        });

    if (application.status === "SUBMITTED") {
      await db.orm.public.HackerApplication.where({ id: applicationId }).update({
        status: "UNDER_REVIEW",
        updatedAt: new Date(),
      });
    }

    return { review };
  });
}

export const POST = upsertReview;
export const PUT = upsertReview;
export const PATCH = upsertReview;