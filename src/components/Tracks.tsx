import type { CSSProperties } from "react";
import { TRACKS, type TrackKind } from "@/data/site";
import { RansomHeading } from "./RansomHeading";

export const KIND_CHIP: Record<TrackKind, string> = {
  open: "◎ OPEN TO ALL",
  adv: "⚠ ADVANCED",
  stack: "∞ STACKABLE",
};

const C = {
  pow: "#f5cf1f",
  verse: "#9e2716",
  rift: "#1f6fff",
  purple: "#844cff",
  ink: "#0b0812",
  white: "#fff",
};

// Comic-cover palette per card: body colour, masthead bg/fg, masthead font.
const COVERS: { body: string; mast: string; fg: string; font: string; stroke?: boolean }[] = [
  { body: C.rift, mast: C.pow, fg: C.verse, font: "var(--ff-display)", stroke: true },
  { body: C.pow, mast: C.verse, fg: C.pow, font: "var(--ff-anton)" },
  { body: C.verse, mast: C.white, fg: C.rift, font: "var(--ff-archivo)", stroke: true },
  { body: C.purple, mast: C.rift, fg: C.white, font: "var(--ff-display)" },
  { body: C.verse, mast: C.ink, fg: C.pow, font: "var(--ff-serif)" },
  { body: C.pow, mast: C.purple, fg: C.white, font: "var(--ff-anton)" },
  { body: C.rift, mast: C.white, fg: C.verse, font: "var(--ff-archivo)", stroke: true },
  { body: C.rift, mast: C.pow, fg: C.verse, font: "var(--ff-anton)" },
  { body: C.pow, mast: C.verse, fg: C.pow, font: "var(--ff-anton)" },
];
const TILT = [-1.2, 0.8, -0.4, 1, -0.8, 0.5, -1, 0.6, -0.3];

export function Tracks() {
  return (
    <section id="tracks" className="sec" data-nexus="04" aria-labelledby="tracks-h">
      <div className="sec-head">
        <p className="caption caption--verse">Suddenly… the portals open!</p>
        <span className="flag flag--paper pixel">
          <i className="flag-dot" /> INCOMING · NEW WAYS IN
        </span>
        <RansomHeading id="tracks-h" lead="pick your" text="UNIVERSE" />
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
      </div>

      <div className="tbox panel" data-panel>
        <ul className="tcards">
          {TRACKS.map((t, i) => {
            const c = COVERS[i % COVERS.length];
            const style = {
              rotate: `${TILT[i % TILT.length]}deg`,
              "--body": c.body,
              "--mast": c.mast,
              "--mast-fg": c.fg,
              "--mast-font": c.font,
              "--desc": c.body === C.pow ? "#fff" : C.pow,
            } as CSSProperties;
            return (
              <li key={t.serial} className="tcard" style={style} data-glitch>
                <div className="tcard-head">
                  <div className="tcard-issue">
                    <span className="pixel">FREE</span>
                    <b className="display">{t.n}</b>
                    <span className="pixel">FEB</span>
                  </div>
                  <div className="tcard-mast">
                    <span className="pixel">
                      #{i + 1} · LIMITED SERIES
                    </span>
                    <h3 className={`tcard-name ${c.stroke ? "tcard-name--stroke" : ""}`}>{t.name}</h3>
                  </div>
                </div>
                <div className="tcard-body">
                  <p className="tcard-desc">{t.desc}</p>
                  <div className="tcard-foot">
                    <span className={`kchip kchip--${t.kind} pixel`}>{KIND_CHIP[t.kind]}</span>
                    <span className="tcard-code pixel">
                      <i className="barcode" aria-hidden />
                      {t.serial}
                    </span>
                  </div>
                </div>
                <div className="tcard-prize">
                  <span className="pixel">PRIZE</span>
                  <b className="display">{t.prize}</b>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <aside className="narrator">
        <span className="narrator-tag pixel">EARTH-96283 · NARRATOR</span>
        <p className="narrator-text">Pick your world when you apply. You can stack a ∞ track on top.*</p>
        <p className="narrator-foot">*Stacking rules on the apply page, True Believer! — Ed.</p>
      </aside>
    </section>
  );
}
