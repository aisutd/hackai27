"use client";

// The saved application behind the book: loads it, saves drafts, handles the resume, submits.
import { useCallback, useEffect, useRef, useState } from "react";
import { EMPTY_APPLICATION, type Application } from "@/data/application";
import {
  fetchMyApplication,
  fetchResumeName,
  removeResume,
  saveDraftApplication,
  submitApplicationRequest,
  uploadResume,
} from "@/lib/apply-api";
import { fromResponse, toPayload } from "@/lib/apply-form";

const RESUME_MAX_BYTES = 5 * 1024 * 1024; // matches the server (src/lib/resume.ts)
const RESUME_TYPES: Record<string, string> = {
  pdf: "application/pdf",
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
};

export function useApplicationDraft() {
  const [data, setData] = useState<Application>(EMPTY_APPLICATION);
  const [resumeName, setResumeName] = useState<string | null>(null);
  const [resumeBusy, setResumeBusy] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [attempt, setAttempt] = useState(0);

  // Refs so saves always send the latest answers, not the ones from an earlier render.
  const latest = useRef(data);
  const dirty = useRef(false);
  const applicationId = useRef<string | null>(null);
  const queue = useRef<Promise<unknown>>(Promise.resolve());

  useEffect(() => {
    const controller = new AbortController();
    fetchMyApplication(controller.signal)
      .then(async (res) => {
        const app = res.application;
        const name = app?.resumeFileId ? await fetchResumeName(app.id).catch(() => "Resume on file") : null;
        if (controller.signal.aborted) return;

        const hydrated = fromResponse(res);
        const accountEmail = res.user?.email?.trim() ?? "";

        applicationId.current = app?.id ?? null;
        latest.current = {
          ...hydrated,
          // Autofill account email for new drafts or records with a blank personal email.
          email: hydrated.email.trim() || accountEmail,
        };
        setData({ ...latest.current });
        setResumeName(name);
        setSubmitted(!!app && app.status !== "DRAFT");
        setLoading(false);
      })
      .catch(() => {
        if (controller.signal.aborted) return;
        // Stay closed: editing a blank form here would overwrite the saved draft.
        setLoadError("We couldn't load your application.");
        setLoading(false);
      });
    return () => controller.abort();
  }, [attempt]);

  const retryLoad = useCallback(() => {
    setLoadError(null);
    setLoading(true);
    setAttempt((n) => n + 1);
  }, []);

  const set = useCallback(<K extends keyof Application>(key: K, value: Application[K]) => {
    latest.current = { ...latest.current, [key]: value };
    dirty.current = true;
    setData({ ...latest.current });
  }, []);

  /** Runs requests one at a time, so an older save can't land after a newer one. */
  const enqueue = useCallback(<T,>(task: () => Promise<T>): Promise<T> => {
    const result = queue.current.then(task);
    queue.current = result.catch(() => {});
    return result;
  }, []);

  const writeDraft = useCallback(async () => {
    dirty.current = false;
    try {
      const res = await saveDraftApplication(toPayload(latest.current));
      applicationId.current = res.application?.id ?? null;
    } catch (err) {
      dirty.current = true;
      throw err;
    }
  }, []);

  const save = useCallback(
    () => enqueue(async () => (dirty.current ? writeDraft() : undefined)),
    [enqueue, writeDraft],
  );

  /** Uploads or removes (null) the resume. Resolves to a message if that failed. */
  const setResume = useCallback(
    async (file: File | null): Promise<string | null> => {
      const type = file ? RESUME_TYPES[file.name.split(".").pop()?.toLowerCase() ?? ""] : undefined;
      if (file && !type) return "Upload a PDF, DOC, or DOCX.";
      if (file && (file.size === 0 || file.size > RESUME_MAX_BYTES)) return "The file must be under 5 MB.";

      setResumeBusy(true);
      try {
        await enqueue(async () => {
          // A resume hangs off an application row, so make sure one exists.
          if (!applicationId.current) await writeDraft();
          const id = applicationId.current;
          if (!id) throw new Error("No application to attach to");
          if (file) await uploadResume(id, file, type!);
          else await removeResume(id);
        });
        setResumeName(file?.name ?? null);
        return null;
      } catch {
        return file
          ? "Your resume didn't upload. Please try again."
          : "Your resume couldn't be removed. Please try again.";
      } finally {
        setResumeBusy(false);
      }
    },
    [enqueue, writeDraft],
  );

  const submit = useCallback(
    () =>
      enqueue(async () => {
        const res = await submitApplicationRequest(toPayload(latest.current));
        applicationId.current = res.application?.id ?? applicationId.current;
        dirty.current = false;
        setSubmitted(true);
      }),
    [enqueue],
  );

  return { data, set, resumeName, resumeBusy, setResume, submitted, loading, loadError, retryLoad, save, submit };
}