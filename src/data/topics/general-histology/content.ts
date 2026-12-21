import type { CLesson } from '@/data/topics/compact';
import { lessonsA } from '@/data/topics/general-histology/content-a';
import { lessonsB } from '@/data/topics/general-histology/content-b';

export const lessons: CLesson[] = [...lessonsA, ...lessonsB];
