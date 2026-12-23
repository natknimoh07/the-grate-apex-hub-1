// A half-finished "Learn by answering" is never thrown away (owner, 2026-12-23): when a lesson's
// steps change (new content, or the move to parts), the saved place is carried over by matching the
// steps themselves. Pure, for tests (tests/resume.test.mjs).
import type { InteractiveStep } from '@/data/lesson-types';
import type { LessonSession } from '@/data/learning/lesson-sessions';

const hash = (text: string) => {
  let value = 2166136261;
  for (let i = 0; i < text.length; i += 1) value = Math.imul(value ^ text.charCodeAt(i), 16777619);
  return (value >>> 0).toString(36);
};

/** What a step is, wherever it sits in the lesson. */
export function stepKey(step: InteractiveStep): string {
  if (step.type === 'ask') return `q${hash(step.question.id)}`;
  if (step.type === 'recall') return `r${hash(step.recall.id)}`;
  if (step.type === 'simulate') return `s${hash(step.sim)}`;
  return `l${hash(`${step.title}|${step.body.join(' ').slice(0, 80)}|${JSON.stringify(step.blocks?.[0] ?? '').slice(0, 80)}`)}`;
}

/** True when the session's places point at these steps. */
export const fits = (session: LessonSession, steps: readonly InteractiveStep[]) => session.keys?.join() === steps.map(stepKey).join();

/**
 * The saved session moved onto `steps`. `before` is what an old session without step keys pointed
 * into (the lesson's earlier steps). Answered steps stay answered; a card counts as read when a
 * question after it, before the next card, was answered.
 */
export function fitSession(session: LessonSession, steps: readonly InteractiveStep[], before: readonly InteractiveStep[] = []): LessonSession {
  if (fits(session, steps)) return session;
  const oldKeys = session.keys ?? before.map(stepKey);
  const passed = session.done ?? Array.from({ length: session.position }, (_, i) => i);
  const answered = new Set<string>();
  for (const at of passed) {
    const key = oldKeys[session.queue[at]?.step];
    if (key) answered.add(key);
  }
  const keys = steps.map(stepKey);
  const done = new Set(keys.flatMap((key, i) => (answered.has(key) ? [i] : [])));
  steps.forEach((step, i) => {
    if (step.type !== 'learn') return;
    for (let j = i + 1; j < steps.length && steps[j].type !== 'learn'; j += 1) {
      if (done.has(j)) done.add(i);
    }
  });
  let position = 0;
  while (position < steps.length && done.has(position)) position += 1;
  return {
    ...session,
    keys,
    queue: steps.map((_, step) => ({ step, retry: false })),
    done: [...done].sort((a, b) => a - b),
    position,
    phase: position >= steps.length ? 'reading' : 'interactive',
  };
}
