import Image from "next/image";
import { EVENT, LINKS, RELEASED, SPONSORS } from "@/data/site";
import { Art, type ArtName } from "./Art";
import { RansomHeading } from "./RansomHeading";

// One empty logo tile per portal; the portal opens over the tile's top edge.
const TILE_PORTALS: ArtName[] = ["Portal4", "Portal2", "BigPortal", "Portal5"];

/**
 * Sponsor logos sit on plain white tiles with no dots, tints or tilt, so each
 * logo shows exactly as its brand guide intends.
 */
export function Sponsors() {
  return (
    <section id="sponsors" className="sec" data-nexus="05" aria-labelledby="sponsors-h">
      <div className="sec-head">
        <p className="caption caption--pow">Elsewhere, at the press room…</p>
        <div className="sec-head-row">
          <RansomHeading id="sponsors-h" text="SPONSORS" />
          <a href={LINKS.packet} className="hand-link hand" target="_blank" rel="noopener noreferrer">
            sponsor packet ↗
          </a>
        </div>
      </div>

      <div className="paper panel" data-panel>
        <div className="paper-top pixel" aria-hidden>
          <span>VOL. {EVENT.year}</span>
          <span>THE BACK PAGE</span>
          <span>HACKAI COMICS</span>
        </div>

        {RELEASED.sponsors ? (
          <ul className="logos">
            {SPONSORS.map((s) => {
              const tile = s.logo ? (
                <Image src={s.logo} alt={s.name} width={360} height={160} className="logo-img" />
              ) : (
                <span className="logo-name display">{s.name}</span>
              );
              return (
                <li key={s.name} className={`logo ${s.tier === "title" ? "logo--title" : ""}`}>
                  {s.url ? (
                    <a href={s.url} target="_blank" rel="noopener noreferrer" className="logo-link">
                      {tile}
                    </a>
                  ) : (
                    tile
                  )}
                </li>
              );
            })}
            <li className="logo logo--cta">
              <a href={LINKS.packet} target="_blank" rel="noopener noreferrer">
                <span className="pixel">THIS SPACE AVAILABLE</span>
                <span className="display">BECOME A SPONSOR →</span>
              </a>
            </li>
          </ul>
        ) : (
          <div className="soon soon--paper">
            <div className="soon-logos" aria-hidden>
              {TILE_PORTALS.map((name) => (
                <span key={name} className="pixel">
                  <Art name={name} className="soon-logo-portal" />
                  YOUR LOGO
                </span>
              ))}
            </div>
            <div className="soon-copy">
              <span className="soon-stamp pixel">EXTRA! EXTRA!</span>
              <h3 className="soon-h display">SPONSORS ANNOUNCED SOON</h3>
              <p className="soon-p">
                This year&apos;s partners are still signing on. Want your company in front of a room full of builders?
              </p>
              <a href={LINKS.packet} className="btn" target="_blank" rel="noopener noreferrer">
                BECOME A SPONSOR →
              </a>
            </div>
          </div>
        )}

        <div className="paper-foot">
          <span className="pixel">HACKAI {EVENT.year} · {EVENT.where}</span>
        </div>
      </div>
    </section>
  );
}
