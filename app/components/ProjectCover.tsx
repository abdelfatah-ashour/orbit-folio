import { useId, type ReactNode } from "react";
import type { Discipline, Project } from "../data/projects";
import { createRandom, hashString, mixHex, monogram, r2 } from "../lib/generative";

const W = 400;
const H = 300;
const GRAPHITE = "#18191c";
const FOG = "#eceee8";

type Palette = { base: string; deep: string; mid: string; soft: string };
type Random = () => number;

function identityMotif(rand: Random, p: Palette) {
  const cx = 150 + rand() * 120;
  const cy = 110 + rand() * 60;
  const rings = 5 + Math.floor(rand() * 3);
  const squash = 0.35 + rand() * 0.35;
  const tilt = -30 + rand() * 60;
  return (
    <g>
      {Array.from({ length: rings }, (_, i) => (
        <ellipse
          key={i}
          cx={r2(cx)}
          cy={r2(cy)}
          rx={36 + i * 26}
          ry={r2((36 + i * 26) * squash)}
          transform={`rotate(${r2(tilt)} ${r2(cx)} ${r2(cy)})`}
          fill="none"
          stroke={i === rings - 2 ? p.base : p.soft}
          strokeOpacity={i === rings - 2 ? 1 : 0.45}
          strokeWidth={i === rings - 2 ? 2 : 1}
        />
      ))}
      <circle cx={r2(cx)} cy={r2(cy)} r={26} fill={p.base} />
      <circle
        cx={r2(cx + Math.cos((tilt * Math.PI) / 180) * (36 + (rings - 2) * 26))}
        cy={r2(cy + Math.sin((tilt * Math.PI) / 180) * (36 + (rings - 2) * 26))}
        r={7}
        fill={FOG}
      />
    </g>
  );
}

function editorialMotif(rand: Random, p: Palette, letter: string) {
  const columns = 6;
  const gap = W / columns;
  const lines = 9 + Math.floor(rand() * 4);
  const tall = rand() > 0.5;
  return (
    <g>
      {Array.from({ length: columns - 1 }, (_, i) => (
        <line
          key={`c${i}`}
          x1={r2(gap * (i + 1))}
          x2={r2(gap * (i + 1))}
          y1={0}
          y2={H}
          stroke={p.soft}
          strokeOpacity={0.22}
        />
      ))}
      {Array.from({ length: lines }, (_, i) => {
        const y = 150 + i * 12;
        const start = gap * 3 + 12;
        const width = (gap * 3 - 36) * (0.55 + rand() * 0.45);
        return (
          <rect
            key={`l${i}`}
            x={r2(start)}
            y={y}
            width={r2(width)}
            height={4}
            fill={p.soft}
            opacity={0.55}
          />
        );
      })}
      <text
        x={18}
        y={tall ? 278 : 262}
        fill={p.base}
        className="cover-letter"
        fontSize={tall ? 300 : 250}
      >
        {letter}
      </text>
    </g>
  );
}

function productMotif(rand: Random, p: Palette) {
  const cols = 14;
  const rows = 10;
  const lit = new Set(
    Array.from({ length: 18 }, () => Math.floor(rand() * cols * rows)),
  );
  const bars = Array.from({ length: 5 }, () => 0.25 + rand() * 0.75);
  return (
    <g>
      {Array.from({ length: cols * rows }, (_, i) => (
        <circle
          key={i}
          cx={20 + (i % cols) * 28}
          cy={20 + Math.floor(i / cols) * 29}
          r={lit.has(i) ? 3.4 : 1.6}
          fill={lit.has(i) ? p.base : p.soft}
          opacity={lit.has(i) ? 1 : 0.35}
        />
      ))}
      <rect
        x={150}
        y={70}
        width={200}
        height={150}
        rx={12}
        fill={p.deep}
        stroke={p.base}
        strokeWidth={1.5}
      />
      {bars.map((value, i) => (
        <rect
          key={`b${i}`}
          x={172 + i * 34}
          y={r2(200 - value * 100)}
          width={20}
          height={r2(value * 100)}
          rx={3}
          fill={i === 2 ? p.base : p.soft}
          opacity={i === 2 ? 1 : 0.6}
        />
      ))}
    </g>
  );
}

function motionMotif(rand: Random, p: Palette) {
  const waves = 7;
  const frequency = 1.5 + rand() * 2;
  const amplitude = 18 + rand() * 22;
  return (
    <g fill="none">
      {Array.from({ length: waves }, (_, w) => {
        const phase = w * 0.45 + rand() * 0.3;
        const baseline = 70 + w * 26;
        let d = "";
        for (let x = -10; x <= W + 10; x += 10) {
          const y =
            baseline +
            Math.sin((x / W) * Math.PI * 2 * frequency + phase) *
              amplitude *
              (0.4 + w / waves);
          d += `${x === -10 ? "M" : "L"}${x} ${r2(y)} `;
        }
        const hero = w === 3;
        return (
          <path
            key={w}
            d={d.trim()}
            stroke={hero ? p.base : p.soft}
            strokeWidth={hero ? 3 : 1.2}
            strokeOpacity={hero ? 1 : 0.25 + (w / waves) * 0.4}
          />
        );
      })}
    </g>
  );
}

function spatialMotif(rand: Random, p: Palette) {
  const vx = 120 + rand() * 160;
  const vy = 90 + rand() * 40;
  const rays = 11;
  return (
    <g>
      {Array.from({ length: rays }, (_, i) => (
        <line
          key={`r${i}`}
          x1={r2(vx)}
          y1={r2(vy)}
          x2={r2(-60 + (i * (W + 120)) / (rays - 1))}
          y2={H}
          stroke={p.soft}
          strokeOpacity={0.35}
        />
      ))}
      {Array.from({ length: 6 }, (_, i) => {
        const t = (i + 1) / 7;
        const y = vy + (H - vy) * t * t;
        return (
          <line
            key={`h${i}`}
            x1={0}
            x2={W}
            y1={r2(y)}
            y2={r2(y)}
            stroke={p.soft}
            strokeOpacity={0.3}
          />
        );
      })}
      <path
        d={`M${r2(vx - 46)} 40 h64 l30 30 l-30 30 h-64 z`}
        fill={p.base}
      />
    </g>
  );
}

function soundMotif(rand: Random, p: Palette) {
  return (
    <g>
      {Array.from({ length: 32 }, (_, i) => {
        const h = 20 + rand() * 160;
        return (
          <rect
            key={i}
            x={14 + i * 12}
            y={r2(150 - h / 2)}
            width={6}
            height={r2(h)}
            rx={3}
            fill={i % 7 === 3 ? p.base : p.soft}
            opacity={i % 7 === 3 ? 1 : 0.5}
          />
        );
      })}
    </g>
  );
}

function motif(
  discipline: Discipline,
  rand: Random,
  palette: Palette,
  letter: string,
): ReactNode {
  switch (discipline) {
    case "Identity":
      return identityMotif(rand, palette);
    case "Editorial":
      return editorialMotif(rand, palette, letter);
    case "Digital product":
      return productMotif(rand, palette);
    case "Motion":
      return motionMotif(rand, palette);
    case "Spatial":
      return spatialMotif(rand, palette);
    default:
      return soundMotif(rand, palette);
  }
}

type ProjectCoverProps = {
  project: Project;
  /** Give the cover an accessible name; omit when it sits beside visible text. */
  label?: string;
  className?: string;
  /** Hide the initials and year, for very small renderings. */
  bare?: boolean;
};

/**
 * Generated cover art for a project: a discipline motif drawn from the
 * project's colour and a seed hashed from its id, so every render is the
 * same on the server and the client.
 */
export function ProjectCover({
  project,
  label,
  className,
  bare = false,
}: ProjectCoverProps) {
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const gradientId = `cover-bg-${uid}`;
  const rand = createRandom(hashString(project.id));
  const palette: Palette = {
    base: project.color,
    deep: mixHex(project.color, GRAPHITE, 0.82),
    mid: mixHex(project.color, GRAPHITE, 0.62),
    soft: mixHex(project.color, FOG, 0.55),
  };
  const angle = Math.floor(rand() * 360);
  const initials = monogram(project.name);

  return (
    <svg
      className={["project-cover", className].filter(Boolean).join(" ")}
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      focusable="false"
    >
      <defs>
        <linearGradient
          id={gradientId}
          gradientTransform={`rotate(${angle} 0.5 0.5)`}
        >
          <stop offset="0" stopColor={palette.deep} />
          <stop offset="1" stopColor={palette.mid} />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${gradientId})`} />
      {motif(project.discipline, rand, palette, initials[0] ?? "O")}
      {!bare && (
        <g className="cover-meta">
          <text x={W - 18} y={30} textAnchor="end" className="cover-year">
            {project.year}
          </text>
          {project.discipline !== "Editorial" && (
            <text x={18} y={H - 20} className="cover-initials">
              {initials}
            </text>
          )}
        </g>
      )}
    </svg>
  );
}
