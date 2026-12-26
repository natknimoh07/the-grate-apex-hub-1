// Pictures for the HB2 Practicals topics (Biochemistry and Physiology), from the practical decks and the PhysioEx
// lab reports in the owner's Telegram downloads (2026-12-26). Merged into SLIDE_PICTURES (slide-pictures.ts);
// lesson id → reading-section title → pictures. A section title here must match the one in the topic's content.
import type { Illustration } from '@/data/illustrations';

const dir = '/figures/practicals';
const DECK = {
  glucose: 'Practical deck: Using a standard graph to determine glucose concentration',
  mda: 'Practical deck: Malondialdehyde (MDA) and lipid peroxidation',
  vitc: 'Practical deck: Ascorbic acid (vitamin C)',
  hct: 'Practical deck: Hematocrit estimation, March 2026',
  frog: 'PhysioEx Exercise 6, Cardiovascular Physiology: lab report, group HB 2 G1-8',
};

function pic(file: string, width: number, height: number, caption: string, credit: string, note?: string): Illustration {
  return { src: `${dir}/${file}`, width, height, caption, credit, sourceUrl: '', ...(note ? { note } : {}) };
}

export const PRACTICAL_PICTURES: Record<string, Record<string, Illustration[]>> = {
  'biochemistry-practicals-1': {
    'Plotting the graph and calculating': [
      pic('glucose-beer-graph.jpg', 881, 737, 'A calibration graph: absorbance against concentration for standards, with the unknown read off the line.', DECK.glucose, 'The points lie on a straight line through (or near) zero: that is Beer’s law holding. The unknown’s absorbance is found on the vertical axis and its concentration on the horizontal axis.'),
    ],
  },
  'biochemistry-practicals-3': {
    'Free radicals and reactive oxygen species': [
      pic('mda-stable-vs-radical.jpg', 379, 199, 'A stable molecule with paired electrons compared with a free radical with an unpaired electron.', DECK.mda, 'A stable molecule has all its electrons in pairs; the radical has one unpaired electron, which is why it reacts so readily.'),
      pic('mda-free-radical-sources.png', 1100, 776, 'How free radicals are formed.', DECK.mda, 'Notice that a radical takes an electron from a stable molecule, which then becomes a radical itself.'),
    ],
    'Lipid peroxidation: initiation, propagation, termination': [
      pic('mda-lipid-peroxidation.png', 1100, 798, 'Lipid peroxidation: initiation and propagation of the chain.', DECK.mda, 'Follow the hydrogen removed from the fatty acid, the lipid radical taking up oxygen, and the peroxyl radical starting the next cycle.'),
    ],
    'MDA as a marker, and the TBARS reaction': [
      pic('mda-tbars-reaction.jpg', 1100, 277, 'One molecule of malondialdehyde and two molecules of thiobarbituric acid form the pink TBARS adduct.', DECK.mda, 'Read the equation from left to right: one MDA plus two TBA gives the pink adduct that is measured at about 535 nm.'),
    ],
  },
  'biochemistry-practicals-4': {
    'Vitamin C: properties, functions and sources': [
      pic('vitc-structure.png', 150, 145, 'The structure of L-ascorbic acid.', DECK.vitc, 'Notice the five-membered ring and the hydroxyl groups: these give up electrons easily, which makes vitamin C a reducing agent.'),
      pic('vitc-sources.jpg', 284, 177, 'Dietary sources of vitamin C.', DECK.vitc, 'Fresh fruit and vegetables supply vitamin C; cooking and long storage destroy much of it.'),
    ],
    'Deficiency and clinical significance': [
      pic('vitc-scurvy.jpg', 304, 166, 'Swollen, bleeding gums in scurvy.', DECK.vitc, 'Look at the swollen, red gums that bleed easily: the collagen of the gum and its small vessels is weak.'),
      pic('vitc-furunculosis.jpg', 323, 155, 'Furunculosis: recurrent boils of the skin.', DECK.vitc, 'Look for the raised, inflamed boils of the skin; vitamin C is used as supportive treatment.'),
    ],
    'The 2,4-DNPH method': [
      pic('vitc-dnph.png', 338, 149, 'The structure of 2,4-dinitrophenylhydrazine (DNPH).', DECK.vitc, 'The hydrazine group (NH–NH2) is the part that couples with dehydroascorbic acid; the nitro groups make the product coloured.'),
    ],
  },
  'physiology-practicals-1': {
    'Red cells and the haematocrit': [
      pic('hct-red-cells.jpg', 800, 800, 'Red blood cells.', DECK.hct, 'Red cells are biconcave discs; there are about 4 to 5.5 million in each microlitre of blood.'),
      pic('hct-haemoglobin-oxygen.jpg', 278, 181, 'Haemoglobin carrying oxygen.', DECK.hct, 'Each red cell is packed with haemoglobin, which binds oxygen: more red cells means more oxygen carried.'),
    ],
    'Collecting the sample': [
      pic('hct-capillary-tubes.jpg', 476, 476, 'Heparinised capillary tubes.', DECK.hct, 'The thin glass tubes fill by capillary action; the heparin coating keeps the blood from clotting.'),
      pic('hct-sealing.jpg', 463, 306, 'Sealing one end of the filled tube with Cristaseal.', DECK.hct, 'Push the empty end of the filled tube into the clay to make a plug before it goes in the centrifuge.'),
    ],
    'Centrifugation and reading': [
      pic('hct-layers.png', 720, 504, 'The layers after spinning: plasma about 55%, buffy coat under 1%, red cells about 45%.', DECK.hct, 'From the bottom: red cells (about 45%), a thin buffy coat of white cells and platelets (under 1%) and plasma (about 55%).'),
      pic('hct-procedure.jpg', 460, 370, 'The procedure and how the length of the red cell column is read.', DECK.hct, 'The whole column of blood is measured, then the red cell column, and the haematocrit is the second as a percentage of the first.'),
      pic('hct-reader.jpg', 1100, 733, 'A haematocrit reader.', DECK.hct, 'Line up the bottom of the red cells with the base line and the top of the plasma with the top line, then read the percentage where the red cells end.'),
    ],
    'Interpreting the result': [
      pic('hct-ranges.jpg', 800, 501, 'Normal blood, anaemia and polycythaemia, with their haematocrit ranges.', DECK.hct, 'Compare the height of the red layer in each tube: smaller in anaemia, larger in polycythaemia.'),
    ],
  },
  'physiology-practicals-2': {
    'The experiment: stimulating the vagus': [
      pic('vagal-escape-trace.png', 870, 348, 'Oscilloscope trace, multiple stimuli (vagal escape): one beat, a standstill from about 2 s to 5 s, then the beat resumes.', DECK.frog, 'Look for the flat line, the time on the axis (seconds) and the regular beats after it.'),
    ],
  },
  'physiology-practicals-3': {
    'Epinephrine, pilocarpine and atropine': [
      pic('trace-epinephrine.png', 870, 348, 'Epinephrine: beats close together (about 78 per minute).', DECK.frog, 'Count the beats in the ten seconds shown: they are closer together than at baseline, so the rate has risen.'),
      pic('trace-pilocarpine.png', 870, 348, 'Pilocarpine: beats far apart (about 44 per minute).', DECK.frog, 'Fewer beats fit in the ten seconds and the gaps are wider, so the rate has fallen.'),
      pic('trace-atropine.png', 870, 348, 'Atropine: beats closer together than baseline (about 69 per minute).', DECK.frog, 'Compare the spacing with the baseline: the beats are a little closer, because the vagal brake has been blocked.'),
    ],
    'Digitalis': [
      pic('trace-digitalis.png', 870, 348, 'Digitalis: large, widely spaced beats (about 41 per minute).', DECK.frog, 'The beats are tall and far apart: a stronger contraction at a slower rate.'),
    ],
  },
};
