/** Deterministic helpers for generated project covers (same output on server and client). */

/** FNV-1a 32-bit hash of a string. */
export function hashString(value: string) {
  let hash = 0x811c9dc5;
  for (let i = 0; i < value.length; i++) {
    hash ^= value.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

/** Small seeded PRNG (mulberry32). Returns floats in [0, 1). */
export function createRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function toRgb(hex: string) {
  const value = Number.parseInt(hex.replace("#", ""), 16);
  return [(value >> 16) & 255, (value >> 8) & 255, value & 255] as const;
}

/** Mix two hex colours; `amount` is the share of `b` (0..1). */
export function mixHex(a: string, b: string, amount: number) {
  const ca = toRgb(a);
  const cb = toRgb(b);
  return `#${ca
    .map((channel, i) =>
      Math.round(channel + (cb[i] - channel) * amount)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;
}

/** Up to two initials from a project name, ignoring joiners like "&". */
export function monogram(name: string) {
  return name
    .split(/\s+/)
    .filter((word) => /^[a-z]/i.test(word))
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");
}

/** Round to two decimals so SVG attributes stay short and stable. */
export function r2(value: number) {
  return Math.round(value * 100) / 100;
}
