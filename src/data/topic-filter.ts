// My Progress → Topics: narrowing the list. Pure: tests/find-and-parts.test.mjs.
import { normalise } from '@/data/find-rules';
import type { TopicStatus } from '@/data/learning/progress-model';

export type TopicFilter = 'all' | 'in-progress' | 'done' | 'not-started';
type Row = { status: TopicStatus; topic: { title: string } };

const fits = (status: TopicStatus, filter: TopicFilter) =>
  filter === 'all' || (filter === 'done' ? status === 'completed' || status === 'mastered' : status === filter);

export function countByStatus(rows: readonly Row[]): Record<TopicFilter, number> {
  const count = (filter: TopicFilter) => rows.filter((row) => fits(row.status, filter)).length;
  return { all: rows.length, 'in-progress': count('in-progress'), done: count('done'), 'not-started': count('not-started') };
}

/** Topics that fit the filter and every typed word; ones already started come first, in course order. */
export function filterTopics<T extends Row>(rows: readonly T[], filter: TopicFilter, query: string): T[] {
  const typed = normalise(query).split(' ').filter(Boolean);
  const kept = rows.filter((row) => {
    const title = ` ${normalise(row.topic.title)}`;
    return fits(row.status, filter) && typed.every((word) => title.includes(` ${word}`));
  });
  const place = (row: T) => (row.status === 'in-progress' ? 0 : row.status === 'not-started' ? 2 : 1);
  return kept.map((row, at) => ({ row, at })).sort((a, b) => place(a.row) - place(b.row) || a.at - b.at).map((entry) => entry.row);
}
