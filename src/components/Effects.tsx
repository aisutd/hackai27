"use client";

import { useEffect } from "react";
import { MOTION } from "@/data/site";

const INK_FALLBACK_MS = 6000;

/**
 * Page-wide scroll effects, wired once on mount:
 * - ink reveal: [data-ink] wipes in when it enters the viewport (6s fallback)
 * - MOTION only: panel glitch-in, idle glitch, light parallax on [data-parallax]
 */
export function Effects() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const inkEls = Array.from(document.querySelectorAll<HTMLElement>("[data-ink]"));
    const revealAll = () => inkEls.forEach((el) => el.classList.add("inked"));

    if (reduce) {
      revealAll();
      return;
    }

    // Not IntersectionObserver: Chromium counts the target's own clip-path, and the
    // un-inked state clips to zero width, so it would never report as visible.
    let pending = inkEls;
    let inkRaf = 0;
    const checkInk = () => {
      inkRaf = 0;
      const line = window.innerHeight * 0.95;
      pending = pending.filter((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < line && r.bottom > 0) {
          el.classList.add("inked");
          return false;
        }
        return true;
      });
      if (!pending.length) stopInk();
    };
    const onInkScroll = () => {
      if (!inkRaf) inkRaf = requestAnimationFrame(checkInk);
    };
    const stopInk = () => {
      window.removeEventListener("scroll", onInkScroll);
      window.removeEventListener("resize", onInkScroll);
      cancelAnimationFrame(inkRaf);
    };
    window.addEventListener("scroll", onInkScroll, { passive: true });
    window.addEventListener("resize", onInkScroll);
    checkInk();
    const fallback = window.setTimeout(revealAll, INK_FALLBACK_MS);

    const cleanups: (() => void)[] = [];

    if (MOTION) {
      // Panel glitch-in.
      const panels = Array.from(document.querySelectorAll<HTMLElement>("[data-panel]"));
      const visible = new Set<HTMLElement>();
      panels.forEach((p) => p.classList.add("glitch-wait"));
      const panelIO = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            const el = e.target as HTMLElement;
            if (e.isIntersecting) {
              visible.add(el);
              if (el.classList.contains("glitch-wait")) {
                el.classList.remove("glitch-wait");
                el.classList.add("glitch-in");
              }
            } else visible.delete(el);
          }
        },
        { rootMargin: "0px 0px -12% 0px" },
      );
      panels.forEach((p) => panelIO.observe(p));

      // Idle glitch: every few seconds one visible panel flickers.
      let idle = 0;
      const tick = () => {
        const list = Array.from(visible);
        const el = list[Math.floor(Math.random() * list.length)];
        if (el && !document.hidden) {
          el.classList.remove("is-glitching");
          void el.offsetWidth;
          el.classList.add("is-glitching");
          window.setTimeout(() => el.classList.remove("is-glitching"), 420);
        }
        idle = window.setTimeout(tick, 4200 + Math.random() * 3800);
      };
      idle = window.setTimeout(tick, 5000);

      // Parallax.
      const para = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
      let raf = 0;
      const move = () => {
        raf = 0;
        const y = window.scrollY;
        para.forEach((el) => {
          el.style.translate = `0 ${(y * Number(el.dataset.parallax || 0)).toFixed(1)}px`;
        });
      };
      const onScroll = () => {
        if (!raf) raf = requestAnimationFrame(move);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      move();

      cleanups.push(() => {
        panelIO.disconnect();
        window.clearTimeout(idle);
        window.removeEventListener("scroll", onScroll);
        cancelAnimationFrame(raf);
        panels.forEach((p) => p.classList.remove("glitch-wait", "glitch-in", "is-glitching"));
      });
    }

    return () => {
      stopInk();
      window.clearTimeout(fallback);
      cleanups.forEach((c) => c());
    };
  }, []);

  return null;
}
