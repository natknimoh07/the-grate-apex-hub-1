// Pulling a pop-up down to close it (owner, 2026-12-24: from the small bar at the top or any part of
// it, "as it is done in other apps"). Pure: tests/sheet-drag.test.mjs. Used by hooks/use-sheet-drag.

/** A finger wobbles this much in a tap. */
const START_AFTER = 7;
/** Let go at this speed (pixels a millisecond) and it closes, however short the pull. */
const FLICK = 0.5;

/** What a finger that has moved this far means: pull the pop-up, leave the touch to the page, or not known yet. */
export function dragIntent(dx: number, dy: number, atTop: boolean): 'pull' | 'leave' | 'wait' {
  if (Math.abs(dx) < START_AFTER && Math.abs(dy) < START_AFTER) return 'wait';
  return atTop && dy > 0 && dy > Math.abs(dx) ? 'pull' : 'leave';
}

/** Whether letting go here closes it. `speed` is downwards; a flick back up keeps it open. */
export function closesOnRelease(pulled: number, speed: number, height: number): boolean {
  if (speed < -FLICK / 2) return false;
  return (speed > FLICK && pulled > 20) || pulled > Math.min(160, height * 0.3);
}
