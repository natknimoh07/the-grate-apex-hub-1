// Question attempts, stored a day at a time (owner, 2026-12-19: grate-apex-live ran out of its free daily
// writes). Every answered question used to be its own document: a write (and a read) per answer, and up to
// 5,000 reads to load a learner's history. Now a learner's answers of one UTC day live in ONE document,
// `questionAttemptDays/{YYYY-MM-DD}` = { day, attempts: [ {id, questionId, …} ], savedAt }, added to with
// arrayUnion, and a batch of answers is written together after a short pause. Pure, so
// tests/question-attempt-days.test.mjs can check it; the Firebase calls are in learning-sync.ts.
//
//   questionAttemptDays/_migrated   = { at }: the learner's older one-document-per-answer records were
//                                     copied into days once; from then on only newer ones are read.
//   learningOverflow/{uid}/questionAttemptDays/{day} on grate-apex-8: the same day documents, written
//                                     there while grate-apex-live's writes are used up (learning-overflow.ts).

export const ATTEMPT_DAYS = 'questionAttemptDays';
export const MIGRATED_MARK = '_migrated';
export const FLUSH_QUIET_MS = 20_000; // a batch is written after this long without a new answer…
export const FLUSH_MAX_MS = 90_000; // …or at the latest this long after its first
export const DAYS_ON_FIRST_LOAD = 150; // days of history read when the app opens
export const DAYS_ON_LATER_LOADS = 14; // days read by the 15-minute syncs after that
export const MIGRATION_SLACK_MS = 3 * 86_400_000; // older records read after the move: a device that was offline

export type AttemptRow = {
  id: string;
  questionId: string;
  topicId: string;
  lessonId: string;
  concept: string;
  correct: boolean;
  attemptedAt: number;
  mode: string;
};

/** The UTC day an answer was given, "YYYY-MM-DD". */
export const dayOf = (millis: number): string => new Date(millis).toISOString().slice(0, 10);

export const isDayKey = (value: string): boolean => /^\d{4}-\d{2}-\d{2}$/.test(value);

/** Answers grouped by their day, each day's answers in the order given and without repeats. */
export function groupByDay(rows: readonly AttemptRow[]): Map<string, AttemptRow[]> {
  const days = new Map<string, AttemptRow[]>();
  const seen = new Set<string>();
  for (const row of rows) {
    if (seen.has(row.id)) continue;
    seen.add(row.id);
    const day = dayOf(row.attemptedAt);
    const list = days.get(day);
    if (list) list.push(row);
    else days.set(day, [row]);
  }
  return days;
}

/** The answers in a day document's data, ignoring anything that is not a whole answer. */
export function rowsOfDay(data: { attempts?: unknown } | undefined | null): AttemptRow[] {
  const list = Array.isArray(data?.attempts) ? data!.attempts : [];
  const rows: AttemptRow[] = [];
  for (const item of list as Record<string, unknown>[]) {
    if (
      item && typeof item.id === 'string' && typeof item.questionId === 'string' && typeof item.topicId === 'string'
      && typeof item.lessonId === 'string' && typeof item.concept === 'string' && typeof item.correct === 'boolean'
      && typeof item.attemptedAt === 'number' && typeof item.mode === 'string'
    ) {
      rows.push({ id: item.id, questionId: item.questionId, topicId: item.topicId, lessonId: item.lessonId, concept: item.concept, correct: item.correct, attemptedAt: item.attemptedAt, mode: item.mode });
    }
  }
  return rows;
}

/** Several lists of answers as one, oldest first, an answer once (the later list wins). */
export function mergeById<T extends { id: string; attemptedAt: number }>(...lists: readonly (readonly T[])[]): T[] {
  const byId = new Map<string, T>();
  for (const list of lists) for (const row of list) byId.set(row.id, row);
  return [...byId.values()].sort((a, b) => a.attemptedAt - b.attemptedAt);
}

/** A plain copy fit to store: no undefined fields (Firestore refuses them). */
export function storable(row: AttemptRow): AttemptRow {
  return { id: row.id, questionId: row.questionId, topicId: row.topicId, lessonId: row.lessonId, concept: row.concept, correct: row.correct, attemptedAt: Math.round(row.attemptedAt), mode: row.mode };
}

/**
 * The next 08:00 GMT after `now`: when the free daily allowances reset (midnight US Pacific is 08:00 GMT in
 * winter, 07:00 in summer, so a little late is safe).
 */
export function nextResetAt(now: number): number {
  const date = new Date(now);
  const reset = Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate(), 8, 0, 0, 0);
  return reset > now ? reset : reset + 86_400_000;
}

/** A queue of answers waiting to be written, kept per learner; an answer is queued once. */
export class AttemptQueue {
  private rows: { userId: string; row: AttemptRow }[] = [];
  private ids = new Set<string>();

  add(userId: string, rows: readonly AttemptRow[]) {
    for (const row of rows) {
      const key = `${userId}:${row.id}`;
      if (this.ids.has(key)) continue;
      this.ids.add(key);
      this.rows.push({ userId, row });
    }
  }

  get size() {
    return this.rows.length;
  }

  /** Takes every waiting answer of this learner out; other learners' answers are dropped (their device copy re-sends them). */
  take(userId: string): AttemptRow[] {
    const mine = this.rows.filter((item) => item.userId === userId).map((item) => item.row);
    this.rows = [];
    this.ids.clear();
    return mine;
  }

  /** Puts answers back after a failed write. */
  putBack(userId: string, rows: readonly AttemptRow[]) {
    this.add(userId, rows);
  }
}
