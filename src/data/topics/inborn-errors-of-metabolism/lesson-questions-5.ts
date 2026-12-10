// Biochemistry → Inborn Errors of Metabolism: 50 more practice questions for lesson 5 (owner, 2026-12-07),
// written from the lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/inborn-errors-of-metabolism/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions5: Q[] = [
  // ─── S1 Mutations in transport proteins ────────────────────────────
  mcq('lq5-1-1', 'transport-defects', 'Which disease follows a defective chloride transporter?', 'Cystic fibrosis', ['Menkes syndrome', 'Cystinosis', 'Thalassaemia'], { explanation: 'Page 27.' }),
  mcq('lq5-1-2', 'transport-defects', 'Which disease follows a defective lysosomal cystine transporter?', 'Cystinosis', ['Cystic fibrosis', 'Menkes syndrome', 'Tay–Sachs'], { explanation: 'Slide text.' }),
  mcq('lq5-1-3', 'transport-defects', 'Which disease follows a defective copper transporter?', 'Menkes syndrome', ['Cystinosis', 'Cystic fibrosis', 'Haemophilia'], { explanation: 'Within cells.' }),
  mcq('lq5-1-4', 'transport-defects', 'Which protein carries oxygen between organs?', 'Haemoglobin', ['Myoglobin', 'Albumin', 'Transferrin'], { explanation: 'Its defects cause thalassaemias.' }),
  tf({ id: 'lq5-1-5', conceptId: 'transport-defects', statement: 'Transport defects leave substances in the wrong place.', answer: true, explanation: 'Slide text.' }),
  // ─── S2 Thalassaemias ──────────────────────────────────────────────
  mcq('lq5-2-1', 'transport-defects', 'What is normal adult haemoglobin made of?', 'Two α and two β chains', ['Four α chains', 'Two α and two γ chains', 'Four β chains'], { explanation: 'α₂β₂.' }),
  mcq('lq5-2-2', 'transport-defects', 'Why are red cells destroyed early in thalassaemia?', 'Unpaired chains clump and damage them', ['Iron is lacking', 'Haem is oxidised', 'Cells are too large in healthy people'], { explanation: 'Page 28.' }),
  mcq('lq5-2-3', 'transport-defects', 'Which features result from red cell breakdown?', 'Jaundice, hyperuricaemia and gallstones', ['Rash, cough and fever', 'Bleeding, bruising and joint pain in the cell', 'Cataract, deafness and fits'], { explanation: 'Page 28.' }),
  mcq('lq5-2-4', 'transport-defects', 'What defect causes β-thalassaemia?', 'β mRNA is made inefficiently or destroyed', ['β genes are deleted entirely in most cells in the liver', 'α genes are duplicated', 'Haem is not made'], { explanation: 'Too few β chains.' }),
  mcq('lq5-2-5', 'transport-defects', 'What usually causes α-thalassaemia?', 'Deletion of α genes', ['A point mutation in β', 'Infection', 'Lack of iron'], { explanation: 'Four α genes.' }),
  mcq('lq5-2-6', 'transport-defects', 'What is the incidence of thalassaemia?', '4.4 per 10,000 live births', ['44 per 10,000 live births', '0.44 per 10,000 live births', '1 per million'], { explanation: 'Page 28.' }),
  tf({ id: 'lq5-2-7', conceptId: 'transport-defects', statement: 'Thalassaemias are autosomal recessive.', answer: true, explanation: 'Slide text.' }),
  tf({ id: 'lq5-2-8', conceptId: 'transport-defects', statement: 'Loss of all four α genes is compatible with normal life.', answer: false, explanation: 'Fatal before birth.' }),
  // ─── S3 Cystic fibrosis ────────────────────────────────────────────
  mcq('lq5-3-1', 'cystic-fibrosis', 'What does CFTR stand for?', 'Cystic fibrosis transmembrane conductance regulator', ['Cystic fibrosis transport receptor under normal conditions', 'Chloride fibre transport regulator', 'Cyst formation trans-receptor'], { explanation: 'A chloride channel.' }),
  mcq('lq5-3-2', 'cystic-fibrosis', 'What does CFTR normally do in the airways?', 'Lets chloride out so water follows and mucus stays thin', ['Lets sodium in so water follows and mucus thickens in the fed state', 'Lets calcium out so cilia stop', 'Lets potassium in so mucus dries'], { explanation: 'Page 29.' }),
  mcq('lq5-3-3', 'cystic-fibrosis', 'What happens when CFTR fails?', 'Mucus becomes thick and sticky and cilia cannot clear it', ['Mucus becomes thin and watery in the liver in most tissues', 'Cilia grow longer', 'Sodium is lost'], { explanation: 'ENaC keeps absorbing Na⁺.' }),
  mcq('lq5-3-4', 'cystic-fibrosis', 'What does ENaC do?', 'Absorbs sodium, taking water with it', ['Secretes chloride', 'Secretes bicarbonate as part of the pathway', 'Absorbs glucose'], { explanation: 'Dehydrates the surface.' }),
  mcq('lq5-3-5', 'cystic-fibrosis', 'What happens in the pancreas?', 'Thick secretions block ducts so food is poorly absorbed', ['Insulin is overproduced', 'The pancreas grows enormous at the same time in healthy people', 'Bile is blocked'], { explanation: 'Poor growth.' }),
  mcq('lq5-3-6', 'cystic-fibrosis', 'Why is the sweat salty?', 'CFTR fails to reabsorb chloride from sweat', ['CFTR secretes too much sodium in most tissues', 'Sweat glands make more water', 'Skin absorbs salt'], { explanation: 'Basis of the sweat test.' }),
  mcq('lq5-3-7', 'cystic-fibrosis', 'What is the incidence?', 'About 1 in 3,000–6,000', ['About 1 in 30', 'About 1 in 300,000', 'About 1 in 3 million during the first step'], { explanation: 'Page 29.' }),
  tf({ id: 'lq5-3-8', conceptId: 'cystic-fibrosis', statement: 'Cystic fibrosis is autosomal recessive.', answer: true, explanation: 'Page 29.' }),
  tf({ id: 'lq5-3-9', conceptId: 'cystic-fibrosis', statement: 'Cystic fibrosis is rare in people of European descent.', answer: false, explanation: 'Among the commonest serious inherited diseases.' }),
  // ─── S4 Cystinosis ─────────────────────────────────────────────────
  mcq('lq5-4-1', 'transport-defects', 'What carries cystine out of lysosomes?', 'Cystinosin', ['CFTR', 'ATP7A', 'Albumin'], { explanation: 'Encoded by CTNS.' }),
  mcq('lq5-4-2', 'transport-defects', 'What drives cystinosin?', 'The hydrogen ion gradient', ['The sodium gradient in healthy people', 'ATP directly', 'Calcium'], { explanation: 'H⁺-driven.' }),
  mcq('lq5-4-3', 'transport-defects', 'What happens in cystinosis?', 'Cystine is trapped in lysosomes and forms crystals', ['Cystine is lost in the urine only in the cell in the fed state', 'Cystine is converted to cysteine', 'Cystine leaks into the plasma'], { explanation: 'Page 30.' }),
  mcq('lq5-4-4', 'transport-defects', 'Which organ is hit first?', 'The kidney', ['The liver', 'The heart', 'The bone'], { explanation: 'Fanconi syndrome.' }),
  mcq('lq5-4-5', 'transport-defects', 'What is Fanconi syndrome?', 'Failure of kidney tubule reabsorption', ['Failure of lung gas exchange', 'Failure of liver detoxification in most cells', 'Failure of bone mineralisation'], { explanation: 'Glucose, amino acids, phosphate lost.' }),
  mcq('lq5-4-6', 'transport-defects', 'Why are the eyes light-sensitive?', 'Crystals form in the cornea', ['The retina is detached under normal conditions', 'The lens is dislocated', 'Pigment is lost'], { explanation: 'Photophobia.' }),
  tf({ id: 'lq5-4-7', conceptId: 'transport-defects', statement: 'Cystinosis is autosomal recessive.', answer: true, explanation: 'Page 30.' }),
  // ─── S5 Menkes syndrome ────────────────────────────────────────────
  mcq('lq5-5-1', 'transport-defects', 'Which protein is defective in Menkes syndrome?', 'ATP7A', ['CFTR', 'Cystinosin', 'Hexosaminidase A'], { explanation: 'A copper pump.' }),
  mcq('lq5-5-2', 'transport-defects', 'What does ATP7A normally do?', 'Moves copper into the Golgi and pumps it out of the cell', ['Moves iron into the nucleus', 'Moves zinc into the lysosome', 'Moves calcium into mitochondria in the fed state at the same time'], { explanation: 'Page 31.' }),
  mcq('lq5-5-3', 'transport-defects', 'What happens without ATP7A?', 'Copper cannot pass from gut cells into the blood', ['Copper floods the blood', 'Copper is not absorbed at all in the liver in most tissues', 'Copper is stored in bone'], { explanation: 'Body becomes copper-deficient.' }),
  mcq('lq5-5-4', 'transport-defects', 'Why is the hair brittle and kinky?', 'A copper enzyme that cross-links hair keratin fails', ['Keratin is not made', 'Melanin is excessive', 'The scalp is infected as part of the pathway during the first step'], { explanation: '“Kinky hair disease”.' }),
  mcq('lq5-5-5', 'transport-defects', 'How is Menkes inherited?', 'X-linked recessive', ['Autosomal recessive', 'Autosomal dominant', 'Mitochondrial'], { explanation: 'Boys.' }),
  mcq('lq5-5-6', 'transport-defects', 'What are neurological features?', 'Floppy muscles, seizures and learning disability', ['Cataract and deafness', 'Tremor and rigidity', 'Blindness and paralysis at the same time in healthy people'], { explanation: 'Page 31.' }),
  tf({ id: 'lq5-5-7', conceptId: 'transport-defects', statement: 'Free copper in cells is toxic.', answer: true, explanation: 'So transport proteins are needed.' }),
  tf({ id: 'lq5-5-8', conceptId: 'transport-defects', statement: 'Menkes syndrome mainly affects girls.', answer: false, explanation: 'X-linked recessive, so boys.' }),
];
