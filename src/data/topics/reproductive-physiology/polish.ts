// Reproductive Physiology → easier reading (owner, 2026-12-07). The engine and the rules are in
// src/data/lesson-polish.ts. Keys are "<lesson number>.<section index>"; `hl` is [teaching paragraph,
// sentence]; `teach` replaces a teaching paragraph with a list written out again, fact for fact.
import { makePolish, type SectionPolish } from '@/data/lesson-polish';
import type { Meanings } from '@/data/spell-out';

const MEANINGS: Meanings = [
  ['FSH', 'follicle-stimulating hormone'],
  ['LH', 'luteinising hormone'],
  ['GnRH', 'gonadotropin-releasing hormone'],
  ['DHT', 'dihydrotestosterone'],
  ['SHBG', 'sex hormone–binding globulin'],
  ['CRH', 'corticotropin-releasing hormone'],
  ['hCG', 'human chorionic gonadotropin'],
  ['ABP', 'androgen-binding protein'],
  ['INSL3', 'insulin-like factor 3'],
  ['GPR54', 'the kisspeptin receptor'],
  ['EPOR', 'excitement, plateau, orgasm, resolution'],
  ['ZP3', 'zona pellucida protein 3'],
  ['DHEAS', 'dehydroepiandrosterone sulphate'],
  ['PGF2α', 'prostaglandin F2α'],
  ['PGE2', 'prostaglandin E2'],
  ['PGE1', 'prostaglandin E1'],
  ['IgA', 'immunoglobulin A'],
  ['HDL', 'high-density lipoprotein'],
  ['VLDL', 'very-low-density lipoprotein'],
  ['ACTH', 'adrenocorticotropic hormone'],
  ['PTH', 'parathyroid hormone'],
  ['BMI', 'body mass index'],
  ['NANC', 'non-adrenergic, non-cholinergic'],
  ['ACh', 'acetylcholine'],
  ['VIP', 'vasoactive intestinal peptide'],
  ['GMP', 'guanosine monophosphate'],
  ['IP₃', 'inositol trisphosphate'],
  ['DAG', 'diacylglycerol'],
  ['IGFs', 'insulin-like growth factors'],
];

export const POLISH: Record<string, SectionPolish> = {
  // ── Lesson 1: The male reproductive system and the testis
  '1.0': { hl: [1, 0], bold: ['gametes', 'fertilisation', 'reproductive system'] },
  '1.1': {
    teach: {
      0: '==The male system has **four kinds of part**, each with a clear job:==\n- The **primary organs** are the two **testes**, which have a dual function: they make sperm (spermatogenesis) and they make the male sex hormones, mainly testosterone (steroidogenesis).',
      1: '- The **ducts** carry sperm from the testes to the outside: the **epididymis**, where sperm mature and are stored, the **ductus (vas) deferens**, which carries them up into the pelvis, the **ejaculatory duct**, and finally the **urethra**, which in males carries both urine and semen.',
      2: '- The **accessory glands**, the seminal vesicles, the prostate and the bulbourethral (Cowper’s) glands, add fluids that mix with the sperm to make semen. These fluids feed the sperm, protect them and help them move.\n- The **external genitalia** are the scrotum, which holds the testes outside the body to keep them cool, and the penis, which delivers semen into the female tract.',
    },
  },
  '1.2': { hl: [1, 1], bold: ['seminiferous tubules', 'testicular artery', 'rete testis'] },
  '1.3': { hl: [1, 0], bold: ['Sertoli cells', 'blood–testis barrier', 'Leydig cells', 'testosterone'] },
  // ── Lesson 2: Spermatogenesis and the spermatozoon
  '2.0': {
    hl: [0, 1],
    teach: {
      1: 'Spermatogenesis has **three phases**:\n1. In the **proliferative phase**, stem cells called type A spermatogonia, sitting against the outer wall of the tubule, divide by mitosis. Some of the daughter cells stay as stem cells, so the supply never runs out; others become type B spermatogonia, which divide again and grow into primary spermatocytes. The purpose of this phase is to make large numbers of cells.',
      2: '2. In the **meiotic phase**, the number of chromosomes is halved. Each primary spermatocyte undergoes the first meiotic division to form two secondary spermatocytes, each with half the chromosomes, and each of these quickly undergoes the second division to form two spermatids. So one primary spermatocyte gives four spermatids, each genetically different.',
      3: '3. In the **spermiogenic phase**, the round spermatids are reshaped into sperm. Nothing divides any more; instead the cell builds a tail, packs its nucleus tightly, forms an enzyme cap (the acrosome) over the head and sheds most of its cytoplasm. Throughout the process, the cells remain joined by bridges of cytoplasm, so they mature in step, and each generation moves closer to the centre of the tubule, until the finished sperm are released into it, which is called **spermiation**.',
    },
  },
  '2.1': { hl: [0, 0], bold: ['acrosome', 'midpiece', 'mitochondria', 'flagellum', 'head'] },
  '2.2': { hl: [0, 1], bold: ['epididymis', 'vas deferens', 'two weeks'] },
  '2.3': { hl: [0, 1], bold: ['capacitation', 'hyperactivated motility', 'acrosome reaction'] },
  // ── Lesson 3: Control of spermatogenesis and semen
  '3.0': { hl: [0, 2], bold: ['Leydig cells', 'Sertoli cells', 'androgen-binding protein', 'inhibin', 'negative feedback'] },
  '3.1': { hl: [1, 0], bold: ['countercurrent heat exchange', 'pampiniform plexus', 'cremaster muscle', 'dartos muscle'] },
  '3.2': {
    hl: [0, 1],
    teach: {
      1: 'The fluids are released in a particular order:\n1. **First** come a few drops from the **bulbourethral (Cowper’s) glands**, just before emission. This mucus may lubricate and helps give semen its sticky, jelly-like texture.\n2. **Next** comes the **prostate fluid**, about a third of the volume. It is alkaline and contains citric acid, zinc and enzymes, including prostate-specific antigen. Its alkalinity neutralises traces of acidic urine in the urethra and the acidity of the vagina, which would otherwise kill sperm; its enzymes later liquefy the semen so the sperm can swim free; and zinc helps stabilise the sperm’s DNA.',
      2: '3. **Last** comes the largest contribution, about 60%, from the **seminal vesicles**. It contains fructose, the sperm’s main fuel, as well as mucus, amino acids and prostaglandins, which may stimulate contractions of the female tract that help move semen upwards.',
    },
  },
  // ── Lesson 4: Testosterone and disorders of the testis
  '4.0': { hl: [0, 2], bold: ['sex hormone–binding globulin', 'albumin', 'pulses', 'three times in life'] },
  '4.1': { hl: [0, 2], bold: ['5α-reductase', 'dihydrotestosterone', 'androgen receptor', 'aromatase'] },
  '4.2': {
    hl: [0, 0],
    bold: ['anabolic', 'red blood cell', 'larynx'],
    teach: {
      1: '- **Before birth**, they cause the male internal ducts and external genitalia to form.\n- **At puberty**, they make the reproductive organs grow, the scrotum, epididymis, vas deferens, seminal vesicles, prostate and penis, and they start sperm production and sex drive.',
    },
  },
  '4.3': { hl: [1, 0], bold: ['cryptorchidism', 'two phases', 'surgery'] },
  '4.4': { hl: [0, 1], bold: ['primary hypogonadism', 'secondary hypogonadism'] },
  // ── Lesson 5: The female system, oogenesis and the ovarian cycle
  '5.0': { hl: [0, 0], bold: ['ovaries', 'uterine (fallopian) tubes', 'uterus', 'vulva', 'mammary glands'] },
  '5.1': { hl: [2, 0], bold: ['germinal epithelium', 'cortex', 'medulla', 'follicles'] },
  '5.2': { hl: [0, 0], bold: ['oogonia', 'primary oocytes', 'secondary oocyte', 'polar body', '7 million'] },
  '5.3': { hl: [1, 0], bold: ['primordial follicle', 'primary follicle', 'secondary (preantral) follicle', 'antrum', 'Graafian follicle', 'cumulus oophorus'] },
  '5.4': { hl: [0, 1], bold: ['LH surge', 'corpus luteum', 'corpus haemorrhagicum', 'corpus albicans'] },
  // ── Lesson 6: The uterine cycle and control of the menstrual cycle
  '6.0': { hl: [0, 1], bold: ['stratum basale', 'stratum functionale', 'menstrual phase', 'proliferative phase', 'secretory phase', 'spiral arteries'] },
  '6.1': { hl: [0, 0], bold: ['cervical mucus', 'progesterone', 'basal body temperature'] },
  '6.2': { hl: [2, 1], bold: ['two cells, two gonadotropins', 'positive feedback', 'corpus luteum'] },
  // ── Lesson 7: Menstrual disorders and ovarian hormones
  '7.0': { hl: [0, 1], bold: ['anovulatory cycle', 'prolactin', 'polycystic ovary syndrome'] },
  '7.1': { hl: [1, 1], bold: ['amenorrhoea', 'oligomenorrhoea', 'polymenorrhoea', 'menorrhagia', 'dysmenorrhoea'] },
  '7.2': { hl: [0, 1], bold: ['17β-estradiol', 'estrone', 'estriol', 'osteoporosis'] },
  '7.3': { hl: [0, 0], bold: ['progesterone', 'secretory', 'corpus luteum'] },
  '7.4': { hl: [1, 1], bold: ['relaxin', 'inhibin', 'FSH'] },
  // ── Lesson 8: Puberty, climacteric and sexual response
  '8.0': { hl: [0, 1], bold: ['GnRH', 'body fat', 'leptin', 'kisspeptin'] },
  '8.1': { hl: [0, 0], bold: ['climacteric', 'menopause', 'andropause'] },
  '8.2': { hl: [0, 1], bold: ['excitement', 'plateau', 'orgasm', 'resolution'] },
  '8.3': { hl: [0, 1], bold: ['nitric oxide', 'cyclic GMP', 'noradrenaline', 'sacral'] },
  // ── Lesson 9: Fertilisation, implantation and the placenta
  '9.0': { hl: [0, 0], bold: ['ampulla', 'cumulus', 'zona pellucida', 'polyspermy', 'pronuclei'] },
  '9.1': { hl: [1, 0], bold: ['morula', 'blastocyst', 'inner cell mass', 'trophoblast', 'hCG'] },
  '9.2': { hl: [0, 0], bold: ['syncytiotrophoblast', 'hCG', 'human chorionic somatomammotropin'] },
  '9.3': { hl: [0, 0], bold: ['gestational diabetes', 'oestrogen', 'progesterone'] },
  // ── Lesson 10: Parturition and lactation
  '10.0': { hl: [1, 1], bold: ['progesterone', 'oestrogen', 'oxytocin', 'prostaglandins'] },
  '10.1': { hl: [1, 0], bold: ['positive feedback', 'cervix'] },
  '10.2': { hl: [0, 0], bold: ['lactogenesis', 'prolactin', 'feedback inhibitor of lactation'] },
  '10.3': { hl: [0, 1], bold: ['milk ejection', 'oxytocin', 'myoepithelial cells'] },
  '10.4': { hl: [0, 1], bold: ['lactational amenorrhoea', 'β-endorphin', 'colostrum', 'IgA'] },
};

/** A reading section polished: lists, highlight, bold key words, short forms spelled out. */
export const polishChunk = makePolish(MEANINGS, POLISH);
