// Biochemistry → Collagen Synthesis: 50 more practice questions for lesson 4 (owner, 2026-12-07), written
// from the lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/collagen-synthesis/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions4: Q[] = [
  // ─── S1 Procollagen peptidases control fibre formation ─────────────
  mcq('lq4-1-1', 'procollagen-processing', 'In what form is collagen secreted from the fibroblast?', 'Procollagen, with extension pieces at both ends', ['Mature fibres with cross-links', 'Single free chains without helix during the first step', 'Tropocollagen with no extensions'], { explanation: 'Slide 54.' }),
  mcq('lq4-1-2', 'procollagen-processing', 'What are the extension pieces also called?', 'Propeptides', ['Telopeptides', 'Signal peptides only', 'Prosthetic groups'], { explanation: 'At both ends of each chain.' }),
  mcq('lq4-1-3', 'procollagen-processing', 'Which enzymes cut off the extension pieces?', 'Procollagen peptidases', ['Lysyl oxidases', 'Prolyl hydroxylases in healthy people', 'Collagenases'], { explanation: 'In the extracellular space.' }),
  mcq('lq4-1-4', 'procollagen-processing', 'What is produced when the extensions are removed?', 'Tropocollagen', ['Gelatin', 'Elastin', 'Fibronectin in the cell'], { explanation: 'Ready to assemble.' }),
  mcq('lq4-1-5', 'procollagen-processing', 'What do disulphide bonds in the C-terminal extensions do?', 'Bring the three chains together in register', ['Cross-link mature fibres to each other', 'Attach sugars to the chains', 'Bind iron to the chains'], { explanation: 'Helps the helix form correctly.' }),
  mcq('lq4-1-6', 'procollagen-processing', 'Which amino acid forms the disulphide bonds in the extensions?', 'Cysteine', ['Lysine', 'Proline', 'Glycine'], { explanation: 'Slide 34 figure.' }),
  mcq('lq4-1-7', 'procollagen-processing', 'Why must the extensions keep procollagen soluble?', 'To stop fibres forming too early inside the cell', ['To make it float in plasma under normal conditions', 'To help it bind iron', 'To protect it from heat'], { explanation: 'Fibres inside the cell would cause damage.' }),
  mcq('lq4-1-8', 'procollagen-processing', 'What do the peptidases therefore control?', 'Where and when fibres form', ['How many chains are made in the fed state', 'Which sugars are added', 'How much oxygen is used'], { explanation: 'Only after removal can fibres assemble.' }),
  tf({ id: 'lq4-1-9', conceptId: 'procollagen-processing', statement: 'Procollagen is cut into tropocollagen outside the cell.', answer: true, explanation: 'Slide 54.' }),
  tf({ id: 'lq4-1-10', conceptId: 'procollagen-processing', statement: 'The extension pieces may help guide procollagen across the cell membrane.', answer: true, explanation: 'Slide 54.' }),
  // ─── S2 From molecules to fibres ───────────────────────────────────
  mcq('lq4-2-1', 'fibre-formation', 'Why do collagen molecules aggregate into fibres spontaneously?', 'Their long helix leaves many side chains exposed on the surface', ['Their helix hides all side chains inside', 'Their ends are joined by disulphide bonds in the liver in most tissues', 'Their sugars glue them together'], { explanation: 'Slide 53.' }),
  mcq('lq4-2-2', 'fibre-formation', 'How do globular proteins differ?', 'They fold compactly with side chains tucked inside', ['They fold into long extended helices as part of the pathway', 'They have no side chains', 'They are always fibrous'], { explanation: 'Slide 53.' }),
  mcq('lq4-2-3', 'fibre-formation', 'How are molecules arranged in a fibril?', 'Quarter-staggered', ['Exactly aligned side by side', 'Randomly oriented', 'Wound in a ring'], { explanation: 'Each row is shifted by a quarter of a molecule’s length.' }),
  mcq('lq4-2-4', 'fibre-formation', 'What fraction of a molecule’s length is each row shifted?', 'About a quarter', ['About a half', 'About a tenth', 'About three quarters'], { explanation: 'Slide 60.' }),
  mcq('lq4-2-5', 'fibre-formation', 'How big is the gap between end-to-end molecules in a row?', 'About 400 Å', ['About 40 Å', 'About 4000 Å', 'About 4 Å'], { explanation: 'Slide 60.' }),
  mcq('lq4-2-6', 'fibre-formation', 'What does the pattern of overlaps and gaps produce?', 'A banded appearance under the electron microscope', ['A smooth appearance under the electron microscope', 'A coloured appearance in the light', 'A fluorescent glow'], { explanation: 'Characteristic banding.' }),
  mcq('lq4-2-7', 'fibre-formation', 'What may the gaps be used for in bone?', 'Starting points for calcium phosphate crystals', ['Storing iron', 'Attaching sugars', 'Binding vitamin C at the same time in healthy people'], { explanation: 'Nucleation sites.' }),
  tf({ id: 'lq4-2-8', conceptId: 'fibre-formation', statement: 'Tropocollagen molecules are joined end to end in a row with no gap.', answer: false, explanation: 'A gap of about 400 Å separates them.' }),
  tf({ id: 'lq4-2-9', conceptId: 'fibre-formation', statement: 'Tropocollagen is 3000 Å long.', answer: true, explanation: 'Slide 60.' }),
  // ─── S3 Cross-links ────────────────────────────────────────────────
  mcq('lq4-3-1', 'collagen-crosslinks', 'What gives a collagen fibril its strength?', 'Covalent cross-links', ['Hydrogen bonds alone', 'Sugar attachments', 'Disulphide bonds in the extensions'], { explanation: 'Slides 28 and 56.' }),
  mcq('lq4-3-2', 'collagen-crosslinks', 'Which enzyme starts cross-linking?', 'Lysyl oxidase', ['Prolyl hydroxylase', 'Procollagen peptidase', 'Galactosyl transferase'], { explanation: 'Makes aldehydes from lysine.' }),
  mcq('lq4-3-3', 'collagen-crosslinks', 'What does lysyl oxidase convert the lysine amino group into?', 'An aldehyde group (allysine)', ['A hydroxyl group', 'A carboxyl group', 'A sulphydryl group in most tissues'], { explanation: 'Oxidative deamination.' }),
  mcq('lq4-3-4', 'collagen-crosslinks', 'Which metal does lysyl oxidase contain?', 'Copper', ['Iron', 'Zinc', 'Magnesium'], { explanation: 'Why copper deficiency weakens connective tissue.' }),
  mcq('lq4-3-5', 'collagen-crosslinks', 'How do two allysines join?', 'By an aldol condensation', ['By a peptide bond', 'By a disulphide bond during the first step', 'By a glycosidic bond'], { explanation: 'Gives an aldol cross-link.' }),
  mcq('lq4-3-6', 'collagen-crosslinks', 'What link joins the product to hydroxylysine?', 'A Schiff base', ['A phosphodiester bond', 'An ester bond', 'A salt bridge'], { explanation: 'Four side chains end up joined.' }),
  mcq('lq4-3-7', 'collagen-crosslinks', 'Which tendon is highly cross-linked?', 'The Achilles tendon', ['The flexible tail tendon', 'The cornea', 'The basement membrane'], { explanation: 'It bears great loads.' }),
  mcq('lq4-3-8', 'collagen-crosslinks', 'What happens to cross-linking with age?', 'It increases, so tissues become stiffer', ['It decreases, so tissues become softer', 'It stays the same', 'It disappears completely'], { explanation: 'Less elastic with age.' }),
  tf({ id: 'lq4-3-9', conceptId: 'collagen-crosslinks', statement: 'Cross-links form both within and between tropocollagen molecules.', answer: true, explanation: 'Intramolecular and intermolecular.' }),
  tf({ id: 'lq4-3-10', conceptId: 'collagen-crosslinks', statement: 'Cross-links are built from lysine side chains.', answer: true, explanation: 'Slide 56.' }),
  fill('lq4-3-11', 'collagen-crosslinks', 'The enzyme that makes aldehydes from lysine side chains is lysyl ____.', ['oxidase'], { explanation: 'Needs copper.' }),
  order('lq4-3-12', 'collagen-crosslinks', 'Put the steps of fibre building in order.', ['Procollagen is secreted', 'Peptidases cut off the extensions', 'Tropocollagen aligns into a quarter-staggered fibril', 'Lysyl oxidase makes aldehydes', 'Cross-links form'], { explanation: 'Slides 54–56.' }),
];
