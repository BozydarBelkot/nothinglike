export function cn(...values: Array<string | false | null | undefined>) {
  return values.filter(Boolean).join(" ");
}

export function pad(value: number, length = 2) {
  return String(value).padStart(length, "0");
}

/** Deterministic pseudo-random value in [0, 1) for stable dot patterns. */
export function seededRandom(x: number, y: number, seed = 7) {
  const value = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453;
  return value - Math.floor(value);
}
