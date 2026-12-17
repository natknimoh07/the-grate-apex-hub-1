// Amino Acid Metabolism → spelling out short forms. The engine and the rules are in src/data/spell-out.ts; this is
// the topic's own list. The lesson text carries its own marks (bold, highlights, lists), written by hand
// like Gastrointestinal and Cardiovascular Physiology (owner, 2026-12-17).
import { makeSpellOut, type Meanings } from '@/data/spell-out';

/** [short form, full meaning]. */
const MEANINGS: Meanings = [
  ['CoA', 'coenzyme A'],
  ['ATP', 'adenosine triphosphate'],
  ['ADP', 'adenosine diphosphate'],
  ['GTP', 'guanosine triphosphate'],
  ['GDP', 'guanosine diphosphate'],
  ['DNA', 'deoxyribonucleic acid'],
  ['RNA', 'ribonucleic acid'],
  ['THF', 'tetrahydrofolate'],
  ['FH₄', 'tetrahydrofolate'],
  ['FH₂', 'dihydrofolate'],
  ['SAM', 'S-adenosylmethionine'],
  ['PKU', 'phenylketonuria'],
  ['GDH', 'glutamate dehydrogenase'],
  ['PLP', 'pyridoxal phosphate, the active form of vitamin B₆'],
  ['NADPH', 'reduced nicotinamide adenine dinucleotide phosphate'],
  ['NADH', 'reduced nicotinamide adenine dinucleotide'],
  ['NAD⁺', 'nicotinamide adenine dinucleotide'],
  ['FAD', 'flavin adenine dinucleotide'],
  ['NAG', 'N-acetylglutamate'],
  ['BCAA', 'branched-chain amino acid'],
  ['BCAAs', 'branched-chain amino acids'],
  ['ALT', 'alanine aminotransferase'],
  ['AST', 'aspartate aminotransferase'],
  ['PABA', 'para-aminobenzoic acid'],
  ['HMG-CoA', 'hydroxymethylglutaryl-CoA'],
  ['L-DOPA', 'L-dihydroxyphenylalanine'],
  ['DOPA', 'dihydroxyphenylalanine'],
  ['GABA', 'gamma-aminobutyric acid'],
  ['OTC', 'ornithine transcarbamoylase'],
  ['PAPS', '3′-phosphoadenosine 5′-phosphosulphate'],
  ['LDL', 'low-density lipoprotein'],
  ['HDL', 'high-density lipoprotein'],
  ['SSRIs', 'selective serotonin reuptake inhibitors'],
  ['LSD', 'lysergic acid diethylamide'],
  ['CNS', 'central nervous system'],
  ['MSUD', 'maple syrup urine disease'],
  ['MTHFR', 'methylenetetrahydrofolate reductase'],
  ['CPS', 'carbamoyl phosphate synthetase'],
  ['BUN', 'blood urea nitrogen'],
];

/** A reading section with each short form spelled out where it is first used (in reading order). */
export const spellOutChunk = makeSpellOut(MEANINGS);
