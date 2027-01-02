"use client";

import Image from "next/image";
import { EVENT, KICKOFF, LINKS } from "@/data/site";
import { FINAL, PRIORITY, leftLabel } from "@/lib/deadlines";
import { useNowSeconds } from "@/lib/useNow";
import { ApplyLink } from "./PortalJump";

const TARGET = Math.floor(Date.parse(KICKOFF) / 1000);
const TICKER = `OPEN THE PORTAL // APPLY BY ${FINAL.long}`;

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

export function Countdown() {
  const now = useNowSeconds();
  const t = split(now);
  const cells = [
    { label: "DAYS", v: t?.d, tone: "red" },
    { label: "HOURS", v: t?.h, tone: "yellow" },
    { label: "MINUTES", v: t?.m, tone: "purple" },
    { label: "SECONDS", v: t?.s, tone: "blue" },
  ] as const;
  const deadlines = [
    { key: "priority", tag: "PRIORITY DEADLINE", date: PRIORITY, note: "Apply early for priority review", closed: "PASSED" },
    { key: "final", tag: "APPLICATIONS CLOSE", date: FINAL, note: "Last call for heroes", closed: "CLOSED" },
  ] as const;

  return (
    <section id="countdown" className="countdown" aria-labelledby="cd-heading" data-nexus="02">
      <div className="hazard" aria-hidden>
        <div className="hazard-track display">
          {Array.from({ length: 16 }, (_, i) => (
            <span key={i}>{TICKER}</span>
          ))}
        </div>
      </div>

      <div className="cd-panel panel" data-panel>
        <div className="cd-title cpanel">
          {/* <Image src="/assets/krackle-red-v2.png" alt="" width={640} height={400} className="cd-krackle" /> */}
          <h2 id="cd-heading" className="cd-heading">
            <span className="cd-h1 display outlined">WORLDS</span>
            <span className="cd-h2 display outlined">COLLIDE IN…</span>
          </h2>
        </div>

        <div className="cd-kick cpanel">
          <span className="ctag ctag--purple pixel">CHECK-IN</span>
          <p className="cd-kick-date display">Saturday, Feb 27, 2027</p>
          <p className="cd-kick-meta pixel">DOORS 09:00 · {EVENT.where}</p>
        </div>

        <div className="cd-cells" role="timer" aria-live="off" aria-label="Time until check-in">
          {cells.map((c) => (
            <div key={c.label} className={`cd-cell cpanel cd-cell--${c.tone}`}>
              <span className="cd-cell-num display">{c.v ?? "--"}</span>
              <span className="cd-cell-label display">{c.label}</span>
            </div>
          ))}
        </div>

        <div className="cd-due cpanel">
          <div className="cd-due-head">
            <h3 className="display">APPLICATION DEADLINES</h3>
          </div>
          <ul className="cd-due-list">
            {deadlines.map((d) => (
              <li key={d.key} className={`cd-due-item cd-due-item--${d.key}`}>
                <span className="cd-due-tag pixel">{d.tag}</span>
                <b className="cd-due-date display">{d.date.long}</b>
                <span className="cd-due-note">{d.note}</span>
                <span className="cd-due-left pixel">{leftLabel(d.date.iso, now, d.closed)}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="cd-narr cpanel">
          <p className="oval">
            A signal is leaking out of Earth-2027. When the clock hits zero, every universe opens at once!
          </p>
        </div>

        <div className="cd-ctas cpanel">
          <ApplyLink href={LINKS.apply} className="btn btn--primary btn--lg">
            APPLY NOW →
          </ApplyLink>
          <p className="cd-ctas-due pixel">CLOSES {FINAL.long}</p>
          <a href={LINKS.calendar} className="btn" target="_blank" rel="noopener noreferrer">
            ADD TO CALENDAR
          </a>
        </div>
      </div>
    </section>
  );
}
