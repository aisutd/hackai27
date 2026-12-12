import { GALLERY } from "@/data/site";
import { RansomHeading } from "./RansomHeading";

/** "Previously on…": one comic page of past-event photo panels. */
export function Gallery() {
  return (
    <section id="gallery" className="sec" data-nexus="03" aria-labelledby="gallery-h">
      <div className="sec-head">
        <p className="caption caption--purple">Earlier, in another timeline…</p>
        <span className="flag flag--pow pixel">EARTH-199999 · LAST TIME</span>
        <div className="sec-head-row">
          <RansomHeading id="gallery-h" text="PREVIOUSLY ON…" />
          <span className="sec-issue pixel">ISSUE #02</span>
        </div>
      </div>

      <div className="gpage panel halftone" data-panel>
        <div className="gpage-bar pixel" aria-hidden>
          <span>HACKAI COMICS · ISSUE #02</span>
          <span>PG. 03</span>
        </div>
        <ul className="gpage-grid">
          {GALLERY.map((g, i) => (
            <li key={g.tag + g.note} className={`gcell g-${i}`} data-glitch>
              <span className="gcell-tag pixel">{g.tag}</span>
              {/* Past-event photo: not supplied yet. */}
              <div className="gcell-photo" aria-hidden>
                <span className="gcell-icon" />
                <span>Past event photo</span>
              </div>
              <p className="gcell-note hand">{g.note}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
