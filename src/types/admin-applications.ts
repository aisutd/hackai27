export type ApplicationStatus =
  | "DRAFT"
  | "SUBMITTED"
  | "UNDER_REVIEW"
  | "ACCEPTED"
  | "CONFIRMED"
  | "DECLINED"
  | "REJECTED"
  | "CHECKED_IN";

export type SubmissionWave = "PRIORITY" | "NORMAL" | "LATE";
export type ReviewRecommendation = "STRONG_ACCEPT" | "ACCEPT" | "WAITLIST" | "REJECT";
export type MealGroup = "EARTH_1" | "EARTH_2" | "EARTH_3" | "EARTH_4" | "STAFF_VIP";
export type MatchStatus = "MATCHED" | "UNMATCHED";

export interface ApplicantSummary {
  id: string;
  email: string;
  phoneNumber: string | null;
  utdEmail: string | null;
  utdNetId: string | null;
  firstName: string;
  lastName: string;
  discordTag: string | null;
}

export interface OrgHistorySummary {
  id: string;
  matchStatus: MatchStatus;
  matchedBy: "UTD_NET_ID" | "UTD_EMAIL" | null;
  matchedValue: string | null;
  eventsAttendedCount: number;
  workshopsAttendedCount: number;
  totalAttendedCount: number;
  heldPriorMembership: boolean;
  hadActiveMembership: boolean;
  priorityScore: number;
}

export interface ApplicationReviewSummary {
  id: string;
  score: number | null;
  recommendation: ReviewRecommendation | null;
  notesInternal?: string | null;
  reviewerId: string | null;
  updatedAt: string;
}

export interface AdminApplicationItem {
  id: string;
  hackathonId: string;
  userId: string;
  status: ApplicationStatus;
  submissionWave: SubmissionWave | null;
  school: string | null;
  major: string | null;
  year: string | null;
  graduationYear: number | null;
  githubUrl: string | null;
  linkedinUrl: string | null;
  portfolioUrl: string | null;
  dietaryRestrictions: string[];
  dietaryNotes: string | null;
  shirtSize: string | null;
  mealGroup: MealGroup | null;
  submittedAt: string | null;
  decidedAt: string | null;
  user: ApplicantSummary | null;
  orgHistory: OrgHistorySummary | null;
  reviews: ApplicationReviewSummary[];
  avgReviewScore: number | null;
  isDuplicate: boolean;
  duplicateKeys: string[];
}

export interface ApplicationsFilters {
  hackathonId: string;
  wave: "" | SubmissionWave;
  status: "" | ApplicationStatus;
  matchStatus: "" | MatchStatus;
  duplicatesOnly: boolean;
  q: string;
  page: number;
  pageSize: number;
}

export interface ApplicationsResponse {
  items: AdminApplicationItem[];
  pagination: {
    page: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
}