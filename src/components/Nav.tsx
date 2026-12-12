"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LINKS, NAV_LINKS } from "@/data/site";
import { ApplyLink } from "./PortalJump";

const SPY_LINE = 0.35; // active section = last whose top is within 35% of the viewport

export function Nav() {
  const [active, setActive] = useState<string | null>(null);
  const [passed, setPassed] = useState(0);
  const [nodes, setNodes] = useState<number[]>([]);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const threadRef = useRef<HTMLDivElement>(null);
  const sparkRef = useRef<HTMLSpanElement>(null);
  const nodesRef = useRef<number[]>([]);
  const updateRef = useRef<() => void>(() => {});
  // Section anchors only resolve on the homepage; elsewhere route back to it.
  const home = usePathname() === "/";

  /**
   * Scroll-spy, lit nodes and spark all come from one measurement, so they can't drift:
   * a tab becomes active exactly when its section top crosses the spy line, and at that
   * same moment the spark sits on that tab's diamond. Between sections the spark travels
   * toward the next tab's diamond in proportion to how far through the section you are.
   */
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * SPY_LINE;
      const spots: { section: string; i: number; top: number }[] = [];
      NAV_LINKS.forEach((l, i) => {
        if (!l.section) return;
        const el = document.getElementById(l.section);
        if (el) spots.push({ section: l.section, i, top: el.getBoundingClientRect().top - line });
      });
      const passed = spots.filter((s) => s.top <= 0).length;
      setActive(passed ? spots[passed - 1].section : null);
      setPassed(passed);

      const spark = sparkRef.current;
      const nodes = nodesRef.current;
      const width = threadRef.current?.clientWidth ?? 0;
      if (!spark || !spots.length || !nodes.length) return;
      const at = (s: (typeof spots)[number]) => nodes[s.i] ?? 0;
      const lerp = (a: number, b: number, p: number) => a + (b - a) * Math.min(1, Math.max(0, p));
      let x: number;
      if (passed === 0) {
        // Above the first section: from the start of the line to the first diamond.
        const first = spots[0];
        x = lerp(0, at(first), window.scrollY / Math.max(1, window.scrollY + first.top));
      } else if (passed < spots.length) {
        const a = spots[passed - 1];
        const b = spots[passed];
        x = lerp(at(a), at(b), -a.top / Math.max(1, b.top - a.top));
      } else {
        // Past the last tabbed section: head half-way to the next link as the page ends.
        const last = spots[spots.length - 1];
        const next = nodes[last.i + 1] ?? width;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const lastY = window.scrollY + last.top;
        x = lerp(at(last), (at(last) + next) / 2, (window.scrollY - lastY) / Math.max(1, max - lastY));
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

  return (
    <header className="nav">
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
          <a href={LINKS.notion} className="nav-ext nav-ext--rift" target="_blank" rel="noopener noreferrer">
            NOTION ↗
          </a>
          <a href={LINKS.trailer} className="nav-ext nav-ext--verse" target="_blank" rel="noopener noreferrer">
            ▷ TRAILER
          </a>
          <ApplyLink href={LINKS.apply} className="nav-apply">
            <span className="nav-apply-burst burst" aria-hidden />
            <span className="nav-apply-thwip burst" aria-hidden>
              THWIP!
            </span>
            <span className="nav-apply-label">APPLY!</span>
          </ApplyLink>
        </div>
      </div>

      <div className="nav-thread" ref={threadRef} aria-hidden>
        {nodes.map((x, i) =>
          NAV_LINKS[i].section ? (
            <span key={i} className={`nav-node ${i < passed ? "is-lit" : ""}`} style={{ left: x }} />
          ) : null,
        )}
        <span className="nav-spark" ref={sparkRef} />
      </div>
    </header>
  );
}
