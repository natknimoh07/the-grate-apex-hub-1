// Fatty Acid Biosynthesis → the lectures' own pictures, shown in the lessons (owner, 2026-12-30).
// public/figures/fatty-acid-biosynthesis/a-s8.jpg is from "Fatty Acid Metabolism"; b-s8.jpg is the chart that was
// added to the second version of the deck after the lecture (never quizzed).
// Merged into SLIDE_PICTURES (data/slide-pictures.ts); see data/lecture-pictures/cardiovascular-physiology.ts.
import type { Illustration } from '@/data/illustrations';

const lesson = (n: number) => `fatty-acid-biosynthesis-${n}`;
/** The deck each file name starts with. */
const LECTURE: Record<string, string> = {
  a: 'Fatty Acid Metabolism',
  b: 'Fatty Acid Metabolism, second version (added picture)',
};

const pic = (file: string, slide: number, width: number, height: number, caption: string, note: string): Illustration => ({
  src: `/figures/fatty-acid-biosynthesis/${file}.jpg`,
  width,
  height,
  caption,
  credit: `Lecture slide ${slide}, ${LECTURE[file.split('-')[0]]} (Biochemistry)`,
  sourceUrl: '',
  note,
  slide,
});

/** lesson id → reading-section title → its pictures. */
export const FATTY_ACID_SLIDE_PICTURES: Record<string, Record<string, Illustration[]>> = {
  [lesson(5)]: {
    'The three steps (first round)': [
      pic('a-s8', 8, 447, 647, 'Fatty acid synthesis, from the first two loads to palmitate.',
        'Green is the acetyl part, orange the part from malonyl-CoA, yellow the carrier (ACP). At the top both are loaded; they join and CO₂ leaves. Then go straight down for the three steps of this section: reduce (NADPH), remove water, reduce again (NADPH). The result is butyryl-ACP, four carbons long. After six more cycles it is palmitoyl-ACP, and water then frees palmitate.'),
    ],
  },
  [lesson(7)]: {
    'ER elongation chart (added to deck B)': [
      pic('b-s8', 8, 1080, 805, 'Elongation of fatty acids in the endoplasmic reticulum (picture added to deck B).',
        'Use only the middle column: condensation, reduction, removal of water, reduction, giving a longer acyl-CoA. The box at the bottom left shows desaturation: stearoyl-CoA becomes oleoyl-CoA. Two cautions. Some cofactors are printed in the breakdown direction (NAD to NADH), whereas building uses up NADPH. And “apicoplast” shows that the chart was drawn for a parasite, not for human cells.'),
    ],
  },
};
