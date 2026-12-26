// How long things that glow to be noticed keep glowing: each one for a minute from when it is first
// seen, then it rests until the app is opened again (owner, 2026-12-26). Pure: tests/glow-rules.test.mjs.
export const GLOW_MS = 60_000;
/** Coming back after this long away counts as opening the app again. */
export const AWAY_MS = 30 * 60_000;

/** Milliseconds of glow left; the whole minute while it has not been seen. */
export const glowLeft = (seenAt: number | undefined, now: number) =>
  seenAt === undefined ? GLOW_MS : Math.max(0, Math.min(GLOW_MS, GLOW_MS - (now - seenAt)));

export const opensAgain = (leftAt: number, now: number) => leftAt > 0 && now - leftAt >= AWAY_MS;
