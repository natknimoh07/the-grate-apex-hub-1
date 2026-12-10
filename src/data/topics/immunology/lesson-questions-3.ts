// Biochemistry → Immunology: more practice questions for lesson 3 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/immunology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions3: Q[] = [
  // ─── S1 PAMPs ──────────────────────────────────────────────────────
  mcq('lq3-1-1', 'pamps-prrs', 'What does PAMP stand for?', 'Pathogen-associated molecular pattern', ['Pathogen-activated membrane protein', 'Phagocyte-associated microbial peptide', 'Pattern-activated mediator protein'], { explanation: 'Shared patterns typical of groups of microbes.' }),
  mcq('lq3-1-2', 'pamps-prrs', 'Why do PAMPs make good targets for innate immunity?', 'They are on microbes but not on human cells', ['They are found on every human cell under normal conditions', 'They change quickly by mutation', 'They are unique to one species'], { explanation: 'So the immune system does not attack itself.' }),
  mcq('lq3-1-3', 'pamps-prrs', 'Why can microbes not easily change their PAMPs?', 'PAMPs are essential for the microbe’s survival', ['PAMPs are hidden inside the nucleus in the fed state', 'PAMPs are made by the host cell', 'PAMPs are too small to alter'], { explanation: 'Mutation would harm the microbe itself.' }),
  mcq('lq3-1-4', 'pamps-prrs', 'Why can a few receptors detect many invaders?', 'PAMPs are shared by many microbes', ['Each receptor is made for one microbe', 'Receptors are made after infection', 'Microbes all carry the same antigen'], { explanation: 'Broad classes of microbes share patterns.' }),
  mcq('lq3-1-5', 'pamps-prrs', 'Which PAMP is found in the outer wall of gram-negative bacteria?', 'Lipopolysaccharide (LPS)', ['Flagellin', 'Peptidoglycan only', 'Double-stranded RNA in the liver'], { explanation: 'Also called endotoxin.' }),
  mcq('lq3-1-6', 'pamps-prrs', 'What is flagellin?', 'The protein of bacterial flagella', ['A component of bacterial cell walls', 'A viral RNA', 'A fungal sugar'], { explanation: 'A bacterial PAMP.' }),
  mcq('lq3-1-7', 'pamps-prrs', 'Which PAMP is produced when many viruses replicate?', 'Double-stranded RNA', ['Lipopolysaccharide as part of the pathway', 'Flagellin', 'Peptidoglycan'], { explanation: 'Our own cells rarely make dsRNA.' }),
  mcq('lq3-1-8', 'pamps-prrs', 'Which DNA is a PAMP?', 'DNA with unmethylated CpG sequences', ['DNA wrapped around histones at the same time', 'Methylated CpG DNA', 'Mitochondrial RNA'], { explanation: 'Common in bacterial and viral DNA, rare in ours.' }),
  tf({ id: 'lq3-1-9', conceptId: 'pamps-prrs', statement: 'A PAMP acts like a fingerprint that marks a microbe as foreign.', answer: true, explanation: 'IN slide 44.' }),
  // ─── S2 PRRs ───────────────────────────────────────────────────────
  mcq('lq3-2-1', 'pamps-prrs', 'What detects PAMPs?', 'Pattern recognition receptors (PRRs)', ['Antibodies', 'T-cell receptors', 'Complement proteins in most tissues in the cell'], { explanation: 'On and inside innate immune cells.' }),
  mcq('lq3-2-2', 'pamps-prrs', 'Which adaptor proteins pass the signal from TLRs?', 'MyD88 and TRIF', ['JAK and STAT', 'Fas and caspase', 'SMAD2 and SMAD3'], { explanation: 'They activate transcription factors.' }),
  mcq('lq3-2-3', 'pamps-prrs', 'Which transcription factors are switched on after PRR signalling?', 'NF-κB and IRF', ['T-bet and GATA-3', 'STAT1 and STAT3', 'p53 and Rb'], { explanation: 'They switch on cytokine genes.' }),
  mcq('lq3-2-4', 'pamps-prrs', 'What is the end result of PRR signalling?', 'Cytokines causing inflammation, recruitment and fever', ['Production of antibodies directly during the first step', 'Death of the microbe at once', 'Production of memory cells'], { explanation: 'It also helps start the adaptive response.' }),
  mcq('lq3-2-5', 'pamps-prrs', 'Which TLR detects LPS (with CD14)?', 'TLR4', ['TLR5', 'TLR2', 'TLR9'], { explanation: 'Slide 50.' }),
  mcq('lq3-2-6', 'pamps-prrs', 'Which TLR detects flagellin?', 'TLR5', ['TLR4', 'TLR2', 'TLR9'], { explanation: 'On the cell surface.' }),
  mcq('lq3-2-7', 'pamps-prrs', 'Which TLR detects CpG DNA?', 'TLR9', ['TLR4', 'TLR5', 'TLR2'], { explanation: 'In endosomes.' }),
  mcq('lq3-2-8', 'pamps-prrs', 'Which TLR detects peptidoglycan and lipoteichoic acid?', 'TLR2', ['TLR9', 'TLR4', 'TLR5'], { explanation: 'Gram-positive wall components.' }),
  mcq('lq3-2-9', 'pamps-prrs', 'Which receptors detect bacterial fragments in the cytoplasm?', 'NOD-like receptors', ['RIG-I-like receptors', 'C-type lectin receptors', 'Fc receptors'], { explanation: 'NOD1 and NOD2.' }),
  mcq('lq3-2-10', 'pamps-prrs', 'Which receptors detect viral RNA in the cytoplasm?', 'RIG-I-like receptors', ['NOD-like receptors', 'Toll-like receptors on the surface', 'Scavenger receptors'], { explanation: 'Slide text.' }),
  mcq('lq3-2-11', 'pamps-prrs', 'What do C-type lectin receptors detect?', 'Fungal sugars', ['Viral RNA', 'Bacterial flagella', 'Unmethylated DNA'], { explanation: 'On the cell surface.' }),
  mcq('lq3-2-12', 'pamps-prrs', 'What is opsonisation of a microbe?', 'Coating it with antibody or complement so phagocytes grab it', ['Killing it with enzymes', 'Dissolving its wall', 'Hiding it from receptors in healthy people under normal conditions'], { explanation: 'Phagocytes have Fc and complement receptors.' }),
  mcq('lq3-2-13', 'pamps-prrs', 'What do scavenger receptors on phagocytes also recognise?', 'Dying body cells', ['Viral RNA', 'Bacterial flagella', 'Antibodies only'], { explanation: 'Via phosphatidylserine on apoptotic cells.' }),
  mcq('lq3-2-14', 'pamps-prrs', 'Why are PRR agonists used in vaccines?', 'They act as adjuvants to strengthen the response', ['They kill the microbe', 'They replace the antigen in the cell in the fed state', 'They block inflammation'], { explanation: 'Slide 47.' }),
  mcq('lq3-2-15', 'pamps-prrs', 'What can excessive PRR signalling by LPS in the blood cause?', 'Septic shock and a cytokine storm', ['Allergy', 'Immunodeficiency in most cells in the liver', 'Tolerance'], { explanation: 'Clinical relevance of PRRs.' }),
  order('lq3-2-16', 'pamps-prrs', 'Put the PRR signalling steps in order.', ['PAMP binds PRR', 'Adaptors (MyD88/TRIF) activated', 'Transcription factors (NF-κB/IRF) activated', 'Cytokines released'], { explanation: 'IN slide 46.' }),
  // ─── S3 Acute inflammation ─────────────────────────────────────────
  mcq('lq3-3-1', 'inflammation', 'What is inflammation?', 'A local response to injury or infection bringing defenders and starting repair', ['A systemic adaptive response', 'The production of antibodies', 'A response to vaccination only under normal conditions as part of the pathway during the first step'], { explanation: 'Local and non-specific.' }),
  mcq('lq3-3-2', 'inflammation', 'What causes redness and heat?', 'Increased blood flow and metabolism', ['Leakage of fluid', 'Pressure on nerves in the fed state', 'Death of cells'], { explanation: 'Arteriolar dilation.' }),
  mcq('lq3-3-3', 'inflammation', 'What causes swelling?', 'Fluid leaking out of blood vessels', ['Increased blood flow alone in the liver', 'Pressure on nerves', 'Pus formation'], { explanation: 'Leaky capillaries.' }),
  mcq('lq3-3-4', 'inflammation', 'What causes pain in inflammation?', 'Pressure on nerves and chemicals such as kinins and prostaglandins', ['Histamine only', 'Loss of blood flow as part of the pathway during the first step in most cells', 'Antibodies'], { explanation: 'Slide 51.' }),
  mcq('lq3-3-5', 'inflammation', 'How long does acute inflammation usually last?', 'About 8–10 days', ['A few minutes', 'Several months at the same time', 'Years'], { explanation: 'It may become chronic if the cause persists.' }),
  mcq('lq3-3-6', 'inflammation', 'What happens to the small arteries early in inflammation?', 'They dilate', ['They constrict', 'They clot', 'They collapse'], { explanation: 'More blood reaches the area.' }),
  mcq('lq3-3-7', 'inflammation', 'Which chemical makes capillaries leaky?', 'Histamine', ['Lysozyme', 'Perforin', 'Interferon'], { explanation: 'From mast cells.' }),
  mcq('lq3-3-8', 'inflammation', 'What is exudate?', 'Fluid and proteins that escape into the tissue', ['A type of white cell in most tissues in the cell', 'A bacterial toxin', 'A clotting factor'], { explanation: 'Slide 52.' }),
  mcq('lq3-3-9', 'inflammation', 'What do vessel lining cells display to catch white cells?', 'Adhesion molecules', ['Antibodies', 'MHC class I during the first step', 'Perforin'], { explanation: 'Selectins and integrin ligands.' }),
  mcq('lq3-3-10', 'inflammation', 'What is margination?', 'White cells moving to the edge of the bloodstream and rolling along the wall', ['Squeezing between lining cells in healthy people under normal conditions as part of the pathway', 'Following a chemical trail', 'Engulfing microbes'], { explanation: 'First step of recruitment.' }),
  mcq('lq3-3-11', 'inflammation', 'What is diapedesis?', 'White cells squeezing between lining cells into the tissue', ['Rolling along the vessel wall in the cell in the fed state at the same time', 'Engulfing microbes', 'Release of histamine'], { explanation: 'Also called extravasation.' }),
  mcq('lq3-3-12', 'inflammation', 'What is chemotaxis?', 'Movement of cells along a chemical gradient to the site', ['Sticking firmly to the wall in most cells in the liver in most tissues', 'Killing of microbes', 'Release of pus'], { explanation: 'Signals come from mast cells, tissue and microbes.' }),
  mcq('lq3-3-13', 'inflammation', 'Which cells arrive first at an inflamed site?', 'Neutrophils', ['Eosinophils', 'B cells', 'Plasma cells'], { explanation: 'They engulf and kill microbes.' }),
  order('lq3-3-14', 'inflammation', 'Put the steps of neutrophil recruitment in order.', ['Margination', 'Firm adhesion', 'Diapedesis', 'Chemotaxis to the site'], { explanation: 'Slide 52.' }),
  tf({ id: 'lq3-3-15', conceptId: 'inflammation', statement: 'Loss of function can be a sign of inflammation.', answer: true, explanation: 'Along with redness, heat, swelling and pain.' }),
];
