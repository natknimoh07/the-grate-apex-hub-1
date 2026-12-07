// Respiratory Physiology → the lecture's own pictures, shown in the lessons (owner, 2026-12-07).
// Each is an image embedded in "Respiratory Notes Video 5 - Copy.pptx", resized (at most 960 px) into
// public/figures/respiratory-physiology/r1-s<slide>-<image>.jpg. Blank placeholders are left out.
// Merged into SLIDE_PICTURES (data/slide-pictures.ts); see data/lecture-pictures/cardiovascular-physiology.ts.
import type { Illustration } from '@/data/illustrations';

const lesson = (n: number) => `respiratory-physiology-${n}`;

const pic = (slide: number, image: string, width: number, height: number, caption: string, note: string): Illustration => ({
  src: `/figures/respiratory-physiology/r1-s${slide}-${image}.jpg`,
  width,
  height,
  caption,
  credit: `Lecture slide ${slide}, Respiratory System (Physiology)`,
  sourceUrl: '',
  note,
  slide,
});

/** lesson id → reading-section title → its pictures. */
export const RESP_SLIDE_PICTURES: Record<string, Record<string, Illustration[]>> = {
  [lesson(1)]: {
    'Intrapleural Pressure': [
      pic(13, 'image1', 960, 715, 'Pressure relationships in the chest: atmospheric, intrapleural and intrapulmonary pressure.',
        'Find the pleural cavity between the parietal and visceral pleura: its pressure is 756 mmHg, 4 below atmospheric (760), so it is “−4 mmHg”. The lungs’ collapsing force pulls inwards while the chest wall pulls outwards, and this tug-of-war is what keeps the pleural pressure negative. Inside the airways, the intrapulmonary pressure follows atmospheric pressure between breaths.'),
    ],
  },
  [lesson(2)]: {
    'Volumes and Capacities': [
      pic(18, 'image3', 960, 573, 'The spirogram: the lung volumes and capacities drawn on one trace.',
        'The small waves are normal quiet breaths (the tidal volume). One big breath in reaches the top, and one forced breath out reaches the bottom. The boxes on the right show how the volumes add up: the vital capacity is IRV + TV + ERV, the functional residual capacity is ERV + RV, and the total lung capacity is everything. The residual volume stays in the lungs even after the hardest breath out, so the spirometer cannot measure it.'),
    ],
  },
  [lesson(5)]: {
    'The Dissociation Curve': [
      pic(49, 'image7', 960, 835, 'The shape of the haemoglobin–oxygen curve: a sigmoid (S-shaped) line.',
        'The line is flat at the bottom, steep in the middle and flat again at the top. The steep middle is where a small fall in the partial pressure of oxygen makes haemoglobin release a lot of oxygen, which is what happens in the tissues. The flat top is why saturation stays high even when the lungs’ oxygen falls a little.'),
    ],
  },
  [lesson(6)]: {
    'What Shifts the Curve': [
      pic(57, 'image8', 782, 706, 'The oxyhaemoglobin dissociation curve: normal, right-shifted and left-shifted.',
        'The blue line is normal. The red curve to the right shows the factors that lower the affinity (more carbon dioxide, more hydrogen ions, higher temperature, more 2,3-DPG), so oxygen is unloaded more easily. The green curve to the left shows the opposite changes, and fetal haemoglobin, which holds oxygen more tightly. The dotted lines mark 50% saturation at about 27 mmHg, the normal P50.'),
    ],
    'How CO₂ Is Carried': [
      pic(68, 'image9', 679, 662, 'Carbon dioxide inside a red cell: the chloride shift.',
        'CO₂ enters the red cell and becomes carbonic acid, which splits into hydrogen ions and bicarbonate. The hydrogen ions are buffered by haemoglobin (HbH⁺), so the reaction keeps going. The bicarbonate leaves the cell into the plasma, and chloride ions move in to balance the charge: this exchange is the chloride shift.'),
    ],
  },
  [lesson(8)]: {
    'Transection Experiments and the Pons': [
      pic(96, 'image10', 960, 873, 'The brainstem: midbrain, pons and medulla, with the cerebellum behind.',
        'Breathing is organised in the brainstem. The medulla (blue) holds the basic rhythm centres, the pons (purple) above it smooths and times the breath, and the midbrain (green) lies above both. Cutting the brainstem at different levels, as in the transection experiments, shows which level controls which part of the breathing pattern.'),
    ],
  },
  [lesson(9)]: {
    'Diving and Drowning': [
      pic(132, 'image11', 800, 432, 'What air is made of.',
        'Nitrogen is 78.08% and oxygen 20.95% of dry air; carbon dioxide is only 0.038%. This is why, at depth, it is the nitrogen, the largest part of the air we breathe, that dissolves in the blood in large amounts and causes nitrogen narcosis and decompression sickness.'),
    ],
  },
};
