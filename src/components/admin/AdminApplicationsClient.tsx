"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import {
  fetchApplications,
  submitApplicationDecision,
  submitApplicationReview,
} from "@/lib/admin-applications-client";
import type {
  AdminApplicationItem,
  ApplicationsFilters,
  ApplicationsResponse,
} from "@/types/admin-applications";
import { ApplicationsHeader } from "@/components/admin/ApplicationsHeader";
import { ApplicationsFiltersBar } from "@/components/admin/ApplicationsFilters";
import { ApplicationsTable } from "@/components/admin/ApplicationsTable";
import { ApplicationDrawer } from "@/components/admin/ApplicationDrawer";
import { ExportApplicationsModal } from "@/components/admin/ExportApplicationsModal";

const DEFAULT_FILTERS: ApplicationsFilters = {
  hackathonId: "",
  wave: "",
  status: "",
  matchStatus: "",
  duplicatesOnly: false,
  q: "",
  page: 1,
  pageSize: 25,
};

export default function AdminApplicationsClient() {
  const [filters, setFilters] = useState<ApplicationsFilters>(DEFAULT_FILTERS);
  const [data, setData] = useState<ApplicationsResponse | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [exportOpen, setExportOpen] = useState(false);

  const load = useCallback(async (activeFilters: ApplicationsFilters) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchApplications(activeFilters);
      setData(res);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load applications.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      void load(filters);
    }, 180);
    return () => clearTimeout(timer);
  }, [filters, load]);

  const items = data?.items ?? [];
  const selectedApp: AdminApplicationItem | null = useMemo(
    () => items.find((item) => item.id === selectedId) ?? null,
    [items, selectedId],
  );

  const metrics = useMemo(() => {
    const duplicateCount = items.filter((i) => i.isDuplicate).length;
    const scored = items
      .map((i) => i.avgReviewScore)
      .filter((s): s is number => typeof s === "number");
    const avgScore =
      scored.length > 0 ? scored.reduce((a, b) => a + b, 0) / scored.length : null;
    return { duplicateCount, avgScore };
  }, [items]);

  function showToast(message: string) {
    setToast(message);
    setTimeout(() => setToast((curr) => (curr === message ? null : curr)), 3500);
  }

  async function handleSaveReview(
    applicationId: string,
    payload: Parameters<typeof submitApplicationReview>[1],
  ) {
    await submitApplicationReview(applicationId, payload);
    showToast("Review saved.");
    await load(filters);
  }

  async function handleSaveDecision(
    applicationId: string,
    payload: Parameters<typeof submitApplicationDecision>[1],
  ) {
    await submitApplicationDecision(applicationId, payload);
    showToast(`Application marked ${payload.status}.`);
    await load(filters);
  }

  return (
    <div className="site min-h-screen backdrop-blur-2xl px-[var(--pad-x)] py-8">
      <div className="mx-auto max-w-7xl space-y-6">
        <ApplicationsHeader
          total={data?.pagination.total ?? 0}
          pageCount={items.length}
          duplicateCount={metrics.duplicateCount}
          avgScore={metrics.avgScore}
          loading={loading}
          onRefresh={() => void load(filters)}
        />

        {toast && (
          <div className="border-3 border-[var(--ink)] bg-[var(--pow)] px-4 py-2 font-mono text-xs font-bold text-[var(--ink)] shadow-[4px_4px_0_var(--ink)]">
            {toast}
          </div>
        )}

        {error && (
          <div className="panel bg-[var(--verse)] p-4 text-sm text-white">{error}</div>
        )}

        <ApplicationsFiltersBar
          filters={filters}
          onChange={(next) => setFilters((prev) => ({ ...prev, ...next }))}
          onReset={() => setFilters(DEFAULT_FILTERS)}
          onExport={() => setExportOpen(true)}
        />
        
        <ExportApplicationsModal
          open={exportOpen}
          filters={filters}
          onClose={() => setExportOpen(false)}
          onExported={(msg) => showToast(msg)}
        />

        <ApplicationsTable
          items={items}
          selectedId={selectedId}
          loading={loading}
          onSelect={(app) => setSelectedId(app.id)}
        />

        {data && data.pagination.totalPages > 1 && (
          <nav
            aria-label="Pagination"
            className="flex items-center justify-between pt-2 text-sm text-[var(--cream)]"
          >
            <span className="font-mono text-xs text-[var(--paper)]">
              Page {data.pagination.page} of {data.pagination.totalPages} ({data.pagination.total}{" "}
              total)
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={filters.page <= 1 || loading}
                onClick={() => setFilters((p) => ({ ...p, page: p.page - 1 }))}
                className="btn !px-4 !py-2 !text-base disabled:opacity-50"
              >
                PREV
              </button>
              <button
                type="button"
                disabled={filters.page >= data.pagination.totalPages || loading}
                onClick={() => setFilters((p) => ({ ...p, page: p.page + 1 }))}
                className="btn btn--pow !px-4 !py-2 !text-base disabled:opacity-50"
              >
                NEXT
              </button>
            </div>
          </nav>
        )}
      </div>

      <ApplicationDrawer
        application={selectedApp}
        onClose={() => setSelectedId(null)}
        onSaveReview={handleSaveReview}
        onSaveDecision={handleSaveDecision}
      />
    </div>
  );
}