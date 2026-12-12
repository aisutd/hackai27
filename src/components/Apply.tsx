import { LINKS } from "@/data/site";
import { Art } from "./Art";
import { ApplyLink } from "./PortalJump";
import { RansomHeading } from "./RansomHeading";

export function Apply() {
  return (
    <section id="apply" className="apply" data-nexus="08" aria-labelledby="apply-h">
      <Art name="Portal4" className="apply-portal" />
      <p className="apply-back hand">back on earth…</p>
      <RansomHeading id="apply-h" text="THE MULTIVERSE NEEDS YOU" className="apply-h" />
      <ApplyLink href={LINKS.apply} className="apply-cta display">
        APPLY NOW →
      </ApplyLink>
      <p className="apply-note hand">← apply before the timeline collapses</p>
    </section>
  );
}
