// set ACCEPTED / REJECTED , mealGroup, decidedAt / ById
import { NextRequest } from "next/server";
import { db } from "../../../../../../../prisma/db";
import { ApiError, handle, requireRole } from "@/lib/auth";
import { decisionBodySchema, parseOrThrow } from "@/lib/admin-applications";

async function setDecision(req: NextRequest, context: { params: Promise<{ id: string }> }) {
  return handle(async () => {
    const decider = await requireRole(["ORGANIZER", "ADMIN"]);
    const { id: applicationId } = await context.params;
    const body = parseOrThrow(
      decisionBodySchema,
      await req.json().catch(() => null),
      "Invalid decision payload.",
    );

    const existing = await db.orm.public.HackerApplication.where({ id: applicationId }).first();
    if (!existing) {
      throw new ApiError(404, "NOT_FOUND", "Application not found.");
    }

    const mealGroup =
      body.status === "REJECTED"
        ? null
        : body.mealGroup !== undefined
          ? body.mealGroup
          : existing.mealGroup;

    const application = await db.orm.public.HackerApplication.where({ id: applicationId }).update({
      status: body.status,
      mealGroup,
      decidedAt: new Date(),
      decidedById: decider.id,
      updatedAt: new Date(),
    });

    return { application };
  });
}

export const POST = setDecision;
export const PATCH = setDecision;