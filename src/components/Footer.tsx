import Image from "next/image";
import Link from "next/link";
import { LINKS, NAV_LINKS } from "@/data/site";

// PLACEHOLDER: footer copy was not in the handoff; this is a minimal version.
export function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-brand">
          <Image src="/assets/hackai-logo-v2.png" alt="HackAI" width={1774} height={946} sizes="180px" />
          <p className="footer-meta pixel">20 FEB 2027 · ECSW · UT DALLAS</p>
        </div>
        <nav aria-label="Footer" className="footer-links">
          {NAV_LINKS.map((l) => (
            <Link key={l.label} href={l.section ? `/${l.href}` : l.href}>
              {l.label}
            </Link>
          ))}
        </nav>
        <a href={LINKS.ais} className="footer-ais" target="_blank" rel="noopener noreferrer">
          — Artificial Intelligence Society @ UTD ↗
        </a>
      </div>
      <p className="footer-fine">© 2027 AIS @ UTD · HackAI is a free, student-run hackathon.</p>
    </footer>
  );
}
