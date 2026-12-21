"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/** One fixed-size comic page, scaled as a whole so all four leaves stay square. */
export function SquarePage({ children }: { children: ReactNode }) {
  const frame = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  // Turning faces mount on demand. Measure before paint so a new face never
  // flashes at its unscaled 900px size for one frame.
  useLayoutEffect(() => {
    const element = frame.current;
    if (!element) return;
    const resize = () => setScale(element.clientWidth / 900);
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    resize();
    return () => observer.disconnect();
  }, []);
  return <div ref={frame} className="ap-square-page">
    <div className="ap-square-content" style={{ transform: `scale(${scale})` }}>{children}</div>
  </div>;
}
