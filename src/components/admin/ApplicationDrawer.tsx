"use client";

import { useEffect, useState } from "react";
import type {
  AdminApplicationItem,
  MealGroup,
  ReviewRecommendation,
} from "@/types/admin-applications";

const RECOMMENDATIONS: ReviewRecommendation[] = [
  "STRONG_ACCEPT",
  "ACCEPT",
  "WAITLIST",
  "REJECT",
];

const MEAL_GROUPS: MealGroup[] = [
  "EARTH_1",
  "EARTH_2",
  "EARTH_3",
  "EARTH_4",
  "STAFF_VIP",
];

interface ApplicationDrawerProps {
  application: AdminApplicationItem | null;
  onClose: () => void;
  onSaveReview: (
    applicationId: string,
    payload: {
      score: number | null;
      recommendation: ReviewRecommendation | null;
      notesInternal: string | null;
    },
  ) => Promise<void>;
  onSaveDecision: (
    applicationId: string,
    payload: {
      status: "ACCEPTED" | "REJECTED";
      mealGroup: MealGroup | null;
    },
  ) => Promise<void>;
}

export function ApplicationDrawer({
  application,
  onClose,
  onSaveReview,
  onSaveDecision,
}: ApplicationDrawerProps) {
  const [score, setScore] = useState<string>("");
  const [recommendation, setRecommendation] = useState<"" | ReviewRecommendation>("");
  const [notesInternal, setNotesInternal] = useState<string>("");

  const [decisionStatus, setDecisionStatus] = useState<"ACCEPTED" | "REJECTED">("ACCEPTED");
  const [mealGroup, setMealGroup] = useState<"" | MealGroup>("");

  const [busy, setBusy] = useState<"review" | "decision" | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);

  useEffect(() => {
    if (!application) return;
    const latest = application.reviews[0];
    setScore(latest?.score != null ? String(latest.score) : "");
    setRecommendation(latest?.recommendation ?? "");
    setNotesInternal(latest?.notesInternal ?? "");
    setDecisionStatus(application.status === "REJECTED" ? "REJECTED" : "ACCEPTED");
    setMealGroup(application.mealGroup ?? "");
    setLocalError(null);
  }, [application]);

  if (!application) return null;

  const fullName =
    `${application.user?.firstName ?? ""} ${application.user?.lastName ?? ""}`.trim() ||
    "Applicant";

  async function handleReviewSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!application) return;
    setBusy("review");
    setLocalError(null);
    try {
      const parsedScore = score.trim() === "" ? null : Number(score);
      if (
        parsedScore !== null &&
        (!Number.isInteger(parsedScore) || parsedScore < 1 || parsedScore > 10)
      ) {
        setLocalError("Score must be an integer between 1 and 10.");
        return;
      }
      await onSaveReview(application.id, {
        score: parsedScore,
        recommendation: recommendation || null,
        notesInternal: notesInternal.trim() ? notesInternal : null,
      });
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : "Failed to save review.");
    } finally {
      setBusy(null);
    }
  }

  async function handleDecisionSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!application) return;
    setBusy("decision");
    setLocalError(null);
    try {
      await onSaveDecision(application.id, {
        status: decisionStatus,
        mealGroup: decisionStatus === "REJECTED" ? null : mealGroup || null,
      });
    } catch (err) {
      setLocalError(err instanceof Error ? err.message : "Failed to save decision.");
    } finally {
      setBusy(null);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70"
      role="dialog"
      aria-modal="true"
      aria-label={`Review ${fullName}`}
      onClick={onClose}
    >
      <aside
        className="h-full w-full max-w-xl overflow-y-auto border-l-4 border-[var(--ink)] bg-[var(--deep-2)] p-6 text-[var(--cream)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b-2 border-white/15 pb-4">
          <div>
            <span className="sticker sticker--pow">{application.status}</span>
            <h2 className="display mt-2 text-3xl">{fullName}</h2>
            <p className="font-mono text-xs text-[var(--paper)]">{application.user?.email}</p>
          </div>
          <button type="button" onClick={onClose} className="btn !px-3 !py-1.5 !text-sm">
            CLOSE
          </button>
        </div>

        {application.isDuplicate && (
          <div className="mt-4 border-3 border-[var(--ink)] bg-[var(--verse)] p-3 text-xs text-white">
            <div className="font-bold uppercase">Duplicate Signals Detected</div>
            <div className="mt-1 font-mono">{application.duplicateKeys.join(", ")}</div>
          </div>
        )}

        <div className="mt-4 grid grid-cols-2 gap-3 border-2 border-white/10 bg-[var(--deep)] p-3 text-xs">
          <div>
            <span className="text-white/60">NetID:</span>{" "}
            <span className="font-mono">{application.user?.utdNetId ?? "—"}</span>
          </div>
          <div>
            <span className="text-white/60">Wave:</span>{" "}
            <span className="font-mono">{application.submissionWave ?? "—"}</span>
          </div>
          <div>
            <span className="text-white/60">Org Match:</span>{" "}
            <span className="font-mono">
              {application.orgHistory?.matchStatus ?? "UNMATCHED"} (
              {application.orgHistory?.priorityScore ?? 0} pts)
            </span>
          </div>
          <div>
            <span className="text-white/60">Shirt / Diet:</span>{" "}
            <span>
              {application.shirtSize ?? "—"} /{" "}
              {application.dietaryRestrictions.length
                ? application.dietaryRestrictions.join(", ")
                : "None"}
            </span>
          </div>
        </div>

        {localError && (
          <div className="mt-4 border-2 border-[var(--verse-bright)] bg-[var(--verse)]/30 p-3 text-sm text-[var(--cream)]">
            {localError}
          </div>
        )}

        {/* Review Form */}
        <form onSubmit={handleReviewSubmit} className="mt-6 space-y-3 border-t-2 border-white/15 pt-5">
          <h3 className="display text-2xl text-[var(--pow)]">REVIEW RUBRIC</h3>
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1 text-xs">
              <span>Score (1–10)</span>
              <input
                type="number"
                min={1}
                max={10}
                value={score}
                onChange={(e) => setScore(e.target.value)}
                className="border-2 border-[var(--ink)] bg-[var(--deep)] px-3 py-2 text-sm text-white"
              />
            </label>
            <label className="flex flex-col gap-1 text-xs">
              <span>Recommendation</span>
              <select
                value={recommendation}
                onChange={(e) => setRecommendation(e.target.value as "" | ReviewRecommendation)}
                className="border-2 border-[var(--ink)] bg-[var(--deep)] px-3 py-2 text-sm text-white"
              >
                <option value="">None</option>
                {RECOMMENDATIONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label className="flex flex-col gap-1 text-xs">
            <span>Internal Notes</span>
            <textarea
              rows={4}
              value={notesInternal}
              onChange={(e) => setNotesInternal(e.target.value)}
              className="border-2 border-[var(--ink)] bg-[var(--deep)] px-3 py-2 text-sm text-white"
            />
          </label>
          <button
            type="submit"
            disabled={busy !== null}
            className="btn btn--pow disabled:opacity-60"
          >
            {busy === "review" ? "SAVING REVIEW..." : "SAVE REVIEW"}
          </button>
        </form>

        {/* Decision Form */}
        <form onSubmit={handleDecisionSubmit} className="mt-6 space-y-3 border-t-2 border-white/15 pt-5">
          <h3 className="display text-2xl text-[var(--rift-pale)]">FINAL DECISION</h3>
          <div className="grid grid-cols-2 gap-3">
            <label className="flex flex-col gap-1 text-xs">
              <span>Decision</span>
              <select
                value={decisionStatus}
                onChange={(e) =>
                  setDecisionStatus(e.target.value as "ACCEPTED" | "REJECTED")
                }
                className="border-2 border-[var(--ink)] bg-[var(--deep)] px-3 py-2 text-sm text-white"
              >
                <option value="ACCEPTED">ACCEPTED</option>
                <option value="REJECTED">REJECTED</option>
              </select>
            </label>
            <label className="flex flex-col gap-1 text-xs">
              <span>Meal Group</span>
              <select
                disabled={decisionStatus === "REJECTED"}
                value={mealGroup}
                onChange={(e) => setMealGroup(e.target.value as "" | MealGroup)}
                className="border-2 border-[var(--ink)] bg-[var(--deep)] px-3 py-2 text-sm text-white disabled:opacity-50"
              >
                <option value="">Unassigned</option>
                {MEAL_GROUPS.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <button
            type="submit"
            disabled={busy !== null}
            className="btn btn--primary disabled:opacity-60"
          >
            {busy === "decision" ? "APPLYING..." : `SET ${decisionStatus}`}
          </button>
        </form>
      </aside>
    </div>
  );
}