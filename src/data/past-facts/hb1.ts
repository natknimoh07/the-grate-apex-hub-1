import type { PastFactsByLesson, PastSkips } from '@/data/past-facts/types';
import { HB1_ALGEBRA_FACTS } from '@/data/past-facts/hb1-algebra';
import { HB1_ANATOMY_FACTS } from '@/data/past-facts/hb1-anatomy';
import { HB1_BEHAVIOURAL_FACTS } from '@/data/past-facts/hb1-behavioural';
import { HB1_BIOCHEMISTRY_FACTS } from '@/data/past-facts/hb1-biochemistry';
import { HB1_BIOLCHEM_FACTS } from '@/data/past-facts/hb1-biolchem';
import { HB1_BMC_FACTS } from '@/data/past-facts/hb1-bmc';
import { HB1_CELLSTRUCT_FACTS } from '@/data/past-facts/hb1-cellstruct';
import { HB1_COMMSKILLS_FACTS } from '@/data/past-facts/hb1-commskills';
import { HB1_COMPAPP_FACTS } from '@/data/past-facts/hb1-compapp';
import { HB1_ENTOMOLOGY_FACTS } from '@/data/past-facts/hb1-entomology';
import { HB1_MEDGEN_FACTS } from '@/data/past-facts/hb1-medgen';
import { HB1_PHYSIOLOGY_FACTS } from '@/data/past-facts/hb1-physiology';
import { HB1_STATS_FACTS } from '@/data/past-facts/hb1-stats';
import { HB1_HB3PARAVIR_FACTS } from '@/data/past-facts/hb1-hb3paravir';
import { HB1_HB3BEH1_FACTS } from '@/data/past-facts/hb1-hb3beh1';
import { HB1_HB3BEH2_FACTS } from '@/data/past-facts/hb1-hb3beh2';
import { HB1_HB3MICRO_FACTS } from '@/data/past-facts/hb1-hb3micro';
import { HB1_HB3PATH1_FACTS } from '@/data/past-facts/hb1-hb3path1';
import { HB1_HB3PATH2_FACTS } from '@/data/past-facts/hb1-hb3path2';
import { HB1_HB3PHARM1_FACTS } from '@/data/past-facts/hb1-hb3pharm1';
import { HB1_HB3PHARM2_FACTS } from '@/data/past-facts/hb1-hb3pharm2';
import { HB1_HB3COMM1_FACTS } from '@/data/past-facts/hb1-hb3comm1';
import { HB1_HB3COMM2_FACTS } from '@/data/past-facts/hb1-hb3comm2';
import { HB1_SKIPS } from '@/data/past-facts/hb1-skips';
import { HB1_MEDGEN_SKIPS } from '@/data/past-facts/hb1-medgen-skips';
import { HB1_HB3PHARM2_SKIPS } from '@/data/past-facts/hb1-hb3pharm2-skips';

/**
 * "Asked in past papers" for the HB1 lessons (owner, 2026-12-22: "now do the same for HB1 past questions").
 * Same shape as the HB2 statements (types.ts) but kept apart: the keys are HB1 lesson ids and the question ids
 * belong to public/curriculum/<course>.json. hb1LessonBody adds them as the last section of the lesson, and
 * scripts/hb1-review/lesson-sets.mjs gives each named question to that lesson's practice.
 */
export const HB1_PAST_FACTS: PastFactsByLesson = { ...HB1_ALGEBRA_FACTS, ...HB1_ANATOMY_FACTS, ...HB1_BEHAVIOURAL_FACTS, ...HB1_BIOCHEMISTRY_FACTS, ...HB1_BIOLCHEM_FACTS, ...HB1_BMC_FACTS, ...HB1_CELLSTRUCT_FACTS, ...HB1_COMMSKILLS_FACTS, ...HB1_COMPAPP_FACTS, ...HB1_ENTOMOLOGY_FACTS, ...HB1_MEDGEN_FACTS, ...HB1_PHYSIOLOGY_FACTS, ...HB1_STATS_FACTS, ...HB1_HB3PARAVIR_FACTS, ...HB1_HB3BEH1_FACTS, ...HB1_HB3BEH2_FACTS,
  ...HB1_HB3MICRO_FACTS, ...HB1_HB3PATH1_FACTS, ...HB1_HB3PATH2_FACTS, ...HB1_HB3PHARM1_FACTS, ...HB1_HB3PHARM2_FACTS, ...HB1_HB3COMM1_FACTS, ...HB1_HB3COMM2_FACTS };

/** HB1 past questions deliberately not taught, with the reason (listed in docs/hb1-past-question-gaps.json). */
export const HB1_PAST_SKIPS: PastSkips = { ...HB1_SKIPS, ...HB1_MEDGEN_SKIPS, ...HB1_HB3PHARM2_SKIPS };
