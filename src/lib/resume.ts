import crypto from "node:crypto";

export type UserRole = "HACKER" | "VOLUNTEER" | "ORGANIZER" | "ADMIN";

export type ApplicationStatus =
  | "DRAFT"
  | "SUBMITTED"
  | "UNDER_REVIEW"
  | "ACCEPTED"
  | "CONFIRMED"
  | "DECLINED"
  | "REJECTED"
  | "CHECKED_IN";

export const RESUME_MAX_BYTES = 5 * 1024 * 1024; // 5 MB
export const UPLOAD_URL_TTL_SECONDS = 120; // 2 minutes to start upload
export const DOWNLOAD_URL_TTL_SECONDS = 300; // 5 minutes for viewing

export const ALLOWED_RESUME_MIME_TYPES = new Set([
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

export const EDITABLE_APP_STATUSES = new Set<ApplicationStatus>([
  "DRAFT",
  "SUBMITTED", // Remove "SUBMITTED" if edits lock once submitted
]);

export function sanitizeFileName(fileName: string): string {
  const base = fileName.split("/").pop()?.split("\\").pop() ?? "resume";
  const cleaned = base.replace(/[^a-zA-Z0-9._-]/g, "_").slice(0, 120);
  return cleaned || "resume";
}

export function buildResumeStorageKey(params: {
  hackathonId: string;
  applicationId: string;
  userId: string;
  fileName: string;
}): string {
  const safeName = sanitizeFileName(params.fileName);
  const nonce = crypto.randomUUID();
  return `resumes/${params.hackathonId}/${params.applicationId}/${params.userId}/${nonce}-${safeName}`;
}

export function canViewResume(params: {
  userId: string;
  userRole: UserRole;
  applicantId: string;
}): boolean {
  if (params.userId === params.applicantId) return true;
  return params.userRole === "ORGANIZER" || params.userRole === "ADMIN";
}