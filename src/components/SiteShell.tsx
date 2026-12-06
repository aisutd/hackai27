import type { ReactNode } from "react";
import { Backdrop } from "./Backdrop";
import { Effects } from "./Effects";
import { Footer } from "./Footer";
import { Nav } from "./Nav";

/** Nav + space backdrop + footer around every page. */
export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="site">
      <Nav />
      <Backdrop />
      <main className="site-main" id="main">
        {children}
      </main>
      <Footer />
      <Effects />
    </div>
  );
}
