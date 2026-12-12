/**
 * Spot illustrations for the application pages, drawn to match the Figma frames:
 * flat fills, 4px ink outlines, diagonal speed streaks. All decorative (aria-hidden).
 */
import type { ReactNode } from "react";

const INK = "#0b0812";
const POW = "#f5cf1f";
const ORANGE = "#c8651b";
const PURPLE = "#6a2bd9";
const LILAC = "#c4b0ff";
const BLUE = "#1f6fff";
const CREAM = "#f6f1ff";
const RED = "#9e2716";

function Svg({ vb, className, children }: { vb: string; className?: string; children: ReactNode }) {
  return (
    <svg viewBox={vb} className={className} aria-hidden focusable="false" preserveAspectRatio="xMidYMid meet">
      {children}
    </svg>
  );
}

/** Four-point comic star. */
function Star4({ x, y, r, fill = POW, sw = 4 }: { x: number; y: number; r: number; fill?: string; sw?: number }) {
  const k = r * 0.28;
  const d = `M${x} ${y - r}L${x + k} ${y - k}L${x + r} ${y}L${x + k} ${y + k}L${x} ${y + r}L${x - k} ${y + k}L${x - r} ${y}L${x - k} ${y - k}Z`;
  return <path d={d} fill={fill} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />;
}

/** Person-on-a-card glyph used on the ID illustrations. */
function Person({ x, y, s, fill = PURPLE }: { x: number; y: number; s: number; fill?: string }) {
  return (
    <g fill={fill} stroke={INK} strokeWidth={3}>
      <circle cx={x} cy={y} r={s * 0.36} />
      <path d={`M${x - s * 0.72} ${y + s * 1.2}Q${x - s * 0.72} ${y + s * 0.5} ${x} ${y + s * 0.5}Q${x + s * 0.72} ${y + s * 0.5} ${x + s * 0.72} ${y + s * 1.2}Z`} />
    </g>
  );
}

// ── Page 1 ──────────────────────────────────────────────────────────────
export function IdDeskArt({ className }: { className?: string }) {
  return (
    <Svg vb="0 0 260 190" className={className}>
      <path d="M0 150L260 40V70L0 180Z" fill={ORANGE} opacity=".9" />
      <path d="M0 40L60 52V60L0 50ZM200 150L260 120V136L210 160Z" fill={ORANGE} />
      <rect x="40" y="30" width="180" height="130" fill={CREAM} stroke={INK} strokeWidth="4" />
      <rect x="40" y="30" width="180" height="22" fill={POW} stroke={INK} strokeWidth="4" />
      <Person x={85} y={88} s={30} />
      <g stroke={INK} strokeWidth="5" strokeLinecap="round">
        <path d="M130 80H196M130 98H186M130 116H196M130 134H170" />
      </g>
    </Svg>
  );
}

export function IdTiltArt({ className }: { className?: string }) {
  return (
    <Svg vb="0 0 260 190" className={className}>
      <path d="M8 34L232 6L252 150L22 176Z" fill={POW} />
      <path d="M30 168L210 150" stroke={RED} strokeWidth="4" />
      <path d="M40 176L190 162" stroke={ORANGE} strokeWidth="3" />
      <g transform="rotate(-9 130 92)">
        <rect x="42" y="36" width="182" height="112" fill={CREAM} stroke={INK} strokeWidth="5" />
        <rect x="60" y="58" width="58" height="66" fill={PURPLE} stroke={INK} strokeWidth="4" />
        <Person x={89} y={80} s={20} fill="#fff" />
        <g stroke={INK} strokeWidth="5" strokeLinecap="round">
          <path d="M138 74H204M138 92H196M138 110H180" />
        </g>
      </g>
    </Svg>
  );
}

// ── Page 2 ──────────────────────────────────────────────────────────────
export function CodeWindowArt({ className }: { className?: string }) {
  return (
    <Svg vb="0 0 260 190" className={className}>
      <path d="M0 150L260 26V50L0 176Z" fill={LILAC} opacity=".75" />
      <path d="M0 20L50 30V38L0 28Z" fill={LILAC} opacity=".75" />
      <rect x="40" y="34" width="168" height="124" fill={CREAM} stroke={INK} strokeWidth="4" />
      <rect x="40" y="34" width="168" height="20" fill={CREAM} stroke={INK} strokeWidth="4" />
      <g fill="none" stroke={INK} strokeWidth="7" strokeLinecap="round" strokeLinejoin="round">
        <path d="M96 84L72 106L96 128" />
        <path d="M134 78L116 136" />
        <path d="M154 84L178 106L154 128" />
      </g>
      <Star4 x={204} y={108} r={38} />
    </Svg>
  );
}

export function WorkbenchArt({ className }: { className?: string }) {
  return (
    <Svg vb="0 0 900 230" className={className}>
      <defs>
        <pattern id="wb-dots" width="14" height="14" patternUnits="userSpaceOnUse">
          <circle cx="7" cy="7" r="2.4" fill="#7da2ff" opacity=".7" />
        </pattern>
      </defs>
      <rect width="900" height="230" fill="#e7edff" />
      <path d="M0 90L900 0V40L0 150Z" fill="#a9c2ff" opacity=".9" />
      <path d="M540 230L900 70V230Z" fill="#a9c2ff" opacity=".7" />
      <rect x="0" y="0" width="230" height="150" fill="url(#wb-dots)" opacity=".7" />
      <path d="M0 230L120 150L900 136V230Z" fill={POW} stroke={INK} strokeWidth="4" />
      <g stroke={RED} strokeWidth="4" opacity=".7">
        <path d="M60 140L220 106M80 160L240 128M40 178L200 150" />
      </g>
      <path d="M380 210L640 206L620 220L360 224Z" fill={ORANGE} opacity=".5" />
      {/* Laptop */}
      <path d="M330 194L640 190L700 226L276 230Z" fill={CREAM} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      <path d="M420 206L590 204L604 216L410 218Z" fill={POW} stroke={INK} strokeWidth="3" />
      <rect x="350" y="40" width="270" height="152" fill={CREAM} stroke={INK} strokeWidth="5" transform="rotate(-2 485 116)" />
      <rect x="366" y="54" width="238" height="124" fill={BLUE} stroke={INK} strokeWidth="4" transform="rotate(-2 485 116)" />
      <g fill="none" stroke={CREAM} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" transform="rotate(-2 485 116)">
        <path d="M446 88L414 116L446 144" />
        <path d="M500 78L478 154" />
        <path d="M528 88L560 116L528 144" />
      </g>
      <Star4 x={672} y={126} r={42} />
      <Star4 x={846} y={66} r={30} />
      {/* Wrench */}
      <g transform="rotate(42 770 140)">
        <rect x="756" y="120" width="28" height="96" rx="6" fill={CREAM} stroke={INK} strokeWidth="5" />
        <path d="M740 84a34 34 0 1 0 60 0l-14 12h-32Z" fill={CREAM} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      </g>
      <path d="M800 160c40-16 82 4 70 32c-12 26-70 30-84 6" fill="none" stroke={RED} strokeWidth="5" strokeLinecap="round" />
      <path d="M760 210L880 196" stroke={ORANGE} strokeWidth="3" opacity=".7" />
    </Svg>
  );
}

// ── Page 3 ──────────────────────────────────────────────────────────────
export function SparkArt({ className }: { className?: string }) {
  return (
    <Svg vb="0 0 240 180" className={className}>
      <path d="M0 150L240 40V64L0 176Z" fill={ORANGE} opacity=".85" />
      <path d="M0 30L50 40V48L0 38ZM170 120L230 100V112L180 132Z" fill={ORANGE} />
      <path d="M100 18L118 76L176 94L118 112L100 172L82 112L24 94L82 76Z" fill={POW} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
      <path d="M100 52V136M60 94H140" stroke={INK} strokeWidth="3" />
      <Star4 x={170} y={52} r={22} fill="#fff" />
    </Svg>
  );
}

export function MagnifierArt({ className }: { className?: string }) {
  return (
    <Svg vb="0 0 240 180" className={className}>
      <path d="M10 170L240 40V70L40 180Z" fill="#9a6ff0" opacity=".9" />
      <path d="M0 50L50 56V64L0 58ZM190 40L236 20V34L200 50Z" fill="#9a6ff0" />
      <path d="M140 116L196 168" stroke={INK} strokeWidth="22" strokeLinecap="round" />
      <path d="M140 116L196 168" stroke={POW} strokeWidth="12" strokeLinecap="round" />
      <circle cx="104" cy="80" r="56" fill="#fff" stroke={INK} strokeWidth="6" />
      <path d="M78 80L98 100L134 62" fill="none" stroke={BLUE} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}

export function CubeArt({ className }: { className?: string }) {
  return (
    <Svg vb="0 0 240 180" className={className}>
      <path d="M0 160L240 50V76L0 180Z" fill="#b75b66" opacity=".85" />
      <path d="M0 40L60 50V58L0 48ZM180 140L236 120V132L190 152Z" fill="#b75b66" />
      <g stroke={INK} strokeWidth="5" strokeLinejoin="round">
        <path d="M120 20L182 52L120 84L58 52Z" fill={POW} />
        <path d="M58 52L120 84V160L58 128Z" fill={POW} />
        <path d="M182 52L120 84V160L182 128Z" fill={POW} />
      </g>
      <g stroke={INK} strokeWidth="4" strokeLinecap="round">
        <path d="M82 104L98 112M146 100L164 90" />
      </g>
    </Svg>
  );
}

// ── Page 4 ──────────────────────────────────────────────────────────────
export function MapArt({ className }: { className?: string }) {
  return (
    <Svg vb="0 0 260 190" className={className}>
      <path d="M0 150L260 50V78L0 178Z" fill={ORANGE} opacity=".85" />
      <path d="M0 30L50 40V48L0 38ZM200 26L256 10V24L210 40Z" fill={ORANGE} />
      <g stroke={INK} strokeWidth="5" strokeLinejoin="round">
        <path d="M52 44L100 28V160L52 176Z" fill={CREAM} />
        <path d="M100 28L156 44V176L100 160Z" fill="#fff" />
        <path d="M156 44L206 28V160L156 176Z" fill={CREAM} />
      </g>
      <path d="M68 136C90 100 110 150 132 112S170 96 176 80" fill="none" stroke={RED} strokeWidth="5" strokeDasharray="8 8" strokeLinecap="round" />
      <path d="M180 42a20 20 0 0 1 20 20c0 16-20 34-20 34s-20-18-20-34a20 20 0 0 1 20-20Z" fill={PURPLE} stroke={INK} strokeWidth="4" />
    </Svg>
  );
}

export function CrateArt({ className }: { className?: string }) {
  return (
    <Svg vb="0 0 260 230" className={className}>
      <Krackle x={0} y={30} w={260} />
      <g opacity=".75">
        <path d="M40 104L190 86L236 108L80 130Z" fill="#d9ccff" />
        <path d="M40 104L80 130V214L40 188Z" fill="#b9a6f5" />
        <path d="M80 130L236 108V194L80 214Z" fill="#cbbaff" />
      </g>
      <Star4 x={80} y={168} r={28} />
      <path d="M100 186c24 18 54 18 78-4" fill="none" stroke={RED} strokeWidth="5" strokeDasharray="10 8" strokeLinecap="round" />
      <g transform="rotate(-38 210 150)">
        <rect x="170" y="128" width="84" height="40" fill="#fff" stroke={INK} strokeWidth="4" />
        <path d="M186 136V160M198 136V160M210 136V160" stroke={BLUE} strokeWidth="5" />
      </g>
      <g fill={INK}>
        <circle cx="30" cy="170" r="16" opacity=".85" />
        <circle cx="14" cy="200" r="9" />
        <circle cx="56" cy="210" r="7" />
      </g>
    </Svg>
  );
}

/** Purple/blue krackle streak with ink blobs and sparkles (the Figma's energy streak). */
export function Krackle({ x = 0, y = 0, w = 260 }: { x?: number; y?: number; w?: number }) {
  const s = w / 260;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <g fill={INK}>
        <circle cx="70" cy="40" r="14" />
        <circle cx="94" cy="30" r="10" />
        <circle cx="120" cy="22" r="13" />
        <circle cx="150" cy="30" r="9" />
        <circle cx="60" cy="64" r="8" />
        <circle cx="196" cy="54" r="7" />
        <circle cx="40" cy="52" r="5" />
        <circle cx="216" cy="26" r="5" />
      </g>
      <path d="M0 62L40 52L62 60L96 40L120 48L150 32L170 40L200 26L240 30L214 42L188 50L160 54L132 66L104 62L78 74L50 70L20 76Z" fill="#7b3ff2" />
      <path d="M14 66L52 60L82 52L110 50L140 42L176 36L214 32L176 46L140 54L112 58L84 64L50 68Z" fill={BLUE} />
      <g fill="#fff">
        <path d="M58 52l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" />
        <path d="M150 22l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
        <path d="M196 40l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" />
      </g>
    </g>
  );
}

export function KrackleArt({ className }: { className?: string }) {
  return (
    <Svg vb="0 0 260 110" className={className}>
      <Krackle y={10} />
    </Svg>
  );
}

/** 24-point burst behind the cover portal, with a red offset shadow. */
export function CoverBurst({ className, children }: { className?: string; children?: ReactNode }) {
  const pts: string[] = [];
  const n = 24;
  for (let i = 0; i < n * 2; i++) {
    const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2;
    const r = i % 2 ? 0.8 + ((i * 7) % 5) * 0.012 : 1;
    pts.push(`${(200 + Math.cos(a) * 196 * r).toFixed(1)},${(200 + Math.sin(a) * 196 * r).toFixed(1)}`);
  }
  const poly = pts.join(" ");
  return (
    <div className={className}>
      <svg viewBox="-10 -10 430 430" aria-hidden focusable="false">
        <polygon points={poly} fill={RED} stroke={INK} strokeWidth="6" transform="translate(16 14)" />
        <polygon points={poly} fill={POW} stroke={INK} strokeWidth="6" />
      </svg>
      {children}
    </div>
  );
}

/** Bottom-right "turn the page" corner on the last page. */
export function ReturnCorner({ className }: { className?: string }) {
  return (
    <Svg vb="0 0 80 80" className={className}>
      <path d="M80 0V80H0Z" fill={POW} stroke={INK} strokeWidth="3" />
      <path d="M62 34V56H40M40 56l8-8M40 56l8 8" fill="none" stroke={INK} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
}
