"use client";

import { useState } from "react";
import { FAQS } from "@/data/site";
import { Art } from "./Art";
import { RansomHeading } from "./RansomHeading";

export function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="sec" data-nexus="07" aria-labelledby="faq-h">
      <div className="sec-head">
        <p className="caption caption--verse">But lurking in the shadows…</p>
      </div>

      <div className="faq panel halftone" data-panel>
        <span className="flag flag--ink pixel">EARTH-666 · VILLAIN INTERROGATION</span>
        <RansomHeading id="faq-h" text="ANY QUESTIONS?" />
        <p className="faq-sub hand">He has questions. Our hero has answers.</p>

        <div className="faq-layout">
          {/* Static WANTED poster (not sticky). */}
          <aside className="wanted" aria-label="Wanted: Dr. Deadline">
            <div className="wanted-bar pixel">
              <span>EARTH-666</span>
              <span className="wanted-flag">WANTED</span>
            </div>
            <div className="wanted-body">
              {/* Villain art not supplied yet. */}
              <div className="wanted-photo">Dr. Deadline art</div>
              <span className="wanted-name display">DR. DEADLINE</span>
            </div>
          </aside>

          <ul className="faq-list">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              return (
                <li key={f.q} className={`faq-item ${isOpen ? "is-open" : ""}`}>
                  <button
                    type="button"
                    className="faq-q"
                    aria-expanded={isOpen}
                    aria-controls={`faq-a-${i}`}
                    id={`faq-q-${i}`}
                    onClick={() => setOpen(isOpen ? -1 : i)}
                  >
                    <span className="faq-who pixel">DR. DEADLINE DEMANDS:</span>
                    <span className="faq-q-text display">{f.q}</span>
                    <span className="faq-sign display" aria-hidden>
                      {isOpen ? "−" : "+"}
                    </span>
                  </button>
                  <div id={`faq-a-${i}`} role="region" aria-labelledby={`faq-q-${i}`} className="faq-a" hidden={!isOpen}>
                    <div className="faq-a-bubble">
                      <span className="faq-who pixel">THE HERO (YOU)</span>
                      <p>{f.a}</p>
                    </div>
                    <span className="faq-avatar" aria-hidden>
                      <Art name="Portal5" />
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
