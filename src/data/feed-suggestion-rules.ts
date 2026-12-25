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

/** How many of these answers chose each option. */
export function countPicks(picks: readonly number[], optionCount: number): number[] {
  return Array.from({ length: optionCount }, (_, index) => picks.filter((pick) => pick === index).length);
}

/**
 * The share of learners who chose each option, by the option's index in the
 * question. Whole percentages that add up to 100 (the largest remainders are
 * rounded up), or all 0 when nobody has answered.
 */
export function stumpOptionPercentages(counts: readonly number[]): number[] {
  const total = counts.reduce((sum, count) => sum + count, 0);
  if (!total) return counts.map(() => 0);
  const exact = counts.map((count) => (count / total) * 100);
  const shares = exact.map(Math.floor);
  const left = 100 - shares.reduce((sum, share) => sum + share, 0);
  [...exact.keys()].sort((a, b) => (exact[b] - shares[b]) - (exact[a] - shares[a]) || a - b).slice(0, left).forEach((index) => { shares[index] += 1; });
  return shares;
}
