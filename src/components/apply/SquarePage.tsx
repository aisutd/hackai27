"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";

/** Comic leaf scaled as a whole; height can exceed 900px for validation bumps. */
export function SquarePage({
  children,
  height = 900,
  className = "",
  style,
}: {
  children: ReactNode;
  height?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const element = frame.current;
    if (!element) return;
    const resize = () => setScale(element.clientWidth / 900);
    const observer = new ResizeObserver(resize);
    observer.observe(element);
    resize();
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={frame}
      className={`ap-square-page ${className}`.trim()}
      style={{ aspectRatio: `900 / ${height}`, ...style }}
    >
      <div
        className="ap-square-content"
        style={{ width: 900, height, transform: `scale(${scale})` }}
      >
        {children}
      </div>
    </div>
  );
}