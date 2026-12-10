// Biochemistry → Oxygen Carriers: 50 more practice questions for lesson 2 (owner, 2026-12-07), written
// from the lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/oxygen-carriers/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions2: Q[] = [
  // ─── S1 Two histidines ─────────────────────────────────────────────
  mcq('lq2-1-1', 'proximal-distal-histidine', 'Where does the haem sit?', 'In a pocket between helices E and F', ['On the outside surface of helix A in the cell', 'Between helices B and C', 'At the N-terminus'], { explanation: 'Slide 17.' }),
  mcq('lq2-1-2', 'proximal-distal-histidine', 'Which histidine is bonded to the iron?', 'The proximal histidine, F8', ['The distal histidine, E7 in most cells', 'Histidine C2', 'Histidine H10'], { explanation: 'Fifth coordination position.' }),
  mcq('lq2-1-3', 'proximal-distal-histidine', 'What holds the haem to the protein?', 'Only the bond to F8', ['Many bonds to every helix', 'A disulphide bond', 'A salt bridge to E7'], { explanation: 'The only bond.' }),
  mcq('lq2-1-4', 'proximal-distal-histidine', 'Where does the iron sit without oxygen?', 'About 0.3 Å out of the plane towards F8', ['In the exact centre of the plane under normal conditions', 'About 3 Å above the plane', 'On the E7 side'], { explanation: 'Pulled by the histidine.' }),
  mcq('lq2-1-5', 'proximal-distal-histidine', 'Where does oxygen bind?', 'The sixth coordination position, on the side opposite F8', ['The fifth coordination position, next to F8 in the fed state', 'The nitrogen atoms of the ring', 'The propionate groups'], { explanation: 'Slide 17.' }),
  mcq('lq2-1-6', 'proximal-distal-histidine', 'Is the distal histidine bonded to iron?', 'No', ['Yes, to the fifth position', 'Yes, to the sixth position', 'Yes, but only in haemoglobin'], { explanation: 'It sits nearby.' }),
  mcq('lq2-1-7', 'proximal-distal-histidine', 'What does E7 do for bound oxygen?', 'Forms a hydrogen bond that stabilises it', ['Forms a covalent bond that locks it in the liver', 'Repels it from the pocket', 'Converts it to water'], { explanation: 'Shapes the oxygen site.' }),
  tf({ id: 'lq2-1-8', conceptId: 'proximal-distal-histidine', statement: 'F8 is bonded to the iron.', answer: true, explanation: 'Proximal.' }),
  tf({ id: 'lq2-1-9', conceptId: 'proximal-distal-histidine', statement: 'E7 is the proximal histidine.', answer: false, explanation: 'E7 is distal.' }),
  fill('lq2-1-10', 'proximal-distal-histidine', 'The histidine bonded to the iron is called the ____ histidine.', ['proximal'], { explanation: 'F8.' }),
  // ─── S2 Keeping the iron ferrous ───────────────────────────────────
  mcq('lq2-2-1', 'preventing-oxidation', 'What happens to free haem in water with oxygen?', 'It is rapidly oxidised to methaem', ['It stays ferrous for hours', 'It binds oxygen more tightly', 'It releases iron'], { explanation: 'Slide 18.' }),
  mcq('lq2-2-2', 'preventing-oxidation', 'What forms first in free haem?', 'A haem–O₂–haem sandwich', ['A haem–CO complex', 'A haem–globin bond', 'A haem–water crystal at the same time'], { explanation: 'Electron transfer from iron.' }),
  mcq('lq2-2-3', 'preventing-oxidation', 'How does globin prevent the sandwich?', 'It buries the haem and blocks a second haem from approaching', ['It removes oxygen from the haem', 'It adds a second iron to the haem in most tissues in the cell', 'It oxidises the iron first'], { explanation: 'Slide 19.' }),
  mcq('lq2-2-4', 'preventing-oxidation', 'Which residue helps block it?', 'The distal histidine E7', ['The proximal histidine F8', 'Proline C2', 'Glycine B6'], { explanation: 'And residues around the site.' }),
  mcq('lq2-2-5', 'preventing-oxidation', 'What does the protein not do?', 'It does not bind oxygen itself', ['It does not shelter the haem during the first step', 'It does not hold the haem', 'It does not block oxidation'], { explanation: 'Haem binds oxygen.' }),
  mcq('lq2-2-6', 'preventing-oxidation', 'What does the sheltered environment allow?', 'Reversible oxygen binding again and again', ['Irreversible oxygen binding once in healthy people', 'Oxygen conversion into water', 'Iron to leave the haem'], { explanation: 'For the molecule’s whole life.' }),
  tf({ id: 'lq2-2-7', conceptId: 'preventing-oxidation', statement: 'The globin keeps the haem iron in the ferrous state.', answer: true, explanation: 'Slide 19.' }),
  tf({ id: 'lq2-2-8', conceptId: 'preventing-oxidation', statement: 'Free haem binds oxygen reversibly for a long time.', answer: false, explanation: 'Only briefly.' }),
  // ─── S3 Why CO binds less tightly ──────────────────────────────────
  mcq('lq2-3-1', 'co-binding', 'How much more strongly does free haem bind CO than O₂?', 'About 25,000 times', ['About 2.5 times', 'About 250 times', 'About 2.5 million times'], { explanation: 'Slide 21.' }),
  mcq('lq2-3-2', 'co-binding', 'How much more strongly do Mb and Hb bind CO than O₂?', 'About 200 times', ['About 20 times', 'About 25,000 times', 'The same'], { explanation: 'Reduced preference.' }),
  mcq('lq2-3-3', 'co-binding', 'How does CO prefer to bind iron?', 'In a straight line with Fe, C and O', ['At a sharp angle', 'Through the oxygen atom', 'Sideways to the haem plane in the cell'], { explanation: 'Free haem.' }),
  mcq('lq2-3-4', 'co-binding', 'How does O₂ bind?', 'At an angle (bent)', ['In a straight line', 'Through two iron atoms', 'Through the porphyrin ring'], { explanation: 'Naturally bent.' }),
  mcq('lq2-3-5', 'co-binding', 'What forces CO to bind at an angle in the protein?', 'The distal histidine sitting above the iron', ['The proximal histidine below the iron in most cells', 'The propionate side chains', 'The vinyl groups'], { explanation: 'No room to stand upright.' }),
  mcq('lq2-3-6', 'co-binding', 'Why would the body’s own CO be dangerous without this protection?', 'It would block a large fraction of haemoglobin', ['It would make haemoglobin too soluble under normal conditions', 'It would raise the pH of blood', 'It would destroy haem'], { explanation: 'Made from haem breakdown.' }),
  mcq('lq2-3-7', 'co-binding', 'Is the protection complete?', 'No, so CO poisoning is still dangerous', ['Yes, so CO is harmless', 'Yes, but only in muscle', 'No, but CO is harmless anyway'], { explanation: 'Only reduced.' }),
  tf({ id: 'lq2-3-8', conceptId: 'co-binding', statement: 'The distal histidine hinders O₂ binding as much as CO binding.', answer: false, explanation: 'O₂ binds bent anyway.' }),
  tf({ id: 'lq2-3-9', conceptId: 'co-binding', statement: 'Strained Fe–C–O geometry weakens CO binding in the protein.', answer: true, explanation: 'Slide 23.' }),
  // ─── S4 Conserved residues ─────────────────────────────────────────
  mcq('lq2-4-1', 'conserved-residues', 'How many positions are conserved in nearly all species compared?', 'Nine', ['Two', 'Twenty', 'All 150'], { explanation: 'More than 20 species.' }),
  mcq('lq2-4-2', 'conserved-residues', 'Why is glycine B6 conserved?', 'Helices B and E cross there with no room for a larger side chain', ['It binds the iron directly in the liver in most tissues in the cell', 'It binds oxygen directly', 'It terminates helix A'], { explanation: 'Slide 28.' }),
  mcq('lq2-4-3', 'conserved-residues', 'What does proline C2 do?', 'Terminates a helix', ['Binds the haem', 'Forms a disulphide', 'Binds calcium'], { explanation: 'Slide 28.' }),
  mcq('lq2-4-4', 'conserved-residues', 'What does tyrosine HC2 do?', 'Forms a bond linking helices H and F', ['Binds the iron', 'Holds the haem pocket open as part of the pathway', 'Binds oxygen'], { explanation: 'Structure.' }),
  mcq('lq2-4-5', 'conserved-residues', 'Which conserved residues contact the haem?', 'Phenylalanine CD1 and leucine F4', ['Glycine B6 and proline C2', 'Threonine C4 and lysine H10 at the same time', 'Tyrosine HC2 and serine E5'], { explanation: 'Hold it in the pocket.' }),
  mcq('lq2-4-6', 'conserved-residues', 'Which conserved residues have unclear reasons?', 'Threonine C4 and lysine H10', ['Histidine E7 and F8', 'Glycine B6 and proline C2', 'Phenylalanine CD1 and leucine F4'], { explanation: 'Slide 29.' }),
  tf({ id: 'lq2-4-7', conceptId: 'conserved-residues', statement: 'Both histidines E7 and F8 are conserved.', answer: true, explanation: 'At the oxygen-binding site.' }),
  tf({ id: 'lq2-4-8', conceptId: 'conserved-residues', statement: 'Most positions in the globin chain are identical across species.', answer: false, explanation: 'Most vary; only nine are conserved.' }),
  fill('lq2-4-9', 'conserved-residues', 'Position B6 is almost always ____.', ['glycine'], { explanation: 'Slide 28.' }),
];
