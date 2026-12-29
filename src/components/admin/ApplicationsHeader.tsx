"use client";

interface ApplicationsHeaderProps {
  total: number;
  pageCount: number;
  duplicateCount: number;
  avgScore: number | null;
  loading: boolean;
  onRefresh: () => void;
}

export function ApplicationsHeader({
  total,
  pageCount,
  duplicateCount,
  avgScore,
  loading,
  onRefresh,
}: ApplicationsHeaderProps) {
  return (
    <header className="flex flex-wrap items-end justify-between gap-4 border-b-4 border-[var(--ink)] pb-5">
      <div className="space-y-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="sticker sticker--pow">ADMIN CONSOLE</span>
          <span className="sticker">REVIEWS &amp; DECISIONS</span>
        </div>
        <h1 className="display text-[clamp(36px,4.5vw,64px)] text-[var(--cream)]">
          APPLICATIONS
        </h1>
        <p className="max-w-2xl text-sm text-[var(--paper)]/90">
          Filter by wave, status, org match, or duplicates. Score reviews and record final
          decisions with meal group assignments.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="grid grid-cols-3 gap-2">
          <StatBox label="MATCHED" value={String(total)} accent="var(--paper)" />
          <StatBox label="DUPES (PAGE)" value={String(duplicateCount)} accent="var(--verse-bright)" />
          <StatBox
            label="AVG SCORE"
            value={avgScore !== null ? avgScore.toFixed(1) : "—"}
            accent="var(--pow)"
          />
        </div>
        <button
          type="button"
          onClick={onRefresh}
          disabled={loading}
          className="btn btn--pow disabled:opacity-60"
        >
          {loading ? "LOADING..." : `REFRESH (${pageCount})`}
        </button>
      </div>
    </header>
  );
}

function StatBox({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <div className="border-3 border-[var(--ink)] bg-[var(--deep-2)] px-3 py-2 shadow-[4px_4px_0_var(--ink)]">
      <div className="pixel text-[9px] text-[var(--cream)]/70">{label}</div>
      <div className="display text-2xl leading-tight" style={{ color: accent }}>
        {value}
      </div>
    </div>
  );
}