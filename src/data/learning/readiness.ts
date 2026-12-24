// Exam readiness (2026-12-23): one row per lesson, saying how often the past
// papers ask about it and how well the learner knows it, so the next thing to
// study is the one that is both often asked and weak. Pure.
import type { MemoryState } from '@/data/learning/scheduler';

export type ReadinessRow = {
  lessonId: string;
  title: string;
  course: string;
  /** Past exam questions on this lesson. */
  past: number;
  /** 0–1 estimate; 0 when not started. */
  mastery: number;
  state: MemoryState;
  due: boolean;
};

/** How much a lesson matters in the exam: asked more often, more weight (gently, so no one lesson swamps it). */
export const lessonWeight = (past: number) => 1 + Math.log2(1 + past);

/** 0–100: how ready for a course, weighted by how often each lesson is asked. */
export function readinessPercent(rows: readonly ReadinessRow[]): number {
  let total = 0;
  let known = 0;
  for (const row of rows) {
    total += lessonWeight(row.past);
    known += lessonWeight(row.past) * row.mastery;
  }
  return total > 0 ? Math.round((known / total) * 100) : 0;
}

/** The lessons to study next: often asked and not yet strong, struggling and due ones first among equals. */
export function studyNext(rows: readonly ReadinessRow[], size = 8): ReadinessRow[] {
  const need = (row: ReadinessRow) => lessonWeight(row.past) * (1 - row.mastery) * (row.state === 'struggling' ? 1.5 : 1) * (row.due ? 1.2 : 1);
  return rows
    .filter((row) => row.mastery < 0.8)
    .map((row, index) => ({ row, index, need: need(row) }))
    .sort((a, b) => b.need - a.need || a.index - b.index)
    .slice(0, size)
    .map((item) => item.row);
}

export function readinessReason(row: ReadinessRow): string {
  const asked = row.past === 0 ? 'No past questions yet' : `${row.past} past question${row.past === 1 ? '' : 's'}`;
  const you =
    row.state === 'new' ? 'not started' : row.state === 'struggling' ? 'you are struggling' : row.due ? 'due for review' : row.mastery < 0.35 ? 'still weak' : 'getting there';
  return `${asked} · ${you}`;
}
