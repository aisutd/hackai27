import Link from "next/link";
import { Suspense } from "react";
import { buildLoginRedirect, requirePageRole } from "@/lib/page-auth";
import { AdminNav } from "@/components/admin/AdminNav";
import { AdminOverviewCards } from "@/components/admin/AdminOverviewCards";
import { ApplicationsSection } from "@/components/admin/ApplicationsSection";
import { EventContentSection } from "@/components/admin/EventContentSection";
import { MembersSection } from "@/components/admin/MembersSection";
import { OpsSection } from "@/components/admin/OpsSection";
import {
  getAdminPortalData,
  parseAdminSection,
  type AdminApplicationRow,
  type AdminCheckInRow,
  type AdminItemRow,
  type AdminMemberRow,
  type AdminQueueEntryRow,
  type AdminScanRow,
  type AdminScheduleRow,
  type AdminSponsorRow,
} from "@/lib/admin-data";

interface AdminPageProps {
  searchParams: Promise<{ tab?: string; event?: string }>;
}

export const instant = false;

export default async function AdminPage({ searchParams }: AdminPageProps) {
  const { tab, event } = await searchParams;
  const query = new URLSearchParams();
  if (tab) query.set("tab", tab);
  if (event) query.set("event", event);
  const currentPath = query.size ? `/admin?${query.toString()}` : "/admin";

  await requirePageRole(["ADMIN", "ORGANIZER"], {
    loginRedirectTo: buildLoginRedirect(currentPath),
    forbiddenRedirectTo: "/?error=forbidden",
    // useNotFound: true, // swap in if you prefer 404 over redirect
  });

  const activeSection = parseAdminSection(tab);
  const data = await getAdminPortalData(event);

  const applications = data.applications as unknown as AdminApplicationRow[];
  const sponsors = data.sponsors as unknown as AdminSponsorRow[];
  const scheduleItems = data.scheduleItems as unknown as AdminScheduleRow[];
  const items = data.items as unknown as AdminItemRow[];
  const queueEntries = data.queueEntries as unknown as AdminQueueEntryRow[];
  const recentCheckIns = data.recentCheckIns as unknown as AdminCheckInRow[];
  const recentScans = data.recentScans as unknown as AdminScanRow[];
  const members = data.users as unknown as AdminMemberRow[];

  const confirmedOrCheckedIn = applications.filter(
    (a) => a.status === "CONFIRMED" || a.status === "CHECKED_IN",
  ).length;

  const contentTotal =
    data.faqs.length + data.tracks.length + sponsors.length + scheduleItems.length;

  return (
    <div className="site min-h-screen bg-white/10 backdrop-blur-2xl px-[var(--pad-x)] py-8">
    <Suspense fallback={<div>Loading admin dashboard...</div>}></Suspense>
      <main className="site-main mx-auto max-w-7xl space-y-6">
        <header className="panel halftone bg-[var(--deep-2)] p-6 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <span className="sticker">ORGANIZER COMMAND</span>
              <h1 className="display mt-3 text-4xl text-[var(--pow)] sm:text-6xl">
                {data.hackathon?.name ?? "Hackathon"} Admin
              </h1>
              <p className="mt-2 text-sm text-[var(--cream)] sm:text-base">
                Command hub for applications, event content, live check-in/scan ops, and portal
                accounts.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {data.hackathon && (
                <div className="border-3 border-[var(--ink)] bg-[var(--cream)] px-3 py-2 font-mono text-xs font-bold text-[var(--ink)] shadow-[4px_4px_0_var(--ink)]">
                  CAP: {applications.length} / {data.hackathon.maxCapacity}
                </div>
              )}
              <Link href="/admin/applications" className="btn btn--primary">
                Applications Console
              </Link>
            </div>
          </div>

          <div className="mt-6">
            <AdminNav
              active={activeSection}
              counts={{
                applications: applications.length,
                content: contentTotal,
                checkIns: recentCheckIns.length,
                members: members.length,
              }}
            />
          </div>
        </header>

        <AdminOverviewCards
          totalApps={applications.length}
          confirmedOrCheckedIn={confirmedOrCheckedIn}
          checkInCount={recentCheckIns.length}
          scanCount={recentScans.length}
          memberCount={members.length}
        />

        {activeSection === "applications" && (
          <ApplicationsSection
            total={applications.length}
            confirmedOrCheckedIn={confirmedOrCheckedIn}
            recentRows={applications.slice(0, 12)}
          />
        )}

        {activeSection === "content" && (
          <EventContentSection
            faqsCount={data.faqs.length}
            tracksCount={data.tracks.length}
            sponsorsCount={sponsors.length}
            scheduleCount={scheduleItems.length}
            sponsors={sponsors}
            scheduleItems={scheduleItems}
          />
        )}

        {activeSection === "ops" && (
          <OpsSection
            walkInEnabled={data.hackathon?.walkInEnabled ?? false}
            nextWalkInNumber={data.hackathon?.nextWalkInNumber ?? 1}
            items={items}
            queueEntries={queueEntries}
            recentCheckIns={recentCheckIns}
            recentScans={recentScans}
          />
        )}

        {activeSection === "members" && <MembersSection members={members} />}
      </main>
    </div>
  );
}