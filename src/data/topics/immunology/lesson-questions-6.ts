// Biochemistry → Immunology: more practice questions for lesson 6 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/immunology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions6: Q[] = [
  // ─── S1 Structure ──────────────────────────────────────────────────
  mcq('lq6-1-1', 'ig-structure', 'Which cells make antibodies?', 'Plasma cells', ['Mast cells', 'Macrophages in most tissues', 'NK cells'], { explanation: 'The mature form of B cells.' }),
  mcq('lq6-1-2', 'ig-structure', 'In which serum fraction are most antibodies found on electrophoresis?', 'The γ-globulin fraction', ['The albumin fraction during the first step', 'The α₁ fraction', 'The β fraction'], { explanation: 'γ-globulin is a physical term; immunoglobulin a functional one.' }),
  mcq('lq6-1-3', 'ig-structure', 'How many chains make the basic antibody unit?', 'Four: two heavy and two light', ['Two: one heavy and one light', 'Three: two heavy and one light', 'Six: three heavy and three light'], { explanation: 'Held by disulphide bonds into a Y.' }),
  mcq('lq6-1-4', 'ig-structure', 'What forms the antigen-binding site?', 'The variable domains of one heavy and one light chain', ['The constant domains of both heavy chains', 'The hinge region', 'The Fc fragment'], { explanation: 'At the tips of the arms.' }),
  mcq('lq6-1-5', 'ig-structure', 'What does the hinge region do?', 'Lets the arms move to bind antigens at different distances', ['Binds complement', 'Binds antigen', 'Joins the heavy chains to cells in the cell in the fed state'], { explanation: 'Gives flexibility.' }),
  mcq('lq6-1-6', 'ig-structure', 'What are CDRs?', 'Hypervariable regions that contact the antigen', ['Constant domains of the heavy chain in most cells', 'Carbohydrate chains', 'Complement-binding regions'], { explanation: 'Complementarity-determining regions.' }),
  mcq('lq6-1-7', 'ig-structure', 'What does papain produce?', 'Two Fab fragments and one Fc fragment', ['One Fab and two Fc fragments under normal conditions', 'Four separate chains', 'Two F(ab′)₂ fragments'], { explanation: 'It cuts at the hinge.' }),
  mcq('lq6-1-8', 'ig-structure', 'What does the Fc fragment do?', 'Carries out effector functions such as binding to cells and complement', ['Binds antigen', 'Makes the hypervariable region in the fed state at the same time in healthy people', 'Joins light chains'], { explanation: 'Fragment crystallisable.' }),
  mcq('lq6-1-9', 'ig-structure', 'How many binding sites does one Fab have?', 'One', ['Two', 'Five', 'Ten'], { explanation: 'Valence 1.' }),
  mcq('lq6-1-10', 'ig-structure', 'What does membrane-bound antibody act as?', 'The B-cell receptor for antigen', ['A complement activator in the liver', 'A cytokine receptor', 'An MHC molecule'], { explanation: 'Secreted antibody acts in body fluids.' }),
  mcq('lq6-1-11', 'ig-structure', 'What determines the isotype of an antibody?', 'The type of heavy chain', ['The type of light chain', 'The antigen-binding site', 'The hinge'], { explanation: 'IgG, IgA, IgM, IgD or IgE.' }),
  mcq('lq6-1-12', 'ig-structure', 'What is the idiotype?', 'The unique structure of the antigen-binding site', ['Differences due to alleles', 'The class of heavy chain', 'The constant region of light chains as part of the pathway'], { explanation: 'It determines specificity.' }),
  mcq('lq6-1-13', 'ig-structure', 'What is an allotype?', 'Small differences between individuals due to different alleles', ['The class of antibody at the same time in healthy people under normal conditions', 'The binding site', 'The hinge'], { explanation: 'Slide text.' }),
  tf({ id: 'lq6-1-14', conceptId: 'ig-structure', statement: 'The two heavy chains and the two light chains are each identical in one antibody.', answer: true, explanation: 'Slide 11.' }),
  // ─── S2 The five classes ───────────────────────────────────────────
  mcq('lq6-2-1', 'ig-classes', 'Which is the most abundant antibody in serum?', 'IgG', ['IgA', 'IgM', 'IgE'], { explanation: 'About three-quarters of the total.' }),
  mcq('lq6-2-2', 'ig-classes', 'Which antibody crosses the placenta?', 'IgG', ['IgM', 'IgA', 'IgE'], { explanation: 'It protects the newborn.' }),
  mcq('lq6-2-3', 'ig-classes', 'Which antibody dominates the secondary response?', 'IgG', ['IgM', 'IgD', 'IgE'], { explanation: 'The main memory antibody.' }),
  mcq('lq6-2-4', 'ig-classes', 'How many subclasses does IgG have?', 'Four', ['Two', 'Three', 'Five'], { explanation: 'IgG1 to IgG4.' }),
  mcq('lq6-2-5', 'ig-classes', 'Which antibody protects body surfaces?', 'IgA', ['IgG', 'IgM', 'IgD'], { explanation: 'Found in tears, saliva, milk and gut fluids.' }),
  mcq('lq6-2-6', 'ig-classes', 'What form does secretory IgA take?', 'A dimer joined by a J chain with a secretory component', ['A monomer', 'A pentamer in most tissues in the cell in the fed state', 'A tetramer'], { explanation: 'The secretory component protects it from digestion.' }),
  mcq('lq6-2-7', 'ig-classes', 'Which antibody is a pentamer?', 'IgM', ['IgG', 'IgA', 'IgE'], { explanation: 'Ten binding sites.' }),
  mcq('lq6-2-8', 'ig-classes', 'Which is the first antibody made in a primary response?', 'IgM', ['IgG', 'IgA', 'IgE'], { explanation: 'IgM against a microbe suggests recent infection.' }),
  mcq('lq6-2-9', 'ig-classes', 'Which antibody is the best activator of the classical complement pathway?', 'IgM', ['IgE', 'IgD', 'IgA'], { explanation: 'Its many sites also clump microbes.' }),
  mcq('lq6-2-10', 'ig-classes', 'Why does IgM stay mainly in the blood?', 'Because of its size', ['It binds to platelets', 'It is destroyed in tissues', 'It binds the placenta'], { explanation: 'It is a pentamer.' }),
  mcq('lq6-2-11', 'ig-classes', 'What is the main role of IgD?', 'Antigen receptor on naive B cells', ['Mucosal defence', 'Allergy', 'Complement activation during the first step'], { explanation: 'Found with IgM; very low in serum.' }),
  mcq('lq6-2-12', 'ig-classes', 'Which antibody is present in the lowest amount in serum?', 'IgE', ['IgG', 'IgA', 'IgM'], { explanation: 'It binds mast cells and basophils.' }),
  mcq('lq6-2-13', 'ig-classes', 'What does IgE cause on mast cells when linked by antigen?', 'Release of histamine and other mediators', ['Antibody production', 'Complement activation in healthy people under normal conditions', 'Phagocytosis'], { explanation: 'Allergic reactions.' }),
  mcq('lq6-2-14', 'ig-classes', 'What else does IgE help defend against?', 'Parasitic worms', ['Viruses', 'Gram-positive bacteria', 'Fungi only'], { explanation: 'Together with eosinophils.' }),
  tf({ id: 'lq6-2-15', conceptId: 'ig-classes', statement: 'Breast milk, especially colostrum, is rich in IgA.', answer: true, explanation: 'Passive protection of the infant gut.' }),
  // ─── S3 Binding antigen ────────────────────────────────────────────
  mcq('lq6-3-1', 'ag-ab-binding', 'What kinds of forces bind antibody to epitope?', 'Many weak non-covalent forces', ['Strong covalent bonds in the cell', 'Peptide bonds', 'Disulphide bonds'], { explanation: 'Hydrogen bonds, electrostatic, van der Waals and hydrophobic.' }),
  mcq('lq6-3-2', 'ag-ab-binding', 'What is affinity?', 'Strength of binding of one site to one epitope', ['Overall strength of an antibody–antigen complex', 'Binding to a similar epitope', 'The number of epitopes'], { explanation: 'Slide 15.' }),
  mcq('lq6-3-3', 'ag-ab-binding', 'What is avidity?', 'Overall strength of binding to an antigen with many epitopes', ['Strength of one site on one epitope in most cells in the liver', 'Binding to another antigen', 'The class of antibody'], { explanation: 'Depends on affinity and the number of sites engaged.' }),
  mcq('lq6-3-4', 'ag-ab-binding', 'Why can IgM have high avidity with modest affinity?', 'It has ten binding sites', ['It has only one site under normal conditions', 'It binds covalently', 'It is monomeric'], { explanation: 'Many weak bonds add up.' }),
  mcq('lq6-3-5', 'ag-ab-binding', 'What is cross-reactivity?', 'Binding to a similar epitope on a different antigen', ['Binding to many epitopes of one antigen in the fed state', 'Binding to a hapten', 'Binding to the Fc receptor'], { explanation: 'Slide 15.' }),
  mcq('lq6-3-6', 'ag-ab-binding', 'What is agglutination?', 'Clumping of microbes by antibodies', ['Killing by complement', 'Engulfment by phagocytes in the liver', 'Release of histamine'], { explanation: 'IgM is especially good at it.' }),
  mcq('lq6-3-7', 'ag-ab-binding', 'How do antibodies neutralise toxins and viruses?', 'By blocking their binding to cells', ['By digesting them', 'By engulfing them', 'By methylating them as part of the pathway'], { explanation: 'Slide text.' }),
  mcq('lq6-3-8', 'ag-ab-binding', 'What is opsonisation?', 'Coating microbes so phagocytes with Fc receptors engulf them', ['Killing microbes by perforin at the same time in healthy people', 'Clumping microbes', 'Neutralising toxins'], { explanation: 'Phagocytes bind the Fc region.' }),
  mcq('lq6-3-9', 'ag-ab-binding', 'How can antibodies mark infected cells for NK killing?', 'NK cells bind the Fc region through CD16', ['NK cells bind the Fab region in most tissues', 'NK cells bind complement', 'NK cells engulf them'], { explanation: 'ADCC.' }),
  tf({ id: 'lq6-3-10', conceptId: 'ag-ab-binding', statement: 'The better the fit between binding site and epitope, the stronger the binding.', answer: true, explanation: 'Like a hand in a glove.' }),
];
