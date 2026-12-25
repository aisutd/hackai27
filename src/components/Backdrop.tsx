"use client";

import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { hashString, mulberry32 } from "@/lib/rng";

/**
- One continuous space canvas behind the whole page (README §Background).
- Percent-positioned layers render on the server; the pixel-accurate SVG
- cosmos and multiverse thread render once the page has been measured.
 */

type Nexus = { n: string; y: number };
/** clear: vertical ranges with no panel in front, kept free of variants so nothing sits behind text. */
type Size = { w: number; h: number; nexus: Nexus[]; clear: [number, number][] };

const SEED = hashString("EARTH-2027");

/** Thread centre-line. */
export function threadX(y: number, w: number) {
  return w * (0.5 + 0.34 * Math.sin(y / 1150 + 0.6) + 0.07 * Math.sin(y / 330 + 1.3));
}

// ── Server-safe, percent-based layers ──────────────────────────────────
const WASHES = [
  { x: 8, y: 4, w: 70, h: 18, c: "rgba(106,43,217,.32)" },
  { x: 92, y: 10, w: 60, h: 16, c: "rgba(31,111,255,.26)" },
  { x: 70, y: 24, w: 70, h: 16, c: "rgba(158,39,22,.3)" },
  { x: 10, y: 38, w: 60, h: 18, c: "rgba(31,111,255,.24)" },
  { x: 85, y: 52, w: 70, h: 18, c: "rgba(106,43,217,.3)" },
  { x: 20, y: 66, w: 70, h: 16, c: "rgba(158,39,22,.26)" },
  { x: 90, y: 80, w: 60, h: 16, c: "rgba(31,111,255,.24)" },
  { x: 30, y: 95, w: 80, h: 14, c: "rgba(106,43,217,.3)" },
];

// Kirby krackle placements, as % of the page. Hero/countdown keep the original two
// streams; from the gallery down the art repeats mirrored and rotated.
const STREAM = "/assets/krackle-stream.png";
const KRACKLE: { parallax: string; style: CSSProperties }[] = [
  // The art runs from a thin tail (left) to a blue fork (right). Right-side streams keep it as
  // drawn, left-side ones are mirrored, so the fork is always past the page edge and only the
  // tail reaches in. Every other stream is flipped vertically so they don't all lean one way.
  { parallax: "0.08", style: { top: "11%", right: "-24%", width: "80%", rotate: "-4deg" } },
  { parallax: "0.06", style: { top: "23%", left: "-23%", width: "78%", rotate: "6deg", scale: "-1 1" } },
  { parallax: "0.07", style: { top: "35%", right: "-23%", width: "76%", rotate: "8deg", scale: "1 -1" } },
  { parallax: "0.05", style: { top: "47%", left: "-24%", width: "80%", rotate: "-6deg", scale: "-1 -1" } },
  { parallax: "0.06", style: { top: "59%", right: "-22%", width: "74%", rotate: "-8deg" } },
  { parallax: "0.07", style: { top: "71%", left: "-23%", width: "76%", rotate: "4deg", scale: "-1 1" } },
  // Smaller offshoots on the opposite side, filling the gaps between the big streams.
  { parallax: "0.04", style: { top: "17%", left: "-14%", width: "44%", rotate: "12deg", scale: "-1 -1" } },
  { parallax: "0.04", style: { top: "29%", right: "-13%", width: "42%", rotate: "-14deg" } },
  { parallax: "0.04", style: { top: "41%", left: "-14%", width: "44%", rotate: "-10deg", scale: "-1 1" } },
  { parallax: "0.04", style: { top: "53%", right: "-14%", width: "44%", rotate: "10deg", scale: "1 -1" } },
  { parallax: "0.04", style: { top: "65%", left: "-13%", width: "42%", rotate: "14deg", scale: "-1 -1" } },
  { parallax: "0.04", style: { top: "77%", right: "-14%", width: "44%", rotate: "-12deg" } },
];
// Page end on routes without an Apply section.
const KRACKLE_END: typeof KRACKLE = [
  { parallax: "0.06", style: { top: "83%", right: "-25%", width: "82%", rotate: "6deg", scale: "1 -1" } },
  { parallax: "0.04", style: { top: "90%", left: "-14%", width: "46%", rotate: "8deg", scale: "-1 1" } },
];
/**
- Apply section: one stream in from each side, pinned to the section instead of the page so
- the pair stays balanced at any page height. The stream runs at 75% of the art's height
- (25% when flipped); `at` is where that line sits, in px below the section's nexus.
 */
const APPLY_NEXUS = "09";
const ART_RATIO = 1300 / 1600;
function applyKrackle(w: number, y: number): CSSProperties[] {
  const top = (at: number, width: number, line: number) => Math.round(y + at - w * width * ART_RATIO * line);
  return [
    { top: top(270, 0.8, 0.25), right: "-25%", width: "80%", rotate: "6deg", scale: "1 -1" },
    { top: top(430, 0.8, 0.75), left: "-25%", width: "80%", rotate: "6deg", scale: "-1 1" },
  ];
}

// Halftone: one page-wide grid of fine print dots (same scale as the panels), tinted by soft
// pools of colour. A single grid means pools can overlap without the dots clashing.
const DOT_COLORS = ["rgba(72,130,255,.62)", "rgba(226,92,66,.55)", "rgba(150,100,255,.65)"];
const HALFTONE = (() => {
  const r = mulberry32(SEED ^ 0x51ed);
  const rows = 14;
  const pools: string[] = [];
  for (let i = 0; i < rows; i++) {
    const y = ((i + 0.5) * 100) / rows;
    const left = i % 2 === 0;
    // One pool off a page edge, one in the open void on the other side.
    const spots = [
      { x: left ? r() * 10 : 90 + r() * 10, y: y - 2 + r() * 2 },
      { x: left ? 52 + r() * 26 : 22 + r() * 26, y: y + 1 + r() * 2 },
    ];
    spots.forEach((s, j) => {
      const c = DOT_COLORS[(i + j) % 3];
      const rx = Math.round(380 + r() * 240);
      const ry = Math.round(300 + r() * 180);
      pools.push(`radial-gradient(${rx}px ${ry}px at ${s.x.toFixed(1)}% ${s.y.toFixed(1)}%, ${c}, transparent)`);
    });
  }
  return pools.join(", ");
})();

// ── Measured SVG layers ────────────────────────────────────────────────
function buildCosmos(w: number, h: number) {
  const r = mulberry32(SEED);
  const area = w * h;
  // Faint dust only: the backdrop is the void between universes, not outer space.
  const stars = Array.from({ length: Math.min(500, Math.round(area / 36000)) }, () => ({
    x: r() * w,
    y: r() * h,
    s: 0.5 + r() * 0.8,
    o: 0.18 + r() * 0.4,
    c: r() < 0.3 ? "#c4b0ff" : "#fff",
  }));
  const nebulas = Array.from({ length: Math.max(4, Math.round(h / 1300)) }, (_, i) => ({
    x: r() * w,
    y: ((i + r()) * h) / Math.max(4, Math.round(h / 1300)),
    rx: 260 + r() * 360,
    ry: 140 + r() * 220,
    rot: r() * 180,
    g: ["neb-p", "neb-r", "neb-b"][i % 3],
  }));
  return { stars, nebulas };
}

function buildThread(w: number, h: number, nexus: Nexus[], clear: [number, number][]) {
  const r = mulberry32(SEED ^ 0xbeef);
  const step = 18;
  let red = "";
  let blue = "";
  for (let y = 0; y <= h; y += step) {
    const x = threadX(y, w);
    const wob = 9 + 3 * Math.sin(y / 95);
    red += `${y ? "L" : "M"}${(x + wob).toFixed(1)} ${y}`;
    blue += `${y ? "L" : "M"}${(x - wob).toFixed(1)} ${y}`;
  }

  // Extra time streams: some braid around the main thread, some wander the page.
  const STREAMS = [
    { c: "#844cff", wd: 2.5, o: 0.75, follow: 26, f: 210, p: 0.4 },
    { c: "#f5cf1f", wd: 1.6, o: 0.6, follow: -38, f: 260, p: 2.1 },
    { c: "#6fa8ff", wd: 1.4, o: 0.6, follow: 54, f: 340, p: 1.2 },
    { c: "#ff6b72", wd: 1.4, o: 0.55, follow: -64, f: 180, p: 3.3 },
    { c: "#c4b0ff", wd: 1.2, o: 0.45, base: 0.06, a1: 0.05, f1: 900, a2: 0.02, f2: 260, p: 0.2 },
    { c: "#f5cf1f", wd: 1.4, o: 0.5, base: 0.93, a1: 0.05, f1: 1000, a2: 0.02, f2: 300, p: 1.7 },
    { c: "#844cff", wd: 2, o: 0.55, base: 0.85, a1: 0.1, f1: 1400, a2: 0.03, f2: 420, p: 4.1 },
    { c: "#e25c42", wd: 1.6, o: 0.5, base: 0.16, a1: 0.1, f1: 1250, a2: 0.03, f2: 380, p: 2.6 },
    { c: "#1f6fff", wd: 2.2, o: 0.55, base: 0.03, a1: 0.04, f1: 700, a2: 0.015, f2: 200, p: 5.2 },
    { c: "#9cc4ff", wd: 1.2, o: 0.4, base: 0.97, a1: 0.03, f1: 800, a2: 0.01, f2: 240, p: 0.9 },
    // Faint far-off timelines, crossing the open middle of the page.
    { c: "#6fa8ff", wd: 1.6, o: 0.26, base: 0.3, a1: 0.16, f1: 1500, a2: 0.03, f2: 430, p: 0.7 },
    { c: "#ff6b72", wd: 1.4, o: 0.24, base: 0.66, a1: 0.18, f1: 1650, a2: 0.03, f2: 390, p: 3.6 },
    { c: "#c4b0ff", wd: 1.4, o: 0.26, base: 0.48, a1: 0.22, f1: 1900, a2: 0.025, f2: 350, p: 5.0 },
    { c: "#f5cf1f", wd: 1.2, o: 0.22, base: 0.4, a1: 0.26, f1: 2200, a2: 0.02, f2: 470, p: 2.2 },
    { c: "#844cff", wd: 2, o: 0.3, base: 0.22, a1: 0.12, f1: 1100, a2: 0.03, f2: 310, p: 4.5 },
    { c: "#1f6fff", wd: 1.8, o: 0.3, base: 0.76, a1: 0.13, f1: 1300, a2: 0.03, f2: 360, p: 1.4 },
  ];
  const streams = STREAMS.map((s) => {
    let d = "";
    for (let y = -40; y <= h + 40; y += 24) {
      const x =
        "follow" in s && s.follow !== undefined
          ? threadX(y, w) + s.follow * (0.6 + 0.4 * Math.sin(y / s.f + s.p))
          : w * (s.base! + s.a1! * Math.sin(y / s.f1! + s.p) + s.a2! * Math.sin(y / s.f2! + s.p * 2));
      d += `${y === -40 ? "M" : "L"}${x.toFixed(1)} ${y}`;
    }
    return { d, c: s.c, wd: s.wd, o: s.o };
  });

  let core = "";
  for (let y = 0; y <= h; y += step) core += `${y ? "L" : "M"}${threadX(y, w).toFixed(1)} ${y}`;

  const variants: { d: string; end: { x: number; y: number }; label: string; side: number }[] = [];
  for (let y = 520; y < h - 300; y += 760 + r() * 520) {
    if (nexus.some((nx) => Math.abs(nx.y - y) < 260)) continue;
    if (clear.some(([a, b]) => y > a - 160 && y < b + 40)) continue;
    const x0 = threadX(y, w);
    const side = x0 < w / 2 ? 1 : -1;
    const len = 90 + r() * 110;
    const x1 = x0 + side * len;
    const y1 = y + 40 + r() * 60;
    variants.push({
      d: `M${x0.toFixed(1)} ${y.toFixed(1)}Q${(x0 + side * len * 0.2).toFixed(1)} ${(y1 + 10).toFixed(1)} ${x1.toFixed(1)} ${y1.toFixed(1)}`,
      end: { x: x1, y: y1 },
      label: `VARIANT 0x${Math.floor(r() * 0xffff)
        .toString(16)
        .toUpperCase()
        .padStart(4, "0")}`,
      side,
    });
  }
  return { red, blue, core, streams, variants };
}

function measure(site: HTMLElement): Size {
  const top = site.getBoundingClientRect().top;
  const clear: [number, number][] = [];
  const nexus = Array.from(site.querySelectorAll<HTMLElement>("[data-nexus]")).map((el) => {
    const r = el.getBoundingClientRect();
    if (!el.querySelector("[data-panel]")) clear.push([r.top - top, r.bottom - top]);
    // Branch lands in the gutter just above each section's panel.
    const pad = parseFloat(getComputedStyle(el).paddingTop) || 100;
    return { n: el.dataset.nexus ?? "", y: Math.round(r.top - top + pad * 0.55) };
  });
  // offsetHeight: the backdrop is absolutely positioned, so it never feeds back into this.
  return { w: site.clientWidth, h: site.offsetHeight, nexus, clear };
}

export function Backdrop() {
  const root = useRef<HTMLDivElement>(null);
  const orb = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<Size | null>(null);

  // Measure the page; re-measure on resize (debounced to a frame).
  useEffect(() => {
    const site = root.current?.parentElement;
    if (!site) return;
    let raf = 0;
    const update = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const next = measure(site);
        setSize((prev) =>
          prev &&
          prev.w === next.w &&
          prev.h === next.h &&
          prev.nexus.every((p, i) => p.y === next.nexus[i]?.y)
            ? prev
            : next,
        );
      });
    };
    const ro = new ResizeObserver(update);
    ro.observe(site);
    update();
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const cosmos = useMemo(() => (size ? buildCosmos(size.w, size.h) : null), [size]);
  const thread = useMemo(() => (size ? buildThread(size.w, size.h, size.nexus, size.clear) : null), [size]);

  const applyY = size?.nexus.find((n) => n.n === APPLY_NEXUS)?.y;
  const streams = applyY === undefined ? [...KRACKLE, ...KRACKLE_END] : KRACKLE;

  // Orb rides the thread at the middle of the viewport.
  useEffect(() => {
    if (!size || !orb.current) return;
    const el = orb.current;
    const site = root.current?.parentElement;
    let raf = 0;
    const place = () => {
      raf = 0;
      const top = site ? site.getBoundingClientRect().top + window.scrollY : 0;
      const y = Math.min(size.h - 20, Math.max(20, window.scrollY - top + window.innerHeight * 0.5));
      el.style.transform = `translate3d(${threadX(y, size.w).toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(place);
    };
    place();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [size]);

  return (
    <div ref={root} className="backdrop" aria-hidden>
      {/* 1 · base washes */}
      {WASHES.map((w, i) => (
        <div
          key={i}
          className="bd-wash"
          style={{
            left: `${w.x - w.w / 2}%`,
            top: `${w.y - w.h / 2}%`,
            width: `${w.w}%`,
            height: `${w.h}%`,
            background: `radial-gradient(ellipse closest-side, ${w.c}, transparent)`,
          }}
        />
      ))}

      {/* 2 · void: halftone, colour washes, faint dust */}
      <div className="bd-halftone" style={{ backgroundImage: HALFTONE }} />
      {size && cosmos && (
        <svg className="bd-svg" width={size.w} height={size.h} viewBox={`0 0 ${size.w} ${size.h}`}>
          <defs>
            <radialGradient id="neb-p">
              <stop offset="0" stopColor="#844cff" stopOpacity=".34" />
              <stop offset="1" stopColor="#844cff" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="neb-r">
              <stop offset="0" stopColor="#e25c42" stopOpacity=".26" />
              <stop offset="1" stopColor="#e25c42" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="neb-b">
              <stop offset="0" stopColor="#1f6fff" stopOpacity=".3" />
              <stop offset="1" stopColor="#1f6fff" stopOpacity="0" />
            </radialGradient>
          </defs>
          {cosmos.nebulas.map((n, i) => (
            <ellipse
              key={i}
              cx={n.x}
              cy={n.y}
              rx={n.rx}
              ry={n.ry}
              fill={`url(#${n.g})`}
              transform={`rotate(${n.rot.toFixed(1)} ${n.x.toFixed(1)} ${n.y.toFixed(1)})`}
            />
          ))}
          {cosmos.stars.map((s, i) => (
            <circle key={i} cx={s.x.toFixed(1)} cy={s.y.toFixed(1)} r={s.s.toFixed(2)} fill={s.c} opacity={s.o.toFixed(2)} />
          ))}
        </svg>
      )}

      {/* 3 · Kirby krackle: energy streams (the design's own art) */}
      {streams.map((k, i) => (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          key={i}
          src={STREAM}
          alt=""
          className="bd-krackle"
          style={k.style}
          data-parallax={k.parallax}
          suppressHydrationWarning
        />
      ))}
      {size &&
        applyY !== undefined &&
        applyKrackle(size.w, applyY).map((style, i) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img key={`apply-${i}`} src={STREAM} alt="" className="bd-krackle" style={style} />
        ))}

      {/* 4 · grain */}
      <div className="bd-grain" />

      {/* 6 · multiverse thread */}
      {size && cosmos && thread && (
        <svg className="bd-svg bd-thread" width={size.w} height={size.h} viewBox={`0 0 ${size.w} ${size.h}`}>
          {thread.streams.map((s, i) => (
            <g key={i} opacity={s.o}>
              <path d={s.d} fill="none" stroke={s.c} strokeWidth={s.wd * 5} opacity=".18" />
              <path d={s.d} fill="none" stroke={s.c} strokeWidth={s.wd} />
            </g>
          ))}
          {/* Main thread: glowing blue ribbon, dark core, white dashes, red + blue edges. */}
          <path d={thread.core} className="th-ribbon" />
          <path d={thread.core} className="th-core" />
          <path d={thread.core} className="th-dash" />
          <path d={thread.red} className="th-strand th-red" />
          <path d={thread.blue} className="th-strand th-blue" />
          {thread.variants.map((v, i) => (
            <g key={i} className="th-variant">
              <path d={v.d} />
              <g transform={`translate(${v.end.x.toFixed(1)} ${v.end.y.toFixed(1)})`}>
                <path d="M-7 -7L7 7M7 -7L-7 7" className="th-x" />
              </g>
              <text
                x={v.end.x + v.side * 14}
                y={v.end.y - 10}
                textAnchor={v.side > 0 ? "start" : "end"}
                className="th-label"
              >
                {v.label}
              </text>
              <text
                x={v.end.x + v.side * 14}
                y={v.end.y + 6}
                textAnchor={v.side > 0 ? "start" : "end"}
                className="th-label th-pruned"
              >
                PRUNED
              </text>
            </g>
          ))}
        </svg>
      )}
      {size && <div ref={orb} className="bd-orb" />}
    </div>
  );
}