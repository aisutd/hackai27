"use client";

import type {
  ApplicationsFilters,
  ApplicationStatus,
  MatchStatus,
  SubmissionWave,
} from "@/types/admin-applications";

const WAVES: SubmissionWave[] = ["PRIORITY", "NORMAL", "LATE"];
const STATUSES: ApplicationStatus[] = [
  "DRAFT",
  "SUBMITTED",
  "UNDER_REVIEW",
  "ACCEPTED",
  "CONFIRMED",
  "DECLINED",
  "REJECTED",
  "CHECKED_IN",
];
const MATCH_STATUSES: MatchStatus[] = ["MATCHED", "UNMATCHED"];

interface ApplicationsFiltersProps {
  filters: ApplicationsFilters;
  onChange: (next: Partial<ApplicationsFilters>) => void;
  onReset: () => void;
  onExport?: () => void;
}

export function ApplicationsFiltersBar({
  filters,
  onChange,
  onReset,
  onExport
}: ApplicationsFiltersProps) {
  return (
    <section
      aria-label="Application filters"
      className="panel halftone bg-[var(--deep-2)] p-4 text-[var(--cream)]"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
        <label className="flex flex-col gap-1 lg:col-span-2">
          <span className="pixel text-[9px] text-[var(--pow)]">SEARCH</span>
          <input
            type="search"
            value={filters.q}
            onChange={(e) => onChange({ q: e.target.value, page: 1 })}
            placeholder="Name, email, NetID, school, major..."
            className="border-3 border-[var(--ink)] bg-[var(--deep)] px-3 py-2 text-sm text-white placeholder:text-white/40"
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="pixel text-[9px] text-[var(--paper)]">WAVE</span>
          <select
            value={filters.wave}
            onChange={(e) =>
              onChange({ wave: e.target.value as "" | SubmissionWave, page: 1 })
            }
            className="border-3 border-[var(--ink)] bg-[var(--deep)] px-3 py-2 text-sm text-white"
          >
            <option value="">All Waves</option>
            {WAVES.map((w) => (
              <option key={w} value={w}>
                {w}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1">
          <span className="pixel text-[9px] text-[var(--paper)]">STATUS</span>
          <select
            value={filters.status}
            onChange={(e) =>
              onChange({ status: e.target.value as "" | ApplicationStatus, page: 1 })
            }
            className="border-3 border-[var(--ink)] bg-[var(--deep)] px-3 py-2 text-sm text-white"
          >
            <option value="">All Statuses</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-1">
          <span className="pixel text-[9px] text-[var(--rift-pale)]">ORG MATCH</span>
          <select
            value={filters.matchStatus}
            onChange={(e) =>
              onChange({ matchStatus: e.target.value as "" | MatchStatus, page: 1 })
            }
            className="border-3 border-[var(--ink)] bg-[var(--deep)] px-3 py-2 text-sm text-white"
          >
            <option value="">All Matches</option>
            {MATCH_STATUSES.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>
        </label>

        {/* <label className="flex flex-col gap-1">
          <span className="pixel text-[9px] text-[var(--cream)]/80">HACKATHON ID</span>
          <input
            type="text"
            value={filters.hackathonId}
            onChange={(e) => onChange({ hackathonId: e.target.value, page: 1 })}
            placeholder="Optional ID"
            className="border-3 border-[var(--ink)] bg-[var(--deep)] px-3 py-2 font-mono text-xs text-white placeholder:text-white/40"
          />
        </label> */}
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t-2 border-white/10 pt-3">
        <label className="inline-flex cursor-pointer items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={filters.duplicatesOnly}
            onChange={(e) => onChange({ duplicatesOnly: e.target.checked, page: 1 })}
            className="h-4 w-4 accent-[var(--pow)]"
          />
          <span className="font-semibold text-[var(--cream)]">Duplicates only</span>
          <span className="text-xs text-[var(--paper)]/75">(email, NetID, phone)</span>
        </label>

        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 text-xs text-[var(--paper)]">
            <span>Per page</span>
            <select
              value={filters.pageSize}
              onChange={(e) => onChange({ pageSize: Number(e.target.value), page: 1 })}
              className="border-2 border-[var(--ink)] bg-[var(--deep)] px-2 py-1 text-white"
            >
              {[15, 25, 50, 100].map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </label>
          {onExport && (
            <button
              type="button"
              onClick={onExport}
              className="btn btn--pow !px-4 !py-2 !text-xs"
            >
              EXPORT CSV
            </button>
          )}
          <button
            type="button"
            onClick={onReset}
            className="btn !px-3 !py-1.5 !text-sm"
          >
            RESET
          </button>
        </div>
      </div>
    </section>
  );
}