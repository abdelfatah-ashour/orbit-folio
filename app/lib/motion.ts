"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia(REDUCED_MOTION_QUERY).matches
  );
}

/** Pointer tilt only makes sense with a fine hover pointer on wide screens. */
export function canTilt() {
  return (
    !prefersReducedMotion() &&
    window.innerWidth > 900 &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
  );
}

let activeScroller: Lenis | null = null;

/** Pause smooth scrolling while a modal is open. */
export function lockScroll(locked: boolean) {
  if (activeScroller) {
    if (locked) activeScroller.stop();
    else activeScroller.start();
  }
  document.documentElement.style.overflow = locked ? "hidden" : "";
}

/** Lenis smooth scrolling, skipped entirely when reduced motion is requested. */
export function useSmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ anchors: true, duration: 0.9 });
    activeScroller = lenis;
    let frame = 0;
    const tick = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      if (activeScroller === lenis) activeScroller = null;
    };
  }, []);
}
