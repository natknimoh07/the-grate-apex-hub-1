// "Learn by answering" for a whole topic (owner, 2027-01-01: "i want learning by answering feature too to
// be for a whole topic"). It is not a second copy of the lessons: a topic run goes through the topic's
// lessons in order, each on its own saved session, so what was answered inside a lesson counts here and
// the other way round. A topic already finished can be gone through again from the start.
// Pure, for tests (tests/topic-learn.test.mjs); the store is data/topic-learn.ts.

export type TopicRun = {
  startedAt: number;
  updatedAt: number;
  /** Going through a finished topic again: older ticks do not count. */
  again?: boolean;
  /** Lessons finished in this run. */
  done: string[];
  /** The lesson the learner is on. */
  at?: string;
};

type Learned = Record<string, number>;

/** Ticks of lessons that are also completed: one answered to the end but not yet completed still shows its last page (and pays). */
export const completedOnly = (learned: Learned, completed: readonly string[]): Learned =>
  Object.fromEntries(Object.entries(learned).filter(([id]) => completed.includes(id)));

/** The topic's lessons that are finished in this run, in topic order. */
export function runDone(lessonIds: readonly string[], run: TopicRun | undefined, learned: Learned): string[] {
  return lessonIds.filter((id) => run?.done.includes(id) || (!run?.again && Boolean(learned[id])));
}

/** The lesson to open: where the learner left off, else the first one not done. Null when all are done. */
export function runLesson(lessonIds: readonly string[], run: TopicRun | undefined, learned: Learned): string | null {
  const done = runDone(lessonIds, run, learned);
  if (run?.at && lessonIds.includes(run.at) && !done.includes(run.at)) return run.at;
  return lessonIds.find((id) => !done.includes(id)) ?? null;
}

/** After `current`: the next lesson not done, then any skipped before it. Null when all are done. */
export function runNext(lessonIds: readonly string[], done: readonly string[], current: string): string | null {
  const from = lessonIds.indexOf(current) + 1;
  return [...lessonIds.slice(from), ...lessonIds.slice(0, from)].find((id) => id !== current && !done.includes(id)) ?? null;
}

/** A lesson finished before this run began is answered afresh; a half-finished one is never thrown away. */
export const startsAfresh = (run: TopicRun | undefined, session: { startedAt: number; position: number; queue: readonly unknown[] } | undefined) =>
  Boolean(run?.again && session && session.position >= session.queue.length && session.startedAt < run.startedAt);

/** Two devices' copies of a topic's run: the newer run, or both devices' lessons when it is the same one. */
export function mergeRuns(mine: TopicRun | undefined, theirs: TopicRun | undefined): TopicRun | undefined {
  if (!mine || !theirs) return mine ?? theirs;
  if (mine.startedAt !== theirs.startedAt) return mine.startedAt > theirs.startedAt ? mine : theirs;
  const latest = theirs.updatedAt > mine.updatedAt ? theirs : mine;
  return { ...latest, done: [...new Set([...mine.done, ...theirs.done])] };
}
