// Anatomy → Embryology (HB2), lessons 16–18: the three files added to content/Anatomy/Embryology on
// 2026-12-22 (owner: "start building the lessons and practice questions from it").
//   16  from "2026-2027 Human Embryology - L1 Overview and Introduction" (49 slides, Prof. F. K. Addai)
//   17  from the "Gametogenesis and the Molecular Choreography of Fertilization" lecture summary
//   18  from the "From Single Cell to Pre-Embryo: Fertilization, Cleavage and Implantation" lecture summary
// The two summaries read like meeting notes, so every statement was checked against Langman and Moore;
// where one is loose or differs, the lesson says so and sources.ts keeps both versions (discrepancies).
// Turned into lessons by compact.ts.
import type { CLesson } from '@/data/topics/compact';
import { EXTRA } from '@/data/topics/embryology/questions-intro';

const baseLessons: CLesson[] = [
  // ───────────────────────── Lesson 16 ─────────────────────────
  {
    title: 'Overview and Introduction to Embryology',
    description: 'Why embryology is worth learning, the three stages of human development, how two gametes become one zygote, and how identical cells find their fate: morphogens, gene networks, induction and morphogenesis.',
    objectives: [
      'Give reasons why a doctor must learn embryology, with examples',
      'Name the germinal, embryonic and fetal stages and say when each occurs',
      'Explain why one zygote can have about 70 trillion chromosome combinations',
      'Describe differentiation, morphogens, gene regulatory networks, induction and morphogenesis',
    ],
    highYield: [
      'Germinal stage: gametogenesis to week 2. Embryonic stage: weeks 3–8 (gastrulation, organogenesis). Fetal stage: week 9 to birth.',
      'The embryonic stage begins with gastrulation: the bilaminar disc becomes a trilaminar disc.',
      'Every cell of the early embryo has the same genome; cells differ because different genes are switched on.',
      'Induction examples: notochord → neural plate; optic vesicle → lens; apical ectodermal ridge → limb outgrowth.',
    ],
    confusions: [
      { confusion: 'Differentiated cells have lost the genes they do not use.', clarification: 'Every cell keeps the whole genome; differentiation changes which genes are switched on, not which genes are present.' },
      { confusion: 'The embryo is the whole of prenatal life.', clarification: 'The embryonic stage is only weeks 3–8; weeks 1–2 are the germinal stage and from week 9 the developing human is a fetus.' },
    ],
    recall: ['Explain how a cluster of identical early cells can become a brain, a gut and skin.', ['All the cells carry the same genome; they differ in which genes are switched on.', 'Morphogen gradients give each cell its position; a gene regulatory network then locks in its identity.', 'Cells induce their neighbours, and migration, folding and apoptosis (morphogenesis) shape the tissues into organs.']],
    sections: [
      {
        title: 'Why a doctor must learn embryology',
        kind: 'overview',
        facts: [
          'Embryology is a subset of anatomy; “without anatomy there is no medicine” (slide 4).',
          'Knowing how structures develop explains their shape, position, relations, variations, nerve and blood supply, and how they can develop incorrectly (slide 11).',
          'It explains relations of organs (liver and stomach; pancreas and superior mesenteric artery; trachea and oesophagus) and congenital anomalies such as imperforate anus, tongue-tie (ankyloglossia) and polydactyly (slides 12–13).',
          'Head and neck muscles come from pharyngeal arches, each with its own cranial nerve and blood vessels; the left gonadal vein drains into the left renal vein but the right one into the inferior vena cava (slides 14–15).',
          'It is the base of obstetrics, paediatrics, neonatology, pathology and genito-urinary surgery, and of assisted reproduction: IVF, ICSI, cryopreservation, ZIFT and GIFT (slides 16–17).',
          'Write down the new words of every lecture and check their meaning when revising (slide 8).',
        ],
        teach: [
          'Embryology is the part of anatomy that asks how a structure came to be the way it is. The shape of an adult organ, where it lies, what it touches and which nerves and vessels reach it are not accidents: they are the end of a developmental history. Once you know the history, many facts that look like lists to memorise become things you can reason out, which is why the lecture says there is no medicine without anatomy.',
          'Take the gonadal veins. The left one joins the left renal vein, but the right one opens straight into the inferior vena cava, which looks illogical until you learn that the inferior vena cava is built from several embryonic veins on the right side of the body. It therefore lies to the right of the midline, and the left vein has to cross to it through the left renal vein. In the same way, the muscles of the head and neck are supplied by the cranial nerve and artery of the pharyngeal arch they came from, however far they travel later.',
          'Embryology also explains what goes wrong. A congenital anomaly is usually a step in development that did not finish or went the wrong way: an imperforate anus is an anal canal that never opened, tongue-tie is a tongue held down by a short frenulum, and polydactyly is a limb bud that formed extra digits. Doctors who care for pregnancy, newborns and infertility meet these conditions every week, and assisted reproduction (IVF, ICSI, freezing of gametes and embryos, ZIFT, GIFT) only makes sense if you know when fertilization, cleavage and implantation normally happen.',
          'Embryology has a vocabulary of its own, much of it Latin and Greek, so spelling and pronunciation matter. The lecturer advises keeping a running list of new words from every lecture and looking up their meaning when you revise; the key words at the top of each lesson here are meant to start that list.',
        ],
        terms: [
          ['Congenital anomaly', 'A structural or functional defect present at birth that began in development.'],
          ['Pharyngeal arch', 'An embryonic structure of the head and neck that carries its own muscles, nerve and artery.'],
          ['ART', 'Assisted reproductive technology: IVF, ICSI, ZIFT, GIFT and freezing of gametes or embryos.'],
        ],
        questions: [
          ['Why does the right gonadal vein drain into the inferior vena cava while the left drains into the left renal vein?', 'The inferior vena cava develops on the right side, so the left vein must reach it through the left renal vein', ['The left gonadal vein forms after birth and joins the nearest large vein it meets', 'The right renal vein is absent in most people, so the right gonadal vein is rerouted', 'The left gonadal vein is larger and needs the renal circulation to keep its flow up'], 'The vena cava is made from right-sided embryonic veins.'],
          ['Which of the following is a congenital anomaly?', 'Polydactyly (extra fingers or toes)', ['A clavicle fractured in a fall at school', 'Osteoarthritis of the knee in later life', 'A burn scar on the forearm after a kitchen accident'], 'Polydactyly is present at birth and arises in development.'],
          ['The muscles of the head and neck develop from embryonic structures called', 'Pharyngeal arches', ['Limb buds of the upper limb', 'The primitive streak and node', 'The wall of the secondary yolk sac'], 'Each arch has its own cranial nerve and blood vessels.'],
          { tf: 'Techniques such as IVF and ICSI can only be understood if you know when fertilization, cleavage and implantation normally take place.', a: true, e: 'Assisted reproduction is built on the normal timetable of early development.' },
        ],
      },
      {
        title: 'The three stages of human development',
        kind: 'overview',
        facts: [
          'Germinal (pre-embryonic) stage: pre-zygotic events (gametogenesis and fertilization), week 1 (cleavage, morula, blastocyst with trophoblast and embryoblast) and week 2 (embryoblast becomes a bilaminar disc) (slide 18).',
          'Embryonic stage: weeks 3–8 inclusive; it begins with gastrulation, so the bilaminar disc becomes a trilaminar disc; organogenesis starts and the fetal membranes develop (slide 19).',
          'Fetal stage: week 9 to week 38 ± 2; human features appear, organs grow and the fetus gains weight; human features are not obvious before it (slides 20–21).',
        ],
        teach: [
          'The nine months of development are divided into three stages so that you always know what the developing human is busy doing. The germinal, or pre-embryonic, stage covers the preparation of the gametes, fertilization, and the first two weeks. In week 1 the zygote cleaves into a morula and then a blastocyst, with an outer layer of trophoblast and an inner cluster of embryoblast; in week 2 the embryoblast splits into two layers and forms the bilaminar disc.',
          'The embryonic stage runs from week 3 to week 8 inclusive. It starts with gastrulation, the process that replaces the two-layered disc with a three-layered one, and it is the period of organogenesis, when the organs begin to form. The fetal membranes, which support the embryo’s rapid growth, also develop now. Because every organ system is being laid down, these weeks are the time when the embryo is most easily harmed by drugs, infections and other teratogens.',
          'The fetal stage lasts from week 9 until birth at 38 weeks, give or take two. Nothing new is begun in the same sense: the organs that formed in the embryonic stage grow, mature and start to work, the fetus gains weight, and the features we recognise as human become obvious. Looking at a picture of an embryo at 5 weeks and a fetus at 12 weeks shows why the lecture stresses that human features are not obvious until the fetal stage.',
        ],
        table: {
          columns: ['Stage', 'When', 'Main events'],
          rows: [
            ['Germinal (pre-embryonic)', 'Gametes to the end of week 2', 'Gametogenesis, fertilization, cleavage, blastocyst, bilaminar disc'],
            ['Embryonic', 'Weeks 3–8', 'Gastrulation, trilaminar disc, organogenesis, fetal membranes'],
            ['Fetal', 'Week 9 to birth (38 ± 2 weeks)', 'Growth, maturation of organs, human features appear'],
          ],
        },
        terms: [
          ['Gastrulation', 'The change from a two-layered to a three-layered embryonic disc in week 3.'],
          ['Organogenesis', 'The beginning of the formation of the organs, in the embryonic stage.'],
        ],
        questions: [
          ['Which process marks the beginning of the embryonic stage?', 'Gastrulation', ['Fertilization of the secondary oocyte', 'Hatching of the blastocyst from the zona pellucida', 'Implantation of the blastocyst in the endometrium'], 'It starts in week 3.'],
          ['During which weeks does the embryonic stage occur?', 'Week 3 to week 8 inclusive', ['Week 1 to week 4 after fertilization', 'Week 9 to week 38 of pregnancy', 'Week 2 to week 12 after implantation'], 'Week 9 begins the fetal stage.'],
          ['The bilaminar embryonic disc is replaced by a trilaminar disc during', 'Gastrulation', ['Cleavage of the zygote', 'Implantation of the blastocyst', 'Growth of the fetus after week 9'], 'Epiblast cells form the three germ layers.'],
          { tf: 'Recognisable human features appear during the embryonic stage and are obvious by week 3.', a: false, e: 'Human features are not obvious until the fetal stage, from week 9.' },
        ],
      },
      {
        title: 'From two gametes to one zygote',
        kind: 'mechanism',
        facts: [
          'After puberty males produce spermatozoa and females secondary oocytes; meiosis halves the chromosome number and prepares the cells to recognise each other (slides 28–29).',
          'Variation: 2²³ × 2²³ = 2⁴⁶, about 70 trillion (70,368,744,177,664) chromosome combinations in a single zygote (slide 30).',
          'Of the sperm released, acid, immune defences and the anatomy of the tract leave a few hundred, guided by chemical signals from the oocyte; the lecture puts the odds at one sperm in about 200 million (slides 22, 33).',
          'The oocyte has only about 24 hours to be fertilized or it degenerates (slide 34).',
          'Surface proteins act as passwords; only when both cells “agree” do the membranes fuse and the genomes unite to form the zygote (slides 35–36).',
        ],
        teach: [
          'Before an embryo exists, two separate bodies prepare their gametes. Meiosis gives each gamete 23 chromosomes instead of 46, and it shuffles them: each of the 23 pairs sends one of its two members into the gamete at random, so one person can make 2²³ (about 8 million) different gametes. A sperm and an oocyte can therefore combine in 2²³ × 2²³ = 2⁴⁶ ways, about 70 trillion, and this count does not yet include crossing over, which shuffles genes within chromosomes. This is why every child, apart from identical twins, has a genome that never existed before.',
          'The gametes then have to meet. Sperm are deposited in the vagina and most are lost on the way: the acid of the vagina, the cervical mucus, the immune defences and the folds of the uterus and tube leave only a few hundred in the ampulla of the uterine tube. The lecture also treats attraction and the pleasure of intercourse as biology’s way of making sure the gametes are given the chance to meet.',
          'The oocyte waits in the ampulla and has about 24 hours in which it can be fertilized. When a sperm arrives, proteins on the two cell surfaces recognise each other; this is not a collision but a molecular agreement, and only if it succeeds do the membranes fuse. The result is a zygote, a single cell with a new genome, which holds the instructions for the whole body and begins to divide within about a day.',
        ],
        terms: [
          ['Zygote', 'The single cell formed when a sperm and an oocyte fuse.'],
          ['Meiosis', 'The division that makes haploid gametes (23 chromosomes) and shuffles the genes.'],
        ],
        questions: [
          ['Counting only the shuffling of 23 chromosome pairs in each parent, how many chromosome combinations can one zygote have?', 'About 70 trillion (2⁴⁶)', ['About 8 million (2²³), the number for the gametes of one parent', 'About 46 thousand (46 × 1,000), one for each chromosome', 'About 529 (23 × 23), one for each pairing of chromosomes'], '2²³ × 2²³ = 2⁴⁶.'],
          ['After ovulation, the oocyte can be fertilized for about', '24 hours', ['3 days', '1 week', '1 hour'], 'After that it degenerates.'],
          ['Roughly how many sperm reach the ampulla of the uterine tube?', 'A few hundred', ['About half of those released into the vagina', 'Several million', 'Exactly one, chosen by the oocyte'], 'Most are lost on the way.'],
          { tf: 'Fertilization is simply a physical collision between a sperm and an oocyte.', a: false, e: 'Surface proteins must recognise each other before the membranes fuse.' },
        ],
      },
      {
        title: 'Same genome, different fates: differentiation and morphogens',
        kind: 'mechanism',
        facts: [
          'Every cell of the early embryo carries the same genome; the blastomeres of a morula look identical (slide 41).',
          'Within days the cells diverge, decisively and irreversibly: this is differentiation (slide 41).',
          'The genome is not a script that is simply read; many genes stay silent until a specific cue switches them on (slide 42).',
          'Morphogens spread out as gradients and give positional information: high concentration, near the head; medium, mid-body; low, towards the tail (slide 43).',
          'A gene regulatory network locks in identity once a cell has read its position; SOX2 nudges a cell towards a neural fate, GATA6 towards endoderm and TBX6 towards mesodermal structures (slide 44).',
        ],
        teach: [
          'Every cell of a 16-cell morula has exactly the same DNA, and under the microscope the cells look identical. Yet within days one cell will be on its way to becoming skin, another a neurone and another a liver cell. Differentiation does not mean losing genes: each cell keeps the whole genome, and what changes is which genes are switched on. A neurone and a hepatocyte carry the same genes and make different proteins.',
          'How does a cell know where it is? A group of cells releases a morphogen, a signalling molecule that spreads outwards and gets weaker with distance. A cell measures its concentration and reads it as a coordinate, which is why the lecture calls this embryology’s GPS. In the lecture’s example a high concentration means “you are near the head”, a medium one “you are mid-body” and a low one “you are towards the tail”; real embryos use several morphogens, each working in its own region, but the principle is the same.',
          'Once a cell has read its position, it switches on a gene regulatory network: transcription factors that turn on the genes of one fate and, by feeding back on themselves, keep turning them on. A single transcription factor can act as the switch. SOX2 favours a neural fate, GATA6 an endodermal one, and TBX6 the mesodermal structures, above all the paraxial mesoderm that forms somites. Because these circuits reinforce themselves, a committed cell resists being changed back, which is why differentiation is described as irreversible. The same logic divides the blastocyst into its inner and outer cell masses.',
        ],
        terms: [
          ['Differentiation', 'The process by which cells with the same genome become different cell types.'],
          ['Morphogen', 'A signalling molecule whose concentration gradient tells cells where they are.'],
          ['Transcription factor', 'A protein that switches genes on or off.'],
          ['Gene regulatory network', 'A self-reinforcing circuit of genes that locks in a cell’s identity.'],
        ],
        questions: [
          ['The blastomeres of a morula are best described as cells with', 'The same genome and a similar appearance, before they begin to diverge', ['Different genomes, because each blastomere keeps a different set of genes', 'The same genome but each already committed to form a particular organ', 'Different genomes but a similar appearance, because they share one cytoplasm'], 'Differentiation comes later and changes gene expression, not the genome.'],
          ['In the lecture’s example, a cell that detects a high concentration of a morphogen concludes that it is', 'Near the head end of the embryo', ['Near the tail end of the embryo', 'In the middle of the body', 'Inside the inner cell mass of the blastocyst'], 'High means head; medium, mid-body; low, tail.'],
          ['Which transcription factor nudges a cell towards a neural fate?', 'SOX2', ['GATA6', 'TBX6', 'SRY'], 'GATA6 is linked to endoderm and TBX6 to mesoderm.'],
          { ar: ['Neurones and hepatocytes make different proteins although they carry the same genes.', 'In differentiation, different genes are switched on and off in different cells while the genome itself stays the same.', 'explains'], e: 'Both are true, and the reason is the explanation of the assertion.' },
        ],
      },
      {
        title: 'Induction, morphogenesis and emergence',
        kind: 'mechanism',
        facts: [
          'Induction: a cluster of cells makes its neighbours adopt a new identity; the notochord induces the neural plate, the optic vesicle induces the lens and the apical ectodermal ridge induces limb outgrowth (slide 45).',
          'Morphogenesis: once fate is set, cells divide rapidly, migrate, fold sheets of tissue like origami, or die by apoptosis; identity becomes motion, motion becomes form, form becomes anatomy (slide 46).',
          'Apoptosis is the quiet sculptor that carves out fingers (slide 24); cephalocaudal and lateral folding turn a flat embryo into a cylinder in which organs develop (slide 26).',
          'Emergence: no single cell knows the final plan, yet a heart, brain, gut and skeleton form from local rules, not from global oversight (slides 38, 47).',
        ],
        teach: [
          'Cells do not only follow instructions; they also give them. In induction an inducing tissue sends a signal and a neighbouring tissue that is competent to respond changes its fate. The notochord tells the overlying ectoderm to become the neural plate, the optic vesicle tells the surface ectoderm to form the lens of the eye, and the apical ectodermal ridge at the tip of a limb bud keeps the limb growing outwards. You will meet the first of these in the lessons on the notochord and on neurulation.',
          'Once a cell’s fate is set, it starts to behave in a way that gives the tissue its shape, and this is morphogenesis. Some cells divide quickly, some migrate like explorers, sheets of cells fold, and some cells die on purpose by apoptosis, programmed cell death. The webbing between developing fingers disappears by apoptosis, which is why a failure of this step leaves fused digits. Folding in the head–tail and side-to-side directions turns the flat embryonic disc into a cylinder with a gut tube inside.',
          'There is no foreman. No cell sees the whole plan, yet a heart that beats, a brain that thinks and a gut that digests appear, because each cell follows local rules and responds to its neighbours. This property, order arising from local interactions without a central organiser, is called emergence, and it is why the lecturer calls embryology a masterclass of biological engineering.',
        ],
        terms: [
          ['Induction', 'A signal from one group of cells that changes the fate of its neighbours.'],
          ['Morphogenesis', 'The cell movements, folding, growth and death that give tissues their shape.'],
          ['Apoptosis', 'Programmed cell death, used to sculpt structures such as fingers.'],
        ],
        questions: [
          ['Which structure induces the formation of the neural plate?', 'The notochord', ['The optic vesicle', 'The apical ectodermal ridge', 'The wall of the yolk sac'], 'The notochord signals to the overlying ectoderm.'],
          ['The apical ectodermal ridge induces', 'Outgrowth of the limb', ['Formation of the lens of the eye', 'Closure of the neural tube', 'Formation of the notochord from the node'], 'It sits at the tip of the limb bud.'],
          ['The separation of the fingers is mainly sculpted by', 'Apoptosis (programmed cell death)', ['Rapid proliferation of cells between the digits', 'Migration of neural crest cells into the digits', 'Lateral folding of the ectoderm of the limb bud'], 'Cells in the webbing die.'],
          ['Cephalocaudal and lateral folding convert the flat embryo into', 'A cylinder in which the organs develop', ['A hollow sphere of identical cells', 'A two-layered disc fixed to the yolk sac', 'A solid cord of mesoderm along the midline'], 'This gives the gut tube its place inside the body.'],
        ],
      },
    ],
  },

  // ───────────────────────── Lesson 17 ─────────────────────────
  {
    title: 'When Fertilization Fails: Gametes and an Unexplained-Infertility Case',
    description: 'A couple with normal tests who cannot conceive: how sperm and oocytes are made, the age effect on eggs, every checkpoint sperm and oocyte must pass, and what IVF can and cannot bypass.',
    objectives: [
      'Explain why normal ovulation and a normal semen analysis do not prove that fertilization can happen',
      'Summarise spermatogenesis and oogenesis with their meiotic arrests and chromosome numbers',
      'Put the fertilization checkpoints in order and say what failure at each would mean',
      'Describe the main steps of IVF and what ICSI bypasses',
    ],
    highYield: [
      'Arriving at the oocyte is “geographical success”; fertilization needs capacitation, recognition, acrosome reaction, zona penetration and membrane fusion.',
      'Spermatogenesis is continuous from puberty; oogenesis is discontinuous, with arrests in prophase I and (until fertilization) metaphase II.',
      'Prolonged arrest of the oocyte raises the risk of nondisjunction, especially after age 35.',
      'The acrosome reaction releases acrosin, hyaluronidase and neuraminidase; the zonal reaction blocks polyspermy.',
    ],
    confusions: [
      { confusion: 'A normal sperm count with good motility means the sperm can fertilize.', clarification: 'A count and motility test measures numbers and movement, not capacitation, recognition, the acrosome reaction or fusion.' },
      { confusion: 'The pronuclei fuse into one nucleus before the first cleavage.', clarification: 'Their envelopes break down and the two sets of chromosomes join on one spindle; no single nucleus forms before the first division.' },
    ],
    recall: ['Walk through the checkpoints between a sperm arriving at the oocyte and a zygote, and say why a normal semen analysis cannot exclude failure at them.', ['Capacitation, passage through the corona and recognition of the zona, the acrosome reaction, passage through the zona, then fusion with the oolemma.', 'After fusion: zonal reaction (block to polyspermy), completion of meiosis II with a second polar body, and the two pronuclei joining their chromosomes at the first division.', 'A semen analysis counts and watches sperm; it does not test any of these functions, so a failure can hide behind normal results.']],
    sections: [
      {
        title: 'The case: arrival is not fertilization',
        kind: 'clinical',
        facts: [
          'A couple in their early 30s, married 3 years, no pregnancy despite normal ovulation and a normal semen analysis (count above 15 million, high motility, no erectile dysfunction) (summary, p. 1).',
          'Arrival of sperm at the oocyte is “geographical success”, not necessarily fertilization success.',
          'Possible failure points: motile sperm that failed capacitation; failed molecular recognition or signalling between sperm and oocyte; failed acrosome reaction or zona penetration; failed sperm–oocyte membrane fusion.',
          'Fertilization is a molecular conversation between two specialised cells, not just a physical collision.',
        ],
        teach: [
          'Infertility is called unexplained when the standard tests are normal: the woman ovulates, the tubes and uterus are in order, and the man’s semen has a good count and good motility. The case in the lecture is exactly this. A couple in their early thirties have tried for three years without a pregnancy, and every test they have been given has come back normal.',
          'The tests are normal because they measure the wrong thing for this problem. A semen analysis counts sperm and watches them swim, so it shows that sperm are present and moving. The lecturer calls this geographical success: the sperm have got to the right place. Whether they can then do their job at the oocyte is a different question, and the standard analysis does not answer it.',
          'Between arrival and a zygote lie a series of molecular checkpoints, each of which can fail even when the sperm and oocyte are healthy and motile: the sperm may not have been capacitated, the two cells may not recognise each other, the acrosome reaction may not happen, the sperm may not get through the zona pellucida, or the membranes may not fuse. The next sections go through the gametes and then each checkpoint in turn.',
        ],
        terms: [
          ['Unexplained infertility', 'Infertility in which ovulation, semen analysis and the usual tests are all normal.'],
          ['Geographical success', 'Sperm arriving near the oocyte, which is not the same as fertilizing it.'],
        ],
        questions: [
          ['A semen analysis shows a normal count and high motility. This shows that', 'The sperm are present and moving, but not that they can fertilize an oocyte', ['The sperm will capacitate normally and fuse with the oolemma', 'The cause of the infertility must lie with the woman', 'The acrosome reaction will take place when the sperm reach the zona'], 'Count and motility do not test fertilizing function.'],
          ['“Geographical success” in the lecture means that the sperm', 'Reach the oocyte without necessarily fertilizing it', ['Reach the ampulla and then fertilize the oocyte', 'Come from men who live in regions with high fertility', 'Travel from the vagina into the uterine cavity but no further'], 'Arrival is not the same as fertilization.'],
          { tf: 'Normal ovulation and a normal semen analysis rule out any problem with fertilization itself.', a: false, e: 'Sperm may be motile yet fail at capacitation, recognition, the acrosome reaction, zona penetration or fusion.' },
        ],
      },
      {
        title: 'Making sperm: the lecture’s details',
        kind: 'pathway',
        facts: [
          'Spermatogenesis occurs in the seminiferous tubules of the testes and is continuous from puberty because stem cells are replaced as they divide.',
          'Spermatocytogenesis: a type A dark spermatogonium divides into one type A dark and one type A pale cell; type A pale cells can undergo up to 9 mitotic cycles before producing type B spermatogonia, which give primary spermatocytes.',
          'Meiosis: primary spermatocyte (4N DNA, 46 chromosomes) → secondary spermatocytes (2N, 23) → spermatids (1N, 23).',
          'Spermiogenesis: a 24-day cytodifferentiation of round spermatids into tadpole-shaped spermatozoa with a flagellum and an acrosome cap.',
          'The blood–testis barrier (Sertoli cell tight junctions) keeps meiotic proteins from triggering immune reactions; newly made sperm are stored in the epididymis and cannot yet fertilize.',
        ],
        teach: [
          'The first division of a type A dark spermatogonium gives one type A dark cell and one type A pale cell. The dark cell stays as the reserve, so the stem-cell pool is never used up, which is why sperm can be made from puberty to old age. The pale cell divides several times (the lecture says up to nine mitotic cycles) and then gives type B spermatogonia, which become primary spermatocytes and enter meiosis.',
          'Meiosis is where the variation described in the overview lesson is made. In the long prophase of the first division, homologous chromosomes pair and exchange segments at points called chiasmata, so each daughter cell is genetically unique. The primary spermatocyte, with 46 chromosomes and 4N of DNA, gives two secondary spermatocytes (23 chromosomes, 2N), and these give four spermatids (23 chromosomes, 1N). Spermiogenesis, which takes about 24 days, then reshapes each round spermatid into a tadpole-shaped sperm with a flagellum and an acrosome cap, without any further division.',
          'Other textbooks write these same stages differently, so do not be thrown if you meet another notation. They use N for the number of chromosome sets and C for the amount of DNA. A primary spermatocyte (2N, 4C): before meiosis the cell duplicates its DNA in S phase, but two joined sister chromatids still count as one chromosome because they share a single centromere, so it has 2N chromosomes (46) carrying 4C of DNA (92 chromatids).',
          'A secondary spermatocyte (N, 2C): meiosis I is a reductional division that separates the homologous pairs, so the chromosome number is cut in half to N (23), but each chromosome is still duplicated and made of two sister chromatids (2C of DNA).',
          'A spermatid (N, 1C): meiosis II is an equational division that pulls the sister chromatids apart. Each separated chromatid now becomes its own chromosome, so the chromosome count stays at N (23) while the DNA falls to 1C (23 chromatids). This is the same story as in the paragraph above, which counts DNA amount (4N, 2N, 1N) instead.',
          'The newly formed sperm are not ready. They are stored in the epididymis, and they cannot fertilize until they have been through capacitation in the female tract. The germ cells at the meiotic and haploid stages are shielded from the immune system by the blood–testis barrier, the tight junctions between Sertoli cells. This is one more reason that a count of sperm in the semen says little about whether those sperm are able to fertilize.',
        ],
        terms: [
          ['Type A dark spermatogonium', 'The reserve stem cell of the spermatogenic lineage.'],
          ['Chiasma', 'A point where homologous chromosomes cross over in prophase I of meiosis.'],
          ['Spermiogenesis', 'The reshaping of a round spermatid into a spermatozoon, without division.'],
        ],
        questions: [
          ['Why can spermatogenesis continue throughout life after puberty?', 'Stem cells are replaced each time they divide, so the pool is not used up', ['Primary spermatocytes stay arrested in prophase and resume one at a time', 'Sertoli cells divide to make new spermatids whenever they are needed', 'Spermatids divide by mitosis many times before they change shape'], 'A type A dark cell gives one dark and one pale cell.'],
          ['A primary spermatocyte has', '46 chromosomes and 4N DNA', ['46 chromosomes and 2N DNA', '23 chromosomes and 2N DNA', '23 chromosomes and 1N DNA'], 'It has replicated its DNA but not yet divided.'],
          ['Newly made sperm are stored in the', 'Epididymis, not yet able to fertilize', ['Seminal vesicle, already able to fertilize an oocyte', 'Rete testis, where they become capacitated', 'Prostate, where they first become motile'], 'They are still immature when they leave the testis.'],
          { ar: ['The blood–testis barrier protects the meiotic and haploid germ cells.', 'Their proteins are new to the immune system and could provoke an immune reaction if they met the blood.', 'explains'], e: 'The tight junctions between Sertoli cells keep these antigens away from the blood.' },
        ],
      },
      {
        title: 'Making eggs: two arrests and the age effect',
        kind: 'pathway',
        facts: [
          'Oogenesis occurs in the ovaries and starts before birth (about 5 months in utero), when oogonia become primary oocytes and enter meiosis.',
          'First arrest: meiosis is suspended in prophase I until puberty; each cycle a few oocytes resume, and the first division is completed just before ovulation, giving a secondary oocyte and a small first polar body.',
          'Second arrest: the secondary oocyte (23 double-structured chromosomes, 2N DNA) is arrested again until fertilization.',
          'The division is asymmetric: the oocyte keeps most of the cytoplasm and the polar bodies are ejected.',
          'Prolonged arrest (the summary says “up to 35 years”) raises the risk of nondisjunction and chromosomal abnormalities after age 35.',
        ],
        teach: [
          'Oogenesis is discontinuous. All the primary oocytes a woman will ever have are made before she is born, and each one starts the first meiotic division and then stops in prophase I, where it waits for years. After puberty, in each cycle a few oocytes resume meiosis, and the one that is ovulated finishes the first division just before ovulation. It gives a large secondary oocyte and a tiny first polar body, which has almost no cytoplasm.',
          'The secondary oocyte starts the second division and is arrested a second time, in metaphase II, and it stays there until a sperm enters. Only then does it finish meiosis II and eject a second polar body. The unequal divisions are what make an egg possible: the cytoplasm, with its stores of nutrients and organelles for the first cleavages, stays in the oocyte, and the polar bodies carry away the extra chromosome sets.',
          'The long wait has a price. The longer a chromosome pair is held together in the arrested oocyte, the greater the chance that it fails to separate when meiosis resumes, so nondisjunction becomes more frequent after the mid-thirties; Down syndrome is the best-known result. The summary says the arrest lasts “up to 35 years”, but the oocytes ovulated latest in life have waited for 40 years or more, so treat 35 as the age at which the risk starts to rise, not the longest wait.',
        ],
        terms: [
          ['Polar body', 'A tiny cell, with almost no cytoplasm, discarded in each division of the oocyte.'],
          ['Nondisjunction', 'Failure of chromosomes to separate in meiosis, giving a gamete with too many or too few.'],
        ],
        questions: [
          ['At which stage is the first meiotic arrest of the primary oocyte?', 'Prophase I', ['Metaphase II', 'Anaphase I', 'Telophase II'], 'It lasts from before birth until puberty and the cycle of ovulation.'],
          ['The secondary oocyte is arrested again until', 'Fertilization', ['Puberty', 'Ovulation', 'Implantation'], 'A sperm triggers completion of meiosis II.'],
          ['Why does the chance of a chromosomally abnormal egg rise after about age 35?', 'The oocyte has been arrested in meiosis for decades, which raises the risk of nondisjunction', ['New oocytes made from oogonia copy their DNA less accurately with age', 'The polar bodies are no longer ejected at the first meiotic division', 'Crossing over stops occurring in the oocytes of older women'], 'No new oocytes are made after birth.'],
          ['The unequal division of the primary oocyte means that', 'Most of the cytoplasm stays in the oocyte and the polar body gets very little', ['Both daughter cells receive equal cytoplasm and both can be fertilized', 'The polar body keeps most of the cytoplasm and becomes the ovum', 'All four products of meiosis remain functional oocytes'], 'The polar bodies are discarded.'],
          { tf: 'Oogenesis, like spermatogenesis, is a continuous process that starts at puberty.', a: false, e: 'Oogenesis starts before birth and has two long arrests.' },
        ],
      },
      {
        title: 'The fertilization checkpoints',
        kind: 'pathway',
        facts: [
          'Transport: millions of sperm are deposited; vaginal acidity, cervical mucus and uterine crypts remove most; only a few hundred typically reach the ampulla.',
          'Capacitation: maturation in the female tract that removes proteins from the acrosome cap so the sperm can respond to molecular cues.',
          'Recognition and penetration: the sperm sends signals to the corona radiata cells, which respond to let it through; the acrosome reaction releases acrosin, hyaluronidase and neuraminidase to get through the zona pellucida.',
          'Fusion: the sperm membrane fuses with the oocyte plasma membrane (oolemma); the zonal (cortical) reaction blocks polyspermy.',
          'Completion: the secondary oocyte finishes meiosis II and ejects a second polar body; the male and female pronuclei restore 46 chromosomes before the first cleavage.',
        ],
        teach: [
          'Think of fertilization as a series of gates that the sperm must pass in order, with each one opening only for a cell that is functionally ready. First comes transport to the ampulla. Then capacitation, in which the female tract removes proteins from the surface of the acrosome cap; without it the sperm cannot respond to the signals from the oocyte, however well it swims. The sperm must then get through the corona radiata, the cells around the oocyte, by sending signals that those cells answer, and bind to the zona pellucida.',
          'Binding to the zona triggers the acrosome reaction, in which the acrosome releases its enzymes: acrosin, hyaluronidase and neuraminidase. They digest a path through the zona. When the sperm reaches the oocyte, its membrane fuses with the oolemma. At once the oocyte releases the contents of its cortical granules, which change the zona so that no further sperm can bind: this zonal reaction is the block to polyspermy. The oocyte then completes meiosis II and discards a second polar body.',
          'Finally the nucleus of the sperm swells into a male pronucleus, and the female pronucleus forms beside it. Each pronucleus copies its DNA separately. The summary says the pronuclei “fuse”, but in fact their envelopes break down and the chromosomes line up together on one spindle, so the first cleavage division begins with a full diploid set of 46 chromosomes in a single cell. Each of these gates can fail even when sperm and oocyte look normal, which is what the case of unexplained infertility shows.',
        ],
        table: {
          columns: ['Checkpoint', 'What happens', 'What a failure would mean'],
          rows: [
            ['Capacitation', 'Proteins are removed from the acrosome cap', 'Motile sperm that cannot respond to the oocyte’s signals'],
            ['Corona radiata passage', 'Sperm signals; corona cells respond', 'Sperm cannot reach the zona'],
            ['Zona recognition', 'Sperm binds to the zona pellucida', 'No binding, no trigger for the acrosome reaction'],
            ['Acrosome reaction', 'Acrosin, hyaluronidase and neuraminidase are released', 'Sperm cannot digest through the zona'],
            ['Membrane fusion', 'Sperm fuses with the oolemma', 'Sperm lie beside the oocyte but never enter it'],
            ['Zonal reaction and completion', 'Block to polyspermy; meiosis II ends; pronuclei form', 'Polyspermy or an abnormal zygote'],
          ],
        },
        terms: [
          ['Capacitation', 'Maturation of sperm in the female tract that prepares them to respond to the oocyte.'],
          ['Acrosome reaction', 'Release of enzymes from the acrosome so the sperm can digest through the zona pellucida.'],
          ['Block to polyspermy', 'The zonal (cortical) reaction that stops a second sperm from entering the oocyte.'],
        ],
        questions: [
          ['Which enzymes released in the acrosome reaction help the sperm through the zona pellucida?', 'Acrosin, hyaluronidase and neuraminidase', ['Pepsin, amylase and lipase from the stomach and pancreas', 'Collagenase, elastase and renin from the connective tissue', 'Ovastacin, ZP2 and ZP3, the oocyte’s own zona proteins'], 'They are released from the acrosome.'],
          ['Capacitation is the step in which', 'Proteins are removed from the acrosome cap so the sperm can respond to molecular cues', ['The acrosome releases its enzymes onto the surface of the zona pellucida', 'The membrane of the sperm fuses with the plasma membrane of the oocyte', 'The oocyte releases its cortical granules to change the zona pellucida'], 'It occurs in the female tract, before the acrosome reaction.'],
          ['Which event prevents a second sperm from entering the oocyte?', 'The zonal (cortical) reaction', ['Capacitation of the second sperm', 'Completion of meiosis II by the oocyte', 'Formation of the male and female pronuclei'], 'Cortical granule contents change the zona.'],
          ['Which cells respond to signals from the sperm so that it can pass towards the zona?', 'Corona radiata cells', ['Sertoli cells of the epididymis', 'Granulosa cells of the corpus luteum', 'Epithelial cells of the endometrium'], 'The corona radiata surrounds the oocyte.'],
          { tf: 'The secondary oocyte completes its second meiotic division before the sperm has touched it.', a: false, e: 'Meiosis II is completed only after a sperm has entered.' },
        ],
      },
      {
        title: 'Assisted reproduction: what IVF can bypass',
        kind: 'clinical',
        facts: [
          'In IVF, oocytes are stimulated to mature with exogenous hormones (for example clomiphene citrate and gonadotropins), harvested and fertilized with sorted sperm in a dish.',
          'The embryo is then put into the woman’s uterus, which has been prepared hormonally.',
          'IVF is increasingly used because reproduction is delayed, for example by professional training in medicine or law.',
          'Related techniques named in the overview lecture: ICSI, cryopreservation of gametes or pre-embryos, ZIFT and GIFT (L1, slide 17).',
        ],
        teach: [
          'In vitro fertilization takes the first steps of reproduction out of the body. Hormones such as clomiphene citrate and gonadotropins make several oocytes mature at once, the oocytes are collected, and they are mixed with prepared sperm in a dish. The embryo that results is placed in the uterus, whose lining has been prepared with hormones so that it is receptive when the embryo is ready to implant, as the lesson on the first two weeks explains.',
          'Which problem IVF solves depends on where the fertilization failed. Putting sperm and oocytes together in a dish does away with the journey through the tract, but the sperm must still capacitate, cross the zona and fuse. When the failure is at the zona or at the acrosome reaction, a single sperm can be injected into the oocyte, a technique called ICSI, intracytoplasmic sperm injection. GIFT places the gametes in the uterine tube so that fertilization happens there, and ZIFT places an already fertilized zygote in the tube.',
          'The summary says the uterus must be prepared for the “early secretory phase”. The aim is synchrony: the endometrium must be in the receptive mid-secretory phase when the embryo, at the blastocyst stage, is ready to attach, so the hormones are timed to the age of the embryo.',
        ],
        terms: [
          ['IVF', 'In vitro fertilization: oocytes and sperm are combined in a dish and the embryo is placed in the uterus.'],
          ['ICSI', 'Intracytoplasmic sperm injection: one sperm is injected into the oocyte.'],
        ],
        questions: [
          ['Which technique injects a single sperm into the oocyte and so bypasses the zona pellucida and the acrosome reaction?', 'ICSI', ['GIFT', 'ZIFT', 'Cryopreservation of the gametes'], 'GIFT and ZIFT use the uterine tube.'],
          ['Clomiphene citrate and gonadotropins are given in IVF in order to', 'Make several oocytes mature at the same time', ['Block the acrosome reaction in the sperm that are collected', 'Thicken the cervical mucus so sperm are held in the vagina', 'Prevent the blastocyst from hatching from the zona'], 'The oocytes are then harvested.'],
          { tf: 'When sperm and oocytes are put together in an IVF dish, capacitation, zona penetration and membrane fusion still have to happen.', a: true, e: 'The dish replaces the journey to the oocyte, not the molecular steps.' },
        ],
      },
    ],
  },

  // ───────────────────────── Lesson 18 ─────────────────────────
  {
    title: 'The First Two Weeks at a Glance: Transport, Hatching and Implantation',
    description: 'A review of weeks 1 and 2 from the lecture summary: zygote to blastocyst, tubal transport and hatching, the receptive endometrium and the three stages of implantation, the three deciduae, the week of twos, and what hCG and superfecundation mean.',
    objectives: [
      'Order the stages of week 1 from zygote to blastocyst and name its two cell populations',
      'Explain how the conceptus travels along the tube and why it must hatch',
      'Name the three stages of implantation and the condition of the endometrium that allows it',
      'Name the three deciduae and the two parts of the chorion, and list the pairs of week 2',
    ],
    highYield: [
      'Cleavage: 2 → 4 → 8 → 16 → 32 cells; compaction at 8 cells; morula at 16; blastocoel by 32; trophoblast (outer) and embryoblast (inner cell mass).',
      'Tubal transport: myosalpinx contractions and the ciliary escalator; the blastocyst must hatch from the zona pellucida before it can attach.',
      'Implantation: apposition → adhesion → invasion, in the mid-secretory endometrium made receptive by progesterone.',
      'Decidua basalis ↔ chorion frondosum (placenta); decidua capsularis ↔ chorion laeve; decidua parietalis is the rest.',
    ],
    confusions: [
      { confusion: 'Transfer of an embryo in IVF is the same as implantation.', clarification: 'Pregnancy begins only after the blastocyst hatches, apposes, adheres and invades a receptive endometrium.' },
      { confusion: 'Superfecundation means two pregnancies several weeks apart.', clarification: 'That is superfetation; superfecundation is the fertilization of two oocytes of one cycle by sperm from separate acts of intercourse.' },
    ],
    recall: ['Describe the journey of the conceptus from the ampulla to a completed implantation.', ['Myosalpinx contractions and the ciliary escalator move it to the uterus; it hatches from the zona pellucida so the trophoblast can touch the endometrium.', 'The endometrium must be in the mid-secretory phase, made receptive by progesterone from the corpus luteum.', 'Apposition, adhesion, then invasion with trophoblast enzymes; the endometrium becomes decidua and hCG from the syncytiotrophoblast signals success.']],
    sections: [
      {
        title: 'Week 1: from zygote to blastocyst',
        kind: 'pathway',
        facts: [
          'Fertilization makes a single cell, the zygote; the male and female pronuclei duplicate their DNA separately before combining on a common mitotic spindle.',
          'Cleavage: rapid mitoses without new protoplasm cut the large cell into smaller cells called blastomeres: 2 → 4 → 8 → 16 → 32 cells.',
          'Compaction at the 8-cell stage increases cell contact and sets up polarity and position, preparing the cells to differentiate; the 16-cell stage is the morula.',
          'By the 32-cell stage fluid absorbed from the uterine tube forms the cavity called the blastocoel; the blastocyst has an outer cell mass (trophoblast) and an inner cell mass (embryoblast).',
        ],
        teach: [
          'The zygote is the largest cell of the whole sequence, and the first job of the embryo is to cut it into many smaller cells without making any new cytoplasm. This is cleavage. Each division is a mitosis, and the daughter cells, the blastomeres, are smaller each time, so the embryo as a whole stays about the size of the zygote: 2 cells, 4, 8, 16, 32. Before the first division, the two pronuclei each copy their DNA, and then their chromosomes share one spindle.',
          'At 8 cells the blastomeres flatten against each other and form tight junctions. This compaction makes the cells depend on their position: cells on the outside are exposed to the surroundings and cells on the inside are not, which prepares them to go different ways. The 16-cell ball is the morula, the Latin word for a mulberry. By about the 32-cell stage fluid has collected inside to make the blastocoel, and the embryo is a blastocyst.',
          'The blastocyst has two populations. The outer cells, the trophoblast, will make the embryo’s part of the placenta and the membranes, and the inner cell mass, the embryoblast, will form the embryo itself. The lecture says the fluid comes from the uterine tube, whereas Langman says it comes from the uterine cavity; both are kept in the topic’s notes, and the textbook wording (uterine fluid) is the one to learn.',
        ],
        table: {
          columns: ['Stage', 'Cells', 'What is new'],
          rows: [
            ['Zygote', '1', 'Pronuclei copy DNA, then share one spindle'],
            ['Cleavage', '2, 4, 8', 'Blastomeres get smaller; compaction at 8 cells'],
            ['Morula', '16', 'A solid ball of cells'],
            ['Blastocyst', '32 and more', 'Blastocoel; trophoblast outside, embryoblast inside'],
          ],
        },
        terms: [
          ['Blastomere', 'One of the cells made by cleavage of the zygote.'],
          ['Compaction', 'The flattening and tight joining of blastomeres at the 8-cell stage.'],
          ['Trophoblast', 'The outer cell mass of the blastocyst, which forms the placenta and membranes.'],
          ['Embryoblast', 'The inner cell mass of the blastocyst, which forms the embryo.'],
        ],
        questions: [
          ['Cleavage divisions produce cells called', 'Blastomeres', ['Spermatogonia', 'Trophoblasts', 'Somites'], 'They get smaller with each division.'],
          ['Which stage is reached when the embryo has about 16 cells?', 'Morula', ['Blastocyst', 'Zygote', 'Bilaminar disc'], 'The blastocyst has a cavity.'],
          ['What happens at the 8-cell stage?', 'Compaction, increasing contact between cells and giving them polarity and position', ['Hatching from the zona pellucida and attachment to the endometrium', 'Formation of the epiblast and hypoblast within the inner cell mass', 'Fusion of the male and female pronuclei into one nucleus'], 'It prepares the cells to differentiate.'],
          ['The outer cell mass of the blastocyst is the', 'Trophoblast', ['Embryoblast', 'Epiblast', 'Hypoblast'], 'The inner cell mass is the embryoblast.'],
        ],
      },
      {
        title: 'Tubal transport and hatching',
        kind: 'mechanism',
        facts: [
          'The conceptus moves from the ampulla of the oviduct to the uterus by two mechanisms: contractions of the smooth muscle in the oviduct wall (myosalpinx) and the ciliary escalator, rhythmic beating of cilia that makes a fluid current.',
          'On reaching the uterine cavity, the blastocyst must hatch out of the zona pellucida so that the trophoblast can contact the endometrium.',
          'Hatching typically occurs between days 6 and 9 after fertilization (summary).',
          'Successful pregnancy needs synchrony between embryo development, tubal transport and endometrial receptivity.',
        ],
        teach: [
          'Fertilization happens in the ampulla, but the embryo must be in the uterus by the time it is a blastocyst, so it has to travel the length of the uterine tube in about three to four days. Two things move it: waves of contraction of the smooth muscle in the wall of the tube, the myosalpinx, and the ciliary escalator, in which the cilia of the lining beat in one direction and create a current of fluid that carries the conceptus towards the uterus.',
          'The zona pellucida has protected the conceptus on the way: it holds the blastomeres together and keeps the early embryo from sticking to the lining of the tube. In the uterus it becomes a barrier, because the trophoblast cannot attach to the endometrium through it. The blastocyst therefore hatches, breaking out of the zona. The summary gives days 6 to 9; textbooks put hatching at about day 5 to 6, just before implantation starts, so remember that hatching must come before attachment.',
          'The whole process depends on timing. If transport is too slow, or the tube is damaged so that the zona does not come off in time, the embryo may attach in the tube instead, which is an ectopic pregnancy. If the embryo arrives when the endometrium is not ready, implantation fails. This is what the summary means by synchrony of embryo development, tubal transport and endometrial receptivity.',
        ],
        terms: [
          ['Myosalpinx', 'The smooth muscle in the wall of the uterine tube.'],
          ['Ciliary escalator', 'The beating of cilia in the tube that makes a current carrying the conceptus to the uterus.'],
          ['Hatching', 'Escape of the blastocyst from the zona pellucida.'],
        ],
        questions: [
          ['The ciliary escalator of the uterine tube', 'Moves the conceptus towards the uterus with a current made by beating cilia', ['Pushes sperm from the uterus towards the ampulla using smooth muscle contractions', 'Carries the oocyte out of the ovary at the moment of ovulation', 'Holds the blastocyst in the ampulla until the endometrium is ready'], 'The myosalpinx’s contractions also help.'],
          ['Why must the blastocyst hatch from the zona pellucida?', 'So that the trophoblast can contact the endometrium', ['So that the male and female pronuclei can come together', 'So that the corona radiata cells can be shed from the oocyte', 'So that fluid can enter the cavity of the morula'], 'The trophoblast cannot attach through the zona.'],
          ['Which tissue of the tube wall makes the contractions that help to move the conceptus?', 'Myosalpinx (smooth muscle)', ['Cilia of the lining epithelium', 'Fimbriae at the end of the tube', 'Zona pellucida around the conceptus'], 'The cilia make a different mechanism, the escalator.'],
          { tf: 'If the conceptus arrives in the uterus before the endometrium is ready, implantation can still succeed because the zona pellucida holds it in place.', a: false, e: 'Synchrony with the endometrium is needed; development that is out of phase causes infertility.' },
        ],
      },
      {
        title: 'A receptive endometrium and the three stages of implantation',
        kind: 'mechanism',
        facts: [
          'The endometrium is receptive only in the mid-secretory phase, a state induced by progesterone from the corpus luteum.',
          'Apposition: the blastocyst approaches and makes first contact with the receptive endometrium.',
          'Adhesion: trophoblast cells attach to the endometrial epithelium.',
          'Invasion: trophoblasts make digestive enzymes to penetrate the basement membrane and maternal tissue.',
          'Implantation is the critical “hinge” between embryo and pregnancy; if the blastocyst arrives out of phase with the endometrium, infertility can result.',
        ],
        teach: [
          'The endometrium does not accept an embryo at every moment. It is receptive only in a short window in the middle of the secretory phase of the cycle, when progesterone from the corpus luteum has prepared it. This window of implantation falls around days 20 to 24 of a 28-day cycle, which agrees with the blastocyst reaching the uterus about six days after fertilization. If the embryo arrives too early or too late, it fails to implant.',
          'Implantation then follows three stages. In apposition the blastocyst, with its embryoblast pole towards the lining, comes close and touches the endometrium. In adhesion the trophoblast cells stick to the endometrial epithelium. In invasion the trophoblast, which becomes the syncytiotrophoblast, makes enzymes that digest the basement membrane and the maternal tissue beneath it, so that the blastocyst sinks into the lining.',
          'The lecture calls implantation the hinge between embryo and pregnancy, because without it there is no pregnancy. This matters in IVF: transferring an embryo into the uterus is not implantation. A pregnancy is established only after the blastocyst has hatched, apposed, adhered and invaded a receptive endometrium.',
        ],
        table: {
          columns: ['Stage', 'What happens'],
          rows: [
            ['Apposition', 'The blastocyst makes its first contact with the receptive endometrium'],
            ['Adhesion', 'Trophoblast cells attach to the endometrial epithelium'],
            ['Invasion', 'Trophoblast enzymes digest the basement membrane and maternal tissue'],
          ],
        },
        terms: [
          ['Implantation', 'The embedding of the blastocyst in the endometrium.'],
          ['Apposition', 'The first contact of the blastocyst with the endometrium.'],
        ],
        questions: [
          ['In which phase of the cycle is the endometrium receptive to implantation?', 'The mid-secretory phase, under the influence of progesterone', ['The early proliferative phase, under oestrogen alone', 'The menstrual phase, when the lining is shed', 'The late secretory phase, once the corpus luteum has regressed'], 'Progesterone comes from the corpus luteum.'],
          ['The correct order of the stages of implantation is', 'Apposition, adhesion, invasion', ['Adhesion, apposition, invasion', 'Invasion, adhesion, apposition', 'Apposition, invasion, adhesion'], 'First touch, then attachment, then penetration.'],
          ['In the invasion stage, the trophoblast', 'Produces enzymes that digest the endometrial basement membrane and maternal tissue', ['Attaches weakly to the epithelium without entering the tissue', 'Forms the amniotic cavity above the epiblast', 'Hatches out of the zona pellucida'], 'The enzymes let the blastocyst sink in.'],
          { ar: ['Transfer of an embryo in IVF does not by itself establish a pregnancy.', 'A pregnancy is established only after the blastocyst has hatched, apposed, adhered and invaded a receptive endometrium.', 'explains'], e: 'Both statements are true, and the reason explains why transfer is not enough.' },
        ],
      },
      {
        title: 'Decidualization, the three deciduae and the mucus plug',
        kind: 'structure',
        facts: [
          'The endometrium becomes the decidua, accumulating fluid and nutrients such as glycogen and lipids to support the embryo.',
          'Decidua basalis: adjacent to the implantation site. Decidua capsularis: covers the conceptus and separates it from the uterine cavity. Decidua parietalis: the remainder of the endometrium.',
          'A thickened cervical mucus plug forms to stop materials entering the uterus after implantation.',
          'Chorion frondosum grows into the decidua basalis and is the fetal contribution to the placenta; chorion laeve (smooth chorion) grows into the decidua capsularis.',
        ],
        teach: [
          'Once the blastocyst has begun to invade, the endometrium around it changes into the decidua. Its stromal cells swell and store fluid, glycogen and lipids, which feed the embryo until the placenta can take over, and the changed tissue also limits how deep the trophoblast can go. The word decidua means that the layer is shed at birth.',
          'The decidua is named by its position in relation to the conceptus. The part beneath the conceptus is the decidua basalis, the part that arches over the conceptus on the uterine-cavity side is the decidua capsularis, and everything else lining the uterus is the decidua parietalis. As the conceptus grows it bulges into the uterine cavity, and the capsularis and parietalis later meet.',
          'The chorion, which is the trophoblast with its lining of extraembryonic mesoderm, takes two forms that follow the deciduae. Where it lies against the basalis its villi grow large and branch: this is the chorion frondosum, the fetal side of the placenta. Where it lies against the capsularis the villi shrink and the surface is smooth: this is the chorion laeve. After implantation a thickened plug of cervical mucus closes the cervical canal, so that material from the vagina does not reach the uterus.',
        ],
        table: {
          columns: ['Decidua', 'Where it lies', 'Chorion that goes with it'],
          rows: [
            ['Basalis', 'Beneath the implantation site', 'Chorion frondosum, which forms the placenta'],
            ['Capsularis', 'Over the conceptus, facing the uterine cavity', 'Chorion laeve (smooth chorion)'],
            ['Parietalis', 'The rest of the lining of the uterus', 'None: no contact with the conceptus at first'],
          ],
        },
        terms: [
          ['Decidua', 'The endometrium of pregnancy, rich in glycogen, lipid and fluid.'],
          ['Chorion frondosum', 'The branching part of the chorion that grows into the decidua basalis.'],
          ['Chorion laeve', 'The smooth part of the chorion that lies against the decidua capsularis.'],
        ],
        questions: [
          ['Which part of the decidua covers the conceptus and separates it from the uterine cavity?', 'Decidua capsularis', ['Decidua basalis', 'Decidua parietalis', 'Chorion laeve'], 'The basalis lies beneath.'],
          ['The chorion frondosum grows into the', 'Decidua basalis', ['Decidua capsularis', 'Decidua parietalis', 'Zona pellucida'], 'It is the fetal contribution to the placenta.'],
          ['The decidua stores', 'Glycogen and lipids', ['Calcium and phosphate', 'Haemoglobin and iron', 'Collagen and elastin only'], 'These support the embryo.'],
          ['The thickened plug that forms after implantation is made of', 'Cervical mucus', ['Fibrin from the decidua basalis', 'Extraembryonic mesoderm', 'Syncytiotrophoblast'], 'It closes the cervical canal against material from the vagina.'],
        ],
      },
      {
        title: 'The week of twos',
        kind: 'overview',
        facts: [
          'The inner cell mass forms a bilaminar embryonic disc: epiblast (superior, columnar) and hypoblast (inferior, cuboidal).',
          'The trophoblast forms cytotrophoblast (inner stem cell layer, divides by mitosis) and syncytiotrophoblast (outer multinucleated layer in contact with maternal tissue; makes hCG).',
          'Two cavities: the amniotic cavity above the epiblast and the exocoelomic cavity (primary yolk sac) below the hypoblast, lined by Heuser’s membrane.',
          'Extraembryonic mesoderm forms between the trophoblast and the embryoblast derivatives and creates the chorionic cavity (extraembryonic coelom); a connecting stalk of it remains and becomes the umbilical cord.',
        ],
        teach: [
          'Week 2 is called the week of twos because almost everything comes in pairs. The embryoblast becomes two layers, the epiblast, a layer of tall columnar cells on the amniotic side, and the hypoblast, a layer of cuboidal cells on the yolk-sac side. The trophoblast also becomes two layers: the cytotrophoblast, an inner layer of dividing stem cells, and the syncytiotrophoblast, an outer layer with many nuclei and no cell boundaries that invades the mother’s tissue and makes hCG.',
          'Two cavities appear. The amniotic cavity opens above the epiblast, and the exocoelomic cavity, the primary yolk sac, lies below the hypoblast, lined by Heuser’s membrane. Then a third layer of cells, the extraembryonic mesoderm, forms between the trophoblast and the two cavities and splits to make the chorionic cavity, also called the extraembryonic coelom.',
          'The chorionic cavity does not surround the embryo completely. A stalk of extraembryonic mesoderm, the connecting stalk, still holds the embryo to the trophoblast, and it will become the umbilical cord. The details of days 8 to 13 are in the Week 2 lesson; this section is the overview that the lecture summary gives.',
        ],
        table: {
          columns: ['Pair', 'Members'],
          rows: [
            ['Layers of the embryonic disc', 'Epiblast (columnar) and hypoblast (cuboidal)'],
            ['Layers of the trophoblast', 'Cytotrophoblast (stem cells) and syncytiotrophoblast (multinucleated, makes hCG)'],
            ['Cavities', 'Amniotic cavity and exocoelomic cavity (primary yolk sac)'],
            ['Parts of the chorion', 'Chorion frondosum and chorion laeve'],
          ],
        },
        terms: [
          ['Epiblast', 'The upper, columnar layer of the bilaminar disc, next to the amniotic cavity.'],
          ['Hypoblast', 'The lower, cuboidal layer of the bilaminar disc, next to the yolk sac.'],
          ['Syncytiotrophoblast', 'The outer multinucleated layer of the trophoblast that invades and makes hCG.'],
          ['Connecting stalk', 'The stalk of extraembryonic mesoderm that becomes the umbilical cord.'],
        ],
        questions: [
          ['Which layer of the trophoblast is multinucleated and in direct contact with maternal tissue?', 'Syncytiotrophoblast', ['Cytotrophoblast', 'Epiblast', 'Hypoblast'], 'It is the outer layer.'],
          ['The epiblast is made of', 'Tall columnar cells on the amniotic side of the disc', ['Cuboidal cells on the yolk-sac side of the disc', 'Flat cells of the extraembryonic mesoderm', 'Multinucleated cells with no cell boundaries'], 'The hypoblast is the cuboidal layer.'],
          ['The exocoelomic cavity, lined by Heuser’s membrane, is the', 'Primary yolk sac', ['Amniotic cavity', 'Chorionic cavity', 'Blastocoel of the morula'], 'It lies below the hypoblast.'],
          ['The connecting stalk will become the', 'Umbilical cord', ['Amniotic membrane', 'Chorion laeve', 'Decidua capsularis'], 'It is a stalk of extraembryonic mesoderm.'],
        ],
      },
      {
        title: 'Clinical notes: hCG, out-of-phase development and superfecundation',
        kind: 'clinical',
        facts: [
          'hCG is made by the syncytiotrophoblast; finding it in urine or blood is the first clinical sign of successful implantation.',
          'Out-of-phase development: infertility can occur if the blastocyst arrives when the endometrium is not in the mid-secretory phase.',
          'IVF: embryo transfer is not implantation.',
          'Superfecundation (summary): two pregnancies in the same uterus separated by several weeks.',
        ],
        teach: [
          'The syncytiotrophoblast makes human chorionic gonadotropin, hCG, which acts like LH and keeps the corpus luteum making progesterone. Because hCG is made only by trophoblast, a positive test in urine or blood is the first clinical sign that implantation has succeeded. Its absence after an apparently good cycle means either that fertilization did not happen or that the embryo did not implant.',
          'The summary also lists two cautions. If the blastocyst arrives out of phase, when the endometrium is not in the mid-secretory phase, it fails to implant and the couple may be infertile even though both gametes are normal. And in IVF, the embryo that is transferred has still to hatch, appose, adhere and invade before anything has been achieved.',
          'The summary describes superfecundation as two pregnancies in the same uterus separated by several weeks. That is the textbook meaning of superfetation. Superfecundation is the fertilization of two oocytes from the same cycle by sperm from separate acts of intercourse, which can give twins with different fathers. Both are kept here, with the textbook definitions to learn: if an exam asks about “two pregnancies weeks apart”, the term is superfetation.',
        ],
        terms: [
          ['hCG', 'Human chorionic gonadotropin, made by the syncytiotrophoblast; the basis of pregnancy tests.'],
          ['Superfecundation', 'Fertilization of two oocytes of one cycle by sperm from separate acts of intercourse.'],
          ['Superfetation', 'A second pregnancy begun while one is already established, weeks apart.'],
        ],
        questions: [
          ['The first clinical sign of successful implantation is', 'hCG detected in urine or blood', ['A rise in LH from the anterior pituitary', 'Appearance of the primitive streak in the embryo', 'Thickening of the cervical mucus plug'], 'The syncytiotrophoblast makes hCG.'],
          ['Which cell layer produces hCG?', 'Syncytiotrophoblast', ['Cytotrophoblast', 'Hypoblast', 'Corpus luteum cells'], 'It is the outer, multinucleated layer.'],
          ['Infertility with normal gametes can result when the blastocyst arrives', 'When the endometrium is not in the mid-secretory phase', ['Before the 8-cell stage of cleavage', 'After the corpus luteum has been stimulated by hCG', 'With a complete zona pellucida on the surface'], 'Embryo and endometrium must be in step.'],
          ['Fertilization of two oocytes of one cycle by sperm from separate acts of intercourse is called', 'Superfecundation', ['Superfetation', 'Polyspermy', 'Parthenogenesis'], 'Superfetation is a second pregnancy weeks apart.'],
        ],
      },
    ],
  },
];

// Each section's own questions come first (the learn-by-answering step uses the first), then the extra practice questions.
const used = new Set<string>();
export const lessons: CLesson[] = baseLessons.map((lesson) => ({
  ...lesson,
  sections: lesson.sections.map((section) => {
    const extra = EXTRA[section.title];
    if (extra) used.add(section.title);
    return extra ? { ...section, questions: [...section.questions, ...extra] } : section;
  }),
}));
const unmatched = Object.keys(EXTRA).filter((title) => !used.has(title));
if (unmatched.length) throw new Error(`questions-intro.ts: no section called ${unmatched.join(', ')}`);
