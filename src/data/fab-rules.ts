// When the floating AI button (components/learning/ai-fab.tsx) is small: scrolling down makes it an
// icon, scrolling up or reaching the top brings its name back. Pure; tests/glass-and-fab.test.mjs.

/** Above this the page is "at the top": the button shows its name. */
export const FAB_TOP_ZONE = 48;
/** Smaller movements are finger jitter and change nothing. */
export const FAB_THRESHOLD = 8;

export type FabScroll = { y: number; compact: boolean };

/** `maxY` is the furthest the page scrolls: a phone's bounce past the end is not scrolling up. */
export function nextFabCompact(previous: FabScroll, rawY: number, maxY: number): FabScroll {
  const y = Math.max(0, Math.min(rawY, Math.max(0, maxY)));
  if (y < FAB_TOP_ZONE) return { y, compact: false };
  const moved = y - previous.y;
  if (Math.abs(moved) <= FAB_THRESHOLD) return previous;
  return { y, compact: moved > 0 };
}
