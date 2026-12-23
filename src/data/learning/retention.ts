// Does studying here stick (2026-12-23)? A "check" is a question answered right
// and then asked again a week or more later: was it still right? Each right
// answer starts at most one check. Pure, from the learner's own history.
import { baseQuestionId } from '@/data/learning/question-ids';
import { DAY_MS } from '@/data/learning/time';

export const RETENTION_GAP_DAYS = 7;
export const RETENTION_MAX_DAYS = 45;

export type RetentionAnswer = { questionId: string; correct: boolean; attemptedAt: number };
export type Retention = { checked: number; kept: number };

/** The check this answer completes, given the previous answer to the same question. */
export function retentionCheck(previous: RetentionAnswer | undefined, answer: RetentionAnswer): Retention | null {
  if (!previous?.correct) return null;
  const gap = (answer.attemptedAt - previous.attemptedAt) / DAY_MS;
  if (gap < RETENTION_GAP_DAYS || gap > RETENTION_MAX_DAYS) return null;
  return { checked: 1, kept: answer.correct ? 1 : 0 };
}

export function retentionOf(attempts: Iterable<RetentionAnswer>): Retention {
  const last = new Map<string, RetentionAnswer>();
  const total = { checked: 0, kept: 0 };
  for (const answer of [...attempts].sort((a, b) => a.attemptedAt - b.attemptedAt)) {
    const id = baseQuestionId(answer.questionId);
    const check = retentionCheck(last.get(id), answer);
    if (check) {
      total.checked += check.checked;
      total.kept += check.kept;
    }
    last.set(id, answer);
  }
  return total;
}
