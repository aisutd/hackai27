"use client";

import { useCallback, useMemo, useRef, useState, type ReactNode } from "react";
import { APPLY_LINKS, EMPTY_APPLICATION, APPLY_TESTING, REQUIRED, type Application } from "@/data/application";
import { FormContext, type FormApi } from "./fields";
import { CoverPage, ExperiencePage, IdentityPage, StoryPage, SubmittedPage, WeekendPage, type Nav } from "./pages";

const LAST = 4;
const DONE = 5;
const TURN_MS = 950;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Turn = { from: number; to: number; dir: "next" | "prev" };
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
        links: d.links.trim(),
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
  const [data, setData] = useState<Application>(EMPTY_APPLICATION);
  const [resume, setResume] = useState<File | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [page, setPage] = useState(0);
  const [turn, setTurn] = useState<Turn | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const bookRef = useRef<HTMLDivElement>(null);
  const turnTimer = useRef<number | undefined>(undefined);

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

  const finishTurn = useCallback(() => {
    window.clearTimeout(turnTimer.current);
    setTurn(null);
    // Next frame: the settled page has replaced the turning leaf by then.
    requestAnimationFrame(focusHeading);
  }, [focusHeading]);

  const go = useCallback(
    (to: number) => {
      if (turn || to === page || to < 0 || to > DONE) return;
      setErrors({});
      setSubmitError(null);
      const navH = document.querySelector<HTMLElement>(".nav")?.offsetHeight ?? 0;
      const top = bookRef.current ? bookRef.current.getBoundingClientRect().top + window.scrollY - navH - 16 : 0;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        setPage(to);
        window.scrollTo({ top, behavior: "instant" });
        requestAnimationFrame(focusHeading);
        return;
      }
      setTurn({ from: page, to, dir: to > page ? "next" : "prev" });
      setPage(to);
      if (window.scrollY > top) window.scrollTo({ top, behavior: "smooth" });
      // animationend is the normal exit; this covers a tab hidden mid-turn.
      turnTimer.current = window.setTimeout(finishTurn, TURN_MS + 200);
    },
    [turn, page, finishTurn, focusHeading],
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
    if (turn || submitting) return;
    const errs = check(page, data, resume);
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
    if (page === LAST) void submit();
    else go(page + 1);
  }, [turn, submitting, page, data, resume, submit, go]);

  const form = useMemo<FormApi>(() => ({ data, set, errors, resume, setResume: pickResume }), [data, set, errors, resume, pickResume]);

  const nav: Nav = { go, next, submitting, submitError };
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

  // During a forward turn the next page waits underneath; during a backward turn the page
  // being left stays underneath while the previous one flips back over it.
  const basePage = turn ? (turn.dir === "next" ? turn.to : turn.from) : page;
  const leafPage = turn ? (turn.dir === "next" ? turn.from : turn.to) : null;

  return (
    <FormContext.Provider value={form}>
      <div ref={bookRef} className={`ap-book ${turn ? `is-turning is-turning--${turn.dir}` : ""}`}>
        <form className="ap-base" noValidate onSubmit={(e) => e.preventDefault()} inert={turn?.dir === "prev" || undefined}>
          {render(basePage)}
        </form>
        {turn && leafPage !== null && (
          <div className={`ap-leaf ap-leaf--${turn.dir}`} inert onAnimationEnd={(e) => e.target === e.currentTarget && finishTurn()}>
            <div className="ap-face ap-face--front">{render(leafPage)}</div>
            <div className="ap-face ap-face--back" aria-hidden />
          </div>
        )}
      </div>
    </FormContext.Provider>
  );
}
