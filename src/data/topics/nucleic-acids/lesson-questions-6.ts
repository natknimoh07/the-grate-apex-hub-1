// Biochemistry → Nucleic Acids: more practice questions for lesson 6 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/nucleic-acids/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions6: Q[] = [
  // ─── S1 Three rules ────────────────────────────────────────────────
  mcq('lq6-1-1', 'replication-rules', 'What does semiconservative replication mean?', 'Each new molecule has one old and one new strand', ['Both strands are new', 'Both strands are old', 'Only one molecule is made as part of the pathway during the first step'], { explanation: 'Meselson and Stahl.' }),
  mcq('lq6-1-2', 'replication-rules', 'What did Meselson and Stahl use?', 'Heavy nitrogen (¹⁵N) and normal nitrogen (¹⁴N)', ['Radioactive phosphorus at the same time in healthy people', 'Heavy carbon only', 'Fluorescent dyes'], { explanation: 'Density gradient.' }),
  mcq('lq6-1-3', 'replication-rules', 'What density was DNA after one generation?', 'Intermediate', ['Heavy', 'Light', 'Mixed heavy and light'], { explanation: 'Half heavy, half light.' }),
  mcq('lq6-1-4', 'replication-rules', 'What did DNA look like after two generations?', 'Half intermediate and half light', ['All heavy', 'All intermediate in most tissues', 'All light'], { explanation: 'As predicted.' }),
  mcq('lq6-1-5', 'replication-rules', 'What does bidirectional mean?', 'Two forks move away from the origin in opposite directions', ['Replication goes one way only', 'Replication starts at both ends during the first step in most cells', 'Two origins meet'], { explanation: 'Slide 62.' }),
  mcq('lq6-1-6', 'replication-rules', 'What are origins rich in?', 'A–T pairs', ['G–C pairs', 'Histones', 'Methyl groups'], { explanation: 'Easier to separate.' }),
  mcq('lq6-1-7', 'replication-rules', 'In which direction can polymerases add nucleotides?', '5′ to 3′ only', ['3′ to 5′ only', 'Both directions', 'Neither'], { explanation: 'Adds to the 3′ end.' }),
  mcq('lq6-1-8', 'replication-rules', 'What is the leading strand?', 'The strand made continuously towards the fork', ['The strand made away from the fork in healthy people', 'The RNA primer', 'The template'], { explanation: 'Semidiscontinuous.' }),
  mcq('lq6-1-9', 'replication-rules', 'What are Okazaki fragments?', 'Short pieces of the lagging strand', ['Pieces of the leading strand in the cell', 'RNA primers only', 'Parts of the origin'], { explanation: 'Joined later.' }),
  mcq('lq6-1-10', 'replication-rules', 'How long are bacterial Okazaki fragments?', '1000–2000 nucleotides', ['150–200 nucleotides', '10–20 nucleotides', '1–2 million nucleotides'], { explanation: 'Longer than eukaryotic.' }),
  tf({ id: 'lq6-1-11', conceptId: 'replication-rules', statement: 'Eukaryotic Okazaki fragments are shorter than bacterial ones.', answer: true, explanation: '150–200 nucleotides.' }),
  // ─── S2 At the E. coli fork ────────────────────────────────────────
  mcq('lq6-2-1', 'replication-machinery', 'Why does DNA polymerase need a primer?', 'It can only extend an existing chain', ['It cannot bind DNA', 'It needs RNA to function in most cells', 'It makes only RNA'], { explanation: 'Cannot start from nothing.' }),
  mcq('lq6-2-2', 'replication-machinery', 'What is the E. coli origin called?', 'oriC', ['ter', 'lacZ', 'tus'], { explanation: 'Single origin.' }),
  mcq('lq6-2-3', 'replication-machinery', 'What does helicase do?', 'Unwinds the double helix', ['Joins fragments under normal conditions', 'Makes primers', 'Proofreads'], { explanation: 'Separates strands.' }),
  mcq('lq6-2-4', 'replication-machinery', 'What does DNA gyrase do?', 'Relieves tension ahead of the fork', ['Joins Okazaki fragments in the fed state', 'Makes RNA primers', 'Binds single strands'], { explanation: 'A topoisomerase.' }),
  mcq('lq6-2-5', 'replication-machinery', 'What do single-strand binding proteins do?', 'Keep separated strands apart and protected', ['Join fragments in the liver in most tissues in the cell', 'Make primers', 'Cut DNA'], { explanation: 'Slide text.' }),
  mcq('lq6-2-6', 'replication-machinery', 'What does primase make?', 'Short RNA primers', ['DNA fragments as part of the pathway', 'Proteins', 'Nucleosomes'], { explanation: 'One per Okazaki fragment.' }),
  mcq('lq6-2-7', 'replication-machinery', 'Which polymerase makes most new DNA in E. coli?', 'DNA polymerase III', ['DNA polymerase I', 'DNA polymerase II at the same time', 'Primase'], { explanation: 'Proofreads too.' }),
  mcq('lq6-2-8', 'replication-machinery', 'Which polymerase removes RNA primers?', 'DNA polymerase I', ['DNA polymerase III', 'Primase', 'Gyrase'], { explanation: '5′→3′ exonuclease.' }),
  mcq('lq6-2-9', 'replication-machinery', 'What does DNA ligase do?', 'Seals nicks in the backbone', ['Unwinds DNA', 'Makes primers in most tissues', 'Cuts DNA'], { explanation: 'Joins fragments.' }),
  mcq('lq6-2-10', 'replication-machinery', 'What stops the forks at termination?', 'Tus binding at the ter region', ['Primase during the first step', 'Gyrase', 'Ligase'], { explanation: 'Inhibits helicase.' }),
  mcq('lq6-2-11', 'replication-machinery', 'Which activity do all three E. coli polymerases have?', '3′→5′ exonuclease (proofreading)', ['5′→3′ exonuclease in healthy people', 'Primase activity', 'Ligase activity'], { explanation: 'Only pol I has 5′→3′.' }),
  tf({ id: 'lq6-2-12', conceptId: 'replication-machinery', statement: 'Proofreading removes wrongly paired nucleotides.', answer: true, explanation: 'By 3′→5′ exonuclease.' }),
  order('lq6-2-13', 'replication-machinery', 'Put the lagging strand steps in order.', ['Helicase unwinds', 'Primase makes primer', 'Polymerase III extends', 'Polymerase I replaces primer', 'Ligase seals nick'], { explanation: 'Fork events.' }),
  // ─── S3 Eukaryotes ─────────────────────────────────────────────────
  mcq('lq6-3-1', 'eukaryotic-replication', 'Why do eukaryotic chromosomes have many origins?', 'They are large and forks move slowly', ['They are circular', 'They have no histones in the cell in the fed state', 'They lack primase'], { explanation: 'To copy in reasonable time.' }),
  mcq('lq6-3-2', 'eukaryotic-replication', 'Which polymerase has primase activity?', 'Polymerase α', ['Polymerase δ', 'Polymerase ε', 'Polymerase γ'], { explanation: 'Starts replication.' }),
  mcq('lq6-3-3', 'eukaryotic-replication', 'Which polymerase replicates mitochondrial DNA?', 'Polymerase γ', ['Polymerase α', 'Polymerase β', 'Polymerase δ'], { explanation: 'Slide text.' }),
  mcq('lq6-3-4', 'eukaryotic-replication', 'Which polymerase is not very accurate and repairs DNA?', 'Polymerase β', ['Polymerase δ', 'Polymerase γ', 'Polymerase α'], { explanation: 'Slide text.' }),
  mcq('lq6-3-5', 'eukaryotic-replication', 'What is PCNA?', 'A ring-shaped sliding clamp', ['A primase', 'A helicase in most cells in the liver', 'A ligase'], { explanation: 'Holds polymerase on DNA.' }),
  mcq('lq6-3-6', 'eukaryotic-replication', 'What does replication factor C do?', 'Loads the clamp', ['Makes primers under normal conditions', 'Cuts DNA', 'Unwinds DNA'], { explanation: 'Slide text.' }),
  mcq('lq6-3-7', 'eukaryotic-replication', 'Which protein acts like bacterial SSB?', 'Replication protein A', ['PCNA', 'RNase H', 'Flap endonuclease in the fed state'], { explanation: 'Binds single strands.' }),
  mcq('lq6-3-8', 'eukaryotic-replication', 'What do RNase H and flap endonuclease 1 do?', 'Remove RNA primers', ['Make primers', 'Join fragments in the liver', 'Load clamps'], { explanation: 'Slide text.' }),
  tf({ id: 'lq6-3-9', conceptId: 'eukaryotic-replication', statement: 'Nucleosomes must be taken apart ahead of the fork and rebuilt behind it.', answer: true, explanation: 'Slide text.' }),
  // ─── S4 Telomeres ──────────────────────────────────────────────────
  mcq('lq6-4-1', 'telomeres', 'What is the end-replication problem?', 'The last primer cannot be replaced, so the lagging strand end is lost', ['The polymerase cannot start as part of the pathway during the first step', 'The helicase fails', 'The ligase is missing'], { explanation: 'Chromosome shortens.' }),
  mcq('lq6-4-2', 'telomeres', 'What is the human telomere repeat?', 'TTAGGG', ['AAGCTT', 'GATC', 'CAGCTG'], { explanation: 'Repeated hundreds of times.' }),
  mcq('lq6-4-3', 'telomeres', 'How many times is it repeated?', '500–5000', ['2–5', '20–50', '5 million'], { explanation: 'Slide 86.' }),
  mcq('lq6-4-4', 'telomeres', 'What does telomerase carry?', 'Its own RNA template', ['A DNA template', 'A protein template at the same time', 'No template'], { explanation: 'Adds repeats.' }),
  mcq('lq6-4-5', 'telomeres', 'What type of enzyme is telomerase?', 'An RNA-dependent DNA polymerase', ['A DNA-dependent RNA polymerase', 'A helicase', 'A ligase'], { explanation: 'A reverse transcriptase.' }),
  mcq('lq6-4-6', 'telomeres', 'Where is telomerase active?', 'Germ cells and stem cells', ['Most body cells during the first step', 'Red cells', 'Neurons'], { explanation: 'Low elsewhere.' }),
  mcq('lq6-4-7', 'telomeres', 'What do most cancer cells do with telomerase?', 'Reactivate it', ['Lose it', 'Mutate it', 'Express it never'], { explanation: 'Divide indefinitely.' }),
  tf({ id: 'lq6-4-8', conceptId: 'telomeres', statement: 'Telomere shortening is linked to ageing.', answer: true, explanation: 'Slide text.' }),
];
