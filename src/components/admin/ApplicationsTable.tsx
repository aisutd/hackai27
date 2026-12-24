"use client";

import type { AdminApplicationItem } from "@/types/admin-applications";

interface ApplicationsTableProps {
  items: AdminApplicationItem[];
  selectedId: string | null;
  loading: boolean;
  onSelect: (app: AdminApplicationItem) => void;
}

const STATUS_BADGE: Record<string, string> = {
  ACCEPTED: "bg-[#22c55e] text-[var(--ink)]",
  CONFIRMED: "bg-[#16a34a] text-white",
  CHECKED_IN: "bg-[var(--rift)] text-white",
  REJECTED: "bg-[var(--verse)] text-white",
  UNDER_REVIEW: "bg-[var(--pow)] text-[var(--ink)]",
  SUBMITTED: "bg-[var(--paper)] text-[var(--ink)]",
};

export function ApplicationsTable({
  items,
  selectedId,
  loading,
  onSelect,
}: ApplicationsTableProps) {
  if (!loading && items.length === 0) {
    return (
      <div className="panel bg-[var(--page)] p-10 text-center text-[var(--ink)]">
        <p className="display text-3xl">NO APPLICATIONS MATCH</p>
        <p className="mt-2 text-sm">Try clearing search text, wave, or duplicate filters.</p>
      </div>
    );
  }

  return (
    <div className="panel overflow-x-auto bg-[var(--cream)] text-[var(--ink)]">
      <table className="w-full border-collapse text-left text-sm">
        <thead>
          <tr className="border-b-4 border-[var(--ink)] bg-[var(--paper)] font-[var(--ff-display)] text-lg uppercase">
            <th className="px-4 py-3">Applicant</th>
            <th className="px-4 py-3">Academic</th>
            <th className="px-4 py-3">Wave / Org</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3">Score</th>
            <th className="px-4 py-3">Meal</th>
            <th className="px-4 py-3 text-right">Action</th>
          </tr>
        </thead>
        <tbody>
          {items.map((app) => {
            const fullName =
              `${app.user?.firstName ?? ""} ${app.user?.lastName ?? ""}`.trim() || "Unknown";
            const isSelected = app.id === selectedId;
            const matchStatus = app.orgHistory?.matchStatus ?? "UNMATCHED";

            return (
              <tr
                key={app.id}
                onClick={() => onSelect(app)}
                className={`cursor-pointer border-b-2 border-[var(--ink)]/20 transition-colors hover:bg-[var(--page)] ${
                  isSelected ? "bg-[var(--pow)]/35" : ""
                }`}
              >
                <td className="px-4 py-3 align-top">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-bold">{fullName}</span>
                    {app.isDuplicate && (
                      <span className="border-2 border-[var(--ink)] bg-[var(--verse-bright)] px-1.5 py-0.5 font-mono text-[10px] font-bold text-white">
                        DUPE ({app.duplicateKeys.length})
                      </span>
                    )}
                  </div>
                  <div className="font-mono text-xs text-[var(--ink)]/75">
                    {app.user?.email ?? "—"}
                  </div>
                  {app.user?.utdNetId && (
                    <div className="font-mono text-[11px] text-[var(--rift)]">
                      NetID: {app.user.utdNetId}
                    </div>
                  )}
                </td>

                <td className="px-4 py-3 align-top">
                  <div className="font-medium">{app.major ?? "—"}</div>
                  <div className="text-xs text-[var(--ink)]/75">
                    {[app.year, app.graduationYear].filter(Boolean).join(" · ") || app.school || "—"}
                  </div>
                </td>

                <td className="px-4 py-3 align-top">
                  <div className="flex flex-wrap gap-1.5">
                    <span className="border-2 border-[var(--ink)] bg-white px-2 py-0.5 font-mono text-[11px] font-bold">
                      {app.submissionWave ?? "NONE"}
                    </span>
                    <span
                      className={`border-2 border-[var(--ink)] px-2 py-0.5 font-mono text-[11px] font-bold ${
                        matchStatus === "MATCHED"
                          ? "bg-[var(--rift-pale)] text-[var(--ink)]"
                          : "bg-black/10 text-[var(--ink)]/75"
                      }`}
                    >
                      {matchStatus}
                      {app.orgHistory?.priorityScore ? ` (${app.orgHistory.priorityScore})` : ""}
                    </span>
                  </div>
                </td>

                <td className="px-4 py-3 align-top">
                  <span
                    className={`inline-block border-2 border-[var(--ink)] px-2 py-0.5 font-mono text-[11px] font-bold ${
                      STATUS_BADGE[app.status] ?? "bg-white text-[var(--ink)]"
                    }`}
                  >
                    {app.status}
                  </span>
                </td>

                <td className="px-4 py-3 align-top font-mono font-bold">
                  {app.avgReviewScore !== null ? app.avgReviewScore.toFixed(1) : "—"}
                  <span className="ml-1 text-xs font-normal text-[var(--ink)]/65">
                    ({app.reviews.length})
                  </span>
                </td>

                <td className="px-4 py-3 align-top font-mono text-xs">
                  {app.mealGroup ?? "—"}
                </td>

                <td
                  className="px-4 py-3 text-right align-top"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={() => onSelect(app)}
                    className="btn btn--pow !px-3 !py-1.5 !text-sm"
                  >
                    REVIEW
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}