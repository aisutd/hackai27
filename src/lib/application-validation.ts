// Draft vs final submission validation rules
//
// Draft: every field is optional, we only check that what was sent has a safe type and size.
// Submit: parseApplicationInput() first, then validateSubmission() on the merged result.
import { ESSAY_MAX, RESUME_REQUIRED } from "@/data/application";
import { ApiError } from "./auth";

const SHIRT_SIZES = ["XS", "S", "M", "L", "XL", "XXL"] as const;
type ShirtSize = (typeof SHIRT_SIZES)[number];

export type UserInput = {
  firstName?: string;
  lastName?: string;
  email?: string;
  phoneNumber?: string | null;
  utdEmail?: string | null;
  utdNetId?: string | null;
  discordTag?: string | null;
};

export type AnswerValue = string | string[] | null;

export type ApplicationInput = {
  school?: string | null;
  major?: string | null;
  year?: string | null;
  graduationYear?: number | null;
  levelOfStudy?: string | null;
  lookingForJobs?: boolean;
  githubUrl?: string | null;
  linkedinUrl?: string | null;
  portfolioUrl?: string | null;
  resumeFileId?: string | null;
  isOver18?: boolean;
  agreedToTerms?: boolean;
  shareResumeWithSponsors?: boolean;
  pictureRelease?: boolean;
  shirtSize?: ShirtSize | null;
  dietaryRestrictions?: string[];
  dietaryNotes?: string | null;
  emergencyContactName?: string | null;
  emergencyContactPhone?: string | null;
  gender?: string | null;
  race?: string | null;
  answersJson?: Record<string, AnswerValue>;
};

const SHORT_MAX = 300;
const LONG_MAX = 5000;

type Obj = Record<string, unknown>;
const isObj = (v: unknown): v is Obj => typeof v === "object" && v !== null && !Array.isArray(v);

function hasOther(value: unknown): boolean {
  if (!Array.isArray(value)) return false;
  return value.some((item) => {
    if (typeof item !== "string") return false;
    const normalized = item.trim().toLowerCase();
    return (
      normalized === "other" ||
      normalized.startsWith("other ") ||
      normalized.startsWith("other:") ||
      normalized.startsWith("other -")
    );
  });
}

/**
 * Reads `{ user, application }` from a request body (the shape ApplicationBook's toPayload builds).
 * Only allowlisted fields are returned, so a client can't set status, role, mealGroup, etc.
 * A key that is absent is left out (keep the saved value); "" or null clears a nullable field.
 */
export function parseApplicationInput(body: unknown): { user: UserInput; application: ApplicationInput } {
  if (!isObj(body)) throw new ApiError(400, "BAD_REQUEST", "Request body must be a JSON object.");
  const u = body.user ?? {};
  const a = body.application ?? {};
  if (!isObj(u) || !isObj(a)) throw new ApiError(400, "BAD_REQUEST", "`user` and `application` must be objects.");

  const errors: Record<string, string> = {};
  const user: UserInput = {};
  const application: ApplicationInput = {};

  function text(src: Obj, key: string, max = SHORT_MAX): string | null | undefined {
    const v = src[key];
    if (v === undefined) return undefined;
    if (v === null) return null;
    if (typeof v !== "string") {
      errors[key] = "Must be text.";
      return undefined;
    }
    const t = v.trim();
    if (t.length > max) {
      errors[key] = `Must be ${max} characters or fewer.`;
      return undefined;
    }
    return t || null;
  }

  function url(key: string): string | null | undefined {
    const v = text(a as Obj, key, 2000);
    if (!v) return v;
    try {
      if (["http:", "https:"].includes(new URL(v).protocol)) return v;
    } catch {
      // handled below
    }
    errors[key] = "Must be a valid http(s) URL.";
    return undefined;
  }

  function bool(
    key: "lookingForJobs" | "isOver18" | "agreedToTerms" | "shareResumeWithSponsors" | "pictureRelease",
  ) {
    const v = (a as Obj)[key];
    if (v === undefined) return;
    if (typeof v === "boolean") application[key] = v;
    else errors[key] = "Must be true or false.";
  }

  for (const key of ["firstName", "lastName"] as const) {
    const v = text(u, key);
    if (v !== undefined) user[key] = v ?? "";
  }
  for (const key of ["phoneNumber", "utdEmail", "utdNetId", "discordTag"] as const) {
    const v = text(u, key);
    if (v !== undefined) user[key] = v;
  }

  for (const key of [
    "school",
    "major",
    "year",
    "levelOfStudy",
    "resumeFileId",
    "emergencyContactName",
    "emergencyContactPhone",
    "gender",
    "race",
  ] as const) {
    const v = text(a, key);
    if (v !== undefined) application[key] = v;
  }
  const notes = text(a, "dietaryNotes", LONG_MAX);
  if (notes !== undefined) application.dietaryNotes = notes;

  for (const key of ["githubUrl", "linkedinUrl", "portfolioUrl"] as const) {
    const v = url(key);
    if (v !== undefined) application[key] = v;
  }

  bool("lookingForJobs");
  bool("isOver18");
  bool("agreedToTerms");
  bool("shareResumeWithSponsors");
  bool("pictureRelease");

  if (a.graduationYear !== undefined) {
    const y = a.graduationYear;
    if (y === null || (typeof y === "number" && Number.isInteger(y) && y >= 1950 && y <= 2100)) {
      application.graduationYear = y;
    } else errors.graduationYear = "Must be a valid year.";
  }

  if (a.shirtSize !== undefined) {
    const s = a.shirtSize;
    if (s === null || s === "") application.shirtSize = null;
    else if (SHIRT_SIZES.includes(s as ShirtSize)) application.shirtSize = s as ShirtSize;
    else errors.shirtSize = `Must be one of: ${SHIRT_SIZES.join(", ")}.`;
  }

  if (a.dietaryRestrictions !== undefined) {
    const d = a.dietaryRestrictions;
    if (Array.isArray(d) && d.length <= 50 && d.every((x) => typeof x === "string" && x.trim().length <= SHORT_MAX)) {
      application.dietaryRestrictions = d.map((x) => x.trim()).filter(Boolean);
    } else errors.dietaryRestrictions = "Must be a list of text values.";
  }

  if (a.answersJson !== undefined) {
    const answers = a.answersJson;
    const valid =
      isObj(answers) &&
      Object.keys(answers).length <= 100 &&
      Object.values(answers).every(
        (x) =>
          x === null ||
          (typeof x === "string" && x.length <= LONG_MAX) ||
          (Array.isArray(x) && x.length <= 50 && x.every((i) => typeof i === "string" && i.trim().length <= SHORT_MAX)),
      );
    if (valid) {
      const normalized: Record<string, AnswerValue> = {};
      for (const [k, v] of Object.entries(answers)) {
        normalized[k] = Array.isArray(v) ? v.map((i) => i.trim()).filter(Boolean) : (v as AnswerValue);
      }
      application.answersJson = normalized;
    } else {
      errors.answersJson = `Answers must be text (up to ${LONG_MAX} characters), null, or lists of text.`;
    }
  }

  if (Object.keys(errors).length) {
    throw new ApiError(400, "INVALID_FIELDS", "Some fields are invalid.", errors);
  }
  return { user, application };
}

/**
 * Checks a complete application before it becomes SUBMITTED.
 * Required fields mirror REQUIRED in src/data/application.ts, plus the resume when RESUME_REQUIRED.
 */
export function validateSubmission(
  user: UserInput,
  app: Omit<ApplicationInput, "answersJson">,
  answersJson: unknown,
) {
  const answers = isObj(answersJson) ? answersJson : {};
  const errors: Record<string, string> = {};

  const need = (key: string, value: unknown) => {
    const empty =
      value == null ||
      (typeof value === "string" && !value.trim()) ||
      (Array.isArray(value) && value.filter((v) => typeof v === "string" && v.trim()).length === 0);
    if (empty) errors[key] = "Required.";
  };

  need("firstName", user.firstName);
  need("lastName", user.lastName);
  need("discordTag", user.discordTag);
  need("major", app.major);
  need("year", app.year);
  need("race", app.race);
  need("gender", app.gender);
  need("shirtSize", app.shirtSize);

  if (hasOther(app.dietaryRestrictions)) {
    need("dietaryNotes", app.dietaryNotes);
  }
  if (hasOther(answers.referral)) {
    need("referralOther", answers.referralOther);
  }

  const teamMembers = Array.isArray(answers.teamMembers)
    ? answers.teamMembers.map((m) => (typeof m === "string" ? m.trim() : "")).filter(Boolean)
    : [];
  if (answers.team === "I have a team" && teamMembers.length === 0) {
    errors.teamMembers = "Add at least one teammate.";
  }

  if (RESUME_REQUIRED) need("resumeFileId", app.resumeFileId);
  for (const key of ["aiExperience", "hackathonsAttended", "spark", "aiInterest", "superpower", "team", "referral"]) {
    need(key, answers[key]);
  }
  for (const key of ["spark", "aiInterest", "superpower"]) {
    const v = answers[key];
    if (typeof v === "string" && v.trim().length > ESSAY_MAX) {
      errors[key] = `Must be ${ESSAY_MAX} characters or fewer.`;
    }
  }
  if (!app.isOver18) errors.isOver18 = "You must be 18 or older.";
  if (!app.agreedToTerms) errors.agreedToTerms = "You must agree to the terms.";

  if (Object.keys(errors).length) {
    throw new ApiError(422, "INCOMPLETE_APPLICATION", "Some answers are missing or invalid.", errors);
  }
}