// "How long do you have?" on Study → Practise: a few of the page's own tiles that fit the time.
// Pure: tests/find-and-parts.test.mjs. Tiles that cannot be used yet are passed over.
export type TimeChoice = 'few' | 'half' | 'hour';

export const TIME_CHOICES: readonly { value: TimeChoice; label: string }[] = [
  { value: 'few', label: 'A few minutes' },
  { value: 'half', label: 'Half an hour' },
  { value: 'hour', label: 'An hour +' },
];

// Study tile ids, best first. The later ones need no earlier study, so a new learner always has a choice.
const PICKS: Record<TimeChoice, readonly string[]> = {
  few: ['daily', 'weakest', 'sprint', 'pairs', 'label', 'custom'],
  half: ['review', 'focus', 'spotter', 'custom'],
  hour: ['mock', 'past', 'scheduled-mocks'],
};

export function timePicks<T extends { id: string; disabled?: boolean }>(choice: TimeChoice, tiles: readonly T[], count = 2): T[] {
  return PICKS[choice]
    .map((id) => tiles.find((tile) => tile.id === id))
    .filter((tile): tile is T => Boolean(tile) && !tile!.disabled)
    .slice(0, count);
}
