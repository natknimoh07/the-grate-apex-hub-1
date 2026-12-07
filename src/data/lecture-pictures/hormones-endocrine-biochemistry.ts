// Hormones (Endocrine Biochemistry) → the lecture's own picture, shown in the lesson (owner, 2026-12-07).
// An image embedded in "PROF FAY- HORMONES NEW.ppt", resized into
// public/figures/hormones-endocrine-biochemistry/e1-s<slide>-<image>.jpg. Tables set as pictures, a photograph of
// a patient and two faint scans were left out.
// Merged into SLIDE_PICTURES (data/slide-pictures.ts); see data/lecture-pictures/cardiovascular-physiology.ts.
import type { Illustration } from '@/data/illustrations';

const lesson = (n: number) => `hormones-endocrine-biochemistry-${n}`;

/** lesson id → reading-section title → its pictures. */
export const HORMONE_SLIDE_PICTURES: Record<string, Record<string, Illustration[]>> = {
  [lesson(1)]: {
    'The endocrine glands': [
      {
        src: '/figures/hormones-endocrine-biochemistry/e1-s4-image5.jpg',
        width: 960,
        height: 585,
        caption: 'Where the main endocrine glands lie in the body.',
        credit: 'Lecture slide 4, Hormones (Biochemistry)',
        sourceUrl: '',
        note: 'Find each gland and the note beside it: the hypothalamus and pituitary in the brain, the thyroid in the neck with the parathyroids behind it, the adrenal glands on top of the kidneys, the pancreas, and the testis in men and the ovary in women.',
        slide: 4,
      },
    ],
  },
};
