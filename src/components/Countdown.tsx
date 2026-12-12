"use client";

import Image from "next/image";
import { APPLICANTS, KICKOFF, LINKS } from "@/data/site";
import { useNowSeconds } from "@/lib/useNow";
import { ApplyLink } from "./PortalJump";

const TARGET = Math.floor(Date.parse(KICKOFF) / 1000);
const TICKER = "OPEN THE PORTAL // ENTER AT YOUR OWN RISK";
const SEGMENTS = 46;

function split(now: number | null) {
  if (now === null) return null;
  const left = Math.max(0, TARGET - now);
  const pad = (n: number) => String(n).padStart(2, "0");
  return {
    d: pad(Math.floor(left / 86400)),
    h: pad(Math.floor((left % 86400) / 3600)),
    m: pad(Math.floor((left % 3600) / 60)),
    s: pad(left % 60),
  };
}

/** Meter colour: red → yellow → blue across the bar. */
function segColor(t: number) {
  const stops = [
    [158, 39, 22],
    [226, 120, 30],
    [245, 207, 31],
    [140, 170, 150],
    [31, 111, 255],
  ];
  const x = t * (stops.length - 1);
  const i = Math.min(stops.length - 2, Math.floor(x));
  const f = x - i;
  const c = stops[i].map((v, k) => Math.round(v + (stops[i + 1][k] - v) * f));
  return `rgb(${c.join(",")})`;
}

export function Countdown() {
  const t = split(useNowSeconds());
  const cells = [
    { label: "DAYS", v: t?.d, tone: "red", tag: "◎ E-1919" },
    { label: "HOURS", v: t?.h, tone: "yellow", tag: "◎ E-2027" },
    { label: "MINUTES", v: t?.m, tone: "purple", tag: "◎ E-1919" },
    { label: "SECONDS", v: t?.s, tone: "blue", tag: "• LIVE" },
  ] as const;
  const filled = Math.round((APPLICANTS.count / APPLICANTS.capacity) * SEGMENTS);
  const left = Math.max(0, APPLICANTS.capacity - APPLICANTS.count);

  return (
    <section id="countdown" className="countdown" aria-labelledby="cd-heading" data-nexus="02">
      <div className="hazard" aria-hidden>
        <div className="hazard-track display">
          {Array.from({ length: 16 }, (_, i) => (
            <span key={i}>{TICKER}</span>
          ))}
        </div>
      </div>

      <div className="cd-panel panel halftone" data-panel>
        <div className="cd-title cpanel speed">
          <span className="ctag ctag--pow">MEANWHILE, ON EARTH-1919…</span>
          <Image src="/assets/krackle-red-v2.png" alt="" width={640} height={400} className="cd-krackle" />
          <h2 id="cd-heading" className="cd-heading" data-ink>
            <span className="cd-h1 display outlined">THE PORTAL</span>
            <span className="cd-h2 display outlined">OPENS IN…</span>
          </h2>
        </div>

        <div className="cd-kick cpanel halftone">
          <span className="ctag ctag--purple pixel">KICKOFF</span>
          <p className="cd-kick-date display">FEB 20, 2027</p>
          <p className="cd-kick-meta pixel">DOORS 09:00 · ECSW · UT DALLAS</p>
          <span className="cd-admit pixel">ADMIT ONE HERO</span>
        </div>

        <div className="cd-cells" role="timer" aria-live="off" aria-label="Time until kickoff">
          {cells.map((c) => (
            <div key={c.label} className={`cd-cell cpanel halftone cd-cell--${c.tone}`}>
              <span className="cd-cell-tag pixel">{c.tag}</span>
              {c.tone === "blue" && <span className="cd-tick display">TICK!</span>}
              <span className="cd-cell-num display">{c.v ?? "--"}</span>
              <span className="cd-cell-label display">{c.label}</span>
            </div>
          ))}
        </div>

        <div className="cd-meter cpanel halftone">
          <div className="cd-meter-head">
            <span className="pixel">BREACH METER</span>
            <span className="display">HEROES ENLISTED</span>
          </div>
          <div className="cd-meter-body">
            <div
              className="cd-meter-bar"
              role="meter"
              aria-label="Heroes enlisted"
              aria-valuemin={0}
              aria-valuemax={APPLICANTS.capacity}
              aria-valuenow={APPLICANTS.count}
            >
              {Array.from({ length: SEGMENTS }, (_, i) => (
                <span key={i} style={i < filled ? { background: segColor(i / (SEGMENTS - 1)) } : undefined} />
              ))}
            </div>
            <div className="cd-meter-scale pixel" aria-hidden>
              <span>STABLE</span>
              <span>UNSTABLE</span>
              <span>CRITICAL</span>
            </div>
          </div>
          <div className="cd-meter-count">
            <span className="display">
              <b>{APPLICANTS.count}</b> / {APPLICANTS.capacity}
            </span>
            <span className="pixel">{left} SLOTS LEFT</span>
          </div>
        </div>

        <div className="cd-narr cpanel halftone">
          <span className="ctag ctag--pow">NARRATOR</span>
          <p className="oval">
            A signal is leaking out of Earth-2027. When the clock hits zero, every universe opens at once!
          </p>
        </div>

        <div className="cd-ctas cpanel halftone">
          <a href={LINKS.calendar} className="btn" target="_blank" rel="noopener noreferrer">
            ADD TO CALENDAR
          </a>
          <ApplyLink href={LINKS.apply} className="btn btn--verse">
            APPLY BEFORE ZERO →
          </ApplyLink>
        </div>
      </div>
    </section>
  );
}
