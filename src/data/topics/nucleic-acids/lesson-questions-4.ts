// Biochemistry → Nucleic Acids: more practice questions for lesson 4 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/nucleic-acids/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions4: Q[] = [
  // ─── S1 Six steps to UMP ───────────────────────────────────────────
  mcq('lq4-1-1', 'pyrimidine-de-novo', 'How is the pyrimidine ring built?', 'The ring is made first, then attached to ribose phosphate', ['On ribose phosphate step by step as part of the pathway during the first step', 'From free bases only', 'From glucose directly'], { explanation: 'Unlike purines.' }),
  mcq('lq4-1-2', 'pyrimidine-de-novo', 'How many steps lead to UMP?', 'Six', ['Three', 'Eleven', 'Twenty'], { explanation: 'Versus eleven for purines.' }),
  mcq('lq4-1-3', 'pyrimidine-de-novo', 'Which amino acid provides N1, C4, C5 and C6?', 'Aspartate', ['Glycine', 'Glutamine', 'Serine'], { explanation: 'Slide 52.' }),
  mcq('lq4-1-4', 'pyrimidine-de-novo', 'What provides C2?', 'Bicarbonate', ['Glycine', 'Formate', 'Aspartate at the same time'], { explanation: 'Slide 52.' }),
  mcq('lq4-1-5', 'pyrimidine-de-novo', 'What provides N3?', 'The amide nitrogen of glutamine', ['Aspartate', 'Glycine', 'Ammonia from the gut in most tissues'], { explanation: 'Slide 49.' }),
  mcq('lq4-1-6', 'pyrimidine-de-novo', 'Which enzyme makes carbamoyl phosphate for pyrimidines?', 'Carbamoyl phosphate synthetase II', ['Carbamoyl phosphate synthetase I during the first step', 'Aspartate transcarbamoylase', 'Dihydroorotase'], { explanation: 'Cytosolic.' }),
  mcq('lq4-1-7', 'pyrimidine-de-novo', 'What does CPS I serve?', 'The urea cycle in mitochondria', ['Pyrimidine synthesis in healthy people', 'Purine synthesis', 'Glycolysis'], { explanation: 'Uses free ammonia.' }),
  mcq('lq4-1-8', 'pyrimidine-de-novo', 'Which enzyme closes the ring?', 'Dihydroorotase', ['Aspartate transcarbamoylase', 'OMP decarboxylase', 'Orotate phosphoribosyltransferase'], { explanation: 'Forms dihydroorotate.' }),
  mcq('lq4-1-9', 'pyrimidine-de-novo', 'Which enzyme of the pathway is in the mitochondria?', 'Dihydroorotate dehydrogenase', ['CPS II', 'ATCase', 'OMP decarboxylase in the cell in the fed state'], { explanation: 'Inner membrane.' }),
  mcq('lq4-1-10', 'pyrimidine-de-novo', 'What does orotate phosphoribosyltransferase make?', 'OMP', ['UMP', 'CTP', 'Dihydroorotate'], { explanation: 'Uses PRPP.' }),
  mcq('lq4-1-11', 'pyrimidine-de-novo', 'What does OMP decarboxylase make?', 'UMP', ['OMP', 'UTP', 'CMP'], { explanation: 'First pyrimidine nucleotide.' }),
  mcq('lq4-1-12', 'pyrimidine-de-novo', 'What is CAD?', 'A single protein carrying the first three activities', ['An antioxidant enzyme in most cells in the liver in most tissues', 'A kinase', 'A DNA polymerase'], { explanation: 'Channelling.' }),
  mcq('lq4-1-13', 'pyrimidine-de-novo', 'What does CTP synthetase use as nitrogen source?', 'Glutamine', ['Aspartate', 'Ammonia only', 'Glycine'], { explanation: 'UTP to CTP.' }),
  tf({ id: 'lq4-1-14', conceptId: 'pyrimidine-de-novo', statement: 'OMP decarboxylase needs no cofactor.', answer: true, explanation: 'Slide 61.' }),
  order('lq4-1-15', 'pyrimidine-de-novo', 'Put the pyrimidine steps in order.', ['Carbamoyl phosphate', 'Carbamoyl aspartate', 'Dihydroorotate', 'Orotate', 'OMP', 'UMP'], { explanation: 'Six steps.' }),
  // ─── S2 Regulation ─────────────────────────────────────────────────
  mcq('lq4-2-1', 'pyrimidine-regulation', 'Where is animal pyrimidine synthesis mainly controlled?', 'Carbamoyl phosphate synthetase II', ['OMP decarboxylase under normal conditions', 'ATCase', 'Dihydroorotase'], { explanation: 'First step.' }),
  mcq('lq4-2-2', 'pyrimidine-regulation', 'What inhibits CPS II?', 'UDP and UTP', ['ATP and PRPP', 'CTP only', 'Glutamine'], { explanation: 'End products.' }),
  mcq('lq4-2-3', 'pyrimidine-regulation', 'What activates CPS II?', 'ATP and PRPP', ['UTP and UDP', 'CTP', 'Azaserine'], { explanation: 'Energy and sugar-phosphate.' }),
  mcq('lq4-2-4', 'pyrimidine-regulation', 'Where is control in E. coli?', 'Aspartate transcarbamoylase', ['CPS II', 'OMP decarboxylase in the liver', 'Dihydroorotase'], { explanation: 'Classic allosteric enzyme.' }),
  mcq('lq4-2-5', 'pyrimidine-regulation', 'What does CTP do to ATCase?', 'Reduces its affinity for substrates', ['Raises its Vmax', 'Destroys it', 'Phosphorylates it as part of the pathway'], { explanation: 'Without changing Vmax.' }),
  mcq('lq4-2-6', 'pyrimidine-regulation', 'Why does ATP activate ATCase?', 'ATP signals that purines and energy are plentiful for DNA synthesis', ['ATP is a pyrimidine at the same time in healthy people under normal conditions', 'ATP is toxic', 'ATP binds iron'], { explanation: 'Balanced supply.' }),
  mcq('lq4-2-7', 'pyrimidine-regulation', 'What do mercurials do to ATCase?', 'Remove allosteric control but keep catalytic activity', ['Destroy all activity', 'Raise catalytic activity in most tissues in the cell in the fed state', 'Reverse the reaction'], { explanation: 'Subunits separate.' }),
  mcq('lq4-2-8', 'pyrimidine-regulation', 'What reverses the mercury effect?', 'Excess mercaptoethanol', ['Excess ATP during the first step', 'Excess CTP', 'Heat'], { explanation: 'Slide 65.' }),
  tf({ id: 'lq4-2-9', conceptId: 'pyrimidine-regulation', statement: 'ATCase has separate catalytic and regulatory subunits.', answer: true, explanation: 'Slide text.' }),
  // ─── S3 Orotic aciduria ────────────────────────────────────────────
  mcq('lq4-3-1', 'orotic-aciduria', 'What is orotic aciduria?', 'An inherited defect converting orotate to UMP', ['A defect of purine breakdown in healthy people under normal conditions', 'A defect of urea cycle', 'A defect of fatty acids'], { explanation: 'Only known inherited pyrimidine defect.' }),
  mcq('lq4-3-2', 'orotic-aciduria', 'Why are earlier-step defects not seen?', 'They are probably fatal before birth', ['They do not exist', 'They are harmless', 'They are fixed by diet in the cell in the fed state'], { explanation: 'Slide 63.' }),
  mcq('lq4-3-3', 'orotic-aciduria', 'What is deficient in type I?', 'Orotate phosphoribosyltransferase and OMP decarboxylase', ['OMP decarboxylase only in most cells in the liver in most tissues', 'CPS II', 'ATCase'], { explanation: 'Both enzymes.' }),
  mcq('lq4-3-4', 'orotic-aciduria', 'What is deficient in type II?', 'OMP decarboxylase only', ['Both enzymes', 'Orotate phosphoribosyltransferase only', 'CAD'], { explanation: 'Can follow 6-azauridine.' }),
  mcq('lq4-3-5', 'orotic-aciduria', 'What appears in the urine?', 'Large amounts of orotic acid', ['Uric acid under normal conditions', 'Urea', 'Xanthine'], { explanation: 'Metabolic block.' }),
  mcq('lq4-3-6', 'orotic-aciduria', 'What anaemia is seen?', 'Megaloblastic, with large red cells', ['Microcytic', 'Sickle cell', 'Haemolytic only in the fed state at the same time'], { explanation: 'Precursors cannot divide.' }),
  mcq('lq4-3-7', 'orotic-aciduria', 'What is the treatment?', 'Uridine or cytidine', ['Allopurinol in the liver', 'Folate only', 'Iron'], { explanation: 'Bypasses the block.' }),
  mcq('lq4-3-8', 'orotic-aciduria', 'Why does uridine reduce orotic acid?', 'UTP inhibits CPS II', ['UTP activates CPS II', 'UTP binds orotate', 'UTP blocks excretion'], { explanation: 'Feedback.' }),
  tf({ id: 'lq4-3-9', conceptId: 'orotic-aciduria', statement: '6-azauridine can cause a similar block.', answer: true, explanation: 'Anticancer drug.' }),
  // ─── S4 Deoxyribonucleotides and thymidylate ───────────────────────
  mcq('lq4-4-1', 'deoxyribonucleotides', 'Which enzyme makes deoxyribonucleotides?', 'Ribonucleotide reductase', ['Thymidylate synthase as part of the pathway', 'DHFR', 'dUTPase'], { explanation: 'Removes the 2′ OH.' }),
  mcq('lq4-4-2', 'deoxyribonucleotides', 'On which substrates does it act?', 'Nucleoside diphosphates', ['Nucleoside monophosphates', 'Free bases', 'DNA'], { explanation: 'Slide 66.' }),
  mcq('lq4-4-3', 'deoxyribonucleotides', 'Where do the reducing electrons come from?', 'NADPH via thioredoxin or glutaredoxin', ['NADH via FAD at the same time in healthy people', 'ATP', 'Water'], { explanation: 'Slide text.' }),
  mcq('lq4-4-4', 'deoxyribonucleotides', 'What does dUTPase do?', 'Breaks dUTP down to dUMP, keeping uracil out of DNA', ['Makes dUTP', 'Makes dTMP', 'Reduces ribose in most tissues in the cell in the fed state'], { explanation: 'Protective.' }),
  mcq('lq4-4-5', 'deoxyribonucleotides', 'What does thymidylate synthase do?', 'Methylates dUMP to dTMP', ['Reduces CDP', 'Oxidises IMP', 'Removes phosphate from dUTP'], { explanation: 'Uses methylene-THF.' }),
  mcq('lq4-4-6', 'deoxyribonucleotides', 'What happens to the folate in this reaction?', 'It is oxidised to dihydrofolate', ['It is reduced to tetrahydrofolate', 'It is destroyed', 'It is unchanged'], { explanation: 'Unusual.' }),
  mcq('lq4-4-7', 'deoxyribonucleotides', 'Which enzyme regenerates tetrahydrofolate?', 'Dihydrofolate reductase', ['Thymidylate synthase', 'Serine hydroxymethyltransferase', 'dUTPase'], { explanation: 'Uses NADPH.' }),
  mcq('lq4-4-8', 'deoxyribonucleotides', 'Which enzyme reloads THF with carbon?', 'Serine hydroxymethyltransferase', ['DHFR', 'Thymidylate synthase', 'Ribonucleotide reductase during the first step'], { explanation: 'From serine.' }),
  mcq('lq4-4-9', 'deoxyribonucleotides', 'How does fluorouracil act?', 'Its product inactivates thymidylate synthase', ['It blocks DHFR', 'It blocks ribonucleotide reductase', 'It blocks purine synthesis'], { explanation: 'Fluorodeoxyuridylate.' }),
  mcq('lq4-4-10', 'deoxyribonucleotides', 'Which drugs block dihydrofolate reductase?', 'Methotrexate and aminopterin', ['Fluorouracil in the cell in the fed state', 'Allopurinol', 'Colchicine'], { explanation: 'Slide 78.' }),
  mcq('lq4-4-11', 'deoxyribonucleotides', 'Which drug blocks the bacterial DHFR?', 'Trimethoprim', ['Methotrexate', 'Aminopterin', 'Fluorouracil'], { explanation: 'Selective.' }),
  mcq('lq4-4-12', 'deoxyribonucleotides', 'Which side effect is explained by these drugs?', 'Hair loss and bone marrow damage', ['Weight gain', 'Fever only', 'Skin colour change in most cells in the liver'], { explanation: 'Rapidly dividing normal cells.' }),
  tf({ id: 'lq4-4-13', conceptId: 'deoxyribonucleotides', statement: 'Biosynthesis makes only ribonucleotides at first.', answer: true, explanation: 'Slide 66.' }),
  // ─── S5 Pyrimidine breakdown ───────────────────────────────────────
  mcq('lq4-5-1', 'pyrimidine-degradation', 'How is cytosine converted to uracil in breakdown?', 'By removing its amino group', ['By adding a methyl group under normal conditions', 'By oxidising the ring', 'By removing the sugar'], { explanation: 'Deamination.' }),
  mcq('lq4-5-2', 'pyrimidine-degradation', 'How does ring opening begin?', 'With a reduction, not an oxidation', ['With an oxidation', 'With a phosphorylation in the fed state', 'With a methylation'], { explanation: 'Unlike purines.' }),
  mcq('lq4-5-3', 'pyrimidine-degradation', 'What does uracil give?', 'β-alanine', ['β-aminoisobutyrate', 'Uric acid', 'Urea only'], { explanation: 'Slide 79–81.' }),
  mcq('lq4-5-4', 'pyrimidine-degradation', 'What does thymine give?', 'β-aminoisobutyrate', ['β-alanine in the liver', 'Uric acid', 'Xanthine'], { explanation: 'Slide 79–81.' }),
  mcq('lq4-5-5', 'pyrimidine-degradation', 'Which CoA compounds do the end products become?', 'Malonyl-CoA and methylmalonyl-CoA', ['Acetyl-CoA and HMG-CoA as part of the pathway', 'Succinyl-CoA only', 'Propionyl-CoA only'], { explanation: 'Enter central metabolism.' }),
  mcq('lq4-5-6', 'pyrimidine-degradation', 'Why do pyrimidine breakdown defects not cause gout-like disease?', 'The products are soluble', ['They are insoluble at the same time', 'They are not made', 'They are toxic'], { explanation: 'No crystals.' }),
  tf({ id: 'lq4-5-7', conceptId: 'pyrimidine-degradation', statement: 'Uracil and thymine are broken down in the liver.', answer: true, explanation: 'Slide text.' }),
];
