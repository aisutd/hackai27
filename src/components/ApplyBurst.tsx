import { LINKS } from "@/data/site";
import { ApplyLink } from "./PortalJump";

// Hand-placed, deliberately uneven spikes (tip, valley, tip, …) so it reads as drawn, not generated.
const STAR =
  "128,11 172,68 211,42 224,84 280,79 264,124 323,162 262,188 296,238 234,226 250,312 194,262 162,306 138,268 84,300 92,247 26,226 68,182 10,139 72,118 45,54 114,80";

/** The cover's Apply button: a jagged comic starburst. Only the star itself is clickable. */
export function ApplyBurst() {
  return (
    <ApplyLink href={LINKS.apply} className="apply-star" ariaLabel="Apply here now!!!">
      <svg viewBox="-6 -4 356 338" aria-hidden focusable="false">
        <defs>
          <radialGradient id="apply-star-fill" cx=".5" cy=".5" r=".5">
            <stop offset=".1" stopColor="#842012" />
            <stop offset=".75" stopColor="#9e2716" />
          </radialGradient>
        </defs>
        <polygon className="apply-star-wave" points={STAR} />
        <polygon className="apply-star-shadow" points={STAR} />
        <g className="apply-star-top">
          <polygon className="apply-star-body" points={STAR} />
          <g className="apply-star-text" transform="rotate(6 166 166)">
            <text x="166" y="160">
              APPLY HERE
            </text>
            <text x="166" y="204">
              NOW!!!
            </text>
          </g>
        </g>
      </svg>
    </ApplyLink>
  );
}
