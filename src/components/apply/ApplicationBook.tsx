"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { APPLY_TESTING, REQUIRED, RESUME_REQUIRED, type Application } from "@/data/application";
import { describeServerErrors, toFormErrors } from "@/lib/apply-form";
import { useApplicationDraft } from "./useApplicationDraft";
import { FormContext, type FormApi } from "./fields";
import { CoverPage, ExperiencePage, IdentityPage, StoryPage, SubmittedPage, WeekendPage, type Nav } from "./pages";
import { SquarePage } from "./SquarePage";
import { ReturnCorner } from "./ApplyArt";
import "./spreads.css";

const LAST = 4;
const DONE = 5;
const TURN_MS = 950;
const AUTOSAVE_MS = 1000;
const SLIDE_MS = 280;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const SPREAD_QUERY = "(min-width: 1100px)";

function subscribeSpread(callback: () => void) {
  const media = window.matchMedia(SPREAD_QUERY);
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}
const spreadSnapshot = () => window.matchMedia(SPREAD_QUERY).matches;
const serverSnapshot = () => false;
const spreadStart = (page: number) => (page >= 1 && page <= LAST ? (page <= 2 ? 1 : 3) : page);

type Turn = { from: number; to: number; dir: "next" | "prev"; quick?: boolean };
type Errors = FormApi["errors"];
type SaveStatus = "idle" | "dirty" | "saving" | "saved" | "error";

/** Messages for one page's required fields that are still empty or invalid. */
function check(page: number, data: Application, resume: string | null): Errors {
  const errs: Errors = {};
  if (APPLY_TESTING) return errs;
  for (const key of REQUIRED[page] ?? []) {
    const v = data[key];
    if (v === "" || v === false || (Array.isArray(v) && !v.length)) {
      errs[key] = typeof v === "boolean" ? "Tick this box to continue." : Array.isArray(v) ? "Pick at least one." : "Required.";
    }
  }
  if (page === 1) {
    if (data.email && !EMAIL.test(data.email)) errs.email = "Enter a valid email address.";
    if (data.utdEmail && !EMAIL.test(data.utdEmail)) errs.utdEmail = "Enter a valid email address.";
  }
  if (RESUME_REQUIRED && page === 2 && !resume) errs.resume = "Add your resume to continue.";

  if (page === 4) {
    if (data.team === "I have a team" && !data.teamMembers.some((m) => m.trim().length > 0)) {
      errs.teamMembers = "Add at least one teammate.";
    }
  }
  return errs;
}

function formatTime(date: Date) {
  return date.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });
}

export function SaveStamp({
  status,
  locked,
  savedAt,
  onRetry,
}: {
  status: SaveStatus;
  locked: boolean;
  savedAt: Date | null;
  onRetry?: () => void;
}) {
  if (locked) {
    return (
      <span className="ap-save-stamp ap-save-stamp--locked pixel" role="status" aria-live="polite">
        SUBMITTED
      </span>
    );
  }

  if (status === "error") {
    return (
      <button
        type="button"
        className="ap-save-stamp ap-save-stamp--error pixel"
        role="alert"
        onClick={onRetry}
      >
        SAVE FAILED · RETRY
      </button>
    );
  }

  const label =
    status === "saving"
      ? "SAVING…"
      : status === "dirty"
        ? "UNSAVED CHANGES"
        : savedAt
          ? `SAVED ${formatTime(savedAt)}`
          : "DRAFT READY";

  return (
    <span
      className={`ap-save-stamp ap-save-stamp--${status} pixel`}
      role="status"
      aria-live="polite"
    >
      {label}
    </span>
  );
}

export function ApplicationBook() {
  const spread = useSyncExternalStore(subscribeSpread, spreadSnapshot, serverSnapshot);
  const draft = useApplicationDraft();
  const { data, resumeName, resumeBusy, submitted: locked } = draft;
  const { set: setAnswer, setResume, save, submit: sendApplication } = draft;
  const [errors, setErrors] = useState<Errors>({});
  const [page, setPage] = useState(0);
  const [turn, setTurn] = useState<Turn | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [coverPose, setCoverPose] = useState<"center" | "right" | "left">("center");
  const [positioning, setPositioning] = useState(false);
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [savedAt, setSavedAt] = useState<Date | null>(null);

  const bookRef = useRef<HTMLDivElement>(null);
  const confirmDialog = useRef<HTMLDialogElement>(null);
  const recenterAfterTurn = useRef(false);
  const returnTurns = useRef<Turn[]>([]);
  const turnTimer = useRef<number | undefined>(undefined);
  const savedTimer = useRef<number | undefined>(undefined);
  const saveInFlight = useRef(0);
  const initialized = useRef(false);

  const currentPage = locked ? DONE : spread ? spreadStart(page) : page;

  useEffect(() => {
    return () => {
      window.clearTimeout(turnTimer.current);
      window.clearTimeout(savedTimer.current);
    };
  }, []);

  useLayoutEffect(() => {
    if (!spread) return;
    const shell = bookRef.current?.closest<HTMLElement>(".ap-shell");
    const header = document.querySelector<HTMLElement>(".nav");
    if (!shell || !header) return;
    const measure = () => shell.style.setProperty("--ap-nav-height", `${header.getBoundingClientRect().height}px`);
    const observer = new ResizeObserver(measure);
    observer.observe(header);
    measure();
    return () => {
      observer.disconnect();
      shell.style.removeProperty("--ap-nav-height");
    };
  }, [spread]);

  const clearError = useCallback((key: keyof Errors) => {
    setErrors((e) => {
      if (!(key in e)) return e;
      const next = { ...e };
      delete next[key];
      return next;
    });
  }, []);

  const set = useCallback<FormApi["set"]>(
    (key, value) => {
      setAnswer(key, value);
      clearError(key);
      if (key === "team" && value !== "I have a team") {
        setAnswer("teamMembers", []);
        clearError("teamMembers");
      }
    },
    [setAnswer, clearError],
  );

  const pickResume = useCallback(
    async (file: File | null) => {
      clearError("resume");
      const problem = await setResume(file);
      if (problem) setErrors((e) => ({ ...e, resume: problem }));
    },
    [setResume, clearError],
  );

  const focusHeading = useCallback(() => {
    bookRef.current?.querySelector<HTMLElement>(".ap-base h1")?.focus({ preventScroll: true });
  }, []);

  const finishTurn = useCallback(function finish() {
    window.clearTimeout(turnTimer.current);
    const following = returnTurns.current.shift();
    if (following) {
      recenterAfterTurn.current = following.to === 0;
      if (following.to === 0) setCoverPose("right");
      setTurn(following);
      setPage(following.to);
      turnTimer.current = window.setTimeout(finish, 380);
      return;
    }
    setTurn(null);
    setCoverPose("center");
    if (recenterAfterTurn.current) {
      recenterAfterTurn.current = false;
      setPositioning(true);
      turnTimer.current = window.setTimeout(() => {
        setPositioning(false);
        focusHeading();
      }, SLIDE_MS);
      return;
    }
    requestAnimationFrame(focusHeading);
  }, [focusHeading]);

  /** Saves in the background; a rejected save is shown on whichever page the reader is on. */
  const autosave = useCallback(() => {
    saveInFlight.current += 1;
    setSaveStatus("saving");
    window.clearTimeout(savedTimer.current);

    save()
      .then(() => {
        saveInFlight.current -= 1;
        if (saveInFlight.current > 0) return;
        setSaveStatus("saved");
        savedTimer.current = window.setTimeout(() => setSaveStatus("idle"), 2500);
        setSaveStatus("saved");
        setSavedAt(new Date());
      })
      .catch((err) => {
        saveInFlight.current -= 1;
        setSaveStatus("error");
        const errs = toFormErrors(err);
        setErrors((e) => ({ ...e, ...errs }));
        setSubmitError(describeServerErrors(err, "Your answers couldn't be saved."));
      });
  }, [save]);

  useEffect(() => {
    if (draft.loading || locked) return;
    if (!initialized.current) {
      initialized.current = true;
      return;
    }
    setSaveStatus((s) => (s === "saving" ? s : "dirty"));
    const timer = window.setTimeout(autosave, AUTOSAVE_MS);
    return () => window.clearTimeout(timer);
  }, [data, draft.loading, locked, autosave]);

  const go = useCallback(
    (to: number) => {
      if (spread) to = spreadStart(to);
      if (turn || positioning || to === currentPage || to < 0 || to > DONE) return;
      setErrors({});
      setSubmitError(null);
      if (!locked && currentPage > 0 && currentPage < DONE && to !== DONE) autosave();
      const navH = document.querySelector<HTMLElement>(".nav")?.offsetHeight ?? 0;
      const top = bookRef.current ? bookRef.current.getBoundingClientRect().top + window.scrollY - navH - 16 : 0;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setCoverPose("center");
        setPage(to);
        window.scrollTo({ top, behavior: "instant" });
        requestAnimationFrame(focusHeading);
        return;
      }
      const returning = to === 0;
      if (returning) {
        const stops = spread ? [3, 1, 0] : [4, 3, 2, 1, 0];
        let from = currentPage;
        const sequence: Turn[] = stops.filter((p) => p < currentPage).map((p) => {
          const step: Turn = { from, to: p, dir: "prev", quick: true };
          from = p;
          return step;
        });
        const first = sequence.shift();
        if (first) to = first.to;
        returnTurns.current = sequence;
      }
      const beginTurn = () => {
        setPositioning(false);
        recenterAfterTurn.current = spread && (to === 0 || to === DONE);
        const quick = returning && currentPage !== 1;
        setTurn({ from: currentPage, to, dir: to > currentPage ? "next" : "prev", quick });
        setPage(to);
        if (window.scrollY > top) window.scrollTo({ top, behavior: "smooth" });
        turnTimer.current = window.setTimeout(finishTurn, (quick ? 180 : TURN_MS) + 200);
      };
      if (spread && currentPage === 0) {
        setCoverPose("right");
        setPositioning(true);
        turnTimer.current = window.setTimeout(beginTurn, SLIDE_MS);
      } else if (spread && currentPage === DONE && returning) {
        setCoverPose("left");
        setPositioning(true);
        turnTimer.current = window.setTimeout(beginTurn, SLIDE_MS);
      } else {
        if (spread && to === 0) setCoverPose("right");
        if (spread && to === DONE) setCoverPose("left");
        beginTurn();
      }
    },
    [turn, positioning, currentPage, locked, spread, finishTurn, focusHeading, autosave],
  );

  const submit = useCallback(async () => {
    if (APPLY_TESTING) {
      go(DONE);
      return;
    }
    setSubmitting(true);
    setSubmitError(null);
    try {
      await sendApplication();
      go(DONE);
    } catch (err) {
      const errs = toFormErrors(err);
      const page = [1, 2, 3, 4].find((p) => (REQUIRED[p] ?? []).some((key) => key in errs) || (p === 2 && errs.resume));
      if (page) go(page);
      setErrors(errs);
      setSubmitError(describeServerErrors(err, "Your application didn't send."));
    } finally {
      setSubmitting(false);
    }
  }, [sendApplication, go]);

  const next = useCallback(() => {
    if (turn || positioning || submitting || resumeBusy) return;
    const errs =
      spread && currentPage > 0 && currentPage < DONE
        ? { ...check(currentPage, data, resumeName), ...check(currentPage + 1, data, resumeName) }
        : check(currentPage, data, resumeName);
    if (Object.keys(errs).length) {
      setErrors(errs);
      requestAnimationFrame(() => {
        const first = Object.keys(errs)[0];
        const field = bookRef.current?.querySelector<HTMLElement>(`.ap-base [data-field="${first}"]`);
        field?.scrollIntoView({ behavior: "smooth", block: "center" });
        field?.querySelector<HTMLElement>("input, select, textarea")?.focus({ preventScroll: true });
      });
      return;
    }
    if (currentPage === LAST || (spread && currentPage === 3)) confirmDialog.current?.showModal();
    else go(currentPage + (spread ? 2 : 1));
  }, [turn, positioning, submitting, resumeBusy, currentPage, spread, data, resumeName, go]);

  const form = useMemo<FormApi>(
    () => ({ data, set, errors, resumeName, resumeBusy, setResume: pickResume }),
    [data, set, errors, resumeName, resumeBusy, pickResume],
  );

  const nav: Nav = {
    go,
    next,
    submitting,
    submitError,
    spread,
    loading: draft.loading,
    loadError: draft.loadError,
    retryLoad: draft.retryLoad,
    locked,
  };

  const render = (p: number): ReactNode => {
    switch (p) {
      case 0:
        return <CoverPage nav={nav} />;
      case 1:
        return <IdentityPage nav={nav} />;
      case 2:
        return <ExperiencePage nav={nav} />;
      case 3:
        return <StoryPage nav={nav} />;
      case 4:
        return <WeekendPage nav={nav} />;
      default:
        return <SubmittedPage nav={nav} />;
    }
  };

  const SPREAD_PAGE_H = 1040;

  const renderView = (p: number) => {
    if (!spread) return render(p);
    if (p === 0 || p === DONE) {
      return (
        <div className={`ap-closed ap-closed--${coverPose}`}>
          <SquarePage height={SPREAD_PAGE_H}>{render(p)}</SquarePage>
        </div>
      );
    }
    const first = spreadStart(p);
    return (
      <div className="ap-spread" role="group" aria-label={`Application pages ${first} and ${first + 1}`}>
        <SquarePage height={SPREAD_PAGE_H}>{render(first)}</SquarePage>
        <SquarePage height={SPREAD_PAGE_H}>{render(first + 1)}</SquarePage>
        <div className="ap-binding" aria-hidden="true" />
      </div>
    );
  };

  const basePage = turn ? (turn.dir === "next" || spread ? turn.to : turn.from) : currentPage;
  const leafPage = turn ? (turn.dir === "next" ? turn.from : turn.to) : null;

  return (
    <FormContext.Provider value={form}>
      <div
        ref={bookRef}
        className={`ap-book ${spread ? "ap-book--spread" : ""} ${turn ? `is-turning is-turning--${turn.dir}` : ""} ${turn?.quick ? "is-returning" : ""} ${turn?.from === 0 ? "is-opening" : ""}`}
        aria-busy={!!turn || positioning || submitting}
      >
        {currentPage > 0 && currentPage < DONE && (
          <div className="ap-save-float">
            <SaveStamp savedAt={savedAt} status={saveStatus} locked={locked} />
          </div>
        )}
        <form
          className="ap-base"
          noValidate
          onSubmit={(e) => e.preventDefault()}
          inert={positioning || (!!turn && spread) || turn?.dir === "prev" || undefined}
        >
          {renderView(basePage)}
        </form>
        {spread && turn && (
          <div className="ap-spread-turn-layer" aria-hidden="true" inert>
            {turn.dir === "next" && turn.from > 0 && (
              <div className="ap-stationary ap-stationary--left">
                <SquarePage>{render(turn.from)}</SquarePage>
              </div>
            )}
            {turn.dir === "prev" && turn.from < DONE && (
              <div className="ap-stationary ap-stationary--right">
                <SquarePage>{render(turn.from + 1)}</SquarePage>
              </div>
            )}
            <div
              key={`${turn.from}-${turn.to}`}
              className={`ap-turning-square ap-turning-square--${turn.dir}`}
              onAnimationEnd={(e) => e.target === e.currentTarget && finishTurn()}
            >
              <div className="ap-square-face">
                <SquarePage>{render(turn.dir === "next" ? (turn.from === 0 ? 0 : turn.from + 1) : turn.to === 0 ? 0 : turn.to + 1)}</SquarePage>
              </div>
              <div className="ap-square-face ap-square-face--back">
                <SquarePage>{render(turn.dir === "next" ? turn.to : turn.from)}</SquarePage>
              </div>
            </div>
          </div>
        )}
        {!spread && turn && leafPage !== null && (
          <div
            key={`${turn.from}-${turn.to}`}
            className={`ap-leaf ap-leaf--${turn.dir}`}
            inert
            onAnimationEnd={(e) => e.target === e.currentTarget && finishTurn()}
          >
            <div className="ap-face ap-face--front">{render(leafPage)}</div>
            <div className="ap-face ap-face--back" aria-hidden />
          </div>
        )}
        {spread && currentPage > 0 && currentPage < DONE && (
          <nav className="ap-spread-nav" aria-label="Application book navigation">
            <button
              type="button"
              className="ap-book-arrow"
              onClick={() => go(currentPage === 1 ? 0 : 1)}
              disabled={!!turn || positioning || submitting}
              aria-label={currentPage === 1 ? "Close book and return to cover" : "Previous spread: pages 1 and 2"}
            >
              <ReturnCorner className="ap-book-corner-art" />
            </button>
            <span className="sr-only" aria-live="polite">
              Pages {currentPage} and {currentPage + 1} of 4
            </span>
            <button
              type="button"
              className="ap-book-arrow ap-book-arrow--next"
              onClick={next}
              disabled={!!turn || positioning || submitting}
              aria-label={currentPage === 1 ? "Next spread: pages 3 and 4" : "Submit application"}
            >
              <ReturnCorner className="ap-book-corner-art" />
            </button>
            {submitError && (
              <p className="ap-submit-err" role="alert">
                {submitError}
              </p>
            )}
          </nav>
        )}
      </div>
      <dialog ref={confirmDialog} className="ap-submit-dialog" aria-labelledby="ap-confirm-title" aria-describedby="ap-confirm-description">
        <h2 id="ap-confirm-title" className="display">
          Ready to submit?
        </h2>
        <p id="ap-confirm-description">Have one last look at your answers. Are you ready to submit your application?</p>
        <div className="ap-confirm-actions">
          <button type="button" className="ap-btn" autoFocus onClick={() => confirmDialog.current?.close()}>
            KEEP EDITING
          </button>
          <button
            type="button"
            className="ap-btn ap-btn--pow"
            onClick={() => {
              confirmDialog.current?.close();
              void submit();
            }}
          >
            YES, SUBMIT
          </button>
        </div>
      </dialog>
    </FormContext.Provider>
  );
}