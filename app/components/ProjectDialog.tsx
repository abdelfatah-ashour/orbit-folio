"use client";

import { useEffect, useRef } from "react";
import { padPosition, projects, type Project } from "../data/projects";
import { ProjectCover } from "./ProjectCover";
import { ArrowIcon } from "./icons";

type ProjectDialogProps = {
  project: Project;
  position: number;
  onClose: () => void;
  onNext: () => void;
};

/**
 * Modal project sheet built on the native <dialog>: showModal() makes the
 * rest of the page inert, Escape fires `cancel`, and the parent restores
 * focus to whatever opened it.
 */
export function ProjectDialog({
  project,
  position,
  onClose,
  onNext,
}: ProjectDialogProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = dialog.current;
    if (node && !node.open) node.showModal();
    return () => {
      if (node?.open) node.close();
    };
  }, []);

  useEffect(() => {
    body.current?.scrollTo({ top: 0 });
  }, [project.id]);

  const nextProject = projects[(position + 1) % projects.length];

  return (
    <dialog
      ref={dialog}
      className="project-dialog"
      aria-modal="true"
      aria-labelledby="project-dialog-title"
      data-lenis-prevent
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        // A click on the backdrop lands on the <dialog> element itself.
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div className="dialog-sheet" ref={body}>
        <div className="dialog-bar">
          <p className="dialog-position">
            {padPosition(position + 1)} / {padPosition(projects.length)}
          </p>
          <button type="button" className="text-button" onClick={onClose}>
            Close project
          </button>
        </div>

        <h2 id="project-dialog-title" className="dialog-title">
          {project.name}
        </h2>

        <div className="dialog-cover">
          <ProjectCover
            project={project}
            label={`Generated cover for ${project.name}`}
          />
        </div>

        <div className="dialog-details">
          <p className="dialog-summary">{project.summary}</p>
          <dl className="dialog-facts">
            <div>
              <dt>Client</dt>
              <dd>{project.client}</dd>
            </div>
            <div>
              <dt>Discipline</dt>
              <dd>{project.discipline}</dd>
            </div>
            <div>
              <dt>Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>Year</dt>
              <dd>{project.year}</dd>
            </div>
          </dl>
        </div>

        <button type="button" className="dialog-next" onClick={onNext}>
          <span className="dialog-next-label">Next project</span>
          <span className="dialog-next-name" aria-hidden="true">
            {nextProject.name}
          </span>
          <ArrowIcon />
        </button>
      </div>
    </dialog>
  );
}
