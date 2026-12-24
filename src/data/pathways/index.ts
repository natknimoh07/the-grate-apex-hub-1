import { HB1_PATHWAYS } from './hb1';
import { HB2_PATHWAYS } from './hb2';
import type { Pathway } from './types';

export const PATHWAYS: readonly Pathway[] = [...HB1_PATHWAYS, ...HB2_PATHWAYS];

/** The pathways a lesson shows (the first is opened). */
export const pathwaysFor = (lessonId: string | null | undefined): Pathway[] => (lessonId ? PATHWAYS.filter((item) => item.lessons.includes(lessonId)) : []);
