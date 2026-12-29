import type { CSSProperties } from "react";

export type CrowdKind = "hero" | "villain";

/**
 * Cover stand-ins until the character art is released. Heroes get the keynote's
 * "identity classified" card; villains get a WANTED poster.
 */
export function CrowdCard({ kind, style }: { kind: CrowdKind; style?: CSSProperties }) {
  const villain = kind === "villain";
  return (
    <div className={`crowd-card crowd-card--${kind}`} style={style}>
      {villain && <span className="crowd-wanted display">WANTED</span>}
      <svg viewBox="0 8 160 192" preserveAspectRatio="xMidYMax meet">
        {villain && <path d="M50 62Q34 40 40 14Q54 38 74 42ZM110 62Q126 40 120 14Q106 38 86 42Z" fill="#0b0812" />}
        <circle cx="80" cy="76" r="38" fill="#0b0812" />
        <ellipse cx="80" cy="202" rx="70" ry="74" fill="#0b0812" />
        <text x="80" y="92">?</text>
      </svg>
      <span className="crowd-tag pixel">{villain ? "PHOTO PENDING" : "IDENTITY CLASSIFIED"}</span>
    </div>
  );
}
