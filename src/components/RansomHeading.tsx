import type { CSSProperties } from "react";
import { FILLS, FONTS } from "@/lib/ransom";
import { hashString, mulberry32 } from "@/lib/rng";

type Props = {
  text: string;
  /** Plain lead-in set in Rubik Doodle Shadow before the cut-up letters (e.g. "pick your"). */
  lead?: string;
  size?: "lg" | "sm";
  as?: "h1" | "h2" | "h3";
  className?: string;
  id?: string;
  variant?: "auth";
};

/**
 * Ransom-note headline: every letter is its own box with a seeded font, fill,
 * rotation (±3°) and size (×0.91–1.07). The plain word stays on aria-label.
 */
export function RansomHeading({ text, lead, size = "lg", as: Tag = "h2", className = "", id, variant }: Props) {
  const rand = mulberry32(hashString(text));
  let prevFill = -1;
  let i = 0;
  const words = text.split(" ");

  return (
    <Tag
      id={id}
      aria-label={lead ? `${lead} ${text}` : text}
      className={`ransom ${size === "sm" ? "ransom--sm" : ""} ${className}`}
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
            const f = variant === "auth"
              ? [{ bg: "#f8f1dc", fg: "#0b0812" }, FILLS[4], FILLS[3], FILLS[0]][i % 4]
              : FILLS[fill];
            const font = variant === "auth"
              ? ["var(--ff-anton)", "var(--ff-archivo)", "var(--ff-display)", "var(--ff-serif)"][i % 4]
              : FONTS[(i + Math.floor(rand() * 2)) % FONTS.length];
            const style = {
              "--r": `${(rand() * 6 - 3).toFixed(2)}deg`,
              "--k": (0.91 + rand() * 0.16).toFixed(3),
              "--sh": f.sh,
              "--auth-letter-bg": variant === "auth" ? f.bg : undefined,
              "--auth-letter-fg": variant === "auth" ? f.fg : undefined,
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
