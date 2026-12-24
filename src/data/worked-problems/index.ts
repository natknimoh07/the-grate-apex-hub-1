import { ALGEBRA } from './algebra';
import { BIOLCHEM } from './biolchem';
import { GENETICS } from './genetics';
import { STATS } from './stats';
import type { ProblemTemplate } from './types';

export const PROBLEM_TEMPLATES: readonly ProblemTemplate[] = [...ALGEBRA, ...STATS, ...BIOLCHEM, ...GENETICS];

export const problemsFor = (lessonId: string | undefined | null): ProblemTemplate[] => PROBLEM_TEMPLATES.filter((item) => item.lesson === lessonId || (!!lessonId && !!item.also?.includes(lessonId)));
