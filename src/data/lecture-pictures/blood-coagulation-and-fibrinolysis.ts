// Blood Coagulation and Fibrinolysis → the lecture's own pictures, shown in the lessons (owner, 2026-12-30).
// Taken from "Blood Coag23Dia2 [Autosaved].ppt" into public/figures/blood-coagulation-and-fibrinolysis/c1-s<slide>.jpg.
// Merged into SLIDE_PICTURES (data/slide-pictures.ts); see data/lecture-pictures/cardiovascular-physiology.ts.
import type { Illustration } from '@/data/illustrations';

const lesson = (n: number) => `blood-coagulation-and-fibrinolysis-${n}`;

const pic = (file: string, slide: number, width: number, height: number, caption: string, note: string): Illustration => ({
  src: `/figures/blood-coagulation-and-fibrinolysis/${file}.jpg`,
  width,
  height,
  caption,
  credit: `Lecture slide ${slide}, Blood Coagulation (Biochemistry)`,
  sourceUrl: '',
  note,
  slide,
});

/** lesson id → reading-section title → its pictures. */
export const COAGULATION_SLIDE_PICTURES: Record<string, Record<string, Illustration[]>> = {
  [lesson(1)]: {
    'Three pathways': [
      pic('c1-s8', 8, 1200, 960, 'The intrinsic and extrinsic pathways meet at factor X.',
        'Pink factors are inactive; yellow ones, marked “a”, are active; blue ones are helpers. Left (intrinsic): a damaged surface activates XII, then XI, then IX. Right (extrinsic): injury exposes tissue factor, which works with VIIa. Both roads end at the same place: X becomes Xa. Notice how short the extrinsic road is, which is why it acts faster.'),
      pic('c1-s9', 9, 1200, 616, 'The final common pathway, from prothrombin to a cross-linked clot.',
        'This carries on from the previous picture. With the help of Va, factor Xa turns prothrombin into thrombin. Thrombin turns fibrinogen, which is soluble, into fibrin. Factor XIIIa then cross-links the fibrin into a firm clot. The three products to remember, in order: thrombin, fibrin, cross-linked fibrin.'),
    ],
  },
  [lesson(2)]: {
    'Fibrinogen (factor I)': [
      pic('c1-s19', 19, 1200, 723, 'The structure of fibrinogen.',
        '(A) is the real shape, a long thin molecule with a knob at each end. (B) is a simple drawing of it: two identical halves joined in the middle, each with an α, a β and a γ chain. The short ends marked A and B are the fibrinopeptides. They sit at the centre, and the cleavage site is where thrombin cuts them off.'),
    ],
    'Fibrinopeptides and the fibrin monomer': [
      pic('c1-s20', 20, 1200, 560, 'Thrombin uncovers sticky ends, and fibrin assembles itself.',
        'Step 1: thrombin removes the fibrinopeptides from the centre, uncovering new ends that begin Gly-Pro-Arg and Gly-His-Arg. Step 2: these ends fit into the globular knobs of neighbouring molecules. Look at the rows below: each molecule is shifted by half a length, like bricks in a wall, which lets the fibre grow long.'),
    ],
  },
};
