import { existsSync } from "node:fs";
import { join } from "node:path";
import type { ReactNode } from "react";
import { AIS_LOGO } from "@/data/site";
import { Backdrop } from "./Backdrop";
import { Effects } from "./Effects";
import { Footer } from "./Footer";
import { RoleNav } from "./RoleNav";

// Checked at build time, so dropping the file into /public is all it takes.
const hasAisLogo = existsSync(join(process.cwd(), "public", AIS_LOGO));

/** Nav + space backdrop + footer around every page. */
export async function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="site">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <RoleNav aisLogo={hasAisLogo ? AIS_LOGO : null} />
      <Backdrop />
      <main className="site-main" id="main">
        {children}
      </main>
      <Footer />
      <Effects />
    </div>
  );
}
