// The words beside the side menu's open/slim button (owner, 2026-12-30: "fade away after a few seconds and
// totally disappear a week after the user starts interacting with it"). Pure, for tests.

/** How long the words show each time the menu opens or its button is tapped. */
export const MENU_LABEL_MS = 4000;
const WEEK_MS = 7 * 24 * 60 * 60 * 1000;

/** True once a week has passed since the first tap (`firstTapAt`; undefined until then). */
export const menuLabelRetired = (firstTapAt: number | undefined, now: number) =>
  firstTapAt !== undefined && now - firstTapAt >= WEEK_MS;
