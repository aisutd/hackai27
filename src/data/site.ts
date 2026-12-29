// All page content lives here. Copy is verbatim from the design handoff README §Content.
// Anything marked PLACEHOLDER was not in the handoff and still needs real content.

/** Ambient motion: parallax, the scroll warp and the "universe shift"
 *  glitches (lib/motion.ts). The handoff had this off; switched on for more life.
 *  Hover feedback and the portal jump always run. Reduced motion turns all of it off. */
export const MOTION = true;

/** Kickoff: doors open 09:00 CST on 27 Feb 2027. */
export const KICKOFF = "2027-02-27T09:00:00-06:00";

/** HackAI logo, trimmed to its edges. Every page uses this one; keep width/height in step with the file. */
export const LOGO = { src: "/assets/hackai-logo-v3.png", width: 1680, height: 746 } as const;

/** The weekend itself, shown wherever the date or year appears. */
export const EVENT = {
  year: "2027",
  days: "FEB 27–28",
  dates: "FEB 27–28, 2027",
  where: "ECSW · UT DALLAS",
} as const;

/**
 * Application deadlines (11:59 PM Central). Every deadline on the site, and the
 * "days left" counters, are worked out from these two dates.
 * PLACEHOLDER: both dates are stand-ins until the team confirms them.
 */
export const DEADLINES = {
  priority: "2027-01-24T23:59:00-06:00",
  final: "2027-02-14T23:59:00-06:00",
} as const;

/**
 * Flip each to true once it's announced. Until then the section shows a
 * "coming soon" placeholder instead of the draft content below.
 */
export const RELEASED = {
  tracks: false,
  sponsors: false,
  schedule: false,
  keynote: false,
} as const;

/** Keynote speaker. PLACEHOLDER until announced (RELEASED.keynote). */
export const KEYNOTE = {
  name: "To be announced",
  role: "",
  talk: "",
  /** Headshot in /public, e.g. "/assets/keynote.jpg". */
  photo: "",
};

/**
 * AIS wordmark for the top-right of the nav. Save the logo at this path in /public
 * and it appears automatically; until the file exists an "AIS" badge stands in.
 */
export const AIS_LOGO = "/assets/ais_logo_black.png";

export const LINKS = {
  apply: "/apply", // PLACEHOLDER: swap for the real application URL when it exists
  heroes: "/heroes",
  notion: "#", // PLACEHOLDER: hacker guide / full schedule on Notion
  trailer: "#", // PLACEHOLDER: trailer video
  ais: "https://aisutd.org",
  packet: "https://drive.google.com/file/d/1ZjF2ElpP8a8qkfiMVBguuyrGay1cJZll/view?usp=sharing", // PLACEHOLDER: sponsor packet PDF
  // Add to calendar: kickoff 09:00 CST Sat → 05:00 PM CST Sun. PLACEHOLDER end time until Sunday is confirmed.
  calendar:
    "https://calendar.google.com/calendar/render?action=TEMPLATE&text=HackAI%202027&dates=20270227T150000Z/20270228T230000Z&location=ECSW%20Atrium%2C%20UT%20Dallas&details=https%3A%2F%2Fhackai.org",
} as const;

export type NavLink = { label: string; href: string; section?: string; external?: true };

/** Top nav: kept to the four things people look for, plus the APPLY button. */
export const NAV_LINKS: NavLink[] = [
  { label: "TRACKS", href: "#tracks", section: "tracks" },
  { label: "SPONSORS", href: "#sponsors", section: "sponsors" },
  { label: "SCHEDULE", href: "#schedule", section: "schedule" },
  { label: "FAQ", href: "#faq", section: "faq" },
];

/** Footer: every section, plus the pages and outside links that aren't in the top nav. */
export const FOOTER_LINKS: NavLink[] = [
  { label: "COUNTDOWN", href: "#countdown", section: "countdown" },
  { label: "GALLERY", href: "#gallery", section: "gallery" },
  { label: "TRACKS", href: "#tracks", section: "tracks" },
  { label: "SPONSORS", href: "#sponsors", section: "sponsors" },
  { label: "KEYNOTE", href: "#keynote", section: "keynote" },
  { label: "SCHEDULE", href: "#schedule", section: "schedule" },
  { label: "FAQ", href: "#faq", section: "faq" },
  { label: "HEROES", href: LINKS.heroes },
  { label: "HACKER GUIDE ↗", href: LINKS.notion, external: true },
  { label: "TRAILER ↗", href: LINKS.trailer, external: true },
];

/** Last year by the numbers, above the gallery. PLACEHOLDER: swap in the real HackAI 2026 figures. */
export const STATS: { value: string; label: string }[] = [
  { value: "350+", label: "HACKERS" },
  { value: "100+", label: "PROJECTS BUILT" },
  { value: "$10K", label: "IN PRIZES" },
  { value: "24", label: "HOURS OF HACKING" },
];

export type TrackKind = "open" | "stack" | "adv";

export type Track = {
  n: string;
  name: string;
  desc: string;
  kind: TrackKind;
  serial: string;
  prize: string;
};

export const TRACKS: Track[] = [
  { n: "01", name: "BEST BEGINNER", desc: "First hackathon for 75% of your team.", kind: "open", serial: "HAI-017", prize: "TBA" },
  { n: "02", name: "DALLAS AI", desc: "Teach a skill.", kind: "stack", serial: "HAI-027", prize: "TBA" },
  { n: "03", name: "DATA SCIENCE / ML", desc: "Do something ML.", kind: "adv", serial: "HAI-037", prize: "TBA" },
  { n: "04", name: "FIGMA", desc: "Best use of Figma.", kind: "stack", serial: "HAI-047", prize: "TBA" },
  { n: "05", name: "APPLIED NLP", desc: "Details landing soon.", kind: "adv", serial: "HAI-057", prize: "TBA" },
  { n: "06", name: "GENERAL", desc: "The general track.", kind: "open", serial: "HAI-067", prize: "TBA" },
  { n: "07", name: "IEEE x IT", desc: "Hardware?", kind: "adv", serial: "HAI-077", prize: "TBA" },
  { n: "08", name: "NEBULA", desc: "Use a Nebula API or tool.", kind: "stack", serial: "HAI-087", prize: "TBA" },
  { n: "09", name: "NVRE", desc: "Make a project.", kind: "open", serial: "HAI-097", prize: "TBA" },
];

export type Sponsor = {
  name: string;
  /** Logo in /public, e.g. "/sponsors/ti.svg". Shown as-is on a plain white tile. */
  logo?: string;
  url?: string;
  /** "title" sponsors get a wide tile; everyone else shares the grid. */
  tier?: "title" | "partner";
};

// Draft list, hidden until RELEASED.sponsors.
export const SPONSORS: Sponsor[] = [
  { name: "Texas Instruments", tier: "title" },
  { name: "IEEE UTD" },
  { name: "NVRE" },
  { name: "Rindler" },
  { name: "Nebula Labs" },
  { name: "Dallas AI" },
];

export type ScheduleKind = "m" | "w" | "f" | "s";
export type ScheduleRow = { time: string; event: string; where: string; kind: ScheduleKind };

export const SCHEDULE: Record<"sat" | "sun", ScheduleRow[]> = {
  sat: [
    { time: "07:30AM", event: "Sponsor Fair & Hacker Check-In", where: "ECSW Atrium", kind: "m" },
    { time: "10:00AM", event: "Opening Ceremony", where: "SSA Auditorium", kind: "m" },
    { time: "11:30AM", event: "Team Building Workshop", where: "ECSW 1.355", kind: "w" },
    { time: "12:30PM", event: "RIQE: Natural Language Processing", where: "ECSW 1.365", kind: "w" },
    { time: "1:30PM", event: "Lunch", where: "ECSW Atrium", kind: "f" },
    { time: "2:30PM", event: "MLH Workshop", where: "ECSW 1.355", kind: "w" },
    { time: "3:30PM", event: "IEEE: AI Privacy Webcam Cover (OpenCV!)", where: "ECSW 1.365", kind: "w" },
    { time: "4:30PM", event: "AI Academy: Computer Vision", where: "ECSW 1.355", kind: "w" },
    { time: "5:30PM", event: "Industry / Judge Mentor Office Hours", where: "ECSW Bird's Nest", kind: "s" },
    { time: "7:00PM", event: "Dinner", where: "ECSW Atrium", kind: "f" },
    { time: "7:30PM", event: "Concert (feat. New Hires)", where: "ECSW Atrium", kind: "s" },
    { time: "9:30PM", event: "Devpost Workshop", where: "ECSW 1.365", kind: "w" },
    { time: "11:00PM", event: "DevPost Submissions Due", where: "Online", kind: "m" },
  ],
  // PLACEHOLDER: the Sunday schedule was not in the handoff. Its sheet shows an empty state until it is.
  sun: [],
};

export const KIND_LABEL: Record<ScheduleKind, string> = {
  m: "MANDATORY",
  w: "WORKSHOP",
  f: "FOOD",
  s: "SIDE QUEST",
};

export type GalleryShot = { tag: string; note: string };

export const GALLERY: GalleryShot[] = [
  { tag: "EARTH-199999 · 3:12AM", note: "still debugging" },
  { tag: "EARTH-199999 · DEMO", note: "it worked on the second try" },
  { tag: "EARTH-10005 · CHECK-IN", note: "the line went around ECSW" },
  { tag: "EARTH-10005 · CLOSING", note: "winners, mid-scream" },
  { tag: "EARTH-199999 · TEAMS", note: "strangers at 10AM, team by noon" },
  { tag: "EARTH-199999 · MIDNIGHT", note: "pizza dimension" },
];

/** `deadline: true` answers with the live dates from DEADLINES instead of `a`. */
export type Faq = { q: string; a: string; deadline?: true };

export const FAQS: Faq[] = [
  {
    q: "You? A hacker? You have never even been to one of these.",
    a: "Doesn't matter. Most teams are first-timers, and mentors are around all weekend to help.",
  },
  { q: "Surely entry costs a fortune, fool.", a: "It's free. Food, workshops and swag included." },
  {
    q: "You will face me alone!",
    a: "Teams go up to 4. No team? We'll help you find one at check-in.",
  },
  {
    q: "And what will you bring into battle? A stick?",
    a: "A laptop, a charger and your student ID. We handle the rest.",
  },
  {
    q: "The portal closes before you even apply!",
    a: "",
    deadline: true,
  },
];

/** Comic SFX that get sucked into the portal on Apply. */
export const WARP_SFX = ["ZWOOP!", "KRAK!", "VWORP", "BZZT!", "FWOOM!", "SNAP!", "ZZAP!", "SHHK!", "WHOOSH!"];
