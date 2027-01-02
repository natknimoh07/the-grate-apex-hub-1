import { BEH1_WRITTEN } from './hb3beh1';
import { BEH1_TESTS } from './hb3beh1-tests';
import { BEH2_WRITTEN } from './hb3beh2';
import { COMM2_WRITTEN } from './hb3comm2';
import { MICRO_WRITTEN } from './hb3micro';
import { PHARM2_WRITTEN } from './hb3pharm2';
import { PHARM1_WRITTEN } from './hb3pharm1';
import type { WrittenPaper } from './types';

export type { WrittenPaper, WrittenQuestion } from './types';

export const WRITTEN_PAPERS: readonly WrittenPaper[] = [...BEH1_WRITTEN, ...BEH1_TESTS, ...BEH2_WRITTEN, ...COMM2_WRITTEN, ...PHARM1_WRITTEN, ...MICRO_WRITTEN, ...PHARM2_WRITTEN];

export const writtenPapers = (courseId: string): WrittenPaper[] => WRITTEN_PAPERS.filter((paper) => paper.course === courseId);
