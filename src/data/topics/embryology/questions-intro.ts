// Extra practice questions for lessons 16–18 (owner, 2026-12-22: "increase the questions to about 50 per lesson
// without repeating stuff"). Keyed by section title; content-intro.ts adds each list to its section. Every
// question here tests a fact that the section's first questions (in content-intro.ts) do not.
import type { CQuestion } from '@/data/topics/compact';

export const EXTRA: Record<string, CQuestion[]> = {
  // ───────────────────────── Lesson 16 ─────────────────────────
  'Why a doctor must learn embryology': [
    ['A tongue that is tethered to the floor of the mouth by a short frenulum is called', 'Ankyloglossia (tongue-tie)', ['Imperforate anus of the newborn', 'Polydactyly of the hand or foot', 'Macroglossia with a large tongue'], 'It is one of the congenital anomalies named in the lecture.'],
    ['An anal canal that never opens to the outside is called', 'Imperforate anus', ['Anal fissure', 'Haemorrhoids', 'Anal fistula'], 'The canal did not open during development.'],
    { tf: 'Embryology has no bearing on the nerve and blood supply of adult muscles and organs.', a: false, e: 'The supply of an adult structure follows its embryonic origin, as with the pharyngeal arches.' },
    ['Why does the lecturer advise keeping a list of “new words” from every lecture?', 'Embryology has its own terms that must be spelt and pronounced correctly', ['Most embryology terms are the same as everyday English words', 'Examinations only test the definitions of new words', 'The terms are needed only for the practical sessions'], 'Check each word’s meaning when you revise.'],
    { ar: ['The left gonadal vein drains into the left renal vein instead of directly into the inferior vena cava.', 'The inferior vena cava develops from right-sided embryonic veins and so lies to the right of the midline.', 'explains'], e: 'The left vein has to cross to the vena cava through the left renal vein.' },
    ['Which statement is a reason given for learning embryology?', 'It shows why structures lie where they do and how they can develop incorrectly', ['It replaces the need to learn the anatomy of the adult body', 'It is needed only by doctors who deliver babies', 'It deals only with the events of the first week after fertilization'], 'It is the base of many clinical subjects.'],
  ],
  'The three stages of human development': [
    ['The fetal stage lasts from week 9 until about', 'Week 38 (give or take two weeks)', ['Week 12 of pregnancy, at the end of the first trimester', 'Week 20 of pregnancy, at the halfway point', 'Week 52 of pregnancy, a year after fertilization'], 'It ends with birth.'],
    ['In which stage do the fetal membranes develop to support the embryo’s rapid growth?', 'The embryonic stage', ['The germinal stage', 'The fetal stage', 'The pre-zygotic stage'], 'They develop alongside organogenesis.'],
    ['Which event belongs to the germinal stage?', 'Cleavage of the zygote into a morula', ['Formation of the three germ layers', 'Appearance of the heart tube', 'Weight gain of the fetus'], 'Cleavage is in week 1.'],
    ['The pre-implantation part of the germinal stage corresponds to', 'The first week after fertilization', ['The second week after fertilization', 'Weeks 3 to 8 after fertilization', 'The weeks before ovulation'], 'It includes cleavage, the morula and the blastocyst.'],
    { tf: 'Organogenesis begins in the fetal stage.', a: false, e: 'It begins in the embryonic stage, weeks 3–8.' },
    { ar: ['The embryo is especially vulnerable to teratogens in weeks 3 to 8.', 'Organogenesis begins in this stage, so every organ system is being laid down.', 'explains'], e: 'A drug or infection that disturbs an organ as it forms can cause a malformation.' },
  ],
  'From two gametes to one zygote': [
    ['One person can make how many different gametes through the independent assortment of 23 chromosome pairs alone?', 'About 8 million (2²³)', ['46', 'About 529 (23 × 23)', 'About 70 trillion (2⁴⁶)'], '70 trillion is the figure for a zygote, from two gametes.'],
    ['What guides the surviving sperm towards the oocyte, according to the lecture?', 'Chemical signals released by the oocyte', ['A pH gradient that rises towards the ampulla', 'Contractions of the uterine wall that push them in a straight line', 'The fluid current made by cilia of the vaginal wall'], 'The oocyte emits molecular signals.'],
    ['The single cell formed when a sperm and an oocyte fuse is the', 'Zygote', ['Morula', 'Blastomere', 'Primary oocyte'], 'It holds the instructions for a human being.'],
    ['An oocyte that is not fertilized within about 24 hours', 'Degenerates', ['Waits in the ampulla for the next cycle', 'Divides by mitosis to form a morula', 'Becomes a primary oocyte again'], 'Its window of opportunity is short.'],
    { tf: 'Each gamete carries 46 chromosomes, so that the zygote has 92.', a: false, e: 'Each gamete has 23 chromosomes; the zygote has 46.' },
  ],
  'Same genome, different fates: differentiation and morphogens': [
    ['Which transcription factor does the lecture link to an endodermal fate?', 'GATA6', ['SOX2', 'TBX6', 'SRY'], 'SOX2 is linked to neural fate and TBX6 to mesoderm.'],
    ['TBX6 pushes cells towards', 'Mesodermal structures, especially paraxial mesoderm', ['A neural fate, forming the brain and cord', 'An endodermal fate, forming the gut lining', 'The trophoblast, forming the placenta'], 'Paraxial mesoderm forms the somites.'],
    ['A cell that detects a medium concentration of a morphogen concludes that it is', 'In the middle of the body', ['Near the head end of the embryo', 'Near the tail end of the embryo', 'In the outer cell mass'], 'High is head, medium is mid-body, low is tail in the lecture’s example.'],
    { tf: 'During differentiation, cells lose the genes that they do not use.', a: false, e: 'Every cell keeps the whole genome; only gene expression differs.' },
    ['Gene regulatory networks make a cell’s fate hard to reverse because they are', 'Self-reinforcing circuits that keep the chosen genes switched on', ['Permanent deletions of the genes the cell does not need', 'Temporary signals that fade within hours', 'Gradients of morphogen that run in one direction only'], 'The lecture compares them to alliances that resist being overturned.'],
  ],
  'Induction, morphogenesis and emergence': [
    ['The optic vesicle induces the formation of the', 'Lens of the eye', ['Neural plate', 'Limb bud', 'Notochord'], 'The notochord induces the neural plate.'],
    ['Emergence in development means', 'Order arising from local interactions with no central organiser', ['The appearance of the embryo above the surface of the endometrium', 'The release of the blastocyst from the zona pellucida', 'The plan for the body being stored in a single leading cell'], 'No cell sees the whole plan.'],
    ['For an inducing signal to change a tissue’s fate, the responding tissue must be', 'Competent to respond to the signal', ['Already differentiated into its final cell type', 'Separated from the inducer by a basement membrane', 'Free of every transcription factor'], 'Competence is the ability to respond.'],
    { tf: 'A central group of cells in the embryo directs the final role of every other cell.', a: false, e: 'Development has no foreman: cells follow local rules.' },
    ['In the lecture’s sequence, once identity has become motion, motion becomes', 'Form (shape), and form becomes anatomy', ['Fate, and fate becomes identity', 'Gradient, and gradient becomes position', 'Division, and division becomes growth only'], 'Identity → motion → form → anatomy.'],
    { ar: ['Failure of apoptosis between the developing digits can leave fused fingers.', 'Cell death removes the tissue between the digits as they separate.', 'explains'], e: 'Without that cell death the webbing stays.' },
  ],

  // ───────────────────────── Lesson 17 ─────────────────────────
  'The case: arrival is not fertilization': [
    ['Which findings were normal in the couple of the case?', 'Ovulation and the semen analysis', ['The tubes and the endometrial biopsy only', 'The semen analysis only, with abnormal ovulation', 'Ovulation only, with a low sperm count'], 'Sperm count above 15 million with high motility.'],
    ['Sperm that swim well but cannot respond to the oocyte’s signals have most likely failed', 'Capacitation', ['Spermiogenesis', 'The block to polyspermy', 'The first meiotic division'], 'Motile does not mean functionally competent.'],
    ['A failed acrosome reaction would leave the sperm unable to', 'Penetrate the zona pellucida', ['Swim through the cervical mucus', 'Reach the ampulla of the tube', 'Produce a flagellum'], 'The enzymes digest a path through the zona.'],
    ['The lecture describes fertilization as', 'A complex molecular conversation between two specialised cells', ['A simple physical collision of two cells', 'A reaction that depends on sperm count alone', 'An event that needs no signalling from the oocyte'], 'It can fail at several molecular checkpoints.'],
    { ar: ['A normal semen analysis cannot exclude failure at the sperm–oocyte checkpoints.', 'A semen analysis measures number and motility, not capacitation, recognition, the acrosome reaction or fusion.', 'explains'], e: 'The test does not examine those functions.' },
  ],
  'Making sperm: the lecture’s details': [
    ['According to the lecture, a type A pale spermatogonium can undergo up to how many mitotic cycles?', 'Nine', ['Two', 'Twenty-three', 'Forty-six'], 'It then produces type B spermatogonia.'],
    ['Spermiogenesis takes about', '24 days', ['24 hours', '9 days', '74 days'], 'The whole of spermatogenesis takes about 64–74 days.'],
    ['The cell formed by the first meiotic division of a primary spermatocyte is the', 'Secondary spermatocyte', ['Spermatid', 'Type B spermatogonium', 'Spermatozoon'], 'It has 23 chromosomes and 2N DNA.'],
    ['Chiasmata, where chromosomes cross over, form during', 'Prophase of the first meiotic division', ['Metaphase of the second meiotic division', 'Spermiogenesis', 'The mitoses of type A pale cells'], 'Crossing over makes each daughter cell unique.'],
    { tf: 'Spermatids divide by mitosis to make the four sperm of one clone.', a: false, e: 'Spermatids do not divide; they change shape in spermiogenesis.' },
  ],
  'Making eggs: two arrests and the age effect': [
    ['Oogonia become primary oocytes and enter meiosis at about', 'Five months of life in the uterus', ['Birth, as the infant leaves the uterus', 'Puberty, when the ovary starts to cycle', 'The first ovulation of the reproductive years'], 'It starts before birth.'],
    ['The first meiotic division of the oocyte is completed', 'Just before ovulation', ['At the time of fertilization', 'Before the oocyte is born', 'At the moment of implantation'], 'It gives a secondary oocyte and a first polar body.'],
    ['The first polar body is', 'A small cell with almost no cytoplasm, discarded in the first division', ['The large cell that goes on to be fertilized', 'A cell made by the second division after fertilization', 'A cell that divides to form the corona radiata'], 'The second polar body comes later.'],
    ['Which condition is a typical result of nondisjunction in an oocyte?', 'Trisomy 21 (Down syndrome)', ['Cystic fibrosis, a single-gene recessive disease', 'Haemophilia A, an X-linked recessive disease', 'Marfan syndrome, a single-gene dominant disease'], 'Too many chromosomes 21 in the zygote.'],
    { tf: 'The primary oocytes of a 30-year-old woman have been arrested in meiosis since before she was born.', a: true, e: 'All primary oocytes are formed before birth and arrested in prophase I.' },
  ],
  'The fertilization checkpoints': [
    ['Which event follows the acrosome reaction immediately?', 'Passage of the sperm through the zona pellucida', ['Formation of the pronuclei', 'Ejection of the second polar body', 'Capacitation of the sperm'], 'The enzymes digest a path through the zona.'],
    ['The sperm membrane fuses with the', 'Oolemma, the oocyte’s plasma membrane', ['Zona pellucida, the glycoprotein coat', 'Corona radiata, the outer layer of cells', 'Polar body, the first discarded cell'], 'Fusion follows passage through the zona.'],
    ['Which of these removes sperm on the way to the ampulla?', 'Vaginal acidity, cervical mucus and uterine crypts', ['Ciliary currents flowing towards the ovary', 'Capacitation of the sperm in the tract', 'The corona radiata around the oocyte'], 'Only a few hundred remain.'],
    ['The second polar body is ejected when the oocyte', 'Completes the second meiotic division after a sperm has entered', ['Is released from the ovarian follicle at ovulation', 'Finishes the first meiotic division before ovulation', 'Is surrounded by the corona radiata in the follicle'], 'The completion of meiosis II is triggered by fertilization.'],
    { tf: 'After the two pronuclei have come together, the zygote has 46 chromosomes again.', a: true, e: 'Each gamete contributes 23.' },
    { ar: ['Polyspermy is normally prevented.', 'The zonal reaction changes the zona pellucida once the first sperm has fused with the oocyte.', 'explains'], e: 'Cortical granule contents alter the zona so that no further sperm can bind.' },
  ],
  'Assisted reproduction: what IVF can bypass': [
    ['In GIFT, the', 'Gametes are placed in the uterine tube', ['Zygote is placed in the uterine tube', 'Embryo is frozen for later transfer', 'Sperm is injected into the oocyte'], 'Fertilization happens in the tube.'],
    ['In ZIFT, the', 'Zygote that has already formed is placed in the uterine tube', ['Gametes are placed in the uterine tube', 'Sperm is injected into the oocyte cytoplasm', 'Blastocyst is placed in the uterine cavity'], 'It is the zygote, not the gametes, that is transferred.'],
    ['IVF is increasingly used because', 'Many couples are delaying reproduction, for example during professional training', ['The uterine tube can no longer be used for fertilization', 'Fertilization in a dish is always more successful', 'Sperm counts have fallen in every population'], 'The lecture gives medicine and law as examples.'],
    ['Cryopreservation in assisted reproduction is the', 'Freezing of gametes or pre-embryos', ['Injection of one sperm into the oocyte', 'Transfer of gametes into the tube', 'Stimulation of oocytes with gonadotropins'], 'The stored cells can be used later.'],
    { ar: ['ICSI can help when sperm are unable to penetrate the zona pellucida.', 'ICSI places a single sperm directly into the cytoplasm of the oocyte.', 'explains'], e: 'The zona and the acrosome reaction are bypassed.' },
  ],

  // ───────────────────────── Lesson 18 ─────────────────────────
  'Week 1: from zygote to blastocyst': [
    ['By about the 32-cell stage, the fluid-filled cavity inside the embryo is the', 'Blastocoel', ['Amniotic cavity', 'Chorionic cavity', 'Exocoelomic cavity'], 'The embryo is then a blastocyst.'],
    ['Cleavage differs from ordinary cell growth because the cells', 'Divide without making new protoplasm, so each is smaller', ['Divide only after the embryo has doubled in size', 'Grow larger with each division before the next one', 'Divide by meiosis to halve the chromosome number'], 'The embryo stays about the size of the zygote.'],
    ['The embryoblast will form', 'The embryo itself', ['The placenta and membranes', 'The zona pellucida', 'The cervical mucus plug'], 'The trophoblast forms the placenta and membranes.'],
    { ar: ['The blastomeres become smaller with each cleavage division.', 'The divisions take place without production of new protoplasm.', 'explains'], e: 'The same amount of cytoplasm is shared among more cells.' },
  ],
  'Tubal transport and hatching': [
    ['In the tube, the zona pellucida', 'Holds the blastomeres together and stops early attachment to the tube lining', ['Digests the epithelium of the tube to make a path', 'Makes the contractions that move the conceptus', 'Secretes the hormones that support the corpus luteum'], 'In the uterus it must be shed.'],
    ['An ectopic pregnancy is one in which the conceptus implants', 'Outside the uterine cavity, most often in the uterine tube', ['In the decidua capsularis of the uterine cavity', 'After hatching in the uterine cavity', 'Within the cervical mucus plug'], 'Slow transport or a damaged tube can cause it.'],
    ['The blastocyst hatches after it', 'Has arrived in the uterine cavity', ['Is still in the ampulla at the 2-cell stage', 'Has formed the primitive streak', 'Has implanted in the endometrium'], 'Hatching exposes the trophoblast.'],
  ],
  'A receptive endometrium and the three stages of implantation': [
    ['The receptive state of the endometrium is induced by', 'Progesterone from the corpus luteum', ['Oestrogen alone from the growing follicle', 'hCG from the syncytiotrophoblast', 'LH from the anterior pituitary'], 'It makes the endometrium mid-secretory.'],
    ['The first contact between the blastocyst and the endometrium is called', 'Apposition', ['Adhesion', 'Invasion', 'Decidualization'], 'It comes before attachment.'],
    ['The window of implantation falls around', 'Days 20 to 24 of a 28-day cycle', ['Days 1 to 5 of the cycle', 'Days 8 to 12 of the cycle', 'Days 26 to 28 of the cycle'], 'It matches a blastocyst that arrives about day 6 after fertilization.'],
    ['The lecture calls implantation the “hinge” between embryo and pregnancy because', 'Without it a pregnancy is not established', ['It is the only event that needs progesterone', 'It is the point at which the zygote is formed', 'It occurs at the very end of the first week'], 'Everything before it is only pre-embryo.'],
  ],
  'Decidualization, the three deciduae and the mucus plug': [
    ['The decidua basalis is the part of the decidua that lies', 'Beneath the implantation site', ['Over the conceptus, facing the uterine cavity', 'On the opposite wall of the uterus', 'Within the cervical canal'], 'It goes with the chorion frondosum.'],
    ['The chorion laeve is related to the', 'Decidua capsularis', ['Decidua basalis', 'Decidua parietalis', 'Cervical mucus plug'], 'Its villi shrink and its surface is smooth.'],
    ['The decidua parietalis is', 'The remainder of the endometrium lining the uterus', ['The part beneath the conceptus', 'The part that covers the conceptus', 'The part that forms the placenta'], 'It has no contact with the conceptus at first.'],
    { ar: ['The decidua can nourish the embryo before the placenta works.', 'Its cells store glycogen and lipids.', 'explains'], e: 'The stored nutrients feed the embryo in the early weeks.' },
  ],
  'The week of twos': [
    ['The cytotrophoblast is', 'The inner, mitotically active layer of stem cells of the trophoblast', ['The outer multinucleated layer that makes hCG', 'The layer of the embryonic disc next to the amniotic cavity', 'A layer of the extraembryonic mesoderm'], 'The syncytiotrophoblast is the outer layer.'],
    ['The hypoblast is', 'The inferior layer of cuboidal cells of the embryonic disc', ['The superior layer of columnar cells of the disc', 'The inner stem cell layer of the trophoblast', 'The lining of the amniotic cavity'], 'The epiblast is the superior layer.'],
    ['The amniotic cavity appears', 'Above the epiblast', ['Below the hypoblast', 'Inside the morula', 'Between the trophoblast and the decidua'], 'The yolk sac lies below the hypoblast.'],
  ],
  'Clinical notes: hCG, out-of-phase development and superfecundation': [
    ['Superfetation is', 'A second pregnancy begun while one is already established, weeks apart', ['Fertilization of two oocytes of one cycle by sperm from separate acts of intercourse', 'Fertilization of one oocyte by two sperm', 'Division of one zygote into two embryos'], 'It is the condition the summary describes under the name superfecundation.'],
    { tf: 'Superfecundation can produce twins who have different fathers.', a: true, e: 'Two oocytes of the same cycle are fertilized by sperm from separate acts of intercourse.' },
    ['hCG from the syncytiotrophoblast acts on the', 'Corpus luteum, keeping it making progesterone', ['Endometrium, ending the secretory phase', 'Anterior pituitary, causing release of LH', 'Zona pellucida, causing hatching'], 'It acts like LH.'],
  ],
};
