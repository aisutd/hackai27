"use client";

import { useEffect } from "react";
import { MOTION } from "@/data/site";
import { startLetterGlitch, startScrollWarp, startShifts } from "@/lib/motion";

/**
 * Page-wide motion (MOTION only), wired once on mount: light parallax on [data-parallax],
 * plus the scroll warp, universe shifts and letter glitches from lib/motion.ts.
 * Nothing is hidden until you scroll to it.
 */
export function Effects({ parallax = true }: { parallax?: boolean }) {
  useEffect(() => {
    if (!MOTION || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const para = parallax ? Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]")) : [];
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

    const stops = [startScrollWarp(), startShifts(), startLetterGlitch()];
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      stops.forEach((stop) => stop());
    };
  }, [parallax]);

  return null;
}
