import { db } from "../../prisma/db";
import { cacheLife } from "next/cache";

export type AdminSection = "applications" | "content" | "ops" | "members";

export function parseAdminSection(value?: string): AdminSection {
  if (value === "content" || value === "ops" || value === "members") {
    return value;
  }
  return "applications";
}

export interface AdminPortalData {
  hackathon: AdminHackathonSummary | null;
  users: AdminMemberRow[];
  applications: AdminApplicationRow[];
  faqs: Array<Record<string, unknown>>;
  tracks: Array<Record<string, unknown>>;
  sponsors: AdminSponsorRow[];
  scheduleItems: AdminScheduleRow[];
  items: AdminItemRow[];
  queueEntries: AdminQueueEntryRow[];
  recentCheckIns: AdminCheckInRow[];
  recentScans: AdminScanRow[];
}

async function loadHackathon(hackathonSlug?: string) {
  const orm = db.orm.public;
  if (hackathonSlug) {
    return orm.Hackathon.where((h) => h.slug.eq(hackathonSlug)).first();
  }
  return orm.Hackathon.orderBy((h) => h.startTime.desc()).first();
}

export async function getAdminPortalData(
  hackathonSlug?: string,
): Promise<AdminPortalData> {
  
  "use cache";
  cacheLife("minutes");
  
  const orm = db.orm.public;
  const hackathon = await loadHackathon(hackathonSlug);

  const users = await orm.User
    .select("id", "clerkId", "email", "utdEmail", "utdNetId", "firstName", "lastName", "discordTag", "role", "createdAt")
    .orderBy((u) => u.createdAt.desc())
    .limit(100)
    .all();

  if (!hackathon) {
    return {
      hackathon: null,
      users: users as unknown as AdminMemberRow[],
      applications: [],
      faqs: [],
      tracks: [],
      sponsors: [],
      scheduleItems: [],
      items: [],
      queueEntries: [],
      recentCheckIns: [],
      recentScans: [],
    };
  }

  const hackathonId = hackathon.id;

  const [
    applications,
    faqs,
    tracks,
    sponsors,
    scheduleItems,
    items,
    queueEntries,
    recentCheckIns,
    recentScans,
  ] = await Promise.all([
    orm.HackerApplication
      .where((a) => a.hackathonId.eq(hackathonId))
      .include("user", (u) => u.select("firstName", "lastName", "email", "utdNetId"))
      .include("orgHistory", (o) => o.select("matchStatus", "priorityScore", "priorMemberships"))
      .include("reviews", (r) => r.count())
      .orderBy((a) => a.updatedAt.desc())
      .limit(50)
      .all(),
    orm.FaqItem
      .where((f) => f.hackathonId.eq(hackathonId))
      .orderBy((f) => f.sortOrder.asc())
      .all(),
    orm.Track
      .where((t) => t.hackathonId.eq(hackathonId))
      .orderBy((t) => t.sortOrder.asc())
      .all(),
    orm.Sponsor
      .where((s) => s.hackathonId.eq(hackathonId))
      .orderBy((s) => s.sortOrder.asc())
      .all(),
    orm.ScheduleItem
      .where((s) => s.hackathonId.eq(hackathonId))
      .orderBy((s) => s.startTime.asc())
      .all(),
    orm.HackathonItem
      .where((i) => i.hackathonId.eq(hackathonId))
      .include("scans", (s) => s.count())
      .orderBy((i) => i.name.asc())
      .all(),
    orm.WalkInQueueEntry
      .where((q) => q.hackathonId.eq(hackathonId))
      .include("application", (a) =>
        a.include("user", (u) => u.select("firstName", "lastName", "utdNetId")),
      )
      .orderBy((q) => q.queueNumber.asc())
      .limit(25)
      .all(),
    orm.HackerCheckIn
      .include("application", (a) =>
        a.where((app) => app.hackathonId.eq(hackathonId))
          .include("user", (u) => u.select("firstName", "lastName")),
      )
      .include("checkedInBy", (u) => u.select("firstName", "lastName"))
      .orderBy((c) => c.checkedInAt.desc())
      .limit(25)
      .all(),
    orm.HackathonItemScan
      .include("item", (i) =>
        i.where((item) => item.hackathonId.eq(hackathonId))
          .select("name", "category"),
      )
      .include("application", (a) =>
        a.include("user", (u) => u.select("firstName", "lastName")),
      )
      .include("scannedBy", (u) => u.select("firstName", "lastName"))
      .orderBy((s) => s.scannedAt.desc())
      .limit(25)
      .all(),
  ]);

  return {
    hackathon,
    users: users as unknown as AdminMemberRow[],
    applications: applications as unknown as AdminApplicationRow[],
    faqs: faqs as Array<Record<string, unknown>>,
    tracks: tracks as Array<Record<string, unknown>>,
    sponsors: sponsors as unknown as AdminSponsorRow[],
    scheduleItems: scheduleItems as unknown as AdminScheduleRow[],
    items: items as unknown as AdminItemRow[],
    queueEntries: queueEntries as unknown as AdminQueueEntryRow[],
    recentCheckIns: recentCheckIns as unknown as AdminCheckInRow[],
    recentScans: recentScans as unknown as AdminScanRow[],
  };
}

export interface AdminHackathonSummary {
  id: string;
  name: string;
  slug: string;
  maxCapacity: number;
  walkInEnabled: boolean;
  nextWalkInNumber: number;
}

export interface AdminApplicationRow {
  id: string;
  status: string;
  submissionWave: string | null;
  user: { firstName: string; lastName: string; email: string; utdNetId: string | null };
  reviews: Array<{ score: number | null }>;
}

export interface AdminSponsorRow {
  id: string;
  name: string;
  tier: string;
}

export interface AdminScheduleRow {
  id: string;
  title: string;
  location: string | null;
  startTime: Date;
}

export interface AdminItemRow {
  id: string;
  name: string;
  category: string;
  isActive: boolean;
  _count: { scans: number };
}

export interface AdminQueueEntryRow {
  id: string;
  queueNumber: number;
  status: string;
  application: { user: { firstName: string; lastName: string; utdNetId: string | null } };
}

export interface AdminCheckInRow {
  id: string;
  method: string;
  isWalkIn: boolean;
  checkedInAt: Date;
  application: { user: { firstName: string; lastName: string } };
}

export interface AdminScanRow {
  id: string;
  scannedAt: Date;
  overrideGroup: boolean;
  item: { name: string; category: string };
  application: { user: { firstName: string; lastName: string } };
}

export interface AdminMemberRow {
  id: string;
  email: string;
  utdEmail: string | null;
  utdNetId: string | null;
  firstName: string;
  lastName: string;
  discordTag: string | null;
  role: string;
  _count?: {
    applications?: number;
    reviews?: number;
    checkInsHandled?: number;
    itemScansHandled?: number;
  };
}