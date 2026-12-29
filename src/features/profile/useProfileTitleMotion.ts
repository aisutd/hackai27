"use client";

import { useEffect, type RefObject } from "react";
import { MOTION } from "@/data/site";
import { LETTER_GAP_MS } from "@/lib/motion";

/** Animate only explicitly marked decorative headings, never passes or applicant data. */
export function useProfileTitleMotion(root: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const canvas = root.current;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!canvas || !MOTION || reducedMotion.matches) return;

    const targets = Array.from(canvas.querySelectorAll<HTMLElement>(
      '[data-profile-title="text"], [data-profile-title="cutout"] [data-name="Paper letter"] p',
    )).filter(element => !element.closest(
      '[data-name="QR / event check-in pass"], [data-name="Read-only text box"], [data-name="Profile / submitted response area"]',
    ));
    const originals = new Map(targets.map(element => [element, element.textContent ?? ""]));
    const objects = Array.from(canvas.querySelectorAll<HTMLElement>([
      '[data-profile-title]',
      '[data-name="Accepted stamp"]',
      '[data-name="Power file / printed label"]',
      '[data-name="Mission / newspaper masthead"]',
      '[data-name="Screen print / hatch corner"]',
      '[data-name="Speech bubble / paper tail"]',
    ].join(', '))).filter(element => !element.closest('[data-name="QR / event check-in pass"]'));
    const busy = new Set<HTMLElement>();
    const alternateTitles: Record<string, string> = {
      "PERSONAL INFO": "HERO FILE",
      "RÉSUMÉ": "PAPER TRAIL",
      "FIND ME HERE": "OTHER VERSES",
      "YOUR SUPERPOWERS": "POWER LEVELS",
      "MISSION DETAILS": "YOUR NEXT CHAPTER",
    };
    const timers = new Set<number>();
    const later = (callback: () => void, delay: number) => {
      const id = window.setTimeout(() => { timers.delete(id); callback(); }, delay);
      timers.add(id);
    };
    const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#@!?%&$*";
    const visibleTargets = () => document.hidden || reducedMotion.matches ? [] : targets.filter(element => {
      const box = element.getBoundingClientRect();
      return !busy.has(element) && box.width > 0 && box.bottom > 0 && box.top < window.innerHeight;
    });
    const scramble = (element: HTMLElement) => {
        if (busy.has(element) || document.hidden || reducedMotion.matches) return;
        const original = originals.get(element)!;
        busy.add(element);
        const indexes = [...original].flatMap((letter, index) => /[A-Z]/.test(letter) ? [index] : []);
        const index = indexes[Math.floor(Math.random() * indexes.length)];
        const flip = () => {
          element.textContent = [...original].map((letter, i) => i === index
            ? glyphs[Math.floor(Math.random() * glyphs.length)] : letter).join("");
        };
        element.classList.add(element.closest('[data-profile-title="cutout"]') ? "profile-glyph-flip" : "profile-title-flicker");
        if (Math.random() < .25) element.classList.add("profile-title-slice");
        flip();
        later(flip, 75);
        later(flip, 145);
        later(() => {
          element.textContent = original;
          element.classList.remove("profile-glyph-flip", "profile-title-flicker", "profile-title-slice");
          busy.delete(element);
        }, 220);
    };
    const onHover = (event: PointerEvent) => {
      const element = event.target instanceof Element ? event.target : null;
      const paper = element?.closest<HTMLElement>('[data-name="Paper letter"]');
      const title = element?.closest<HTMLElement>('[data-profile-title="text"]') ?? paper?.querySelector<HTMLElement>('p');
      if (title && originals.has(title) && !(paper ?? title).contains(event.relatedTarget instanceof Node ? event.relatedTarget : null)) scramble(title);
    };
    canvas.addEventListener("pointerover", onHover);
    const tick = () => {
      const visible = visibleTargets();
      if (visible.length) scramble(visible[Math.floor(Math.random() * visible.length)]);
      later(tick, LETTER_GAP_MS[0] + Math.random() * (LETTER_GAP_MS[1] - LETTER_GAP_MS[0]));
    };
    const changeTitle = () => {
      const visible = visibleTargets().filter(element => alternateTitles[originals.get(element)!.trim()]);
      if (visible.length) {
        const element = visible[Math.floor(Math.random() * visible.length)];
        const original = originals.get(element)!;
        busy.add(element);
        element.textContent = alternateTitles[original.trim()];
        element.classList.add("profile-title-flicker");
        later(() => {
          element.textContent = original;
          element.classList.remove("profile-title-flicker");
          busy.delete(element);
        }, 280);
      }
      later(changeTitle, 10000 + Math.random() * 6000);
    };
    const shiftObject = () => {
      const visible = document.hidden || reducedMotion.matches ? [] : objects.filter(element => {
        const box = element.getBoundingClientRect();
        return box.width > 0 && box.bottom > 0 && box.top < window.innerHeight;
      });
      if (visible.length) {
        const element = visible[Math.floor(Math.random() * visible.length)];
        const hold = 5000 + Math.random() * 4000;
        element.classList.add("profile-object-glitch");
        later(() => { element.dataset.profileTilt = Math.random() < .5 ? "left" : "right"; }, 110);
        later(() => element.classList.remove("profile-object-glitch"), 300);
        later(() => element.classList.add("profile-object-glitch"), hold);
        later(() => { delete element.dataset.profileTilt; }, hold + 110);
        later(() => element.classList.remove("profile-object-glitch"), hold + 300);
      }
      later(shiftObject, 14000 + Math.random() * 6000);
    };
    later(tick, 900);
    later(changeTitle, 6000);
    later(shiftObject, 4500);
    return () => {
      canvas.removeEventListener("pointerover", onHover);
      timers.forEach(id => window.clearTimeout(id));
      originals.forEach((text, element) => {
        element.textContent = text;
        element.classList.remove("profile-glyph-flip", "profile-title-flicker", "profile-title-slice");
      });
      objects.forEach(element => {
        delete element.dataset.profileTilt;
        element.classList.remove("profile-object-glitch");
      });
    };
  }, [root]);
}
