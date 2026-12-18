import { GALLERY, STATS } from "@/data/site";
import { RansomHeading } from "./RansomHeading";

/** "Previously on…": one comic page of past-event photo panels. */
export function Gallery() {
  return (
    <section id="gallery" className="sec" data-nexus="03" aria-labelledby="gallery-h">
      <div className="sec-head">
        <p className="caption caption--purple">Earlier, in another timeline…</p>
        <RansomHeading id="gallery-h" text="PREVIOUSLY ON…" />
      </div>

      <ul className="stats" aria-label="HackAI last year, by the numbers">
        {STATS.map((s) => (
          <li key={s.label} className="stat">
            <b className="stat-v display">{s.value}</b>
            <span className="stat-l pixel">{s.label}</span>
          </li>
        ))}
      </ul>

      <div className="gpage panel" data-panel>
        <div className="gpage-bar pixel" aria-hidden>
          <span>HACKAI COMICS · ISSUE #02</span>
          <span>PG. 03</span>
        </div>
        <ul className="gpage-grid">
          {GALLERY.map((g, i) => (
            <li key={g.tag + g.note} className={`gcell g-${i}`} data-glitch>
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
