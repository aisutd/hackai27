import Image from "next/image";
import { LINKS, SPONSORS } from "@/data/site";
import { Art } from "./Art";
import { RansomHeading } from "./RansomHeading";

// Back-page ad styling per sponsor (layout only; names come from SPONSORS).
const ADS: Record<string, { kind: string; chip: string; sub?: string; order: number }> = {
  "Texas Instruments": { kind: "feature", chip: "OFFICIAL SPONSOR", sub: "EST. IN ANOTHER UNIVERSE", order: 0 },
  "IEEE UTD": { kind: "coupon", chip: "✂ CLIP & SAVE", sub: "GOOD FOR ONE (1) HARDWARE HACK", order: 1 },
  NVRE: { kind: "amazing", chip: "AMAZING!", order: 2 },
  Rindler: { kind: "stores", chip: "NOW IN STORES", order: 3 },
  "Dallas AI": { kind: "local", chip: "LOCAL HERO", order: 4 },
  "Nebula Labs": { kind: "universe", chip: "SEE THE UNIVERSE!", sub: "EST. IN ANOTHER UNIVERSE", order: 5 },
};

export function Sponsors() {
  const ads = SPONSORS.map((name) => ({ name, ...(ADS[name] ?? { kind: "stores", chip: "SPONSOR", order: 99 }) })).sort(
    (a, b) => a.order - b.order,
  );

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
        <Image src="/assets/krackle-red-v2.png" alt="" width={640} height={400} className="paper-krackle" />
        <div className="paper-top pixel" aria-hidden>
          <span>VOL. 2027 · NO. 05</span>
          <span>THE BACK PAGE</span>
          <span>ONE THIN DIME</span>
        </div>
        <ul className="ads">
          {ads.map((a) => (
            <li key={a.name} className={`ad ad--${a.kind}`} data-glitch>
              <span className="ad-chip pixel">{a.chip}</span>
              {a.kind === "universe" && <Art name="Portal2" className="ad-portal" />}
              <span className="ad-name">{a.name}</span>
              {a.sub && <span className="ad-sub pixel">{a.sub}</span>}
            </li>
          ))}
          <li className="ad ad--cta">
            <a href={LINKS.packet} target="_blank" rel="noopener noreferrer">
              <span className="pixel">THIS SPACE AVAILABLE · SEND FOR PACKET</span>
              <span className="display">BECOME A SPONSOR →</span>
            </a>
          </li>
        </ul>
        <div className="paper-foot">
          <span className="pixel">HACKAI COMICS · PG. 05</span>
          <span className="hand">Continued on page 06…</span>
        </div>
      </div>
    </section>
  );
}
