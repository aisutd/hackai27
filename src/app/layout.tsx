import type { Metadata, Viewport } from "next";
import {
  Anton,
  Archivo_Black,
  DM_Serif_Display,
  Londrina_Solid,
  Permanent_Marker,
  Press_Start_2P,
  Rock_Salt,
  Rubik_Doodle_Shadow,
  Saira_Semi_Condensed,
  Shantell_Sans,
  Space_Mono,
} from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { PortalJumpProvider } from "@/components/PortalJump";
import "./globals.css";

const londrina = Londrina_Solid({ variable: "--font-londrina", weight: "900", subsets: ["latin"] });
const saira = Saira_Semi_Condensed({ variable: "--font-saira", weight: ["500", "600", "700"], subsets: ["latin"] });
const pressStart = Press_Start_2P({ variable: "--font-pixel", weight: "400", subsets: ["latin"] });
const dmSerif = DM_Serif_Display({ variable: "--font-dmserif", weight: "400", subsets: ["latin"] });
const anton = Anton({ variable: "--font-anton", weight: "400", subsets: ["latin"] });
const archivo = Archivo_Black({ variable: "--font-archivo", weight: "400", subsets: ["latin"] });
const spaceMono = Space_Mono({ variable: "--font-mono", weight: ["400", "700"], subsets: ["latin"] });
// Accent faces are used sparingly, so they are not preloaded.
const rubikDoodle = Rubik_Doodle_Shadow({ variable: "--font-doodle", weight: "400", subsets: ["latin"], preload: false });
const rockSalt = Rock_Salt({ variable: "--font-hand", weight: "400", subsets: ["latin"], preload: false });
const shantell = Shantell_Sans({ variable: "--font-comic", weight: ["600", "800"], subsets: ["latin"], preload: false });
const marker = Permanent_Marker({ variable: "--font-marker", weight: "400", subsets: ["latin"], preload: false });

const fontVars = [
  londrina, saira, pressStart, dmSerif, anton, archivo, spaceMono, rubikDoodle, rockSalt, shantell, marker,
]
  .map((f) => f.variable)
  .join(" ");

export const metadata: Metadata = {
  title: "HackAI 2027",
  description:
    "HackAI 2027: the UTD AIS hackathon. 20 Feb 2027, ECSW, UT Dallas. The multiverse is leaking. Every universe needs a hero.",
};

export const viewport: Viewport = {
  themeColor: "#07060b",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    // `js` is added before paint so ink-reveal elements only start hidden when JS can reveal them.
    <html lang="en" className={fontVars} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body>
        <PortalJumpProvider>{children}</PortalJumpProvider>
        <Analytics />
      </body>
    </html>
  );
}
