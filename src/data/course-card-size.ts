// How tall a course card's picture is on Study (components/learning/legacy-course-list.tsx).
// Owner, 2026-12-23: 40% shorter than before, and hovering opens it smoothly to show more.

/** The share of the earlier height a picture keeps at rest. */
export const REST_SHARE = 0.6;

/** The height before 2026-12-23: square on a phone, a little taller on a laptop, at most 460. */
const fullHeight = (width: number, wide: boolean) => (wide ? Math.min(width / 0.92, 460) : width);

export const restHeight = (width: number, wide: boolean) => Math.round(fullHeight(width, wide) * REST_SHARE);

/**
 * How much taller the picture gets while hovered: enough to show the whole picture, up to the
 * earlier height. A wide picture already shows whole, so it only opens a little.
 */
export function hoverGrowth(width: number, wide: boolean, picture: { width: number; height: number }) {
  const rest = restHeight(width, wide);
  const whole = (width * picture.height) / picture.width;
  return Math.round(Math.max(Math.min(whole, fullHeight(width, wide)) - rest, rest * 0.15));
}
