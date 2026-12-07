// Free Radicals and Oxygen Toxicity → the lectures' own pictures, shown in the lessons (owner, 2026-12-07).
// Each is an image embedded in "FREE RADICAL AND OXYGEN TOXICITY- Prof FAY.ppt" (deck 1) or
// "Free Radical Human Biology 2021.pptx" (deck 2), resized (at most 960 px) into
// public/figures/free-radicals-and-oxygen-toxicity/f<deck>-s<slide>-<image>.jpg. Stock photographs,
// tables set as pictures and generic cell drawings are left out.
// Merged into SLIDE_PICTURES (data/slide-pictures.ts); see data/lecture-pictures/cardiovascular-physiology.ts.
import type { Illustration } from '@/data/illustrations';

const lesson = (n: number) => `free-radicals-and-oxygen-toxicity-${n}`;
const LECTURE: Record<number, string> = { 1: 'Free Radical and Oxygen Toxicity', 2: 'Free Radical (Human Biology 2021)' };

const pic = (deck: number, slide: number, image: string, width: number, height: number, caption: string, note: string): Illustration => ({
  src: `/figures/free-radicals-and-oxygen-toxicity/f${deck}-s${slide}-${image}.jpg`,
  width,
  height,
  caption,
  credit: `Lecture slide ${slide}, ${LECTURE[deck]} (Biochemistry)`,
  sourceUrl: '',
  note,
  slide,
});

/** lesson id → reading-section title → its pictures. */
export const FREE_RADICAL_SLIDE_PICTURES: Record<string, Record<string, Illustration[]>> = {
  [lesson(2)]: {
    'Making the hydroxyl radical': [
      pic(2, 20, 'image3', 514, 316, 'From oxygen to the hydroxyl radical, and the enzymes that stop it.',
        'Oxygen gains an electron from NAD(P)H oxidases, xanthine oxidase or the mitochondria to become superoxide (O₂·⁻), which becomes hydrogen peroxide (H₂O₂). Catalase and the glutathione peroxidase systems turn H₂O₂ into water. If free iron (Fe²⁺) is present, as after ischaemia, the Fenton reaction makes the hydroxyl radical (·OH), which injures lipids, DNA and proteins. Superoxide and H₂O₂ are also signals.'),
    ],
  },
  [lesson(3)]: {
    'Mechanisms of toxicity': [
      pic(1, 17, 'image5', 960, 440, 'What free radicals do to a cell.',
        'Compare the intact cell on the left with the cell under free-radical attack on the right. The labels give the damage: lipid oxidation disrupts the bilayer, DNA attack unravels strands and causes mis-reading of base pairs, oxidised LDL accumulates and can form a foam cell, enzymes such as protein kinases may be activated, and proteins are degraded.'),
    ],
  },
  [lesson(4)]: {
    'Stopping lipid peroxidation: antioxidants as a team': [
      pic(2, 30, 'image5', 499, 298, 'Vitamin E, vitamin C and glutathione working as a team in the cell membrane.',
        'A lipid peroxyl radical (LOO·) takes a hydrogen from vitamin E (VE–OH), becoming a lipid hydroperoxide (LOOH) and leaving a vitamin E radical (VE–O·). Vitamin C (VC) gives it a hydrogen back, becoming a vitamin C radical, which is restored by glutathione (GSH → GSSG). Glutathione reductase then uses NADPH to regenerate GSH.'),
    ],
  },
  [lesson(5)]: {
    'Oxidative stress and disease': [
      pic(2, 60, 'image8', 373, 349, 'From the sources of reactive oxygen species to cancer.',
        'Reactive oxygen species come from inside the body (mitochondria, peroxisomes, cytochrome P450) and from outside it (ultraviolet light, ionising radiation, inflammatory cytokines, pathogens). Together they cause oxidative stress, which damages nucleic acids, proteins and lipids. The results are chromosomal instability, mutations, loss of organelle function and membrane damage, and ultimately cancer.'),
    ],
  },
};
