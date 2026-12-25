// Translates between the form's answers (src/data/application.ts) and the applications API.
import { EMPTY_APPLICATION, type Application } from "@/data/application";
import { ApplyApiError, type ApplicationPayload, type MyApplicationResponse } from "./apply-api";

/** The server only accepts full http(s) links, so "github.com/you" gets a scheme. */
function toUrl(value: string): string | null {
  const link = value.trim();
  if (!link) return null;
  return /^https?:\/\//i.test(link) ? link : `https://${link}`;
}

/** Shape the answers for the backend: User + HackerApplication columns, the rest in answersJson. */
export function toPayload(d: Application): ApplicationPayload {
  return {
    user: {
      // Left out while blank so a half-filled draft doesn't erase the account's name.
      firstName: d.firstName.trim() || undefined,
      lastName: d.lastName.trim() || undefined,
      utdNetId: d.utdNetId.trim() || null,
      utdEmail: d.utdEmail.trim() || null,
      discordTag: d.discordTag.trim(),
    },
    application: {
      school: d.school.trim() || null,
      major: d.major,
      year: d.year,
      lookingForJobs: d.lookingForJobs === "Yes",
      isOver18: d.isOver18,
      agreedToTerms: d.agreedToTerms,
      shareResumeWithSponsors: d.shareResumeWithSponsors,
      pictureRelease: d.pictureRelease,
      linkedinUrl: toUrl(d.linkedin),
      githubUrl: toUrl(d.github),
      portfolioUrl: toUrl(d.website),
      shirtSize: d.shirtSize === "2XL" ? "XXL" : d.shirtSize,
      dietaryRestrictions: d.dietaryRestrictions,
      gender: d.gender,
      race: d.race,
      answersJson: {
        // The account email comes from sign-in, so the one typed here is kept as an answer.
        contactEmail: d.email.trim(),
        // Stored as text too: the column can't tell "No" apart from unanswered.
        lookingForJobs: d.lookingForJobs,
        links: [d.linkedin, d.github, d.website].map((link) => link.trim()).filter(Boolean).join("\n"),
        linkedin: d.linkedin.trim(),
        github: d.github.trim(),
        website: d.website.trim(),
        aiExperience: d.aiExperience,
        hackathonsAttended: d.hackathonsAttended,
        spark: d.spark,
        aiInterest: d.aiInterest,
        superpower: d.superpower,
        team: d.team,
        referral: d.referral,
        workshopTopic: d.workshopTopic,
        anythingElse: d.anythingElse,
      },
    },
  };
}

/** Rebuilds the form from a saved application. */
export function fromResponse({ user, application }: MyApplicationResponse): Application {
  if (!user || !application) return EMPTY_APPLICATION;
  const answers = application.answersJson ?? {};
  const text = (key: string) => (typeof answers[key] === "string" ? (answers[key] as string) : "");

  return {
    firstName: user.firstName,
    lastName: user.lastName,
    email: text("contactEmail") || user.email,
    utdNetId: user.utdNetId ?? "",
    utdEmail: user.utdEmail ?? "",
    school: application.school ?? "",
    major: application.major ?? "",
    year: application.year ?? "",
    linkedin: text("linkedin"),
    github: text("github"),
    website: text("website"),
    discordTag: user.discordTag ?? "",
    race: application.race ?? "",
    gender: application.gender ?? "",
    isOver18: application.isOver18 ?? false,
    aiExperience: text("aiExperience"),
    hackathonsAttended: text("hackathonsAttended"),
    lookingForJobs: text("lookingForJobs"),
    shareResumeWithSponsors: application.shareResumeWithSponsors ?? false,
    spark: text("spark"),
    aiInterest: text("aiInterest"),
    superpower: text("superpower"),
    team: text("team"),
    shirtSize: application.shirtSize === "XXL" ? "2XL" : (application.shirtSize ?? ""),
    dietaryRestrictions: application.dietaryRestrictions ?? [],
    referral: Array.isArray(answers.referral) ? (answers.referral as string[]) : [],
    workshopTopic: text("workshopTopic"),
    anythingElse: text("anythingElse"),
    pictureRelease: application.pictureRelease ?? false,
    agreedToTerms: application.agreedToTerms ?? false,
  };
}

/** Server field names that differ from the form's. */
const FORM_FIELD: Record<string, string> = {
  resumeFileId: "resume",
  linkedinUrl: "linkedin",
  githubUrl: "github",
  portfolioUrl: "website",
};

const LABELS: Record<string, string> = {
  firstName: "first name",
  lastName: "last name",
  discordTag: "Discord username",
  year: "academic year",
  isOver18: "age",
  agreedToTerms: "terms",
  linkedin: "LinkedIn link",
  github: "GitHub link",
  website: "website link",
  aiExperience: "AI experience",
  hackathonsAttended: "hackathons attended",
  spark: "the spark",
  aiInterest: "AI interest",
  superpower: "superpower",
  shirtSize: "T-shirt size",
  referral: "how you heard about us",
};

export function toFormErrors(err: unknown): Partial<Record<keyof Application | "resume", string>> {
  const fields = err instanceof ApplyApiError ? (err.fields ?? {}) : {};
  return Object.fromEntries(Object.entries(fields).map(([key, message]) => [FORM_FIELD[key] ?? key, message]));
}

export function describeServerErrors(err: unknown, lead: string): string {
  const names = Object.keys(toFormErrors(err)).map((key) => LABELS[key] ?? key);
  if (names.length) return `${lead} Check: ${names.join(", ")}.`;
  return `${lead} ${err instanceof ApplyApiError ? err.message : "Please try again in a moment."}`;
}
