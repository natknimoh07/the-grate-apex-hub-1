// When the floating Back button shows (components/floating-back.tsx). Pure, tested by
// tests/study-cards-and-back.test.mjs.

/** Above this the page's own Back button is on screen (or nearly), so the copy stays away. */
export const BACK_TOP_ZONE = 140;
/** Smaller movements are finger jitter and change nothing. */
export const BACK_THRESHOLD = 8;

export type BackScroll = { y: number; visible: boolean };

/** `maxY` is the furthest the page scrolls: a phone's bounce past the end is not scrolling up. */
export function nextBackVisible(previous: BackScroll, rawY: number, maxY: number): BackScroll {
  const y = Math.max(0, Math.min(rawY, Math.max(0, maxY)));
  if (y < BACK_TOP_ZONE) return { y, visible: false };
  const moved = y - previous.y;
  if (Math.abs(moved) <= BACK_THRESHOLD) return previous;
  return { y, visible: moved < 0 };
}
