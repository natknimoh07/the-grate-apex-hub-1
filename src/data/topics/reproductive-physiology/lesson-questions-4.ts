// Physiology → Reproductive Physiology: more practice questions for lesson 4 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/reproductive-physiology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions4: Q[] = [
  // ─── S1 Transport and secretion ────────────────────────────────────
  mcq('lq4-1-1', 'testosterone-transport', 'What binds most testosterone in blood?', 'Sex hormone–binding globulin (SHBG)', ['Albumin only', 'Insulin under normal resting conditions', 'Transferrin'], { explanation: 'About two-thirds.' }),
  mcq('lq4-1-2', 'testosterone-transport', 'What proportion of testosterone is free?', 'About 1–2%', ['About 50%', 'About 20%', 'About 90% at rest'], { explanation: 'The free fraction is the most active.' }),
  mcq('lq4-1-3', 'testosterone-transport', 'What is bioavailable testosterone?', 'The free plus loosely bound fractions', ['SHBG-bound testosterone only in adults', 'Total testosterone', 'Conjugated testosterone'], { explanation: 'It can easily let go of albumin.' }),
  mcq('lq4-1-4', 'testosterone-transport', 'Why is testosterone secreted in pulses?', 'GnRH is released in pulses', ['The liver releases it', 'It is stored in vesicles at rest', 'Meals trigger it'], { explanation: 'Roughly hourly.' }),
  mcq('lq4-1-5', 'testosterone-transport', 'When is the daily peak?', 'In the morning', ['At night', 'In the afternoon', 'After meals'], { explanation: 'A diurnal rhythm.' }),
  mcq('lq4-1-6', 'testosterone-transport', 'How many times in life does testosterone rise to adult levels?', 'Three: fetal, neonatal and pubertal', ['Once', 'Twice', 'Monthly under normal resting conditions'], { explanation: 'Slide 53.' }),
  mcq('lq4-1-7', 'testosterone-transport', 'Where is testosterone mainly broken down?', 'The liver', ['The kidney', 'The testis', 'The prostate'], { explanation: 'Products leave in urine and bile.' }),
  // ─── S2 How it acts ────────────────────────────────────────────────
  mcq('lq4-2-1', 'testosterone-action', 'What does 5α-reductase make from testosterone?', 'Dihydrotestosterone (DHT)', ['Oestradiol in healthy adults', 'Cortisol', 'Progesterone'], { explanation: 'A more powerful androgen.' }),
  mcq('lq4-2-2', 'testosterone-action', 'What does aromatase make from testosterone?', 'Oestradiol', ['DHT', 'Progesterone', 'Cortisol'], { explanation: 'An oestrogen.' }),
  mcq('lq4-2-3', 'testosterone-action', 'How potent is DHT compared with testosterone?', '3–10 times more potent', ['Equal', 'Weaker in healthy adults', '100 times more potent'], { explanation: 'It binds the receptor more tightly.' }),
  mcq('lq4-2-4', 'testosterone-action', 'Why are DHT’s effects purely male?', 'It cannot be converted to oestrogen', ['It cannot bind receptors', 'It is stored', 'It is inactive in men in healthy adults'], { explanation: 'Slide 56.' }),
  mcq('lq4-2-5', 'testosterone-action', 'What is 5α-reductase deficiency?', 'A genetic male cannot make DHT', ['A lack of testosterone in adults', 'A lack of SHBG', 'A lack of LH'], { explanation: 'External genitalia may look ambiguous.' }),
  mcq('lq4-2-6', 'testosterone-action', 'What is needed to form the external male genitalia?', 'DHT', ['Oestrogen', 'Progesterone', 'Inhibin'], { explanation: 'Testosterone builds the internal ducts.' }),
  // ─── S3 Effects of androgens ───────────────────────────────────────
  mcq('lq4-3-1', 'androgen-effects', 'What do androgens do before birth?', 'Form the male internal ducts and external genitalia', ['Start sperm production', 'Deepen the voice in the majority of normal healthy adults at rest', 'Grow facial hair'], { explanation: 'Slide text.' }),
  mcq('lq4-3-2', 'androgen-effects', 'What do androgens do at puberty?', 'Grow the reproductive organs and start sperm production and sex drive', ['Form genitalia', 'Close ducts', 'Stop growth in the majority of normal healthy adults at rest in adults'], { explanation: 'Slide text.' }),
  mcq('lq4-3-3', 'androgen-effects', 'Why do teenagers get acne?', 'Androgens increase skin oil', ['Oestrogen rises in most cases', 'Insulin rises', 'Cortisol falls'], { explanation: 'Slide text.' }),
  mcq('lq4-3-4', 'androgen-effects', 'What causes the deeper voice?', 'Enlargement of the larynx and thickening of the vocal cords', ['Growth of the tongue', 'Growth of the lungs in the majority of normal healthy adults at rest', 'Thickening of the trachea'], { explanation: 'Slide text.' }),
  mcq('lq4-3-5', 'androgen-effects', 'What does anabolic mean here?', 'Increasing protein building and reducing breakdown', ['Breaking down fat', 'Breaking down bone', 'Lowering blood sugar under normal resting conditions'], { explanation: 'Muscle mass grows.' }),
  mcq('lq4-3-6', 'androgen-effects', 'Why do men have higher haemoglobin than women?', 'Testosterone stimulates red blood cell production', ['Men eat more iron in the majority of normal healthy adults at rest', 'Men have fewer cells', 'Women lose plasma'], { explanation: 'Slide text.' }),
  mcq('lq4-3-7', 'androgen-effects', 'What are the lipid effects of testosterone?', 'Lowers HDL and raises VLDL', ['Raises HDL and lowers VLDL', 'Lowers LDL only', 'No effect'], { explanation: 'May add to heart disease risk.' }),
  // ─── S4 Cryptorchidism ─────────────────────────────────────────────
  mcq('lq4-4-1', 'testicular-disorders', 'What is cryptorchidism?', 'Failure of one or both testes to descend', ['Twisting of the testis', 'Absence of sperm under normal resting conditions', 'Testis tumour'], { explanation: '“Hidden testis”.' }),
  mcq('lq4-4-2', 'testicular-disorders', 'What controls the first phase of descent?', 'INSL3, from abdomen to groin', ['Androgens', 'FSH', 'Oestrogen during quiet breathing'], { explanation: 'Insulin-like hormone 3.' }),
  mcq('lq4-4-3', 'testicular-disorders', 'What controls the second phase?', 'Androgens, through the inguinal canal', ['INSL3 in the majority of normal healthy adults at rest', 'FSH', 'Prolactin'], { explanation: 'Slide text.' }),
  mcq('lq4-4-4', 'testicular-disorders', 'How common is it in premature boys?', 'Up to 30%', ['About 3%', 'About 0.3%', 'About 80%'], { explanation: 'Descent finishes late in pregnancy.' }),
  mcq('lq4-4-5', 'testicular-disorders', 'How common is it in full-term boys?', 'About 3–4%', ['About 30%', 'About 0.3%', 'About 15%'], { explanation: 'Many descend in the first year.' }),
  mcq('lq4-4-6', 'testicular-disorders', 'What are the consequences of persistent failure?', 'Sterility and a higher cancer risk', ['Gigantism', 'Diabetes under normal resting conditions', 'Anaemia'], { explanation: 'Body temperature is too warm.' }),
  mcq('lq4-4-7', 'testicular-disorders', 'What is the usual treatment?', 'Surgery in early childhood', ['Antibiotics', 'Testosterone gel', 'Radiation in healthy adults'], { explanation: 'Gonadotropins help in some cases.' }),
  // ─── S5 Male hypogonadism ──────────────────────────────────────────
  mcq('lq4-5-1', 'testicular-disorders', 'What is primary hypogonadism?', 'Failure of the testes themselves', ['A hypothalamic fault in most cases', 'A pituitary fault', 'A receptor fault'], { explanation: 'LH and FSH rise.' }),
  mcq('lq4-5-2', 'testicular-disorders', 'What are LH and FSH in secondary hypogonadism?', 'Low', ['High', 'Normal', 'Very high'], { explanation: 'The testes are not stimulated.' }),
  mcq('lq4-5-3', 'testicular-disorders', 'What happens if testosterone is deficient before puberty?', 'Puberty does not happen: high voice, little muscle, long limbs', ['Early puberty', 'Short limbs in the majority of normal healthy adults at rest at rest', 'Excess muscle'], { explanation: 'Growth plates stay open.' }),
  mcq('lq4-5-4', 'testicular-disorders', 'Why do the long bones keep growing?', 'Testosterone normally closes the growth plates', ['Testosterone opens the plates', 'Oestrogen is low', 'GH rises in the majority of normal healthy adults at rest'], { explanation: 'Slide text.' }),
  mcq('lq4-5-5', 'testicular-disorders', 'What happens in adult-onset hypogonadism?', 'Loss of sex drive, infertility and muscle, and weak bones', ['Voice rises in the majority of normal healthy adults at rest', 'Penis shrinks completely', 'Growth resumes'], { explanation: 'Changes already made mostly stay.' }),
  mcq('lq4-5-6', 'testicular-disorders', 'What is gynaecomastia?', 'Breast tissue development in men', ['Loss of beard', 'Enlarged testes in healthy adults', 'Voice change'], { explanation: 'Seen in adult hypogonadism.' }),
];
