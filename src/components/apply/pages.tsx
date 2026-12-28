"use client";

import Image from "next/image";
import Link from "next/link";
import { useContext, useState } from "react";
import { useId, type ReactNode } from "react";
import { Art } from "@/components/Art";
import { EVENT } from "@/data/site";
import { FINAL, PRIORITY } from "@/lib/deadlines";
import {
  AI_EXPERIENCE,
  APPLY_LINKS,
  CHAPTERS,
  DIETARY,
  ESSAY_MAX,
  GENDERS,
  HACKATHONS,
  MAJORS,
  RACES,
  REFERRALS,
  SHIRTS,
  TEAMS,
  YEARS,
  YES_NO,
  UTD_SCHOOL,
  SCHOOL_OPTIONS,
  SCHOOL_OTHER
} from "@/data/application";
import {
  CodeWindowArt,
  CoverBurst,
  CrateArt,
  CubeArt,
  IdDeskArt,
  IdTiltArt,
  KrackleArt,
  MagnifierArt,
  MapArt,
  ReturnCorner,
  SparkArt,
  WorkbenchArt,
} from "./ApplyArt";
import { Agree, Checks, Choices, FormContext, ResumeField, SelectField, TextArea, TextField, TeamMembersFields } from "./fields";

export type Nav = {
  go: (page: number) => void;
  next: () => void;
  submitting: boolean;
  submitError: string | null;
  spread?: boolean;
  /** True until the saved application has loaded. */
  loading: boolean;
  loadError: string | null;
  retryLoad: () => void;
  /** Already submitted: the answers can no longer be edited. */
  locked: boolean;
};

// ── Background scenes (dark void shapes behind the cream page) ──────────
type SceneKind = "cover" | "navy" | "maroon" | "night" | "orbit" | "done";

function hasOther(value: unknown): boolean {
  if (!Array.isArray(value)) return false;
  return value.some((item) => String(item).trim().toLowerCase() === "other");
}

function Scene({ kind }: { kind: SceneKind }) {
  const gradientId = useId();
  return (
    <svg className={`ap-scene ap-scene--${kind}`} viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden focusable="false">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={kind === "maroon" || kind === "done" ? "#2a0f2e" : "#0d0b24"} />
          <stop offset="1" stopColor={kind === "maroon" || kind === "done" ? "#6b1f2a" : kind === "orbit" ? "#103049" : "#1a1240"} />
        </linearGradient>
      </defs>
      {kind === "cover" && (
        <>
          <path d="M520 250L1000 60V140L640 300Z" fill="#e8c9ad" opacity=".8" />
          <path d="M0 560L1000 230V420L0 760Z" fill="#d9c6ee" opacity=".75" />
          <path d="M0 390L330 520L280 545L560 650L0 1000Z" fill={`url(#${gradientId})`} />
          <path d="M240 1000L1000 640V1000Z" fill={`url(#${gradientId})`} />
          <path d="M1000 120L900 220L960 240L880 330L1000 300Z" fill="#6a2bd9" />
        </>
      )}
      {kind === "navy" && (
        <>
          <path d="M0 90L70 230L40 260L120 440L0 470Z" fill="#0d0b24" />
          <path d="M0 1000V660L420 580L700 470L1000 360V1000Z" fill={`url(#${gradientId})`} />
          <path d="M60 1000C300 900 600 860 1000 820" fill="none" stroke="#1fb6d8" strokeWidth="5" opacity=".8" />
          <path d="M700 700C800 690 900 720 1000 780" fill="none" stroke="#c9a96a" strokeWidth="3" opacity=".6" />
        </>
      )}
      {kind === "maroon" && (
        <>
          <path d="M0 500L520 660L1000 520V1000H0Z" fill={`url(#${gradientId})`} />
          <path d="M860 160L1000 120V420L920 300Z" fill="#2a0f2e" />
          <path d="M0 380L140 470L0 520Z" fill="#2a0f2e" />
        </>
      )}
      {kind === "night" && (
        <>
          <path d="M0 120L90 260L40 300L110 430L0 460Z" fill="#0d0b24" />
          <path d="M0 1000V820L360 700L640 760L1000 640V1000Z" fill={`url(#${gradientId})`} />
          <path d="M660 360L1000 280V520L780 470Z" fill="#0d0b24" />
          <path d="M120 900C280 820 420 800 600 790" fill="none" stroke="#6a2bd9" strokeWidth="30" opacity=".6" />
        </>
      )}
      {kind === "orbit" && (
        <>
          <path d="M0 1000V540L300 440L560 520L1000 380V1000Z" fill={`url(#${gradientId})`} />
          <path d="M1000 160L840 380L900 400L760 600L1000 560Z" fill="#0d0b24" />
          <path d="M120 1000C300 760 640 700 1000 760" fill="none" stroke="#c9a96a" strokeWidth="3" opacity=".7" />
          <path d="M200 1000C420 880 720 880 1000 940" fill="none" stroke="#1fb6d8" strokeWidth="5" opacity=".8" />
          <circle cx="120" cy="790" r="44" fill="none" stroke="#0b0812" strokeWidth="5" />
          <circle cx="190" cy="830" r="20" fill="none" stroke="#0b0812" strokeWidth="5" />
        </>
      )}
      {kind === "done" && (
        <>
          <path d="M0 90L70 230L40 260L110 330L0 350Z" fill="#2a0f2e" />
          <path d="M0 1000V820L420 700L300 690L660 560L560 540L1000 340V1000Z" fill={`url(#${gradientId})`} />
          <path d="M0 800L1000 960" stroke="#d9692b" strokeWidth="8" />
          <path d="M560 560L1000 1000" stroke="#c9433a" strokeWidth="40" />
          <path d="M590 560L1000 960" stroke="#f0a046" strokeWidth="6" />
        </>
      )}
    </svg>
  );
}

// ── Shared page chrome ──────────────────────────────────────────────────
function Masthead({ page }: { page: number }) {
  return (
    <header className="ap-mast">
      <span className="ap-mast-l">
        <Image src="/assets/hackai-logo-v2.png" alt="HackAI" width={1774} height={946} sizes="90px" className="ap-logo" />
        <span className="pixel">ISSUE NO. 2027</span>
      </span>
      <span className="pixel">APPLICATION / 0{page} OF 04</span>
    </header>
  );
}

function Pager({ page, nav, last }: { page: number; nav: Nav; last?: boolean }) {
  if (nav.spread) return <footer className="ap-leaf-footer pixel">
    <span>0{page} / 04</span>
  </footer>;
  return (
    <footer className="ap-foot">
      <button type="button" className="ap-mobile-arrow" aria-label={page === 1 ? "Return to cover" : "Previous page"} onClick={() => nav.go(page - 1)}>
        <ReturnCorner />
      </button>
      <span className="ap-mobile-count pixel" aria-live="polite">{page} / 4</span>
      <div className="ap-foot-r">
        {nav.submitError && (
          <p className="ap-submit-err" role="alert">
            {nav.submitError}
          </p>
        )}
        <button type="button" className="ap-mobile-arrow ap-mobile-arrow--next" aria-label={last ? (nav.submitting ? "Sending application" : "Submit application") : "Next page"} onClick={nav.next} disabled={nav.submitting}>
          <ReturnCorner />
        </button>
      </div>
    </footer>
  );
}

function Chapter({
  n,
  scene,
  nav,
  side,
  children,
}: {
  n: 1 | 2 | 3 | 4;
  scene: SceneKind;
  nav: Nav;
  side?: ReactNode;
  children: ReactNode;
}) {
  const title = CHAPTERS[n - 1].title;
  return (
    <div className={`ap-page ap-page--p${n}`}>
      <Masthead page={n} />
      <div className="ap-sheet">
        <Scene kind={scene} />
        <div className="ap-title">
          <span className="ap-pageno pixel">
            PAGE 0{n} / 04
          </span>
          <h1 className="ap-h display" tabIndex={-1}>
            {title}
          </h1>
        </div>
        <div className={side ? "ap-grid" : "ap-stack"}>
          {side && <aside className="ap-side">{side}</aside>}
          <div className="ap-panels">{children}</div>
        </div>
      </div>
      <Pager page={n} nav={nav} last={n === 4} />
    </div>
  );
}

/** Captioned illustration card down the left side of a chapter. */
function SideCard({ tone, label, art, children }: { tone: "pow" | "purple"; label: string; art: ReactNode; children: ReactNode }) {
  return (
    <div className={`ap-card ap-card--${tone}`}>
      <span className="ap-card-label pixel">{label}</span>
      <div className="ap-card-art">{art}</div>
      <p className="ap-card-cap">{children}</p>
    </div>
  );
}

/** Chamfered form panel with a tag hanging off its top edge. */
function Panel({ tag, tone, className = "", children }: { tag: string; tone: "pow" | "purple" | "red"; className?: string; children: ReactNode }) {
  return (
    <section className={`ap-panel ${className}`} aria-label={tag}>
      <h2 className={`ap-tag ap-tag--${tone} display`}>{tag}</h2>
      <div className="ap-frame">
        <div className="ap-inner">{children}</div>
      </div>
    </section>
  );
}

// ── 0 · Cover ───────────────────────────────────────────────────────────
export function CoverPage({ nav }: { nav: Nav }) {
  return (
    <div className="ap-page ap-page--cover">
      <div className="ap-sheet ap-cover">
        <Scene kind="cover" />
        <div className="ap-cover-top">
          <Link href="/" className="ap-cover-logo" aria-label="HackAI home">
            <Image src="/assets/hackai-logo-v2.png" alt="" width={1774} height={946} sizes="110px" priority />
          </Link>
          <span className="ap-issue pixel">ISSUE NO. 2027 / UT DALLAS</span>
        </div>
        <span className="ap-cover-label pixel">THE HACKAI APPLICATION</span>
        <h1 className="ap-cover-h" tabIndex={-1}>
          <span className="ap-cover-h1">HELP HACK THE</span>
          <span className="ap-cover-h2">MULTIVERSE!</span>
        </h1>
        <CoverBurst className="ap-cover-burst">
          <Art name="BigPortal" className="ap-cover-portal" eager />
        </CoverBurst>
        <KrackleArt className="ap-cover-krackle" />
        <div className="ap-cover-copy">
          <div className="ap-cover-box">
            <h2 className="display">Take Down DR. Deadline</h2>
            <p>Tell us a bit about yourself and your experience to see if you're a good fit to fight Dr. Deadline!</p>
          </div>
          <p className="ap-cover-due pixel">
            APPLY BY {FINAL.long} · PRIORITY DEADLINE {PRIORITY.short}
          </p>
          <span className="ap-cover-date pixel">{EVENT.dates} / UT DALLAS</span>
        </div>
        <div>&nbsp;</div>
        <div className="ap-cover-actions">
          {nav.loadError ? (
            <>
              <p className="ap-submit-err" role="alert">
                {nav.loadError}
              </p>
              <button type="button" className="ap-btn ap-btn--pow ap-btn--big" onClick={nav.retryLoad}>
                TRY AGAIN
              </button>
            </>
          ) : (
            <button type="button" className="ap-btn ap-btn--pow ap-btn--big" onClick={() => nav.go(1)} disabled={nav.loading}>
              {nav.loading ? "LOADING…" : "OPEN MY APPLICATION →"}
            </button>
          )}
          <div className="ap-cover-disclaimer">
            <h2 className="display">Draft &amp; Edit Rules</h2>
            <p>Autosave runs in the background. Leave and come back to edit until the deadline.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── 1 · Identity ────────────────────────────────────────────────────────
export function IdentityPage({ nav }: { nav: Nav }) {
  const form = useContext(FormContext);
  const [customSchoolMode, setCustomSchoolMode] = useState(false);

  const currentSchool = form?.data?.school ?? "";
  const showCustomSchool =
    customSchoolMode || (currentSchool !== "" && currentSchool !== UTD_SCHOOL);
  const selectValue = showCustomSchool ? SCHOOL_OTHER : currentSchool;
  return (
    <Chapter
      n={1}
      scene="navy"
      nav={nav}
      side={
        <>
          <SideCard tone="pow" label="THE CHECK-IN DESK" art={<IdDeskArt />}>
            Before you enter the portal, we need to know who&apos;s coming through.
          </SideCard>
          <IdTiltArt className="ap-side-art" />
        </>
      }
    >
      <Panel tag="IDENTITY CHECK" tone="pow">
        <div className="ap-cols">
          <TextField name="firstName" label="First name" placeholder="Enter your first name" required autoComplete="given-name" />
          <TextField name="lastName" label="Last name" placeholder="Enter your last name" required autoComplete="family-name" />
          <TextField
            name="email"
            type="email"
            label="Personal email"
            hint="Use an address you check regularly."
            placeholder="you@example.com"
            required
            autoComplete="email"
          />
          <SelectField
            name="schoolchoice"
            label="Your school"
            placeholder="Select UTD or Other"
            options={[...SCHOOL_OPTIONS]}
            value={selectValue}
            onChange={(next) => {
              if (next === SCHOOL_OTHER) {
                setCustomSchoolMode(true);
                if (currentSchool === UTD_SCHOOL) {
                  form?.set("school", "");
                }
                return;
              }
              setCustomSchoolMode(false);
              form?.set("school", next);
            }}
            required
          />

          {showCustomSchool && (
            <TextField
              name="school"
              label="University or college name"
              placeholder="Enter your university"
              required
            />
          )}

          <TextField
            name="utdNetId"
            label="NetID"
            optional={!showCustomSchool ? false : true}
            hint="UTD students: AIS event attendance (past or upcoming) boosts review and meal-group priority. Verified via NetID on AIS Portal."
            placeholder="e.g. abc123456"
          />

          <TextField
            name="utdEmail"
            type="email"
            label="UTD email"
            optional
            hint="If applicable."
            placeholder="you@utdallas.edu"
          />
        </div>
      </Panel>
      <Panel tag="YOUR CORNER OF THE MULTIVERSE" tone="purple" className="ap-panel--lilac ap-shift-l">
        <div className="ap-cols">
          <SelectField
            name="major"
            label="Major"
            hint="If your major isn't listed, select Other."
            placeholder="Select your primary major"
            options={MAJORS}
            required
          />
          <Choices name="year" label="Academic year" options={YEARS} cols={2} flow="column" required />
          <fieldset className="ap-link-fields">
            <legend className="ap-label">Links <em>(optional)</em></legend>
            <TextField name="linkedin" type="url" label="LinkedIn" placeholder="https://linkedin.com/in/you" />
            <TextField name="github" type="url" label="GitHub" placeholder="https://github.com/you" />
            <TextField name="website" type="url" label="Website" placeholder="https://your-site.com" />
          </fieldset>
          <TextField
            name="discordTag"
            label="Discord username"
            hint="We'll use Discord for event communication."
            placeholder="e.g. something123"
            required
          />
        </div>
      </Panel>
      <Panel tag="A FEW MORE DETAILS" tone="red" className="ap-shift-r">
        <div className="ap-cols">
          <Choices name="race" label="Race" options={RACES} required />
          <Choices name="gender" label="Gender" options={GENDERS} required />
        </div>
        <div className="ap-field">
          <p className="ap-label">
            Age<span aria-hidden> *</span>
          </p>
          <p className="ap-hint">You must be at least 18 to participate.</p>
          <Agree name="isOver18">I am 18 years old or older.</Agree>
        </div>
      </Panel>
    </Chapter>
  );
}

// ── 2 · Experience ──────────────────────────────────────────────────────
export function ExperiencePage({ nav }: { nav: Nav }) {
  return (
    <Chapter
      n={2}
      scene="maroon"
      nav={nav}
      side={
        <SideCard tone="purple" label="THE WORKSHOP" art={<CodeWindowArt />}>
          Show us what you&apos;ve tried. First-timers welcome.
        </SideCard>
      }
    >
      <Panel tag="YOUR AI EXPERIENCE" tone="purple" className="ap-panel--lilac">
        <Choices
          name="aiExperience"
          label="What experience do you have with AI?"
          hint="Choose the option that best describes your experience."
          options={AI_EXPERIENCE}
          required
        />
      </Panel>
      <Panel tag="HACKATHONS & JOB SEARCH" tone="pow" className="ap-shift-r">
        <div className="ap-cols">
          <Choices name="hackathonsAttended" label="How many hackathons have you attended?" options={HACKATHONS} cols={2} flow="column" required />
          <Choices
            name="lookingForJobs"
            label="Are you currently looking for internships or jobs?"
            hint="This lets sponsors know your search status."
            options={YES_NO}
            cols={2}
            required
          />
        </div>
      </Panel>
      <Panel tag="YOUR RESUME" tone="pow" className="ap-shift-l">
        <ResumeField />
        <div className="ap-field">
          <p className="ap-label">
            Consent<span aria-hidden></span>
          </p>
          <p className="ap-hint">If you would like HackAI sponsors to consider you for internships and/or full-time roles, please provide your consent below.</p>
          <Agree name="shareResumeWithSponsors">I consent to AIS HackAI sharing my resume with the hackathon sponsors.</Agree>
        </div>
      </Panel>
      <figure className="ap-bench">
        <span className="ap-bench-tag display">AT THE WORKBENCH</span>
        <WorkbenchArt />
      </figure>
    </Chapter>
  );
}

// ── 3 · Story ───────────────────────────────────────────────────────────
function Story({ tone, art, artSide, title, children }: { tone: "pow" | "lilac" | "violet"; art: ReactNode; artSide: "l" | "r"; title: string; children: ReactNode }) {
  return (
    <section className={`ap-story ap-story--${tone} ap-story--art-${artSide}`} aria-label={title}>
      <div className="ap-story-art">{art}</div>
      <div className="ap-bubble">
        <h2 className="display">{title}</h2>
        {children}
      </div>
    </section>
  );
}

export function StoryPage({ nav }: { nav: Nav }) {
  const max = `${ESSAY_MAX.toLocaleString()} characters max`;
  return (
    <Chapter n={3} scene="night" nav={nav}>
      <Story tone="pow" art={<SparkArt />} artSide="l" title="THE SPARK">
        <TextArea
          name="spark"
          label="What brings you to HackAI? What would participating in HackAI mean to you?"
          hint={max}
          placeholder="Write your response"
          max={ESSAY_MAX}
          required
        />
      </Story>
      <Story tone="lilac" art={<MagnifierArt />} artSide="r" title="THE AI TAKEOVER?">
        <TextArea
          name="aiInterest"
          label="What interests you about AI or building a project with AI?"
          hint={max}
          placeholder="Write your response"
          max={ESSAY_MAX}
          required
        />
      </Story>
      <Story tone="violet" art={<CubeArt />} artSide="l" title="WHATS YOUR SUPERPOWER?">
        <TextArea
          name="superpower"
          label="What's one cool project you've built?"
          placeholder="Describe what you made, your role, and what you learned."
          max={ESSAY_MAX}
          required
        />
      </Story>
    </Chapter>
  );
}

// ── 4 · Weekend ─────────────────────────────────────────────────────────
export function WeekendPage({ nav }: { nav: Nav }) {
  const form = useContext(FormContext);
  const showDietaryOther = hasOther(form?.data?.dietaryRestrictions);
  const showReferralOther = hasOther(form?.data?.referral);
  const hasTeam = form?.data.team === "I have a team";
  return (
    <Chapter
      n={4}
      scene="orbit"
      nav={nav}
      side={
        <>
          <SideCard tone="pow" label="THE LANDING ZONE" art={<MapArt />}>
            Pick your crew setup and tell us what you&apos;ll need when you land.
          </SideCard>
          <CrateArt className="ap-side-art ap-side-art--crate" />
        </>
      }
    >
      <Panel tag="YOUR CREW & KIT" tone="pow">
        <div className="ap-rows">
          <div className="ap-cols">
            <Choices
              name="team"
              label="Teams"
              hint="Teams can have up to 4 people. Team matching is available before HackAI."
              options={TEAMS}
              required
            />
            <Choices name="shirtSize" label="T-shirt size" hint="T-shirts run small." options={SHIRTS} cols={2} flow="column" required />
          </div>
          <div>&nbsp;</div>
          {hasTeam && (
            <TeamMembersFields />
          )}
        </div>
        <div className="ap-note">
          <span className="ap-note-tag pixel">TEAMS</span>
          <p>
            Applying solo is welcome.
            <span>You can create or join your team after you submit your application.</span>
          </p>
        </div>
      </Panel>
      <Panel tag="FOOD & HOW YOU FOUND US" tone="purple" className="ap-panel--lilac ap-shift-l">
        <Checks name="dietaryRestrictions" label="Dietary restrictions" optional hint="Select all that apply." options={DIETARY} />
        {showDietaryOther && (
          <TextField
            name="dietaryNotes"
            label="Other dietary restriction"
            required
            placeholder="Specify your dietary restriction"
          />
        )}
        <Checks name="referral" label="How did you hear about this event?" required hint="Select all that apply." options={REFERRALS} />
        {showReferralOther && (
          <TextField
            name="referralOther"
            label="Other referral source"
            required
            placeholder="Where did you hear about HackAI?"
          />
        )}
      </Panel>
      <Panel tag="LAST DETAILS" tone="red" className="ap-shift-r">
        <TextField
          name="workshopTopic"
          label="Are there any topics you would like to see covered in a HackAI workshop?"
          optional
          placeholder="Suggest a workshop topic"
        />
        <TextArea name="anythingElse" label="Anything else?" optional placeholder="Tell us anything else you'd like us to know." rows={3} />
        <div className="ap-field">
          <p className="ap-label">
            Code of Conduct and Terms &amp; Conditions<span aria-hidden> *</span>
          </p>
          <p className="ap-links">
            <a href={APPLY_LINKS.codeOfConduct} target="_blank" rel="noopener noreferrer">
              Code of Conduct
            </a>
            <a href={APPLY_LINKS.terms} target="_blank" rel="noopener noreferrer">
              Terms &amp; Conditions
            </a>
          </p>
          <Agree name="pictureRelease">
            I consent to being pictured or recorded at AIS HackAI 2027 on February 27-28, 2027.
          </Agree>
          <Agree name="agreedToTerms">
            I have read and understood the Code of Conduct and Terms &amp; Conditions, and agree to follow them.
          </Agree>
        </div>
      </Panel>
    </Chapter>
  );
}

// ── 5 · Submitted ───────────────────────────────────────────────────────
export function SubmittedPage({ nav }: { nav: Nav }) {
  return (
    <div className="ap-page ap-page--done">
      <div className="ap-sheet ap-done">
        <Scene kind="done" />
        <KrackleArt className="ap-done-krackle" />
        <div className="ap-done-box">
          <h1 className="display" tabIndex={-1}>
            SUPERHERO TRYOUTS TBD…
          </h1>
          <p>Thanks for applying to HackAI. Your application is ready for the team to review.</p>
          {nav.locked ? (
            <Link href="/profile" className="ap-btn ap-btn--pow">
              VIEW MY PROFILE
            </Link>
          ) : (
            <button type="button" className="ap-btn ap-btn--pow" onClick={() => nav.go(0)}>
              BACK TO COVER
            </button>
          )}
        </div>
        <Art name="MainStar" className="ap-done-star" />
      </div>
    </div>
  );
}
