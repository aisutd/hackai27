import type { CSSProperties } from "react";
import { LINKS, RELEASED, TRACKS, type TrackKind } from "@/data/site";
import { FINAL } from "@/lib/deadlines";
import { ApplyLink } from "./PortalJump";
import { RansomHeading } from "./RansomHeading";

export const KIND_CHIP: Record<TrackKind, string> = {
  open: "◎ OPEN TO ALL",
  adv: "⚠ ADVANCED",
  stack: "∞ STACKABLE",
};

// One card design for every track; only the cover colour changes, in a fixed rotation.
const BODY = ["var(--rift)", "var(--pow)", "var(--verse)", "var(--purple-deep)"];

export function Tracks() {
  return (
    <section id="tracks" className="sec" data-nexus="04" aria-labelledby="tracks-h">
      <div className="sec-head">
        <p className="caption caption--verse">Suddenly… the timelines open!</p>
        <RansomHeading id="tracks-h" lead="pick your" text="UNIVERSE" />
        {RELEASED.tracks && (
          <ul className="legend">
            <li>
              <span className="kchip kchip--open pixel">{KIND_CHIP.open}</span> Beginner-friendly.
            </li>
            <li>
              <span className="kchip kchip--adv pixel">{KIND_CHIP.adv}</span> Bring some experience.
            </li>
            <li>
              <span className="kchip kchip--stack pixel">{KIND_CHIP.stack}</span> Enter on top of another track.
            </li>
          </ul>
        )}
      </div>

      <div className="tbox panel" data-panel>
        {RELEASED.tracks ? (
          <ul className="tcards">
            {TRACKS.map((t, i) => (
              <li key={t.serial} className="tcard" style={{ "--body": BODY[i % BODY.length] } as CSSProperties} data-glitch>
                <div className="tcard-mast">
                  <span className="pixel">TRACK #{t.n}</span>
                  <h3 className="tcard-name display">{t.name}</h3>
                </div>
                <div className="tcard-body">
                  <p className="tcard-desc">{t.desc}</p>
                  <span className={`kchip kchip--${t.kind} pixel`}>{KIND_CHIP[t.kind]}</span>
                </div>
                <div className="tcard-prize">
                  <span className="pixel">PRIZE</span>
                  <b className="display">{t.prize}</b>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="soon">
            <div className="soon-art" aria-hidden>
              <span className="soon-card soon-card--a">?</span>
              <span className="soon-card soon-card--b">?</span>
              <span className="soon-card soon-card--c">?</span>
            </div>
            <div className="soon-copy">
              <span className="soon-stamp pixel">CLASSIFIED</span>
              <h3 className="soon-h display">TRACKS DROP SOON</h3>
              <p className="soon-p">
                The timelines are still being mapped. Tracks and prizes will be announced before the weekend, so apply
                now and you&apos;ll be the first to know.
              </p>
              <ApplyLink href={LINKS.apply} className="btn btn--primary">
                APPLY NOW →
              </ApplyLink>
              <p className="soon-due pixel">APPLICATIONS CLOSE {FINAL.long}</p>
            </div>
          </div>
        )}
      </div>

      {RELEASED.tracks && (
        <aside className="narrator">
          <span className="narrator-tag pixel">NARRATOR</span>
          <p className="narrator-text">Pick your world when you apply. You can stack a ∞ track on top.*</p>
          <p className="narrator-foot">*Stacking rules on the apply page, True Believer! — Ed.</p>
        </aside>
      )}
    </section>
  );
}
