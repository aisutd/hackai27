import { EVENT, LINKS } from "@/data/site";
import { FINAL, PRIORITY } from "@/lib/deadlines";
import { Art } from "./Art";
import { ApplyLink } from "./PortalJump";
import { RansomHeading } from "./RansomHeading";

export function Apply() {
  return (
    <section id="apply" className="apply" data-nexus="09" aria-labelledby="apply-h">
      <Art name="Portal4" className="apply-portal" />
      <p className="caption caption--pow apply-back">Back on Earth…</p>
      <RansomHeading id="apply-h" text="THE MULTIVERSE NEEDS YOU" className="apply-h" />
      <ApplyLink href={LINKS.apply} className="btn btn--primary btn--xl apply-cta">
        APPLY NOW →
      </ApplyLink>
      <ul className="apply-due">
        <li>
          <span className="pixel">PRIORITY DEADLINE</span>
          <b className="display">{PRIORITY.long}</b>
        </li>
        <li>
          <span className="pixel">APPLICATIONS CLOSE</span>
          <b className="display">{FINAL.long}</b>
        </li>
      </ul>
      <p className="apply-when pixel">
        HACKAI {EVENT.year} · {EVENT.dates} · {EVENT.where} · FREE
      </p>
    </section>
  );
}
