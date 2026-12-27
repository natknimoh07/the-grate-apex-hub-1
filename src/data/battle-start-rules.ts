// Which battle topics belong to an HB1 lesson. Battles on HB1 courses are picked by the bank's own
// small labels ("Active site", "Km"), so a lesson's battle uses the labels its practice questions
// carry. Pure: tests/battle-prominent.test.mjs.
import type { BankTopic } from '@/data/battle-race-rules';

export const LEAST_BATTLE = 10;
const COMFORTABLE = 30;

/** The labels mostly about this lesson; the next closest are added only while there are too few questions. */
export function topicsOfLesson(lessonIds: readonly string[], questions: readonly { id: string; t?: string }[], topics: readonly BankTopic[]): string[] {
  const mine = new Set(lessonIds);
  const count = new Map(topics.map((topic) => [topic.id, topic.easy + topic.medium + topic.hard + topic.unrated]));
  const labels = new Map<string, { inside: number; all: number }>();
  for (const { id, t } of questions) {
    const label = t?.trim();
    if (!label || !count.get(label)) continue;
    const entry = labels.get(label) ?? { inside: 0, all: 0 };
    entry.all += 1;
    if (mine.has(id)) entry.inside += 1;
    labels.set(label, entry);
  }
  const ranked = [...labels].filter(([, { inside }]) => inside > 0)
    .map(([label, { inside, all }]) => ({ label, share: inside / all, size: count.get(label)! }))
    .sort((a, b) => b.share - a.share || b.size - a.size);
  const chosen: string[] = [];
  let total = 0;
  for (const { label, share, size } of ranked) {
    if (share < 0.5 && total >= (share < 0.25 ? LEAST_BATTLE : COMFORTABLE)) break;
    chosen.push(label);
    total += size;
  }
  return total >= LEAST_BATTLE ? chosen : [];
}
