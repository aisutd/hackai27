import { EVENT, KIND_LABEL, LINKS, RELEASED, SCHEDULE, type ScheduleKind } from "@/data/site";
import { Art } from "./Art";
import { RansomHeading } from "./RansomHeading";

const DAYS = [
  { id: "sat", label: "SATURDAY · DAY 01", sheet: "SAT · FEB 27 · ALL TIMES CST" },
  { id: "sun", label: "SUNDAY · DAY 02", sheet: "SUN · FEB 28 · ALL TIMES CST" },
] as const;

const ICON: Record<ScheduleKind, string> = { m: "⚠", w: "∞", s: "✦", f: "◎" };

export function Schedule() {
  return (
    <section id="schedule" className="sec" data-nexus="07" aria-labelledby="schedule-h">
      <div className="sched panel" data-panel>
        <div className="sched-top">
          <div className="sched-title">
            <RansomHeading id="schedule-h" text="SCHEDULE" />
          </div>
          <div className="sched-side">
            <p className="sched-balloon" aria-hidden>
              <span>24 hrs to make a little noise.</span>
              <span className="pixel">GOOD LUCK // HACKERS</span>
            </p>
            {RELEASED.schedule && (
              <a href={LINKS.notion} className="hand-link hand-link--pow hand" target="_blank" rel="noopener noreferrer">
                full schedule on notion ↗
              </a>
            )}
          </div>
        </div>

        {RELEASED.schedule ? (
          <div className="sched-days">
            {DAYS.map((d) => (
              <section key={d.id} className="sheet" aria-labelledby={`day-${d.id}`}>
                <h3 id={`day-${d.id}`} className="sheet-day display">
                  {d.label}
                </h3>
                <div className="sheet-head pixel">
                  <span>{d.sheet}</span>
                  <span className="sheet-where">ECSW · UT DALLAS</span>
                </div>
                {SCHEDULE[d.id].length ? (
                  <ol className="sheet-list">
                    {SCHEDULE[d.id].map((r) => (
                      <li key={r.time + r.event} className="sheet-row">
                        <span className="sheet-time pixel">{r.time}</span>
                        <span className="sheet-what">
                          <span className="sheet-event display">{r.event}</span>
                          <span className="sheet-place">{r.where}</span>
                        </span>
                        <span className={`badge badge--${r.kind} pixel`}>
                          {ICON[r.kind]} {KIND_LABEL[r.kind]}
                        </span>
                      </li>
                    ))}
                  </ol>
                ) : (
                  <div className="sheet-empty">
                    <Art name="Portal3" className="sheet-portal" />
                    <span className="display">SUNDAY&apos;S TIMELINE IS STILL BEING INKED.</span>
                    <span className="hand">check back soon</span>
                  </div>
                )}
              </section>
            ))}
          </div>
        ) : (
          <div className="sheet sheet--soon">
            <div className="soon soon--paper soon--plain">
              <div className="soon-copy">
                <span className="soon-stamp pixel">STILL BEING INKED</span>
                <h3 className="soon-h display">SCHEDULE COMING SOON</h3>
                <p className="soon-p">
                  Workshops, meals and side quests for {EVENT.dates} will land here closer to the weekend.
                </p>
                <p className="soon-due pixel">{EVENT.where} · ALL TIMES CST</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
