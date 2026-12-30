// Today's quest (owner, 2026-12-22): five separate quests a day, each paying Apex Coins, and the
// stamp-a-friend streak with XP that grows the longer it goes on. Pure, so
// tests/daily-quest-rules.test.mjs can check it; data/daily-quest.ts keeps the ticks.
//
// The eight things a quest can be (every one is its own quest, never "this or that"):
//   Daily 10, Spaced review, Your weakest 20, Label a diagram, Finish a lesson,
//   Finish a quiz, 2-minute sprint, Stamp a friend.
// Each day shows five of them. Daily 10, Spaced review and Your weakest 20 are the three habits
// the app reminds about every day, so they come first; the other five take turns for the last
// two places (each appears two days in five). A quest that cannot be done (nothing due for review,
// no weakest questions yet) is left out and the next one takes its place.

export type QuestId = 'daily' | 'review' | 'weakest' | 'label' | 'lesson' | 'quiz' | 'sprint' | 'stamp';

export const QUEST_IDS: readonly QuestId[] = ['daily', 'review', 'weakest', 'label', 'lesson', 'quiz', 'sprint', 'stamp'];
/** How many quests a day shows. */
export const QUEST_COUNT = 5;
/** Apex Coins for each quest finished. */
export const QUEST_COINS = 5;
/** XP for finishing every quest of the day (paid once, by a button). */
export const QUEST_ALL_XP = 25;

const CORE: readonly QuestId[] = ['daily', 'review', 'weakest'];
const TURNS: readonly QuestId[] = ['label', 'lesson', 'quiz', 'sprint', 'stamp'];

export const QUEST_LABELS: Record<QuestId, string> = {
  daily: 'Finish your Daily 10',
  review: 'Do your spaced review',
  weakest: 'Practise your weakest 20',
  label: 'Label a diagram',
  lesson: 'Finish a lesson',
  quiz: 'Finish a quiz',
  sprint: 'Play a 2-minute sprint',
  stamp: 'Stamp a friend',
};

export const isQuestId = (value: unknown): value is QuestId => typeof value === 'string' && (QUEST_IDS as readonly string[]).includes(value);

/** Whole days since 1970-01-01 for a 'YYYY-MM-DD' day (0 for anything else). */
export function dayNumber(day: string): number {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(day);
  if (!match) return 0;
  return Math.floor(Date.UTC(Number(match[1]), Number(match[2]) - 1, Number(match[3])) / 86_400_000);
}

/**
 * The five quests for `day`: the three daily habits, then the two whose turn it is, then, only when
 * something above cannot be done, the other turn-takers in order. `canDo(id)` says whether a quest is
 * possible (or already done) for this learner.
 */
export function questSetFor(day: string, canDo: (id: QuestId) => boolean): QuestId[] {
  const n = dayNumber(day);
  const turns = Array.from({ length: TURNS.length }, (_, i) => TURNS[(2 * n + i) % TURNS.length]);
  // Core first, then the two turns, then the rest as stand-ins.
  const order: QuestId[] = [...CORE.filter(canDo), ...turns.slice(0, 2).filter(canDo)];
  const standIns = turns.slice(2).filter(canDo);
  for (const id of standIns) {
    if (order.length >= QUEST_COUNT) break;
    order.push(id);
  }
  return order.slice(0, QUEST_COUNT);
}

export type QuestRow = { id: QuestId; label: string; done: boolean };

/** Today's rows and whether every one is done. */
export function questRows(set: readonly QuestId[], done: ReadonlySet<QuestId> | readonly QuestId[]): { rows: QuestRow[]; complete: boolean; doneCount: number } {
  const finished = new Set(done);
  const rows = set.map((id) => ({ id, label: QUEST_LABELS[id], done: finished.has(id) }));
  const doneCount = rows.filter((row) => row.done).length;
  return { rows, complete: rows.length > 0 && doneCount === rows.length, doneCount };
}

// ── Sensing a quest done anywhere ────────────────────────────────────

/** The quest a finished quiz counts for (null: none). The Daily 10 is ticked when its claim is made. */
export function questForQuiz({ kind, examKind, answered }: { kind: string; examKind?: string; answered: number }): QuestId | null {
  if (examKind === 'daily' || examKind === 'pairs') return null;
  if (examKind === 'sprint') return 'sprint';
  if (examKind === 'weakest') return 'weakest';
  if (kind === 'review') return 'review';
  return answered > 0 && kind !== 'apex' ? 'quiz' : null;
}

type DoneQuiz = { kind: string; completedAt: number; answered?: number; total: number; customQuiz?: { exam?: { kind?: string } } };

/**
 * What today's records show was done, however the learner got there (owner, 2026-12-29: work done
 * from the Study tiles, a reminder or another device must tick its quest too).
 */
export function questsFromRecords(input: {
  todayStart: number;
  quizzes: readonly DoneQuiz[];
  lessonTimes: readonly number[];
  stampedToday: boolean;
  weakestDone: boolean;
  /** Enough of what was due came back today, in review or anywhere else (learning/review-credit.ts). */
  reviewDone?: boolean;
}): QuestId[] {
  const done = new Set<QuestId>();
  for (const quiz of input.quizzes) {
    if (quiz.completedAt < input.todayStart) continue;
    const examKind = quiz.customQuiz?.exam?.kind;
    if (examKind === 'daily') done.add('daily');
    const quest = questForQuiz({ kind: quiz.kind, examKind, answered: quiz.answered ?? quiz.total });
    if (quest) done.add(quest);
  }
  if (input.lessonTimes.some((at) => at >= input.todayStart)) done.add('lesson');
  if (input.stampedToday) done.add('stamp');
  if (input.weakestDone) done.add('weakest');
  if (input.reviewDone) done.add('review');
  return QUEST_IDS.filter((id) => done.has(id));
}

// ── Stamp a friend: the streak and its XP ────────────────────────────

/** Consecutive days on which the learner sent a stamp to a friend. */
export type StampStreak = { last: string; count: number; start: string };

const previousDay = (day: string) => {
  const n = dayNumber(day) - 1;
  const d = new Date(n * 86_400_000);
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}-${String(d.getUTCDate()).padStart(2, '0')}`;
};

/** The streak after stamping a friend on `day` (the same day twice changes nothing). */
export function nextStampStreak(prev: StampStreak | null | undefined, day: string): StampStreak {
  if (prev && prev.last === day) return prev;
  if (prev && prev.last === previousDay(day)) return { last: day, count: prev.count + 1, start: prev.start };
  return { last: day, count: 1, start: day };
}

/** The streak as it stands today: it has gone if the last stamp was before yesterday. */
export function liveStampStreak(prev: StampStreak | null | undefined, today: string): number {
  if (!prev) return 0;
  return prev.last === today || prev.last === previousDay(today) ? prev.count : 0;
}

/** XP for the day's first stamp: 10, 15, 20, 25, then 30 a day. */
export const stampDayXp = (count: number) => Math.min(30, 5 + 5 * Math.max(1, Math.floor(count)));

/** One-off bonuses on the way: day 3, 7, 14 and 30 of a streak. */
export const STAMP_MILESTONES: Readonly<Record<number, number>> = { 3: 20, 7: 50, 14: 100, 30: 200 };
export const stampMilestoneXp = (count: number) => STAMP_MILESTONES[count] ?? 0;
