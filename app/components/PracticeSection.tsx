"use client";

import { useState } from "react";
import { capabilities, projects, studio } from "../data/projects";

export function PracticeSection() {
  const [openId, setOpenId] = useState<string | null>(capabilities[0].id);

  return (
    <section
      id="practice"
      className="section practice"
      aria-labelledby="practice-title"
    >
      <div className="practice-intro">
        <h2 id="practice-title" className="section-title">
          How we work
        </h2>
        <p className="practice-lead">
          Orbit is a studio of four. We take on six projects a year and stay
          with each one from the first workshop to the files that ship.
        </p>
        <dl className="practice-facts">
          <div>
            <dt>Founded</dt>
            <dd>{studio.founded}</dd>
          </div>
          <div>
            <dt>Projects shown</dt>
            <dd>{projects.length}</dd>
          </div>
          <div>
            <dt>Team</dt>
            <dd>4 designers</dd>
          </div>
          <div>
            <dt>Reply time</dt>
            <dd>2 working days</dd>
          </div>
        </dl>
      </div>

      <div className="capabilities">
        {capabilities.map((capability) => {
          const isOpen = openId === capability.id;
          const buttonId = `capability-${capability.id}-button`;
          const panelId = `capability-${capability.id}-panel`;
          return (
            <div className="capability" key={capability.id} data-open={isOpen}>
              <h3 className="capability-heading">
                <button
                  id={buttonId}
                  type="button"
                  className="capability-toggle"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : capability.id)}
                >
                  {capability.title}
                  <span className="capability-sign" aria-hidden="true" />
                </button>
              </h3>
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                className="capability-panel"
                hidden={!isOpen}
              >
                <p>{capability.text}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
