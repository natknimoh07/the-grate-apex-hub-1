// Physiology → Reproductive Physiology: more practice questions for lesson 3 (owner, 2026-12-07), written from the
// lesson text. IDs: lqL-S-n = lesson L, section S, question n.
import { fill, mcq, multi, order, tf, type QuestionDraft } from '@/data/topics/build';
import type { ConceptId } from '@/data/topics/reproductive-physiology/sources';

type Q = QuestionDraft<ConceptId>;

export const lessonQuestions3: Q[] = [
  // ─── S1 Hormonal control ───────────────────────────────────────────
  mcq('lq3-1-1', 'spermatogenesis-hormones', 'What does the hypothalamus release to start the chain?', 'GnRH', ['TRH', 'CRH', 'GHRH'], { explanation: 'It acts on the anterior pituitary.' }),
  mcq('lq3-1-2', 'spermatogenesis-hormones', 'What does LH act on in the testis?', 'Leydig cells', ['Sertoli cells', 'Germ cells', 'Epididymis'], { explanation: 'It stimulates testosterone.' }),
  mcq('lq3-1-3', 'spermatogenesis-hormones', 'What does FSH act on?', 'Sertoli cells', ['Leydig cells', 'The prostate at rest', 'Spermatids'], { explanation: 'They then support developing sperm.' }),
  mcq('lq3-1-4', 'spermatogenesis-hormones', 'What does androgen-binding protein do?', 'Holds testosterone in the tubules at high concentration', ['Carries it in blood', 'Destroys it', 'Makes it in the majority of normal healthy adults at rest'], { explanation: '20–50 times the blood level.' }),
  mcq('lq3-1-5', 'spermatogenesis-hormones', 'What is needed to start spermatogenesis at puberty?', 'FSH', ['Inhibin', 'Activin', 'Oestrogen'], { explanation: 'Testosterone alone can maintain it later.' }),
  mcq('lq3-1-6', 'spermatogenesis-hormones', 'What does inhibin do?', 'Specifically reduces FSH', ['Raises FSH in healthy adults', 'Reduces LH', 'Raises LH'], { explanation: 'Made by Sertoli cells.' }),
  mcq('lq3-1-7', 'spermatogenesis-hormones', 'What does testosterone do to LH?', 'Reduces it by feedback', ['Raises it', 'No effect in most cases', 'Converts it'], { explanation: 'On the hypothalamus and pituitary.' }),
  mcq('lq3-1-8', 'spermatogenesis-hormones', 'What enzyme converts testosterone to oestrogen?', 'Aromatase', ['Reductase', 'Amylase', 'Lipase'], { explanation: 'Slide 33; inhibin reduces it.' }),
  // ─── S2 Temperature ────────────────────────────────────────────────
  mcq('lq3-2-1', 'testis-temperature', 'At what temperature does sperm production work best?', 'About 3 °C below body temperature', ['About 3 °C above body temperature', 'Equal to body temperature', 'About 10 °C below'], { explanation: 'Why the testes are outside the body.' }),
  mcq('lq3-2-2', 'testis-temperature', 'What is the most important cooling mechanism?', 'Countercurrent heat exchange', ['Sweating', 'Hair', 'Fat under normal resting conditions'], { explanation: 'Artery warmth passes to the pampiniform veins.' }),
  mcq('lq3-2-3', 'testis-temperature', 'What does the cremaster muscle do in cold?', 'Pulls the testes up toward the body', ['Lowers the testes during quiet breathing', 'Wrinkles the skin', 'Closes the scrotum'], { explanation: 'It lets them hang lower when warm.' }),
  mcq('lq3-2-4', 'testis-temperature', 'What does the dartos muscle do in cold?', 'Wrinkles the scrotal skin to reduce heat loss', ['Lowers the testes', 'Makes sweat in the majority of normal healthy adults at rest', 'Raises the testes'], { explanation: 'Slide 37.' }),
  mcq('lq3-2-5', 'testis-temperature', 'Which impairs spermatogenesis?', 'Fever, anabolic steroids and cadmium or lead', ['Vitamin A', 'Cool temperature', 'Exercise only under normal resting conditions'], { explanation: 'Slide 40.' }),
  mcq('lq3-2-6', 'testis-temperature', 'Why does an undescended testis not make sperm?', 'It stays too warm', ['It lacks blood', 'It lacks LH', 'It lacks Sertoli cells'], { explanation: 'Slide text.' }),
  // ─── S3 Semen ──────────────────────────────────────────────────────
  mcq('lq3-3-1', 'semen', 'What proportion of semen is sperm?', 'About 2–3%', ['About 50% at rest', 'About 20%', 'About 90%'], { explanation: 'The rest is gland fluid.' }),
  mcq('lq3-3-2', 'semen', 'Which fluid comes first?', 'Bulbourethral (Cowper’s) gland fluid', ['Prostate fluid', 'Seminal vesicle fluid in healthy adults', 'Epididymal fluid'], { explanation: 'It lubricates.' }),
  mcq('lq3-3-3', 'semen', 'What does the prostate fluid contain?', 'Alkaline fluid with citric acid, zinc and enzymes', ['Fructose', 'Prostaglandins', 'Mucus only in the majority of normal healthy adults at rest'], { explanation: 'It also liquefies semen.' }),
  mcq('lq3-3-4', 'semen', 'What is the largest contribution to semen volume?', 'Seminal vesicles, about 60%', ['The prostate, 60% in most cases', 'The testes, 60%', 'The epididymis, 60%'], { explanation: 'Slide text.' }),
  mcq('lq3-3-5', 'semen', 'What is the sperm’s main fuel in semen?', 'Fructose', ['Glucose', 'Citrate at rest', 'Zinc'], { explanation: 'From the seminal vesicles.' }),
  mcq('lq3-3-6', 'semen', 'What do prostaglandins in semen do?', 'May stimulate female tract contractions', ['Kill sperm', 'Liquefy semen', 'Provide fuel under normal resting conditions'], { explanation: 'They help move semen upward.' }),
  mcq('lq3-3-7', 'semen', 'What is the normal ejaculate volume?', '1.5–5 mL', ['0.1–0.5 mL', '15–50 mL', '50–100 mL'], { explanation: 'Slide 50.' }),
  mcq('lq3-3-8', 'semen', 'What is the minimum normal sperm concentration?', 'At least 15 million/mL', ['At least 1 million/mL', 'At least 150 million/mL', 'At least 1 billion/mL'], { explanation: 'Fewer reduces fertility.' }),
];
