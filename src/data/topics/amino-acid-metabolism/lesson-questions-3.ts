// Biochemistry → Amino Acid Metabolism: 50 more practice questions for lesson 3 (owner, 2026-12-07),
// written from the lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/amino-acid-metabolism/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions3: Q[] = [
  // ─── S1 Digestion and the amino acid pool ──────────────────────────
  mcq('lq3-1-1', 'protein-digestion', 'What are the two sources of the amino acid pool?', 'Dietary proteins and the body’s own breakdown of protein', ['Dietary fats and the body’s own breakdown of glycogen', 'Dietary sugars and the body’s own breakdown of fat', 'Dietary proteins and the synthesis of fat in the liver'], { explanation: 'A supply of free amino acids.' }),
  mcq('lq3-1-2', 'protein-digestion', 'Where does protein digestion begin?', 'In the stomach', ['In the mouth', 'In the small intestine', 'In the colon'], { explanation: 'Pepsinogen is activated to pepsin.' }),
  mcq('lq3-1-3', 'protein-digestion', 'At what pH does pepsin work best?', 'About pH 2', ['About pH 5', 'About pH 7', 'About pH 9'], { explanation: 'Acid conditions.' }),
  mcq('lq3-1-4', 'protein-digestion', 'Which enzyme activates trypsinogen?', 'Enteropeptidase', ['Pepsin', 'Aminopeptidase in the liver', 'Chymotrypsin'], { explanation: 'In the small intestine.' }),
  mcq('lq3-1-5', 'protein-digestion', 'What does trypsin activate?', 'Chymotrypsinogen, proelastase and procarboxypeptidase', ['Pepsinogen and prolipase', 'Glucagon and insulin', 'Ubiquitin and the proteasome as part of the pathway during the first step'], { explanation: 'Other pancreatic proteases.' }),
  mcq('lq3-1-6', 'protein-digestion', 'Where do aminopeptidases come from?', 'The intestinal epithelium', ['The pancreas', 'The stomach', 'The gall bladder at the same time'], { explanation: 'They finish the job.' }),
  mcq('lq3-1-7', 'protein-digestion', 'What tags body proteins for destruction?', 'Ubiquitin', ['Albumin', 'Ferritin', 'Insulin'], { explanation: 'A small protein.' }),
  mcq('lq3-1-8', 'protein-digestion', 'What chops tagged proteins into short peptides?', 'Proteasomes', ['Lysosomes only', 'Ribosomes', 'Peroxisomes'], { explanation: 'Barrel-shaped machines.' }),
  tf({ id: 'lq3-1-9', conceptId: 'protein-digestion', statement: 'Pepsinogen is the inactive form of pepsin.', answer: true, explanation: 'Activated in acid.' }),
  tf({ id: 'lq3-1-10', conceptId: 'protein-digestion', statement: 'Dietary proteins are absorbed whole into the blood.', answer: false, explanation: 'They are digested to amino acids first.' }),
  order('lq3-1-11', 'protein-digestion', 'Put activation in the gut in order.', ['Enteropeptidase acts on trypsinogen', 'Trypsin forms', 'Trypsin activates the other pancreatic proteases', 'Aminopeptidases finish the digestion'], { explanation: 'Slide 30.' }),
  fill('lq3-1-12', 'protein-digestion', 'Damaged proteins are tagged with ____ before destruction.', ['ubiquitin'], { explanation: 'Slide 28.' }),
  // ─── S2 Decarboxylation ────────────────────────────────────────────
  mcq('lq3-2-1', 'decarboxylation', 'What does decarboxylation remove?', 'The carboxyl group, as CO₂', ['The amino group, as ammonia', 'The side chain, as an alcohol', 'The α-hydrogen, as water'], { explanation: 'It leaves an amine.' }),
  mcq('lq3-2-2', 'decarboxylation', 'Which cofactor do decarboxylases use?', 'Vitamin B₆ (pyridoxal phosphate)', ['Vitamin B₁ (thiamine)', 'Vitamin B₁₂ (cobalamin) in most tissues', 'Vitamin C (ascorbate)'], { explanation: 'PLP.' }),
  mcq('lq3-2-3', 'decarboxylation', 'What does histidine decarboxylation give?', 'Histamine', ['Serotonin', 'Dopamine', 'Adrenaline'], { explanation: 'An amine.' }),
  mcq('lq3-2-4', 'decarboxylation', 'What does histamine stimulate in the stomach?', 'Acid secretion', ['Pepsin destruction', 'Bile secretion', 'Mucus destruction'], { explanation: 'Also released by mast cells.' }),
  mcq('lq3-2-5', 'decarboxylation', 'Which effects does histamine cause in allergy?', 'Itching, swelling and redness', ['Fever and shivering', 'Jaundice and dark urine during the first step', 'Anaemia and fatigue'], { explanation: 'Dilation of capillaries.' }),
  mcq('lq3-2-6', 'decarboxylation', 'What is made when DOPA is decarboxylated?', 'Dopamine', ['Serotonin', 'Histamine', 'Tyramine'], { explanation: 'Neurotransmitter for reward and movement.' }),
  mcq('lq3-2-7', 'decarboxylation', 'Which compounds does dopamine lead to?', 'Noradrenaline and adrenaline', ['Serotonin and melatonin in healthy people', 'Histamine and tyramine', 'Thyroxine and insulin'], { explanation: 'It is their precursor.' }),
  mcq('lq3-2-8', 'decarboxylation', 'What does 5-hydroxytryptophan become?', 'Serotonin', ['Histamine', 'Dopamine', 'Adrenaline'], { explanation: 'By decarboxylation.' }),
  mcq('lq3-2-9', 'decarboxylation', 'Which functions does serotonin affect?', 'Mood, sleep, appetite and memory', ['Clotting, blood pressure and bone growth', 'Digestion, urine output and body heat', 'Breathing, sweating and vision'], { explanation: 'A neurotransmitter.' }),
  mcq('lq3-2-10', 'decarboxylation', 'What is the difference between histidine and histamine?', 'Histamine has no carboxyl group', ['Histamine has an extra amino group', 'Histamine is an essential amino acid', 'Histamine is a protein'], { explanation: 'Slide 53.' }),
  tf({ id: 'lq3-2-11', conceptId: 'decarboxylation', statement: 'Decarboxylation of an amino acid gives an amine.', answer: true, explanation: 'Slides 52–55.' }),
  tf({ id: 'lq3-2-12', conceptId: 'decarboxylation', statement: 'DOPA is made from tryptophan.', answer: false, explanation: 'From tyrosine.' }),
  fill('lq3-2-13', 'decarboxylation', 'Histidine is decarboxylated to ____.', ['histamine'], { explanation: 'Slide 53.' }),
  // ─── S3 Transamination ─────────────────────────────────────────────
  mcq('lq3-3-1', 'transamination', 'What does an aminotransferase do?', 'Moves an amino group from an amino acid to a keto acid', ['Removes an amino group as ammonia', 'Adds a carboxyl group to an amino acid in the cell in the fed state', 'Joins two amino acids into a peptide'], { explanation: 'Also called a transaminase.' }),
  mcq('lq3-3-2', 'transamination', 'What do ALT and AST stand for?', 'Alanine aminotransferase and aspartate aminotransferase', ['Alanine amidase and aspartate amidase', 'Albumin transferase and aspartame transferase', 'Amino lyase and aspartate lyase'], { explanation: 'Slide 56.' }),
  mcq('lq3-3-3', 'transamination', 'What does ALT make from alanine and α-ketoglutarate?', 'Pyruvate and glutamate', ['Oxaloacetate and glutamate', 'Pyruvate and aspartate', 'Alanine and citrate'], { explanation: 'Amino group moves to α-ketoglutarate.' }),
  mcq('lq3-3-4', 'transamination', 'What does AST make from aspartate and α-ketoglutarate?', 'Oxaloacetate and glutamate', ['Pyruvate and glutamate under normal conditions', 'Fumarate and glutamine', 'Citrate and alanine'], { explanation: 'Slide 58.' }),
  mcq('lq3-3-5', 'transamination', 'Which cofactor do aminotransferases need?', 'Pyridoxal phosphate', ['Thiamine pyrophosphate', 'Biotin', 'Lipoic acid'], { explanation: 'From vitamin B₆.' }),
  mcq('lq3-3-6', 'transamination', 'What does PLP become when it accepts the amino group?', 'Pyridoxamine phosphate', ['Pyridoxine alcohol in the fed state', 'Pyridoxic acid', 'Pyridoxal sulphate'], { explanation: 'Then it hands it on.' }),
  mcq('lq3-3-7', 'transamination', 'Which amino acids are not transaminated?', 'Lysine and threonine, and proline', ['Alanine and aspartate in the liver', 'Glycine and serine', 'Valine and leucine'], { explanation: 'Proline’s amino group is in a ring.' }),
  mcq('lq3-3-8', 'transamination', 'Which acceptor funnels amino groups onto glutamate?', 'α-Ketoglutarate', ['Pyruvate', 'Oxaloacetate as part of the pathway', 'Fumarate'], { explanation: 'The most common acceptor.' }),
  mcq('lq3-3-9', 'transamination', 'Why are ALT and AST measured in blood?', 'They are high in liver cells, so raised levels suggest liver damage', ['They are high in red cells, so raised levels suggest anaemia at the same time', 'They are high in bone, so raised levels suggest fracture', 'They are high in fat, so raised levels suggest obesity'], { explanation: 'Released from damaged cells.' }),
  tf({ id: 'lq3-3-10', conceptId: 'transamination', statement: 'Transamination removes nitrogen from the body.', answer: false, explanation: 'It only moves amino groups between molecules.' }),
  tf({ id: 'lq3-3-11', conceptId: 'transamination', statement: 'Transamination collects nitrogen into a few compounds.', answer: true, explanation: 'Mainly glutamate.' }),
  multi('lq3-3-12', 'transamination', 'Which are true of aminotransferases? Select all that apply.', ['They need pyridoxal phosphate', 'They transfer an amino group to a keto acid', 'They are found in high amounts in the liver'], ['They release free ammonia', 'They need biotin'], { explanation: 'Slides 56–57.' }),
  fill('lq3-3-13', 'transamination', 'Aminotransferases need the vitamin ____ as a cofactor.', ['B6', 'B₆', 'pyridoxine'], { explanation: 'As PLP.' }),
  // ─── S4 Oxidative deamination and transdeamination ─────────────────
  mcq('lq3-4-1', 'oxidative-deamination', 'Which enzyme releases ammonia from glutamate?', 'Glutamate dehydrogenase', ['Glutamine synthetase', 'Alanine aminotransferase', 'Carbamoyl phosphate synthetase'], { explanation: 'GDH.' }),
  mcq('lq3-4-2', 'oxidative-deamination', 'Where does GDH work?', 'In liver mitochondria', ['In the cytosol of red cells', 'In the blood plasma', 'In the nucleus'], { explanation: 'Slide 60.' }),
  mcq('lq3-4-3', 'oxidative-deamination', 'What does GDH make from glutamate?', 'α-Ketoglutarate and ammonium', ['Glutamine and water', 'Pyruvate and urea', 'Aspartate and ammonia in most tissues'], { explanation: 'Reversible.' }),
  mcq('lq3-4-4', 'oxidative-deamination', 'Which reduced coenzyme does GDH produce?', 'NADH or NADPH', ['FADH₂ only', 'Reduced CoA during the first step', 'Glutathione'], { explanation: 'Oxidation.' }),
  mcq('lq3-4-5', 'oxidative-deamination', 'Where does the released ammonia go?', 'Into the urea cycle', ['Into the citric acid cycle', 'Into glycolysis', 'Into the pentose pathway'], { explanation: 'For excretion.' }),
  mcq('lq3-4-6', 'oxidative-deamination', 'Which signals activate GDH?', 'ADP and GDP', ['ATP and GTP', 'NADH and acetyl-CoA', 'Insulin and glucose'], { explanation: 'Low energy.' }),
  mcq('lq3-4-7', 'oxidative-deamination', 'Which signals inhibit GDH?', 'ATP and GTP', ['ADP and GDP', 'AMP and calcium', 'Pyruvate and CoA'], { explanation: 'Plentiful energy.' }),
  mcq('lq3-4-8', 'oxidative-deamination', 'What is transdeamination?', 'Transamination coupled with oxidative deamination by GDH', ['Decarboxylation coupled with hydroxylation', 'Methylation coupled with acetylation', 'Phosphorylation coupled with dephosphorylation'], { explanation: 'A route to deaminate almost any amino acid.' }),
  mcq('lq3-4-9', 'oxidative-deamination', 'Why does a raised blood GDH level matter?', 'It suggests liver damage', ['It suggests muscle wasting', 'It suggests diabetes', 'It suggests vitamin B₆ excess'], { explanation: 'GDH is mainly in liver.' }),
  tf({ id: 'lq3-4-10', conceptId: 'oxidative-deamination', statement: 'GDH activity rises when the liver needs fuel from the citric acid cycle.', answer: true, explanation: 'Low energy activates it.' }),
  tf({ id: 'lq3-4-11', conceptId: 'oxidative-deamination', statement: 'GTP activates glutamate dehydrogenase.', answer: false, explanation: 'GTP and ATP inhibit it.' }),
  order('lq3-4-12', 'oxidative-deamination', 'Put transdeamination in order.', ['An aminotransferase moves an amino group onto α-ketoglutarate', 'Glutamate is formed', 'GDH releases the amino group as ammonia', 'α-Ketoglutarate is regenerated'], { explanation: 'Slide 63.' }),
  fill('lq3-4-13', 'oxidative-deamination', 'The enzyme that removes the amino group from glutamate is glutamate ____.', ['dehydrogenase'], { explanation: 'GDH.' }),
  // Newly added lesson material: GABA from glutamate.
  mcq('lq3-5-1', 'decarboxylation', 'Which amino acid is decarboxylated to form GABA?', 'Glutamate', ['Histidine', 'Tyrosine', 'Tryptophan'], { explanation: 'Glutamate decarboxylase removes the α-carboxyl group; the reaction needs PLP.' }),
  tf({ id: 'lq3-5-2', conceptId: 'decarboxylation', statement: 'GABA is formed from glutamate by decarboxylation.', answer: true, explanation: 'GABA is an inhibitory neurotransmitter.' }),
];
