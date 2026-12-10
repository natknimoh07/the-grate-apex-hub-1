// Biochemistry → Free Radicals and Oxygen Toxicity: more practice questions for lesson 2 (owner, 2026-12-07),
// written from the lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/free-radicals-and-oxygen-toxicity/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions2: Q[] = [
  // ─── S1 How radicals form ──────────────────────────────────────────
  mcq('lq2-1-1', 'radical-formation', 'Which is a way a radical forms?', 'A non-radical gains or loses a single electron', ['A non-radical gains two electrons during the first step', 'A radical gains an electron', 'A bond forms between two ions'], { explanation: '2026 slide 8.' }),
  mcq('lq2-1-2', 'radical-formation', 'What is formed when a molecule loses one electron?', 'A radical cation', ['A radical anion', 'A stable anion', 'A neutral molecule'], { explanation: 'X − e⁻ → X·⁺.' }),
  mcq('lq2-1-3', 'radical-formation', 'What is formed when a molecule gains one electron?', 'A radical anion', ['A radical cation', 'A stable cation', 'A neutral molecule'], { explanation: 'Y + e⁻ → Y·⁻.' }),
  mcq('lq2-1-4', 'radical-formation', 'Which is the best-known radical anion?', 'Superoxide', ['Hydroxyl radical', 'Hydrogen peroxide', 'Nitric oxide'], { explanation: 'O₂ plus one electron.' }),
  mcq('lq2-1-5', 'radical-formation', 'What is homolytic fission?', 'A covalent bond breaks so that each partner keeps one electron', ['A bond breaks with both electrons going to one atom in healthy people', 'A bond forms between two radicals', 'An ion is hydrated'], { explanation: 'Gives two radicals.' }),
  mcq('lq2-1-6', 'radical-formation', 'What does radiolysis of water yield?', 'A hydrogen radical and a hydroxyl radical', ['Hydrogen peroxide and oxygen in the cell in the fed state', 'Two hydroxide ions', 'Superoxide and water'], { explanation: 'H· and ·OH.' }),
  mcq('lq2-1-7', 'radical-formation', 'How many electrons does the hydroxyl radical have?', 'Nine', ['Eight', 'Ten', 'Seven'], { explanation: 'Four pairs and one unpaired.' }),
  tf({ id: 'lq2-1-8', conceptId: 'radical-formation', statement: 'The hydroxyl radical carries a negative charge.', answer: false, explanation: 'It has no overall charge.' }),
  // ─── S2 How radicals react ─────────────────────────────────────────
  mcq('lq2-2-1', 'radical-reactions', 'What happens when two radicals meet?', 'Their unpaired electrons form a covalent bond', ['They always form a radical pair in most cells in the liver', 'They always repel each other', 'They form an ion pair'], { explanation: 'Stable molecule.' }),
  mcq('lq2-2-2', 'radical-reactions', 'What do superoxide and nitric oxide form?', 'Peroxynitrite', ['Hydrogen peroxide', 'Hypochlorous acid', 'Singlet oxygen'], { explanation: 'ONOO⁻.' }),
  mcq('lq2-2-3', 'radical-reactions', 'What is dismutation of superoxide?', 'One superoxide gives an electron to another, making H₂O₂ and O₂', ['Superoxide splits into two oxygens', 'Superoxide combines with water to make hydroxide under normal conditions', 'Superoxide is reduced to water'], { explanation: 'Sped up by SOD.' }),
  mcq('lq2-2-4', 'radical-reactions', 'Which enzyme speeds dismutation?', 'Superoxide dismutase', ['Catalase', 'Glutathione reductase', 'Xanthine oxidase'], { explanation: 'SOD.' }),
  mcq('lq2-2-5', 'radical-reactions', 'What happens when a radical meets a non-radical?', 'A new radical is formed', ['Both are neutralised', 'The non-radical disappears without trace', 'Nothing happens'], { explanation: 'Chain reaction.' }),
  mcq('lq2-2-6', 'radical-reactions', 'What does radical attack on membrane lipids start?', 'Lipid peroxidation', ['DNA replication', 'Glycolysis', 'Protein synthesis'], { explanation: 'Damages membranes.' }),
  mcq('lq2-2-7', 'radical-reactions', 'What does radical attack on DNA cause?', 'Mutation', ['Cell growth', 'Increased ATP', 'Lipid synthesis'], { explanation: 'HB slide 21.' }),
  mcq('lq2-2-8', 'radical-reactions', 'Which way of reacting starts lipid peroxidation?', 'Pulling a hydrogen atom off a carbon', ['Adding to a double bond in DNA in the liver', 'Donating an electron to oxygen', 'Binding to iron'], { explanation: 'Leaves a carbon radical.' }),
  mcq('lq2-2-9', 'radical-reactions', 'What does ·OH do to guanine in DNA?', 'Adds to it, so the product carries the unpaired electron', ['Removes it from the strand as part of the pathway during the first step', 'Phosphorylates it', 'Methylates it'], { explanation: 'Addition reaction.' }),
  tf({ id: 'lq2-2-10', conceptId: 'radical-reactions', statement: 'Peroxynitrite is a free radical.', answer: false, explanation: 'It is a non-radical oxidant.' }),
  // ─── S3 Biologically significant species ───────────────────────────
  mcq('lq2-3-1', 'reactive-species', 'Which species is oxygen with one extra electron?', 'Superoxide', ['Hydroxyl radical', 'Singlet oxygen', 'Hydrogen peroxide'], { explanation: 'O₂·⁻.' }),
  mcq('lq2-3-2', 'reactive-species', 'Which is the most reactive?', 'The hydroxyl radical', ['Superoxide', 'Hydrogen peroxide at the same time', 'Nitric oxide'], { explanation: 'Reacts instantly.' }),
  mcq('lq2-3-3', 'reactive-species', 'What is a peroxyl radical formed from?', 'A carbon radical reacting with oxygen', ['Superoxide plus water', 'Nitric oxide plus iron', 'Hydrogen peroxide plus copper in most tissues'], { explanation: 'ROO·.' }),
  mcq('lq2-3-4', 'reactive-species', 'Which radical forms on sulphur-containing molecules?', 'Thiyl radical', ['Alkoxyl radical', 'Peroxyl radical', 'Trichloromethyl radical'], { explanation: 'RS·.' }),
  mcq('lq2-3-5', 'reactive-species', 'What produces the trichloromethyl radical?', 'Liver metabolism of carbon tetrachloride', ['Respiration', 'Oxidation of vitamin C during the first step', 'Digestion of fat'], { explanation: 'Explains liver damage.' }),
  mcq('lq2-3-6', 'reactive-species', 'Which species is bleach’s active ingredient?', 'Hypochlorous acid', ['Hydrogen peroxide', 'Singlet oxygen', 'Superoxide'], { explanation: 'Made by neutrophils.' }),
  mcq('lq2-3-7', 'reactive-species', 'What is singlet oxygen?', 'An energised form of oxygen', ['A radical of nitrogen', 'A reduced form of oxygen in healthy people', 'A form of ozone'], { explanation: '¹O₂.' }),
  tf({ id: 'lq2-3-8', conceptId: 'reactive-species', statement: 'Hydrogen peroxide has no unpaired electrons.', answer: true, explanation: 'Not a radical.' }),
  // ─── S4 The major ROS ──────────────────────────────────────────────
  mcq('lq2-4-1', 'major-ros', 'What is the main source of superoxide?', 'Mitochondria', ['The nucleus in the cell', 'Ribosomes', 'The Golgi'], { explanation: 'Leaking electrons.' }),
  mcq('lq2-4-2', 'major-ros', 'Why is superoxide central?', 'Other reactive species are formed from it', ['It is the most reactive species', 'It is the only radical', 'It is not harmful at all'], { explanation: 'Precursor.' }),
  mcq('lq2-4-3', 'major-ros', 'Why is hydrogen peroxide dangerous?', 'Iron or copper converts it to hydroxyl radicals', ['It is a strong radical itself under normal conditions', 'It cannot cross membranes', 'It is a stable end product'], { explanation: 'Fenton reaction.' }),
  mcq('lq2-4-4', 'major-ros', 'Can hydrogen peroxide cross membranes?', 'Yes, easily', ['No, never', 'Only in the liver', 'Only when it is oxidised'], { explanation: 'So it can reach iron anywhere.' }),
  mcq('lq2-4-5', 'major-ros', 'Which of these involves singlet oxygen?', 'Light damage to the skin and lens', ['Calcium absorption in the fed state', 'Bile formation', 'Glycogen storage'], { explanation: 'Also G6PD-deficient red cell breakdown.' }),
  mcq('lq2-4-6', 'major-ros', 'What is the perhydroxyl radical?', 'Superoxide with a proton attached', ['Hydroxyl radical with an electron', 'Hydrogen peroxide minus a proton', 'Nitric oxide with oxygen'], { explanation: 'HO₂·.' }),
  mcq('lq2-4-7', 'major-ros', 'Why does the perhydroxyl radical enter membranes easily?', 'It carries no charge', ['It is very large', 'It is positively charged', 'It is bound to iron'], { explanation: 'Can start lipid peroxidation.' }),
  mcq('lq2-4-8', 'major-ros', 'Why does the hydroxyl radical cause damage where it forms?', 'It reacts instantly with almost any molecule nearby', ['It travels far through blood in the liver in most tissues', 'It is stored in fat', 'It reacts only with DNA'], { explanation: 'Very short range.' }),
  tf({ id: 'lq2-4-9', conceptId: 'major-ros', statement: 'Superoxide itself is the most damaging ROS.', answer: false, explanation: 'The hydroxyl radical is.' }),
  // ─── S5 Making the hydroxyl radical ────────────────────────────────
  mcq('lq2-5-1', 'radical-formation', 'How many electrons does O₂ need to become two waters?', 'Four', ['Two', 'Three', 'Six'], { explanation: 'Added one at a time gives intermediates.' }),
  mcq('lq2-5-2', 'radical-formation', 'What does one electron added to O₂ give?', 'Superoxide', ['Hydrogen peroxide', 'Hydroxyl radical', 'Water'], { explanation: 'Step 1.' }),
  mcq('lq2-5-3', 'radical-formation', 'What do two electrons give?', 'Hydrogen peroxide', ['Superoxide', 'Hydroxyl radical as part of the pathway', 'Water'], { explanation: 'Step 2.' }),
  mcq('lq2-5-4', 'radical-formation', 'What do three electrons give?', 'Hydroxyl radical', ['Hydrogen peroxide', 'Superoxide', 'Water'], { explanation: 'Step 3.' }),
  mcq('lq2-5-5', 'radical-formation', 'Which enzyme adds all four electrons safely?', 'Cytochrome oxidase', ['Xanthine oxidase at the same time', 'NADPH oxidase', 'Catalase'], { explanation: 'In mitochondria.' }),
  mcq('lq2-5-6', 'fenton-haber-weiss', 'What is the Fenton reaction?', 'Fe²⁺ + H₂O₂ → Fe³⁺ + ·OH + OH⁻', ['Fe³⁺ + O₂ → Fe²⁺ + superoxide in most tissues', 'H₂O₂ → 2 H₂O + O₂', 'Fe²⁺ + OH⁻ → Fe³⁺ + O₂'], { explanation: 'Makes hydroxyl radicals.' }),
  mcq('lq2-5-7', 'fenton-haber-weiss', 'What does superoxide do in the iron-catalysed Haber–Weiss reaction?', 'Reduces Fe³⁺ back to Fe²⁺', ['Oxidises Fe²⁺ to Fe³⁺', 'Binds iron in a cage', 'Destroys hydrogen peroxide'], { explanation: 'The metal is recycled.' }),
  mcq('lq2-5-8', 'fenton-haber-weiss', 'Why does the body keep iron bound to proteins?', 'Free iron catalyses hydroxyl radical formation', ['Free iron is a toxin to bacteria only during the first step', 'Free iron is a vitamin', 'Free iron blocks oxygen'], { explanation: 'Safe storage.' }),
  mcq('lq2-5-9', 'fenton-haber-weiss', 'Which other metal behaves like iron?', 'Copper', ['Sodium', 'Calcium', 'Magnesium'], { explanation: 'Cu⁺ + H₂O₂.' }),
  tf({ id: 'lq2-5-10', conceptId: 'fenton-haber-weiss', statement: 'The uncatalysed Haber–Weiss reaction is very slow.', answer: true, explanation: 'Iron catalyses it.' }),
  order('lq2-5-11', 'radical-formation', 'Put the stepwise reduction of oxygen in order.', ['Oxygen', 'Superoxide', 'Hydrogen peroxide', 'Hydroxyl radical', 'Water'], { explanation: 'HB slides 37, 69.' }),
  // ─── S6 Nitric oxide and peroxynitrite ─────────────────────────────
  mcq('lq2-6-1', 'nitric-oxide-peroxynitrite', 'Which amino acid does nitric oxide synthase use?', 'Arginine', ['Lysine', 'Glycine', 'Cysteine'], { explanation: 'Gives citrulline.' }),
  mcq('lq2-6-2', 'nitric-oxide-peroxynitrite', 'How many NOS isoforms are there?', 'Three', ['One', 'Two', 'Five'], { explanation: 'nNOS, eNOS, iNOS.' }),
  mcq('lq2-6-3', 'nitric-oxide-peroxynitrite', 'Which isoform makes very large amounts during inflammation?', 'Inducible NOS', ['Neuronal NOS', 'Endothelial NOS', 'Mitochondrial NOS'], { explanation: 'iNOS.' }),
  mcq('lq2-6-4', 'nitric-oxide-peroxynitrite', 'How does NO relax vessels?', 'It activates guanylate cyclase, raising cyclic GMP', ['It blocks calcium channels directly in healthy people', 'It activates adenylate cyclase', 'It breaks down ATP'], { explanation: 'In smooth muscle.' }),
  mcq('lq2-6-5', 'nitric-oxide-peroxynitrite', 'What does nitrosylation of proteins do?', 'Alters their activity', ['Destroys them', 'Moves them to the nucleus', 'Makes them fat-soluble'], { explanation: 'Redox regulation.' }),
  mcq('lq2-6-6', 'nitric-oxide-peroxynitrite', 'What happens to peroxynitrite with a proton?', 'It forms ONOOH, which splits into ·OH and ·NO₂', ['It forms hydrogen peroxide and water in the cell', 'It forms nitric oxide and oxygen', 'It stays stable'], { explanation: 'Hydroxyl radical without iron.' }),
  mcq('lq2-6-7', 'nitric-oxide-peroxynitrite', 'What is a second cost of NO reacting with superoxide?', 'Less NO is left to relax vessels', ['More NO is made', 'More vessel relaxation', 'More superoxide is destroyed safely'], { explanation: 'Endothelial dysfunction.' }),
  mcq('lq2-6-8', 'nitric-oxide-peroxynitrite', 'What can peroxynitrite oxidise that others cannot?', 'LDL', ['Water', 'Glucose', 'Amino acids'], { explanation: '2026 slide 41.' }),
  tf({ id: 'lq2-6-9', conceptId: 'nitric-oxide-peroxynitrite', statement: 'NO is soluble in both water and lipid.', answer: true, explanation: 'So it crosses membranes.' }),
  tf({ id: 'lq2-6-10', conceptId: 'nitric-oxide-peroxynitrite', statement: 'Peroxynitrite is formed from NO and superoxide.', answer: true, explanation: 'Reacts at once.' }),
];
