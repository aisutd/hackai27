"use client";

import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { APPLY_LINKS, EMPTY_APPLICATION, APPLY_TESTING, REQUIRED, type Application } from "@/data/application";
import { FormContext, type FormApi } from "./fields";
import { CoverPage, ExperiencePage, IdentityPage, StoryPage, SubmittedPage, WeekendPage, type Nav } from "./pages";
import { SquarePage } from "./SquarePage";
import { ReturnCorner } from "./ApplyArt";
import "./spreads.css";

const LAST = 4;
const DONE = 5;
const TURN_MS = 950;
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
const spreadStart = (page: number) => page >= 1 && page <= LAST ? (page <= 2 ? 1 : 3) : page;

type Turn = { from: number; to: number; dir: "next" | "prev"; quick?: boolean };
type Errors = FormApi["errors"];

/** Messages for one page's required fields that are still empty or invalid. */
function check(page: number, data: Application, resume: File | null): Errors {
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
  if (page === 2 && !resume) errs.resume = "Add your resume to continue.";
  return errs;
}

/** Shape the answers for the backend: User + HackerApplication columns, the rest in answersJson. */
function toPayload(d: Application) {
  return {
    user: {
      firstName: d.firstName.trim(),
      lastName: d.lastName.trim(),
      email: d.email.trim(),
      utdNetId: d.utdNetId.trim() || null,
      utdEmail: d.utdEmail.trim() || null,
      discordTag: d.discordTag.trim(),
    },
    application: {
      school: d.school.trim() || null,
      major: d.major,
      year: d.year,
      lookingForJobs: d.lookingForJobs === "Yes",
      isOver18: d.isOver18,
      agreedToTerms: d.agreedToTerms,
      shirtSize: d.shirtSize === "2XL" ? "XXL" : d.shirtSize,
      dietaryRestrictions: d.dietaryRestrictions,
      gender: d.gender,
      race: d.race,
      answersJson: {
        links: [d.linkedin, d.github, d.website].map(link => link.trim()).filter(Boolean).join("\n"),
        linkedin: d.linkedin.trim(),
        github: d.github.trim(),
        website: d.website.trim(),
        aiExperience: d.aiExperience,
        hackathonsAttended: d.hackathonsAttended,
        spark: d.spark,
        aiInterest: d.aiInterest,
        superpower: d.superpower,
        team: d.team,
        referral: d.referral,
        workshopTopic: d.workshopTopic,
        anythingElse: d.anythingElse,
      },
    },
  };
}

/**
 * The application as a comic book: cover, four chapters, and a "submitted" page.
 * Turning forward lifts the current page off its left edge and flips it over;
 * turning back flips the previous page back on top. Reduced motion swaps instantly.
 */
export function ApplicationBook() {
  const spread = useSyncExternalStore(subscribeSpread, spreadSnapshot, serverSnapshot);
  const [data, setData] = useState<Application>(EMPTY_APPLICATION);
  const [resume, setResume] = useState<File | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [page, setPage] = useState(0);
  const [turn, setTurn] = useState<Turn | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [coverPose, setCoverPose] = useState<"center" | "right" | "left">("center");
  const [positioning, setPositioning] = useState(false);
  const bookRef = useRef<HTMLDivElement>(null);
  const confirmDialog = useRef<HTMLDialogElement>(null);
  const recenterAfterTurn = useRef(false);
  const returnTurns = useRef<Turn[]>([]);
  const turnTimer = useRef<number | undefined>(undefined);
  const currentPage = spread ? spreadStart(page) : page;
  useEffect(() => () => window.clearTimeout(turnTimer.current), []);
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

  const set = useCallback<FormApi["set"]>((key, value) => {
    setData((d) => ({ ...d, [key]: value }));
    setErrors((e) => {
      if (!(key in e)) return e;
      const next = { ...e };
      delete next[key];
      return next;
    });
  }, []);

  const pickResume = useCallback((f: File | null) => {
    setResume(f);
    if (f)
      setErrors((e) => {
        const next = { ...e };
        delete next.resume;
        return next;
      });
  }, []);

  /** Move focus to the new page's heading so screen readers announce the page change. */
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
    // Next frame: the settled page has replaced the turning leaf by then.
    requestAnimationFrame(focusHeading);
  }, [focusHeading]);

  const go = useCallback(
    (to: number) => {
      if (spread) to = spreadStart(to);
      if (turn || positioning || to === currentPage || to < 0 || to > DONE) return;
      setErrors({});
      setSubmitError(null);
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
        const sequence: Turn[] = stops.filter(p => p < currentPage).map(p => {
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
        // animationend is the normal exit; this covers a tab hidden mid-turn.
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
    [turn, positioning, currentPage, spread, finishTurn, focusHeading],
  );

  const submit = useCallback(async () => {
    if (APPLY_TESTING) {
      go(DONE);
      return;
    }
    setSubmitting(true);
    setSubmitError(null);
    try {
      const body = new FormData();
      body.set("application", JSON.stringify(toPayload(data)));
      if (resume) body.set("resume", resume);
      const res = await fetch(APPLY_LINKS.submit, { method: "POST", body });
      if (!res.ok) throw new Error(String(res.status));
      go(DONE);
    } catch {
      setSubmitError("The portal jammed and your application didn't send. Please try again in a moment.");
    } finally {
      setSubmitting(false);
    }
  }, [data, resume, go]);

  const next = useCallback(() => {
    if (turn || positioning || submitting) return;
    const errs = spread && currentPage > 0 && currentPage < DONE
      ? { ...check(currentPage, data, resume), ...check(currentPage + 1, data, resume) }
      : check(currentPage, data, resume);
    if (Object.keys(errs).length) {
      setErrors(errs);
      // Bring the first problem into view and focus its control.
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
  }, [turn, positioning, submitting, currentPage, spread, data, resume, go]);

  const form = useMemo<FormApi>(() => ({ data, set, errors, resume, setResume: pickResume }), [data, set, errors, resume, pickResume]);

  const nav: Nav = { go, next, submitting, submitError, spread };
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

  const renderView = (p: number) => {
    if (!spread) return render(p);
    if (p === 0 || p === DONE) return <div className={`ap-closed ap-closed--${coverPose}`}><SquarePage>{render(p)}</SquarePage></div>;
    const first = spreadStart(p);
    return <div className="ap-spread" role="group" aria-label={`Application pages ${first} and ${first + 1}`}>
      <SquarePage>{render(first)}</SquarePage>
      <SquarePage>{render(first + 1)}</SquarePage>
      <div className="ap-binding" aria-hidden="true" />
    </div>;
  };

  // During a forward turn the next page waits underneath; during a backward turn the page
  // being left stays underneath while the previous one flips back over it.
  const basePage = turn ? (turn.dir === "next" || spread ? turn.to : turn.from) : currentPage;
  const leafPage = turn ? (turn.dir === "next" ? turn.from : turn.to) : null;

  return (
    <FormContext.Provider value={form}>
      <div ref={bookRef} className={`ap-book ${spread ? "ap-book--spread" : ""} ${turn ? `is-turning is-turning--${turn.dir}` : ""} ${turn?.quick ? "is-returning" : ""} ${turn?.from === 0 ? "is-opening" : ""}`} aria-busy={!!turn || positioning || submitting}>
        <form className="ap-base" noValidate onSubmit={(e) => e.preventDefault()} inert={positioning || (!!turn && spread) || turn?.dir === "prev" || undefined}>
          {renderView(basePage)}
        </form>
        {spread && turn && <div className="ap-spread-turn-layer" aria-hidden="true" inert>
          {turn.dir === "next" && turn.from > 0 && <div className="ap-stationary ap-stationary--left"><SquarePage>{render(turn.from)}</SquarePage></div>}
          {turn.dir === "prev" && turn.from < DONE && <div className="ap-stationary ap-stationary--right"><SquarePage>{render(turn.from + 1)}</SquarePage></div>}
          <div key={`${turn.from}-${turn.to}`} className={`ap-turning-square ap-turning-square--${turn.dir}`} onAnimationEnd={e => e.target === e.currentTarget && finishTurn()}>
            <div className="ap-square-face"><SquarePage>{render(turn.dir === "next" ? (turn.from === 0 ? 0 : turn.from + 1) : (turn.to === 0 ? 0 : turn.to + 1))}</SquarePage></div>
            <div className="ap-square-face ap-square-face--back"><SquarePage>{render(turn.dir === "next" ? turn.to : turn.from)}</SquarePage></div>
          </div>
        </div>}
        {!spread && turn && leafPage !== null && (
          <div key={`${turn.from}-${turn.to}`} className={`ap-leaf ap-leaf--${turn.dir}`} inert onAnimationEnd={(e) => e.target === e.currentTarget && finishTurn()}>
            <div className="ap-face ap-face--front">{render(leafPage)}</div>
            <div className="ap-face ap-face--back" aria-hidden />
          </div>
        )}
        {spread && currentPage > 0 && currentPage < DONE && <nav className="ap-spread-nav" aria-label="Application book navigation">
          <button type="button" className="ap-book-arrow" onClick={() => go(currentPage === 1 ? 0 : 1)} disabled={!!turn || positioning || submitting} aria-label={currentPage === 1 ? "Close book and return to cover" : "Previous spread: pages 1 and 2"}>
            <ReturnCorner className="ap-book-corner-art" />
          </button>
          <span className="sr-only" aria-live="polite">Pages {currentPage} and {currentPage + 1} of 4</span>
          <button type="button" className="ap-book-arrow ap-book-arrow--next" onClick={next} disabled={!!turn || positioning || submitting} aria-label={currentPage === 1 ? "Next spread: pages 3 and 4" : "Submit application"}>
            <ReturnCorner className="ap-book-corner-art" />
          </button>
          {submitError && <p className="ap-submit-err" role="alert">{submitError}</p>}
        </nav>}
      </div>
      <dialog ref={confirmDialog} className="ap-submit-dialog" aria-labelledby="ap-confirm-title" aria-describedby="ap-confirm-description">
        <h2 id="ap-confirm-title" className="display">Ready to submit?</h2>
        <p id="ap-confirm-description">Have one last look at your answers. Are you ready to submit your application?</p>
        <div className="ap-confirm-actions">
          <button type="button" className="ap-btn" autoFocus onClick={() => confirmDialog.current?.close()}>KEEP EDITING</button>
          <button type="button" className="ap-btn ap-btn--pow" onClick={() => { confirmDialog.current?.close(); void submit(); }}>YES, SUBMIT</button>
        </div>
      </dialog>
    </FormContext.Provider>
  );
}
