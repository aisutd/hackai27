import type { Metadata } from "next";
import { RansomHeading } from "@/components/RansomHeading";
import { SiteShell } from "@/components/SiteShell";
import { Art, type ArtName } from "@/components/Art";

export const metadata: Metadata = {
  title: "The Heroes · HackAI 2027",
};

// Placeholder roster from Page Heroes.dc.html: three unnamed cards until art lands.
const HEROES: { code: string; portal: ArtName }[] = [
  { code: "E-120703", portal: "Portal2" },
  { code: "E-616", portal: "Portal4" },
  { code: "E-199999", portal: "Portal6" },
];

export default function HeroesPage() {
  return (
    <SiteShell>
      <section className="section stub" aria-labelledby="heroes-h">
        <span className="sticker section-tab">SPECIAL ISSUE</span>
        <div className="panel section-panel panel--night halftone" data-panel>
          <RansomHeading as="h1" id="heroes-h" text="THE HEROES" />
          <p className="stub-sub hand">coming soon… this page is still being inked</p>
          <ul className="stub-grid">
            {HEROES.map((h, i) => (
              <li key={h.code} className="stub-card" data-glitch style={{ rotate: `${[-2, 1.5, -1][i]}deg` }}>
                <div className="stub-photo slot">
                  <Art name={h.portal} className="stub-portal" />
                  <span>HERO ART</span>
                </div>
                <p className="stub-code pixel">{h.code}</p>
                <p className="stub-name display">???</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SiteShell>
  );
}
