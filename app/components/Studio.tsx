"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { projects } from "../data/projects";
import { lockScroll, useSmoothScroll } from "../lib/motion";
import { ContactSection } from "./ContactSection";
import { LabCanvas } from "./LabCanvas";
import { OrbitBrowser } from "./OrbitBrowser";
import { PracticeSection } from "./PracticeSection";
import { ProjectDialog } from "./ProjectDialog";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { WorkIndex } from "./WorkIndex";

/** Client shell: owns the featured project, the open dialog and focus return. */
export function Studio() {
  useSmoothScroll();
  const [featured, setFeatured] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const returnFocus = useRef<HTMLElement | null>(null);
  const isOpen = openIndex !== null;

  const openProject = useCallback((index: number) => {
    if (document.activeElement instanceof HTMLElement) {
      returnFocus.current = document.activeElement;
    }
    setOpenIndex(index);
  }, []);

  const closeProject = useCallback(() => setOpenIndex(null), []);

  useEffect(() => {
    if (isOpen) {
      lockScroll(true);
      return () => lockScroll(false);
    }
    const target = returnFocus.current;
    returnFocus.current = null;
    target?.focus();
  }, [isOpen]);

  return (
    <>
      <a
        className="skip-link"
        href="#main"
        onClick={() => document.getElementById("main")?.focus()}
      >
        Skip to main content
      </a>
      <SiteHeader />
      <main id="main" tabIndex={-1}>
        <OrbitBrowser
          selected={featured}
          onSelect={setFeatured}
          onOpen={openProject}
        />
        <WorkIndex onOpen={openProject} />
        <PracticeSection />
        <LabCanvas onOpen={openProject} />
        <ContactSection />
      </main>
      <SiteFooter />
      {openIndex !== null && (
        <ProjectDialog
          project={projects[openIndex]}
          position={openIndex}
          onClose={closeProject}
          onNext={() => setOpenIndex((openIndex + 1) % projects.length)}
        />
      )}
    </>
  );
}
