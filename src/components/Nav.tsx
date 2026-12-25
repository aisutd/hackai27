"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@clerk/nextjs";
import { LINKS, NAV_LINKS } from "@/data/site";
import { ApplyLink } from "./PortalJump";
import { UserRole } from "@/lib/auth";

const SPY_LINE = 0.35; // active section = last whose top is within 35% of the viewport
const APPLY_SECTION = "apply"; // the final stop: parks the spark under the APPLY! button


/** `aisLogo`: path to the AIS wordmark, or null to show the text badge. */
export function Nav({ aisLogo, role }: { aisLogo: string | null; role: UserRole | null }) {
  const [active, setActive] = useState<string | null>(null);
  const [passed, setPassed] = useState(0);
  const [nodes, setNodes] = useState<number[]>([]);
  const [applyX, setApplyX] = useState<number | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const applyXRef = useRef<number | null>(null);
  const pulledRef = useRef(false); // true while APPLY! is hovered: the spark sits under it
  const threadRef = useRef<HTMLDivElement>(null);
  const sparkRef = useRef<HTMLSpanElement>(null);
  const nodesRef = useRef<number[]>([]);
  const updateRef = useRef<() => void>(() => {});
  // Section anchors only resolve on the homepage; elsewhere route back to it.
  const pathname = usePathname();
  const home = pathname === "/";
  const { isSignedIn } = useAuth();
  const profileHref = isSignedIn
  ? "/profile"
  : `/login?mode=login&redirect_url=${encodeURIComponent("/profile")}`;
  /**
   * Scroll-spy, lit nodes and spark all come from one measurement, so they can't drift:
   * a tab becomes active exactly when its section top crosses the spy line, and at that
   * same moment the spark sits on that tab's diamond. Between sections the spark travels
   * toward the next diamond in proportion to how far through the section you are. The
   * last stop is the Apply section, whose diamond sits under the APPLY! button.
   */
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * SPY_LINE;
      const toEnd = document.documentElement.scrollHeight - window.innerHeight - window.scrollY;
      const nodes = nodesRef.current;
      const spots: { section: string; x: number; top: number }[] = [];
      NAV_LINKS.forEach((l, i) => {
        if (!l.section) return;
        const el = document.getElementById(l.section);
        if (el) spots.push({ section: l.section, x: nodes[i] ?? 0, top: el.getBoundingClientRect().top - line });
      });
      // Apply sits at the very bottom, so its top may never reach the spy line: it also
      // counts as reached once the page can't scroll any further.
      const apply = document.getElementById(APPLY_SECTION);
      if (apply && applyXRef.current !== null) {
        spots.push({
          section: APPLY_SECTION,
          x: applyXRef.current,
          top: Math.min(apply.getBoundingClientRect().top - line, toEnd),
        });
      }
      const passed = spots.filter((s) => s.top <= 0).length;
      setActive(passed ? spots[passed - 1].section : null);
      setPassed(passed);

      const spark = sparkRef.current;
      if (!spark || !spots.length || !nodes.length || pulledRef.current) return;
      const lerp = (a: number, b: number, p: number) => a + (b - a) * Math.min(1, Math.max(0, p));
      let x: number;
      if (passed === 0) {
        // Above the first section: from the start of the line to the first diamond.
        const first = spots[0];
        x = lerp(0, first.x, window.scrollY / Math.max(1, window.scrollY + first.top));
      } else if (passed < spots.length) {
        const a = spots[passed - 1];
        const b = spots[passed];
        x = lerp(a.x, b.x, -a.top / Math.max(1, b.top - a.top));
      } else {
        x = spots[spots.length - 1].x;
      }
      spark.style.left = `${x.toFixed(1)}px`;
    };
    updateRef.current = update;
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Diamond node under each link (positions measured against the thread line).
  useEffect(() => {
    const measure = () => {
      const t = threadRef.current?.getBoundingClientRect();
      if (!t) return;
      const next = linkRefs.current.map((a) => {
        const r = a?.getBoundingClientRect();
        return r ? r.left + r.width / 2 - t.left : -100;
      });
      nodesRef.current = next;
      setNodes(next);
      const btn = headerRef.current?.querySelector(".nav-apply")?.getBoundingClientRect();
      applyXRef.current = btn ? btn.left + btn.width / 2 - t.left : null;
      setApplyX(applyXRef.current);
      updateRef.current();
    };
    measure();
    const ro = new ResizeObserver(measure);
    if (threadRef.current) ro.observe(threadRef.current);
    // On narrow screens the tab row scrolls sideways; keep the diamonds under their tabs.
    const strip = threadRef.current?.parentElement?.querySelector(".nav-scroll");
    strip?.addEventListener("scroll", measure, { passive: true });
    document.fonts?.ready.then(measure);
    return () => {
      ro.disconnect();
      strip?.removeEventListener("scroll", measure);
    };
  }, []);

  // Hovering APPLY! pulls the spark over to sit under it; leaving lets it glide back.
  const pull = (on: boolean) => {
    const spark = sparkRef.current;
    if (!spark) return;
    pulledRef.current = on;
    spark.classList.add("is-pulled");
    if (on && applyXRef.current !== null) spark.style.left = `${applyXRef.current.toFixed(1)}px`;
    else updateRef.current();
    window.clearTimeout(pullTimer.current);
    if (!on) pullTimer.current = window.setTimeout(() => spark.classList.remove("is-pulled"), 400);
  };
  const pullTimer = useRef(0);
  const navSections = NAV_LINKS.filter((l) => l.section).length;

  return (
    <header className="nav" ref={headerRef}>
      <div className="nav-inner">
        <Link href="/#top" className="nav-logo" aria-label="HackAI home">
          <Image src="/assets/hackai-logo-v2.png" alt="" width={1774} height={946} priority sizes="80px" />
        </Link>

        <nav aria-label="Sections" className="nav-scroll">
          <ul className="nav-links">
            {NAV_LINKS.map((l, i) => {
              const isActive = !!l.section && l.section === active;
              const inner = <span className="nav-label">{l.label}</span>;
              return (
                <li key={l.label}>
                  {l.section && home ? (
                    <a
                      ref={(el) => {
                        linkRefs.current[i] = el;
                      }}
                      href={l.href}
                      className={`nav-link ${isActive ? "is-active" : ""}`}
                      aria-current={isActive ? "location" : undefined}
                    >
                      {inner}
                    </a>
                  ) : (
                    <Link
                      ref={(el) => {
                        linkRefs.current[i] = el;
                      }}
                      href={l.section ? `/${l.href}` : l.href}
                      className="nav-link"
                    >
                      {inner}
                    </Link>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="nav-right">
          {(role === "ADMIN" || role === "ORGANIZER") && (
            <Link 
              href="/admin"
              className={`nav-link ${pathname.startsWith("/admin") ? "is-active" : ""}`}
              aria-current={pathname.startsWith("/admin") ? "page" : undefined}
              title="Admin dashboard"
            >
              <span className="nav-label">Organizer</span>
            </Link>
          )}

          {role === "VOLUNTEER" && (
            <Link 
              href="/admin"
              className={`nav-link ${pathname.startsWith("/volunteer") ? "is-active" : ""}`}
              aria-current={pathname.startsWith("/volunteer") ? "page" : undefined}
              title="Admin dashboard"
            >
              <span className="nav-label">Volunteer</span>
            </Link>
          )}
          <ApplyLink
            href={LINKS.apply}
            className={`nav-apply ${active === APPLY_SECTION ? "is-here" : ""}`}
            onHover={pull}
          >
            <span className="nav-apply-burst burst" aria-hidden />
            <span className="nav-apply-thwip burst" aria-hidden>
              THWIP!
            </span>
            <span className="nav-apply-label">APPLY!</span>
          </ApplyLink>
          <Link href={profileHref} className="nav-profile" aria-label="Your profile" title="Your profile">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
            </svg>
          </Link>
          <a
            href={LINKS.ais}
            className={`nav-ais ${aisLogo ? "nav-ais--logo" : ""}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Artificial Intelligence Society at UT Dallas"
          >
            {aisLogo ? (
              <Image src={aisLogo} alt="" width={214} height={96} sizes="110px" />
            ) : (
              <span className="nav-ais-text" aria-hidden>
                <b>AIS</b>
                <small>UTD</small>
              </span>
            )}
          </a>
        </div>
      </div>

      <div className="nav-thread" ref={threadRef} aria-hidden>
        {nodes.map((x, i) =>
          NAV_LINKS[i].section ? (
            <span key={i} className={`nav-node ${home && i < passed ? "is-lit" : ""}`} style={{ left: x }} />
          ) : null,
        )}
        {applyX !== null && (
          <span
            className={`nav-node nav-node--apply ${passed > navSections ? "is-lit" : ""}`}
            style={{ left: applyX }}
          />
        )}
        <span className="nav-spark" ref={sparkRef} hidden={!home} />
      </div>
    </header>
  );
}
