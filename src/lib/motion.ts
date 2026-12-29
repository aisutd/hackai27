/**
 * Ambient motion for the homepage, started by Effects when MOTION is on (never with
 * reduced motion). Two layers:
 *
 * - Scroll warp: while you scroll, ransom letters split red/blue in proportion to your speed
 *   and the hazard-tape ticker speeds up. The page itself never leans, sways or bobs while
 *   scrolling (that was nauseating). Static tilts and glitch-snaps into a tilt are fine.
 * - Ransom letters: constant small glitches (scramble, invert, slice, re-cut) plus
 *   whole-heading decode sweeps; letters scramble under the pointer.
 * - Universe shifts: every couple of seconds an object snaps to a different shape (and back
 *   a few seconds later), or a panel tears with an inverted glitch band.
 */
import { FILLS, FONTS } from "./ransom";

const rand = Math.random;
const pick = <T>(list: readonly T[]): T => list[Math.floor(rand() * list.length)];
const inView = (el: Element) => {
  const r = el.getBoundingClientRect();
  return r.width > 0 && r.bottom > 0 && r.top < window.innerHeight;
};

/* ── Scroll warp ─────────────────────────────────────────────────────────── */

const WARP_SECTIONS = "#top, section[data-nexus]";
const FULL_SPEED = 60; // px scrolled in one frame that counts as full speed

export function startScrollWarp(): () => void {
  const sections = Array.from(document.querySelectorAll<HTMLElement>(WARP_SECTIONS));
  const visible = new Set<HTMLElement>();
  const still = (el: HTMLElement) => {
    el.style.removeProperty("--sv");
    el.classList.remove("warping");
  };
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const el = e.target as HTMLElement;
      if (e.isIntersecting) visible.add(el);
      else {
        visible.delete(el);
        still(el);
      }
    }
  });
  sections.forEach((s) => io.observe(s));
  const tickers = Array.from(document.querySelectorAll<HTMLElement>(".hazard-track")).flatMap((el) =>
    el.getAnimations(),
  );

  let lastY = window.scrollY;
  let sv = 0; // smoothed speed, -1…1 (eases to zero, no overshoot)
  let raf = 0;
  const frame = () => {
    const y = window.scrollY;
    const dy = y - lastY;
    lastY = y;
    const target = Math.max(-1, Math.min(1, dy / FULL_SPEED));
    sv += (target - sv) * 0.2;
    const done = dy === 0 && Math.abs(sv) < 0.01;
    for (const el of visible) {
      if (done) still(el);
      else {
        el.style.setProperty("--sv", sv.toFixed(3));
        el.classList.add("warping");
      }
    }
    for (const a of tickers) a.playbackRate = done ? 1 : 1 + Math.abs(sv) * 9;
    if (done) {
      sv = 0;
      raf = 0;
    } else raf = requestAnimationFrame(frame);
  };
  const onScroll = () => {
    if (!raf) raf = requestAnimationFrame(frame);
  };
  window.addEventListener("scroll", onScroll, { passive: true });

  return () => {
    window.removeEventListener("scroll", onScroll);
    cancelAnimationFrame(raf);
    io.disconnect();
    sections.forEach(still);
    for (const a of tickers) a.playbackRate = 1;
  };
}

/* ── Shared helpers ──────────────────────────────────────────────────────── */

/** setTimeout with one place to cancel everything on cleanup. */
function makeTimers() {
  const ids = new Set<number>();
  return {
    later(fn: () => void, ms: number) {
      const id = window.setTimeout(() => {
        ids.delete(id);
        fn();
      }, ms);
      ids.add(id);
    },
    clear() {
      ids.forEach((id) => window.clearTimeout(id));
      ids.clear();
    },
  };
}
type Timers = ReturnType<typeof makeTimers>;

/** Quick slice-and-split glitch on one element; `swap` runs mid-glitch so the change hides in it. */
function sliceGlitch(t: Timers, el: HTMLElement, swap?: () => void) {
  el.classList.remove("shift-glitch");
  void el.offsetWidth; // restart the animation
  el.classList.add("shift-glitch");
  if (swap) t.later(swap, 110);
  t.later(() => el.classList.remove("shift-glitch"), 300);
}

const between = ([lo, hi]: number[]) => lo + rand() * (hi - lo);

/* ── Ransom letters ──────────────────────────────────────────────────────── */

const GLYPHS = [..."ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@!?%&$*"];
export const LETTER_GAP_MS = [1100, 2400]; // between single-letter glitches
const SWEEP_GAP_MS = [13000, 22000]; // between whole-heading "decode" sweeps

/**
 * Ransom headings never quite sit still: every second or two a letter on screen
 * scrambles through random glyphs and fonts, flashes inverted, slices, or gets re-cut
 * with new colours and a new angle. Every few seconds a whole heading decodes left to
 * right, headings decode when first seen, and letters scramble under the pointer.
 * Letters are aria-hidden (the heading's aria-label holds the word), so this is visual only.
 */
export function startLetterGlitch(): () => void {
  const t = makeTimers();
  const visibleHeads = () =>
    Array.from(document.querySelectorAll<HTMLElement>(".ransom")).filter(inView);
  const lettersOf = (h: HTMLElement) => Array.from(h.querySelectorAll<HTMLElement>(".ransom-l"));

  // Flicker through random glyphs and fonts, then settle back on the real letter.
  // The box keeps its size meanwhile, so the heading never reflows.
  const scramble = (l: HTMLElement, frames: number, step = 50) => {
    if (l.dataset.busy) return;
    l.dataset.busy = "1";
    const ch = l.dataset.ch ?? (l.dataset.ch = l.textContent ?? "");
    const { fontFamily, fontWeight } = l.style;
    const cs = getComputedStyle(l);
    l.style.width = cs.width;
    l.style.height = cs.height;
    l.classList.add("l-glitch");
    let n = 0;
    const next = () => {
      if (n++ < frames) {
        l.textContent = pick(GLYPHS);
        l.style.fontFamily = pick(FONTS);
        t.later(next, step + rand() * 30);
        return;
      }
      l.textContent = ch;
      Object.assign(l.style, { fontFamily, fontWeight, width: "", height: "" });
      l.classList.remove("l-glitch");
      delete l.dataset.busy;
    };
    next();
  };

  const invert = (l: HTMLElement) => {
    l.classList.add("l-invert");
    t.later(() => l.classList.remove("l-invert"), 90 + rand() * 90);
  };

  // New colours and a new angle, for good.
  const recut = (l: HTMLElement) =>
    sliceGlitch(t, l, () => {
      const was = Number(l.dataset.fill ?? -1);
      let next = Math.floor(rand() * FILLS.length);
      if (next === was) next = (next + 1) % FILLS.length;
      const f = FILLS[next];
      l.dataset.fill = String(next);
      l.style.background = f.bg;
      l.style.color = f.fg;
      if (f.sh) l.style.setProperty("--sh", f.sh);
      else l.style.removeProperty("--sh");
      l.style.setProperty("--r", `${(rand() * 8 - 4).toFixed(2)}deg`);
    });

  const sweep = (h: HTMLElement) =>
    lettersOf(h).forEach((l, i) => t.later(() => scramble(l, 2 + Math.floor(rand() * 3), 45), i * 35));

  const tick = () => {
    const heads = document.hidden ? [] : visibleHeads();
    if (heads.length) {
      const letters = lettersOf(pick(heads));
      const n = 1 + Math.floor(rand() * 2);
      for (let i = 0; i < n && letters.length; i++) {
        const l = pick(letters);
        const roll = rand();
        if (roll < 0.5) scramble(l, 2 + Math.floor(rand() * 4));
        else if (roll < 0.7) sliceGlitch(t, l);
        else if (roll < 0.85) invert(l);
        else recut(l);
      }
    }
    t.later(tick, between(LETTER_GAP_MS));
  };
  const sweepTick = () => {
    const heads = document.hidden ? [] : visibleHeads();
    if (heads.length) sweep(pick(heads));
    t.later(sweepTick, between(SWEEP_GAP_MS));
  };
  t.later(tick, 900);
  t.later(sweepTick, 3000);

  // Decode each heading once, the first time it comes on screen.
  const decodeIO = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      decodeIO.unobserve(e.target);
      sweep(e.target as HTMLElement);
    }
  });
  document.querySelectorAll(".ransom").forEach((h) => decodeIO.observe(h));

  // Letters scramble under the pointer.
  const onOver = (e: PointerEvent) => {
    const l = (e.target as Element).closest?.(".ransom-l");
    if (l) scramble(l as HTMLElement, 3, 40);
  };
  document.addEventListener("pointerover", onOver);

  return () => {
    t.clear();
    decodeIO.disconnect();
    document.removeEventListener("pointerover", onOver);
    document.querySelectorAll<HTMLElement>(".ransom-l[data-busy]").forEach((l) => {
      l.textContent = l.dataset.ch ?? l.textContent;
      Object.assign(l.style, { width: "", height: "" });
      delete l.dataset.busy;
    });
    document.querySelectorAll(".l-glitch, .l-invert").forEach((l) => l.classList.remove("l-glitch", "l-invert"));
  };
}

/* ── Universe shifts ─────────────────────────────────────────────────────── */

/** Objects that can snap to another shape. Sponsor logos and heading lead-ins stay put. Big panels tear instead (BAND_TARGETS). */
const SHAPE_TARGETS = [
  ".caption",
  ".sticker",
  ".soon-card",
  ".soon-stamp",
  ".cd-cell",
  ".cd-due-item",
  ".gcell",
  ".kchip",
  ".tcard",
  ".hero-date",
  ".keynote-photo",
].join(", ");
const SHAPES = 5; // [data-shape="1…5"] in effects.css
const BAND_TARGETS = ".panel, [data-motion-panel]";
const GAP_MS = [2000, 6000]; // between shifts
const HOLD_MS = [3500, 7500]; // how long a shape-shift lasts before it glitches back

/**
 * Every few seconds something on screen glitches into another universe: an object
 * snaps to a different shape (and back a few seconds later), or a panel tears with an
 * inverted glitch band. Changes land as a snap inside the glitch, never a sway.
 */
export function startShifts(): () => void {
  const t = makeTimers();

  const shifted = new Set<HTMLElement>();
  const shape = () => {
    const pool = Array.from(document.querySelectorAll<HTMLElement>(SHAPE_TARGETS)).filter(
      (el) => !shifted.has(el) && inView(el),
    );
    if (!pool.length) return false;
    const el = pick(pool);
    shifted.add(el);
    sliceGlitch(t, el, () => {
      el.dataset.shape = String(1 + Math.floor(rand() * SHAPES));
    });
    t.later(
      () =>
        sliceGlitch(t, el, () => {
          delete el.dataset.shape;
          shifted.delete(el);
        }),
      between(HOLD_MS),
    );
    return true;
  };

  // Tear a panel: RGB-split jitter plus one thin inverted band.
  const band = () => {
    const pool = Array.from(document.querySelectorAll<HTMLElement>(BAND_TARGETS)).filter(inView);
    if (!pool.length) return false;
    const el = pick(pool);
    el.classList.remove("is-glitching");
    void el.offsetWidth;
    el.classList.add("is-glitching");
    const b = document.createElement("span");
    b.className = "glitch-band";
    b.setAttribute("aria-hidden", "true");
    b.style.top = `${(rand() * 90).toFixed(1)}%`;
    b.style.height = `${(2 + rand() * 4).toFixed(1)}%`;
    el.append(b);
    t.later(() => b.remove(), 460);
    t.later(() => el.classList.remove("is-glitching"), 420);
    return true;
  };

  const tick = () => {
    if (!document.hidden) {
      if (rand() < 0.8) {
        if (!shape()) band();
      } else if (!band()) shape();
    }
    t.later(tick, between(GAP_MS));
  };
  t.later(tick, 1800);

  return () => {
    t.clear();
    document.querySelectorAll<HTMLElement>("[data-shape]").forEach((el) => delete el.dataset.shape);
    document.querySelectorAll(".glitch-band").forEach((b) => b.remove());
    document.querySelectorAll(".shift-glitch, .is-glitching").forEach((el) => {
      el.classList.remove("shift-glitch", "is-glitching");
    });
  };
}
