// Biochemistry → Oxygen Carriers: 50 more practice questions for lesson 1 (owner, 2026-12-07), written
// from the lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/oxygen-carriers/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions1: Q[] = [
  // ─── S1 Two oxygen carriers ────────────────────────────────────────
  mcq('lq1-1-1', 'carrier-roles', 'Why do animals need oxygen-binding proteins?', 'Oxygen dissolves poorly in water, so plasma alone carries too little', ['Oxygen dissolves too well in water, so plasma carries too much under normal conditions', 'Oxygen is destroyed in plasma, so proteins protect it', 'Oxygen is a solid, so proteins must dissolve it'], { explanation: 'Slide 2.' }),
  mcq('lq1-1-2', 'carrier-roles', 'Where is myoglobin found?', 'In muscle, especially red muscle', ['In red blood cells in the fed state', 'In the plasma', 'In the liver only'], { explanation: 'Heart and sustained muscles.' }),
  mcq('lq1-1-3', 'carrier-roles', 'How many chains does myoglobin have?', 'One', ['Two', 'Four', 'Six'], { explanation: 'A single protein chain.' }),
  mcq('lq1-1-4', 'carrier-roles', 'What is myoglobin’s role?', 'A store of oxygen in muscle and an aid to its movement to mitochondria', ['A carrier of carbon dioxide from muscle to lungs in the liver in most tissues', 'A buffer of acid in the blood plasma', 'A catalyst for the breakdown of glycogen'], { explanation: 'Reserve supply.' }),
  mcq('lq1-1-5', 'carrier-roles', 'What is haemoglobin’s main role?', 'Collecting oxygen in the lungs and delivering it to tissues', ['Storing oxygen in muscle cells', 'Making haem in the bone marrow', 'Destroying free radicals in plasma as part of the pathway during the first step'], { explanation: 'A transport protein.' }),
  mcq('lq1-1-6', 'carrier-roles', 'Which species affect haemoglobin’s binding of oxygen but hardly affect myoglobin’s?', 'Carbon dioxide and hydrogen ions', ['Sodium and potassium', 'Glucose and fatty acids at the same time', 'Iron and zinc'], { explanation: 'Slide 2.' }),
  mcq('lq1-1-7', 'carrier-roles', 'Both proteins bind oxygen through which group?', 'Haem', ['Biotin', 'Flavin', 'Pyridoxal phosphate'], { explanation: 'A non-protein group.' }),
  mcq('lq1-1-8', 'carrier-roles', 'So where do their differences come from?', 'The protein parts', ['The haem groups', 'The iron atoms', 'The oxygen molecules'], { explanation: 'Same haem, different globin.' }),
  tf({ id: 'lq1-1-9', conceptId: 'carrier-roles', statement: 'Myoglobin and haemoglobin respond to carbon dioxide in the same way.', answer: false, explanation: 'Only haemoglobin is affected.' }),
  tf({ id: 'lq1-1-10', conceptId: 'carrier-roles', statement: 'Myoglobin releases oxygen when the cell’s supply runs low.', answer: true, explanation: 'A reserve store.' }),
  // ─── S2 The haem iron ──────────────────────────────────────────────
  mcq('lq1-2-1', 'haem-iron', 'Which atoms hold the iron in the plane of the haem?', 'The four nitrogens of the porphyrin ring', ['The four oxygens of the porphyrin ring', 'The four sulphurs of the porphyrin ring in most tissues', 'The four carbons of the porphyrin ring'], { explanation: 'Slides 4–5.' }),
  mcq('lq1-2-2', 'haem-iron', 'How many bonds can iron make in total?', 'Six', ['Two', 'Four', 'Eight'], { explanation: 'Four to ring nitrogens plus two more.' }),
  mcq('lq1-2-3', 'haem-iron', 'What are the two extra positions called?', 'The fifth and sixth coordination positions', ['The first and second ligand sites during the first step', 'The proximal and distal rings', 'The α and β positions'], { explanation: 'One on each side of the plane.' }),
  mcq('lq1-2-4', 'haem-iron', 'Which iron state binds oxygen?', 'Ferrous (Fe²⁺)', ['Ferric (Fe³⁺)', 'Both equally', 'Neither'], { explanation: 'Only ferrous.' }),
  mcq('lq1-2-5', 'haem-iron', 'What is haemoglobin with ferric iron called?', 'Methaemoglobin', ['Ferrohaemoglobin', 'Carboxyhaemoglobin', 'Oxyhaemoglobin'], { explanation: 'Or ferrihaemoglobin.' }),
  mcq('lq1-2-6', 'haem-iron', 'What is myoglobin with ferrous iron called?', 'Ferromyoglobin', ['Ferrimyoglobin', 'Metmyoglobin', 'Carboxymyoglobin'], { explanation: 'Slide 6.' }),
  mcq('lq1-2-7', 'haem-iron', 'What happens if too much haemoglobin becomes methaemoglobin?', 'The blood carries less oxygen and the patient may look blue', ['The blood carries more oxygen and the patient looks red in the cell', 'The blood clots and the patient bleeds', 'The blood thins and the patient is jaundiced'], { explanation: 'Methaemoglobin cannot bind oxygen.' }),
  tf({ id: 'lq1-2-11', conceptId: 'haem-iron', statement: 'Only ferrohaemoglobin binds oxygen.', answer: true, explanation: 'Slide 6.' }),
  tf({ id: 'lq1-2-12', conceptId: 'haem-iron', statement: 'Ferrihaemoglobin is the oxygen-carrying form.', answer: false, explanation: 'It cannot bind oxygen.' }),
  fill('lq1-2-13', 'haem-iron', 'Ferric haemoglobin is better known as ____.', ['methaemoglobin', 'methemoglobin'], { explanation: 'Ferrihaemoglobin.' }),
  // ─── S3 A compact, helical protein ─────────────────────────────────
  mcq('lq1-3-1', 'myoglobin-shape', 'Which technique first solved the structure of myoglobin?', 'X-ray crystallography', ['Electron microscopy in most cells', 'Mass spectrometry', 'Gel electrophoresis'], { explanation: 'The first protein structure.' }),
  mcq('lq1-3-2', 'myoglobin-shape', 'What fraction of myoglobin is α-helix?', 'About three-quarters', ['About one-quarter under normal conditions', 'About one-tenth', 'Almost none'], { explanation: 'About 75%.' }),
  mcq('lq1-3-3', 'myoglobin-shape', 'How many helices does myoglobin have?', 'Eight, labelled A to H', ['Four, labelled A to D', 'Twelve, labelled A to L', 'Two, labelled α and β'], { explanation: 'Slide 7.' }),
  mcq('lq1-3-4', 'myoglobin-shape', 'What is A1?', 'The first residue of helix A', ['The first helix of the protein', 'The haem group', 'The last residue of helix H'], { explanation: 'Slide 8.' }),
  mcq('lq1-3-5', 'myoglobin-shape', 'What is the stretch between helices C and D called?', 'CD', ['C–D loop only', 'The hinge', 'DC'], { explanation: 'Named after the helices it joins.' }),
  mcq('lq1-3-6', 'myoglobin-shape', 'What are the first two residues before helix A called?', 'NA1 and NA2', ['A0 and A−1', 'N1 and N2', 'HC1 and HC2'], { explanation: 'Slide 8.' }),
  mcq('lq1-3-7', 'myoglobin-shape', 'What are the five residues after helix H called?', 'HC1 to HC5', ['H9 to H13', 'NA3 to NA7', 'C1 to C5'], { explanation: 'C-terminal.' }),
  mcq('lq1-3-8', 'myoglobin-shape', 'Why is this naming system useful?', 'The same names compare equivalent positions in haemoglobins of different species', ['It lets residues be counted from the haem iron in the fed state at the same time in healthy people', 'It gives each residue a unique mass', 'It shows which residues are charged'], { explanation: 'F8 is F8 everywhere.' }),
  tf({ id: 'lq1-3-9', conceptId: 'myoglobin-shape', statement: 'Myoglobin is roughly globular and compact.', answer: true, explanation: 'About 45 × 35 × 25 Å.' }),
  tf({ id: 'lq1-3-10', conceptId: 'myoglobin-shape', statement: 'Myoglobin’s helices are mostly left-handed.', answer: false, explanation: 'Right-handed α-helices.' }),
  // ─── S4 What ends a helix ──────────────────────────────────────────
  mcq('lq1-4-1', 'helix-termination', 'Which residue best known to break helices?', 'Proline', ['Glycine', 'Leucine', 'Alanine'], { explanation: 'Slide 10.' }),
  mcq('lq1-4-2', 'helix-termination', 'Why does proline not fit inside a helix?', 'Its ring locks the backbone and removes the hydrogen needed for bonding', ['Its charge repels the backbone', 'Its sulphur reacts with the helix in the liver in most tissues in the cell', 'Its size is too small'], { explanation: 'Five-membered ring.' }),
  mcq('lq1-4-3', 'helix-termination', 'Where is proline found relative to a helix?', 'At its ends', ['In the middle', 'Only inside the haem pocket', 'Only on the surface'], { explanation: 'Slide 11.' }),
  mcq('lq1-4-4', 'helix-termination', 'How many prolines does myoglobin have?', 'Four', ['Eight', 'Twelve', 'None'], { explanation: 'Fewer than helices.' }),
  mcq('lq1-4-5', 'helix-termination', 'What does this show?', 'Other factors must also end helices', ['Proline ends every helix as part of the pathway', 'Helices end at random', 'Myoglobin has no helices'], { explanation: 'Eight helices, four prolines.' }),
  mcq('lq1-4-6', 'helix-termination', 'How can serine or threonine end a helix?', 'Its hydroxyl bonds to a backbone carbonyl in place of the helical bond', ['Its amino group binds the haem iron at the same time in healthy people under normal conditions', 'Its carboxyl group binds calcium', 'Its ring blocks the next turn'], { explanation: 'Slide 12.' }),
  tf({ id: 'lq1-4-7', conceptId: 'helix-termination', statement: 'Proline has a five-membered ring joined to its own backbone nitrogen.', answer: true, explanation: 'Pyrrolidine ring.' }),
  tf({ id: 'lq1-4-8', conceptId: 'helix-termination', statement: 'Proline is common in the middle of α-helices.', answer: false, explanation: 'It breaks them.' }),
  // ─── S5 Inside vs outside ──────────────────────────────────────────
  mcq('lq1-5-1', 'residue-distribution', 'What is found inside myoglobin?', 'Almost entirely nonpolar residues', ['Mainly charged residues in most tissues', 'Mainly amide residues', 'Mainly water molecules'], { explanation: 'Leu, Val, Met, Phe.' }),
  mcq('lq1-5-2', 'residue-distribution', 'Which residues are not found inside?', 'Glu, Asp, Lys, Arg, Gln and Asn', ['Leu, Val, Met and Phe during the first step', 'Ala, Gly and Pro', 'Thr, Tyr and Trp only'], { explanation: 'Charged and amide residues.' }),
  mcq('lq1-5-3', 'residue-distribution', 'How do Thr, Tyr and Trp sit?', 'Nonpolar part inwards, polar part outwards', ['Polar part inwards, nonpolar part outwards', 'Fully buried', 'Fully exposed'], { explanation: 'Dual character.' }),
  mcq('lq1-5-4', 'residue-distribution', 'What are the only polar residues in the interior?', 'Two histidines', ['Two lysines', 'Two glutamates', 'Two serines'], { explanation: 'Slide 16.' }),
  mcq('lq1-5-5', 'residue-distribution', 'What do those histidines form?', 'The oxygen-binding site around the haem', ['The surface binding site for water', 'The site that binds calcium', 'The site that binds iron in the gut in healthy people'], { explanation: 'A special role.' }),
  mcq('lq1-5-6', 'residue-distribution', 'What principle largely decides how a protein folds?', 'Which residues avoid water', ['Which residues are heaviest', 'Which residues are rarest', 'Which residues are acidic'], { explanation: 'Hydrophobic effect.' }),
  tf({ id: 'lq1-5-7', conceptId: 'residue-distribution', statement: 'Myoglobin’s surface carries both polar and nonpolar residues.', answer: true, explanation: 'Slides 13–16.' }),
  tf({ id: 'lq1-5-8', conceptId: 'residue-distribution', statement: 'Glutamate is commonly buried in myoglobin’s interior.', answer: false, explanation: 'Charged residues need water.' }),
  multi('lq1-5-9', 'residue-distribution', 'Which residues are found in myoglobin’s interior? Select all that apply.', ['Leucine', 'Valine', 'Methionine', 'Phenylalanine'], ['Glutamate', 'Lysine', 'Arginine'], { explanation: 'Nonpolar.' }),
];
