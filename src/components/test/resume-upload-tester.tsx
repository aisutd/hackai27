"use client";

import { useState, type ChangeEvent } from "react";

interface ResumeInfo {
  id: string;
  fileName: string;
  mimeType: string;
  fileSize: number;
  createdAt?: string;
}

interface ResumeUploadTesterProps {
  applicationId: string;
  initialResume?: ResumeInfo | null;
}

const MAX_BYTES = 5 * 1024 * 1024; // 5 MB
const ACCEPT_TYPES = ".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document";

function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export function ResumeUploadTester({
  applicationId,
  initialResume = null,
}: ResumeUploadTesterProps) {
  const [resume, setResume] = useState<ResumeInfo | null>(initialResume);
  const [status, setStatus] = useState<string>("Idle");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = ""; // Allow re-selecting the same file
    if (!file) return;

    setError(null);

    if (file.size > MAX_BYTES) {
      setError(`File is too large (${formatBytes(file.size)}). Max is 5 MB.`);
      return;
    }

    const mimeType = file.type || "application/pdf";
    setBusy(true);

    try {
      // 1. Request presigned PUT URL
      setStatus("Requesting upload URL...");
      const urlRes = await fetch(
        `/api/applications/${applicationId}/resume/upload-url`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fileName: file.name,
            mimeType,
            fileSize: file.size,
          }),
        }
      );

      const urlData = await urlRes.json().catch(() => ({}));
      if (!urlRes.ok) {
        throw new Error(urlData.error ?? `upload-url failed (${urlRes.status})`);
      }

      // 2. Upload file directly to Cloudflare R2
      setStatus("Uploading directly to R2...");
      const putRes = await fetch(urlData.uploadUrl, {
        method: "PUT",
        headers: { "Content-Type": mimeType },
        body: file,
      });

      if (!putRes.ok) {
        throw new Error(
          `R2 PUT failed (${putRes.status}). Check bucket CORS and Content-Type.`
        );
      }

      // 3. Confirm upload so the server verifies with HeadObject & updates Prisma
      setStatus("Confirming upload...");
      const confirmRes = await fetch(
        `/api/applications/${applicationId}/resume/confirm`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            storageKey: urlData.storageKey,
            fileName: file.name,
            mimeType,
          }),
        }
      );

      const confirmData = await confirmRes.json().catch(() => ({}));
      if (!confirmRes.ok) {
        throw new Error(
          confirmData.error ?? `confirm failed (${confirmRes.status})`
        );
      }

      setResume(confirmData.resumeFile);
      setStatus("Uploaded and attached.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
      setStatus("Idle");
    } finally {
      setBusy(false);
    }
  }

  async function handleView() {
    setError(null);
    setBusy(true);
    setStatus("Fetching signed view URL...");

    try {
      const res = await fetch(
        `/api/applications/${applicationId}/resume?format=json`
      );
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error ?? `GET resume failed (${res.status})`);
      }

      window.open(data.url, "_blank", "noopener,noreferrer");
      setStatus("Opened signed URL in new tab.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to view resume");
      setStatus("Idle");
    } finally {
      setBusy(false);
    }
  }

  async function handleRemove() {
    setError(null);
    setBusy(true);
    setStatus("Removing resume...");

    try {
      const res = await fetch(`/api/applications/${applicationId}/resume`, {
        method: "DELETE",
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error ?? `DELETE resume failed (${res.status})`);
      }

      setResume(null);
      setStatus("Resume removed.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to remove resume");
      setStatus("Idle");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="max-w-md space-y-4 rounded-lg border p-4 text-sm">
      <div className="space-y-1">
        <h3 className="font-semibold">Resume (Optional)</h3>
        <p className="text-neutral-500">PDF, DOC, or DOCX up to 5 MB.</p>
      </div>

      {resume ? (
        <div className="flex items-center justify-between gap-2 rounded border bg-neutral-50 p-3">
          <div className="min-w-0">
            <p className="truncate font-medium">{resume.fileName}</p>
            <p className="text-xs text-neutral-500">
              {formatBytes(resume.fileSize)}
            </p>
          </div>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              onClick={handleView}
              disabled={busy}
              className="rounded border px-2.5 py-1 hover:bg-neutral-100 disabled:opacity-50"
            >
              View
            </button>
            <button
              type="button"
              onClick={handleRemove}
              disabled={busy}
              className="rounded border border-red-200 px-2.5 py-1 text-red-600 hover:bg-red-50 disabled:opacity-50"
            >
              Remove
            </button>
          </div>
        </div>
      ) : (
        <p className="text-neutral-500">No resume attached.</p>
      )}

      <div>
        <label className="inline-block cursor-pointer rounded bg-black px-3 py-1.5 text-white hover:bg-neutral-800">
          {resume ? "Replace resume" : "Upload resume"}
          <input
            type="file"
            accept={ACCEPT_TYPES}
            onChange={handleFileChange}
            disabled={busy}
            className="hidden"
          />
        </label>
      </div>

      <p className="text-xs text-neutral-500">Status: {status}</p>
      {error && (
        <p className="rounded border border-red-200 bg-red-50 p-2 text-xs text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}