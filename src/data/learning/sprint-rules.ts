// When a sprint is a new record (data/sprint-record.ts keeps it). Pure: tests/sprint-record.test.mjs.

export type SprintRecord = {
  best: number;
  /** The best before this one; null when there was none to beat. */
  previous: number | null;
  /** The sprint that set it, so its results page can say so. */
  attemptId: string;
};

export const validSprintRecord = (value: unknown): value is SprintRecord => {
  const item = value as SprintRecord | null;
  return Boolean(item) && Number.isInteger(item!.best) && item!.best > 0 && typeof item!.attemptId === 'string' && (item!.previous === null || Number.isInteger(item!.previous));
};

export const betterSprint = (a: SprintRecord | null, b: SprintRecord): SprintRecord => (a && a.best >= b.best ? a : b);

/** The record after a sprint: unchanged unless it was beaten (level with it is not a new record). */
export function nextSprintRecord(record: SprintRecord | null, attemptId: string, score: number): SprintRecord | null {
  if (score <= 0 || (record && score <= record.best)) return record;
  return { best: score, previous: record?.best ?? null, attemptId };
}

/** What the results page says when this sprint broke the record; null when it did not. */
export function sprintRecordNews(record: SprintRecord | null, attemptId: string): { title: string; text: string } | null {
  if (!record || record.attemptId !== attemptId || record.previous === null) return null;
  const more = record.best - record.previous;
  return {
    title: `New sprint record: ${record.best} right!`,
    text: `Congratulations! That is ${more} more than your old best of ${record.previous}. ${record.best + 1} is the next one to beat.`,
  };
}
