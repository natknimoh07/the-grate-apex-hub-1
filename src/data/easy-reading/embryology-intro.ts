// The easy-reading text of this topic (Settings → Easy reading, data/easy-reading/index.ts): lesson id → section index → paragraphs.
// The notes everyone else reads are in data/teaching/. Line syntax: data/lesson-marks.ts. Written with scripts/reading/apply.mjs.
import type { Teaching } from '@/data/teaching/types';

export const teaching: Teaching = {
  "embryology-16": {
    "0": [
      "==**Embryology** asks how a structure came to be the way it is.== An organ’s shape, place, neighbours, nerves and vessels are not accidents. They are the end of a history. This is why the lecture says there is *no medicine without anatomy*.",
      "### 1. It explains odd facts\n:: Gonadal veins | The left one joins the left renal vein. The right one opens straight into the inferior vena cava. | **Why:** The inferior vena cava is built from several embryonic veins on the *right*. So it lies right of the midline, and the left vein must cross through the left renal vein.\n:: Head and neck muscles | Each keeps the cranial nerve and artery of the **pharyngeal arch** it came from. | This is true however far it travels later.",
      "### 2. It explains what goes wrong\nA **congenital anomaly** is usually a step that did not finish, or went the wrong way.\n| Anomaly | The step |\n| **Imperforate anus** | The anal canal never opened |\n| **Tongue-tie** | A short frenulum holds the tongue down |\n| **Polydactyly** | The limb bud formed extra digits |",
      "### 3. It is used every week\nDoctors who care for pregnancy, newborns and infertility meet these conditions every week. Assisted reproduction makes sense only if you know when fertilization, cleavage and implantation normally happen. Examples are IVF, ICSI, ZIFT, GIFT and freezing of gametes and embryos.",
      "### 4. Learn the words\nMany are Latin and Greek, so spelling and pronunciation matter.\n- Keep a list of new words from every lecture. This is the lecturer’s advice.\n- Look up what they mean when you revise.\n- The key words at the top of each lesson here can start your list."
    ],
    "1": [
      "==The nine months of development have *three* stages.==",
      "### 1. The three stages\n| Stage | When | What happens |\n| **Germinal** (pre-embryonic) | The gametes, fertilization, weeks 1 and 2 | Zygote, morula, blastocyst, then the **bilaminar disc** |\n| **Embryonic** | Weeks **3 to 8** inclusive | **Gastrulation** and **organogenesis**. The fetal membranes also form, to support fast growth. |\n| **Fetal** | Week **9 to birth** at 38 weeks, give or take two | Organs grow, mature and start to work. The fetus gains weight. |",
      "### 2. Weeks 1 and 2\n>> **Week 1** :: Zygote, then morula, then blastocyst\n>> Trophoblast :: Outer layer || Embryoblast :: Inner cluster\n>> **Week 2** :: The embryoblast splits into two layers",
      "### 3. Key words\n@@ **Gastrulation** | The two-layered disc becomes a *three*-layered one\n@@ **Organogenesis** | The organs begin to form\n!! In weeks 3 to 8 every organ system is being laid down. So the embryo is *most easily harmed* by drugs, infections and other teratogens.",
      "### 4. When does it look human?\nHuman features are not obvious until the **fetal stage**. Compare a picture of an embryo at 5 weeks with a fetus at 12 weeks. Nothing new is begun in the fetal stage in the same way."
    ],
    "2": [
      "==Before an embryo exists, *two* bodies prepare their gametes. Then the gametes must meet.==",
      "### 1. **Meiosis** makes every child new\n- Each gamete has **23** chromosomes instead of 46.\n- Each of the 23 pairs sends *one* of its two members, at random.\n>> One person :: 2²³, about **8 million** different gametes\n>> Sperm × oocyte :: 2²³ × 2²³ = 2⁴⁶, about **70 trillion** ways\nThis does not even count *crossing over*, which shuffles genes within chromosomes.\n!! Every child has a genome that never existed before. The only exception is **identical twins**.",
      "### 2. Sperm must travel\nThey are deposited in the vagina. Only a *few hundred* reach the **ampulla** of the uterine tube. The rest are lost to:\n- The acid of the vagina\n- The cervical mucus\n- The immune defences\n- The folds of the uterus and tube\nThe lecture also says that attraction and the pleasure of intercourse are biology’s way to give gametes the chance to meet.",
      "### 3. The meeting\n>> The oocyte waits in the ampulla :: About **24 hours**\n>> Proteins on the two surfaces recognise each other :: Not a collision, but a *molecular agreement*\n>> The membranes fuse\n>> A **zygote** :: One cell with a new genome and the instructions for the whole body\n>> It starts to divide within about a day"
    ],
    "3": [
      "==Every cell of a 16-cell morula has *the same DNA*. **Differentiation** changes which genes are switched on.== The cells look identical. Yet within days one is becoming skin, another a neurone and another a liver cell.",
      "### 1. No genes are lost\nA neurone and a hepatocyte carry the same genes. They make *different proteins*.",
      "### 2. How does a cell know where it is?\n>> A group of cells releases a **morphogen** :: A signalling molecule\n>> It gets weaker with distance\n>> A cell measures the concentration :: It reads it like a *GPS* coordinate\n| Concentration in the lecture’s example | It means |\n| **High** | You are near the head |\n| **Medium** | You are mid-body |\n| **Low** | You are towards the tail |\nReal embryos use several morphogens, each in its own region. The principle is the same.",
      "### 3. Then it chooses a fate\nIt switches on a **gene regulatory network**. **Transcription factors** turn on the genes of one fate. They also feed back on themselves to keep them on.\n| **Transcription factor** | Fate |\n| **SOX2** | Neural |\n| **GATA6** | Endoderm |\n| **TBX6** | Mesoderm, above all the paraxial mesoderm that forms somites |\n!! These circuits strengthen themselves. A committed cell resists change, so differentiation is called *irreversible*. The same logic divides the blastocyst into its inner and outer cell masses."
    ],
    "4": [
      "==Cells do not only follow instructions. They also *give* them. This is **induction**.== An inducing tissue sends a signal. A neighbour that can respond changes its fate.",
      "### 1. Examples of induction\n| Inducing tissue | What it makes happen |\n| **Notochord** | The ectoderm above it becomes the *neural plate* |\n| **Optic vesicle** | The surface ectoderm forms the *lens* |\n| **Apical ectodermal ridge**, at the tip of a limb bud | The limb keeps growing outwards |\nYou will meet the first one in the lessons on the notochord and on neurulation.",
      "### 2. **Morphogenesis**: how tissue gets its shape\n- Some cells **divide** quickly.\n- Some **migrate**, like explorers.\n- Sheets of cells **fold**. Folding head to tail and side to side turns the flat disc into a cylinder with a gut tube inside.\n- Some cells **die** on purpose. This is **apoptosis**.\n!! Apoptosis removes the webbing between fingers. If it fails, the digits stay *fused*.",
      "### 3. Emergence\nThere is no foreman, and no cell sees the whole plan. Each follows local rules and responds to its neighbours. Yet a beating heart, a thinking brain and a working gut appear. Order from local interactions with no central organiser is called **emergence**. The lecturer calls it a masterclass of biological engineering."
    ]
  },
  "embryology-17": {
    "0": [
      "==Infertility is **unexplained** when all the standard tests are *normal*.==",
      "### 1. The case\nA couple in their early thirties have tried for **three years** without a pregnancy. Every test is normal.\n- The woman ovulates.\n- The tubes and uterus are in order.\n- The semen has a good count and good motility.",
      "### 2. Why normal tests can miss the problem\nA semen analysis counts sperm and watches them swim. The lecturer calls this **geographical success**. The sperm got to the right place.\n!! It does *not* show whether they can do their job at the oocyte.",
      "### 3. The checkpoints that can fail\n1. The sperm may not be **capacitated**.\n2. The two cells may not **recognise** each other.\n3. The **acrosome reaction** may not happen.\n4. The sperm may not get through the **zona pellucida**.\n5. The membranes may not **fuse**.\nEach can fail even when sperm and oocyte are healthy and motile. The next sections take the gametes, then each checkpoint in turn."
    ],
    "1": [
      "==The stem cell of sperm, the **type A dark spermatogonium**, divides into one dark cell and one pale cell.== The dark cell stays as the reserve. So the pool is *never used up*, and sperm are made from puberty to old age.",
      "### 1. From stem cell to sperm\n>> **Type A dark**\n>> **Type A pale** :: The lecture says up to *nine* mitotic cycles\n>> **Type B**\n>> **Primary spermatocyte** :: 46 chromosomes, 4N\n>> **2 secondary spermatocytes** :: 23 chromosomes, 2N\n>> **4 spermatids** :: 23 chromosomes, 1N\n>> (**spermiogenesis**, about **24 days**, no more division) Sperm :: Tadpole-shaped, with a flagellum and an acrosome cap\nIn the long prophase of meiosis I, homologous chromosomes swap segments at **chiasmata**. So each daughter cell is genetically unique.",
      "### 2. Another way to write it\nSome textbooks use **N** for the number of chromosome sets and **C** for the amount of DNA. It is the *same story*. The chain above counts only DNA (4N, 2N, 1N).\n| Cell | N and C | Chromosomes | Why |\n| **Primary spermatocyte** | 2N, 4C | 46, made of 92 chromatids | DNA is copied in S phase. Two sister chromatids share one centromere, so they count as *one* chromosome. |\n| **Secondary spermatocyte** | N, 2C | 23, each of two chromatids | Meiosis I is *reductional*. It separates the homologous pairs. |\n| **Spermatid** | N, 1C | 23, made of 23 chromatids | Meiosis II is *equational*. It pulls sister chromatids apart, and each becomes its own chromosome. |",
      "### 3. New sperm are not ready\n- They are stored in the **epididymis**.\n- They cannot fertilize until **capacitation** in the female tract.\n- The **blood–testis barrier** (tight junctions between Sertoli cells) hides the meiotic and haploid cells from the immune system.\n!! So a sperm *count* says little about whether the sperm can *fertilize*."
    ],
    "2": [
      "==Oogenesis *stops and starts*. All the primary oocytes are made before birth, then wait for years in **prophase I**.==",
      "### 1. The two arrests\n>> Before birth :: Meiosis I starts\n>> **First arrest: prophase I** :: Years\n>> (after puberty, a few each cycle) Meiosis I finishes just before ovulation\n>> Secondary oocyte :: Large || First **polar body** :: Almost no cytoplasm\n>> **Second arrest: metaphase II**\n>> (a sperm enters) Meiosis II finishes :: A second polar body is ejected",
      "### 2. Why the divisions are unequal\nThe cytoplasm stays in the oocyte, with nutrients and organelles for the first cleavages. The polar bodies only carry away the extra chromosome sets.",
      "### 3. The price of waiting\n>> Chromosome pairs are held together for a long time\n>> They are more likely to fail to separate :: **Nondisjunction**\n>> It is more frequent after the mid-thirties\n>> **Down syndrome** is the best-known result\n!! The summary says the arrest lasts “up to 35 years”. But the last oocytes have waited **40 years or more**. Treat 35 as the age when the *risk starts to rise*, not the longest wait."
    ],
    "3": [
      "==Fertilization is a *series of gates*. Each opens only for a sperm that is ready.==",
      "### 1. The gates in order\n>> **Transport** to the ampulla\n>> **Capacitation** :: The female tract removes proteins from the surface of the acrosome cap. Without it, the sperm cannot respond to the oocyte, however well it swims.\n>> **Corona radiata** :: The sperm sends signals, and these cells answer\n>> **Zona pellucida** :: The sperm binds\n>> **Acrosome reaction** :: Acrosin, hyaluronidase and neuraminidase digest a path\n>> **Fusion** :: With the oolemma\n>> **Block to polyspermy** || The oocyte completes meiosis II :: A second polar body is discarded",
      "### 2. The zonal reaction\nThe oocyte releases its **cortical granules** at once. They change the zona, so no more sperm can bind.",
      "### 3. The last steps\n>> The sperm nucleus swells :: **Male pronucleus** || **Female pronucleus** forms beside it\n>> Each copies its DNA separately\n>> Their envelopes break down. The chromosomes line up on *one* spindle.\n>> First cleavage :: A full set of **46** chromosomes\n!! The summary says the pronuclei “fuse”. In fact their envelopes *break down* and they share one spindle.",
      "Each gate can fail even when sperm and oocyte look normal. This is what the case of unexplained infertility shows."
    ],
    "4": [
      "==**IVF** takes the first steps of reproduction *out of the body*.==",
      "### 1. The steps\n>> Hormones make several oocytes mature :: Clomiphene citrate and gonadotropins\n>> The oocytes are collected\n>> They are mixed with prepared sperm in a dish\n>> The embryo is placed in the uterus :: Hormones have made the lining ready",
      "### 2. Match the method to the problem\n| Method | What is done | It helps when |\n| **IVF** | Sperm and oocytes meet in a dish | The *journey* through the tract is the problem. Sperm must still capacitate, cross the zona and fuse. |\n| **ICSI**, intracytoplasmic sperm injection | One sperm is injected into the oocyte | The failure is at the *zona* or the *acrosome reaction* |\n| **GIFT** | *Gametes* are placed in the uterine tube | Fertilization happens in the tube |\n| **ZIFT** | A *zygote*, already fertilized, is placed in the tube | |",
      "### 3. Timing\nThe embryo is ready to attach at the **blastocyst** stage. The endometrium must be in the **mid-secretory phase** then. So the hormones are timed to the age of the embryo.\n!! The summary says “early secretory phase”. The aim is **synchrony** with the receptive *mid*-secretory phase."
    ]
  },
  "embryology-18": {
    "0": [
      "==**Cleavage** cuts the large zygote into many smaller cells, *without* new cytoplasm.== The zygote is the largest cell of the whole sequence. So the embryo stays about the same size.",
      "### 1. The stages\n>> **Zygote** :: Two pronuclei copy their DNA, then share one spindle\n>> 2 cells, then 4 :: Each division is a *mitosis*. The cells are called **blastomeres**.\n>> 8 cells :: **Compaction**\n>> 16 cells :: **Morula**, Latin for a mulberry\n>> About 32 cells :: **Blastocyst**. Fluid inside forms the blastocoel.",
      "### 2. Why **compaction** matters\n>> Blastomeres flatten together and form tight junctions\n>> Outside cells are exposed || Inside cells are not\n>> They are ready to go different ways",
      "### 3. The two groups of cells\n@@ **Trophoblast** (outer) | The embryo’s part of the placenta, and the membranes\n@@ **Embryoblast** (inner cell mass) | The embryo itself\n!! Where does the fluid come from? The lecture says the uterine *tube*. Langman says the uterine *cavity*. Both are in the topic’s notes. Learn the textbook wording, **uterine fluid**."
    ],
    "1": [
      "==Fertilization is in the ampulla. The embryo must reach the **uterus** in about three to four days, by the time it is a blastocyst.==",
      "### 1. Two things move it\n@@ **Myosalpinx** | The smooth muscle in the wall of the tube contracts in waves\n@@ **Ciliary escalator** | Cilia of the lining beat in one direction. The current of fluid carries the conceptus.",
      "### 2. The zona pellucida: helper, then barrier\n| In the tube | In the uterus |\n| It holds the blastomeres together | The trophoblast *cannot attach* through it |\n| It keeps the embryo from sticking to the tube | So the blastocyst must **hatch** |\n!! When is **hatching**? The summary says days 6 to 9. Textbooks say about day **5 to 6**, just before implantation. Remember that hatching comes *before* attachment.",
      "### 3. If the timing is wrong\n| Problem | Result |\n| Transport is too slow, or the tube is damaged and the zona does not come off in time | The embryo may attach in the tube. This is an **ectopic pregnancy**. |\n| The endometrium is not ready | Implantation fails |\nThe summary calls this *synchrony* of the embryo’s development, tubal transport and endometrial receptivity."
    ],
    "2": [
      "==The endometrium accepts an embryo only in a *short window* in the middle of the secretory phase.==",
      "### 1. The window of **implantation**\n@@ When | Around days **20 to 24** of a 28-day cycle\n@@ Why | Progesterone from the corpus luteum has prepared the lining\n@@ It fits | The blastocyst reaches the uterus about six days after fertilization\n@@ Too early or too late | It fails to implant",
      "### 2. The three stages\n>> **Apposition** :: The blastocyst touches the lining, with its embryoblast pole towards it\n>> **Adhesion** :: Trophoblast cells stick to the epithelium\n>> **Invasion** :: The trophoblast becomes syncytiotrophoblast. Its enzymes digest the basement membrane and the tissue beneath. The blastocyst sinks in.",
      "!! Implantation is the *hinge* between embryo and pregnancy. In IVF, placing an embryo in the uterus is **not** implantation. Pregnancy starts only after the blastocyst has hatched, apposed, adhered and invaded."
    ],
    "3": [
      "==When the blastocyst invades, the endometrium changes into the **decidua**.== The word means that the layer is *shed at birth*.",
      "### 1. What the decidua does\n- Its cells swell and store fluid, glycogen and lipids. They feed the embryo until the placenta takes over.\n- It limits how deep the trophoblast goes.",
      "### 2. The three parts\n| Part | Where |\n| **Decidua basalis** | *Beneath* the conceptus |\n| **Decidua capsularis** | It *arches over* the conceptus, on the side of the uterine cavity |\n| **Decidua parietalis** | *Everything else* that lines the uterus |\nAs the conceptus grows and bulges, the capsularis and parietalis meet.",
      "### 3. The chorion follows the decidua\nThe chorion is the trophoblast with its lining of extraembryonic mesoderm.\n| | **Chorion frondosum** | **Chorion laeve** |\n| **Lies against** | Decidua basalis | Decidua capsularis |\n| **Villi** | Large and branched | They shrink |\n| **Result** | The *fetal side of the placenta* | A *smooth* surface |",
      "### 4. The cervical plug\nAfter implantation, thick mucus closes the cervical canal. Nothing from the vagina can reach the uterus."
    ],
    "4": [
      "==Week 2 is the **week of twos**, because almost everything comes in *pairs*.==",
      "### 1. The pairs\n| What splits | First | Second |\n| **Embryoblast** | **Epiblast**, tall columnar cells on the amniotic side | **Hypoblast**, cuboidal cells on the yolk-sac side |\n| **Trophoblast** | **Cytotrophoblast**, an inner layer of dividing stem cells | **Syncytiotrophoblast**, an outer layer with many nuclei and no cell borders. It invades, and makes hCG. |\n| **Cavities** | **Amniotic cavity**, above the epiblast | **Exocoelomic cavity**, the primary yolk sac, below the hypoblast. Heuser’s membrane lines it. |",
      "### 2. The chorionic cavity\n>> **Extraembryonic mesoderm** forms between the trophoblast and the two cavities\n>> It splits\n>> The **chorionic cavity** :: Also called the extraembryonic coelom",
      "### 3. The **connecting stalk**\nThe chorionic cavity does not go all the way round. A stalk of extraembryonic mesoderm still holds the embryo to the trophoblast. It becomes the **umbilical cord**.",
      "This is the overview from the lecture summary. The details of days 8 to 13 are in the Week 2 lesson."
    ],
    "5": [
      "==**hCG** (human chorionic gonadotropin) is the *first clinical sign* that implantation has worked.== Only trophoblast makes it. It acts like LH and keeps the corpus luteum making progesterone.",
      "### 1. Reading the test\n| hCG in urine or blood | Meaning |\n| **Present** | Implantation has succeeded |\n| **Absent** after a good cycle | Fertilization did not happen, *or* the embryo did not implant |",
      "### 2. Two warnings in the summary\n- If the blastocyst arrives out of phase, when the endometrium is not mid-secretory, it does not implant. The couple may be infertile though both gametes are normal.\n- In IVF, the transferred embryo must still hatch, appose, adhere and invade.",
      "### 3. Two words that are mixed up\n| Word | Textbook meaning |\n| **Superfecundation** | Two oocytes of the *same cycle* are fertilized by sperm from separate acts of intercourse. The twins can have different fathers. |\n| **Superfetation** | Two pregnancies in the same uterus, *several weeks apart* |\n!! The summary gives the meaning of superfetation to **superfecundation**. Learn the textbook definitions. If an exam says “two pregnancies weeks apart”, the answer is **superfetation**."
    ]
  }
};
