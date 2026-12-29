import type {
  ApplicationsFilters,
  ApplicationsResponse,
  ApplicationReviewSummary,
  AdminApplicationItem,
  MealGroup,
  ReviewRecommendation,
} from "@/types/admin-applications";

interface ApiErrorPayload {
  error?: {
    code?: string;
    message?: string;
    fields?: Record<string, string>;
  };
}

async function parseJsonResponse<T>(res: Response): Promise<T> {
  const data = (await res.json().catch(() => ({}))) as T & ApiErrorPayload;
  if (!res.ok) {
    throw new Error(data.error?.message || `Request failed (${res.status})`);
  }
  return data;
}

export async function fetchApplications(filters: ApplicationsFilters): Promise<ApplicationsResponse> {
  const params = new URLSearchParams();
  if (filters.hackathonId.trim()) params.set("hackathonId", filters.hackathonId.trim());
  if (filters.wave) params.set("wave", filters.wave);
  if (filters.status) params.set("status", filters.status);
  if (filters.matchStatus) params.set("matchStatus", filters.matchStatus);
  if (filters.duplicatesOnly) params.set("duplicatesOnly", "true");
  if (filters.q.trim()) params.set("q", filters.q.trim());
  params.set("page", String(filters.page));
  params.set("pageSize", String(filters.pageSize));

  const res = await fetch(`/api/admin/applications?${params.toString()}`, {
    cache: "no-store",
  });
  return parseJsonResponse<ApplicationsResponse>(res);
}

export async function submitApplicationReview(
  applicationId: string,
  payload: {
    score: number | null;
    recommendation: ReviewRecommendation | null;
    notesInternal: string | null;
  },
): Promise<{ review: ApplicationReviewSummary }> {
  const res = await fetch(`/api/admin/applications/${applicationId}/review`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return parseJsonResponse<{ review: ApplicationReviewSummary }>(res);
}

export async function submitApplicationDecision(
  applicationId: string,
  payload: {
    status: "ACCEPTED" | "REJECTED";
    mealGroup: MealGroup | null;
  },
): Promise<{ application: AdminApplicationItem }> {
  const res = await fetch(`/api/admin/applications/${applicationId}/decision`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return parseJsonResponse<{ application: AdminApplicationItem }>(res);
}