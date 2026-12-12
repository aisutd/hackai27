import Image from "next/image";
import Link from "next/link";
import { LINKS, SPONSORS } from "@/data/site";
import { ApplyBurst } from "./ApplyBurst";
import { Art } from "./Art";

// Hero/villain crowd art is not supplied yet; these are placeholder slots.
const CROWD = [
  { h: 70, r: -4, label: "HERO ART" },
  { h: 92, r: 2, label: "HERO ART" },
  { h: 62, r: -2, label: "VILLAIN ART" },
  { h: 84, r: 3, label: "HERO ART" },
];

export function Hero() {
  return (
    <section id="top" className="hero" aria-label="HackAI 2027">
      <div className="hero-cover">
        <Image
          src="/assets/krackle-stream.png"
          alt=""
          fill
          priority
          sizes="100vw"
          className="hero-stream"
        />
        <div className="hero-fade" aria-hidden />
        <div className="hero-sheen" aria-hidden />

        <div className="hero-grid">
          <aside className="hero-corner">
            <div className="hero-sponsors">
              <p className="pixel">SPONSORED BY</p>
              <ul>
                {SPONSORS.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
            <span className="sticker hero-earth">EARTH-2027</span>
            <div className="hero-date">
              <div className="hero-date-l">
                <b className="display">FREE</b>
                <span>UT DALLAS ECSW</span>
              </div>
              <div className="hero-date-r">
                <b className="display">20</b>
                <span className="pixel">FEB</span>
              </div>
            </div>
            <ApplyBurst />
          </aside>

          <div className="hero-title">
            <p className="hero-kicker pixel">#1 IN A ONE-WEEKEND LIMITED SERIES</p>
            <p className="hero-presents display outlined" data-ink>
              UTD AIS PRESENTS
            </p>
            <h1 className="hero-logo">
              <Image
                src="/assets/hackai-logo-v2.png"
                alt="HACKAI"
                width={1774}
                height={946}
                priority
                sizes="(max-width: 900px) 80vw, 893px"
              />
            </h1>
          </div>

          <div className="hero-crowd" aria-hidden>
            {CROWD.map((c, i) => (
              <div key={i} className="hero-crowd-slot slot" style={{ height: `${c.h}%`, rotate: `${c.r}deg` }}>
                {c.label}
              </div>
            ))}
          </div>

          <Art name="BigPortal" className="hero-portal" eager />

          <div className="hero-caption">
            <p className="hero-cap-box" data-ink>
              THE MULTIVERSE IS LEAKING. EVERY UNIVERSE NEEDS A HERO--!
            </p>
            <div className="hero-ctas">
              <a href="#tracks" className="btn">
                SEE TRACKS
              </a>
              <Link href={LINKS.heroes} className="btn btn--pow">
                MEET THE HEROES →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
