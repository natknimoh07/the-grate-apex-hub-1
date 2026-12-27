// Zooming an opened picture with two fingers (owner, 2026-12-27: "I cannot pinch to
// zoom"). Pure: tests/zoom-rules.test.mjs. Used by components/ui/zoom-pane.tsx.

export const MAX_ZOOM = 5;

/** `x`, `y`: how far the picture's centre is moved from the frame's centre. */
export type Zoom = { scale: number; x: number; y: number };
export type Size = { width: number; height: number };
type Point = { x: number; y: number };

export const UNZOOMED: Zoom = { scale: 1, x: 0, y: 0 };

/** Keeps the scale in range and the picture from being pushed out of its frame. */
export function held(zoom: Zoom, content: Size, frame: Size): Zoom {
  const scale = Math.min(MAX_ZOOM, Math.max(1, zoom.scale));
  if (scale === 1) return UNZOOMED;
  const limit = (value: number, size: number, room: number) => {
    const most = Math.max(0, (size * scale - room) / 2);
    return Math.min(most, Math.max(-most, value)) || 0;
  };
  return { scale, x: limit(zoom.x, content.width, frame.width), y: limit(zoom.y, content.height, frame.height) };
}

/**
 * The fingers were around `from` and are now around `to` (both measured from the frame's centre),
 * `factor` times as far apart. What was under them stays under them.
 */
export function moved(zoom: Zoom, from: Point, to: Point, factor: number): Zoom {
  const scale = Math.min(MAX_ZOOM, Math.max(1, zoom.scale * factor));
  const by = scale / zoom.scale;
  return { scale, x: to.x - (from.x - zoom.x) * by, y: to.y - (from.y - zoom.y) * by };
}
