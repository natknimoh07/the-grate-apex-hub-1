// "Suggested for you" cards between the posts in the Feed, and the stamp
// results shown as percentages. Pure, so it can be tested (npm test).

/** A row of follow suggestions comes after every this many posts. */
export const POSTS_BETWEEN_SUGGESTIONS = 10;

/** Which row of suggestions follows the post at this place (0, 1, …), or null. */
export function suggestionSlot(postIndex: number): number | null {
  return (postIndex + 1) % POSTS_BETWEEN_SUGGESTIONS === 0 ? (postIndex + 1) / POSTS_BETWEEN_SUGGESTIONS - 1 : null;
}

/** Each later row starts three people further on, so rows don't all look the same. */
export function rotateForSlot<T>(people: readonly T[], slot: number): T[] {
  if (!people.length) return [];
  const start = (slot * 3) % people.length;
  return [...people.slice(start), ...people.slice(0, start)];
}

/** Whole percentages of right and wrong answers that always add up to 100. */
export function stumpPercentages(right: number, total: number): { right: number; wrong: number } {
  if (total <= 0) return { right: 0, wrong: 0 };
  const share = Math.round((right / total) * 100);
  return { right: share, wrong: 100 - share };
}
