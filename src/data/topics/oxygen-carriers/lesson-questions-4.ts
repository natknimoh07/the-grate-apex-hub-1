// Biochemistry → Oxygen Carriers: 50 more practice questions for lesson 4 (owner, 2026-12-07), written
// from the lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/oxygen-carriers/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions4: Q[] = [
  // ─── S1 The Bohr–Haldane effect ────────────────────────────────────
  mcq('lq4-1-1', 'bohr-effect', 'What is the Bohr effect?', 'Lower pH or higher CO₂ lowers haemoglobin’s oxygen affinity', ['Lower pH or higher CO₂ raises haemoglobin’s oxygen affinity', 'Higher temperature raises haemoglobin’s iron content', 'Higher oxygen lowers haemoglobin’s CO₂ content'], { explanation: 'Slide 39.' }),
  mcq('lq4-1-2', 'bohr-effect', 'Which way does lower pH shift the curve?', 'To the right', ['To the left', 'Upwards only', 'It does not shift'], { explanation: 'Affinity falls.' }),
  mcq('lq4-1-3', 'bohr-effect', 'Does myoglobin show the Bohr effect?', 'No', ['Yes, equally', 'Yes, but weaker', 'Only at high altitude'], { explanation: 'Slide 39.' }),
  mcq('lq4-1-4', 'bohr-effect', 'Why is this useful in active tissue?', 'The tissue makes CO₂ and acid, so more oxygen is released there', ['The tissue makes oxygen, so less is needed', 'The tissue makes alkali, so haemoglobin holds oxygen at the same time', 'The tissue makes heat, so oxygen is destroyed'], { explanation: 'Where it is needed most.' }),
  mcq('lq4-1-5', 'bohr-effect', 'What happens in the lungs?', 'CO₂ is breathed out, pH rises and the curve shifts left', ['CO₂ is made, pH falls and the curve shifts right', 'CO₂ is stored, pH rises and the curve shifts right', 'CO₂ is breathed in, pH falls and the curve shifts left'], { explanation: 'Affinity rises so oxygen loads.' }),
  mcq('lq4-1-6', 'bohr-effect', 'What is the Haldane effect?', 'Binding oxygen makes haemoglobin release H⁺ and CO₂', ['Binding CO₂ makes haemoglobin bind more oxygen during the first step', 'Binding H⁺ makes haemoglobin release iron', 'Releasing oxygen makes haemoglobin bind water'], { explanation: 'The reverse relationship.' }),
  mcq('lq4-1-7', 'bohr-effect', 'What do the two effects together achieve?', 'Oxygen and CO₂ help each other to be exchanged', ['Oxygen and CO₂ compete in the lungs', 'Oxygen and CO₂ cancel each other in plasma in healthy people', 'Oxygen and CO₂ are stored in red cells'], { explanation: 'Lungs and tissues.' }),
  tf({ id: 'lq4-1-8', conceptId: 'bohr-effect', statement: 'Raising pCO₂ shifts the oxygen curve to the right.', answer: true, explanation: 'Slide 39.' }),
  tf({ id: 'lq4-1-9', conceptId: 'bohr-effect', statement: 'Haemoglobin’s affinity rises in tissues that are working hard.', answer: false, explanation: 'It falls.' }),
  // ─── S2 Who carries the Bohr protons ───────────────────────────────
  mcq('lq4-2-1', 'bohr-mechanism', 'Why does the Bohr effect work?', 'Groups on haemoglobin bind or release H⁺ depending on T or R state', ['The haem binds H⁺ directly', 'The iron changes its oxidation state in the cell in the fed state at the same time', 'The globin chains break apart'], { explanation: 'Slide 43.' }),
  mcq('lq4-2-2', 'bohr-mechanism', 'In which state do these groups bind H⁺ more strongly?', 'The T state (deoxy)', ['The R state (oxy) in most cells', 'Both equally', 'Neither'], { explanation: 'Salt bridges stabilise T.' }),
  mcq('lq4-2-3', 'bohr-mechanism', 'Which ionisable groups on haemoglobin do not contribute to the Bohr effect?', 'Those too basic or too acidic', ['Those exactly in the right range', 'Those bound to haem', 'Those on the surface only'], { explanation: 'The Bohr effect needs groups that pick up hydrogen ions in the tissues and let them go in the lungs. Groups that are too acidic or too basic hold the same charge in both places, so they play no part.' }),
  mcq('lq4-2-4', 'bohr-mechanism', 'Why do too-basic groups not contribute?', 'They stay protonated even in the lungs', ['They never bind H⁺ even in tissues under normal conditions', 'They are destroyed by oxygen', 'They bind only calcium'], { explanation: 'They never release H⁺.' }),
  mcq('lq4-2-5', 'bohr-mechanism', 'Where do contributing groups bind and release H⁺?', 'Bind in the tissues, release in the lungs', ['Bind in the lungs, release in the tissues', 'Bind and release only in the plasma', 'Never bind at all'], { explanation: 'Right range of pKa.' }),
  mcq('lq4-2-6', 'bohr-mechanism', 'What extra role does binding H⁺ in tissues serve?', 'It buffers the pH of the blood', ['It makes more haem in the fed state', 'It makes red cells', 'It makes CO₂'], { explanation: 'As acid is produced.' }),
  tf({ id: 'lq4-2-7', conceptId: 'bohr-mechanism', statement: 'Salt bridges that stabilise T also help bind H⁺.', answer: true, explanation: 'Slide 43.' }),
  tf({ id: 'lq4-2-8', conceptId: 'bohr-mechanism', statement: 'All ionisable groups on haemoglobin contribute equally.', answer: false, explanation: 'Only those in the right range.' }),
  // ─── S3 How 2,3-BPG binds ──────────────────────────────────────────
  mcq('lq4-3-1', 'bpg-binding', 'How many BPG molecules bind each haemoglobin?', 'One', ['Two', 'Four', 'Eight'], { explanation: 'Slide 51.' }),
  mcq('lq4-3-2', 'bpg-binding', 'Where does BPG bind?', 'In the central cavity between the two β chains', ['At each haem iron', 'On the outside of the α chains in the liver in most tissues', 'In the plasma'], { explanation: 'Slides 47–50.' }),
  mcq('lq4-3-3', 'bpg-binding', 'How many positive charges hold BPG?', 'Six, three from each β chain', ['Two, one from each β chain', 'Four, two from each α chain', 'Eight, four from each chain'], { explanation: 'Slide 50.' }),
  mcq('lq4-3-4', 'bpg-binding', 'Which residues provide the positive charges?', 'The α-amino group/His NA2, Lys 82 and His 143', ['Glu 6, Asp 94 and Asp 99', 'Cys 93, Ser 49 and Thr 50 at the same time in healthy people', 'Phe 42, Leu 88 and Val 67'], { explanation: 'On each β chain.' }),
  mcq('lq4-3-5', 'bpg-binding', 'In which state is the cavity wide?', 'The T state', ['The R state', 'Both', 'Neither'], { explanation: 'In R the β chains move closer.' }),
  mcq('lq4-3-6', 'bpg-binding', 'Does BPG bind oxyhaemoglobin?', 'No, only deoxyhaemoglobin', ['Yes, only oxyhaemoglobin in most tissues', 'Yes, both equally', 'No, neither'], { explanation: 'Mutually exclusive with oxygen.' }),
  mcq('lq4-3-7', 'bpg-binding', 'What does BPG do to the T state?', 'Stabilises it by cross-linking the β chains', ['Destroys it by cutting the β chains during the first step', 'Converts it into R', 'Binds calcium into it'], { explanation: 'Lowers oxygen affinity.' }),
  mcq('lq4-3-8', 'bpg-binding', 'How much BPG is in red cells?', 'About the same molar amount as haemoglobin', ['About a thousandth of haemoglobin in healthy people', 'About a hundred times haemoglobin', 'None'], { explanation: 'Slide 54.' }),
  mcq('lq4-3-9', 'bpg-binding', 'What does higher BPG do to the curve?', 'Shifts it further to the right', ['Shifts it to the left in the cell', 'Makes it hyperbolic', 'Has no effect'], { explanation: 'Slide 57.' }),
  tf({ id: 'lq4-3-10', conceptId: 'bpg-binding', statement: 'BPG carries a strong negative charge.', answer: true, explanation: 'Carboxylate and two phosphates.' }),
  tf({ id: 'lq4-3-11', conceptId: 'bpg-binding', statement: 'BPG binds at the haem.', answer: false, explanation: 'In the central cavity.' }),
  // ─── S4 Why 2,3-BPG matters ────────────────────────────────────────
  mcq('lq4-4-1', 'bpg-p50', 'What would haemoglobin’s P50 be without BPG?', 'About 1 torr', ['About 26 torr', 'About 100 torr', 'About 760 torr'], { explanation: 'Like myoglobin.' }),
  mcq('lq4-4-2', 'bpg-p50', 'What is haemoglobin’s P50 with BPG?', 'About 26 torr', ['About 1 torr', 'About 2 torr', 'About 100 torr'], { explanation: 'P50 is the oxygen pressure at which half the sites are full. Without 2,3-BPG it would be about 1 torr. With it, it rises to about 26 torr, so haemoglobin lets its oxygen go more easily.' }),
  mcq('lq4-4-3', 'bpg-p50', 'What would happen at 26 torr without BPG?', 'Haemoglobin would stay saturated and release no oxygen', ['Haemoglobin would release all its oxygen', 'Haemoglobin would release half its oxygen in most cells', 'Haemoglobin would be destroyed'], { explanation: 'Slide 53.' }),
  mcq('lq4-4-4', 'bpg-p50', 'What fraction of oxygen is released with BPG at 26 torr?', 'About half', ['None', 'All', 'About a tenth'], { explanation: 'Half saturated.' }),
  mcq('lq4-4-5', 'bpg-p50', 'When does BPG rise?', 'At high altitude, in chronic lung disease and in anaemia', ['After a meal rich in fat', 'During sleep at sea level under normal conditions as part of the pathway', 'After cooling the body'], { explanation: 'Within a day or two.' }),
  mcq('lq4-4-6', 'bpg-p50', 'What does stored blood lose?', 'Its 2,3-BPG', ['Its iron', 'Its haemoglobin', 'Its albumin'], { explanation: 'Raising affinity.' }),
  mcq('lq4-4-7', 'bpg-p50', 'What is the consequence for stored blood?', 'Haemoglobin holds oxygen more tightly until BPG is rebuilt', ['Haemoglobin releases oxygen too easily in the fed state at the same time', 'Haemoglobin cannot bind oxygen at all', 'Haemoglobin turns into myoglobin'], { explanation: 'After transfusion.' }),
  tf({ id: 'lq4-4-8', conceptId: 'bpg-p50', statement: 'BPG is essential for oxygen delivery to tissues.', answer: true, explanation: 'Slide 53.' }),
  tf({ id: 'lq4-4-9', conceptId: 'bpg-p50', statement: 'High altitude lowers red cell BPG.', answer: false, explanation: 'It raises it.' }),
  fill('lq4-4-10', 'bpg-p50', 'BPG lowers haemoglobin’s oxygen affinity about ____-fold.', ['26', 'twenty-six'], { explanation: 'P50 1 to 26 torr.' }),
  // ─── S5 Fetal haemoglobin ──────────────────────────────────────────
  mcq('lq4-5-1', 'fetal-haemoglobin', 'What is fetal haemoglobin’s composition?', 'α₂γ₂', ['α₂β₂', 'β₄', 'γ₄'], { explanation: 'Two γ chains.' }),
  mcq('lq4-5-2', 'fetal-haemoglobin', 'How does HbF’s oxygen affinity compare with HbA?', 'Higher', ['Lower', 'The same', 'Zero'], { explanation: 'Slide 56.' }),
  mcq('lq4-5-3', 'fetal-haemoglobin', 'Why does the fetus need haemoglobin with a higher oxygen affinity than the mother’s?', 'Oxygen must pass from mother’s blood to the fetus', ['Oxygen must pass from the fetus to the mother in the liver', 'Oxygen must be stored in the placenta', 'Oxygen must be destroyed in the placenta'], { explanation: 'Fetal blood must take oxygen from maternal blood across the placenta, so HbF has to hold oxygen more tightly than HbA.' }),
  mcq('lq4-5-4', 'fetal-haemoglobin', 'Which residue is at position H21 in the γ chain?', 'Serine', ['Histidine', 'Lysine', 'Aspartate'], { explanation: 'Slide 57.' }),
  mcq('lq4-5-5', 'fetal-haemoglobin', 'Which residue is at position 143 in the β chain?', 'Histidine', ['Serine', 'Alanine', 'Glutamate'], { explanation: 'Positively charged.' }),
  mcq('lq4-5-6', 'fetal-haemoglobin', 'Why does HbF bind BPG less strongly?', 'Fewer positive charges in the BPG cavity', ['More positive charges in the BPG cavity as part of the pathway', 'More iron in the haem', 'No cavity at all'], { explanation: 'Ser has no positive charge.' }),
  mcq('lq4-5-7', 'fetal-haemoglobin', 'Where is the fetal curve relative to the mother’s?', 'To the left', ['To the right', 'On top of it', 'Below it'], { explanation: 'Slide 60.' }),
  mcq('lq4-5-8', 'fetal-haemoglobin', 'What happens after birth?', 'γ chains are replaced by β chains', ['β chains are replaced by γ chains', 'α chains are lost', 'Haem is lost'], { explanation: 'Adult haemoglobin takes over.' }),
  tf({ id: 'lq4-5-9', conceptId: 'fetal-haemoglobin', statement: 'At the placenta the fetal cells are more saturated than the maternal cells at the same pO₂.', answer: true, explanation: 'Slide 60.' }),
  tf({ id: 'lq4-5-10', conceptId: 'fetal-haemoglobin', statement: 'HbF has a lower oxygen affinity than HbA.', answer: false, explanation: 'Higher.' }),
];
