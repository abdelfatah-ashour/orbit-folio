"use client";

import { useRef, useState } from "react";
import {
  disciplineNotes,
  disciplines,
  projects,
  type Discipline,
} from "../data/projects";
import { ProjectCover } from "./ProjectCover";
import { GridIcon, ListIcon } from "./icons";

type Filter = "All" | Discipline;
type View = "grid" | "list";

const filterOptions: Filter[] = ["All", ...disciplines];

function countFor(filter: Filter) {
  return filter === "All"
    ? projects.length
    : projects.filter((project) => project.discipline === filter).length;
}

export function WorkIndex({ onOpen }: { onOpen: (index: number) => void }) {
  const [filter, setFilter] = useState<Filter>("All");
  const [view, setView] = useState<View>("grid");
  const allButton = useRef<HTMLButtonElement>(null);

  const visible = projects
    .map((project, index) => ({ project, index }))
    .filter(({ project }) => filter === "All" || project.discipline === filter);

  const summary =
    filter === "All"
      ? `Showing all ${projects.length} projects`
      : `Showing ${visible.length} of ${projects.length} projects`;

  function showAll() {
    setFilter("All");
    allButton.current?.focus();
  }

  return (
    <section id="work" className="section work" aria-labelledby="work-title">
      <div className="section-head">
        <h2 id="work-title" className="section-title">
          Index of work
        </h2>
        <p className="section-intro">
          Nineteen projects for clients we made up and problems we didn’t. Filter
          by discipline, switch to a list, open anything for the full brief.
        </p>
      </div>

      <div className="work-toolbar">
        <div
          className="filter-group"
          role="group"
          aria-label="Filter by discipline"
        >
          {filterOptions.map((option) => (
            <button
              key={option}
              ref={option === "All" ? allButton : undefined}
              type="button"
              className="chip"
              aria-pressed={filter === option}
              onClick={() => setFilter(option)}
            >
              {option}
              <span className="chip-count">{countFor(option)}</span>
            </button>
          ))}
        </div>
        <div className="view-toggle" role="group" aria-label="Layout">
          <button
            type="button"
            className="icon-button"
            aria-label="Grid view"
            aria-pressed={view === "grid"}
            onClick={() => setView("grid")}
          >
            <GridIcon />
          </button>
          <button
            type="button"
            className="icon-button"
            aria-label="List view"
            aria-pressed={view === "list"}
            onClick={() => setView("list")}
          >
            <ListIcon />
          </button>
        </div>
      </div>

      <p className="work-summary" aria-live="polite">
        {summary}
      </p>

      <ul className="work-list" aria-label="Project index" data-view={view}>
        {visible.map(({ project, index }) => (
          <li key={project.id} className="work-card">
            <div className="work-card-cover">
              <ProjectCover project={project} />
            </div>
            <div className="work-card-body">
              <h3 className="work-card-name">
                <button
                  type="button"
                  className="work-card-open"
                  onClick={() => onOpen(index)}
                >
                  {project.name}
                </button>
              </h3>
              <p className="work-card-client">{project.client}</p>
              <p className="work-card-discipline">{project.discipline}</p>
              <p className="work-card-year">{project.year}</p>
            </div>
          </li>
        ))}
      </ul>

      {visible.length === 0 && filter !== "All" && (
        <div className="empty-state">
          <p className="empty-state-title">
            No {filter.toLowerCase()} projects yet.
          </p>
          {disciplineNotes[filter] && (
            <p className="empty-state-note">{disciplineNotes[filter]}</p>
          )}
          <button type="button" className="action-button" onClick={showAll}>
            Show all work
          </button>
        </div>
      )}
    </section>
  );
}
