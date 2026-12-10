// Biochemistry → Immunology: more practice questions for lesson 9 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/immunology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions9: Q[] = [
  // ─── S1 What complement is ─────────────────────────────────────────
  mcq('lq9-1-1', 'complement-intro', 'How many proteins make up the complement system?', 'More than thirty', ['About five', 'About ten', 'About a hundred in most tissues'], { explanation: 'Circulating and membrane proteins.' }),
  mcq('lq9-1-2', 'complement-intro', 'Where is complement mainly made?', 'The liver', ['The thymus', 'The spleen', 'The bone marrow'], { explanation: 'With contributions from macrophages and the gut lining.' }),
  mcq('lq9-1-3', 'complement-intro', 'In what form does complement circulate?', 'Inactive', ['Fully active', 'Bound to antibody', 'Inside cells'], { explanation: 'It is activated in a cascade.' }),
  mcq('lq9-1-4', 'complement-intro', 'Who showed that serum killing had a heat-stable and a heat-sensitive part?', 'Jules Bordet', ['Paul Ehrlich', 'Emil von Behring', 'Louis Pasteur'], { explanation: '1894.' }),
  mcq('lq9-1-5', 'complement-intro', 'What destroys complement activity in serum?', 'Heating to 56 °C for 30 minutes', ['Freezing', 'Adding salt', 'Adding antibody during the first step'], { explanation: 'The heat-labile part.' }),
  mcq('lq9-1-6', 'complement-intro', 'Why is it called complement?', 'It complements the action of antibody', ['It completes the cell membrane', 'It complements T cells', 'It completes inflammation'], { explanation: 'Slide text.' }),
  mcq('lq9-1-7', 'complement-intro', 'What does the small “a” fragment do?', 'Is released and acts as a signal', ['Binds the microbe', 'Cuts the next component in the cell', 'Forms the pore'], { explanation: 'The big “b” fragment stays bound.' }),
  mcq('lq9-1-8', 'complement-intro', 'Which component is the exception to the a/b naming?', 'C2', ['C3', 'C4', 'C5'], { explanation: 'Slide 5.' }),
  tf({ id: 'lq9-1-9', conceptId: 'complement-intro', statement: 'The cascade amplifies because each enzyme activates many molecules of the next component.', answer: true, explanation: 'Rapid amplification.' }),
  // ─── S2 Three pathways ─────────────────────────────────────────────
  mcq('lq9-2-1', 'complement-pathways', 'Where do the three pathways converge?', 'The cutting of C3', ['The cutting of C5 only', 'The cutting of C1', 'The cutting of C9'], { explanation: 'Then C5 convertase forms.' }),
  mcq('lq9-2-2', 'complement-pathways', 'What triggers the classical pathway?', 'Antibodies bound to antigen', ['Mannose on microbes', 'Spontaneous C3 breakdown in most cells', 'Endotoxin'], { explanation: 'C1q binds the Fc regions.' }),
  mcq('lq9-2-3', 'complement-pathways', 'How many Fc regions must C1q bind?', 'At least two', ['One', 'Five exactly', 'Ten exactly'], { explanation: 'So IgG must be clustered.' }),
  mcq('lq9-2-4', 'complement-pathways', 'Which antibody is the most efficient classical activator?', 'IgM', ['IgG', 'IgA', 'IgE'], { explanation: 'Five Fc regions in one molecule.' }),
  mcq('lq9-2-5', 'complement-pathways', 'What is the classical C3 convertase?', 'C4b2', ['C3bBb', 'C5b6', 'C1qrs'], { explanation: 'Formed after C1 cuts C4 and C2.' }),
  mcq('lq9-2-6', 'complement-pathways', 'What triggers the lectin pathway?', 'Mannose-binding lectin binding mannose on microbes', ['Antibody binding under normal conditions as part of the pathway', 'Spontaneous C3b', 'Factor H'], { explanation: 'MBL is made by the liver in infection.' }),
  mcq('lq9-2-7', 'complement-pathways', 'What are MASPs?', 'MBL-associated serine proteases that act like C1', ['Complement receptors in the fed state at the same time', 'Regulatory proteins', 'Membrane pores'], { explanation: 'They cut C4 and C2.' }),
  mcq('lq9-2-8', 'complement-pathways', 'Which pathway needs no antibody and is always active at a low level?', 'The alternative pathway', ['The classical pathway in the liver', 'The lectin pathway', 'None'], { explanation: 'Spontaneous C3 breakdown.' }),
  mcq('lq9-2-9', 'complement-pathways', 'Why does C3b on a host cell not harm it?', 'It is quickly inactivated, helped by sialic acid', ['It cannot bind host cells as part of the pathway', 'It is blocked by antibody', 'It is cut by MBL'], { explanation: 'On microbes it survives.' }),
  mcq('lq9-2-10', 'complement-pathways', 'What is the alternative pathway C3 convertase?', 'C3bBb', ['C4b2', 'C5b67', 'C1qrs'], { explanation: 'Factor D cuts factor B.' }),
  mcq('lq9-2-11', 'complement-pathways', 'What does properdin do?', 'Stabilises C3bBb so it lasts longer', ['Breaks down C3b at the same time in healthy people', 'Binds C1q', 'Cuts C5'], { explanation: 'From about 5 to 30 minutes.' }),
  mcq('lq9-2-12', 'complement-pathways', 'What forms when C3b joins a C3 convertase?', 'A C5 convertase', ['The membrane attack complex', 'An anaphylatoxin', 'A C1 complex'], { explanation: 'It cuts C5.' }),
  order('lq9-2-13', 'complement-pathways', 'Put the classical pathway steps in order.', ['Antibody binds antigen', 'C1q binds Fc regions', 'C4 and C2 cut to form C4b2', 'C3 is cut'], { explanation: 'Slide 11.' }),
  // ─── S3 MAC and other effects ──────────────────────────────────────
  mcq('lq9-3-1', 'complement-effects', 'What does the membrane attack complex do?', 'Makes a pore in the microbe’s membrane so it lyses', ['Coats the microbe for phagocytes in most tissues in the cell', 'Releases histamine', 'Clears immune complexes'], { explanation: 'Water and salts rush in.' }),
  mcq('lq9-3-2', 'complement-effects', 'Which components form the MAC?', 'C5b, C6, C7, C8 and several C9', ['C1q, C4 and C2 during the first step', 'C3a and C5a', 'Factor B and D'], { explanation: 'C9 polymerises to form the pore.' }),
  mcq('lq9-3-3', 'complement-effects', 'Against which bacteria is the MAC especially important?', 'Neisseria', ['Staphylococcus', 'Streptococcus', 'Clostridium'], { explanation: 'Deficiency causes recurrent Neisseria infection.' }),
  mcq('lq9-3-4', 'complement-effects', 'What is probably complement’s most important function?', 'Opsonisation', ['Lysis', 'Inflammation', 'Clearing complexes'], { explanation: 'C3b coats microbes for phagocytes.' }),
  mcq('lq9-3-5', 'complement-effects', 'How much does C3b increase phagocytosis?', 'About 1000-fold', ['About 2-fold', 'About 10-fold in healthy people', 'No increase'], { explanation: 'Slide 14.' }),
  mcq('lq9-3-6', 'complement-effects', 'What are C3a, C4a and C5a called?', 'Anaphylatoxins', ['Opsonins', 'Convertases in the cell', 'Regulators'], { explanation: 'They degranulate mast cells.' }),
  mcq('lq9-3-7', 'complement-effects', 'Which fragment is the most powerful neutrophil attractant?', 'C5a', ['C3a', 'C4a', 'C3b'], { explanation: 'Chemotactic factor.' }),
  mcq('lq9-3-8', 'complement-effects', 'How are immune complexes cleared?', 'C3b attaches them to red cells, which carry them to the liver and spleen', ['They are lysed in the blood', 'They are taken up by T cells in most cells in the liver in most tissues in the cell', 'They are excreted in urine'], { explanation: 'Via CR1.' }),
  mcq('lq9-3-9', 'complement-effects', 'What happens in C3 deficiency?', 'Immune complex disease and recurrent infection', ['Allergy', 'Tolerance', 'Increased lysis under normal conditions as part of the pathway'], { explanation: 'Slide 42.' }),
  mcq('lq9-3-10', 'complement-effects', 'How does complement help B cells?', 'C3b on B cells via CR2 enhances antibody production', ['It kills B cells', 'It makes antibodies', 'It blocks B-cell receptors in the fed state at the same time'], { explanation: 'Slide 43.' }),
  mcq('lq9-3-11', 'complement-effects', 'When can complement cause harm?', 'In massive activation such as Gram-negative sepsis', ['Only in vaccination in the liver in most tissues in the cell', 'Never', 'Only in tolerance'], { explanation: 'Or against self in autoimmunity.' }),
  // ─── S4 Regulation and its diseases ────────────────────────────────
  mcq('lq9-4-1', 'complement-regulation', 'What does C1 inhibitor do?', 'Binds and inactivates C1', ['Cuts C3', 'Forms the MAC', 'Opsonises microbes'], { explanation: 'A fluid-phase regulator.' }),
  mcq('lq9-4-2', 'complement-regulation', 'What does factor H do?', 'Stops factor B binding C3b', ['Cuts C5', 'Activates C1', 'Forms the MAC at the same time'], { explanation: 'Slide 46.' }),
  mcq('lq9-4-3', 'complement-regulation', 'What does factor I do?', 'Breaks down C3b and C4b', ['Stabilises C3bBb in most tissues', 'Binds C1q', 'Forms the pore'], { explanation: 'A protease.' }),
  mcq('lq9-4-4', 'complement-regulation', 'What does S protein (vitronectin) prevent?', 'Insertion of the membrane attack complex', ['Opsonisation', 'C1 activation', 'Convertase formation during the first step'], { explanation: 'Blocks C5b67.' }),
  mcq('lq9-4-5', 'complement-regulation', 'What do DAF (CD55) and MCP do on host cells?', 'Break up convertases', ['Make the MAC in healthy people', 'Activate C3', 'Cut C5'], { explanation: 'They protect host cells.' }),
  mcq('lq9-4-6', 'complement-regulation', 'What does CD59 (protectin) do?', 'Prevents C9 forming a pore', ['Cuts C3', 'Binds C1q', 'Opsonises cells in the cell'], { explanation: 'It blocks the MAC.' }),
  mcq('lq9-4-7', 'complement-regulation', 'What does CR1 do?', 'Helps clear immune complexes', ['Enhances antibody production', 'Mediates lysis', 'Cuts C3'], { explanation: 'On red cells and phagocytes.' }),
  mcq('lq9-4-8', 'complement-regulation', 'What does CR2 do?', 'Enhances antibody production on B cells', ['Clears complexes in most cells in the liver', 'Forms the MAC', 'Binds mannose'], { explanation: 'Also on follicular dendritic cells.' }),
  mcq('lq9-4-9', 'complement-regulation', 'What is the defect in hereditary angio-oedema?', 'Deficiency or malfunction of C1 inhibitor', ['Deficiency of C3', 'Deficiency of CD59', 'Deficiency of factor H under normal conditions'], { explanation: 'Autosomal dominant.' }),
  mcq('lq9-4-10', 'complement-regulation', 'What does hereditary angio-oedema cause?', 'Recurrent painless swelling of skin and mucosa', ['Painful joints in the fed state at the same time', 'Haemolysis', 'Kidney failure'], { explanation: 'Dangerous if the throat swells.' }),
  mcq('lq9-4-11', 'complement-regulation', 'What is low in hereditary angio-oedema?', 'C4 and C2 (C3 is normal)', ['C3 and C5 in the liver in most tissues', 'C9 only', 'Factor H'], { explanation: 'C1 runs unchecked.' }),
  mcq('lq9-4-12', 'complement-regulation', 'What kidney disease follows factor H deficiency?', 'Membranoproliferative glomerulonephritis type II', ['Polycystic kidney disease', 'Minimal change disease', 'Nephrotic syndrome from diabetes as part of the pathway'], { explanation: 'Uncontrolled C3 activation.' }),
  mcq('lq9-4-13', 'complement-regulation', 'What is lost in paroxysmal nocturnal haemoglobinuria?', 'GPI-anchored proteins such as CD59 and DAF', ['C3', 'C1 inhibitor at the same time in healthy people', 'Factor H'], { explanation: 'Red cells are lysed by complement.' }),
  mcq('lq9-4-14', 'complement-regulation', 'How is PNH diagnosed?', 'Absence of CD59 on blood cells by flow cytometry', ['Low C3 by nephelometry', 'High CH50', 'A positive Raji cell test in most tissues in the cell'], { explanation: 'Slide text.' }),
  // ─── S5 Testing ────────────────────────────────────────────────────
  mcq('lq9-5-1', 'complement-testing', 'What does the CH50 test measure?', 'Total haemolytic complement activity of the classical pathway', ['C3 level only', 'Immune complexes during the first step in most cells in the liver', 'MBL level'], { explanation: 'Through to the MAC.' }),
  mcq('lq9-5-2', 'complement-testing', 'What defines the CH50 result?', 'The serum dilution that lyses half the antibody-coated sheep red cells', ['The dilution that lyses all cells in healthy people under normal conditions', 'The number of cells lysed', 'The time to lysis'], { explanation: 'Slide 55.' }),
  mcq('lq9-5-3', 'complement-testing', 'What does a low CH50 mean?', 'A component is missing or complement is being consumed', ['Complement is high', 'Normal function', 'An acute-phase response in the cell in the fed state at the same time'], { explanation: 'Slide text.' }),
  mcq('lq9-5-4', 'complement-testing', 'How are C3 and C4 measured?', 'Nephelometry', ['Flow cytometry', 'PCR', 'Electrophoresis'], { explanation: 'Light scatter by immune complexes.' }),
  mcq('lq9-5-5', 'complement-testing', 'Which component is used only by the classical and lectin pathways?', 'C4', ['C3', 'C5', 'Factor B'], { explanation: 'C3 is common to both.' }),
  mcq('lq9-5-6', 'complement-testing', 'What do low complement levels suggest?', 'Consumption in infection or active autoimmunity such as lupus', ['An acute-phase response in most cells in the liver in most tissues', 'Allergy', 'Normal health'], { explanation: 'High levels suggest the acute-phase response.' }),
  mcq('lq9-5-7', 'complement-testing', 'What are Raji cells?', 'Cells with complement receptors but no surface antibody', ['Red cells coated with antibody under normal conditions as part of the pathway', 'T-cell lines', 'Plasma cells'], { explanation: 'They bind complement-coated complexes.' }),
  tf({ id: 'lq9-5-8', conceptId: 'complement-testing', statement: 'A C1q-binding assay can detect immune complexes.', answer: true, explanation: 'Slide 58.' }),
];
