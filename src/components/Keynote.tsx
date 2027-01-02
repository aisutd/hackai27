import Image from "next/image";
import { KEYNOTE, RELEASED } from "@/data/site";
import { RansomHeading } from "./RansomHeading";

/** Keynote speaker. Shows a mystery-guest card until RELEASED.keynote. */
export function Keynote() {
  const live = RELEASED.keynote;
  return (
    <section id="keynote" className="sec" data-nexus="06" aria-labelledby="keynote-h">
      <div className="sec-head">
        <p className="caption caption--purple">A hero has emerged from on top of the universe…</p>
        <RansomHeading id="keynote-h" lead="the" text="KEYNOTE" />
      </div>

      <div className="tbox keynote panel" data-panel>
        <div className="keynote-photo" aria-hidden={!live || !KEYNOTE.photo}>
          {live && KEYNOTE.photo ? (
            <Image src={KEYNOTE.photo} alt={KEYNOTE.name} fill sizes="(max-width: 760px) 70vw, 320px" />
          ) : (
            <span className="keynote-q display">?</span>
          )}
          <span className="keynote-tag pixel">{live ? "KEYNOTE SPEAKER" : "IDENTITY CLASSIFIED"}</span>
        </div>
        <div className="soon-copy">
          <span className="soon-stamp pixel">{live ? "NOW APPEARING" : "REVEAL INCOMING"}</span>
          <h3 className="soon-h display">{live ? KEYNOTE.name : "A SPECIAL GUEST IS ON THE WAY"}</h3>
          {live ? (
            <>
              {KEYNOTE.role && <p className="keynote-role pixel">{KEYNOTE.role}</p>}
              {KEYNOTE.talk && <p className="soon-p">{KEYNOTE.talk}</p>}
            </>
          ) : (
            <p className="soon-p">
              Our keynote speaker will open the weekend. We&apos;ll unmask them here soon, so keep an eye on this
              page.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
