/* eslint-disable @next/next/no-img-element -- static Figma vectors; image optimisation does nothing for SVG */
import type { CSSProperties } from "react";

export type ArtName = "BigPortal" | "Portal2" | "Portal3" | "Portal4" | "Portal5" | "Portal6" | "MainStar" | "StarVar";

/** Portal and star vectors from the HackAI Figma file, used as-is. */
export function Art({
  name,
  className,
  style,
  alt = "",
  eager = false,
}: {
  name: ArtName;
  className?: string;
  style?: CSSProperties;
  alt?: string;
  eager?: boolean;
}) {
  return (
    <img
      src={`/portals/rb/${name}.svg`}
      alt={alt}
      aria-hidden={alt ? undefined : true}
      className={className}
      style={style}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      draggable={false}
    />
  );
}
