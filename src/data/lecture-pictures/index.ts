// The lectures' own pictures, one file per topic (see the top of each file). Merged into
// SLIDE_PICTURES by data/slide-pictures.ts. Lesson ids are unique per topic, so the maps never clash.
import type { Illustration } from '@/data/illustrations';
import { CVS_SLIDE_PICTURES } from '@/data/lecture-pictures/cardiovascular-physiology';
import { CNS_SLIDE_PICTURES } from '@/data/lecture-pictures/central-nervous-system';
import { RENAL_SLIDE_PICTURES } from '@/data/lecture-pictures/renal-physiology';
import { REPRO_SLIDE_PICTURES } from '@/data/lecture-pictures/reproductive-physiology';
import { SENSES_SLIDE_PICTURES } from '@/data/lecture-pictures/special-senses';
import { CHOLESTEROL_SLIDE_PICTURES } from '@/data/lecture-pictures/cholesterol-and-bile-biosynthesis';
import { COLLAGEN_SLIDE_PICTURES } from '@/data/lecture-pictures/collagen-synthesis';
import { FREE_RADICAL_SLIDE_PICTURES } from '@/data/lecture-pictures/free-radicals-and-oxygen-toxicity';
import { HEME_SLIDE_PICTURES } from '@/data/lecture-pictures/heme-metabolism';
import { HORMONE_SLIDE_PICTURES } from '@/data/lecture-pictures/hormones-endocrine-biochemistry';
import { IMMUNOLOGY_SLIDE_PICTURES } from '@/data/lecture-pictures/immunology';
import { OXYGEN_SLIDE_PICTURES } from '@/data/lecture-pictures/oxygen-carriers';
import { RESP_SLIDE_PICTURES } from '@/data/lecture-pictures/respiratory-physiology';
import { AMINO_ACID_SLIDE_PICTURES } from '@/data/lecture-pictures/amino-acid-metabolism';
import { COAGULATION_SLIDE_PICTURES } from '@/data/lecture-pictures/blood-coagulation-and-fibrinolysis';
import { FATTY_ACID_SLIDE_PICTURES } from '@/data/lecture-pictures/fatty-acid-biosynthesis';
import { INBORN_ERRORS_SLIDE_PICTURES } from '@/data/lecture-pictures/inborn-errors-of-metabolism';

export const LECTURE_PICTURES: Record<string, Record<string, Illustration[]>> = {
  ...CVS_SLIDE_PICTURES,
  ...CNS_SLIDE_PICTURES,
  ...RESP_SLIDE_PICTURES,
  ...RENAL_SLIDE_PICTURES,
  ...REPRO_SLIDE_PICTURES,
  ...SENSES_SLIDE_PICTURES,
  ...OXYGEN_SLIDE_PICTURES,
  ...HEME_SLIDE_PICTURES,
  ...COLLAGEN_SLIDE_PICTURES,
  ...CHOLESTEROL_SLIDE_PICTURES,
  ...FREE_RADICAL_SLIDE_PICTURES,
  ...HORMONE_SLIDE_PICTURES,
  ...IMMUNOLOGY_SLIDE_PICTURES,
  ...AMINO_ACID_SLIDE_PICTURES,
  ...COAGULATION_SLIDE_PICTURES,
  ...FATTY_ACID_SLIDE_PICTURES,
  ...INBORN_ERRORS_SLIDE_PICTURES,
};
