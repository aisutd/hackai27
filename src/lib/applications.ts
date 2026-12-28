// Database logic behind the routes in src/api/applications.
import { db } from "../../prisma/db";
import { ApiError, findUser, requireUser } from "./auth";
import { parseApplicationInput, validateSubmission, type ApplicationInput } from "./application-validation";
import { sendApplicationConfirmationEmail } from "./email";

type Tx = Parameters<Parameters<typeof db.transaction>[0]>[0];
type Hackathon = NonNullable<Awaited<ReturnType<typeof getHackathon>>>;
type ApplicationRow = NonNullable<Awaited<ReturnType<typeof db.orm.public.HackerApplication.first>>>;
type UserRow = NonNullable<Awaited<ReturnType<typeof findUser>>>;

async function getHackathon() {
  const slug = process.env.HACKATHON_SLUG ?? "hackai-2027";
  const hackathon = await db.orm.public.Hackathon.where({ slug }).first();
  if (!hackathon) {
    throw new ApiError(503, "HACKATHON_NOT_CONFIGURED", `No Hackathon row with slug "${slug}".`);
  }
  return hackathon;
}

/** Which wave a submission at `now` falls in. Throws if applications aren't open. */
function currentWave(h: Hackathon, now: Date) {
  if (now < h.applicationOpenAt) {
    throw new ApiError(403, "APPLICATIONS_NOT_OPEN", "Applications aren't open yet.");
  }
  if (h.priorityDeadline && now <= h.priorityDeadline) return "PRIORITY" as const;
  if (now <= h.applicationCloseAt) return "NORMAL" as const;
  if (h.lateDeadline && now <= h.lateDeadline) return "LATE" as const;
  throw new ApiError(403, "APPLICATIONS_CLOSED", "Applications have closed.");
}

/**
 * Gets or creates this user's application and locks the row until the transaction ends,
 * so an autosave and a submit (or two autosaves) can't interleave.
 */
async function lockDraft(tx: Tx, hackathonId: string, userId: string) {
  const row = await tx.orm.public.HackerApplication.upsert({
    create: { hackathonId, userId },
    update: {},
    conflictOn: { hackathonId, userId },
  });
  if (row.status !== "DRAFT") {
    throw new ApiError(409, "ALREADY_SUBMITTED", "This application has already been submitted.");
  }
  return row;
}

async function assertOwnsResume(tx: Tx, input: ApplicationInput, userId: string) {
  if (!input.resumeFileId) return;
  const file = await tx.orm.public.File.where({ id: input.resumeFileId, uploadedById: userId }).first();
  if (!file) {
    throw new ApiError(400, "INVALID_FIELDS", "Some fields are invalid.", { resumeFileId: "Resume file not found." });
  }
}

/** What the applicant is allowed to see about their own application. */
function serializeUser(user: UserRow) {
  return {
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    phoneNumber: user.phoneNumber,
    utdEmail: user.utdEmail,
    utdNetId: user.utdNetId,
    discordTag: user.discordTag,
  };
}

function serializeApplication(app: ApplicationRow) {
  return {
    id: app.id,
    status: app.status,
    submissionWave: app.submissionWave,
    qrToken: app.status === "DRAFT" ? null : app.qrToken,
    school: app.school,
    major: app.major,
    year: app.year,
    graduationYear: app.graduationYear,
    levelOfStudy: app.levelOfStudy,
    lookingForJobs: app.lookingForJobs,
    githubUrl: app.githubUrl,
    linkedinUrl: app.linkedinUrl,
    portfolioUrl: app.portfolioUrl,
    resumeFileId: app.resumeFileId,
    isOver18: app.isOver18,
    agreedToTerms: app.agreedToTerms,
    shareResumeWithSponsors: app.shareResumeWithSponsors,
    pictureRelease: app.pictureRelease,
    shirtSize: app.shirtSize,
    dietaryRestrictions: app.dietaryRestrictions,
    dietaryNotes: app.dietaryNotes,
    emergencyContactName: app.emergencyContactName,
    emergencyContactPhone: app.emergencyContactPhone,
    gender: app.gender,
    race: app.race,
    answersJson: app.answersJson,
    mealGroup: app.mealGroup,
    submittedAt: app.submittedAt,
    confirmedAt: app.confirmedAt,
    updatedAt: app.updatedAt,
  };
}

function serialize(user: UserRow, app: ApplicationRow) {
  return {
    user: serializeUser(user),
    application: serializeApplication(app),
  };
}

export async function saveDraft(body: unknown) {
  const { id: userId } = await requireUser();
  const input = parseApplicationInput(body);
  const hackathon = await getHackathon();
  currentWave(hackathon, new Date());

  return db.transaction(async (tx) => {
    let app: ApplicationRow | null = await lockDraft(tx, hackathon.id, userId);
    await assertOwnsResume(tx, input.application, userId);

    const mergedAnswers = mergeAnswersJson(app.answersJson, input.application.answersJson);
    const patch = {
      ...input.application,
      ...(mergedAnswers !== undefined ? { answersJson: mergedAnswers } : {}),
    };

    if (Object.keys(patch).length) {
      app = await tx.orm.public.HackerApplication.where({ id: app.id }).update(patch);
    }
    const users = tx.orm.public.User.where({ id: userId });
    const user = Object.keys(input.user).length ? await users.update(input.user) : await users.first();
    if (!app || !user) throw new Error("Draft disappeared during save");

    return serialize(user, app);
  });
}

const hasOther = (value: unknown) =>
  Array.isArray(value) && value.some((item) => String(item).trim().toLowerCase() === "other");

export async function submitApplication(body: unknown) {
  const { id: userId } = await requireUser();
  const input = parseApplicationInput(body);
  const hackathon = await getHackathon();
  const now = new Date();
  const submissionWave = currentWave(hackathon, now);

  const { serialized, emailContext } = await db.transaction(async (tx) => {
    const draft = await lockDraft(tx, hackathon.id, userId);
    await assertOwnsResume(tx, input.application, userId);

    const savedUser = await tx.orm.public.User.where({ id: userId }).first();
    if (!savedUser) throw new Error("User disappeared during submit");

    const mergedAnswers: Record<string, string | string[]> = {
      ...(mergeAnswersJson(draft.answersJson, input.application.answersJson) ?? {}),
    };
    const mergedDietary = input.application.dietaryRestrictions ?? draft.dietaryRestrictions ?? [];
    const effectiveDietaryNotes = hasOther(mergedDietary)
      ? (input.application.dietaryNotes !== undefined ? input.application.dietaryNotes : draft.dietaryNotes)
      : null;

    if (!hasOther(mergedAnswers.referral)) {
      delete mergedAnswers.referralOther;
    }

    const merged = {
      ...draft,
      ...input.application,
      dietaryRestrictions: mergedDietary,
      dietaryNotes: effectiveDietaryNotes,
      answersJson: mergedAnswers,
    };

    validateSubmission(
      { ...savedUser, ...input.user },
      {
        ...merged,
        shirtSize: merged.shirtSize as ApplicationInput["shirtSize"],
        dietaryRestrictions: [...mergedDietary],
      },
      merged.answersJson,
    );

    const app = await tx.orm.public.HackerApplication.where({ id: draft.id }).update({
      ...input.application,
      dietaryRestrictions: mergedDietary,
      dietaryNotes: effectiveDietaryNotes,
      answersJson: mergedAnswers,
      status: "SUBMITTED",
      submissionWave,
      submittedAt: now,
    });
    const user = Object.keys(input.user).length
      ? await tx.orm.public.User.where({ id: userId }).update(input.user)
      : savedUser;
    if (!app || !user) throw new Error("Application disappeared during submit");

    return {
      serialized: serialize(user, app),
      emailContext: {
        applicationId: app.id,
        programTitle: (hackathon as { name?: string }).name ?? hackathon.slug,
        to: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        submissionWave: app.submissionWave,
      },
    };
  });

  if (emailContext.to) {
    try {
      await sendApplicationConfirmationEmail({
        applicationId: emailContext.applicationId,
        to: emailContext.to,
        firstName: emailContext.firstName,
        lastName: emailContext.lastName,
        programTitle: emailContext.programTitle,
        submissionWave: emailContext.submissionWave,
      });
    } catch (err) {
      console.error("Failed to send submission confirmation email:", {
        applicationId: emailContext.applicationId,
        err,
      });
    }
  }

  return serialized;
}

export async function getMyApplication() {
  const user = await findUser();
  if (!user) return { user: null, application: null };

  const hackathon = await getHackathon();
  const app = await db.orm.public.HackerApplication.where({ hackathonId: hackathon.id, userId: user.id }).first();
  return {
    user: {
      firstName: user.firstName,
      lastName: user.lastName,
      email: user.email,
      phoneNumber: user.phoneNumber,
      utdEmail: user.utdEmail,
      utdNetId: user.utdNetId,
      discordTag: user.discordTag,
    },
    application: app ? serializeApplication(app) : null,
  } 
}

export async function respondToAcceptance(body: unknown) {
  const user = await findUser();
  const response = typeof body === "object" && body !== null ? (body as { status?: unknown }).status : undefined;
  if (response !== "CONFIRMED" && response !== "DECLINED") {
    throw new ApiError(400, "BAD_REQUEST", "`status` must be CONFIRMED or DECLINED.");
  }

  const hackathon = await getHackathon();
  const mine = user
    ? await db.orm.public.HackerApplication.where({ hackathonId: hackathon.id, userId: user.id }).first()
    : null;
  if (!user || !mine) throw new ApiError(404, "NOT_FOUND", "You don't have an application.");

  // Retrying the same answer is fine.
  if (mine.status === response) return serialize(user, mine);

  if (mine.status !== "ACCEPTED") {
    throw new ApiError(409, "INVALID_STATUS", `Can't RSVP while the application is ${mine.status}.`);
  }
  const now = new Date();
  if (hackathon.rsvpDeadline && now > hackathon.rsvpDeadline) {
    throw new ApiError(403, "RSVP_CLOSED", "The RSVP deadline has passed.");
  }

  // The status filter makes this atomic: if it changed since we read it, no row matches.
  const updated = await db.orm.public.HackerApplication.where({ id: mine.id, status: "ACCEPTED" }).update({
    status: response,
    confirmedAt: response === "CONFIRMED" ? now : null,
  });
  if (!updated) throw new ApiError(409, "INVALID_STATUS", "Your application status just changed. Refresh and try again.");

  return serialize(user, updated);
}

function mergeAnswersJson(existing: unknown, incoming: unknown): Record<string, string | string[]> | undefined {
  if (incoming === undefined) return undefined;
  const base =
    typeof existing === "object" && existing !== null && !Array.isArray(existing)
      ? (existing as Record<string, string | string[]>)
      : {};
  const next =
    typeof incoming === "object" && incoming !== null && !Array.isArray(incoming)
      ? (incoming as Record<string, string | string[]>)
      : {};
  return { ...base, ...next };
}