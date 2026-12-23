// Pictures we drew ourselves for anatomy sections that no lecture slide or OpenStax figure covers
// (owner, 2026-12-22: "finish 100%"). Each is made from the lesson's own text by a script in
// scripts/hb2-micro/ and saved in public/figures/<topic>/. Merged into illustrationsFor.
import type { Illustration } from '@/data/illustrations';

/** lesson id → reading-section title → its pictures. */
export const ANATOMY_OWN_DRAWINGS: Record<string, Record<string, Illustration[]>> = {
  'general-anatomy-1': {
    'The names of operations': [
      {
        src: '/figures/general-anatomy/operation-names.png',
        width: 1000,
        height: 600,
        caption: 'The four endings that name operations, with an example of each.',
        credit: 'GrAte Apex drawing, made from this lesson',
        sourceUrl: '',
        note: 'Split every operation name in two: the organ and the ending. The ending tells what the surgeon does. -ectomy cuts the organ out, -otomy only cuts into it (to look or reach inside), -ostomy makes an opening that stays open and -plasty repairs or reshapes. Look for: the organ part of each example (appendic-, hyster-, thorac-, trache-); how thoracotomy and laparotomy only open a space while hysterectomy takes the organ away; and the -itis ending, which names an inflammation instead of an operation.',
      },
    ],
  },
};
