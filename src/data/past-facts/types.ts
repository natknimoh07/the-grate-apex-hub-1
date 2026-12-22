/**
 * "Asked in past papers" (owner, 2026-12-22: "teach the 385 past questions no lesson covers"): short teaching
 * statements for past-exam ideas that a lesson's text did not cover. Each one is written in our own words from the
 * question's verified answer and explanation (and the textbook point behind it), and names the bank questions it
 * answers, so those questions go to this lesson's practice (scripts/past-questions-by-lesson.mjs).
 * Shown on the lesson page and in the Read tab as "Asked in past papers" (lesson.pastFacts).
 */
export type PastFact = { /** bank question ids (space separated) this statement teaches */ q: string; /** the statement */ t: string };
export type PastFactsByLesson = Record<string, readonly PastFact[]>;

/** Shorthand used in the data files. */
export const fact = (q: string, t: string): PastFact => ({ q, t });

/** Past questions that are deliberately not taught, with the reason (listed in docs/past-question-lesson-gaps.json). */
export type PastSkips = Record<string, string>;
