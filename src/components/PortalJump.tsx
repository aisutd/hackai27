"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import { Art } from "./Art";
import { WARP_SFX } from "@/data/site";

/** Portal opens, words get pulled in, camera dives; the cover is closed by the end. */
const IN_MS = 1800;
/** Iris opening onto the new page. */
const OUT_MS = 850;
/** If the new page never reports in, open anyway. */
const HOLD_MAX_MS = 6000;
const WARP_ART = ["/portals/rb/Portal2.svg"];
const SFX_COLORS = ["#f5cf1f", "#ff6b72", "#6fa8ff", "#fff", "#c4b0ff"];

type Phase = "in" | "hold" | "out";
type Jump = { href: string; path: string; phase: Phase };

const JumpContext = createContext<(href: string) => void>(() => {});

export function usePortalJump() {
  return useContext(JumpContext);
}

/**
 * Apply "portal jump". Lives in the root layout so the overlay survives the route change:
 * in   — a portal opens, SFX words punch in around it and spiral into it, then we dive in;
 * hold — the screen stays portal-coloured while the next page loads;
 * out  — once the new page is on screen, an iris opens from the centre to reveal it.
 * Esc cancels during "in". Reduced motion navigates immediately.
 */
export function PortalJumpProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const [jump, setJump] = useState<Jump | null>(null);
  const timers = useRef<number[]>([]);

  const clearTimers = () => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  };
  const later = (fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  };

  const open = useCallback(() => {
    clearTimers();
    setJump((j) => (j && j.phase !== "out" ? { ...j, phase: "out" } : j));
    later(() => setJump(null), OUT_MS);
  }, []);

  const start = useCallback(
    (href: string) => {
      const internal = href.startsWith("/");
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        if (internal) router.push(href);
        else window.location.assign(href);
        return;
      }
      clearTimers();
      const path = internal ? new URL(href, window.location.href).pathname : "";
      if (internal) router.prefetch(href);
      setJump({ href, path, phase: "in" });
      later(() => {
        setJump((j) => (j ? { ...j, phase: "hold" } : j));
        if (internal) {
          router.push(href);
          later(open, HOLD_MAX_MS);
        } else {
          window.location.assign(href);
        }
      }, IN_MS);
    },
    [router, open],
  );

  useEffect(() => {
    if (jump?.phase !== "in") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        clearTimers();
        setJump(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [jump?.phase]);

  useEffect(() => clearTimers, []);

  // Warm the jump's art once the page has settled, so the portals are drawn from the first frame.
  useEffect(() => {
    const t = window.setTimeout(() => {
      for (const src of WARP_ART) new Image().src = src;
    }, 1500);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <JumpContext.Provider value={start}>
      {children}
      {jump && <Warp phase={jump.phase} />}
      {jump?.phase === "hold" && jump.path && <ArrivalWatch path={jump.path} onArrive={open} />}
    </JumpContext.Provider>
  );
}

/** Reports once the router has landed on `path` (and the new page has had a frame to paint). */
function ArrivalWatch({ path, onArrive }: { path: string; onArrive: () => void }) {
  const pathname = usePathname();
  useEffect(() => {
    if (pathname !== path) return;
    let raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(onArrive);
    });
    return () => cancelAnimationFrame(raf);
  }, [pathname, path, onArrive]);
  return null;
}

function Warp({ phase }: { phase: Phase }) {
  return (
    <div
      className={`warp warp--${phase}`}
      role="dialog"
      aria-modal="true"
      aria-label="Jumping through the portal"
      style={{ "--in": `${IN_MS}ms`, "--out": `${OUT_MS}ms` } as CSSProperties}
    >
      <div className="warp-stage" aria-hidden>
        <div className="warp-rays" />
        <div className="warp-portal">
          <div className="warp-spin">
            <Art name="Portal2" eager />
          </div>
        </div>
        {WARP_SFX.map((word, i) => {
          const a = (i / WARP_SFX.length) * Math.PI * 2 - Math.PI / 2;
          const style = {
            "--x": `${(Math.cos(a) * 34).toFixed(1)}vmin`,
            "--y": `${(Math.sin(a) * 34).toFixed(1)}vmin`,
            "--r": `${((i % 2 ? 1 : -1) * (6 + (i % 3) * 4)).toFixed(0)}deg`,
            "--d": `${180 + i * 55}ms`,
            "--c": SFX_COLORS[i % SFX_COLORS.length],
          } as CSSProperties;
          return (
            <span className="warp-sfx" style={style} key={word}>
              {word}
            </span>
          );
        })}
      </div>
      <div className="warp-cover" aria-hidden />
      <div className="warp-ring" aria-hidden />
      <p className="warp-hint pixel">ESC TO STAY ON EARTH</p>
    </div>
  );
}

/** Any Apply CTA. Plain link without JS; plays the portal jump with it. */
export function ApplyLink({
  href,
  className,
  children,
  ariaLabel,
  onHover,
}: {
  href: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
  /** Called with true on pointer enter / focus and false on leave / blur. */
  onHover?: (on: boolean) => void;
}) {
  const jump = usePortalJump();
  return (
    <a
      href={href}
      className={className}
      aria-label={ariaLabel}
      onPointerEnter={onHover && (() => onHover(true))}
      onPointerLeave={onHover && (() => onHover(false))}
      onFocus={onHover && (() => onHover(true))}
      onBlur={onHover && (() => onHover(false))}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        jump(href);
      }}
    >
      {children}
    </a>
  );
}
