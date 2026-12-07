// Oxygen Carriers → the lecture's own pictures, shown in the lessons (owner, 2026-12-07).
// Each is an image embedded in "Oxygen carriers25.ppt", resized (at most 960 px) into
// public/figures/oxygen-carriers/o1-s<slide>-<image>.jpg. Scanned textbook pages (a whole page photographed
// into a slide) are left out; only the clean figures are used.
// Merged into SLIDE_PICTURES (data/slide-pictures.ts); see data/lecture-pictures/cardiovascular-physiology.ts.
import type { Illustration } from '@/data/illustrations';

const lesson = (n: number) => `oxygen-carriers-${n}`;

const pic = (slide: number, image: string, width: number, height: number, caption: string, note: string): Illustration => ({
  src: `/figures/oxygen-carriers/o1-s${slide}-${image}.jpg`,
  width,
  height,
  caption,
  credit: `Lecture slide ${slide}, Oxygen carriers (Biochemistry)`,
  sourceUrl: '',
  note,
  slide,
});

/** lesson id → reading-section title → its pictures. */
export const OXYGEN_SLIDE_PICTURES: Record<string, Record<string, Illustration[]>> = {
  [lesson(2)]: {
    'Why CO binds less tightly': [
      pic(23, 'image6', 960, 782, 'How carbon monoxide and oxygen sit on the haem iron, with and without the distal histidine (E7).',
        'Read the three panels from left to right. In A, carbon monoxide binds an isolated haem in a straight line (Fe–C–O), which is how it likes to bind. In B, in myoglobin and haemoglobin, the distal histidine E7 gets in the way, so the carbon monoxide has to bend and binds much more weakly. In C, oxygen binds in a bent position anyway, so E7 does not hinder it (and even helps by making a hydrogen bond).'),
    ],
  },
  [lesson(3)]: {
    'Subunit contacts and the T ↔ R switch': [
      pic(33, 'image10', 503, 960, 'The α₁β₂ interface switching from the T form to the R form when oxygen binds.',
        'The two halves of the interface fit together like the teeth of a dovetail. In the T (tense) form, a tyrosine of α₁ (C7) and an aspartate of β₂ (G1) are held together by a bond. When oxygen binds, the interface slides along one tooth and the molecule snaps into the R (relaxed) form, where a different pair (G1 of α₁ and G4 of β₂, an aspartate and an asparagine) makes the contact.'),
      pic(34, 'image11', 960, 466, 'The salt bridges that hold deoxyhaemoglobin in the tense (T) state.',
        'The four chains are drawn as bars (α₁, α₂, β₁, β₂). The dashed lines are salt bridges: attractions between a positively charged group (Arg⁺, Lys⁺, His⁺, or an end NH₃⁺) and a negatively charged one (Asp⁻ or an end COO⁻), some of them between different chains. They hold the T state together; when oxygen binds they break, and the molecule relaxes into the R state.'),
    ],
    'The oxygen dissociation curve': [
      pic(37, 'image12', 913, 960, 'Oxygen dissociation curves of myoglobin and haemoglobin.',
        'The vertical axis is saturation (the fraction of binding sites holding oxygen); the horizontal axis is the oxygen pressure in torr. Myoglobin’s curve rises steeply and flattens (a hyperbola): it is almost full at very low pressures. Haemoglobin’s curve is S-shaped (sigmoid) and lies to the right, so it is full in the lungs (about 100 torr) but gives up oxygen at the lower pressures found in the tissues.'),
    ],
  },
  [lesson(4)]: {
    'The Bohr–Haldane effect': [
      pic(46, 'image16', 960, 933, 'The Bohr effect: haemoglobin’s oxygen curve at three pH values.',
        'The vertical axis (θ) is the fraction of sites holding oxygen; the horizontal axis is the oxygen pressure in kPa. As the pH falls from 7.6 to 7.4 to 7.2, the curve moves to the right: at the same oxygen pressure, haemoglobin holds less oxygen. So the acid and carbon dioxide made by working tissues make haemoglobin release more of its oxygen there.'),
    ],
    'How 2,3-BPG binds': [
      pic(49, 'image18', 614, 745, 'The binding site for 2,3-BPG (DPG) in the central cavity of deoxyhaemoglobin.',
        'Seen from the end, the four chains surround a central cavity. The pink areas are the positively charged groups of the two β chains that line the cavity and hold 2,3-bisphosphoglycerate (DPG). The cavity is wide only in the T state, which is why 2,3-BPG binds deoxyhaemoglobin and not oxyhaemoglobin.'),
    ],
  },
};
