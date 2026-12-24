// Anatomy → Embryology (HB2), lessons 8 onwards: gametogenesis, the placental hormones and birth, assisted
// conception, and the development of the organ systems. Written from the course textbooks (Guyton and Hall
// for the hormones and the gametes; Langman’s Medical Embryology and Moore’s The Developing Human for the
// development of the organs) because the lecture deck stops at week 3 (owner, 2026-12-20: "build them from
// the textbooks in the folder"). Turned into lessons by compact.ts.
import type { CLesson } from '@/data/topics/compact';

const G = 'guyton-hall-14e';

export const lessons: CLesson[] = [
  // ───────────────────────── Lesson 8 ─────────────────────────
  {
    title: 'Spermatogenesis',
    description: 'How the testis makes sperm: the seminiferous tubule and Sertoli cells, the blood–testis barrier, the spermatogenic cell lineage, meiosis, spermiogenesis and the hormones that control it.',
    objectives: [
      'Describe the seminiferous epithelium and the roles of Sertoli and Leydig cells',
      'Explain the blood–testis barrier and why it matters',
      'Name the cells of the spermatogenic lineage in order and give their chromosome numbers',
      'Describe spermiogenesis and the hormonal control of spermatogenesis',
    ],
    highYield: [
      'Dark type A spermatogonia are the reserve stem cells; pale type A renew and type B go on to meiosis.',
      'Primary spermatocyte 46 (4N) → two secondary spermatocytes 23 (2N) → four spermatids 23 (1N).',
      'Tight junctions between Sertoli cells make the blood–testis barrier, protecting haploid cells from autoimmune attack.',
      'FSH acts on Sertoli cells; LH acts on Leydig cells to make testosterone.',
    ],
    confusions: [{ confusion: 'Sperm become motile in the testis.', clarification: 'They leave the seminiferous tubules non-motile and mature in the epididymis; capacitation occurs later in the female tract.' }],
    recall: ['List, in order, the cells of the spermatogenic lineage and say what each divides into.', ['Spermatogonium (stem cell) → primary spermatocyte after mitoses.', 'Primary spermatocyte (meiosis I) → two secondary spermatocytes; each (meiosis II) → two spermatids.', 'Spermatids change shape (spermiogenesis) into spermatozoa; four sperm come from one primary spermatocyte.']],
    sections: [
      {
        title: 'The seminiferous tubule, Sertoli cells and Leydig cells',
        kind: 'structure',
        facts: [
          'Sperm are made in the seminiferous tubules; Leydig cells lie between the tubules.',
          'Sertoli cells support and nourish the developing sperm cells.',
          'Leydig cells make testosterone under the control of LH.',
        ],
        teach: [
          'Each testis is packed with coiled seminiferous tubules, where sperm are made. The wall of a tubule is a stratified seminiferous epithelium with two kinds of cell: the germ cells at different stages of development, and the Sertoli cells, which are tall supporting cells that stretch from the basement membrane to the lumen. Between the tubules lies the interstitial tissue, containing blood vessels and the Leydig cells, which make testosterone.',
          'Sertoli cells do far more than support. They surround and nourish the developing germ cells, because the germ cells are not in direct contact with blood vessels once they have passed beyond the basal layer, and they phagocytose the surplus cytoplasm shed by maturing sperm. They secrete androgen-binding protein, which keeps testosterone high inside the tubule, and inhibin, which feeds back to the pituitary. In the fetus they also secrete anti-Müllerian hormone. They respond to FSH, whereas the Leydig cells respond to LH.',
        ],
        terms: [['Sertoli cell', 'The supporting, nourishing cell of the seminiferous epithelium.'], ['Leydig cell', 'The interstitial cell that makes testosterone under LH.']],
        pages: [[G, [1011, 1012, 1013]]],
        questions: [
          ['The cells that make testosterone in the testis are the', 'Leydig cells', ['Sertoli cells', 'Spermatogonia', 'Myoid cells'], 'They lie between the seminiferous tubules.'],
          ['The cells that nourish the developing sperm cells are the', 'Sertoli cells', ['Leydig cells', 'Spermatids', 'Fibroblasts'], 'Sertoli cells span the seminiferous epithelium.'],
          ['FSH acts in the testis mainly on', 'Sertoli cells', ['Leydig cells', 'Spermatozoa', 'Myoid cells'], 'LH acts on Leydig cells.'],
        ],
      },
      {
        title: 'The blood–testis barrier',
        kind: 'structure',
        facts: [
          'Occluding (tight) junctions between adjacent Sertoli cells form the blood–testis barrier.',
          'It divides the epithelium into a basal and an adluminal compartment.',
          'It protects the haploid, antigenic germ cells from autoimmune destruction.',
        ],
        teach: [
          'Near their bases, neighbouring Sertoli cells are sealed together by occluding (tight) junctions. This seal is the blood–testis barrier, and it divides the seminiferous epithelium into two compartments: a basal compartment below the junctions, holding the spermatogonia and the early primary spermatocytes, which have access to nutrients from the interstitial blood vessels; and an adluminal compartment above them, where meiosis and spermiogenesis take place in a controlled environment made by the Sertoli cells.',
          'The barrier matters for two reasons. First, the haploid cells that appear after meiosis carry proteins that the body’s immune system has never seen, because the immune system learned to tolerate its own proteins long before puberty. The tight junctions keep these antigens away from the blood, so the structure in the testis that prevents autoimmune destruction of sperm is the occluding junction between Sertoli cells. Second, the barrier allows the adluminal fluid to have its own composition, rich in androgen-binding protein and testosterone, which the later stages need. A damaged barrier, as after injury or infection, can lead to antisperm antibodies and infertility.',
        ],
        pages: [[G, [1012, 1013]]],
        questions: [
          ['The structure in the testis that prevents autoimmune destruction of sperm is the', 'Occluding (tight) junctions between Sertoli cells', ['Gap junctions between Leydig cells', 'The tunica albuginea of the testis', 'The basement membrane of the epididymis'], 'This is the blood–testis barrier.'],
          ['The blood–testis barrier divides the seminiferous epithelium into', 'A basal and an adluminal compartment', ['A cortical and a medullary region', 'An arterial and a venous layer', 'A luminal and a stromal zone'], 'Meiosis occurs on the adluminal side.'],
          { tf: 'Spermatogonia lie in the adluminal compartment, beyond the blood–testis barrier.', a: false, e: 'Spermatogonia are in the basal compartment.' },
        ],
      },
      {
        title: 'The spermatogenic lineage and meiosis',
        kind: 'pathway',
        facts: [
          'Type A dark spermatogonia are the reserve stem cells; type A pale cells are the renewing cells; type B cells enter meiosis.',
          'Primary spermatocyte (46, 4N) → secondary spermatocytes (23, 2N) → spermatids (23, 1N).',
          'One primary spermatocyte gives four spermatids; daughter cells stay joined by cytoplasmic bridges.',
        ],
        teach: [
          'Spermatogenesis starts at puberty and continues throughout life. The stem cell of the lineage is the spermatogonium, which sits on the basement membrane. Dark type A spermatogonia rarely divide and are the reserve stem cells; pale type A spermatogonia divide by mitosis to renew the stem-cell pool and to give type B spermatogonia, which are the cells committed to differentiate. Type B spermatogonia divide once more and become primary spermatocytes.',
          'The primary spermatocyte is the largest cell of the lineage, with 46 chromosomes and 4N DNA, having replicated its DNA. It enters the long prophase of the first meiotic division, in which homologous chromosomes pair and cross over, and then divides into two secondary spermatocytes, each haploid (23 chromosomes, each of two chromatids, so 2N DNA). Secondary spermatocytes are short-lived: they complete the second meiotic division almost at once, each giving two spermatids (23 chromosomes, 1N). One primary spermatocyte therefore gives rise to four haploid spermatids, in contrast to oogenesis, where it gives one ovum.',
          'The daughter cells of each division stay connected by cytoplasmic bridges, which keeps the cells of a clone developing in step. The whole process, from spermatogonium to spermatozoon, takes about 64 to 74 days.',
        ],
        table: {
          columns: ['Cell', 'Chromosomes / DNA', 'Division'],
          rows: [
            ['Spermatogonium', '46 (2N)', 'Mitosis'],
            ['Primary spermatocyte', '46 (4N)', 'Meiosis I'],
            ['Secondary spermatocyte', '23 (2N)', 'Meiosis II'],
            ['Spermatid', '23 (1N)', 'None; changes shape'],
          ],
        },
        pages: [[G, [1011, 1012]]],
        questions: [
          ['Which cell is the stem cell of the spermatogenic lineage?', 'Type A spermatogonium', ['Type B spermatogonium', 'Primary spermatocyte', 'Spermatid'], 'Dark type A cells are the reserve stem cells.'],
          ['Which cell is the first to undergo meiosis?', 'Primary spermatocyte', ['Spermatogonium', 'Secondary spermatocyte', 'Spermatid'], 'Primary spermatocytes undergo meiosis I.'],
          ['How many spermatids come from one primary spermatocyte?', 'Four', ['One', 'Two', 'Eight'], 'Two divisions of meiosis.'],
          ['A secondary spermatocyte has', '23 chromosomes, each of two chromatids', ['46 chromosomes, each of two chromatids', '23 chromosomes, each of one chromatid', '46 chromosomes, each of one chromatid'], '2N DNA, haploid chromosome number.'],
        ],
      },
      {
        title: 'Spermiogenesis and the control of spermatogenesis',
        kind: 'regulation',
        facts: [
          'Spermiogenesis turns round spermatids into spermatozoa: acrosome, flagellum, loss of cytoplasm.',
          'GnRH → LH (Leydig cells → testosterone) and FSH (Sertoli cells).',
          'Inhibin from Sertoli cells feeds back on FSH.',
        ],
        teach: [
          'Spermiogenesis is the transformation of a round spermatid into a spermatozoon, with no further division. The Golgi apparatus makes the acrosome, a cap of digestive enzymes over the nucleus; the nucleus condenses; a flagellum grows from a centriole; mitochondria gather in the midpiece; and most of the cytoplasm is shed as residual bodies, which the Sertoli cells engulf. The spermatozoon is then released into the lumen, a process called spermiation. At this stage it is not yet motile.',
          'The hypothalamus releases GnRH in pulses, which drives the pituitary to secrete LH and FSH. LH stimulates the Leydig cells to make testosterone, which is needed inside the tubule for meiosis and spermiogenesis, and FSH acts on the Sertoli cells to support the germ cells and produce androgen-binding protein and inhibin. Testosterone and inhibin feed back negatively on the hypothalamus and pituitary. Spermatogenesis also needs a temperature 2 to 3 °C below the body temperature, which the scrotum provides.',
        ],
        pages: [[G, [1012, 1013, 1019]]],
        questions: [
          ['Which hormone stimulates the Leydig cells to secrete testosterone?', 'Luteinizing hormone (LH)', ['Follicle-stimulating hormone (FSH)', 'Inhibin', 'Prolactin'], 'FSH acts on the Sertoli cells.'],
          ['Sperm leave the seminiferous tubules', 'Immotile', ['Fully motile and capacitated', 'Motile but not capacitated', 'Fully capacitated but immotile'], 'They mature in the epididymis.'],
          ['The change of a round spermatid into a spermatozoon is called', 'Spermiogenesis', ['Spermatocytogenesis', 'Capacitation', 'Meiosis II'], 'There is no division in it.'],
        ],
      },
    ],
  },

  // ───────────────────────── Lesson 9 ─────────────────────────
  {
    title: 'Oogenesis and the Ovarian Cycle',
    description: 'How eggs are made and ovulated: oogonia and primary oocytes before birth, follicle development, the LH surge and ovulation, the corpus luteum, and what is released at ovulation.',
    objectives: [
      'Describe oogenesis before birth and the arrest of the primary oocyte',
      'Name the stages of follicle development',
      'Explain ovulation and what is released',
      'Describe the corpus luteum and its hormones',
    ],
    highYield: [
      'No mitosis of oogonia after birth: all primary oocytes are formed before birth and arrested in prophase of meiosis I.',
      'At ovulation the secondary oocyte is arrested at metaphase of meiosis II; meiosis II finishes only at fertilization.',
      'Usually one dominant follicle ovulates each cycle; the others become atretic.',
      'Corpus luteum: progesterone and oestrogen; lasts about 14 days unless hCG rescues it.',
    ],
    confusions: [{ confusion: 'The egg released at ovulation is a mature ovum.', clarification: 'It is a secondary oocyte, arrested in metaphase of meiosis II, and becomes an ovum only if fertilized.' }],
    recall: ['Describe what happens to the oocyte from fetal life to fertilization.', ['Oogonia multiply by mitosis in the fetal ovary and become primary oocytes arrested in prophase I.', 'At ovulation meiosis I is completed (first polar body) and the secondary oocyte arrests in metaphase II.', 'Meiosis II is completed only if a sperm enters, giving the ovum and the second polar body.']],
    sections: [
      {
        title: 'Oogenesis before birth',
        kind: 'pathway',
        facts: [
          'Primordial germ cells reach the ovary and become oogonia, which divide by mitosis.',
          'Oogonia become primary oocytes, arrested in prophase of meiosis I.',
          'There is no mitotic division after birth.',
        ],
        teach: [
          'Primordial germ cells arise outside the embryo and migrate to the developing gonad. In the female they become oogonia, which multiply by mitosis during fetal life, reaching about 7 million cells at the fifth month. Soon after, they stop dividing: the oogonia enter the first meiotic division and are called primary oocytes. Each is surrounded by a single layer of flat follicular cells, forming a primordial follicle.',
          'The primary oocyte starts meiosis I, replicates its DNA and pairs its chromosomes, but then halts in the diplotene stage of prophase. It stays arrested in this state until puberty, and for many oocytes until the 40s. There is no mitotic division of germ cells after birth, so the supply of primary oocytes is fixed at birth and shrinks by atresia, from about 1 to 2 million at birth to about 400,000 at puberty, of which only about 400 to 500 will ever be ovulated. This long arrest is one reason why the risk of chromosomal errors, such as trisomy 21, rises with maternal age.',
        ],
        terms: [['Primary oocyte', 'The oocyte arrested in prophase of meiosis I from fetal life.'], ['Primordial follicle', 'A primary oocyte with one layer of flat follicular cells.']],
        pages: [[G, [1027, 1028]]],
        questions: [
          ['Primary oocytes are arrested in', 'Prophase of the first meiotic division', ['Metaphase of the second meiotic division', 'Anaphase of mitosis', 'Telophase of meiosis I'], 'They remain so until puberty and ovulation.'],
          ['After birth, oogonia', 'Do not divide by mitosis', ['Continue to divide by mitosis until menopause', 'Complete meiosis I in infancy', 'Become spermatogonia'], 'No oogonia are left to divide.'],
          ['About how many primary oocytes are present at puberty?', 'About 400,000', ['About 7 million', 'About 400', 'About 40 million'], 'Falling by atresia from birth.'],
        ],
      },
      {
        title: 'Follicle development',
        kind: 'pathway',
        facts: [
          'Primordial → primary → secondary (antral) → mature (Graafian) follicle.',
          'The mature follicle has an antrum, cumulus oophorus and corona radiata.',
          'Usually one follicle becomes dominant; the others undergo atresia.',
        ],
        teach: [
          'Each cycle, FSH recruits a group of primordial follicles to grow. In a primary follicle the oocyte enlarges, the follicular cells become cuboidal granulosa cells and the glycoprotein zona pellucida appears around the oocyte. In a secondary follicle the granulosa cells form several layers, the surrounding stroma forms the theca interna (which makes androgens under LH) and theca externa, and fluid-filled spaces appear and join to form the antrum. The granulosa cells convert the androgens into oestradiol under FSH, the two-cell mechanism.',
          'The mature (Graafian) follicle is large enough to bulge from the ovarian surface. Its oocyte sits on a mound of granulosa cells, the cumulus oophorus, and the cells touching the zona pellucida form the corona radiata. Usually only a single follicle becomes dominant in a cycle, while the others undergo atresia; this selection is made by the rising oestradiol and inhibin, which lower FSH below what the weaker follicles need. A Graafian follicle contains a single oocyte, not several.',
          'The follicles are named by what surrounds the oocyte. A primary follicle with a single layer of cuboidal follicular cells is a unilaminar primary follicle; once the granulosa cells have formed several layers, with a zona pellucida and the theca beginning to form, it is a multilaminar primary follicle, which becomes a secondary follicle when the antrum appears.',
        ],
        table: {
          columns: ['Stage', 'Key features'],
          rows: [
            ['Primordial', 'Primary oocyte with a single layer of flat follicular cells'],
            ['Primary', 'Cuboidal granulosa cells, zona pellucida'],
            ['Secondary (antral)', 'Several granulosa layers, theca, an antrum'],
            ['Mature (Graafian)', 'Large antrum, cumulus oophorus, corona radiata'],
          ],
        },
        pages: [[G, [1027, 1028, 1033]]],
        questions: [
          ['The follicle that contains a fluid-filled antrum is the', 'Secondary (antral) follicle', ['Primordial follicle with one layer', 'Primary follicle with a zona pellucida', 'Corpus luteum after ovulation'], 'The antrum appears at this stage.'],
          ['The layer of cells that touches the zona pellucida is the', 'Corona radiata', ['Theca externa', 'Tunica albuginea', 'Cumulus stalk'], 'Cells of the cumulus.'],
          ['Usually, how many follicles complete maturation in each cycle?', 'One', ['All the recruited follicles', 'Four to six', 'Twenty or more'], 'The others become atretic.'],
        ],
      },
      {
        title: 'Ovulation and what is released',
        kind: 'mechanism',
        facts: [
          'A surge of LH triggers ovulation, about 14 days before the next period.',
          'Meiosis I is completed just before ovulation: secondary oocyte plus first polar body.',
          'The secondary oocyte is arrested in metaphase of meiosis II when it is ovulated.',
        ],
        teach: [
          'Rising oestradiol from the dominant follicle switches from suppressing the pituitary to stimulating it (positive feedback), causing a surge of LH. Within about 36 hours the LH surge makes the follicle wall weaken, through enzymes and prostaglandins, and the oocyte is expelled at ovulation. Ovulation happens about 14 days before the next menstruation, so in a 28-day cycle on about day 14.',
          'Under the LH surge the primary oocyte completes meiosis I just before ovulation. The division is unequal: nearly all the cytoplasm stays with the secondary oocyte, and the tiny first polar body is pinched off. The secondary oocyte immediately starts meiosis II but stops at metaphase. So the gamete that is expelled at ovulation is a secondary oocyte, arrested in metaphase II, surrounded by the zona pellucida and corona radiata. Meiosis II is completed only if a spermatozoon penetrates it, which produces the mature ovum and the second polar body. Without fertilization the oocyte degenerates in about 24 hours.',
        ],
        pages: [[G, [1032, 1033]]],
        questions: [
          ['At ovulation, the gamete released is a', 'Secondary oocyte arrested in metaphase of meiosis II', ['Primary oocyte arrested in prophase of meiosis I', 'Mature ovum with the second polar body', 'Oogonium ready for mitosis'], 'The ovum forms only at fertilization.'],
          ['Ovulation is triggered by a surge of', 'LH', ['FSH', 'Progesterone', 'Prolactin'], 'Caused by positive feedback from oestradiol.'],
          ['Meiosis II of the oocyte is completed', 'Only if a sperm penetrates it', ['Before ovulation', 'At the time of the LH surge', 'During the luteal phase whether or not fertilized'], 'Giving the ovum and second polar body.'],
          { tf: 'The first polar body is formed at the end of meiosis I.', a: true, e: 'The unequal division gives a large secondary oocyte and a small polar body.' },
        ],
      },
      {
        title: 'The corpus luteum',
        kind: 'regulation',
        facts: [
          'After ovulation the follicle becomes the corpus luteum, making progesterone and oestradiol.',
          'It lasts about 14 days unless hCG from an implanted embryo rescues it.',
          'It then becomes the scar-like corpus albicans.',
        ],
        teach: [
          'After ovulation the granulosa and theca cells left in the collapsed follicle enlarge and fill with yellow lipid, becoming the corpus luteum. Under the influence of LH it secretes large amounts of progesterone and some oestradiol, which prepare the uterine lining for a possible pregnancy: the endometrium becomes secretory. The corpus luteum also makes inhibin, which keeps FSH low.',
          'If there is no pregnancy, the corpus luteum degenerates after about 14 days, hormone levels fall and the endometrium is shed as menstruation. If the embryo implants, the syncytiotrophoblast makes human chorionic gonadotropin, which has an LH-like action; it, not LH, maintains the corpus luteum of menstruation, which then becomes the corpus luteum of pregnancy and keeps making progesterone until the placenta takes over. A degenerated corpus luteum becomes a white scar, the corpus albicans.',
        ],
        pages: [[G, [1037, 1038, 1050]]],
        questions: [
          ['The hormone made by the implanted embryo that maintains the corpus luteum is', 'hCG', ['LH', 'FSH', 'Oestriol'], 'It acts like LH.'],
          ['The corpus luteum mainly secretes', 'Progesterone', ['FSH', 'Oxytocin', 'hCG'], 'And some oestradiol.'],
          ['The hormone that directly maintains the corpus luteum of the menstrual cycle is', 'LH', ['FSH', 'Prolactin', 'Progesterone'], 'hCG takes over in pregnancy.'],
        ],
      },
    ],
  },

  // ───────────────────────── Lesson 10 ─────────────────────────
  {
    title: 'Implantation, the Placental Hormones and Birth',
    description: 'What decides implantation, the decidual reaction, the hormones made by the placenta (hCG, progesterone, oestrogens, hCS) and how the placenta is delivered at birth.',
    objectives: [
      'Name the stage at which implantation occurs and the event that makes it possible',
      'List the hormones the placenta makes and say which it does not make',
      'State the action of hCG, progesterone, oestrogens and hCS',
      'Describe the third stage of labour and why the placenta is checked',
    ],
    highYield: [
      'Implantation at the blastocyst stage, after hatching from the zona pellucida (days 6–7).',
      'Placenta makes hCG, progesterone, oestrogens (oestriol), hCS (hPL), relaxin; not LH or FSH.',
      'hCG maintains the corpus luteum for the first weeks and is the basis of pregnancy tests.',
      'After delivery, the uterus contracts, the placenta separates and is expelled; it is examined for completeness.',
    ],
    confusions: [{ confusion: 'The placenta makes LH to maintain the corpus luteum.', clarification: 'It makes hCG, which acts on the same receptor; it does not make LH or FSH.' }],
    recall: ['List the hormones made by the placenta and give one action of each.', ['hCG: maintains the corpus luteum; detected in pregnancy tests.', 'Progesterone and oestrogens: maintain the endometrium, relax the myometrium (progesterone), grow uterus and breasts.', 'hCS (placental lactogen): raises maternal glucose and prepares the breasts; relaxin softens the pelvic ligaments.']],
    sections: [
      {
        title: 'Implantation and the decidual reaction',
        kind: 'mechanism',
        facts: [
          'The blastocyst implants about 6–7 days after fertilization, in the secretory-phase endometrium.',
          'Hatching from the zona pellucida is the decisive event.',
          'The decidual reaction changes the stromal cells of the endometrium.',
        ],
        teach: [
          'Implantation is the embedding of the blastocyst in the endometrium. It occurs at the blastocyst stage, not at the morula or 64-cell stage, about 6 to 7 days after fertilization, when the endometrium is in its secretory phase and receptive. The decisive event that makes it possible is the hatching of the blastocyst from the zona pellucida, which exposes the trophoblast, because it is the trophoblast that attaches to the epithelium.',
          'After attachment, the trophoblast differentiates into the syncytiotrophoblast, which invades the endometrium, and the cytotrophoblast. The endometrial stromal cells enlarge and fill with glycogen and lipid, the decidual reaction, which nourishes the embryo and limits the depth of invasion; the endometrium is then called the decidua. The syncytiotrophoblast also starts to produce human chorionic gonadotropin, which tells the corpus luteum to continue, so that the next period does not come.',
        ],
        terms: [['Implantation', 'The embedding of the blastocyst in the endometrium.'], ['Decidual reaction', 'The change of endometrial stromal cells after implantation.']],
        pages: [[G, [1046, 1047]]],
        questions: [
          ['Which event is decisive for the initiation of implantation?', 'Hatching of the blastocyst from the zona pellucida', ['Fusion of the male and female pronuclei', 'Rupture of the ovarian follicle at ovulation', 'Formation of the primitive streak in week 3'], 'It exposes the trophoblast.'],
          ['Implantation occurs at the', 'Blastocyst stage', ['Zygote stage', 'Morula stage', 'Eight-cell stage'], 'About day 6–7.'],
          ['The decidual reaction is a change in the', 'Stromal cells of the endometrium', ['Cells of the trophoblast', 'Cells of the corpus luteum', 'Cells of the zona pellucida'], 'They enlarge and store glycogen and lipid.'],
        ],
      },
      {
        title: 'hCG and progesterone',
        kind: 'regulation',
        facts: [
          'hCG is made by the syncytiotrophoblast and acts like LH.',
          'It rescues the corpus luteum, peaks at 8–10 weeks and is the basis of pregnancy tests.',
          'The placenta takes over progesterone production from about weeks 8–12.',
        ],
        teach: [
          'Human chorionic gonadotropin, hCG, is a glycoprotein hormone made by the syncytiotrophoblast. It resembles LH and acts on the same receptor, so it maintains the corpus luteum of menstruation, which would otherwise degenerate at day 14, and makes it the corpus luteum of pregnancy. hCG can be detected in maternal blood about 8 to 10 days after fertilization, which is why it is the basis of pregnancy tests. Its level rises to a peak at about 8 to 10 weeks and falls afterwards.',
          'By then the placenta itself produces enough progesterone and oestrogens, so the corpus luteum is no longer needed (the luteal–placental shift). Progesterone from the placenta maintains the decidua, makes the cervical mucus thick, quietens the myometrium so the uterus stays relaxed and suppresses the maternal immune response to the fetal tissue. It also prepares the breasts for lactation.',
        ],
        pages: [[G, [1050, 1051]]],
        questions: [
          ['Which hormone is only normally produced in the body when a woman is pregnant?', 'Human chorionic gonadotropin', ['Luteinizing hormone from pituitary', 'Progesterone from the corpus luteum', 'Prolactin from the pituitary'], 'Made by the syncytiotrophoblast.'],
          ['Which of the following is NOT produced by the placenta?', 'Luteinizing hormone', ['Human chorionic gonadotropin', 'Progesterone', 'Human placental lactogen'], 'hCG acts like LH, but LH is a pituitary hormone.'],
          ['The placenta produces enough progesterone to replace the corpus luteum from about', 'Weeks 8 to 12', ['Week 2 of pregnancy', 'Week 20 of pregnancy', 'Week 36 of pregnancy'], 'The luteal–placental shift.'],
          ['The hormone mainly responsible for keeping the uterus relaxed during pregnancy is', 'Progesterone', ['Oxytocin from the posterior pituitary', 'hCG from the syncytiotrophoblast', 'Oestriol from the fetoplacental unit'], 'It quietens the myometrium.'],
        ],
      },
      {
        title: 'Oestrogens, hCS and relaxin',
        kind: 'regulation',
        facts: [
          'Placental oestrogens (mostly oestriol) need fetal adrenal precursors: the fetoplacental unit.',
          'Oestrogens enlarge the uterus and breasts and increase uterine blood flow.',
          'hCS (human placental lactogen) acts like prolactin and growth hormone and spares maternal glucose.',
        ],
        teach: [
          'The placenta makes large amounts of oestrogens, chiefly oestriol. It cannot make them alone: the fetal adrenal gland and liver make the precursors (DHEA sulphate) and the placenta converts them, so oestriol is a sign of fetal as well as placental health. Oestrogens enlarge the uterus and breasts, grow the duct system of the breasts, increase uterine blood flow and loosen the pelvic ligaments.',
          'Human chorionic somatomammotropin, hCS (also called human placental lactogen), is made by the syncytiotrophoblast in amounts proportional to placental size. It has actions like prolactin and growth hormone: it prepares the breasts for lactation but is not the main initiator of breast development, and it is an insulin antagonist, making the mother more resistant to insulin so that more glucose and free fatty acids reach the fetus; it also mobilises maternal fat and promotes fetal growth, and is also known as human placental lactogen (hPL). Relaxin from the corpus luteum and placenta softens the pelvic ligaments and the cervix. Placental growth hormone replaces maternal growth hormone in the second half of pregnancy.',
        ],
        pages: [[G, [1051, 1052]]],
        questions: [
          ['Placental oestrogens are mostly', 'Oestriol', ['Oestradiol', 'Testosterone', 'Oestrone only'], 'Made from fetal adrenal precursors.'],
          ['Human chorionic somatomammotropin (hCS)', 'Is an insulin antagonist that increases the glucose available to the fetus', ['Is the main hormone that maintains the corpus luteum', 'Triggers the onset of labour', 'Is a pituitary hormone released by suckling'], 'A growth-hormone-like, prolactin-like hormone.'],
          ['Which structure makes the precursors that the placenta converts to oestriol?', 'The fetal adrenal gland', ['The maternal ovary', 'The maternal thyroid', 'The corpus luteum'], 'The fetoplacental unit.'],
        ],
      },
      {
        title: 'Amniotic fluid',
        kind: 'overview',
        facts: [
          'Amniotic fluid cushions the fetus, lets it move, prevents adhesions and keeps the temperature even.',
          'It is swallowed and passed back as urine; the swallowing and breathing movements help lung and gut development.',
          'Too little (oligohydramnios) is linked to lung hypoplasia and limb deformities; too much (polyhydramnios) to swallowing defects.',
        ],
        teach: [
          'The fetus floats in the amniotic fluid inside the amniotic sac. The fluid protects it from blows, allows free movement so that the muscles and bones develop normally, stops the amnion from sticking to the fetus, helps to keep an even temperature and allows symmetrical growth of the fetus; it also gives a source of fluid and, in labour, helps to dilate the cervix. It does not exist to prevent dehydration of the fetus, as the fetus is not a body that dries out.',
          'The fluid is made at first from the maternal plasma, and later mostly from the fetal urine; it is removed by swallowing, about 400 ml a day, and then absorbed in the fetal gut. A normal volume at term is about 800 to 1,000 ml. Too little fluid (oligohydramnios, under 400 ml) points to a failure of the fetal kidneys and produces pulmonary hypoplasia and limb defects, because the fetus is compressed; too much fluid (polyhydramnios, over 2,000 ml) suggests that the fetus cannot swallow, as in oesophageal atresia.',
        ],
        questions: [
          ['The functions of amniotic fluid include all of these EXCEPT', 'Prevention of fetal dehydration', ['Cushioning the fetus against blows and pressure', 'Allowing free movement of the fetus in the sac', 'Preventing adhesion of the amnion to the fetal skin'], 'The fetus is not at risk of drying out.'],
          ['Oligohydramnios is associated with', 'Pulmonary hypoplasia and limb defects', ['Oesophageal atresia of the fetus', 'Larger than normal lungs for dates', 'Spina bifida of the lumbar spine'], 'The fetus is compressed.'],
          ['After the early weeks, amniotic fluid is made mostly from', 'Fetal urine', ['Maternal plasma', 'Fetal bile', 'Fetal sweat'], 'And is removed by swallowing.'],
        ],
      },
      {
        title: 'Birth and the delivery of the placenta',
        kind: 'clinical',
        facts: [
          'The third stage of labour is the delivery of the placenta and membranes.',
          'The uterus contracts and retracts, the placenta separates, and it is expelled.',
          'The placenta is checked for missing tissue because retained tissue causes haemorrhage.',
        ],
        teach: [
          'Labour is divided into three stages: dilatation of the cervix, delivery of the baby and, in the third stage, delivery of the placenta and fetal membranes. After the baby is delivered, the uterus contracts and retracts strongly. As it shrinks, the placenta, which cannot contract, is sheared off from the uterine wall through the spongy layer of the decidua basalis, and a retroplacental clot forms. The placenta is then expelled by further contractions, helped by oxytocin.',
          'The contraction of the myometrium around the torn spiral arteries is also what stops the bleeding, like living ligatures. The obstetrician therefore examines the delivered placenta and membranes for missing tissue. If a piece of placenta or membrane is retained in the uterus, the uterus cannot contract fully and there is a risk of severe postpartum haemorrhage and infection. The event that directly causes the placenta to detach is the shrinking of the uterus, not any action of the baby.',
        ],
        pages: [[G, [1055, 1056, 1057]]],
        questions: [
          ['An obstetrician examines a delivered placenta for missing tissue because', 'Retained tissue can cause haemorrhage and infection', ['The placenta is needed for the baby’s first feed', 'Missing tissue means the baby has a heart defect', 'It shows the sex of the baby'], 'The uterus cannot contract fully.'],
          ['The event that directly causes the placenta to detach after birth is', 'Contraction and retraction of the uterus', ['A fall in fetal blood pressure at birth', 'Absorption of the amniotic fluid after birth', 'Rupture of the umbilical vein by traction'], 'The placenta cannot shrink with it.'],
          ['The third stage of labour is the', 'Delivery of the placenta and membranes', ['Dilatation of the cervix', 'Delivery of the baby', 'Rupture of the fetal membranes'], 'After the baby is born.'],
        ],
      },
    ],
  },

  // ───────────────────────── Lesson 11 ─────────────────────────
  {
    title: 'Infertility, Contraception, IVF and Cloning',
    description: 'The causes of infertility in men and women, how the main methods of contraception work, what assisted conception and in vitro fertilization involve, and cloning in mammals.',
    objectives: [
      'List the male and female causes of infertility and the terms for abnormal semen',
      'Explain how the main contraceptives work',
      'Describe the steps and risks of IVF',
      'Describe how mammals are cloned',
    ],
    highYield: [
      'Azoospermia: no sperm; oligozoospermia: few; asthenozoospermia: poor motility; teratozoospermia: abnormal forms.',
      'The combined pill suppresses ovulation; emergency contraception mainly delays ovulation; an IUD stops implantation and sperm function.',
      'IVF: stimulation, egg retrieval, fertilization in the laboratory, embryo transfer.',
      'Cloning by somatic cell nuclear transfer: the nucleus of an adult cell is put into an enucleated egg.',
    ],
    confusions: [{ confusion: 'Emergency contraception ends an established pregnancy.', clarification: 'It mainly delays ovulation (and, with a copper device, prevents implantation); it does not work after implantation.' }],
    recall: ['Outline the steps of in vitro fertilization.', ['Ovarian stimulation with gonadotropins and monitoring.', 'Retrieval of oocytes, fertilization with sperm (or ICSI) in the laboratory and culture of the embryos.', 'Transfer of one or two embryos to the uterus, with progesterone support; risks include multiple pregnancy and ovarian hyperstimulation.']],
    sections: [
      {
        title: 'Causes of infertility',
        kind: 'clinical',
        facts: [
          'Infertility is the failure to conceive after a year of regular unprotected intercourse.',
          'Female: anovulation, blocked tubes, uterine and cervical factors.',
          'Male: low or abnormal sperm, blocked ducts, problems with intercourse.',
        ],
        teach: [
          'About one couple in seven has difficulty conceiving, and the male and the female are about equally often responsible. For conception to occur, a normal sperm and a normal oocyte must meet in a patent uterine tube at the right time, and the embryo must implant. A fault at any of those points causes infertility, and the abnormal phenomena that can prevent successful intercourse, or the availability of competent gametes, include erectile dysfunction, premature ejaculation, vaginismus and painful intercourse, and a hypospadias that places the urethral opening away from the tip.',
          'Female causes include failure to ovulate (as in polycystic ovary syndrome or premature ovarian failure), blocked or damaged uterine tubes (often from pelvic infection or endometriosis), abnormalities of the uterus such as fibroids or septa, and hostile cervical mucus. Male causes can be before the testis (low gonadotropins), in the testis (failed spermatogenesis, undescended testis, varicocele, infection) or after it (blocked ducts, vasectomy). The largest single group of men needing assisted reproduction has no identifiable cause, called idiopathic infertility.',
        ],
        terms: [['Infertility', 'Failure to conceive after a year of regular unprotected intercourse.'], ['Idiopathic', 'Of no known cause.']],
        pages: [[G, [1043, 1044]]],
        questions: [
          ['Which is the greatest cause of male infertility that needs recourse to assisted reproduction?', 'Idiopathic (unexplained)', ['Obstruction of the vas deferens', 'Chromosomal disorders', 'Infection of the testis'], 'Most have no known cause.'],
          ['Which of these is a female cause of infertility?', 'Blocked uterine tubes', ['Azoospermia', 'Asthenozoospermia', 'Hypospadias'], 'The tube is where sperm and egg meet.'],
          { tf: 'Anovulation is a male cause of infertility.', a: false, e: 'Failure to ovulate is a female factor.' },
        ],
      },
      {
        title: 'Semen analysis: the terms',
        kind: 'definitions',
        facts: [
          'Azoospermia: no sperm in the ejaculate; oligozoospermia: low number.',
          'Asthenozoospermia: poor motility; teratozoospermia: abnormal shape.',
          'Normal semen has adequate number, motility and normal morphology.',
        ],
        teach: [
          'A semen analysis tests whether the man can supply competent sperm. A normal specimen contains adequate numbers of sperm (more than about 15 million per millilitre), most of them motile and a good proportion of normal shape. The terms for what can be found are worth knowing: azoospermia is no sperm in the ejaculate, oligozoospermia is a low sperm count, asthenozoospermia is poor motility and teratozoospermia is a high proportion of abnormal forms.',
          'Each term points to a cause. A man who has had a bilateral vasectomy, or whose testes have been removed (bilateral orchidectomy, for instance as part of treatment for prostate cancer), will have azoospermia, because either the ducts are cut or there is no testis to make sperm. A man with primary ciliary dyskinesia has sperm whose tails, which are built like cilia, cannot beat, and so shows asthenozoospermia. In natural conception a morphological abnormality is a defect and not a requirement; the requirements are adequate numbers, motility and normal shape.',
        ],
        pages: [[G, [1013]]],
        questions: [
          ['A man has had a bilateral vasectomy. His semen analysis will show', 'Azoospermia', ['Asthenozoospermia', 'Teratozoospermia', 'Oligozoospermia'], 'No sperm in the ejaculate.'],
          ['A man with primary ciliary dyskinesia will best be diagnosed with', 'Asthenozoospermia', ['Azoospermia', 'Teratozoospermia', 'Normozoospermia'], 'The flagellum is a modified cilium.'],
          ['Two years after bilateral orchidectomy, a man’s semen shows', 'Azoospermia', ['Oligozoospermia', 'Asthenozoospermia', 'Normal sperm counts'], 'There is no testis to make sperm.'],
        ],
      },
      {
        title: 'Contraception',
        kind: 'comparison',
        facts: [
          'Barrier methods (condom) stop sperm meeting the egg.',
          'Hormonal methods (the combined pill) suppress ovulation by negative feedback on FSH and LH.',
          'The IUD interferes with sperm and implantation; sterilisation is permanent.',
        ],
        teach: [
          'Contraceptives work by preventing the meeting of sperm and egg or the implantation of the embryo. Barrier methods such as the condom stop the sperm physically and also protect against infection. Hormonal methods use oestrogen and progestogen: the combined pill suppresses the pituitary release of FSH and LH by negative feedback, so no follicle matures and no ovulation takes place, while the progestogen also thickens the cervical mucus and thins the endometrium.',
          'A copper intrauterine device (IUD) makes the uterine environment hostile to sperm and prevents implantation. Sterilisation (vasectomy in the man, tubal ligation in the woman) is intended to be permanent, and the main reason for not recommending it to a young person is its irreversibility. Emergency contraception (the “morning-after” pill) is taken after unprotected intercourse; modern tablets contain a progestogen or an anti-progestogen, and work mainly by delaying ovulation. They do not act once implantation has begun.',
          "Exams ask how the **morning-after pill**, a large dose of oestrogen taken within 72 hours, was thought to work. It depends on the day of the cycle:\n- Before ovulation, it can stop or delay the ovulation.\n- After ovulation, it can upset the movement of the egg or the lining of the uterus, so that a pregnancy does not start.\n- Once implantation has happened, it does nothing.\nThe drug **RU486** (mifepristone) is different: it blocks the receptors for *progesterone*, the hormone that keeps the endometrium ready, so it can end an early pregnancy. The ordinary contraceptive pill holds back GnRH from the hypothalamus, so FSH and LH stay low; follicles do not mature *and* ovulation does not happen.",
        ],
        pages: [[G, [1042, 1043]]],
        questions: [
          ['The combined oral contraceptive pill works mainly by', 'Suppressing ovulation', ['Killing sperm in the vagina', 'Blocking the uterine tubes', 'Preventing fertilization in the tube only'], 'Negative feedback on FSH and LH.'],
          ['What is the basis for not recommending sterilisation to a young person?', 'Irreversibility', ['High failure rate', 'Severe hormonal side effects', 'High cost'], 'The choice may change later.'],
          ['Emergency (“morning-after”) contraception works mainly by', 'Delaying ovulation', ['Ending an established pregnancy', 'Destroying the corpus luteum', 'Blocking the uterine tubes permanently'], 'It does not work after implantation.'],
        ],
      },
      {
        title: 'In vitro fertilization and cloning',
        kind: 'pathway',
        facts: [
          'IVF: ovarian stimulation, egg retrieval, fertilization in the laboratory, embryo transfer.',
          'Risks: multiple pregnancy, ovarian hyperstimulation, ectopic pregnancy, cost.',
          'Cloning by nuclear transfer puts an adult cell nucleus into an enucleated egg.',
        ],
        teach: [
          'In vitro fertilization, IVF, is the main form of assisted conception. The woman’s ovaries are stimulated with gonadotropins so that several follicles mature, and their development is followed by ultrasound and hormone measurements. The oocytes are collected through the vagina under ultrasound guidance, mixed with prepared sperm, or fertilized by injecting a single sperm into the oocyte (ICSI), and the embryos are cultured for 2 to 5 days. One or two embryos are then transferred into the uterus through the cervix, with progesterone given to support implantation.',
          'IVF carries risks: multiple pregnancy if several embryos are transferred, ovarian hyperstimulation syndrome, a higher rate of ectopic pregnancy, cost and the ethical questions around spare embryos. The fertility of children born by IVF is not a recognised concern, so it is not a worry about the method.',
          'Cloning of mammals uses somatic cell nuclear transfer, the method that produced Dolly the sheep in 1996. The nucleus is removed from an egg and replaced with the nucleus of an adult somatic cell, and the egg is stimulated to divide. The embryo is then transferred to a surrogate. The efficiency is very low, many clones die or are abnormal, and cloning the blastocyst’s inner cell mass gives embryonic stem cells for research (therapeutic cloning) rather than a new individual.',
          "**Who can be helped by IVF?** Ask what is missing: the egg, the sperm, the passage or the uterus.\n- **Blocked uterine tubes**: a good candidate, because IVF goes round the block.\n- **Both ovaries removed**: she needs donor eggs, but can carry the pregnancy with hormone support.\n- **Uterus removed**: she can use her own eggs, but needs a surrogate mother.\n- **After the menopause**: she can carry a pregnancy only if hormones are given.\n- **Oligospermia, vasectomy or a blocked urethra**: his own sperm can be used, taken from the epididymis or testis if necessary.\n- **Azoospermia**, with no sperm made at all: donor sperm is needed.\nThe sperm must still undergo capacitation and the acrosome reaction, and the zona reaction must still follow. Frozen sperm and embryos can be used.",
          "**Two ways to clone.** Cells of an embryo at the 4-cell stage can each make a whole animal, so *embryo splitting* gives a few identical clones; by the 16-cell stage the cells have lost this power. *Nuclear transfer* can give many clones, but it needs one donor egg and one place in a uterus for each. Such clones share the donor’s nuclear genes, but their cytoplasm and mitochondria come from the egg, and each pregnancy has its own uterine environment. Identical twins are therefore the most perfect clones. **Therapeutic cloning** makes tissue, such as heart valves, and not a baby, so it raises fewer ethical objections than **reproductive cloning**.",
        ],
        pages: [[G, [1044]]],
        questions: [
          ['Worrying issues about in vitro fertilization include all of these EXCEPT', 'Doubtful fertility of children born by IVF', ['Multiple pregnancy', 'Ovarian hyperstimulation', 'Ethical issues over spare embryos'], 'Not a recognised worry.'],
          ['In IVF, the embryos are transferred into the', 'Uterus', ['Uterine tube only', 'Peritoneal cavity', 'Vagina'], 'Through the cervix.'],
          ['Cloning of a mammal by nuclear transfer uses', 'The nucleus of an adult cell placed in an enucleated egg', ['The nucleus of a sperm placed in a polar body', 'Two eggs fused with each other', 'The inner cell mass transferred to a second egg'], 'Dolly the sheep.'],
        ],
      },
    ],
  },
];

// What the textbook pages add (data/textbook-notes/), in our own words, by section title.
const NOTES: Record<string, string> = {
  'The seminiferous tubule, Sertoli cells and Leydig cells': 'Guyton describes the Sertoli cells as the “nurse cells” that hold the developing sperm in their folds and pass them nutrients, and he adds that they secrete a fluid into the tubule and make androgen-binding protein so that testosterone is concentrated where the sperm develop. He also notes that FSH and testosterone are both needed for spermatogenesis to proceed.',
  'The blood–testis barrier': 'Guyton does not use the name of the barrier but explains the Sertoli cell junctions that divide the epithelium into compartments, so that the later germ cells are bathed in a fluid whose composition the Sertoli cells control. He relates this closed-off environment to the survival of the developing sperm cells.',
  'The spermatogenic lineage and meiosis': 'Guyton gives the numbers: about 46 chromosomes in the primary spermatocyte, two secondary spermatocytes after the first meiotic division and four spermatids after the second, with the sex chromosomes divided so that half the sperm carry X and half carry Y. He adds that the whole sequence takes around two to two and a half months.',
  'Spermiogenesis and the control of spermatogenesis': 'Guyton describes how each spermatid is changed into a sperm with a head, a body and a tail, and he explains the feedback in which LH drives testosterone from the Leydig cells, FSH acts on the Sertoli cells, and inhibin from the Sertoli cells holds FSH in check. He also points out that the testis needs to be a little cooler than the body.',
  'Oogenesis before birth': 'Guyton explains that the female germ cells start meiosis in fetal life and are then held in the first meiotic division until ovulation, so that the egg supply is fixed at birth and falls steadily through life, leaving only a few hundred to be ovulated. He ties the falling supply to the age at which the menstrual cycles end.',
  'Follicle development': 'Guyton follows a follicle from the primordial stage to the mature one and describes the two-cell mechanism, in which the theca cells make androgens under LH and the granulosa cells convert them into oestrogen under FSH. He explains that the fluid of the antrum has a high oestrogen content and that a single follicle is usually selected to ovulate.',
  'Ovulation and what is released': 'Guyton describes the surge of LH before ovulation, with a rapid growth of the follicle and the release of enzymes that weaken its wall, and he explains how the rising oestrogen produces the positive feedback that causes the surge. He says the oocyte is shed together with the cells around it and is swept into the uterine tube.',
  'The corpus luteum': 'Guyton explains that LH changes the remains of the follicle into the corpus luteum, which makes progesterone and oestrogen for about two weeks, and that without a pregnancy it degenerates, so the hormone levels fall and menstruation follows. In pregnancy hCG keeps it going until the placenta can take over.',
  'Implantation and the decidual reaction': 'Guyton describes how the blastocyst attaches and the trophoblast cells digest the endometrium and invade it, and how the stored nutrients in the decidual cells feed the early embryo. He explains that hormones from the corpus luteum have already made the lining receptive, and that this is the start of the placenta.',
  'hCG and progesterone': 'Guyton notes that hCG is made by the trophoblast cells and reaches a peak at around the ninth week, after which it falls, and that it is the basis of the urine and blood tests for pregnancy. He also explains that the placenta makes large quantities of progesterone, which keeps the uterus quiet.',
  'Oestrogens, hCS and relaxin': 'Guyton gives the effects of the placental oestrogens on the uterus, the breasts and the pelvic ligaments, and he explains that hCS (placental lactogen) reduces the mother’s use of glucose in favour of fat, so that more glucose is left for the fetus. He also mentions relaxin as a hormone that loosens the pelvis.',
  'Birth and the delivery of the placenta': 'Guyton describes how, after the child is born, the uterus contracts and the placenta is separated and expelled, and how the muscle fibres around the blood vessels clamp them, which controls the bleeding. He adds that retained pieces of the placenta prevent this clamping and can cause heavy bleeding.',
  'Causes of infertility': 'Guyton lists the conditions needed for fertility in both sexes, from normal sperm numbers and ovulation to open tubes and a receptive endometrium, and he points out that either partner may be the cause. He also describes the problem of absent ovulation and the use of drugs to bring on ovulation.',
  'Semen analysis: the terms': 'Guyton gives the features of normal semen, such as the sperm count, the proportion that move and the proportion of normal shape, and explains that a count that is very low makes fertility unlikely. He also describes the conditions in which sperm production fails.',
  'Contraception': 'Guyton compares the ways of preventing pregnancy, from the rhythm method and barriers to the hormonal methods in which oestrogen and progesterone suppress the release of gonadotropins, to the intrauterine device and to sterilisation. He gives the failure rate of each method and explains why the pill works.',
  'In vitro fertilization and cloning': 'Guyton describes how, in IVF, the ovaries are stimulated, eggs are collected, fertilised in a dish and the embryos are placed in the uterus, and he points out that several embryos are usually transferred because not all implant. He also notes that the method has made pregnancy possible for many couples.',
};
for (const lesson of lessons) for (const section of lesson.sections) section.note = NOTES[section.title];
