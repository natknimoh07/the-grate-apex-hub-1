// The easy-reading text of this topic (Settings → Easy reading, data/easy-reading/index.ts): lesson id → section index → paragraphs.
// The notes everyone else reads are in data/teaching/. Line syntax: data/lesson-marks.ts. Written with scripts/reading/apply.mjs.
import type { Teaching } from '@/data/teaching/types';

export const teaching: Teaching = {
  "embryology-8": {
    "0": [
      "==Each testis is packed with coiled **seminiferous** tubules, where sperm are made.==",
      "### 1. What is in and between the tubules\n| Place | Cells | Job |\n| **Wall of the tubule** (stratified epithelium) | **Germ cells** at different stages | They become sperm |\n| **Wall of the tubule** | **Sertoli cells**, tall, from basement membrane to lumen | They support the germ cells |\n| **Interstitial tissue** between the tubules | Blood vessels and **Leydig cells** | Leydig cells make *testosterone* |",
      "### 2. The many jobs of Sertoli cells\n- They surround and **feed** the germ cells. Past the basal layer, germ cells do not touch blood vessels.\n- They **eat** the extra cytoplasm that maturing sperm shed.\n- They make **androgen-binding protein**, which keeps testosterone *high* inside the tubule.\n- They make **inhibin**, which feeds back to the pituitary.\n- In the fetus they make **anti-Müllerian hormone**.",
      "### 3. Which hormone acts on which cell?\n@@ **FSH** | **Sertoli** cells\n@@ **LH** | **Leydig** cells"
    ],
    "1": [
      "==Tight junctions between neighbouring Sertoli cells form the **blood–testis barrier**.== They are also called *occluding* junctions, and lie near the bases of the cells.",
      "### 1. The **barrier** makes two compartments\n| | Basal compartment | Adluminal compartment |\n| **Where** | Below the junctions | Above them |\n| **Cells** | Spermatogonia and early primary spermatocytes | Meiosis and spermiogenesis happen here |\n| **Supply** | Nutrients from interstitial blood vessels | A controlled environment made by Sertoli cells |",
      "### 2. Why the barrier matters\n:: It hides new proteins | Haploid cells appear only after puberty. | The immune system learned its “own” proteins long before. | The tight junctions keep these antigens from the blood.\n:: It keeps a special fluid | The adluminal fluid is rich in androgen-binding protein and testosterone. | The later stages need this.",
      "!! Which structure prevents autoimmune destruction of sperm? The **occluding junction between Sertoli cells**.",
      "### 3. If it is damaged\n>> Injury or infection\n>> Antisperm antibodies\n>> Infertility"
    ],
    "2": [
      "==**Spermatogenesis** starts at puberty and goes on throughout life.==",
      "### 1. The stem cells of the **lineage**\nThey are the **spermatogonia**. They sit on the basement membrane.\n| Cell | What it does |\n| **Type A dark** | It rarely divides. It is the *reserve*. |\n| **Type A pale** | It divides by mitosis. It renews the pool and gives type B. |\n| **Type B** | It is *committed*. It divides once more to give primary spermatocytes. |",
      "### 2. Count the chromosomes\n>> **1 primary spermatocyte** :: 46 chromosomes, 4N DNA. The *largest* cell. DNA is already copied. In the long prophase, homologous chromosomes pair and cross over.\n>> (meiosis I) **2 secondary spermatocytes** :: 23 chromosomes of two chromatids each, 2N DNA. They are short-lived.\n>> (meiosis II, almost at once) **4 spermatids** :: 23 chromosomes, 1N DNA\n!! One primary spermatocyte gives **four** haploid spermatids. Oogenesis gives only *one* ovum.",
      "### 3. Two more facts\n- **Cytoplasmic bridges** join the daughter cells. So a clone develops in step.\n- From spermatogonium to spermatozoon takes about **64 to 74 days**."
    ],
    "3": [
      "==**Spermiogenesis** changes a round spermatid into a spermatozoon, with *no more division*.==",
      "### 1. What changes\n| Part | Change |\n| **Golgi apparatus** | It makes the **acrosome**, a cap of digestive enzymes over the nucleus |\n| **Nucleus** | It condenses |\n| **Centriole** | A **flagellum** grows from it |\n| **Mitochondria** | They gather in the midpiece |\n| **Cytoplasm** | Most is shed as *residual bodies*. Sertoli cells eat them. |\nThe sperm is then released into the lumen. This is **spermiation**. It cannot swim yet.",
      "### 2. Hormone control\n>> Hypothalamus :: **GnRH** in pulses\n>> Pituitary\n>> **LH** || **FSH**\n>> Leydig cells make testosterone :: Needed in the tubule for meiosis and spermiogenesis || Sertoli cells support germ cells :: They make androgen-binding protein and inhibin\n**Testosterone** and **inhibin** feed back *negatively* on the hypothalamus and pituitary.",
      "### 3. Temperature\n**Spermatogenesis** needs **2 to 3 °C below** body temperature. The scrotum provides this."
    ]
  },
  "embryology-9": {
    "0": [
      "==A girl is born with *all* the primary oocytes she will ever have.==",
      "### 1. Where they come from\n>> **Primordial germ cells** arise *outside* the embryo and move to the gonad\n>> **Oogonia** :: They multiply by mitosis in fetal life. About **7 million** at the fifth month.\n>> They stop dividing and enter meiosis I :: Now they are **primary oocytes**\n>> One layer of flat follicular cells surrounds each :: A **primordial follicle**",
      "### 2. The long arrest\nThe **primary oocyte** copies its DNA and pairs its chromosomes. Then it stops in the **diplotene stage of prophase I**. It waits until puberty, and many wait until the 40s.",
      "### 3. The numbers fall\nGerm cells do not divide after birth. The supply shrinks by **atresia**.\n| When | How many |\n| Fifth month of fetal life | About 7 million |\n| Birth | About 1 to 2 million |\n| Puberty | About 400,000 |\n| Ever ovulated | Only about 400 to 500 |\n!! The long arrest is one reason why chromosome errors, such as **trisomy 21**, rise with the mother’s age."
    ],
    "1": [
      "==In each cycle, **FSH** makes a group of primordial follicles grow. Usually only *one* wins.==",
      "### 1. The stages\n>> **Primordial** :: Flat cells\n>> **Primary** :: The oocyte enlarges. Cells become cuboidal **granulosa cells**. The glycoprotein **zona pellucida** appears.\n>> **Secondary** :: Several layers of granulosa cells. Theca interna and externa form. Fluid-filled spaces join to form the **antrum**.\n>> **Graafian** (mature) :: So large that it bulges from the ovary",
      "### 2. Names of the primary **follicle**\n@@ Unilaminar | *One* layer of cuboidal follicular cells\n@@ Multilaminar | *Several* layers of granulosa cells, with a zona pellucida and the theca starting. It becomes a secondary follicle when the antrum appears.",
      "### 3. Two cells make oestradiol\n>> **Theca interna** :: It makes *androgens* under **LH**\n>> **Granulosa cells** :: They turn androgens into **oestradiol** under **FSH**",
      "### 4. Inside the Graafian follicle\n@@ Cumulus oophorus | The mound of granulosa cells under the oocyte\n@@ Corona radiata | The cells that touch the zona pellucida\n@@ How many oocytes? | **One**, not several",
      "### 5. Why only one follicle wins\n>> Oestradiol and inhibin rise\n>> FSH falls below what weaker follicles need\n>> They undergo atresia || One **dominant** follicle is left"
    ],
    "2": [
      "==High oestradiol switches to **positive feedback** and causes a *surge of LH*. This causes **ovulation**.==",
      "### 1. How ovulation happens\n>> Oestradiol rises from the dominant follicle\n>> **LH surge**\n>> (within about **36 hours**) Enzymes and prostaglandins weaken the follicle wall\n>> The oocyte is expelled\nIt happens about **14 days before the next menstruation**. In a 28-day cycle this is about day 14.",
      "### 2. What the oocyte does\n>> **Primary oocyte** completes meiosis I, just before ovulation\n>> **Secondary oocyte** :: It keeps nearly all the cytoplasm || **First polar body** :: Tiny\n>> Meiosis II starts, then stops at **metaphase**\n>> (a sperm enters) Mature ovum || Second polar body\n!! The cell released at ovulation is a **secondary oocyte arrested in metaphase II**. The zona pellucida and corona radiata surround it.",
      "Without fertilization it degenerates in about **24 hours**."
    ],
    "3": [
      "==After ovulation, the empty follicle becomes the **corpus luteum**, which makes *progesterone*.== The granulosa and theca cells enlarge and fill with yellow lipid.",
      "### 1. What the corpus luteum makes\n| Hormone | Effect |\n| **Progesterone** (a lot) and some oestradiol | The endometrium becomes *secretory*, ready for pregnancy |\n| **Inhibin** | It keeps FSH low |\nIt needs **LH** to do this.",
      "### 2. What happens next?\n| No pregnancy | Pregnancy |\n| The **corpus** luteum degenerates after about **14 days** | The syncytiotrophoblast makes **hCG** (human chorionic gonadotropin), which acts like LH |\n| Hormone levels fall | It becomes the *corpus luteum of pregnancy* |\n| The endometrium is shed as **menstruation** | It makes progesterone until the placenta takes over |\n| It leaves a white scar, the **corpus albicans** | |\n!! In early pregnancy it is **hCG**, *not* LH, that maintains the corpus luteum."
    ]
  },
  "embryology-10": {
    "0": [
      "==**Implantation** is when the *blastocyst* embeds in the endometrium.==",
      "### 1. When and what\n- It happens about **6 to 7 days** after fertilization.\n- The embryo is a **blastocyst**, *not* a morula and not at the 64-cell stage.\n- The endometrium is in its **secretory** phase and ready to receive.",
      "### 2. The key step is hatching\n>> The blastocyst **hatches** from the zona pellucida\n>> The **trophoblast** is exposed\n>> It attaches to the epithelium\n>> **Syncytiotrophoblast** :: It invades the endometrium and makes hCG || **Cytotrophoblast**",
      "### 3. The **decidual reaction**\n>> Endometrial stromal cells enlarge and fill with glycogen and lipid\n>> They feed the embryo || They limit how deep it goes\nThe endometrium is now called the **decidua**.\n!! hCG tells the corpus luteum to continue. So the next period does *not* come."
    ],
    "1": [
      "==**hCG** (human chorionic gonadotropin) keeps the corpus luteum alive until the placenta can take over.== It is a glycoprotein from the **syncytiotrophoblast**. It is like LH and acts on the *same receptor*.",
      "### 1. hCG over time\n>> Day **8 to 10** after fertilization :: It can be found in the mother’s blood. This is the basis of *pregnancy tests*.\n>> Day 14 :: The corpus luteum would degenerate. hCG makes it the corpus luteum of pregnancy.\n>> Week **8 to 10** :: Peak\n>> Then it falls",
      "### 2. The luteal–placental shift\nBy the peak, the placenta makes enough **progesterone** and oestrogens. The corpus luteum is no longer needed.",
      "### 3. What placental progesterone does\n- It maintains the decidua.\n- It makes the cervical mucus *thick*.\n- It keeps the myometrium *quiet*, so the uterus stays relaxed.\n- It lowers the mother’s immune response to fetal tissue.\n- It prepares the breasts for lactation."
    ],
    "2": [
      "==The placenta makes large amounts of **oestrogens**, chiefly *oestriol*. But it needs the fetus to help.==",
      "### 1. Oestriol needs the fetus and the placenta\n>> Fetal adrenal gland and liver :: They make the precursors (DHEA sulphate)\n>> Placenta :: It converts them\n>> **Oestriol** :: A sign of the health of *both* fetus and placenta",
      "### 2. What the hormones do\n| Hormone | Effects |\n| **Oestrogens** | Bigger uterus and breasts, breast ducts grow, more uterine blood flow, looser pelvic ligaments |\n| **hCS**, human chorionic somatomammotropin, also called **human placental lactogen (hPL)** | See below |\n| **Relaxin**, from corpus luteum and placenta | It softens the pelvic ligaments and the cervix |\n| **Placental growth hormone** | It replaces the mother’s growth hormone in the *second half* of pregnancy |",
      "### 3. More about hCS\nThe syncytiotrophoblast makes it in proportion to the *size of the placenta*. It acts like prolactin and growth hormone.\n- It is an **insulin antagonist**. The mother resists insulin, so more glucose and free fatty acids reach the fetus.\n- It mobilises the mother’s fat.\n- It promotes fetal growth.\n- It prepares the breasts for lactation. But it is *not* the main starter of breast development."
    ],
    "3": [
      "==The fetus floats in **amniotic** fluid inside the amniotic sac.==",
      "### 1. What the fluid does\n- It protects from blows.\n- It lets the fetus move, so muscles and bones develop normally.\n- It stops the amnion from sticking to the fetus.\n- It helps to keep an even temperature.\n- It allows even (symmetrical) growth.\n- It is a source of fluid.\n- In labour it helps to dilate the cervix.\n!! It is *not* there to prevent dehydration. The fetus is not a body that dries out.",
      "### 2. Where it comes from and goes\n>> At first from the mother’s plasma\n>> Later mostly from **fetal urine**\n>> The fetus swallows about **400 ml a day**\n>> The fetal gut absorbs it",
      "### 3. Too little or too much\n| | Too little: oligohydramnios | Normal at term | Too much: polyhydramnios |\n| **Volume** | Under 400 ml | About 800 to 1,000 ml | Over 2,000 ml |\n| **Points to** | Fetal **kidneys** have failed | | The fetus **cannot swallow**, as in oesophageal atresia |\n| **Result** | The fetus is compressed. Small lungs (pulmonary hypoplasia) and limb defects. | | |"
    ],
    "4": [
      "==Labour has *three* stages.==",
      "### 1. The three stages\n1. The cervix dilates.\n2. **Delivery** of the baby.\n3. Delivery of the placenta and fetal membranes.",
      "### 2. How the placenta comes off\n>> The baby is delivered\n>> The uterus contracts and *shrinks*\n>> The placenta cannot contract. It is sheared off through the spongy layer of the **decidua basalis**.\n>> A retroplacental clot forms\n>> (more contractions, helped by **oxytocin**) The placenta is expelled\n!! The direct cause is the **shrinking of the uterus**, not any action of the baby.",
      "### 3. What stops the bleeding\nThe myometrium contracts round the torn spiral arteries, like *living ligatures*.",
      "### 4. Why the placenta is examined\n>> A piece of placenta or membrane stays inside\n>> The uterus cannot contract fully\n>> Severe **postpartum haemorrhage** || Infection"
    ]
  },
  "embryology-11": {
    "0": [
      "==About **one couple in seven** has difficulty conceiving. The male and the female are about *equally* often the cause.==",
      "### 1. What conception needs\n- A normal sperm and a normal oocyte\n- An open uterine tube\n- The right time\n- An embryo that implants\nA fault at any point causes **infertility**.",
      "### 2. Problems that prevent intercourse or the supply of good gametes\n- Erectile dysfunction\n- Premature ejaculation\n- Vaginismus and painful intercourse\n- Hypospadias, when the urethral opening is away from the tip",
      "### 3. Female causes\n| Where | Examples |\n| **No ovulation** | Polycystic ovary syndrome, premature ovarian failure |\n| **Uterine tubes** blocked or damaged | Often pelvic infection or endometriosis |\n| **Uterus** | Fibroids or septa |\n| **Cervix** | Hostile mucus |",
      "### 4. Male causes\n| Where | Examples |\n| **Before the testis** | Low gonadotropins |\n| **In the testis** | Failed spermatogenesis, undescended testis, varicocele, infection |\n| **After the testis** | Blocked ducts, vasectomy |\n!! The *largest* group of men who need assisted reproduction has no cause that can be found. This is **idiopathic** infertility."
    ],
    "1": [
      "==A semen **analysis** tests whether the man can supply *competent* sperm.==",
      "### 1. What is needed\n- Enough sperm, more than about **15 million per millilitre**\n- Most of them motile\n- A good share with normal shape",
      "### 2. The terms\n| Term | Meaning |\n| **Azoospermia** | *No* sperm in the ejaculate |\n| **Oligozoospermia** | A *low* sperm count |\n| **Asthenozoospermia** | Poor *motility* |\n| **Teratozoospermia** | Many *abnormal forms* |",
      "### 3. Link the man to the term\n| Man | Result | Why |\n| **Bilateral vasectomy** | Azoospermia | The ducts are cut |\n| **Bilateral orchidectomy**, for example for prostate cancer | Azoospermia | There is no testis to make sperm |\n| **Primary ciliary dyskinesia** | Asthenozoospermia | Sperm tails are built like cilia and cannot beat |\n!! An abnormal shape is a *defect*, not a requirement for natural conception. The requirements are adequate numbers, motility and normal shape."
    ],
    "2": [
      "==Contraceptives stop sperm and egg from meeting, *or* stop the embryo from implanting.==",
      "### 1. The methods\n| Method | How it works | Note |\n| **Barrier**, such as the condom | It stops the sperm physically | It also protects against infection |\n| **Combined pill** (oestrogen + progestogen) | Negative feedback lowers FSH and LH. No follicle matures and there is no ovulation. | The progestogen also thickens cervical mucus and thins the endometrium |\n| **Copper intrauterine device (IUD)** | The uterus becomes hostile to sperm, and implantation is prevented | |\n| **Sterilisation** | Vasectomy in the man, tubal ligation in the woman | Meant to be *permanent*. So it is not recommended to a young person. |\n| **Emergency**, “morning-after” pill | A progestogen or an anti-progestogen. It mainly *delays ovulation*. | Taken after unprotected intercourse |\nThe combined pill holds back GnRH from the hypothalamus. So FSH and LH stay low. Follicles do not mature *and* ovulation does not happen.",
      "### 2. How was the older **morning-after pill** thought to work?\nIt was a large dose of oestrogen, taken within **72 hours**. Exams ask this. It depends on the day of the cycle.\n| When it is taken | Effect |\n| **Before ovulation** | It can stop or delay ovulation |\n| **After ovulation** | It can upset the movement of the egg or the lining of the uterus, so a pregnancy does not start |\n| **After implantation** | It does *nothing* |",
      "### 3. **RU486** (mifepristone) is different\nIt blocks the receptors for *progesterone*, the hormone that keeps the endometrium ready. So it *can* end an early pregnancy."
    ],
    "3": [
      "==**IVF** (in vitro fertilization) is the main form of assisted conception.==",
      "### 1. The steps\n>> Gonadotropins make several follicles mature :: Followed by ultrasound and hormone tests\n>> Oocytes are collected through the vagina :: Guided by ultrasound\n>> Mixed with prepared sperm || One sperm is injected into the oocyte :: This is **ICSI**\n>> Embryos grow for **2 to 5 days**\n>> One or two are placed in the uterus through the cervix\n>> Progesterone supports implantation\nThe sperm must still undergo capacitation and the acrosome reaction, and the zona reaction must still follow. Frozen sperm and embryos can be used.",
      "### 2. The risks\n- Multiple pregnancy, if several embryos are transferred\n- Ovarian hyperstimulation syndrome\n- More ectopic pregnancies\n- Cost\n- Ethical questions about spare embryos\n!! The fertility of children born by IVF is *not* a recognised worry.",
      "### 3. **Who can be helped by IVF?**\nAsk what is missing: the egg, the sperm, the passage or the uterus.\n| Problem | Can IVF help? |\n| **Blocked uterine tubes** | Yes, a good candidate. IVF goes round the block. |\n| **Both ovaries removed** | She needs *donor eggs*. She can carry the pregnancy with hormone support. |\n| **Uterus removed** | Her own eggs, but she needs a *surrogate mother* |\n| **After the menopause** | She can carry a pregnancy only if *hormones* are given |\n| **Oligospermia, vasectomy or a blocked urethra** | His own sperm, taken from the epididymis or testis if necessary |\n| **Azoospermia**, with no sperm made at all | *Donor sperm* |",
      "### 4. Cloning by **nuclear transfer**\nThis method made **Dolly the sheep** in 1996.\n>> Remove the nucleus from an egg\n>> Put in the nucleus of an adult somatic cell\n>> Make the egg divide\n>> Transfer the embryo to a surrogate\nVery few succeed. Many clones die or are abnormal.",
      "### 5. **Two ways to clone**\n| | *Embryo splitting* | *Nuclear transfer* |\n| **How** | Separate the cells of a 4-cell embryo. Each can make a whole animal. | See above |\n| **How many clones** | A few. By the 16-cell stage the cells have lost this power. | Many, but each needs one donor egg and one place in a uterus |\n| **Same as the donor?** | | Same nuclear genes. Cytoplasm and mitochondria come from the egg, and each pregnancy has its own uterus. |\n!! **Identical twins** are the most perfect clones.",
      "### 6. Two aims\n@@ **Therapeutic cloning** | The inner cell mass of the cloned blastocyst gives embryonic stem cells for research. It makes *tissue*, such as heart valves. So it raises fewer ethical objections.\n@@ **Reproductive cloning** | It makes a new individual, a *baby*"
    ]
  }
};
