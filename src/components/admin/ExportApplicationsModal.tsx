"use client";

import { useEffect, useMemo, useState } from "react";
import type { ApplicationsFilters } from "@/types/admin-applications";

export type TriStateBool = "" | "true" | "false";

export interface ExportFilterState {
  hackathonId: string;
  wave: string[];
  status: string[];
  matchStatus: string[];
  shirtSize: string[];
  mealGroup: string[];
  duplicatesOnly: boolean;
  q: string;
  shareResumeWithSponsors: TriStateBool;
  lookingForJobs: TriStateBool;
  isOver18: TriStateBool;
  agreedToTerms: TriStateBool;
  pictureRelease: TriStateBool;
  filename: string;
}

const APPLICATION_STATUS_OPTIONS = [
  "DRAFT",
  "SUBMITTED",
  "UNDER_REVIEW",
  "ACCEPTED",
  "CONFIRMED",
  "DECLINED",
  "REJECTED",
  "CHECKED_IN",
] as const;

const WAVE_OPTIONS = ["PRIORITY", "NORMAL", "LATE"] as const;
const MATCH_STATUS_OPTIONS = ["MATCHED", "UNMATCHED"] as const;
const SHIRT_SIZE_OPTIONS = ["XS", "S", "M", "L", "XL", "XXL"] as const;
const MEAL_GROUP_OPTIONS = [
  "EARTH_1",
  "EARTH_2",
  "EARTH_3",
  "EARTH_4",
  "STAFF_VIP",
] as const;

const EXPORT_FIELD_GROUPS: Array<{
  group: string;
  fields: Array<{ key: string; label: string; defaultChecked?: boolean }>;
}> = [
  {
    group: "Applicant",
    fields: [
      { key: "user.firstName", label: "First Name", defaultChecked: true },
      { key: "user.lastName", label: "Last Name", defaultChecked: true },
      { key: "user.email", label: "Email", defaultChecked: true },
      { key: "user.utdEmail", label: "UTD Email" },
      { key: "user.utdNetId", label: "UTD NetID", defaultChecked: true },
      { key: "user.phoneNumber", label: "Phone Number" },
      { key: "user.discordTag", label: "Discord Tag" },
    ],
  },
  {
    group: "Application & Recruiting",
    fields: [
      { key: "application.id", label: "Application ID" },
      { key: "application.status", label: "Status", defaultChecked: true },
      { key: "application.submissionWave", label: "Wave", defaultChecked: true },
      { key: "application.school", label: "School", defaultChecked: true },
      { key: "application.major", label: "Major", defaultChecked: true },
      { key: "application.year", label: "Year" },
      { key: "application.graduationYear", label: "Graduation Year" },
      { key: "application.lookingForJobs", label: "Looking For Jobs", defaultChecked: true },
      { key: "application.githubUrl", label: "GitHub URL" },
      { key: "application.linkedinUrl", label: "LinkedIn URL" },
      { key: "application.portfolioUrl", label: "Portfolio URL" },
      { key: "resumeFile.fileName", label: "Resume File Name" },
      { key: "resumeFile.storageKey", label: "Resume Storage Key" },
      { key: "application.submittedAt", label: "Submitted At" },
    ],
  },
  {
    group: "Consent & Logistics",
    fields: [
      {
        key: "application.shareResumeWithSponsors",
        label: "Resume Consent (Sponsors)",
        defaultChecked: true,
      },
      { key: "application.pictureRelease", label: "Picture Release" },
      { key: "application.agreedToTerms", label: "Agreed To Terms" },
      { key: "application.isOver18", label: "Over 18" },
      { key: "application.shirtSize", label: "Shirt Size" },
      { key: "application.mealGroup", label: "Meal Group" },
      { key: "application.dietaryRestrictions", label: "Dietary Restrictions" },
    ],
  },
  {
    group: "Org Match, Reviews & Meta",
    fields: [
      { key: "orgHistory.matchStatus", label: "Org Match Status", defaultChecked: true },
      { key: "orgHistory.priorityScore", label: "Priority Score", defaultChecked: true },
      { key: "reviews.count", label: "Review Count" },
      { key: "reviews.avgScore", label: "Avg Review Score" },
      { key: "meta.isDuplicate", label: "Is Duplicate", defaultChecked: true },
      { key: "meta.duplicateKeys", label: "Duplicate Keys" },
    ],
  },
];

function splitCsv(val: string | undefined): string[] {
  if (!val) return [];
  return val
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function buildInitialState(filters: ApplicationsFilters): ExportFilterState {
  return {
    hackathonId: filters.hackathonId ?? "",
    wave: splitCsv(filters.wave),
    status: splitCsv(filters.status),
    matchStatus: splitCsv(filters.matchStatus),
    shirtSize: [],
    mealGroup: [],
    duplicatesOnly: Boolean(filters.duplicatesOnly),
    q: filters.q ?? "",
    shareResumeWithSponsors: "",
    lookingForJobs: "",
    isOver18: "",
    agreedToTerms: "",
    pictureRelease: "",
    filename: "",
  };
}

interface ExportApplicationsModalProps {
  open: boolean;
  filters: ApplicationsFilters;
  onClose: () => void;
  onExported?: (message: string) => void;
}

export function ExportApplicationsModal({
  open,
  filters,
  onClose,
  onExported,
}: ExportApplicationsModalProps) {
  const [state, setState] = useState<ExportFilterState>(() => buildInitialState(filters));
  const [selectedFields, setSelectedFields] = useState<string[]>(() =>
    EXPORT_FIELD_GROUPS.flatMap((g) =>
      g.fields.filter((f) => f.defaultChecked).map((f) => f.key),
    ),
  );
    const [downloadingFormat, setDownloadingFormat] = useState<"csv" | "zip" | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      setState(buildInitialState(filters));
      setError(null);
    }
  }, [open, filters]);

  const exportParams = useMemo(() => {
  const params = new URLSearchParams();
  params.set("fields", JSON.stringify(selectedFields));

  if (state.hackathonId.trim()) params.set("hackathonId", state.hackathonId.trim());
  if (state.wave.length) params.set("wave", state.wave.join(","));
  if (state.status.length) params.set("status", state.status.join(","));
  if (state.matchStatus.length) params.set("matchStatus", state.matchStatus.join(","));
  if (state.shirtSize.length) params.set("shirtSize", state.shirtSize.join(","));
  if (state.mealGroup.length) params.set("mealGroup", state.mealGroup.join(","));
  if (state.q.trim()) params.set("q", state.q.trim());
  if (state.duplicatesOnly) params.set("duplicatesOnly", "true");

  if (state.shareResumeWithSponsors) {
    params.set("shareResumeWithSponsors", state.shareResumeWithSponsors);
  }
  if (state.lookingForJobs) params.set("lookingForJobs", state.lookingForJobs);
  if (state.isOver18) params.set("isOver18", state.isOver18);
  if (state.agreedToTerms) params.set("agreedToTerms", state.agreedToTerms);
  if (state.pictureRelease) params.set("pictureRelease", state.pictureRelease);
  if (state.filename.trim()) params.set("filename", state.filename.trim());

  return params;
}, [state, selectedFields]);

  if (!open) return null;

  function toggleMulti(
    key: "wave" | "status" | "matchStatus" | "shirtSize" | "mealGroup",
    value: string,
  ) {
    setState((prev) => {
      const current = prev[key];
      const next = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      return { ...prev, [key]: next };
    });
  }

  function toggleField(fieldKey: string) {
    setSelectedFields((prev) =>
      prev.includes(fieldKey) ? prev.filter((k) => k !== fieldKey) : [...prev, fieldKey],
    );
  }

  function selectAllFields() {
    setSelectedFields(EXPORT_FIELD_GROUPS.flatMap((g) => g.fields.map((f) => f.key)));
  }

  function resetFieldsToDefault() {
    setSelectedFields(
      EXPORT_FIELD_GROUPS.flatMap((g) =>
        g.fields.filter((f) => f.defaultChecked).map((f) => f.key),
      ),
    );
  }

  async function handleDownload(format: "csv" | "zip") {
  if (selectedFields.length === 0) {
    setError("Select at least one column to export.");
    return;
  }

  // Optional safeguard for sponsor packets: force consent filter on ZIP unless user explicitly chose "false"
  const params = new URLSearchParams(exportParams);
  if (format === "zip" && state.shareResumeWithSponsors === "") {
    params.set("shareResumeWithSponsors", "true");
  }

  const endpoint =
    format === "zip"
      ? `/api/admin/applications/export-zip?${params.toString()}`
      : `/api/admin/applications/export?${params.toString()}`;

  const fallbackFilename =
    format === "zip" ? "sponsor_resumes_export.zip" : "applications_export.csv";

  setDownloadingFormat(format);
  setError(null);
  try {
    const res = await fetch(endpoint, { credentials: "include" });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(text || `Export failed (${res.status})`);
    }

    const blob = await res.blob();
    const disposition = res.headers.get("Content-Disposition") ?? "";
    const match = /filename="([^"]+)"/.exec(disposition);
    const filename = match?.[1] ?? fallbackFilename;

    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);

    onExported?.(`Exported ${filename}`);
    onClose();
  } catch (err) {
    setError(
      err instanceof Error
        ? err.message
        : `Failed to export ${format.toUpperCase()}.`,
    );
  } finally {
    setDownloadingFormat(null);
  }
}

  const SPONSOR_RESUME_FIELDS = [
    "user.firstName",
    "user.lastName",
    "user.email",
    "user.utdEmail",
    "application.school",
    "application.major",
    "application.graduationYear",
    "application.lookingForJobs",
    "application.githubUrl",
    "application.linkedinUrl",
    "application.portfolioUrl",
    "application.shareResumeWithSponsors",
    "resumeFile.fileName",
    "resumeFile.storageKey",
    ];

    function applySponsorPreset() {
        setState((prev) => ({
            ...prev,
            shareResumeWithSponsors: "true",
            status: ["ACCEPTED", "CONFIRMED", "CHECKED_IN"],
            filename: prev.filename || "sponsor_resumes",
        }));
        setSelectedFields(SPONSOR_RESUME_FIELDS);
        setError(null);
    }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Export Applications CSV"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 "
    >
      <div className="panel max-h-[90vh] w-full max-w-3xl overflow-y-auto p-6 space-y-6 bg-fuchsia-950">
        <div className="flex items-center justify-between border-b border-white/15 pb-3">
          <div>
            <h2 className="text-lg font-bold">Export Applications CSV</h2>
            <p className="font-mono text-xs opacity-75">
              Combine any filters and resume-sharing consent rules.
            </p>
          </div>
          <button type="button" onClick={onClose} className="btn !px-3 !py-1 !text-sm">
            CLOSE
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded border border-white/15 bg-black/30 px-3 py-2">
  <span className="font-mono text-xs opacity-80">PRESETS</span>
  <div className="flex flex-wrap gap-2">
    <button
      type="button"
      onClick={applySponsorPreset}
      className="btn btn--pow !px-3 !py-1 !text-xs"
    >
      SPONSOR RESUMES (CONSENTED + ACCEPTED/CONFIRMED/CHECKED-IN)
    </button>
    <button
      type="button"
      onClick={() => {
        setState(buildInitialState(filters));
        resetFieldsToDefault();
      }}
      className="btn !px-3 !py-1 !text-xs"
    >
      MATCH PAGE FILTERS
    </button>
  </div>
</div>

        {error && (
          <div className="panel bg-[var(--verse)] p-3 text-sm text-white">{error}</div>
        )}

        {/* Resume Consent & Quick Presets */}
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="space-y-1 text-xs font-mono">
            <span>RESUME CONSENT (SHARE WITH SPONSORS)</span>
            <select
              value={state.shareResumeWithSponsors}
              onChange={(e) =>
                setState((s) => ({
                  ...s,
                  shareResumeWithSponsors: e.target.value as TriStateBool,
                }))
              }
              className="w-full rounded border border-white/25 bg-black/40 px-3 py-2 text-sm"
            >
              <option value="">All (Consented & Not Consented)</option>
              <option value="true">Consented Only (Yes)</option>
              <option value="false">Not Consented Only (No)</option>
            </select>
          </label>

          <label className="space-y-1 text-xs font-mono">
            <span>CUSTOM FILENAME (OPTIONAL)</span>
            <input
              type="text"
              placeholder="sponsor_resumes_2026"
              value={state.filename}
              onChange={(e) => setState((s) => ({ ...s, filename: e.target.value }))}
              className="w-full rounded border border-white/25 bg-black/40 px-3 py-2 text-sm"
            />
          </label>
        </div>

        {/* Multi-select Enums */}
        <div className="space-y-3">
          <div className="space-y-1">
            <span className="font-mono text-xs opacity-80">STATUS</span>
            <div className="flex flex-wrap gap-1.5">
              {APPLICATION_STATUS_OPTIONS.map((opt) => {
                const active = state.status.includes(opt);
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => toggleMulti("status", opt)}
                    className={`rounded border px-2.5 py-1 font-mono text-xs ${
                      active
                        ? "border-[var(--pow)] bg-[var(--pow)] text-[var(--ink)] font-bold"
                        : "border-white/25 bg-black/30"
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <span className="font-mono text-xs opacity-80">WAVE</span>
              <div className="flex flex-wrap gap-1.5">
                {WAVE_OPTIONS.map((opt) => {
                  const active = state.wave.includes(opt);
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => toggleMulti("wave", opt)}
                      className={`rounded border px-2.5 py-1 font-mono text-xs ${
                        active
                          ? "border-[var(--pow)] bg-[var(--pow)] text-[var(--ink)] font-bold"
                          : "border-white/25 bg-black/30"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1">
              <span className="font-mono text-xs opacity-80">ORG MATCH STATUS</span>
              <div className="flex flex-wrap gap-1.5">
                {MATCH_STATUS_OPTIONS.map((opt) => {
                  const active = state.matchStatus.includes(opt);
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => toggleMulti("matchStatus", opt)}
                      className={`rounded border px-2.5 py-1 font-mono text-xs ${
                        active
                          ? "border-[var(--pow)] bg-[var(--pow)] text-[var(--ink)] font-bold"
                          : "border-white/25 bg-black/30"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <div className="space-y-1">
              <span className="font-mono text-xs opacity-80">SHIRT SIZE</span>
              <div className="flex flex-wrap gap-1.5">
                {SHIRT_SIZE_OPTIONS.map((opt) => {
                  const active = state.shirtSize.includes(opt);
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => toggleMulti("shirtSize", opt)}
                      className={`rounded border px-2 py-1 font-mono text-xs ${
                        active
                          ? "border-[var(--pow)] bg-[var(--pow)] text-[var(--ink)] font-bold"
                          : "border-white/25 bg-black/30"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-1">
              <span className="font-mono text-xs opacity-80">MEAL GROUP</span>
              <div className="flex flex-wrap gap-1.5">
                {MEAL_GROUP_OPTIONS.map((opt) => {
                  const active = state.mealGroup.includes(opt);
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => toggleMulti("mealGroup", opt)}
                      className={`rounded border px-2 py-1 font-mono text-xs ${
                        active
                          ? "border-[var(--pow)] bg-[var(--pow)] text-[var(--ink)] font-bold"
                          : "border-white/25 bg-black/30"
                      }`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Boolean Flags & Search */}
        <div className="grid gap-3 sm:grid-cols-4">
          {(
            [
              ["lookingForJobs", "LOOKING FOR JOBS"],
              ["pictureRelease", "PICTURE RELEASE"],
              ["agreedToTerms", "AGREED TO TERMS"],
              ["isOver18", "OVER 18"],
            ] as const
          ).map(([key, label]) => (
            <label key={key} className="space-y-1 text-xs font-mono">
              <span>{label}</span>
              <select
                value={state[key]}
                onChange={(e) =>
                  setState((s) => ({ ...s, [key]: e.target.value as TriStateBool }))
                }
                className="w-full rounded border border-white/25 bg-black/40 px-2 py-1.5 text-xs"
              >
                <option value="">Any</option>
                <option value="true">Yes</option>
                <option value="false">No</option>
              </select>
            </label>
          ))}
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {/* <label className="space-y-1 text-xs font-mono">
            <span>HACKATHON ID</span>
            <input
              type="text"
              value={state.hackathonId}
              onChange={(e) => setState((s) => ({ ...s, hackathonId: e.target.value }))}
              placeholder="All hackathons"
              className="w-full rounded border border-white/25 bg-black/40 px-3 py-1.5 text-sm"
            />
          </label> */}
          <label className="space-y-1 text-xs font-mono">
            <span>SEARCH QUERY</span>
            <input
              type="text"
              value={state.q}
              onChange={(e) => setState((s) => ({ ...s, q: e.target.value }))}
              placeholder="Name, email, NetID, major"
              className="w-full rounded border border-white/25 bg-black/40 px-3 py-1.5 text-sm"
            />
          </label>
          <label className="flex items-end gap-2 pb-1.5 font-mono text-xs">
            <input
              type="checkbox"
              checked={state.duplicatesOnly}
              onChange={(e) =>
                setState((s) => ({ ...s, duplicatesOnly: e.target.checked }))
              }
            />
            <span>DUPLICATES ONLY</span>
          </label>
        </div>

        {/* Columns to Include */}
        <div className="space-y-3 border-t border-white/15 pt-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs font-bold">
              COLUMNS ({selectedFields.length} SELECTED)
            </span>
            <div className="flex gap-2 font-mono text-xs">
              <button type="button" onClick={selectAllFields} className="underline">
                Select all
              </button>
              <button type="button" onClick={resetFieldsToDefault} className="underline">
                Defaults
              </button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {EXPORT_FIELD_GROUPS.map((group) => (
              <div key={group.group} className="space-y-1.5 rounded border border-white/15 p-3">
                <div className="font-mono text-xs font-bold opacity-80">{group.group}</div>
                <div className="space-y-1">
                  {group.fields.map((f) => (
                    <label key={f.key} className="flex items-center gap-2 text-xs">
                      <input
                        type="checkbox"
                        checked={selectedFields.includes(f.key)}
                        onChange={() => toggleField(f.key)}
                      />
                      <span>{f.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
            <span className="font-mono text-[11px] opacity-75">
                {state.shareResumeWithSponsors === ""
                ? "ZIP defaults to consented resumes only (shareResumeWithSponsors=true)."
                : state.shareResumeWithSponsors === "true"
                    ? "ZIP will bundle consented resumes + manifest."
                    : "ZIP will skip resumes (consent set to No)."}
            </span>

            <div className="flex flex-wrap items-center gap-2">
                <button
                type="button"
                disabled={downloadingFormat !== null}
                onClick={onClose}
                className="btn !px-4 !py-2 !text-sm disabled:opacity-50"
                >
                CANCEL
                </button>
                <button
                type="button"
                disabled={downloadingFormat !== null || selectedFields.length === 0}
                onClick={() => void handleDownload("csv")}
                className="btn !px-4 !py-2 !text-sm disabled:opacity-50"
                >
                {downloadingFormat === "csv" ? "EXPORTING CSV..." : "DOWNLOAD CSV"}
                </button>
                <button
                type="button"
                disabled={downloadingFormat !== null || selectedFields.length === 0}
                onClick={() => void handleDownload("zip")}
                className="btn btn--pow !px-5 !py-2 !text-sm disabled:opacity-50"
                >
                {downloadingFormat === "zip" ? "BUILDING ZIP..." : "DOWNLOAD ZIP"}
                </button>
            </div>
        </div>
      </div>
    </div>
  );
}