"use client";

import { useState } from "react";
import { projects } from "../data/projects";
import { ProjectCover } from "./ProjectCover";

const arrangements = ["scatter", "stack", "line"] as const;

/** Indices into `projects` shown on the lab canvas. */
const labPicks = [6, 9, 12, 0, 4];

export function LabCanvas({ onOpen }: { onOpen: (index: number) => void }) {
  const [arrangement, setArrangement] = useState(0);
  const name = arrangements[arrangement];

  return (
    <section id="lab" className="section lab" aria-labelledby="lab-title">
      <div className="section-head">
        <h2 id="lab-title" className="section-title">
          Lab
        </h2>
        <div className="lab-actions">
          <p className="section-intro">
            Five covers from the index, loose on a table. Rearrange them, then
            open whichever catches your eye.
          </p>
          <button
            type="button"
            className="action-button"
            onClick={() => setArrangement((arrangement + 1) % arrangements.length)}
          >
            Rearrange the lab
          </button>
          <p className="lab-caption" aria-live="polite">
            Arrangement {arrangement + 1} of {arrangements.length}: {name}
          </p>
        </div>
      </div>

      <div
        className="lab-canvas"
        role="group"
        aria-label="Lab canvas"
        data-arrangement={name}
      >
        {labPicks.map((projectIndex, slot) => {
          const project = projects[projectIndex];
          return (
            <button
              key={project.id}
              type="button"
              className="lab-card"
              data-slot={slot}
              aria-label={`Open ${project.name} from the lab`}
              onClick={() => onOpen(projectIndex)}
            >
              <ProjectCover project={project} bare />
              <span className="lab-card-name" aria-hidden="true">
                {project.name}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
