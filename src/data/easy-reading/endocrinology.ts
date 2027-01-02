// The easy-reading text of this topic (Settings → Easy reading, data/easy-reading/index.ts): lesson id → section index → paragraphs.
// The notes everyone else reads are in data/teaching/. Line syntax: data/lesson-marks.ts. Written with scripts/reading/apply.mjs.
import type { Teaching } from '@/data/teaching/types';

export const teaching: Teaching = {
  "endocrinology-1": {
    "0": [
      "==Cells talk to each other in *two* ways: fast **nerve** signals, and **chemicals** that spread through fluid.== **Endocrinology** is the study of chemicals that travel in the *blood*.",
      "### 1. Names by how far the chemical goes\n| Signal | Where it acts |\n| **Autocrine** | On the *same cell* that released it |\n| **Paracrine** | On *close neighbours*, through the fluid between cells |\n| **Endocrine** (a **hormone**) | All over the body, by the *bloodstream* |\n| **Exocrine** | *Not* a signal. It leaves by a *duct*, like sweat or digestive juice. |",
      "### 2. Nerves or hormones?\n| | Nerves | Hormones |\n| **Speed** | *Fast* | *Slow*, but long-lasting |\n| **Reach** | Exact, local | Widespread |\n| **Good for** | Rapid responses | Growth, metabolism, water balance, reproduction |\n!! They work together. The **hypothalamus** is part of the brain, and controls much of the endocrine system."
    ],
    "1": [
      "==Hormones come in *three* chemical families. The family tells you how a hormone is made, stored, carried and received.==",
      "### 1. The three families\n| | **Peptides** | **Steroids** | **Amines** |\n| **Made from** | Chains of amino acids | *Cholesterol* | One amino acid, mainly *tyrosine* |\n| **Examples** | Insulin, growth hormone, ADH. The *majority*. | Cortisol, aldosterone, oestrogen, progesterone, testosterone | Adrenaline, noradrenaline, T3, T4 |\n| **Made in** | Ribosomes, then vesicles | Adrenal cortex, gonads, placenta | Adrenal medulla, thyroid |\n| **Stored?** | *Yes*, so they are released quickly | *No*. They would leak out, so they are made on demand. | |\n| **Dissolves in** | *Water*. Cannot cross membranes. | *Fat* | Both kinds exist |",
      "### 2. Amines split into two\n@@ Catecholamines | They act like *peptides* (water)\n@@ Thyroid hormones T3 and T4 | They act more like *steroids* (fat)"
    ],
    "2": [
      "==How a hormone travels, and where its **receptor** is, depends on one thing: does it dissolve in *water* or in *fat*?==",
      "### 1. Compare them\n| | Water-soluble | Fat-soluble |\n| **Which** | Peptides, catecholamines | Steroids, thyroid hormones |\n| **In blood** | *Free* in plasma | Mostly *bound to plasma proteins* |\n| **Lasts** | Short. Levels change fast. | Longer |\n| **Receptor** | On the *surface* | *Inside* the cell |\n| **Acts by** | **Second messengers**, such as cyclic AMP or calcium. They switch enzymes on or off. | It switches *genes* on or off |\n| **Time** | Seconds to minutes | Hours, but it lasts |",
      "### 2. Bound or free?\nOnly the small *free* part is active. The bound part is a **reservoir**. As free hormone is used, the proteins release more.",
      "### 3. Lock and key\nA hormone acts *only* on cells that have its receptor. This makes some cells targets and others not."
    ],
    "3": [
      "==A hormone is useful only at the *right level*. The main control is **negative feedback**.==",
      "### 1. Patterns of release\n- Short bursts\n- Levels that change steadily\n- A daily rhythm of about 24 hours. For example, **cortisol** is highest in the early morning.",
      "### 2. Four things that tell a gland what to do\n| Input | Example |\n| **A mineral** | Parathyroid glands sense *calcium*, and release more hormone when it falls |\n| **A nutrient** | The pancreas releases insulin when *glucose* rises |\n| **Nerves** | So drugs that act on nerves can change hormones |\n| **Another hormone** | *TSH* from the pituitary drives the thyroid |",
      "### 3. Negative or positive feedback?\n| | **Negative** | **Positive** |\n| **What happens** | The result *switches off* the release | The result makes *more* of it |\n| **How common** | The main rule | *Rare* |\n| **Example** | Insulin lowers glucose, then low glucose stops insulin. Like a *thermostat*. | LH surge before ovulation. Oxytocin in childbirth. |\n| **Good for** | Steady levels | Events that build to a climax, then stop |\nIn hormone chains, the last hormone feeds back on the glands above, by short, intermediate or long loops."
    ],
    "4": [
      "==Many hormones are the last link of a *chain*. When the level is wrong, ask *which link* is at fault.==",
      "### 1. The chain\n>> **Hypothalamus**\n>> **Anterior pituitary** :: It releases a **trophic hormone**, which stimulates another gland\n>> Final gland :: It releases the final hormone",
      "### 2. Primary or secondary?\n| | **Primary** | **Secondary** |\n| **Fault** | In the *final gland* | *Higher up* the chain |\n| **Too little** | The gland cannot make enough, though it is stimulated | Too little trophic hormone. A healthy gland is not stimulated. |\n| **Too much** | The gland makes it on its own | Too much trophic hormone drives the gland |",
      "### 3. Feedback tells them apart\n| Underactive thyroid | Thyroid hormone | TSH |\n| **Primary** (thyroid fails) | Low | *High*, because the brake is gone |\n| **Secondary** (pituitary fails) | Low | *Low* |\n!! So measure the hormone *and* its trophic hormone together."
    ]
  },
  "endocrinology-2": {
    "0": [
      "==The **hypothalamus** is where the *nervous* and *endocrine* systems meet.== It is a small region at the base of the brain. It is the *control room*, and the **pituitary** below it is the *transmitter*.",
      "### 1. What it listens to\nTemperature, water balance, hunger, stress and emotion. It turns them into hormone signals.",
      "### 2. Two ways to control the pituitary\n| | Posterior pituitary | Anterior pituitary |\n| **The hypothalamus makes** | *ADH* and *oxytocin*, in the supraoptic and paraventricular nuclei | *Releasing and inhibiting hormones* |\n| **They travel by** | Nerve *axons* | The **hypothalamo-pituitary portal system**, small private blood vessels |\nThe portal system does not go through the general circulation. So *tiny amounts* arrive at high concentration.",
      "### 3. Who controls what\n| From the hypothalamus | Effect on the pituitary |\n| **GnRH** | More FSH and LH |\n| **GHRH** | More growth hormone |\n| **Somatostatin** | *Less* growth hormone |\n| **TRH** | More TSH |\n| **CRH** | More ACTH |\n| **Dopamine** | *Less* prolactin. This is its main control. A releasing factor can stimulate it. |"
    ],
    "1": [
      "==The pituitary is really *two glands* joined together, with different origins.==",
      "### 1. The two parts\n| | Anterior (**adenohypophysis**) | Posterior (**neurohypophysis**) |\n| **It is** | True *gland* tissue | An extension of the *brain*. Ends of nerve fibres from the hypothalamus. |\n| **Makes hormones?** | *Yes*, under orders from the hypothalamus | *No*. It only stores and releases them. |",
      "### 2. The path of ADH and oxytocin\n>> Made in cell bodies in the hypothalamus\n>> Joined to carrier proteins :: **Neurophysins**\n>> Down the axons\n>> Stored in nerve endings in the posterior pituitary\n>> The neuron fires\n>> Released into the *blood*\nThis is like a neurotransmitter at a synapse, but it goes into blood, not onto a neighbour cell.\n!! So a baby suckling, or a fall in blood volume, changes these hormones in *seconds*."
    ],
    "2": [
      "==**Oxytocin** has two main jobs: it makes the **uterus** contract in *labour*, and it makes **milk** flow in *feeding*.== It is a small peptide.",
      "### 1. Labour: *positive* feedback\n>> The baby’s head stretches the cervix\n>> Nerve signals go to the hypothalamus\n>> More oxytocin\n>> Stronger contractions push the head harder\n>> Even more oxytocin, until the baby is born\nNear term the uterus is very sensitive. Stretching and rising oestrogen give it more oxytocin receptors.",
      "### 2. Breastfeeding: the **let-down reflex**\nMilk waits in the **alveoli**, the small sacs where it is made. The baby cannot suck it from there.\n>> The baby sucks\n>> Touch receptors in the nipple signal the hypothalamus\n>> The posterior pituitary releases oxytocin\n>> **Myoepithelial cells** round the alveoli contract\n>> Milk is pushed into the ducts\n!! The reflex passes through the brain. So the baby’s *cry* can start it, and *stress* can block it."
    ],
    "3": [
      "==**ADH** (vasopressin) controls how much *water* the kidneys keep.== It lets water pass through the collecting ducts. Water returns to the blood, and urine becomes concentrated.",
      "### 1. What changes ADH\n| More ADH | Less ADH |\n| *Concentrated blood*, after sweating or not drinking | Dilute blood |\n| *Low blood volume*, after bleeding or severe diarrhoea | |\n| Stress, pain, trauma, fear, anxiety | *Alcohol* |",
      "### 2. The two main sensors\n| | **Osmoreceptors** | **Stretch receptors** |\n| **Where** | Hypothalamus | Atria and large vessels |\n| **They sense** | Concentration. They *shrink*. | How *full* the circulation is |\n| **What to know** | The *most sensitive*. A small rise has a big effect. | Large losses raise ADH even if concentration is normal |",
      "### 3. In real life\n@@ After surgery | Patients often hold on to water, because of stress and pain\n@@ Alcohol | It causes a lot of dilute urine"
    ],
    "4": [
      "==The two disorders of ADH are *opposites*: too little effect, or too much.==",
      "### 1. Compare them\n| | **Diabetes insipidus** | **SIADH** |\n| **ADH effect** | *Too little* | *Too much*, when it is not needed |\n| **Urine** | Very large, dilute, low specific gravity | Small, concentrated |\n| **Body** | Dehydrated, always thirsty | Too much water |\n| **Blood sodium** | | *Low*, because it is diluted |\nSIADH means syndrome of inappropriate ADH secretion. Some tumours cause it.",
      "### 2. Two kinds of diabetes insipidus\n@@ Central | The hypothalamus and posterior pituitary do not secrete ADH\n@@ Nephrogenic | ADH is there, but the *kidney’s receptors do not respond*\nIn both, the collecting ducts stay watertight.",
      "!! In SIADH sodium is low because there is *too much water*, **not** because sodium is lost."
    ]
  },
  "endocrinology-3": {
    "0": [
      "==The **anterior pituitary** is often called the *master gland*, because most of its hormones control other glands.== A hypothalamic hormone controls the release of each one.",
      "### 1. Four trophic hormones drive other glands\n| Hormone | Target | Result |\n| **TSH** | Thyroid | T3 and T4 |\n| **ACTH** | Adrenal cortex | Cortisol |\n| **FSH** and **LH** (gonadotropins) | Ovaries and testes | Eggs, sperm and sex hormones |",
      "### 2. Two act directly on tissues\n| Hormone | Target | Result |\n| **Growth hormone** | Nearly every cell | Growth and metabolism, partly by growth factors from the liver |\n| **Prolactin** | Breast | It develops, and makes milk |\nA related hormone, **MSH**, acts on the pigment cells of the skin."
    ],
    "1": [
      "==**Growth hormone** makes the body *grow* after birth. It sends fuel into building tissue.==\n@@ Hypertrophy | Cells get *bigger*\n@@ Hyperplasia | There are *more* cells",
      "### 1. What it does to each fuel\n| Fuel | Effect | Why |\n| **Protein** | More amino acids enter cells, more protein is made, less is broken down | To *build* |\n| **Fat** | Stored fat is released | To *burn* for energy |\n| **Carbohydrate** | Cells use less glucose and the liver releases more. Blood glucose *rises*. | To *save* glucose |\n!! It does the *opposite of insulin* to glucose. So it is **diabetogenic**, and too much can cause diabetes.",
      "### 2. How we get taller\n>> Growth hormone\n>> The liver releases **insulin-like growth factors** :: Also called **somatomedins**\n>> **Chondrocytes** in the growth plates multiply, grow and lay down matrix\n>> The matrix turns to bone\n>> Long bones get *longer*\nMuch of its work is through these factors, not direct."
    ],
    "2": [
      "==Growth hormone comes in *pulses*. The biggest are in **deep sleep**.==",
      "### 1. Level by age\n>> Childhood :: Slightly higher\n>> Puberty :: *Highest*, the growth spurt\n>> Adult to old age :: It falls",
      "### 2. What changes it\n| It rises with | It falls with |\n| Fasting, exercise, low blood sugar | High glucose |\n| A protein meal | **Somatostatin** |\n| Stress, fever, sleep | **Cortisol** |\n| GHRH, and sex hormones at puberty | Negative feedback from itself and its growth factors |",
      "### 3. Why this makes sense\n- When fuel is *low*, it makes the body burn fat and spares glucose.\n- After *protein*, there are amino acids to build with.\n!! Long-term **steroid** treatment can slow a child’s growth."
    ],
    "3": [
      "==The effect of too much growth hormone depends on *when* it starts, because of the **growth plates**.== Long bones get longer only while the plates are open. After puberty they turn to bone.",
      "### 1. Too much, usually from a pituitary tumour\n| | **Gigantism** | **Acromegaly** |\n| **Starts** | In childhood, *before* the plates fuse | *After* puberty |\n| **Bones** | They keep getting *longer* | They only get *thicker*, under the periosteum |\n| **Looks** | Very tall, all tissues large | Large hands and feet, thick skull, big nose, forehead and brow ridges, lower jaw sticks out |\nIn acromegaly, the organs and soft tissues also enlarge. The tumour can press on the optic nerves and affect vision. The name comes from “extremities” and “large”.",
      "### 2. Too little\n| | **Pituitary dwarfism** | **Laron dwarfism** |\n| **Growth hormone** | *Low* | *High* |\n| **Problem** | Not enough is made, in childhood | Its *receptors* do not work |\nIn pituitary dwarfism the person is short, with *normal proportions*."
    ],
    "4": [
      "==**Prolactin** prepares the breast, then makes *milk*. Its main control is a *brake*: **dopamine**.==",
      "### 1. The stages\n>> Before and after puberty :: Ducts grow and branch. With oestrogen, progesterone, cortisol and growth hormone.\n>> Pregnancy :: Clusters of alveoli form. With high oestrogen and progesterone.\n>> After delivery :: The alveoli secrete milk. With insulin and cortisol.",
      "### 2. Why no milk during pregnancy?\n>> Prolactin is already high\n>> Very high oestrogen and progesterone from the placenta *block* milk-making\n>> The placenta is delivered, and they fall\n>> Milk begins within a few days",
      "### 3. What changes prolactin\n| Raises it | Lowers it |\n| Suckling (it takes the brake off) | **Dopamine**, all the time |\n| Pregnancy, oestrogen | Drugs that *act like* dopamine, used to stop milk |\n| Stress, exercise, sleep | |\n| Drugs that *block* dopamine | |",
      "### 4. A prolactin-secreting tumour\nHigh prolactin suppresses the gonadotropins.\n@@ Both | Milk outside pregnancy (**galactorrhoea**)\n@@ Women | No ovulation, no periods\n@@ Men | Fewer sperm, and impotence"
    ],
    "5": [
      "==**MSH** darkens the skin. It comes from the *same big protein* as **ACTH**.== MSH means melanocyte-stimulating hormone. It makes **melanocytes** produce **melanin**. In humans it comes mainly from a small intermediate lobe of the pituitary.",
      "### 1. Where it comes from\n>> **Pro-opiomelanocortin** (POMC) :: The large precursor\n>> **ACTH** :: Its first 13 amino acids = α-MSH || **MSH**\nSo ACTH itself can darken the skin a little.",
      "### 2. Why the skin darkens in **Addison’s disease**\n>> The adrenal glands fail\n>> Cortisol falls, so feedback is lost\n>> The pituitary releases a lot of ACTH\n>> ACTH acts like MSH\n>> The skin darkens\n!! Darkening that you cannot explain, especially in *skin creases and gums*, can be a clue to adrenal failure."
    ]
  },
  "endocrinology-4": {
    "0": [
      "==The **thyroid** makes two hormones from *tyrosine* and *iodine*: **T4** and **T3**.==",
      "### 1. Compare them\n| | **T4** (thyroxine) | **T3** (tri-iodothyronine) |\n| **Iodine atoms** | Four | Three |\n| **Released** | About *90%* | About 10% |\n| **Strength** | Weaker. It is a *reservoir* and precursor. | *Stronger* and faster |\n| **Blood level and half-life** | Higher and longer | Lower and shorter |",
      "### 2. T4 becomes T3 in the tissues\n>> T4\n>> (**deiodinase** removes one iodine) **T3**\nSo each tissue controls how much active hormone it gets.",
      "### 3. Another kind of cell\nThe **parafollicular** or **C cells** make **calcitonin**. It is for *calcium*, not metabolism."
    ],
    "1": [
      "==The thyroid is built from thousands of **follicles**: small hollow balls filled with **colloid**.== One layer of epithelial cells lines each. Colloid is a gel rich in protein.\n!! The thyroid is unusual. It stores hormone *outside* its cells, in the colloid. There is enough for a few weeks.",
      "### 1. How the hormone is made\n>> Food gives **iodine**\n>> Cells take up iodide by *active transport* :: Many times more than in plasma\n>> Cells make **thyroglobulin**, rich in tyrosine, and put it in the colloid\n>> Iodine joins the tyrosines\n>> Pairs of tyrosines join :: **T4** and **T3**, still on the thyroglobulin\n>> (**TSH**) Cells take colloid back in and break up the thyroglobulin\n>> T4 and T3 enter the blood",
      "### 2. In disease\n>> Not enough iodine\n>> No hormone\n>> TSH rises and keeps stimulating the gland\n>> The gland swells :: **Goitre**\nDrugs that block the *iodine-attaching* step treat an overactive thyroid."
    ],
    "2": [
      "==Thyroid hormone sets the *pace* of **metabolism** in almost every cell.== It raises the **basal metabolic rate**, the energy used at rest, by making cells use more oxygen.",
      "### 1. Effects on fuel\n| Fuel | Effect |\n| **Food** | We need and eat more |\n| **Protein and fat** | More is broken down. *Weight falls*, and more nitrogen is in the urine. |\n| **Glucose** | The gut absorbs it faster, and the liver makes more |\n| **Cholesterol** | *Falls*. More LDL receptors take it out of the blood. |\n| **Carotene** | It is turned into vitamin A |\n!! So cholesterol is often *high* in **hypothyroidism**.",
      "### 2. Effects on heat\n>> More metabolism\n>> More heat\n>> Skin vessels widen to lose it :: This also lowers peripheral resistance\n@@ Overactive | Feels *hot* and sweats\n@@ Underactive | Feels *cold*"
    ],
    "3": [
      "==The effects of thyroid hormone on each organ explain the *symptoms* of thyroid disease.==",
      "### 1. Organ by organ\n| Organ | Effect | Too much | Too little |\n| **Heart** | Stronger and faster, partly from more *β-adrenergic receptors* | Fast heart | |\n| **Muscle** | | Protein is broken down, and muscles are weak | *Ankle jerk* relaxes slowly. A useful bedside sign. |\n| **Brain** | Faster thinking | Restless, irritable | Slow thought |\n| **Bone** | Normal growth, with growth hormone | | |\nFast heart rate, sweating and tremor look like too much *sympathetic* activity. The heart is more sensitive to adrenaline and noradrenaline.",
      "### 2. The developing brain\nBefore and soon after birth, the brain *cannot develop* without it. Nerve cells need it to be myelinated and to connect.\n>> A baby has no thyroid hormone\n>> It is not treated early\n>> The harm to intellect is *permanent*\n!! This is why newborns are **screened**."
    ],
    "4": [
      "==A *three-level chain* with **negative feedback** controls thyroid hormone.==",
      "### 1. The chain\n>> Hypothalamus :: **TRH**\n>> Anterior pituitary :: **TSH**\n>> Thyroid :: **T4 and T3**\n>> They feed back and lower TSH and TRH",
      "### 2. Find the fault by testing each link\n>> Give **TSH**\n>> Thyroid does *not* respond :: **Primary**. The thyroid is at fault. || Thyroid *responds* :: **Secondary**. The fault is higher.\n>> For secondary, give **TRH**\n>> TSH *rises* :: The *hypothalamus* is at fault || TSH does *not* rise :: The *pituitary* is at fault",
      "### 3. Blood tests in hypothyroidism\n| | Thyroid hormone | TSH |\n| **Primary** | Low | *High*, because the brake is gone |\n| **From pituitary or hypothalamus** | Low | *Low*, or normal when it should be high |"
    ],
    "5": [
      "==*Too much* thyroid hormone speeds everything up. *Too little* slows everything down.==",
      "### 1. Compare them\n| | **Hypothyroidism** | **Hyperthyroidism** |\n| **Heat** | Feels *cold* | Feels *hot*, sweats |\n| **Weight** | Tends to *rise* | *Falls*, though eating well |\n| **Mind** | Slow, poor memory, dull, tired | Restless, hyperactive |\n| **Body** | **Myxoedema**, coarse hair, yellow skin | Tremor, fast heart |\n| **Eyes** | The whites stay *white* | They may stick out in **Graves’ disease**, the commonest cause |",
      "### 2. Two signs explained\n@@ **Myxoedema** | Swelling, because a substance like mucus builds up under the skin\n@@ Yellow skin | Carotene builds up, because less becomes vitamin A. In *jaundice* the eyes are yellow too.",
      "### 3. **Cretinism**: none from birth\n- Short stature\n- Intellectual disability\n- A large tongue that sticks out\n- A protruding abdomen\n- Jaundice that lasts long\n!! Early treatment *prevents* it."
    ]
  },
  "endocrinology-5": {
    "0": [
      "==Each **adrenal gland** is *two glands in one*: an outer **cortex** and an inner **medulla**.== It sits like a cap on the kidney.\n@@ Cortex | A true endocrine gland. It makes *steroids* from cholesterol.\n@@ Medulla | Part of the sympathetic nervous system. It makes *catecholamines*.",
      "### 1. The three layers of the cortex: “**salt, sugar, sex**”\n| Layer, outside in | Makes | For | Controlled by |\n| **Zona glomerulosa** | Mineralocorticoids, mainly *aldosterone* | **Salt** | *Renin–angiotensin system* and blood potassium |\n| **Zona fasciculata** | Glucocorticoids, mainly *cortisol* | **Sugar** | *ACTH* |\n| **Zona reticularis** | *Androgens*, weak. The body can turn them into stronger androgens and oestrogens. | **Sex** | *ACTH* |\n!! The outer layer keeps working even when the *pituitary* fails."
    ],
    "1": [
      "==**Cortisol** is the main glucocorticoid. A *three-level chain* controls it.== The zona fasciculata makes it from cholesterol. It cannot be stored in vesicles, so there is only a small stock. It is made fresh each time.",
      "### 1. The chain\n>> Hypothalamus :: **CRH**, corticotropin-releasing hormone\n>> Anterior pituitary :: **ACTH**\n>> Adrenal cortex :: **Cortisol**\n>> Cortisol feeds back and lowers CRH and ACTH\n- It follows a *daily rhythm*, with a peak in the early morning.\n- **Stress** can override the feedback and raise it sharply.\n- ACTH also keeps the cortex healthy. Without it, the gland *shrinks*.",
      "### 2. Never stop steroids suddenly\n>> Steroid medicine for a long time\n>> CRH and ACTH are suppressed\n>> The patient’s own adrenals shrink\n>> (sudden stop) They cannot respond\n!! Steroids must be reduced **gradually**."
    ],
    "2": [
      "==**Cortisol** helps the body to cope with *stress and fasting*. It makes sure there is enough **glucose** for the brain.== We cannot live without it.",
      "### 1. How it raises glucose\n>> Protein is broken down, mainly in muscle\n>> Amino acids go to the liver\n>> New glucose :: **Gluconeogenesis**\nIt also works against insulin, so tissues take up less glucose. It helps to release fat for energy too.",
      "### 2. What happens when it is high for long\n| Effect | Result |\n| **Works against insulin** | High blood sugar, like diabetes |\n| **Less bone made**, and it opposes vitamin D, so less calcium is absorbed | **Osteoporosis** |\n| **Less collagen** | Thin, fragile skin and vessels that bruise easily |\n| **Suppresses immunity** | More infections, slow healing |",
      "### 3. Other jobs\n- Vessels need it to respond to adrenaline and noradrenaline. *Without* cortisol blood pressure falls.\n- Without it the body cannot get rid of extra water.\n- In large doses it strongly reduces inflammation. So steroids treat *allergies and inflammatory diseases*."
    ],
    "3": [
      "==**Aldosterone** has one main job: to *keep sodium*.== It is the main mineralocorticoid, from the zona glomerulosa. It acts on the distal tubules and collecting ducts.",
      "### 1. What it does\n| Kept | Lost in urine |\n| *Sodium*, and water follows | *Potassium* |\n| | *Hydrogen ions* |\nSo blood volume and blood pressure rise.",
      "### 2. The renin–angiotensin system\n>> Blood flow to the kidney falls\n>> Juxtaglomerular cells turn prorenin into **renin** and release it\n>> **Angiotensinogen** from the liver → **angiotensin I**\n>> (angiotensin-converting enzyme, lungs) **Angiotensin II**\n>> Vessels narrow || The adrenal cortex releases **aldosterone**\n>> Sodium and water are kept, and pressure returns\n>> The system switches *off* :: Negative feedback",
      "### 3. Potassium\nHigh blood potassium stimulates aldosterone *directly*. Aldosterone then removes potassium.\n!! Without aldosterone, blood potassium becomes **dangerous**."
    ],
    "4": [
      "==For each adrenal disease, ask *which hormone* is too high or too low. Then remember what that hormone does.==",
      "### 1. The four pictures\n| Disease | Hormone | Main signs |\n| **Addison’s disease** | *Low* cortisol, usually low aldosterone | Low sodium, high potassium, slightly acidic blood, low blood pressure, low sugar, *dark skin* |\n| **Cushing’s syndrome** | *High* cortisol | Moon face, fat on neck and trunk, purple stretch marks, weak muscles, high sugar and pressure, thin bones, poor immunity, mood and memory affected |\n| **Conn’s syndrome** | *High* aldosterone, from a tumour | High blood pressure, *low potassium*, mild alkalosis |\n| **Too little aldosterone** | *Low* aldosterone | High potassium, sodium lost in urine, low volume and pressure. It can lead to *shock*. |",
      "### 2. Is it the adrenal or the pituitary?\n| Low cortisol from | ACTH | Skin | Aldosterone |\n| **Adrenal** (Addison’s) | *High* | *Dark* | Low |\n| **Pituitary or hypothalamus** | *Low* | Not dark | Mostly normal |",
      "### 3. Cushing’s syndrome or disease?\n@@ Syndrome | High cortisol from *any* cause: adrenal tumour, ACTH-producing tumour or steroid medicines\n@@ Disease | Only when the *pituitary* makes too much ACTH"
    ],
    "5": [
      "==The **adrenal medulla** spreads a *sympathetic* message through the whole body at once.== Its cells are like sympathetic neurons with *no axons*. They release catecholamines into the blood, mostly **adrenaline** with some noradrenaline.",
      "### 1. What switches it on: threats\n- Fear of danger, pain, trauma\n- Bleeding, low blood volume, low blood pressure\n- Lack of oxygen\n- Extreme heat or cold\n- Low blood sugar\n- Severe exercise",
      "### 2. **Fight or flight**, by α and β receptors\n| Part | Effect |\n| **Heart** | Faster and stronger |\n| **Vessels of muscle and liver** | *Widen* |\n| **Vessels of skin and gut** | *Narrow* |\n| **Glycogen** | Broken down to glucose |\n| **Fat** | Broken down to fatty acids |\n| **Hormones** | Less insulin, more glucagon. Blood sugar rises. |",
      "### 3. **Phaeochromocytoma**\nThis tumour of the medulla releases catecholamines in *surges*.\n- Attacks of high blood pressure with headache\n- Palpitations, sweating and chest pain\n!! Catecholamines break down to **VMA** (vanillylmandelic acid). Measure VMA in the *urine*."
    ]
  },
  "endocrinology-6": {
    "0": [
      "==The **islets of Langerhans** control the body’s *fuel* after meals and between them.== Most of the pancreas makes digestive juice. About a million small islets are scattered through it.",
      "### 1. The cells\n| Cell | Hormone | Effect |\n| **Beta (β)**, the most | **Insulin** | *Lowers* glucose, stores fuel |\n| **Alpha (α)** | **Glucagon** | *Raises* glucose, releases fuel |\n| **Delta (δ)** | **Somatostatin** | It holds back both |\n| **F** | Pancreatic polypeptide | |",
      "### 2. How they are adjusted\n- The cells lie side by side, so they affect each other.\n- Parasympathetic, sympathetic and peptide-releasing nerves supply them.\n- They control protein and fat too, because the three fuels are closely linked."
    ],
    "1": [
      "==**Insulin** is a small protein of two chains, **A** and **B**, joined by *disulphide bridges*.== Its sequence differs slightly between species. Animal insulin once treated people, but it sometimes caused reactions.",
      "### 1. How it is made\n>> **Preproinsulin** :: One long chain\n>> **Proinsulin** :: A and B chains, joined by the **C peptide**\n>> The C peptide is cut out\n>> **Insulin** + **C peptide** :: Released in *equal* amounts\n!! Insulin injections have *no* C peptide. So C peptide shows how much insulin the person’s *own* pancreas makes.",
      "### 2. How long it lasts\n@@ Half-life | Only about **5–8 minutes**\n@@ Broken down in | Almost all tissues, mostly the liver and kidneys. Enzymes break the disulphide bridges.\n@@ Why it is good | Insulin can follow blood glucose minute by minute"
    ],
    "2": [
      "==Beta cells match insulin to the *fuel available*. **Glucose** is the strongest signal.==",
      "### 1. What changes insulin release\n| More insulin | Less insulin |\n| **Glucose** | **Somatostatin** |\n| **Amino acids** | **Sympathetic**, by α receptors, in stress and exercise |\n| **Gut hormones**: gastric inhibitory polypeptide, secretin, CCK | **Low potassium**, for example from *thiazide diuretics* |\n| **Vagus nerve** | |\n| **Sulphonylurea** drugs, for type 2 diabetes | |",
      "### 2. Why these make sense\n- The gut gives an *early warning*, before glucose has risen much. So glucose by *mouth* releases more insulin than the same glucose into a *vein*.\n- In exercise, less insulin keeps glucose in the blood for the muscles.\n- Insulin release needs normal potassium. So low potassium can raise blood glucose."
    ],
    "3": [
      "==**Insulin** is the hormone of the *fed state*. Its message is: “There is plenty of food. *Store it*.”==",
      "### 1. Its effects on the three fuels\n| Fuel | More | Less |\n| **Carbohydrate** | Glucose into muscle and fat cells, glucose used for energy, *glycogen* in liver and muscle | Glycogen breakdown, new glucose from the liver |\n| **Fat** | Fatty acids into fat cells, stored as *triglyceride* | Fat breakdown |\n| **Protein** | Amino acid uptake, *protein building* | Protein breakdown |\nSo blood glucose falls. The liver stops releasing glucose and takes it up.",
      "### 2. It moves **potassium** into cells\n>> Insulin stimulates the sodium–potassium pump\n>> Potassium enters cells\n>> Blood potassium *falls*\n@@ Use | An emergency treatment for very high potassium\n@@ Danger | Insulin treatment can make potassium too low"
    ],
    "4": [
      "==**Diabetes mellitus** is a *lack of insulin action*. The body acts as if it is *starving*, though the blood is full of glucose.== To know the features, take insulin’s effects and *reverse* them.",
      "### 1. What goes wrong\n| Fuel | What happens | Result |\n| **Glucose** | It cannot enter muscle and fat, and the liver keeps releasing it | High blood glucose, and infections more likely |\n| **Protein** | It is broken down to make glucose | The person *wastes away* |\n| **Fat** | It is broken down fast. The liver makes *ketone bodies*, which are acids. | Acidic blood, and deep, rapid **Kussmaul breathing** |",
      "### 2. Why there is so much urine\n>> Blood glucose passes the kidney’s tubular maximum\n>> Glucose spills into urine and takes water with it\n>> **Polyuria** :: A lot of urine\n>> Loss of water, sodium and potassium\n>> **Polydipsia** :: Great thirst || Dehydration, low volume and pressure\nThere is also **polyphagia**, which is hunger. Severe acidosis or dehydration can cause *coma*.",
      "### 3. After years\nHigh glucose and abnormal fats damage blood vessels, especially in the *kidneys, eyes and nerves*.",
      "### 4. Type 1 or type 2?\n| | **Type 1** | **Type 2** |\n| **Usually** | Starts *young* | *Older*, overweight |\n| **Insulin** | *None*. Beta cells are destroyed. | Present, but tissues respond *poorly* |\n| **Ketoacidosis** | *Yes* | Uncommon, because a little insulin still acts |\n| **How it develops** | | Overeating keeps insulin high. Receptors fall. In the end the pancreas cannot keep up. |\n| **What helps** | | *Losing weight* brings back receptors |"
    ],
    "5": [
      "==Too much insulin makes blood glucose fall. This is **hypoglycaemia**, and the **brain** is most at risk.== The brain depends almost only on glucose, and cannot store it.",
      "### 1. Causes\n- Too much insulin or diabetes medicine, the usual cause\n- An **insulinoma**, a rare islet tumour that secretes insulin",
      "### 2. What you see\n| From the brain | Warning signs, from adrenaline |\n| Confused, weak, dizzy, hungry | Nervous |\n| Later, seizures or unconscious | Fast heartbeat, trembling, sweating |",
      "### 3. How the body fights back\n>> Glucose falls\n>> Sympathetic system and adrenaline\n>> The liver releases glucose\n!! A *rapid* fall is the most dangerous, because these defences cannot keep up."
    ],
    "6": [
      "==**Glucagon** is the *opposite* of insulin. It is the hormone of *fasting*.== It is a small peptide from alpha cells. Its half-life is about **5–10 minutes**.",
      "### 1. Insulin or glucagon?\n| | Insulin | Glucagon |\n| **State** | Fed | Fasting |\n| **Blood glucose** | Lowers | *Raises* |\n| **Liver** | Stores glycogen | Breaks down glycogen, makes new glucose (*gluconeogenesis*) |\n| **Fat** | Stores | Breaks down (*lipolysis*), and makes *ketone bodies* for long fasting |\nSo glucagon looks like a lack of insulin. Its main target is the *liver*.",
      "### 2. What changes its release\n| More | Less |\n| Low glucose | High glucose |\n| Stress and exercise, by β-sympathetic | |\n| Infection, cortisol, vagus nerve | |\n| A *protein meal* | |\n!! After a protein meal, insulin stores the amino acids. Glucagon rises too, so glucose does *not* fall too far."
    ]
  },
  "endocrinology-7": {
    "0": [
      "==**Calcium** is not only for bones. Its blood level is kept in a *narrow range*, about **2.16–2.65 mmol/L**.==",
      "### 1. What free calcium ions do\n- Nerve and muscle activity\n- Release of transmitters at synapses\n- Muscle contraction\n- Hormone secretion\n- Messages inside cells\n- Blood clotting",
      "### 2. Low or high?\nCalcium outside cells keeps nerve membranes *stable*. It makes their sodium channels harder to open.\n| | *Low* calcium | *High* calcium |\n| **Nerves** | *Too* excitable. Sodium enters easily, and they fire on their own. | *Less* excitable |\n| **Signs** | Tingling, muscle spasms (**tetany**), convulsions | Slow reflexes, weak muscles, poor appetite. The heart relaxes less well. |\n!! It seems back to front. *Too little* excites the nerves, and *too much* slows them.",
      "### 3. Two tests for low calcium\n| Sign | Do this | See this |\n| **Chvostek’s** | Tap the *facial nerve* | The face twitches |\n| **Trousseau’s** | Inflate a *cuff on the arm* | The hand goes into spasm |"
    ],
    "1": [
      "==Calcium balance = *three hormones* acting on *three organs*.==",
      "### 1. The three organs\n| Organ | Its job |\n| **Gut** | It *absorbs* calcium from food |\n| **Bone** | It *stores* almost all of it, and can release it or take it up |\n| **Kidney** | It decides how much is *lost* |\nThe skin and liver also help, because they help to make vitamin D.",
      "### 2. The three hormones\n| Hormone | From | Blood calcium |\n| **Parathyroid hormone** | Chief cells of the parathyroid glands | *Raises* it. The main one. |\n| Active **vitamin D** (1,25-dihydroxycholecalciferol) | | *Raises* it, chiefly by the gut |\n| **Calcitonin** | Parafollicular cells of the thyroid | *Lowers* it |",
      "### 3. Absorbing and keeping\n- The gut absorbs it mostly by *active* transport, with vitamin D.\n- **Phosphate** and **oxalate** in some foods bind calcium and *reduce* absorption.\n- The kidney takes back most of the filtered calcium. Phosphate, its partner in bone, is handled beside it."
    ],
    "2": [
      "==Bone is *living* tissue. It is broken down and rebuilt *all the time*.== So it can repair itself, change shape under load and store calcium.",
      "### 1. What it is made of\n@@ Type 1 collagen | It *bends*\n@@ **Hydroxyapatite** | Crystals of calcium and phosphate. It is *hard*.\nIt is like reinforced concrete.",
      "### 2. The three cells\n| Cell | Job |\n| **Osteoblasts** | They *build*. They secrete collagen, which then hardens. *Alkaline phosphatase* in blood shows how active they are. |\n| **Osteoclasts** | They *break down*. They dissolve the mineral, digest the matrix and release calcium. |\n| **Osteocytes** | Osteoblasts buried in bone. They line its huge inner surface, and move calcium out fast. |",
      "### 3. More about bone\n- In children, building is faster. Bones grow *longer* at the growth plates and *wider* under the periosteum.\n- Bone also takes up lead, fluoride and some drugs.",
      "### 4. What fails, and the disease\n| What fails | Disease |\n| **Osteoclasts** | **Osteopetrosis**, dense but brittle |\n| **The whole matrix is lost** | **Osteoporosis** |\n| **Hardening with mineral**, usually no vitamin D | **Rickets** in children, **osteomalacia** in adults. Soft bones. |"
    ],
    "3": [
      "==**Vitamin D** is more like a *hormone*, because the body can make it. It must be changed *twice* to work.==",
      "### 1. From sunlight to active hormone\n>> **Skin** :: Ultraviolet light turns 7-dehydrocholesterol into previtamin D, then **cholecalciferol** (D₃) || **Food** :: D₃, or D₂ from plants\n>> **Liver** :: + hydroxyl = **25-hydroxycholecalciferol**, the main form in blood\n>> **Kidney** :: + hydroxyl = **1,25-dihydroxycholecalciferol**, *active*",
      "### 2. The kidney step is the one controlled\n@@ Calcium low | *Parathyroid hormone* switches it on\n@@ Calcium plentiful | The kidney makes an *inactive* form (24,25-dihydroxycholecalciferol)",
      "### 3. What it does\nIt raises blood calcium *and* phosphate, to give bones their minerals.\n- *Gut:* more is absorbed. This is its chief effect.\n- *Kidney:* more calcium is taken back.\n- *Bone:* both are released.",
      "### 4. Without it\n@@ Children | **Rickets**. Soft, bent bones.\n@@ Adults | **Osteomalacia**. Soft, painful bones.\n!! **Kidney failure** also causes this, because the kidney makes the active form."
    ],
    "4": [
      "==**Parathyroid hormone** (PTH) is the main defence against *low* calcium. It *raises calcium* and *lowers phosphate*.== Four glands, as small as rice grains, lie behind the thyroid at its upper and lower poles. They sense calcium directly.",
      "### 1. Three places where it works\n| Place | Effect |\n| **Bone** | Osteoclasts release calcium and phosphate |\n| **Kidney** | More calcium taken back. *More phosphate lost*. |\n| **Kidney enzyme → gut** | Active vitamin D is made. The gut absorbs more calcium. |\n!! Losing phosphate helps. Too much would *join calcium* and take it out of solution.",
      "### 2. Too little or too much?\n| | Too little PTH | Too much PTH |\n| **Cause** | Damage, often in *thyroid surgery* | A parathyroid *tumour* |\n| **Calcium** | Falls | Rises |\n| **Result** | **Tetany** | Kidney stones, calcium in tissues, bone cysts, raised alkaline phosphatase, weak and slow |\n| **Why** | | Bone is broken down faster than it is built. The kidney loses a lot of calcium and phosphate. |\n| **Treatment** | PTH, or large doses of vitamin D | |"
    ],
    "5": [
      "==**Calcitonin** *lowers* blood calcium. It is the *opposite* of PTH.== The parafollicular (C) cells of the thyroid make it.",
      "### 1. How it works\n>> Calcitonin\n>> Osteoclasts are suppressed :: Less calcium leaves bone || The kidney loses more calcium\n>> Blood calcium falls",
      "### 2. How important is it?\n- In humans its everyday role is *small*, compared with PTH and vitamin D.\n- People with no thyroid still have *normal* calcium.\n- Its effect shows more when calcium rises *sharply*.",
      "### 3. Its use\nAn injection or nasal spray in **osteoporosis** slows bone breakdown. Bone mass goes up a little."
    ]
  }
};
