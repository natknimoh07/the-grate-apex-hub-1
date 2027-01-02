// The easy-reading text of this topic (Settings → Easy reading, data/easy-reading/index.ts): lesson id → section index → paragraphs.
// The notes everyone else reads are in data/teaching/. Line syntax: data/lesson-marks.ts. Written with scripts/reading/apply.mjs.
import type { Teaching } from '@/data/teaching/types';

export const teaching: Teaching = {
  "hormones-endocrine-biochemistry-1": {
    "0": [
      "==The body has two systems for coordinating its cells: **nervous** and **endocrine**.==",
      "### 1. Compare the two\n| | Nervous system | Endocrine system |\n| **Message** | Electrical signals along nerves | Chemicals, called **hormones**, in the blood |\n| **Speed** | Fast and targeted | Slower, but it can reach *every* cell |\n| **How long it lasts** | Short | Much longer |\nThe two are linked. The brain controls much of the endocrine system through the **hypothalamus**.",
      "### 2. Where the glands are\n| Place | Glands |\n| **Brain** | The hypothalamus, the pituitary beneath it (anterior and posterior parts), and the pineal gland, which helps to regulate daily rhythms |\n| **Neck** | The thyroid and four small parathyroids |\n| **Chest** | The thymus, important for immunity in childhood |\n| **Abdomen** | The adrenals on top of the kidneys, and the islets of the pancreas, which make insulin and glucagon |\n| **Gonads** | The ovaries and testes, which make sex hormones |",
      "### 3. Glands that are asked about often\n:: Thymus | In front of the chest, just behind the sternum. | Most active around birth and in childhood. It shrinks after puberty. | T cells come from the bone marrow to *mature* here. | Its hormones, such as **thymosin**, are polypeptides.\n:: Posterior pituitary | It releases only **oxytocin** and **ADH**. | They are *made* in the hypothalamus. | They are only stored and released here.",
      "### 4. The targets of the anterior pituitary\n| Hormone | Target |\n| **TSH** | Thyroid follicles |\n| **ACTH** | Zona fasciculata of the adrenal cortex |\n| **FSH and LH** | Gonads |\n| **Prolactin** | Breast |\n| **Growth hormone** | Bone and soft tissue |"
    ],
    "1": [
      "==A **hormone** is a chemical messenger made by a **ductless** gland and carried in the blood.==",
      "### 1. How it travels\n>> Endocrine gland\n>> (releases it into) The fluid around its cells\n>> Blood :: This is why endocrine glands have a very rich blood supply\n>> Cells in other tissues and organs",
      "### 2. Hormones come from many places\nNot all come from endocrine glands alone. Some organs have both an **endocrine** part and an **exocrine** part.\n| Organ | Hormones | Its other job |\n| **Pancreas** | Released into the blood | Digestive enzymes, released through ducts |\n| **Gonads** | Sex hormones | Gametes |\n| **Stomach and small intestine** | Gut hormones | Digestion |\n| **Kidney** | Erythropoietin and renin | |",
      "### 3. Fat is an endocrine organ too\n- It is usually left out of drawings of the endocrine system.\n- It releases hormones such as **leptin**. They affect appetite, metabolism and inflammation.\n- It helps to control energy balance, and contributes to diseases such as **type 2 diabetes**.\n:: White fat | It stores energy.\n:: Brown fat | It burns energy to make heat."
    ],
    "2": [
      "==A hormone reaches almost every tissue, but acts only on its **target cells**, which have the **receptor** for it.== The receptor is like a lock that accepts only one key. A cell without it ignores the hormone.",
      "### 1. Few receptors or many?\n:: ACTH | Receptors are mainly on the adrenal cortex. | It acts almost only there.\n:: Thyroid hormone | Receptors are on nearly all cells. | It affects the metabolism of the whole body.",
      "### 2. What decides how strong the response is\n1. **The level of hormone in the blood.** More hormone means more binding.\n2. **The number of receptors.** A cell can increase or decrease them, and become more or less sensitive.\n3. **The affinity of the receptor.** This is how tightly it holds the hormone.",
      "!! In some forms of **type 2 diabetes**, insulin is *high* but the response is *weak*, because the receptor system works poorly."
    ],
    "3": [
      "==Hormones control reproduction, growth, stress, water and salts, and energy.==",
      "### 1. What each group does\n| Process | Hormones |\n| **Reproduction** | Sex hormones. FSH and LH control the ovaries and testes. |\n| **Growth and development** | Growth hormone and thyroid hormone, essential for normal growth in children |\n| **Defence against stress** | Adrenaline and cortisol raise blood glucose and blood pressure, and prepare the body for action |\n| **Water, salts and nutrients** | Aldosterone and antidiuretic hormone control salt and water. Parathyroid hormone controls calcium. |\n| **Metabolism and energy** | Insulin and glucagon control blood glucose. Thyroid hormone controls the metabolic rate. |"
    ]
  },
  "hormones-endocrine-biochemistry-2": {
    "0": [
      "==The **structure** of a hormone decides how it travels and how it acts.==",
      "### 1. The groups\n| Made from | Examples |\n| **Large proteins** | Growth hormone, prolactin, insulin, parathyroid hormone |\n| **Glycoproteins** (protein with sugar chains) | FSH, LH, TSH |\n| **Shorter polypeptides** | Oxytocin, antidiuretic hormone, calcitonin, glucagon |\n| **Single amino acids**, mostly tyrosine | Adrenaline (epinephrine), noradrenaline (norepinephrine), thyroxine (T₄), tri-iodothyronine (T₃) |\n| **Cholesterol** (steroids) | Oestrogen, progestins, testosterone, cortisol, aldosterone |\n| **Fatty acids** (eicosanoids) | Leukotrienes, prostaglandins, thromboxanes |",
      "### 2. The general rule\n| | Water-soluble | Fat-soluble |\n| **Which** | Proteins, peptides and catecholamines | Steroids and thyroid hormones |\n| **Cross the membrane?** | No | Yes |\n| **Receptor** | On the cell *surface* | *Inside* the cell |",
      "### 3. Which gland makes the lipid ones?\n- **Adrenal cortex:** Aldosterone, cortisol and DHEA.\n- **Gonads:** Oestrogen, progesterone and testosterone.\n- **Many tissues, *not* the adrenal cortex:** Leukotrienes, prostaglandins and thromboxanes.\n!! Everything from the **pituitary, pancreas and parathyroids** is a peptide, protein or glycoprotein. Prolactin is one of these.",
      "### 4. The targets of LH and FSH\n| | In women | In men |\n| **LH** | Ovarian follicle and corpus luteum | Leydig (interstitial) cells |\n| **FSH** | | Seminiferous tubules, through the Sertoli cells |\nThe tubules also answer to the testosterone made next door.\n!! **Inhibin** does *not* stimulate sperm production. It lowers FSH, and so holds it back."
    ],
    "1": [
      "==When a hormone binds its receptor, it changes what the cell does.==",
      "### 1. What can change\n- **The membrane:** Ion channels open or close. This changes its permeability or electrical state.\n- **New proteins:** Genes are switched on or off, so enzymes or other regulatory molecules are made.\n- **Enzymes already present:** They are switched on or off, for example by adding or removing phosphate.\n- **Secretion:** The cell releases something, such as another hormone.\n- **Division:** The cell divides (**mitosis**).",
      "### 2. The two main mechanisms\n| | Water-soluble hormones | Fat-soluble hormones, such as steroids |\n| **Receptor** | On the surface | Inside |\n| **How they act** | Through **second messengers**, often with **G proteins** | Directly on the **genes** |"
    ],
    "2": [
      "==Water-soluble hormones cannot enter the cell, so a **second messenger**, such as **cyclic AMP**, carries the signal inside.==",
      "### 1. The cAMP relay\n>> Hormone :: The first messenger\n>> (binds) Receptor\n>> (the **G protein** swaps GDP for GTP and becomes active) G protein\n>> (switches on) **Adenylate cyclase**\n>> (turns ATP into) **cAMP** :: The second messenger\n>> (activates) **Protein kinase A** :: It adds phosphate to other proteins\n>> The response",
      "### 2. What the response can be\n- Enzymes are activated.\n- Something is secreted.\n- Membrane permeability changes.\n- Genes are switched on.",
      "### 3. How it grows, and how it stops\n:: Amplifying | Each step activates *many* molecules.\n:: Stopping | The G protein has a built-in timer. | It slowly splits GTP into GDP and phosphate. | The signal stops when the hormone leaves.",
      "### 4. Which hormones use cAMP?\nACTH, FSH, LH and TSH. Parathyroid hormone, glucagon and calcitonin. Catecholamines on **β** receptors.\n!! Some receptors use an *inhibitory* G protein, which switches adenylate cyclase **off**."
    ],
    "3": [
      "==A second system splits a membrane lipid, **PIP₂**, into *two* messengers: **DAG** and **IP₃**.==",
      "### 1. The pathway\n>> Hormone binds its receptor\n>> (G protein activates) **Phospholipase C**\n>> (splits phosphatidylinositol bisphosphate, **PIP₂**) **DAG** :: Diacylglycerol. It stays in the membrane. || **IP₃** :: Inositol trisphosphate. It is water-soluble and enters the cytoplasm.\n>> (each does its own job) DAG activates **protein kinase C** :: It phosphorylates proteins || IP₃ opens **calcium** channels :: In the endoplasmic reticulum",
      "### 2. What calcium does\n- It changes enzymes and ion channels directly.\n- Or it binds **calmodulin**, which then activates many enzymes.",
      "### 3. Which hormones use this system?\n- Catecholamines on **α₁** receptors\n- Thyrotropin-releasing hormone\n- Antidiuretic hormone, on blood vessels\n- Gonadotropin-releasing hormone\n- Oxytocin"
    ]
  },
  "hormones-endocrine-biochemistry-3": {
    "0": [
      "==All **steroid hormones** are made from **cholesterol** and share its four rings, so they are fat-soluble.==",
      "### 1. The groups\n| Group | Made in | Examples | What they do |\n| **Sex hormones** | Mainly the gonads | Androgens (testosterone), oestrogens, progestins (progesterone) | Sexual development and reproduction |\n| **Mineralocorticoids** | Adrenal cortex | Aldosterone | Balance of salts in the body fluids |\n| **Glucocorticoids** | Adrenal cortex | Cortisol | Metabolism |",
      "### 2. Aldosterone and cortisol\n:: Aldosterone | The kidney *keeps* sodium and *excretes* potassium. | If it is lacking, blood sodium falls and potassium rises.\n:: Cortisol | It breaks down protein and makes glucose from it (**gluconeogenesis**). | It promotes glycogen storage. | It raises blood glucose. | It suppresses inflammation, so it is used as an anti-inflammatory drug.",
      "### 3. How steroids leave the body\nThe **liver** attaches sulphate or glucuronic acid to make them water-soluble. They are then excreted in the urine.",
      "### 4. Keep the two levels apart\n| | Hypothalamus | Anterior pituitary |\n| **Makes** | *Releasing* hormones | *Stimulating* hormones |\n| **Which** | TRH, GnRH, CRH, GHRH | TSH, FSH, LH, ACTH, and also prolactin and growth hormone (somatotropin) |\n!! Each is held back by the product of its *own* axis. Cortisol lowers CRH and ACTH. Growth hormone and IGF-1 lower GHRH. ACTH does *not*."
    ],
    "1": [
      "==The adrenal cortex makes its hormones from cholesterol. The **zone** decides which hormone, because each zone has different **hydroxylases**.== The cholesterol is made from acetyl-CoA or taken from LDL, which comes from the liver.",
      "### 1. The first step\n>> Cholesterol\n>> (in the mitochondria, most of the side chain is cut off) **Pregnenolone** :: The **rate-limiting** step for all steroid hormones\n>> **Progesterone** :: Shared by cortisol and aldosterone\nThis first step is controlled by **ACTH** in the inner zones, and by **angiotensin** in the outer zone.",
      "### 2. What happens next\n| Zone | Has 17-hydroxylase? | –OH added at | Makes |\n| **Glomerulosa** (outer) | **No** | 21, 11 and 18 | **Aldosterone** |\n| **Fasciculata** (middle) and **reticularis** (inner) | **Yes** | 17, 21 and 11 | **Cortisol** |",
      "!! If one hydroxylase is missing, the precursors before the block pile up and are diverted into other products. This explains certain inherited disorders."
    ],
    "2": [
      "==Steroids pass straight through the membrane and switch **genes** on or off.==",
      "### 1. Step by step\n>> The steroid crosses the membrane :: Simple diffusion, with no surface receptor or second messenger\n>> It binds its receptor :: Some receptors wait in the cytoplasm and then move to the nucleus. Others are already in the nucleus.\n>> The hormone–receptor complex binds **DNA** :: At specific sequences near certain genes\n>> Transcription is switched on, or sometimes off\n>> Messenger RNA moves to the cytoplasm\n>> New **proteins**, such as enzymes",
      "### 2. Steroid or peptide hormone?\n| | Steroid | Peptide |\n| **Speed** | Slower, typically *hours* | Faster |\n| **Lasts** | Longer | Shorter |"
    ],
    "3": [
      "==**Cortisol** is kept steady by a feedback loop called the **HPA axis**.== HPA means hypothalamic–pituitary–adrenal.",
      "### 1. When cortisol falls\n>> Hypothalamus\n>> (releases **CRF**, corticotropin-releasing factor, into small blood vessels) Anterior pituitary\n>> (releases **ACTH** into the circulation) Adrenal cortex\n>> (makes) **Cortisol**",
      "### 2. When cortisol rises\nIt binds receptors in the hypothalamus and pituitary, and inhibits CRF and ACTH. ==This is **negative feedback**.== ACTH also inhibits CRF.",
      "### 3. Why doctors care\n- **Long-term steroid drugs:** They suppress the patient’s own CRF and ACTH, so the adrenals *shrink*. If the drug is stopped suddenly, the patient cannot make enough cortisol.\n- **Measuring ACTH:** It helps to tell whether the problem is in the adrenal or in the pituitary."
    ]
  }
};
