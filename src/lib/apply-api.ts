import { APPLY_LINKS } from "@/data/application";

export type MealGroup = "EARTH_1" | "EARTH_2" | "EARTH_3" | "EARTH_4" | "STAFF_VIP";

export function formatMealGroup(group: MealGroup | string | null | undefined): string {
  switch (group) {
    case "EARTH_1":
      return "Earth 1";
    case "EARTH_2":
      return "Earth 2";
    case "EARTH_3":
      return "Earth 3";
    case "EARTH_4":
      return "Earth 4";
    case "STAFF_VIP":
      return "Staff / VIP";
    default:
      return "Pending";
  }
}

export type ApplicationStatus =
  | "DRAFT"
  | "SUBMITTED"
  | "UNDER_REVIEW"
  | "ACCEPTED"
  | "CONFIRMED"
  | "DECLINED"
  | "REJECTED"
  | "CHECKED_IN";

export interface BackendUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  utdEmail?: string | null;
  utdNetId?: string | null;
  discordTag?: string | null;
  phoneNumber?: string | null;
}

export interface BackendApplication {
  id: string;
  hackathonId: string;
  userId: string;
  status: ApplicationStatus;
  submissionWave?: "PRIORITY" | "NORMAL" | "LATE" | null;
  qrToken: string | null;
  mealGroup?: MealGroup | null;
  resumeFileId?: string | null;
  school?: string | null;
  schoolchoice? : string | null;
  major?: string | null;
  year?: string | null;
  levelOfStudy?: string | null;
  lookingForJobs?: boolean;
  isOver18?: boolean;
  agreedToTerms?: boolean;
  shareResumeWithSponsors?: boolean;
  pictureRelease?: boolean;
  githubUrl?: string | null;
  linkedinUrl?: string | null;
  portfolioUrl?: string | null;
  shirtSize?: string | null;
  dietaryRestrictions?: string[];
  dietaryNotes?: string | null;
  gender?: string | null;
  race?: string | null;
  answersJson?: Record<string, unknown> | null;
}

export interface MyApplicationResponse {
  user: BackendUser | null;
  application: BackendApplication | null;
}

export interface ApplicationPayload {
  user: {
    firstName?: string;
    lastName?: string;
    email: string;
    utdNetId: string | null;
    utdEmail: string | null;
    discordTag: string;
  };
  application: {
    school: string | null;
    schoolchoice: string | null;
    major: string;
    year: string;
    lookingForJobs: boolean;
    isOver18: boolean;
    agreedToTerms: boolean;
    shareResumeWithSponsors: boolean;
    pictureRelease: boolean;
    linkedinUrl: string | null;
    githubUrl: string | null;
    portfolioUrl: string | null;
    shirtSize: string;
    dietaryRestrictions: string[];
    dietaryNotes: string | null;
    gender: string;
    race: string;
    resumeFileId?: string | null;
    answersJson: Record<string, unknown>;
  };
}

export class ApplyApiError extends Error {
  status: number;
  code?: string;
  /** Field name → message, when the server rejects specific answers. */
  fields?: Record<string, string>;

  constructor(status: number, message: string, code?: string, fields?: Record<string, string>) {
    super(message);
    this.status = status;
    this.code = code;
    this.fields = fields;
  }
}

const ROUTES = {
  me: (APPLY_LINKS as Record<string, string>).me ?? "/api/applications/me",
  draft: (APPLY_LINKS as Record<string, string>).draft ?? "/api/applications/draft",
  submit: APPLY_LINKS.submit ?? "/api/applications/submit",
  rsvp: (APPLY_LINKS as Record<string, string>).rsvp ?? "/api/applications/rsvp",
  uploadUrl: (APPLY_LINKS as Record<string, string>).uploadUrl ?? "/api/files/upload-url",
};

async function parseJson<T>(res: Response): Promise<T> {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new ApplyApiError(
      res.status,
      data?.error?.message ?? data?.error ?? `Request failed (${res.status})`,
      data?.error?.code ?? data?.code,
      data?.error?.fields,
    );
  }
  return data as T;
}

export function fetchMyApplication(signal?: AbortSignal): Promise<MyApplicationResponse> {
  return fetch(ROUTES.me, { method: "GET", cache: "no-store", signal }).then((r) =>
    parseJson<MyApplicationResponse>(r),
  );
}

export function saveDraftApplication(payload: Partial<ApplicationPayload>): Promise<MyApplicationResponse> {
  return fetch(ROUTES.draft, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }).then((r) => parseJson<MyApplicationResponse>(r));
}

export function submitApplicationRequest(payload: ApplicationPayload): Promise<MyApplicationResponse> {
  return fetch(ROUTES.submit, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }).then((r) => parseJson<MyApplicationResponse>(r));
}

export function respondToAcceptance(status: "CONFIRMED" | "DECLINED"): Promise<MyApplicationResponse> {
  return fetch(ROUTES.rsvp, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  }).then((r) => parseJson<MyApplicationResponse>(r));
}

export interface UploadUrlResponse {
  uploadUrl: string;
  storageKey: string;
  expiresIn: number;
  maxBytes: number;
  fileId?: string; // Present only if your backend records the File row on upload-url
}

/** Uploads straight to storage, then tells the server to attach the file to the application. */
export async function uploadResume(applicationId: string, file: File, mimeType: string): Promise<void> {
  const meta = await fetch(ROUTES.uploadUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ applicationId, fileName: file.name, mimeType, fileSize: file.size }),
  }).then((r) => parseJson<UploadUrlResponse>(r));

  const putRes = await fetch(meta.uploadUrl, {
    method: "PUT",
    headers: { "Content-Type": mimeType },
    body: file,
  });
  if (!putRes.ok) {
    throw new ApplyApiError(putRes.status, "Resume upload to storage failed.", "UPLOAD_FAILED");
  }

  await fetch("/api/files/confirm", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ applicationId, storageKey: meta.storageKey, fileName: file.name, mimeType }),
  }).then((r) => parseJson(r));
}

export async function removeResume(applicationId: string): Promise<void> {
  await fetch(`/api/files/remove?applicationId=${encodeURIComponent(applicationId)}`, { method: "DELETE" }).then((r) =>
    parseJson(r),
  );
}

export async function fetchResumeName(applicationId: string): Promise<string> {
  const res = await fetch(`/api/files/download?applicationId=${encodeURIComponent(applicationId)}&format=json`, {
    cache: "no-store",
  });
  return (await parseJson<{ fileName: string }>(res)).fileName;
}
