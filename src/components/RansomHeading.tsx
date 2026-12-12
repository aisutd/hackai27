import type { CSSProperties } from "react";
import { hashString, mulberry32 } from "@/lib/rng";

const FONTS = ["var(--ff-display)", "var(--ff-serif)", "var(--ff-anton)", "var(--ff-archivo)"];

// Fill → letter colour + shadow colour (ink boxes get a blue shadow so they read on dark panels).
const FILLS: { bg: string; fg: string; sh?: string }[] = [
  { bg: "#1f6fff", fg: "#fff" },
  { bg: "#fff", fg: "#0b0812" },
  { bg: "#0b0812", fg: "#f5cf1f", sh: "#1f6fff" },
  { bg: "#9e2716", fg: "#fff" },
  { bg: "#f5cf1f", fg: "#0b0812" },
];

type Props = {
  text: string;
  /** Plain lead-in set in Rubik Doodle Shadow before the cut-up letters (e.g. "pick your"). */
  lead?: string;
  size?: "lg" | "sm";
  as?: "h1" | "h2" | "h3";
  className?: string;
  id?: string;
};

/**
 * Ransom-note headline: every letter is its own box with a seeded font, fill,
 * rotation (±3°) and size (×0.91–1.07). The plain word stays on aria-label.
 */
export function RansomHeading({ text, lead, size = "lg", as: Tag = "h2", className = "", id }: Props) {
  const rand = mulberry32(hashString(text));
  let prevFill = -1;
  let i = 0;
  const words = text.split(" ");

  return (
    <Tag
      id={id}
      aria-label={lead ? `${lead} ${text}` : text}
      className={`ransom ${size === "sm" ? "ransom--sm" : ""} ${className}`}
      data-ink
    >
      {lead && (
        <span className="ransom-lead" aria-hidden>
          {lead}
        </span>
      )}
      {words.map((word, w) => (
        <span className="ransom-word" aria-hidden key={w}>
          {[...word].map((ch, c) => {
            let fill = Math.floor(rand() * FILLS.length);
            if (fill === prevFill) fill = (fill + 1 + Math.floor(rand() * (FILLS.length - 1))) % FILLS.length;
            prevFill = fill;
            const f = FILLS[fill];
            const font = FONTS[(i + Math.floor(rand() * 2)) % FONTS.length];
            const style = {
              "--r": `${(rand() * 6 - 3).toFixed(2)}deg`,
              "--k": (0.91 + rand() * 0.16).toFixed(3),
              "--sh": f.sh,
              background: f.bg,
              color: f.fg,
              fontFamily: font,
              fontWeight: font.includes("londrina") || font.includes("display") ? 900 : 400,
            } as CSSProperties;
            i++;
            return (
              <span className="ransom-l" style={style} key={c}>
                {ch}
              </span>
            );
          })}
        </span>
      ))}
    </Tag>
  );
}
