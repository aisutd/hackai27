"use client";

import { useMemo } from "react";

/**
 * Lightweight local matrix renderer for check-in tokens when no `qrcode` package
 * is installed. Replace `cells` with `qrcode.create(value).modules` in prod
 * so scanners can read arbitrary payloads reliably.
 */
function buildTokenMatrix(value: string, size = 25): boolean[][] {
  let hash = 2166136261;
  for (let i = 0; i < value.length; i += 1) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const grid = Array.from({ length: size }, () => Array<boolean>(size).fill(false));

  const drawFinder = (r0: number, c0: number) => {
    for (let r = -1; r <= 7; r += 1) {
      for (let c = -1; c <= 7; c += 1) {
        const rr = r0 + r;
        const cc = c0 + c;
        if (rr < 0 || cc < 0 || rr >= size || cc >= size) continue;
        const border = r === 0 || r === 6 || c === 0 || c === 6;
        const center = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        grid[rr][cc] = border || center;
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  let seed = hash >>> 0;
  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      const inFinder =
        (r < 8 && c < 8) || (r < 8 && c >= size - 8) || (r >= size - 8 && c < 8);
      if (inFinder) continue;
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      grid[r][c] = ((seed >>> 24) & 1) === 1;
    }
  }

  return grid;
}

export function QrPassCode({
  value,
  fallbackSrc,
  label,
}: {
  value: string;
  fallbackSrc: string;
  label: string;
}) {
  const matrix = useMemo(() => (value ? buildTokenMatrix(value) : null), [value]);

  if (!matrix) {
    return <img alt={label} className="block h-[208px] w-[208px] object-contain" src={fallbackSrc} />;
  }

  const size = matrix.length;
  return (
    <svg
      role="img"
      aria-label={label}
      viewBox={`0 0 ${size} ${size}`}
      className="h-[208px] w-[208px] shape-rendering-crispEdges"
    >
      <rect width={size} height={size} fill="#ffffff" />
      {matrix.map((row, r) =>
        row.map((on, c) =>
          on ? <rect key={`${r}-${c}`} x={c} y={r} width={1} height={1} fill="#0b0812" /> : null,
        ),
      )}
    </svg>
  );
}