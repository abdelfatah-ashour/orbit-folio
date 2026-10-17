"use client";

import { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { padPosition, projects } from "../data/projects";
import { canTilt, prefersReducedMotion } from "../lib/motion";
import { ProjectCover } from "./ProjectCover";
import { ArrowIcon } from "./icons";

const COUNT = projects.length;
const INTRO_TURN = -5;

type OrbitSlot = {
  x: number;
  y: number;
  scale: number;
  shade: number;
  layer: number;
};

/** Where tile `index` sits on the orbit when the orbit has turned to `turn`. */
export function orbitSlot(index: number, turn: number): OrbitSlot {
  let offset = (((index - turn) % COUNT) + COUNT) % COUNT;
  if (offset > COUNT / 2) offset -= COUNT;
  const angle = (offset / COUNT) * Math.PI * 2;
  const distance = Math.abs(offset);
  return {
    x: Math.sin(angle),
    y: Math.cos(angle),
    scale: 0.34 + 0.66 * Math.exp(-distance * 0.9),
    shade: Math.min(0.78, distance * 0.13),
    layer: Math.round(100 - distance * 5),
  };
}

function slotStyle(slot: OrbitSlot) {
  return {
    "--x": slot.x.toFixed(4),
    "--y": slot.y.toFixed(4),
    "--s": slot.scale.toFixed(4),
    "--shade": slot.shade.toFixed(3),
    zIndex: slot.layer,
  } as React.CSSProperties;
}

/** Shortest signed distance on the ring from `from` to `to`. */
function ringDelta(from: number, to: number) {
  let delta = (((to - from) % COUNT) + COUNT) % COUNT;
  if (delta > COUNT / 2) delta -= COUNT;
  return delta;
}

type OrbitBrowserProps = {
  selected: number;
  onSelect: (index: number) => void;
  onOpen: (index: number) => void;
};

export function OrbitBrowser({ selected, onSelect, onOpen }: OrbitBrowserProps) {
  const root = useRef<HTMLElement>(null);
  const tiles = useRef<Array<HTMLButtonElement | null>>([]);
  const turn = useRef({ value: 0 });
  const hasMounted = useRef(false);
  const project = projects[selected];

  const place = useCallback((value: number) => {
    tiles.current.forEach((tile, index) => {
      if (!tile) return;
      const slot = orbitSlot(index, value);
      tile.style.setProperty("--x", slot.x.toFixed(4));
      tile.style.setProperty("--y", slot.y.toFixed(4));
      tile.style.setProperty("--s", slot.scale.toFixed(4));
      tile.style.setProperty("--shade", slot.shade.toFixed(3));
      tile.style.zIndex = String(slot.layer);
    });
  }, []);

  // One orchestrated intro: the orbit spins into place while the rings open.
  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const proxy = turn.current;
    const ctx = gsap.context(() => {
      proxy.value = INTRO_TURN;
      place(proxy.value);
      gsap
        .timeline()
        .from(
          ".orbit-ring",
          { scale: 0.6, opacity: 0, duration: 1.4, ease: "expo.out", stagger: 0.1 },
          0,
        )
        .from(
          ".orbit-tile",
          { opacity: 0, duration: 0.8, stagger: 0.025, ease: "power2.out" },
          0.05,
        )
        .to(
          proxy,
          {
            value: 0,
            duration: 1.6,
            ease: "expo.out",
            onUpdate: () => place(proxy.value),
          },
          0,
        );
    }, root);
    return () => {
      ctx.revert();
      gsap.killTweensOf(proxy);
      proxy.value = 0;
      place(0);
    };
  }, [place]);

  // Turn the orbit to the selected project along the shortest path.
  useEffect(() => {
    if (!hasMounted.current) {
      hasMounted.current = true;
      return;
    }
    const proxy = turn.current;
    const target = proxy.value + ringDelta(proxy.value, selected);
    if (prefersReducedMotion()) {
      gsap.killTweensOf(proxy);
      proxy.value = target;
      place(target);
      return;
    }
    gsap.to(proxy, {
      value: target,
      duration: 0.9,
      ease: "expo.out",
      overwrite: true,
      onUpdate: () => place(proxy.value),
    });
  }, [selected, place]);

  function tilt(event: React.PointerEvent<HTMLDivElement>) {
    if (!canTilt()) return;
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    gsap.to(event.currentTarget, {
      rotationY: px * 16,
      rotationX: -py * 12,
      duration: 0.8,
      ease: "power3.out",
      overwrite: "auto",
    });
  }

  function resetTilt(event: React.PointerEvent<HTMLDivElement>) {
    const plane = event.currentTarget;
    gsap.to(plane, {
      rotationX: 0,
      rotationY: 0,
      duration: prefersReducedMotion() ? 0 : 0.9,
      ease: "power3.out",
      overwrite: "auto",
      onComplete: () => {
        gsap.set(plane, { clearProps: "transform" });
      },
    });
  }

  const step = (direction: 1 | -1) =>
    onSelect((selected + direction + COUNT) % COUNT);

  return (
    <section id="top" className="hero" ref={root} aria-labelledby="hero-title">
      <h1 id="hero-title" className="hero-title">
        Orbit is a design studio for identities, products and places.
      </h1>

      <div className="orbit-stage">
        <div
          className="orbit"
          role="group"
          aria-label="Project orbit"
          onPointerMove={tilt}
          onPointerLeave={resetTilt}
        >
          <span className="orbit-ring orbit-ring--outer" aria-hidden="true" />
          <span className="orbit-ring orbit-ring--path" aria-hidden="true" />
          <span className="orbit-ring orbit-ring--inner" aria-hidden="true" />
          {projects.map((item, index) => {
            const isFront = index === selected;
            return (
              <button
                key={item.id}
                ref={(node) => {
                  tiles.current[index] = node;
                }}
                type="button"
                tabIndex={-1}
                className="orbit-tile"
                data-front={isFront || undefined}
                style={slotStyle(orbitSlot(index, 0))}
                aria-label={isFront ? `Open ${item.name} details` : `Show ${item.name}`}
                onClick={() => (isFront ? onOpen(index) : onSelect(index))}
              >
                <ProjectCover project={item} />
              </button>
            );
          })}
          <span className="orbit-marker" aria-hidden="true" />
        </div>
      </div>

      <div className="hero-panel">
        <section
          className="featured"
          aria-label="Featured project"
          aria-live="polite"
        >
          <p className="featured-counter">
            <span className="sr-only">Project </span>
            <span className="featured-position">{padPosition(selected + 1)}</span>
            <span aria-hidden="true"> / </span>
            <span className="sr-only"> of </span>
            {padPosition(COUNT)}
          </p>
          <h2 className="featured-name">{project.name}</h2>
          <dl className="featured-meta">
            <div>
              <dt>Client</dt>
              <dd>{project.client}</dd>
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
        </section>
        <div className="orbit-controls">
          <button
            type="button"
            className="icon-button"
            aria-label="Previous project"
            onClick={() => step(-1)}
          >
            <ArrowIcon direction="left" />
          </button>
          <button
            type="button"
            className="icon-button"
            aria-label="Next project"
            onClick={() => step(1)}
          >
            <ArrowIcon direction="right" />
          </button>
          <button
            type="button"
            className="action-button"
            onClick={() => onOpen(selected)}
          >
            Open project details
          </button>
        </div>
      </div>
    </section>
  );
}
