// Biochemistry → Collagen Synthesis: 50 more practice questions for lesson 3 (owner, 2026-12-07), written
// from the lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/collagen-synthesis/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions3: Q[] = [
  // ─── S1 Overview of collagen synthesis ─────────────────────────────
  mcq('lq3-1-1', 'synthesis-overview', 'Where are collagen chains first made?', 'On ribosomes of the rough endoplasmic reticulum', ['In the nucleus', 'In the mitochondria', 'In the extracellular matrix during the first step'], { explanation: 'Slide 33.' }),
  mcq('lq3-1-2', 'synthesis-overview', 'What happens to proline and lysine while chains are still separate?', 'Some are hydroxylated', ['Some are methylated', 'Some are removed', 'Some are cross-linked'], { explanation: 'Slide 33.' }),
  mcq('lq3-1-3', 'synthesis-overview', 'What happens to some hydroxylysines?', 'They receive sugar groups', ['They receive phosphates', 'They lose their amino groups', 'They become proline'], { explanation: 'Glycosylation.' }),
  mcq('lq3-1-4', 'synthesis-overview', 'What first holds the three chains together?', 'Disulphide bonds between C-terminal extension pieces', ['Peptide bonds', 'Glycosidic bonds', 'Salt bridges at N-terminals in healthy people under normal conditions'], { explanation: 'Help the helix form correctly.' }),
  mcq('lq3-1-5', 'synthesis-overview', 'What is procollagen?', 'The triple helix with extension pieces at both ends', ['The mature fibre', 'A single chain', 'A sugar-free fibril in the cell in the fed state at the same time'], { explanation: 'Secreted from the cell.' }),
  mcq('lq3-1-6', 'synthesis-overview', 'What happens outside the cell to procollagen?', 'Enzymes cut off the extension pieces to give tropocollagen', ['Sugars are added', 'Hydroxyl groups are added in most cells in the liver in most tissues', 'Disulphides are formed'], { explanation: 'Step 5.' }),
  mcq('lq3-1-7', 'synthesis-overview', 'What do tropocollagen molecules do next?', 'Assemble into fibrils near the cell surface', ['Return into the cell', 'Dissolve in plasma', 'Form basement membrane under normal conditions'], { explanation: 'Step 6.' }),
  mcq('lq3-1-8', 'synthesis-overview', 'What is the last step?', 'Covalent cross-links form between molecules', ['Hydroxylation of proline in the fed state at the same time', 'Glycosylation of lysine', 'Ribosome binding'], { explanation: 'Mature, strong fibres.' }),
  tf({ id: 'lq3-1-9', conceptId: 'synthesis-overview', statement: 'Collagen synthesis starts inside the fibroblast and finishes outside it.', answer: true, explanation: 'Slide text.' }),
  order('lq3-1-10', 'synthesis-overview', 'Put the steps in order.', ['Chains made on ribosomes', 'Hydroxylation and glycosylation', 'Triple helix forms', 'Procollagen is secreted', 'Extension pieces are cut off', 'Fibrils assemble', 'Cross-links form'], { explanation: 'Seven steps.' }),
  // ─── S2 Hydroxyproline and hydroxylysine ───────────────────────────
  mcq('lq3-2-1', 'hydroxylated-residues', 'Is there a genetic code for hydroxyproline?', 'No', ['Yes, GCU', 'Yes, CCC', 'Yes, AAA'], { explanation: 'Slide 36.' }),
  mcq('lq3-2-2', 'hydroxylated-residues', 'What happens if free hydroxyproline is supplied to cells?', 'It is not built into collagen', ['It is built into collagen in the liver', 'It is turned into proline', 'It is toxic'], { explanation: 'Only proline is.' }),
  mcq('lq3-2-3', 'hydroxylated-residues', 'How is hydroxyproline made?', 'Proline is built in first and hydroxylated afterwards', ['Hydroxyproline is made in the blood', 'Hydroxyproline is made from lysine', 'Hydroxyproline is absorbed from the diet as part of the pathway'], { explanation: 'Post-translational.' }),
  mcq('lq3-2-4', 'hydroxylated-residues', 'What is a post-translational modification?', 'A change made after the protein chain is built', ['A change made during transcription at the same time', 'A change made in the nucleus', 'A change made to DNA'], { explanation: 'Slide text.' }),
  mcq('lq3-2-5', 'hydroxylated-residues', 'Which vitamin is essential for hydroxylation?', 'Vitamin C', ['Vitamin A', 'Vitamin D', 'Vitamin K'], { explanation: 'Ascorbate.' }),
  tf({ id: 'lq3-2-6', conceptId: 'hydroxylated-residues', statement: 'Proline is the precursor of hydroxyproline in collagen.', answer: true, explanation: 'Slide 36.' }),
  // ─── S3 Prolyl hydroxylase ─────────────────────────────────────────
  mcq('lq3-3-1', 'prolyl-hydroxylase', 'Which enzyme adds a hydroxyl group to proline?', 'Prolyl-4-hydroxylase', ['Lysyl oxidase', 'Prolyl isomerase', 'Collagenase'], { explanation: 'Slide 40.' }),
  mcq('lq3-3-2', 'prolyl-hydroxylase', 'What type of enzyme is it?', 'A dioxygenase', ['A kinase', 'A hydrolase', 'A transferase'], { explanation: 'Uses both atoms of O₂.' }),
  mcq('lq3-3-3', 'prolyl-hydroxylase', 'Which metal is at its active site?', 'Ferrous iron (Fe²⁺)', ['Zinc', 'Copper', 'Magnesium during the first step'], { explanation: 'Slide 41.' }),
  mcq('lq3-3-4', 'prolyl-hydroxylase', 'Which three things does it need?', 'Oxygen, α-ketoglutarate and ascorbate', ['ATP, NADH and biotin', 'Glucose, calcium and zinc in healthy people', 'CoA, FAD and lipoate'], { explanation: 'Slide 41.' }),
  mcq('lq3-3-5', 'prolyl-hydroxylase', 'Where does the second oxygen atom end up?', 'In succinate, from α-ketoglutarate', ['In water only', 'In proline', 'In carbon dioxide only in the cell'], { explanation: 'With release of CO₂.' }),
  mcq('lq3-3-6', 'prolyl-hydroxylase', 'What does ascorbate do?', 'Reduces the iron back to Fe²⁺', ['Oxidises the iron to Fe³⁺ in most cells', 'Binds oxygen', 'Carries proline'], { explanation: 'Keeps the enzyme working.' }),
  mcq('lq3-3-7', 'prolyl-hydroxylase', 'Which animals cannot make vitamin C?', 'Humans, other primates and guinea pigs', ['All mammals', 'Dogs and cats', 'Cattle and sheep under normal conditions'], { explanation: 'Slide text.' }),
  tf({ id: 'lq3-3-8', conceptId: 'prolyl-hydroxylase', statement: 'Ferric iron inactivates prolyl hydroxylase.', answer: true, explanation: 'Ascorbate rescues it.' }),
  tf({ id: 'lq3-3-9', conceptId: 'prolyl-hydroxylase', statement: 'Most animals must obtain vitamin C from their diet.', answer: false, explanation: 'Most make their own.' }),
  // ─── S4 Where hydroxylation happens ────────────────────────────────
  mcq('lq3-4-1', 'hydroxylation-rules', 'Which proline residues does prolyl hydroxylase act on?', 'Those in newly made collagen chains, not free proline', ['Free proline in the blood in the fed state at the same time', 'Proline in mature fibres', 'Proline in any protein'], { explanation: 'Slide text.' }),
  mcq('lq3-4-2', 'hydroxylation-rules', 'Why does it act before the triple helix forms?', 'The helix hides the prolines from the enzyme', ['The helix destroys the enzyme in the liver in most tissues', 'The helix needs oxygen', 'The helix binds iron'], { explanation: 'Slide text.' }),
  mcq('lq3-4-3', 'hydroxylation-rules', 'Which prolines are hydroxylated?', 'Those just before a glycine (Y position)', ['Those just after a glycine (X position)', 'Those at the N-terminus only', 'All prolines'], { explanation: 'Gly–X–Y.' }),
  mcq('lq3-4-4', 'hydroxylation-rules', 'Which enzyme hydroxylates carbon 3 of proline?', 'Prolyl-3-hydroxylase', ['Prolyl-4-hydroxylase', 'Lysyl hydroxylase', 'Lysyl oxidase'], { explanation: 'A few prolines.' }),
  mcq('lq3-4-5', 'hydroxylation-rules', 'Which enzyme hydroxylates lysine at carbon 5?', 'Lysyl hydroxylase', ['Prolyl-4-hydroxylase', 'Lysyl oxidase', 'Prolyl-3-hydroxylase'], { explanation: 'Needs Fe²⁺, O₂, α-KG and ascorbate.' }),
  mcq('lq3-4-6', 'hydroxylation-rules', 'What does α,α′-bipyridyl do?', 'Pulls iron out of prolyl hydroxylase', ['Adds iron to prolyl hydroxylase at the same time', 'Oxidises proline', 'Blocks collagen secretion'], { explanation: 'An iron chelator.' }),
  mcq('lq3-4-7', 'hydroxylation-rules', 'What happens to unhydroxylated collagen at 37 °C?', 'It does not form a stable triple helix', ['It forms a stable triple helix in most tissues', 'It forms a double helix', 'It is secreted as fibres'], { explanation: 'Only below about 24 °C.' }),
  tf({ id: 'lq3-4-8', conceptId: 'hydroxylation-rules', statement: 'Hydroxyproline makes the helix stable at body temperature.', answer: true, explanation: 'Slide 45.' }),
  // ─── S5 Melting and the stability of the helix ─────────────────────
  mcq('lq3-5-1', 'helix-stability', 'What holds the triple helix together?', 'Many weak hydrogen bonds working together', ['A few strong covalent bonds during the first step', 'Disulphide bonds', 'Metal ions'], { explanation: 'Slide 47.' }),
  mcq('lq3-5-2', 'helix-stability', 'What does “melting” of collagen produce?', 'Gelatin, a random coil', ['A larger triple helix in healthy people', 'Free amino acids', 'Elastin'], { explanation: 'Slide 48.' }),
  mcq('lq3-5-3', 'helix-stability', 'Why does the helix melt abruptly?', 'All the bonds act cooperatively', ['The enzymes switch on in the cell', 'The oxygen runs out', 'The sugars detach'], { explanation: 'Narrow temperature range.' }),
  mcq('lq3-5-4', 'helix-stability', 'What is Tm?', 'The temperature at which half the helix is lost', ['The temperature at which collagen is made in most cells', 'The temperature at which fibres shrink', 'The temperature of the body'], { explanation: 'Melting temperature.' }),
  mcq('lq3-5-5', 'helix-stability', 'What is Ts?', 'The shrinkage temperature of intact fibres', ['The melting temperature of single chains under normal conditions', 'The synthesis temperature', 'The storage temperature'], { explanation: 'Slide 49.' }),
  mcq('lq3-5-6', 'helix-stability', 'What determines stability of the helix?', 'Its content of proline and hydroxyproline', ['Its content of glycine only in the fed state', 'Its content of sugars', 'Its content of lysine'], { explanation: 'Imino acids.' }),
  mcq('lq3-5-7', 'helix-stability', 'At what temperature does calf skin collagen melt?', 'About 39 °C', ['About 16 °C', 'About 70 °C', 'About 4 °C'], { explanation: 'Warm-blooded.' }),
  mcq('lq3-5-8', 'helix-stability', 'At what temperature does cod collagen melt?', 'About 16 °C', ['About 39 °C', 'About 70 °C', 'About 37 °C'], { explanation: 'Cold-water fish.' }),
  tf({ id: 'lq3-5-9', conceptId: 'helix-stability', statement: 'Each species’ collagen is just stable enough for its body temperature.', answer: true, explanation: 'Slide 49.' }),
  tf({ id: 'lq3-5-10', conceptId: 'helix-stability', statement: 'More imino acids lower the melting temperature.', answer: false, explanation: 'They raise it.' }),
  // ─── S6 Sugars on hydroxylysine ────────────────────────────────────
  mcq('lq3-6-1', 'hydroxylated-residues', 'Which disaccharide is attached to hydroxylysine?', 'Galactose and glucose', ['Glucose and fructose in the liver', 'Lactose', 'Sucrose'], { explanation: 'Slide 50.' }),
  mcq('lq3-6-2', 'hydroxylated-residues', 'Which enzyme adds the first sugar?', 'Galactosyl transferase', ['Glucosyl transferase as part of the pathway', 'Lysyl oxidase', 'Prolyl hydroxylase'], { explanation: 'Galactose to hydroxylysine.' }),
  mcq('lq3-6-3', 'hydroxylated-residues', 'Which enzyme adds the second sugar?', 'Glucosyl transferase', ['Galactosyl transferase', 'Lysyl hydroxylase', 'Procollagen peptidase'], { explanation: 'Glucose to galactose.' }),
  mcq('lq3-6-4', 'hydroxylated-residues', 'When are the sugars added?', 'Before the chains form the triple helix', ['After fibril assembly at the same time in healthy people', 'After secretion', 'After cross-linking'], { explanation: 'Slide 50.' }),
  mcq('lq3-6-5', 'hydroxylated-residues', 'How many carbohydrate units does tendon type I collagen have?', 'About 6 per molecule', ['About 110 per molecule', 'None', 'About 1,000 per molecule'], { explanation: 'Slide 51.' }),
  mcq('lq3-6-6', 'hydroxylated-residues', 'How many does lens capsule type IV have?', 'About 110 per molecule', ['About 6 per molecule in most tissues', 'None', 'About 2 per molecule'], { explanation: 'Slide 51.' }),
  tf({ id: 'lq3-6-7', conceptId: 'hydroxylated-residues', statement: 'Little sugar suits tightly packed fibres.', answer: true, explanation: 'More sugar suits looser networks.' }),
];
