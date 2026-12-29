import { z } from "zod";
import { ApiError } from "@/lib/auth";

export const APPLICATION_STATUSES = [
  "DRAFT",
  "SUBMITTED",
  "UNDER_REVIEW",
  "ACCEPTED",
  "CONFIRMED",
  "DECLINED",
  "REJECTED",
  "CHECKED_IN",
] as const;

export const SUBMISSION_WAVES = ["PRIORITY", "NORMAL", "LATE"] as const;
export const REVIEW_RECOMMENDATIONS = ["STRONG_ACCEPT", "ACCEPT", "WAITLIST", "REJECT"] as const;
export const MEAL_GROUPS = ["EARTH_1", "EARTH_2", "EARTH_3", "EARTH_4", "STAFF_VIP"] as const;
export const MATCH_STATUSES = ["MATCHED", "UNMATCHED"] as const;

export type ApplicationStatus = (typeof APPLICATION_STATUSES)[number];
export type SubmissionWave = (typeof SUBMISSION_WAVES)[number];
export type ReviewRecommendation = (typeof REVIEW_RECOMMENDATIONS)[number];
export type MealGroup = (typeof MEAL_GROUPS)[number];
export type MatchStatus = (typeof MATCH_STATUSES)[number];

export const listQuerySchema = z.object({
  hackathonId: z.string().min(1).optional(),
  wave: z.enum(SUBMISSION_WAVES).optional(),
  status: z.enum(APPLICATION_STATUSES).optional(),
  matchStatus: z.enum(MATCH_STATUSES).optional(),
  duplicatesOnly: z.enum(["true", "false"]).optional(),
  q: z.string().trim().max(120).optional(),
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(25),
});

export const reviewBodySchema = z.object({
  score: z.number().int().min(1).max(10).nullable().optional(),
  recommendation: z.enum(REVIEW_RECOMMENDATIONS).nullable().optional(),
  notesInternal: z.string().max(5000).nullable().optional(),
});

export const decisionBodySchema = z.object({
  status: z.enum(["ACCEPTED", "REJECTED"]),
  mealGroup: z.enum(MEAL_GROUPS).nullable().optional(),
});

export function parseOrThrow<T>(schema: z.ZodSchema<T>, input: unknown, message: string): T {
  const result = schema.safeParse(input);
  if (result.success) return result.data;

  const fields: Record<string, string> = {};
  for (const issue of result.error.issues) {
    const key = issue.path.map(String).join(".") || "_root";
    if (!(key in fields)) {
      fields[key] = issue.message;
    }
  }
  throw new ApiError(400, "VALIDATION_ERROR", message, fields);
}

export function normalizeKey(value?: string | null): string | null {
  const trimmed = value?.trim().toLowerCase();
  return trimmed ? trimmed : null;
}