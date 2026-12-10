// Biochemistry → Collagen Synthesis: 50 more practice questions for lesson 2 (owner, 2026-12-07), written
// from the lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/collagen-synthesis/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions2: Q[] = [
  // ─── S1 Collagen ───────────────────────────────────────────────────
  mcq('lq2-1-1', 'collagen-overview', 'How much of the body’s protein is collagen?', 'About a quarter', ['About 1%', 'About half in healthy people', 'About 90%'], { explanation: 'Most abundant protein.' }),
  mcq('lq2-1-2', 'collagen-overview', 'Which tissues contain collagen?', 'Skin, bone, tendon, cartilage, vessels and teeth', ['Only skin', 'Only bone', 'Only the liver in the cell in the fed state at the same time'], { explanation: 'Slide 13.' }),
  mcq('lq2-1-3', 'collagen-overview', 'What is a property of collagen fibres?', 'Insoluble with high tensile strength', ['Soluble with low strength in most cells', 'Elastic with high stretch', 'Fluid with no strength'], { explanation: 'Stronger than steel wire weight for weight.' }),
  mcq('lq2-1-4', 'collagen-overview', 'How do collagen fibres lie in tendons?', 'Parallel, to resist pulling in one direction', ['In layers at angles under normal conditions as part of the pathway', 'In random coils', 'In circles'], { explanation: 'Slide text.' }),
  mcq('lq2-1-5', 'collagen-overview', 'How do fibres lie in skin, bone and cornea?', 'In layers at angles, like plywood', ['Parallel in one direction', 'In random clumps', 'In a single sheet'], { explanation: 'Slides 14, 20.' }),
  mcq('lq2-1-6', 'collagen-overview', 'What extra benefit does precise layering give the cornea?', 'Transparency', ['Elasticity in the liver', 'Colour', 'Thickness'], { explanation: 'Slide text.' }),
  mcq('lq2-1-7', 'collagen-overview', 'What is collagen’s role in developing tissue?', 'It guides how cells move and organise themselves', ['It stores energy', 'It carries oxygen as part of the pathway during the first step', 'It clots blood'], { explanation: 'A directive role.' }),
  tf({ id: 'lq2-1-8', conceptId: 'collagen-overview', statement: 'Collagen is a single protein.', answer: false, explanation: 'A family of related proteins.' }),
  // ─── S2 Types of collagen ──────────────────────────────────────────
  mcq('lq2-2-1', 'collagen-types', 'Which type is the most abundant?', 'Type I', ['Type II', 'Type III', 'Type IV'], { explanation: 'About 90%.' }),
  mcq('lq2-2-2', 'collagen-types', 'What chains does type I have?', 'Two α1(I) and one α2(I)', ['Three α1(I)', 'Three α2(I)', 'One α1(I) and two α2(I)'], { explanation: 'Slide 22.' }),
  mcq('lq2-2-3', 'collagen-types', 'Where is type II found?', 'Cartilage, intervertebral disc and the vitreous', ['Skin and tendon', 'Basement membranes at the same time in healthy people', 'Blood vessels only'], { explanation: 'Slide 22.' }),
  mcq('lq2-2-4', 'collagen-types', 'Where is type III found?', 'Skin, blood vessels and internal organs', ['Cartilage', 'Bone', 'Basement membranes in most tissues in the cell'], { explanation: 'With type I.' }),
  mcq('lq2-2-5', 'collagen-types', 'Which types form fibrils alongside types I and II?', 'V and XI', ['IV and VII', 'IX and XII', 'XVII and XVIII'], { explanation: 'Slide 22.' }),
  mcq('lq2-2-6', 'collagen-types', 'What do fibril-associated collagens do?', 'Attach to other fibrils, linking them to the matrix', ['Form their own fibrils during the first step in most cells', 'Form sheets', 'Cross the membrane'], { explanation: 'Types IX and XII.' }),
  mcq('lq2-2-7', 'collagen-types', 'Which type forms the mesh of basement membranes?', 'Type IV', ['Type I', 'Type II', 'Type III'], { explanation: 'Network-forming.' }),
  mcq('lq2-2-8', 'collagen-types', 'What does type VII form?', 'Anchoring fibrils attaching epidermis to the tissue below', ['Basement membrane mesh in healthy people under normal conditions', 'Cartilage fibrils', 'Bone fibrils'], { explanation: 'Slide text.' }),
  mcq('lq2-2-9', 'collagen-types', 'Which type crosses the cell membrane?', 'Type XVII', ['Type I', 'Type IV', 'Type VII'], { explanation: 'Helps anchor cells.' }),
  mcq('lq2-2-10', 'collagen-types', 'Defects in type IV collagen affect which organ?', 'The kidneys', ['The bones', 'The heart', 'The eyes only'], { explanation: 'Filtering membranes.' }),
  mcq('lq2-2-11', 'collagen-types', 'Defects in type III affect which tissues?', 'Blood vessels and skin', ['Bone', 'Cartilage in the cell in the fed state', 'Kidney'], { explanation: 'Slide text.' }),
  tf({ id: 'lq2-2-12', conceptId: 'collagen-types', statement: 'About 20 types of collagen have been identified.', answer: true, explanation: 'Slide 22.' }),
  tf({ id: 'lq2-2-13', conceptId: 'collagen-types', statement: 'Type I collagen defects cause osteogenesis imperfecta.', answer: true, explanation: 'Slide text.' }),
  // ─── S3 Tropocollagen ──────────────────────────────────────────────
  mcq('lq2-3-1', 'collagen-composition', 'What is tropocollagen?', 'The basic unit of collagen, a triple helix of three chains', ['A single chain of collagen', 'A fibre of many collagens', 'A sugar attached to collagen in most cells in the liver in most tissues'], { explanation: 'Slide 24.' }),
  mcq('lq2-3-2', 'collagen-composition', 'How long is each chain?', 'About a thousand amino acids', ['About ten amino acids', 'About a hundred amino acids under normal conditions', 'About a million amino acids'], { explanation: 'Slide 24.' }),
  mcq('lq2-3-3', 'collagen-composition', 'What is tropocollagen’s size?', 'About 3000 Å long and 15 Å wide', ['About 300 Å long and 150 Å wide', 'About 30 Å long and 15 Å wide', 'About 3 μm long and 3 μm wide'], { explanation: 'Like a rope.' }),
  mcq('lq2-3-4', 'collagen-composition', 'What is each chain’s helix like?', 'Left-handed, extended, three residues per turn', ['Right-handed α-helix with 3.6 residues per turn', 'A flat β-sheet', 'A random coil'], { explanation: 'Like poly-L-proline.' }),
  mcq('lq2-3-5', 'collagen-composition', 'How do the three chains twist together?', 'In a right-handed superhelix', ['In a left-handed superhelix', 'In parallel without twisting', 'In a flat sheet'], { explanation: 'Opposite to the individual helix.' }),
  mcq('lq2-3-6', 'collagen-composition', 'Why does opposite twisting make it strong?', 'Tension pulls the strands tighter, like a rope', ['Tension unwinds the strands in the fed state at the same time', 'Tension breaks the bonds', 'Tension removes water'], { explanation: 'Slide text.' }),
  mcq('lq2-3-7', 'collagen-composition', 'What is the mass of tropocollagen?', '285 kDa', ['28.5 kDa', '2,850 kDa', '2.85 kDa'], { explanation: 'Slide 24.' }),
  tf({ id: 'lq2-3-8', conceptId: 'collagen-composition', statement: 'Tropocollagen is one of the longest known proteins.', answer: true, explanation: 'Slide 25.' }),
  // ─── S4 Unusual amino acid composition ─────────────────────────────
  mcq('lq2-4-1', 'collagen-composition', 'What fraction of collagen is glycine?', 'About a third', ['About 5%', 'About half in the liver', 'About 1%'], { explanation: 'Nearly every third residue.' }),
  mcq('lq2-4-2', 'collagen-composition', 'Why must every third residue be glycine?', 'It faces the crowded centre where only a hydrogen fits', ['It binds the iron in the centre as part of the pathway', 'It forms the disulphide bond', 'It carries the sugar'], { explanation: 'Smallest amino acid.' }),
  mcq('lq2-4-3', 'collagen-composition', 'How much glycine does haemoglobin have?', 'About 5%', ['About 33%', 'About 50%', 'None'], { explanation: 'Slide 30.' }),
  mcq('lq2-4-4', 'collagen-composition', 'Which two modified amino acids are in collagen?', 'Hydroxyproline and hydroxylysine', ['Phosphoserine and phosphotyrosine', 'Cystine and selenocysteine', 'Ornithine and citrulline'], { explanation: 'Rare in other proteins.' }),
  mcq('lq2-4-5', 'collagen-composition', 'What does hydroxyproline do?', 'Forms hydrogen bonds that stabilise the triple helix', ['Forms cross-links at the same time in healthy people under normal conditions', 'Carries sugars', 'Binds calcium'], { explanation: 'Slide text.' }),
  mcq('lq2-4-6', 'collagen-composition', 'What does hydroxylysine provide?', 'Sites for cross-links and sugar attachment', ['Hydrogen bonds in the helix in most tissues', 'Calcium binding', 'Iron binding'], { explanation: 'Slide text.' }),
  mcq('lq2-4-7', 'collagen-composition', 'What is the repeating pattern?', 'Glycine–X–Y', ['X–Y–Z', 'Proline–Proline–Glycine', 'Alanine–X–Y'], { explanation: 'X often proline, Y hydroxyproline.' }),
  mcq('lq2-4-8', 'collagen-composition', 'Which other fibrous proteins have repeating sequences?', 'Silk fibroin and elastin', ['Haemoglobin and myoglobin', 'Albumin and insulin', 'Trypsin and pepsin'], { explanation: 'Slide 32.' }),
  tf({ id: 'lq2-4-9', conceptId: 'collagen-composition', statement: 'Globular proteins rarely have repeating sequences.', answer: true, explanation: 'Slide 32.' }),
  tf({ id: 'lq2-4-10', conceptId: 'collagen-composition', statement: 'Collagen contains no proline.', answer: false, explanation: 'It is rich in proline.' }),
  fill('lq2-4-11', 'collagen-composition', 'Nearly every third residue of collagen is ____.', ['glycine'], { explanation: 'Gly–X–Y.' }),
];
