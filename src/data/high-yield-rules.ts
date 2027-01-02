// Apex High Yield (components/learning/high-yield-pages.tsx; owner, 2026-12-31: "needs some remodeling"). What a course's
// past and predicted papers hold: which topics come up most, how far the learner has got, and how many
// questions to sit. Pure: tests/high-yield.test.mjs.
import { OTHER_PAST_TOPIC, type PastTopic } from '@/data/past-question-topics';
import { SET_COUNTS, setKind } from '@/data/practice-modes';

export type YieldBank = { sets: readonly { id: string; name: string; questions: readonly { id: string; tp?: string }[] }[] };
export type PaperKind = 'past' | 'predicted';
/** `ids`: the questions as the answer history knows them (`legacy:<course>:<id>`), each once. */
export type YieldPaper = { id: string; name: string; kind: PaperKind; number: number | null; title: string; detail: string | null; ids: string[] };
/** `asked`: how many of its questions real past papers asked (the rest are only in predicted papers). */
export type YieldTopic = { id: string; title: string; asked: number; ids: string[] };
export type CourseYield = { courseId: string; ids: string[]; papers: YieldPaper[]; topics: YieldTopic[] };

/** "Past Questions 8 — Amino Acid Metabolism" → 8, "Amino Acid Metabolism". A paper with only a number is "Past paper 8". */
export function paperLabel(name: string): { kind: PaperKind; number: number | null; title: string; detail: string | null } {
  const kind: PaperKind = setKind(name) === 'predicted' ? 'predicted' : 'past';
  const [, digits, rest = ''] = /^(?:past questions|predicted paper)\s*(\d+)?\s*(?:[—–·:-]\s*)?(.*)$/i.exec(name) ?? [];
  const number = digits ? Number(digits) : null;
  const words = kind === 'predicted' ? 'Predicted paper' : 'Past paper';
  if (!rest) return { kind, number, title: number === null ? words : `${words} ${number}`, detail: null };
  const [title, ...detail] = rest.split(' · ');
  return { kind, number, title, detail: detail.join(' · ') || null };
}

/**
 * Papers: past, then predicted, by number; papers without a number (Medical Genetics names them by topic) in
 * the course's topic order. Topics: the ones past papers ask about most first, "Other topics" last.
 */
export function courseYield(courseId: string, bank: YieldBank, topics: readonly PastTopic[]): CourseYield {
  const key = (id: string) => `legacy:${courseId}:${id}`;
  const all = new Set<string>();
  const byTopic = new Map<string, { asked: Set<string>; ids: Set<string> }>();
  const found: (YieldPaper & { index: number; rank: number })[] = [];
  bank.sets.forEach((set, index) => {
    const kind = setKind(set.name);
    const paper = kind === 'past' || kind === 'predicted';
    const counts = new Map<string, number>();
    for (const question of set.questions) {
      if (paper) all.add(key(question.id));
      if (!question.tp) continue;
      counts.set(question.tp, (counts.get(question.tp) ?? 0) + 1);
      const topic = byTopic.get(question.tp) ?? { asked: new Set(), ids: new Set() };
      topic.ids.add(key(question.id));
      if (kind === 'past') topic.asked.add(key(question.id));
      byTopic.set(question.tp, topic);
    }
    if (!paper) return;
    const main = [...counts].sort((a, b) => b[1] - a[1])[0]?.[0];
    const rank = topics.findIndex((topic) => topic.id === main);
    found.push({ id: set.id, name: set.name, ...paperLabel(set.name), ids: [...new Set(set.questions.map((question) => key(question.id)))], index, rank: rank < 0 ? Infinity : rank });
  });
  const order = (a: number, b: number) => (a === b ? 0 : a - b);
  const papers = found
    .sort((a, b) => order(a.kind === 'past' ? 0 : 1, b.kind === 'past' ? 0 : 1) || order(a.number ?? Infinity, b.number ?? Infinity) || order(a.rank, b.rank) || a.index - b.index)
    .map(({ index: _index, rank: _rank, ...paper }) => paper);
  const ranked = topics
    .flatMap((topic) => {
      const own = byTopic.get(topic.id);
      return own ? [{ id: topic.id, title: topic.title, asked: own.asked.size, ids: [...own.ids] }] : [];
    })
    .sort((a, b) => Number(a.id === OTHER_PAST_TOPIC) - Number(b.id === OTHER_PAST_TOPIC) || b.asked - a.asked || b.ids.length - a.ids.length);
  return { courseId, ids: [...all], papers, topics: ranked };
}

/** The learner's latest answer to each question (true = right); questions answered long ago may have no result left. */
export type Answers = { done: ReadonlySet<string>; right: ReadonlyMap<string, boolean> };

export function answersFrom(latest: ReadonlyMap<string, boolean>, seen: Iterable<string>): Answers {
  return { done: new Set([...latest.keys(), ...seen]), right: latest };
}

/** `score`: share right the last time, once at least `SCORE_AFTER` answers are known. */
export type Standing = { total: number; done: number; score: number | null };
export const SCORE_AFTER = 5;

export function standing(ids: readonly string[], answers: Answers): Standing {
  let done = 0, known = 0, right = 0;
  for (const id of ids) {
    if (answers.done.has(id)) done += 1;
    const result = answers.right.get(id);
    if (result === undefined) continue;
    known += 1;
    if (result) right += 1;
  }
  return { total: ids.length, done, score: known >= SCORE_AFTER ? right / known : null };
}

/** The topics asked most across several courses ("Other topics" is no topic to study). */
export function mostAsked(courses: readonly CourseYield[], size: number) {
  return courses
    .flatMap((course) => course.topics.filter((topic) => topic.id !== OTHER_PAST_TOPIC && topic.asked > 0).map((topic) => ({ courseId: course.courseId, topic })))
    .sort((a, b) => b.topic.asked - a.topic.asked)
    .slice(0, size);
}

/**
 * How many questions can be sat: the usual sizes that are smaller than what is left, then all of it
 * (0). `left`: not answered yet this round; when none are, a new round offers the whole pool again.
 */
export function sitChoices(total: number, answeredThisRound: number): { left: number; again: boolean; sizes: number[] } {
  const rest = Math.max(0, total - answeredThisRound);
  const left = rest || total;
  return { left, again: rest === 0 && total > 0, sizes: [...SET_COUNTS.filter((size) => size < left), 0] };
}

/** The size to start on: a topic 30 at a time, a paper whole unless it is a very long one. */
export function firstSize(kind: 'topic' | 'paper', choices: { left: number; sizes: readonly number[] }): number {
  const wanted = kind === 'paper' && choices.left <= 100 ? 0 : 30;
  return choices.sizes.includes(wanted) ? wanted : 0;
}
