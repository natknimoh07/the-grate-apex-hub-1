// What pops up to celebrate (owner, 2026-12-29: congratulations and milestones should show by
// themselves instead of waiting under the bell). Only the rare ones: a friend's congratulation, a
// finished topic, every 5th level and 10/25/50/100 lessons. Never a finished lesson or a quiz
// well done: they happen too often. League promotions, achievement levels and the streak already
// have their own pop-ups. Pure: tests/celebration-popups.test.mjs.

export type Celebration = {
  id: string;
  title: string;
  body: string;
  /** The button that opens the thing being celebrated. */
  action: string;
  href: string;
};

type Note = { id: string; kind: string; read: boolean; at: number; title: string; body: string; href?: unknown };

/** A congratulation sent while the app was closed still pops up, but not a very old one. */
const CHEER_FRESH_MS = 7 * 86_400_000;

/** Friends' congratulations that have not been read or closed yet, oldest first. */
export function cheersToShow(notes: readonly Note[], closed: ReadonlySet<string>, now: number): Celebration[] {
  return notes
    .filter((note) => note.kind === 'cheer' && !note.read && !closed.has(note.id) && now - note.at < CHEER_FRESH_MS)
    .sort((a, b) => a.at - b.at)
    .map((note) => ({ id: note.id, title: note.title, body: note.body, action: 'See your friend', href: String(note.href ?? '/social') }));
}
