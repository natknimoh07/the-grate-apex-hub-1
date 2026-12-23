// How hard a question really is, from how many learners got it right the first
// time (data/question-stats.ts). It overrides the difficulty written on the
// question when choosing what to ask. Pure apart from the remembered lists.
import type { DifficultyLevel } from '@/data/lesson-types';

export type Judged = { hard: string[]; easy: string[] };

const measured = new Map<string, DifficultyLevel>();

export function setMeasuredDifficulty(judged: Judged) {
  for (const id of judged.easy) measured.set(id, 'introductory');
  for (const id of judged.hard) measured.set(id, 'advanced');
}

export const measuredDifficulty = (questionId: string): DifficultyLevel | undefined => measured.get(questionId);
