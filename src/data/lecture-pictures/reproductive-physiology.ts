// Reproductive Physiology → the lectures' own pictures, shown in the lessons (owner, 2026-12-07).
// Each is an image embedded in one of the three decks (1 = female reproductive system, 2 = male reproductive
// system, 3 = sexual response), resized (at most 960 px) into
// public/figures/reproductive-physiology/p<deck>-s<slide>-<image>.jpg. Photographs of people, cartoons and
// slides that are only text are left out.
// Merged into SLIDE_PICTURES (data/slide-pictures.ts); see data/lecture-pictures/cardiovascular-physiology.ts.
import type { Illustration } from '@/data/illustrations';

const lesson = (n: number) => `reproductive-physiology-${n}`;
const DECK: Record<number, string> = { 1: 'Female Reproductive System', 2: 'Male Reproductive System', 3: 'Sexual Response' };

const pic = (deck: number, slide: number, image: string, width: number, height: number, caption: string, note: string): Illustration => ({
  src: `/figures/reproductive-physiology/p${deck}-s${slide}-${image}.jpg`,
  width,
  height,
  caption,
  credit: `Lecture slide ${slide}, ${DECK[deck]} (Physiology)`,
  sourceUrl: '',
  note,
  slide,
});

/** lesson id → reading-section title → its pictures. */
export const REPRO_SLIDE_PICTURES: Record<string, Record<string, Illustration[]>> = {
  [lesson(1)]: {
    'Parts of the male system': [
      pic(2, 9, 'image1', 800, 713, 'The male reproductive organs from the front.',
        'Follow the sperm: testis → epididymis → ductus (vas) deferens → ampulla → ejaculatory duct → urethra through the penis. The seminal vesicle, prostate gland and bulbourethral gland add their secretions along the way.'),
      pic(2, 10, 'image2', 800, 555, 'The male reproductive organs in a side (sagittal) view.',
        'Here you can see how the organs sit relative to the bladder and rectum: the seminal vesicle and prostate behind and below the bladder, the urethra running through the penis, and the testis and epididymis hanging in the scrotum.'),
    ],
    'The testis': [
      pic(2, 13, 'image3', 492, 411, 'Inside the testis, with its coverings and the epididymis.',
        'Under the coverings (tunica vaginalis and tunica albuginea) the testis is divided by septa into lobules, each holding coiled seminiferous tubules. These drain into the rete testis, then the vasa efferentia, and then the epididymis (caput, corpus and cauda) and the vas deferens.'),
      pic(2, 17, 'image5', 399, 440, 'A testis cut open, with the epididymis and the start of the vas deferens.',
        'The seminiferous tubules in each lobule join the straight tubules and the rete testis; efferent ductules leave from the head of the epididymis, and the tail of the epididymis continues as the ductus (vas) deferens.'),
    ],
    'Sertoli and Leydig cells': [
      pic(2, 19, 'image6', 591, 440, 'A cross-section of a seminiferous tubule.',
        'The wall is divided by tight junctions between Sertoli cells into a basal (outer) compartment, which holds the spermatogonia, and an adluminal (inner) compartment, which holds spermatocytes, spermatids and spermatozoa. This is the blood–testis barrier.'),
      pic(2, 21, 'image7', 750, 455, 'Seminiferous tubules under the microscope, and the cells inside them.',
        'In the tubules, spermatogonia lie at the edge and the sperm develop towards the lumen, with their tails pointing into it. The Sertoli cell, which supports and nourishes them, stretches from the basement membrane to the lumen. The Leydig cells between the tubules make testosterone (T).'),
    ],
  },
  [lesson(2)]: {
    'Spermatogenesis': [
      pic(2, 26, 'image8', 465, 600, 'Spermatogenesis in the wall of a seminiferous tubule.',
        'Read from the outer wall to the lumen. A spermatogonium divides by mitosis; one daughter cell becomes a primary spermatocyte (46 chromosomes), which divides by meiosis I into two secondary spermatocytes, and these divide by meiosis II into four spermatids (23 chromosomes each). Spermatids become spermatozoa while held by the Sertoli cells.'),
      pic(2, 27, 'image9', 960, 421, 'Spermiogenesis: a round spermatid becomes a spermatozoon.',
        'The acrosome cap forms over the nucleus from the Golgi, the mitochondria gather in the midpiece, the flagellum grows from the other end, and the excess cytoplasm is shed. The result is the sperm with its head, midpiece and tail.'),
    ],
    'The spermatozoon': [
      pic(2, 30, 'image10', 512, 264, 'The parts of a spermatozoon.',
        'The head holds the nucleus and is capped by the acrosome, whose enzymes help the sperm penetrate the egg. The midpiece is packed with mitochondria that supply the energy, and the tail (flagellum) drives the sperm forward.'),
    ],
    'Capacitation': [
      pic(2, 44, 'image15', 850, 328, 'Tracks of sperm swimming: normal and hyperactivated.',
        'Left (A): a sperm with ordinary motility swims in a fairly straight path. Right (B): a hyperactivated sperm beats its tail more strongly and moves in a wide, irregular pattern. Hyperactivation is part of capacitation and helps the sperm push through the egg’s coverings.'),
      pic(2, 45, 'image16', 440, 361, 'Hyperactivated motility and where it helps.',
        'In thin fluid the sperm swims straight (activated). In viscous fluid, in the oviduct and among the cumulus cells around the egg, a hyperactivated tail beat gives it the force it needs to move forward and to push through to the zona pellucida (ZP).'),
      pic(2, 46, 'image17', 700, 414, 'The acrosome reaction in steps.',
        'A: the capacitated sperm binds to the zona pellucida. B: calcium entry triggers the acrosome reaction, in which the outer acrosomal and plasma membranes fuse and the enzymes are released. C: the sperm that has reacted binds the zona a second time, through its inner acrosomal membrane, and moves through.'),
    ],
  },
  [lesson(3)]: {
    'Hormonal control': [
      pic(2, 34, 'image11', 527, 490, 'The hormonal control of spermatogenesis.',
        'The hypothalamus releases GnRH, which makes the anterior pituitary release FSH and LH. LH acts on the Leydig cells to make testosterone; FSH acts on the Sertoli cells, which, together with testosterone, support the developing sperm. Sertoli cells also release inhibin, which, with testosterone, feeds back negatively on the hypothalamus and pituitary.'),
    ],
    'Temperature': [
      pic(2, 36, 'image12', 405, 342, 'A cooling system for the testis: the pampiniform plexus.',
        'The testes sit at about 33 °C, cooler than the body at 39 °C in the picture (37 °C in humans). Warm arterial blood going down to the testis passes close to the cool venous blood coming up, and heat passes from one to the other, so the arterial blood is already cooler when it arrives.'),
      pic(2, 37, 'image13', 670, 736, 'Countercurrent heat exchange in the spermatic cord.',
        'The testicular artery carries blood down at 37 °C; the pampiniform plexus of veins carries blood up, wrapped around the artery. Heat transfers from the artery to the vein, so the blood reaching the testis is cooled to about 35 °C, the temperature the sperm need.'),
    ],
  },
  [lesson(4)]: {
    'Transport and secretion': [
      pic(2, 51, 'image18', 600, 509, 'How the testis makes testosterone from cholesterol.',
        'Cholesterol is converted step by step: pregnenolone → (progesterone or 17α-hydroxypregnenolone) → DHEA or androstenedione → androstenediol or testosterone. Each arrow is a step catalysed by an enzyme named on the picture, such as P450c17 and the 17β-HSD.'),
      pic(2, 54, 'image19', 300, 184, 'Testosterone through the day in young and old men.',
        'Testosterone is highest in the morning and falls through the day, and the whole curve of older men (red) lies below that of younger men (blue).'),
    ],
    'How it acts': [
      pic(2, 58, 'image20', 645, 960, 'Testosterone and its conversion in target cells.',
        'The testis (and a little from the adrenal as DHEA) releases testosterone into the blood. In some target cells it is converted by 5α-reductase into dihydrotestosterone (DHT); both bind the androgen receptor (AR), which then acts on DNA to change cell metabolism, growth and maintenance.'),
      pic(2, 59, 'image21', 948, 960, 'Which tissues depend on testosterone and which on DHT.',
        'In blue are the structures that depend on testosterone, such as the epididymis, vas deferens and seminal vesicle; in red-striped are those that depend on dihydrotestosterone, such as the prostate, the urethra and the external genitalia.'),
    ],
    'Cryptorchidism': [
      pic(2, 66, 'image24', 400, 260, 'The path of the testis and the places where it can stop.',
        'In normal descent the testis passes the internal inguinal ring, the inguinal canal and the external ring to reach the scrotum. A testis that is arrested on the way may lie in the abdomen, in the inguinal canal or just at the scrotum’s entrance (prescrotal): this is cryptorchidism.'),
    ],
  },
  [lesson(5)]: {
    'The female reproductive system': [
      pic(1, 3, 'image1', 960, 960, 'The female internal reproductive organs.',
        'The ovary releases the egg into the Fallopian tube; the tube carries it towards the uterus; the uterus ends below in the cervix, which opens into the vagina. The broad ligament holds the organs in place.'),
      pic(1, 4, 'image2', 450, 324, 'The female external genitalia (vulva).',
        'From the front: mons pubis, clitoris and its prepuce, the labia majora and minora, the external urethral orifice, the vaginal orifice with the Bartholin’s (greater vestibular) glands on each side, and the fourchette below it, before the anus.'),
    ],
    'The ovary': [
      pic(1, 7, 'image3', 679, 440, 'A section through the ovary showing follicles at every stage.',
        'Go round the ovary as a clock of the cycle: primordial and primary follicles, then the secondary follicle, then the large vesicular (Graafian) follicle with its antrum, then the ovulated oocyte, and finally the corpus luteum, which later degenerates into the corpus albicans.'),
    ],
    'Oogenesis': [
      pic(1, 12, 'image4', 538, 440, 'Oogenesis and follicle development together.',
        'Before birth the oogonia divide by mitosis and become primary oocytes, which start meiosis I and stop in prophase. They wait there through childhood. Each month from puberty one follicle matures; meiosis I is completed just before ovulation to give a secondary oocyte (and the first polar body), which stops in metaphase II and finishes meiosis II only if a sperm enters.'),
    ],
    'The follicular phase': [
      pic(1, 18, 'image5', 356, 600, 'The stages of a follicle.',
        'Primordial → primary → secondary → tertiary → Graafian follicle. As it grows, the oocyte is surrounded by the zona pellucida, layers of granulosa cells, and the thecal layers (theca interna and externa); the fluid-filled antrum appears in the tertiary follicle.'),
    ],
    'Ovulation and the luteal phase': [
      pic(1, 21, 'image6', 784, 599, 'The ovarian cycle in one picture.',
        'The follicles grow and one becomes the mature follicle. After ovulation the follicle wall forms the corpus luteum (first haemorrhagic, then mature). If no pregnancy follows it regresses to the corpus albicans. Other follicles degenerate as atretic follicles.'),
    ],
  },
  [lesson(6)]: {
    'The uterine cycle': [
      pic(1, 28, 'image7', 571, 875, 'The layers and blood supply of the endometrium.',
        'The functional zone (the part that is shed in menstruation) is supplied by the spiral arteries, and the basal zone below it, which stays and rebuilds the lining, by the straight (basal) branches. Both arise from the radial branches in the myometrium.'),
      pic(1, 29, 'image8', 504, 295, 'The ovarian and uterine cycles lined up.',
        'The top row shows the ovary through its follicles, ovulation and the corpus luteum, and the bottom row the lining of the uterus at the same time: the menstrual phase (days 1–5), the proliferative phase (6–14), the secretory phase (15–26) and the premenstrual phase (27–28). Ovulation falls on about day 14.'),
    ],
    'Changes in other organs': [
      pic(1, 33, 'image11', 300, 204, 'Fern-like pattern of cervical mucus.',
        'Around ovulation, with the high oestrogen, the mucus dries on a slide in a fern pattern; later, under progesterone, the pattern disappears. This is one sign that doctors and women can use to recognise the fertile time.'),
    ],
    'The hypothalamic–pituitary–ovarian axis': [
      pic(1, 41, 'image12', 300, 495, 'The control loop of the ovary.',
        'The hypothalamus releases GnRH (LHRH) into the pituitary, which releases LH and FSH to the ovaries; the ovaries respond with oestrogen and progesterone, which feed back on the hypothalamus and the pituitary.'),
      pic(1, 42, 'image13', 500, 428, 'The hormones that drive the cycle, step by step.',
        'Numbered steps: the hypothalamus releases GnRH; the anterior pituitary releases FSH and LH and a follicle starts to grow; the follicle makes more oestrogen and the high level feeds back positively to cause the LH and FSH surge; ovulation follows and the follicle becomes the corpus luteum, which makes oestrogen, progesterone and inhibin that feed back negatively.'),
      pic(1, 43, 'image14', 550, 649, 'The whole menstrual cycle at a glance.',
        'Four rows against the day of the cycle: the phase of the ovary, the thickness of the uterine lining, the blood levels of FSH and LH, and of oestrogen and progesterone. Below them, the basal body temperature rises by about 0.5 °C after ovulation, under progesterone.'),
    ],
  },
  [lesson(7)]: {
    'Estrogens': [
      pic(1, 54, 'image15', 638, 359, 'How oestrogen acts on its target cells.',
        'The classic way is slow: oestrogen binds its receptor (ER) inside the cell and the complex works on DNA (direct genomic effects). There are also rapid effects from receptors on the cell membrane, which work through second messengers such as cAMP.'),
    ],
    'Progestins': [
      pic(1, 59, 'image16', 430, 327, 'How progesterone acts.',
        'A: progesterone (P) enters the cell and binds a nuclear receptor (PR-A or PR-B), which switches genes on: this is the slow, genomic route to the biological function. B: progesterone can also bind receptors on the membrane and work fast through second messengers (non-genomic).'),
    ],
  },
  [lesson(8)]: {
    'Puberty': [
      pic(3, 3, 'image1', 650, 431, 'What starts puberty: kisspeptin and GnRH.',
        'Signals such as leptin and the light–dark cycle (photoperiod) act on kisspeptin (KISS1) neurons in the hypothalamus, which drive the GnRH neurons. GnRH makes the pituitary release FSH and LH, which in the gonads stimulate the Sertoli and Leydig cells in the testis and the granulosa and theca cells in the ovary, and the sex steroids (oestradiol, testosterone) feed back.'),
      pic(3, 9, 'image3', 500, 415, 'The changes of puberty in boys and girls.',
        'In boys: the beard grows, the voice breaks, body hair appears and the genitals develop. In girls: the breasts form, the hips broaden and periods start. Both have a growth spurt and pubic hair.'),
    ],
    'The climacteric': [
      pic(3, 15, 'image5', 960, 920, 'Andropause: symptoms and complications.',
        'Falling testosterone in older men is linked with a decline in thinking and mood, thinning hair, loss of muscle mass and strength, more fat, loss of skin elasticity, reduced bone mass (osteoporosis), gynaecomastia and testicular atrophy with reduced desire.'),
      pic(3, 21, 'image7', 720, 960, 'Menopause: symptoms and complications.',
        'The fall in oestrogen is linked with changes in mood, thinning of the hair and skin, loss of firmness of the breast, a higher risk of heart disease, osteoporosis, amenorrhoea and a higher risk of vaginal infections, and urinary incontinence.'),
    ],
    'The sexual response': [
      pic(3, 24, 'image9', 634, 469, 'The sexual response cycle.',
        'Desire, excitement, plateau, orgasm and resolution plotted against time: arousal builds, levels off at the plateau, peaks at orgasm and then falls in resolution.'),
      pic(3, 25, 'image10', 718, 960, 'The response in men and women compared.',
        'Both go through excitement, plateau, orgasm and resolution. In men, orgasm is followed by a refractory period in which another orgasm cannot occur at once; women show several patterns (A, B and C), and some can have repeated orgasms without a refractory period.'),
    ],
    'Penile erection': [
      pic(3, 29, 'image12', 640, 480, 'The nervous control of erection.',
        'Touch receptors in the genitals send signals to the erection reflex centre in the sacral spinal cord, which sends back signals producing erection. The brain can facilitate or inhibit the reflex (conscious control), and the conscious perception of the sexual response also arrives in the brain.'),
      pic(3, 30, 'image13', 781, 718, 'The penis flaccid and erect.',
        'Flaccid (above): the arteries are narrow and the erectile tissue is small. Erect (below): the cavernosal arteries dilate, the corpora cavernosa fill with blood and swell, and this swollen tissue compresses the veins and venules, so the blood stays trapped and the penis stays erect.'),
      pic(3, 31, 'image14', 903, 713, 'The structure of the penis in cross-section.',
        'Two corpora cavernosa lie on top, each wrapped in a strong tunica albuginea, and the corpus spongiosum with the urethra lies below them. The deep dorsal vein, the dorsal arteries and nerve run along the top, and the deep cavernosal arteries run in the middle of each corpus.'),
      pic(3, 39, 'image17', 452, 324, 'Nerves and receptors that cause erection and detumescence.',
        'The nitrergic (nitric-oxide-releasing) nerve causes relaxation of the smooth muscle through NO and cAMP, so the penis fills with blood. The adrenergic nerve releases noradrenaline, which acts on α₁ receptors to make the smooth muscle contract and so ends the erection.'),
    ],
  },
  [lesson(9)]: {
    'Fertilisation': [
      pic(3, 45, 'image18', 720, 540, 'Fertilisation in the oviduct.',
        'The egg, released at ovulation, is surrounded by the zona pellucida and follicle cells. When a sperm enters, the cortical granules in the egg cytoplasm release their contents, and the two nuclei fuse.'),
      pic(3, 46, 'image19', 800, 800, 'The steps of fertilisation.',
        'Five steps round the egg: 1 the sperm binds the zona pellucida, 2 the acrosomal reaction, 3 penetration through the zona pellucida, 4 fusion of the plasma membranes, and 5 the sperm nucleus enters the egg cytoplasm.'),
      pic(3, 47, 'image20', 322, 254, 'What happens inside the egg after the sperm enters.',
        'A wave of calcium is released, which restarts meiosis in the egg (the second polar body, PB2, is shed), releases the cortical granules, and recruits maternal mRNA. The cortical granules change the zona pellucida so that no further sperm can enter: the block to polyspermy.'),
      pic(3, 48, 'image21', 445, 266, 'The egg with sperm and pronuclei.',
        'Sperm pass between the cells of the corona radiata and bind the zona pellucida. After one enters, the male and female pronuclei (each haploid) come together and fuse to give the diploid nucleus of the zygote.'),
    ],
    'Implantation': [
      pic(3, 50, 'image22', 800, 534, 'From ovulation to the blastocyst.',
        'Fertilisation happens in the tube about 12–24 hours after ovulation. The zygote divides (2-cell, 4-cell stage, morula) as it travels towards the uterus, and by day 6–7 the blastocyst is ready to implant in the endometrium.'),
      pic(3, 51, 'image23', 800, 539, 'The blastocyst begins to implant.',
        'The blastocyst has an inner cell mass and an outer layer, the trophoblast. The trophoblast attaches to the uterine wall and invades it, and the inner cell mass will form the embryo.'),
      pic(3, 56, 'image24', 531, 506, 'The stages of implantation.',
        'The blastocyst attaches by its embryonic pole, the trophoblast divides into the cytotrophoblast and the invasive syncytiotrophoblast, and the blastocyst sinks into the endometrium, which closes over it.'),
      pic(3, 57, 'image25', 699, 364, 'Implantation at 7½, 9 and 16 days.',
        'The blastocyst sinks deeper, the chorionic villi develop with spaces (lacunae) filled with maternal blood, and the amniotic cavity, the yolk sac and the three germ layers (ectoderm, mesoderm, endoderm) of the embryo appear.'),
    ],
    'Changes of pregnancy': [
      pic(3, 64, 'image26', 565, 313, 'A full-term pregnancy.',
        'At term the uterus has grown to fill most of the abdomen and displaces the other organs. The fetus lies with its head down against the cervix, with the placenta on the wall of the uterus, and the bladder and rectum are compressed in front of and behind the uterus.'),
    ],
  },
  [lesson(10)]: {
    'Endocrine factors in labour': [
      pic(3, 72, 'image27', 406, 295, 'Hormones around the time of birth.',
        'Days from birth along the bottom. Progesterone falls before labour while oestrogens, fetal cortisol, prostaglandin F2α, relaxin and oxytocin rise towards birth, and prolactin rises sharply afterwards for lactation.'),
    ],
    'Mechanical factors and delivery': [
      pic(3, 76, 'image29', 309, 288, 'The positive-feedback loop of labour.',
        'As the fetus drops lower, it stretches the cervix; stretch makes the posterior pituitary release oxytocin and the uterus contract, and the uterus wall also makes prostaglandins. Both reinforce the contractions, which stretch the cervix still more, so the loop repeats until birth.'),
      pic(3, 79, 'image32', 785, 613, 'Factors that start labour.',
        'Stress on the fetus raises fetal hypothalamic releasing hormone and ACTH, so the fetal adrenal makes cortisol; this lowers progesterone and raises oestrogen and prostaglandin synthesis in the placenta. Uterine stretch stimulates sensory neurons to the maternal hypothalamus and posterior pituitary, which release oxytocin, and the uterine smooth muscle contracts.'),
    ],
    'The milk ejection reflex': [
      pic(3, 85, 'image33', 960, 720, 'The milk ejection reflex.',
        'Sucking at the nipple sends signals through the spinal cord to the hypothalamus, whose paraventricular and supraoptic neurons release oxytocin from the posterior pituitary into the blood. Oxytocin reaches the breast and makes the myoepithelial cells contract, so milk is pushed out of the ducts.'),
    ],
    'Milk and lactational amenorrhoea': [
      pic(3, 91, 'image34', 340, 231, 'Why a nursing mother may not have periods.',
        'Suckling alters the function of the hypothalamus and pituitary, which alters the function of the ovaries, so the periods stop (amenorrhoea). This is the nonfertile state of lactation.'),
    ],
  },
};
