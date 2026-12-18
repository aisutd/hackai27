import Image from "next/image";
import Link from "next/link";
import { EVENT, FOOTER_LINKS, LINKS } from "@/data/site";
import { FINAL } from "@/lib/deadlines";

// PLACEHOLDER: footer copy was not in the handoff; this is a minimal version.
export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Image src="/assets/hackai-logo-v2.png" alt="HackAI" width={1774} height={946} sizes="180px" />
          <p className="footer-meta pixel">
            {EVENT.dates} · {EVENT.where}
          </p>
          <p className="footer-meta pixel">APPLICATIONS CLOSE {FINAL.long}</p>
        </div>
        <nav aria-label="Footer" className="footer-links">
          {FOOTER_LINKS.map((l) =>
            l.external ? (
              <a key={l.label} href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label}
              </a>
            ) : (
              <Link key={l.label} href={l.section ? `/${l.href}` : l.href}>
                {l.label}
              </Link>
            ),
          )}
        </nav>
        <a href={LINKS.ais} className="footer-ais" target="_blank" rel="noopener noreferrer">
          — Artificial Intelligence Society @ UTD ↗
        </a>
      </div>
      <p className="footer-fine">© {EVENT.year} AIS @ UTD · HackAI is a free, student-run hackathon.</p>
    </footer>
  );
}
