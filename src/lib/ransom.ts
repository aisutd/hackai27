/** Ransom-note letter palette, shared by RansomHeading (render) and the motion layer (re-cuts). */
export const FONTS = ["var(--ff-display)", "var(--ff-serif)", "var(--ff-anton)", "var(--ff-archivo)"];

// Fill → letter colour + shadow colour (ink boxes get a blue shadow so they read on dark panels).
export const FILLS: { bg: string; fg: string; sh?: string }[] = [
  { bg: "#1f6fff", fg: "#fff" },
  { bg: "#fff", fg: "#0b0812" },
  { bg: "#0b0812", fg: "#f5cf1f", sh: "#1f6fff" },
  { bg: "#9e2716", fg: "#fff" },
  { bg: "#f5cf1f", fg: "#0b0812" },
];
