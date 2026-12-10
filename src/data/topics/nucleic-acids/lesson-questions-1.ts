// Biochemistry → Nucleic Acids: more practice questions for lesson 1 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/nucleic-acids/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions1: Q[] = [
  // ─── S1 Bases ──────────────────────────────────────────────────────
  mcq('lq1-1-1', 'nucleotide-parts', 'Which part of a nucleotide carries the genetic information?', 'The nitrogenous base', ['The phosphate group under normal conditions', 'The pentose sugar', 'The glycosidic bond'], { explanation: 'The base.' }),
  mcq('lq1-1-2', 'nucleotide-parts', 'What shape are the bases?', 'Flat and ring-shaped, so they can stack', ['Spherical', 'Long and branched in the fed state at the same time', 'Coiled helices'], { explanation: 'Aromatic heterocycles.' }),
  mcq('lq1-1-3', 'nucleotide-parts', 'Which are the purines?', 'Adenine and guanine', ['Cytosine and thymine', 'Thymine and uracil', 'Cytosine and uracil'], { explanation: 'Two fused rings.' }),
  mcq('lq1-1-4', 'nucleotide-parts', 'Which are the pyrimidines?', 'Cytosine, thymine and uracil', ['Adenine and guanine', 'Adenine and thymine', 'Guanine and cytosine in the liver'], { explanation: 'One six-membered ring.' }),
  mcq('lq1-1-5', 'nucleotide-parts', 'What rings make up a purine?', 'A six-membered ring fused to a five-membered ring', ['Two six-membered rings', 'Two five-membered rings', 'A single six-membered ring as part of the pathway'], { explanation: 'Slide 5.' }),
  mcq('lq1-1-6', 'nucleotide-parts', 'How are base atoms numbered compared with sugar atoms?', 'Base atoms plain, sugar atoms with primes', ['Base atoms with primes, sugar atoms plain', 'Both with primes', 'Both plain'], { explanation: '1, 2, 3 versus 1′, 2′, 3′.' }),
  tf({ id: 'lq1-1-7', conceptId: 'nucleotide-parts', statement: 'Purines are larger than pyrimidines.', answer: true, explanation: 'Two rings versus one.' }),
  fill('lq1-1-8', 'nucleotide-parts', 'The two purine bases are adenine and ____.', ['guanine'], { explanation: 'A and G.' }),
  // ─── S2 Nucleosides and nucleotides ────────────────────────────────
  mcq('lq1-2-1', 'nucleotide-parts', 'What is a nucleoside?', 'A base attached to a pentose sugar', ['A base attached to a phosphate', 'A sugar attached to a phosphate at the same time', 'A chain of nucleotides'], { explanation: 'No phosphate.' }),
  mcq('lq1-2-2', 'nucleotide-parts', 'Where does the base attach to the sugar?', 'Carbon 1′', ['Carbon 2′', 'Carbon 3′', 'Carbon 5′'], { explanation: 'N-glycosidic bond.' }),
  mcq('lq1-2-3', 'nucleotide-parts', 'Which nitrogen forms the glycosidic bond in purines?', 'N9', ['N1', 'N3', 'N7'], { explanation: 'Pyrimidines use N1.' }),
  mcq('lq1-2-4', 'nucleotide-parts', 'What is deoxyribose?', 'Ribose lacking the 2′ hydroxyl oxygen', ['Ribose with an extra phosphate in most tissues', 'Ribose with a base', 'A six-carbon sugar'], { explanation: 'De-oxy.' }),
  mcq('lq1-2-5', 'nucleotide-parts', 'What is a nucleotide?', 'A nucleoside with one or more phosphate groups', ['A base with a sugar only during the first step', 'A phosphate with a base', 'A chain of sugars'], { explanation: 'Usually at 5′.' }),
  mcq('lq1-2-6', 'nucleotide-parts', 'What is ATP?', 'A nucleoside triphosphate', ['A nucleoside monophosphate', 'A base', 'A nucleoside'], { explanation: 'Three phosphates.' }),
  mcq('lq1-2-7', 'nucleotide-parts', 'Which base is found only in RNA?', 'Uracil', ['Thymine', 'Cytosine', 'Guanine'], { explanation: 'RNA only.' }),
  mcq('lq1-2-8', 'nucleotide-parts', 'Which base is found only in DNA?', 'Thymine', ['Uracil', 'Adenine', 'Cytosine'], { explanation: 'DNA only.' }),
  mcq('lq1-2-9', 'nucleotide-parts', 'What do purine nucleoside names end in?', '-osine', ['-idine', '-ylate', '-ase'], { explanation: 'Adenosine, guanosine.' }),
  mcq('lq1-2-10', 'nucleotide-parts', 'What do pyrimidine nucleoside names end in?', '-idine', ['-osine', '-ase', '-ine only'], { explanation: 'Cytidine, uridine, thymidine.' }),
  mcq('lq1-2-11', 'nucleotide-parts', 'What does the “d” in dAMP mean?', 'The sugar is deoxyribose', ['The base is deaminated', 'It has a double phosphate', 'It is a dimer'], { explanation: 'Deoxyribonucleotide.' }),
  tf({ id: 'lq1-2-12', conceptId: 'nucleotide-parts', statement: 'Attaching a sugar makes the base more soluble in water.', answer: true, explanation: 'NA slide 22.' }),
  tf({ id: 'lq1-2-13', conceptId: 'nucleotide-parts', statement: 'Adenine, guanine and cytosine occur in both DNA and RNA.', answer: true, explanation: 'Slide 16.' }),
  // ─── S3 What nucleotides do ────────────────────────────────────────
  mcq('lq1-3-1', 'nucleotide-roles', 'What is the cell’s main energy currency?', 'ATP', ['GTP', 'cAMP', 'NAD⁺'], { explanation: 'Powers muscle, transport, reactions.' }),
  mcq('lq1-3-2', 'nucleotide-roles', 'What are cAMP and cGMP?', 'Second messengers', ['Energy stores', 'Sugars', 'Lipids'], { explanation: 'Relay hormone signals.' }),
  mcq('lq1-3-3', 'nucleotide-roles', 'Which coenzymes contain AMP?', 'NAD⁺, NADP⁺, FAD and CoA', ['Biotin and lipoate', 'Heme and chlorophyll in the cell', 'Thiamine only'], { explanation: 'Adenine nucleotide part.' }),
  mcq('lq1-3-4', 'nucleotide-roles', 'What is UDP-glucose used for?', 'Making glycogen', ['Making DNA', 'Making ATP', 'Making proteins'], { explanation: 'Activated glucose.' }),
  mcq('lq1-3-5', 'nucleotide-roles', 'What does SAM donate?', 'Methyl groups', ['Sulphate groups', 'Phosphate groups', 'Acetyl groups'], { explanation: 'S-adenosylmethionine.' }),
  mcq('lq1-3-6', 'nucleotide-roles', 'What does PAPS donate?', 'Sulphate groups', ['Methyl groups', 'Phosphate groups', 'Amino groups'], { explanation: 'Activated sulphate.' }),
  mcq('lq1-3-7', 'nucleotide-roles', 'What does ADP do for platelets?', 'Helps them clump together', ['Prevents clotting in most cells', 'Dissolves clots', 'Carries oxygen'], { explanation: 'Aggregation.' }),
  mcq('lq1-3-8', 'nucleotide-roles', 'What does adenosine do in the heart?', 'Helps control coronary blood flow', ['Makes ATP', 'Clots blood under normal conditions', 'Makes DNA'], { explanation: 'NA slide 25.' }),
  mcq('lq1-3-9', 'nucleotide-roles', 'What is GTP the precursor of?', 'Tetrahydrobiopterin', ['Heme', 'Cholesterol in the fed state', 'Glycogen'], { explanation: 'Needed for neurotransmitters.' }),
  mcq('lq1-3-10', 'nucleotide-roles', 'Which minor base occurs in animal DNA?', '5-methylcytosine', ['N⁶-methyladenine', 'Hypoxanthine', 'Xanthine'], { explanation: 'Controls gene activity.' }),
  tf({ id: 'lq1-3-11', conceptId: 'nucleotide-roles', statement: 'Nucleotides can act as allosteric regulators of enzymes.', answer: true, explanation: 'NA slide 25.' }),
  // ─── S4 A drug target ──────────────────────────────────────────────
  mcq('lq1-4-1', 'nucleotide-drugs', 'What is de novo synthesis?', 'Making nucleotides from simple starting materials', ['Recycling bases', 'Digesting DNA', 'Absorbing from food in the liver in most tissues in the cell'], { explanation: 'Versus salvage.' }),
  mcq('lq1-4-2', 'nucleotide-drugs', 'What is salvage?', 'Recycling bases released when nucleic acids are broken down', ['Making bases from amino acids as part of the pathway during the first step', 'Making sugar', 'Breaking nucleotides to CO₂'], { explanation: 'Cheaper.' }),
  mcq('lq1-4-3', 'nucleotide-drugs', 'Can the body break open purine and pyrimidine rings for energy?', 'No, it excretes their products', ['Yes, fully', 'Only in the liver at the same time', 'Only in muscle'], { explanation: 'NM slide 9.' }),
  mcq('lq1-4-4', 'nucleotide-drugs', 'Why are nucleotide pathways drug targets?', 'Rapidly dividing cells need lots of nucleotides', ['They are absent in cancer cells in most tissues', 'They are made only by viruses', 'They produce no energy'], { explanation: 'Cancer, bacteria, viruses.' }),
  mcq('lq1-4-5', 'nucleotide-drugs', 'Which drug is an antiviral altered nucleoside for HIV?', 'Zidovudine', ['Methotrexate', 'Allopurinol', 'Colchicine'], { explanation: 'Also lamivudine.' }),
  mcq('lq1-4-6', 'nucleotide-drugs', 'Which antiviral is used for herpes viruses?', 'Valaciclovir', ['Zidovudine', 'Lamivudine', 'Mycophenolate'], { explanation: 'NA slide 17.' }),
  tf({ id: 'lq1-4-7', conceptId: 'nucleotide-drugs', statement: 'The body can use the sugar part of nucleotides for energy.', answer: true, explanation: 'But not the rings.' }),
];
