// Physiology → Reproductive Physiology: more practice questions for lesson 8 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/reproductive-physiology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions8: Q[] = [
  // ─── S1 Puberty ────────────────────────────────────────────────────
  mcq('lq8-1-1', 'puberty', 'What is the key event of puberty?', 'Reawakening of the hypothalamus–pituitary–gonad system', ['Closure of the growth plates', 'Fall in GnRH in the majority of normal healthy adults at rest', 'Rise in prolactin'], { explanation: 'Slide text.' }),
  mcq('lq8-1-2', 'puberty', 'When does puberty usually occur in girls?', 'Between about 10 and 14 years', ['Between 5 and 8 years', 'Between 16 and 20 years', 'Between 12 and 16 years at rest'], { explanation: 'Boys: 12 to 16.' }),
  mcq('lq8-1-3', 'puberty', 'What happens to GnRH in childhood?', 'Very little is released', ['It is high in most cases', 'It is pulsatile', 'It is absent'], { explanation: 'The gonads are quiet.' }),
  mcq('lq8-1-4', 'puberty', 'What seems to be the trigger neurons’ product?', 'Kisspeptin, acting on GPR54', ['Leptin', 'Dopamine during quiet breathing', 'Oxytocin'], { explanation: 'It stimulates GnRH release.' }),
  mcq('lq8-1-5', 'puberty', 'Which hormone from fat cells may signal sufficient energy?', 'Leptin', ['Insulin', 'Cortisol', 'Ghrelin'], { explanation: 'Thin girls may start periods late.' }),
  mcq('lq8-1-6', 'puberty', 'What is the first sign of puberty in girls?', 'Breast development', ['Pubic hair', 'Menarche', 'Armpit hair at rest'], { explanation: 'Menarche comes last.' }),
  mcq('lq8-1-7', 'puberty', 'What is the first sign in boys?', 'Enlargement of the testes and penis', ['Facial hair under normal resting conditions', 'Voice change', 'Muscle growth'], { explanation: 'Slide text.' }),
  mcq('lq8-1-8', 'puberty', 'What is precocious puberty?', 'Puberty before about 7–8 in girls or 9 in boys', ['Puberty after 16', 'Slow puberty in the majority of normal healthy adults at rest', 'Absent puberty'], { explanation: 'Slide 7.' }),
  // ─── S2 The climacteric ────────────────────────────────────────────
  mcq('lq8-2-1', 'climacteric', 'What does “climacteric” originally mean?', 'The rung of a ladder', ['A turning point', 'A fall', 'A cycle in most cases'], { explanation: 'A step in life.' }),
  mcq('lq8-2-2', 'climacteric', 'How is menopause defined?', 'No periods for 12 months in a row', ['No periods for 3 months in most cases', 'No periods for 6 months', 'No periods for 24 months'], { explanation: 'Typically 45–55.' }),
  mcq('lq8-2-3', 'climacteric', 'Why do periods stop at menopause?', 'Oestrogen and progesterone fall because follicles stop developing', ['The uterus is removed', 'Prolactin rises in the majority of normal healthy adults at rest at rest', 'FSH falls'], { explanation: 'The endometrium is not built up.' }),
  mcq('lq8-2-4', 'climacteric', 'Which is a menopausal symptom?', 'Hot flushes and night sweats', ['Weight loss only', 'Excess hair growth', 'Rising libido in healthy adults'], { explanation: 'From oestrogen loss.' }),
  mcq('lq8-2-5', 'climacteric', 'What is andropause?', 'The gradual decline in testosterone in men from about 40', ['Abrupt loss of fertility in the majority of normal healthy adults at rest', 'Menopause in men', 'Complete loss of sperm'], { explanation: 'Men can be fertile into their eighties.' }),
  mcq('lq8-2-6', 'climacteric', 'What happens to oestrogen in ageing men?', 'It rises', ['It falls', 'No change', 'It disappears'], { explanation: 'Slide text.' }),
  // ─── S3 The sexual response ────────────────────────────────────────
  mcq('lq8-3-1', 'sexual-response', 'What does EPOR stand for?', 'Excitement, plateau, orgasm, resolution', ['Erection, penetration, orgasm, rest', 'Excitement, pause, orgasm, recovery', 'Erection, plateau, ovulation, resolution'], { explanation: 'Slide 23.' }),
  mcq('lq8-3-2', 'sexual-response', 'What happens in the excitement phase?', 'Genital blood flow rises and heart rate and breathing quicken', ['Orgasm occurs', 'The body returns to rest in the majority of normal healthy adults at rest', 'Ejaculation'], { explanation: 'Erection in men; swelling and lubrication in women.' }),
  mcq('lq8-3-3', 'sexual-response', 'What happens in the plateau phase?', 'The changes intensify and are maintained', ['They stop', 'They reverse', 'Orgasm occurs under normal resting conditions'], { explanation: 'Slide text.' }),
  mcq('lq8-3-4', 'sexual-response', 'What happens in the resolution phase?', 'The body returns to its resting state', ['Orgasm under normal resting conditions', 'Excitement begins', 'Plateau begins'], { explanation: 'Slide text.' }),
  mcq('lq8-3-5', 'sexual-response', 'How do men and women differ in timing?', 'Men have a refractory period after orgasm; women may have multiple orgasms', ['Women have a refractory period', 'Men have multiple orgasms in the majority of normal healthy adults at rest at rest', 'They do not differ'], { explanation: 'Slide text.' }),
  // ─── S4 Penile erection ────────────────────────────────────────────
  mcq('lq8-4-1', 'erection', 'What fills to produce an erection?', 'The corpora cavernosa', ['The tunica albuginea', 'The urethra', 'The glans only at rest'], { explanation: 'Erectile tissue fills with blood.' }),
  mcq('lq8-4-2', 'erection', 'Which spinal level integrates erection?', 'Sacral', ['Cervical', 'Thoracic', 'Lumbar only'], { explanation: 'Slide text.' }),
  mcq('lq8-4-3', 'erection', 'Which nerves carry the signal?', 'Parasympathetic pelvic nerves (nervi erigentes)', ['Sympathetic hypogastric nerves in healthy adults', 'Somatic pudendal only', 'Vagus'], { explanation: 'They release NO.' }),
  mcq('lq8-4-4', 'erection', 'Which molecule is the main mediator of erection?', 'Nitric oxide', ['Noradrenaline', 'Acetylcholine', 'Testosterone'], { explanation: 'Slide 32.' }),
  mcq('lq8-4-5', 'erection', 'What does NO activate?', 'Guanylate cyclase, making cyclic GMP', ['Adenylate cyclase', 'Phospholipase C during quiet breathing', 'Protein kinase A'], { explanation: 'Slide text.' }),
  mcq('lq8-4-6', 'erection', 'How does cyclic GMP cause relaxation?', 'It lowers intracellular calcium in smooth muscle', ['It raises calcium', 'It raises sodium', 'It lowers potassium under normal resting conditions'], { explanation: 'Slide text.' }),
  mcq('lq8-4-7', 'erection', 'How do erectile dysfunction drugs work?', 'They block the breakdown of cyclic GMP', ['They make NO under normal resting conditions', 'They block noradrenaline', 'They raise testosterone'], { explanation: 'It prolongs cGMP.' }),
  mcq('lq8-4-8', 'erection', 'What ends an erection?', 'Sympathetic noradrenaline contracting the smooth muscle', ['Parasympathetic activity', 'Rising NO in the majority of normal healthy adults at rest', 'Rising cyclic GMP'], { explanation: 'Blood then drains away.' }),
  mcq('lq8-4-9', 'erection', 'Why is blood trapped during erection?', 'Swollen tissue presses the draining veins against the tunica albuginea', ['The arteries close', 'The veins dilate', 'The urethra closes in the majority of normal healthy adults at rest at rest'], { explanation: 'Slide text.' }),
];
