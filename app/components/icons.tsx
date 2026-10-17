type Direction = "left" | "right" | "up" | "down";

const rotation: Record<Direction, number> = {
  right: 0,
  down: 90,
  left: 180,
  up: 270,
};

export function ArrowIcon({ direction = "right" }: { direction?: Direction }) {
  return (
    <svg
      className="icon"
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      style={{ rotate: `${rotation[direction]}deg` }}
    >
      <path
        d="M4 12h15M13 6l6 6-6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="square"
      />
    </svg>
  );
}

export function GridIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

export function ListIcon() {
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path
        d="M4 6h16M4 12h16M4 18h16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

export function OrbitMark() {
  return (
    <svg
      className="orbit-mark"
      viewBox="0 0 64 64"
      aria-hidden="true"
      focusable="false"
    >
      <ellipse
        cx="32"
        cy="32"
        rx="26"
        ry="10.5"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.6"
        strokeWidth="2.5"
        transform="rotate(-24 32 32)"
      />
      <circle cx="32" cy="32" r="10" fill="currentColor" />
      <circle className="orbit-mark-satellite" cx="55.8" cy="21.4" r="5.5" />
    </svg>
  );
}
