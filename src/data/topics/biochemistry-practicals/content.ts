// Biochemistry → Practicals: all four lessons (lesson 1 in content-1.ts, lessons 2–4 in content-2.ts).
import type { CLesson } from '@/data/topics/compact';
import { lessons1 } from '@/data/topics/biochemistry-practicals/content-1';
import { lessons2 } from '@/data/topics/biochemistry-practicals/content-2';

export const lessons: CLesson[] = [...lessons1, ...lessons2];
