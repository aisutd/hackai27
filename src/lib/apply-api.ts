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
  major?: string | null;
  year?: string | null;
  levelOfStudy?: string | null;
  lookingForJobs?: boolean;
  isOver18?: boolean;
  agreedToTerms?: boolean;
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
    firstName: string;
    lastName: string;
    email: string;
    utdNetId: string | null;
    utdEmail: string | null;
    discordTag: string;
  };
  application: {
    school: string | null;
    major: string;
    year: string;
    lookingForJobs: boolean;
    isOver18: boolean;
    agreedToTerms: boolean;
    shirtSize: string;
    dietaryRestrictions: string[];
    gender: string;
    race: string;
    resumeFileId?: string | null;
    answersJson: Record<string, unknown>;
  };
}

export class ApplyApiError extends Error {
  status: number;
  code?: string;

  constructor(status: number, message: string, code?: string) {
    super(message);
    this.status = status;
    this.code = code;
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

export async function uploadResumeToPresignedUrl(params: {
  applicationId: string;
  file: File;
}): Promise<UploadUrlResponse> {
  const res = await fetch(ROUTES.uploadUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      applicationId: params.applicationId,
      fileName: params.file.name,
      mimeType: params.file.type || "application/pdf",
      fileSize: params.file.size,
    }),
  });
  const meta = await parseJson<UploadUrlResponse>(res);

  const putRes = await fetch(meta.uploadUrl, {
    method: "PUT",
    headers: { "Content-Type": params.file.type || "application/pdf" },
    body: params.file,
  });
  if (!putRes.ok) {
    throw new ApplyApiError(putRes.status, "Resume upload to storage failed.", "UPLOAD_FAILED");
  }

  return meta;
}