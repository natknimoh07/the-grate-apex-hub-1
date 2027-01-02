// The easy-reading text of this topic (Settings → Easy reading, data/easy-reading/index.ts): lesson id → section index → paragraphs.
// The notes everyone else reads are in data/teaching/. Line syntax: data/lesson-marks.ts. Written with scripts/reading/apply.mjs.
import type { Teaching } from '@/data/teaching/types';

// Keyed by lesson id → section index. Renumbered on 2026-11-10 when sections
// from the 2026 deck were inserted (see topics/free-radicals-and-oxygen-toxicity/lessons.ts).
export const teaching: Teaching = {
  "free-radicals-and-oxygen-toxicity-1": {
    "0": [
      "==Oxygen keeps us alive, but it can also harm us.== When cells use oxygen for energy, a small part of it becomes highly reactive.",
      "### 1. The harm\n- These reactive forms are called **free radicals** and **reactive oxygen species**.\n- They can damage the molecules of the cell.\n- They also come from toxins, radiation, cigarette smoke, inflammation and many diseases.",
      "### 2. The balance\n:: Normal | **Antioxidants** neutralise free radicals before they do much harm. | The body repairs the damage that does occur.\n:: Upset | Antioxidants are lacking, *or* radicals are made faster than they can be neutralised.",
      "### 3. Linked to many conditions\n- Ageing itself\n- Cancer\n- Heart and blood vessel disease\n- Arthritis\n- Weakened immunity\n- Brain diseases, such as Alzheimer’s and Parkinson’s\n!! Some researchers believe free radicals play a part in almost *every* disease."
    ],
    "1": [
      "==A **free radical** is an atom or molecule that can exist on its own and has one or more **unpaired electrons**, usually in its outermost orbital.== In stable molecules, electrons are in pairs.",
      "### 1. Why it is dangerous\nIt tries to become stable. It grabs an electron from another molecule, or gives its spare one away.\n>> A radical meets a stable molecule\n>> It takes an electron\n>> That molecule is now a radical\n>> It attacks the next molecule :: A **chain reaction**\nWhen two radicals meet, both are neutralised. But radicals are rare, so they usually meet stable molecules. ==One single radical can therefore cause a cascade of damage.==",
      "### 2. Words to know\n@@ Reactive oxygen species (ROS) | Radicals from oxygen, *plus* some reactive molecules that are not radicals, such as hydrogen peroxide and hypochlorous acid\n@@ Oxidative stress | The state in which these oxidising species damage tissues\n@@ Oxygen toxicity | The overall harmful effect of oxygen-derived species on cells\n@@ Reactive species | The general term. Nitrogen, chlorine, bromine, iron and sulphur form them too.\nROS are short-lived. In small amounts they are normal by-products and even serve as signals. Under stress they can rise sharply.",
      "### 3. Radical or not?\n| | Radicals | Non-radicals |\n| **Unpaired electron** | Yes | No |\n| **Start chain reactions on their own?** | Yes | No |\n| **Examples** | Superoxide, hydroxyl radical | Hydrogen peroxide, peroxynitrite |\n| **Danger** | They attack the nearest molecules | They oxidise molecules directly, or break down into radicals |\n!! Every oxygen radical is a ROS. But many ROS are *not* radicals."
    ],
    "2": [
      "==Free radicals come from *inside* and *outside* the body. In most cells the **respiratory chain** is the biggest source.==",
      "### 1. Where in the cell\nMitochondria, peroxisomes, endoplasmic reticulum, cytoplasm, lysosomes and nucleus.",
      "### 2. Sources inside the body\n| Source | How |\n| **Mitochondria** | A few electrons slip out at **complexes I and III**. Oxygen picks them up and becomes superoxide. |\n| **Phagocytes** | These white blood cells make radicals on purpose to kill microbes, with **NADPH oxidase** in their membrane |\n| **Xanthine oxidase** | An enzyme in the cytoplasm |\n| **Cytochrome P450** | In the endoplasmic reticulum, as it processes drugs |\n| **Nitric oxide synthase** | It makes nitric oxide |\n| **Peroxisomes** | Hydrogen peroxide is a normal by-product when they break down fatty acids |\n| **Free iron and copper** | They catalyse radical formation |\n| **Arachidonic acid** | Its metabolism makes radicals |\nProduction rises with exercise, inflammation, and when blood flow returns to oxygen-starved tissue.",
      "### 3. Sources outside the body\n- Cigarette smoke, air pollutants, mineral dusts and ozone\n- **Ionising radiation**, which splits water molecules, and ultraviolet light\n- Many drugs, pesticides, anaesthetics and solvents\n- Some anticancer drugs, such as **adriamycin** and **methotrexate**, and the antibiotic **nitrofurantoin**. They act partly through free radicals.",
      "### 4. States that increase them\nPhysiological stress, fever, excess glucocorticoids and an overactive thyroid."
    ],
    "3": [
      "==Two situations make a sudden *burst* of free radicals: the return of blood flow, and phagocytes at work.==",
      "### 1. Ischaemia–reperfusion injury\nThis is damage when blood *returns* to a tissue, as when a blocked coronary artery is reopened.\n>> **No blood flow** :: ATP is broken down. Hypoxanthine and xanthine build up. || **At the same time** :: The enzyme that handles them becomes **xanthine oxidase**. Antioxidant enzymes are used up.\n>> (blood returns) Oxygen floods in\n>> Xanthine oxidase makes a burst of **superoxide**\n>> Damage, because the defences are weak\n!! Much of the damage happens at the moment the blood supply is *restored*.",
      "### 2. The respiratory burst\n>> Neutrophils and macrophages engulf bacteria\n>> They suddenly use a lot of oxygen :: *Not* for energy\n>> Most of it becomes superoxide and other reactive species\n>> The bacteria are killed\nIt is a vital defence. But in inflammation the radicals can also damage our own tissues."
    ],
    "4": [
      "==The body also makes free radicals *on purpose*, as **weapons** and **messengers**.== The study of these useful roles is called **redox biology**. What matters is how much is made, where, and for how long.",
      "### 1. As weapons\n>> Neutrophils engulf bacteria\n>> (**NADPH oxidase**) Superoxide\n>> Hydrogen peroxide\n>> (**myeloperoxidase**) **Hypochlorous acid** :: The same chemical as household bleach. It kills the microbes.\n!! In **chronic granulomatous disease**, people inherit a faulty NADPH oxidase. They have repeated serious infections.",
      "### 2. As messengers\n:: Hydrogen peroxide | It is fairly stable and crosses membranes. | It oxidises certain **cysteine** groups on signalling proteins. | This switches them on or off, much as phosphate does.\n:: Nitric oxide | The lining of blood vessels makes it. | It relaxes the smooth muscle and widens the vessel. | It helps to control blood pressure and flow.",
      "### 3. The dose decides\n@@ A little hydrogen peroxide | Growth and survival pathways, such as **MAPK** signalling, are switched on\n@@ A lot | The cell is pushed into **apoptosis**\nSo antioxidants aim for *balance*. Removing every reactive species would also silence these useful signals."
    ]
  },
  "free-radicals-and-oxygen-toxicity-2": {
    "0": [
      "==A radical appears when a *pair* of electrons is broken, so one is left alone.== Electrons are normally paired, in a bond between two atoms or as a lone pair on one atom.",
      "### 1. Way 1: one electron is added or removed\n:: It loses an electron | One is left unpaired. | The charge is positive. | It is a **radical cation**.\n:: It gains an electron | The extra one is unpaired. | The charge is negative. | It is a **radical anion**. | **Superoxide** is the best known.",
      "### 2. Way 2: a bond splits evenly (**homolytic fission**)\n>> A covalent bond :: Two electrons shared by two atoms\n>> Each atom takes one\n>> *Both* pieces are radicals\n**Example:** Ionising radiation, such as X-rays, splits water into a hydrogen atom and a **hydroxyl radical**. This is one reason why radiation damages tissue.",
      "### 3. The hydroxyl radical\nIt has **nine** electrons: four pairs and one left over. It has no overall charge."
    ],
    "1": [
      "==What a radical does depends on what it *meets*.==",
      "### 1. It meets another radical\nTheir unpaired electrons join, and a stable molecule forms.\n- **Superoxide + nitric oxide → peroxynitrite.** It is not a radical, but it is very damaging.\n- **Superoxide + superoxide → hydrogen peroxide + oxygen.** This is **dismutation**. It happens by itself, but **superoxide dismutase** makes it much faster.",
      "### 2. It meets a normal molecule\nThis is more usual. It starts a chain reaction.\n| What is attacked | Result |\n| **Fats** in membranes or lipoproteins | **Lipid peroxidation**, which damages membranes and contributes to atherosclerosis |\n| **DNA** | Mutations |",
      "### 3. Four ways it can react\nEvery one leaves a radical behind.\n| Way | Example |\n| **It joins on.** The combined product has the unpaired electron. | Hydroxyl radical joins **guanine** in DNA |\n| **It gives its electron away**, as a *reducing* agent | The other molecule becomes the radical |\n| **It takes one electron**, as an *oxidising* agent | Hydroxyl radical turns the drug **promethazine** into a radical cation |\n| **It pulls a hydrogen atom off a carbon** | This is how lipid peroxidation starts |"
    ],
    "2": [
      "==Many reactive species matter. Some are radicals and some are not.==",
      "### 1. The radicals\n| Name | Symbol | What to know |\n| **Superoxide** | O₂·⁻ | Oxygen with one extra electron |\n| **Hydroxyl** | ·OH | The *most* reactive |\n| **Peroxyl** | ROO· | A carbon radical, such as one in a fatty acid, plus oxygen. It spreads lipid peroxidation. |\n| **Alkoxyl** | RO· | Forms during lipid peroxidation |\n| **Thiyl** | RS· | Forms on sulphur-containing molecules |\n| **Nitric oxide** | NO· | A signalling molecule. With superoxide it makes peroxynitrite. |\n| **Trichloromethyl** | CCl₃· | Made when the liver metabolises **carbon tetrachloride**. This is why that solvent damages the liver. |",
      "### 2. Not radicals\n| Name | Symbol | What to know |\n| **Hydrogen peroxide** | H₂O₂ | No unpaired electrons |\n| **Hypochlorous acid** | HOCl | The active ingredient of bleach. Neutrophils make it to kill microbes. |\n| **Singlet oxygen** | ¹O₂ | An energised form of oxygen |\n| **Peroxynitrite** | ONOO⁻ | From nitric oxide and superoxide |"
    ],
    "3": [
      "==Four species are the most important: **superoxide, hydrogen peroxide, singlet oxygen and the hydroxyl radical**.==",
      "### 1. Compare the four\n| Species | How it forms | How dangerous |\n| **Superoxide** | Oxygen gains one electron, mainly from leaks in mitochondria | Not very damaging itself. It is central because the others form from it. |\n| **Hydrogen peroxide** | Two superoxides and hydrogen ions | Not a radical, and not very reactive. It crosses membranes easily. With **iron or copper** it becomes the hydroxyl radical. |\n| **Singlet oxygen** | Energy from light, certain enzymes, or the respiratory burst | Light damage to the skin and lens, breakdown of red cells in **G6PD deficiency**, and cancer |\n| **Hydroxyl radical** | From hydrogen peroxide | The *most* dangerous. It reacts instantly with lipids, proteins and DNA, right where it is formed. |",
      "### 2. Two more details\n- **Hydrogen peroxide is harmful at low levels**, around **ten micromolar**. It passes so freely that it can reach iron anywhere in the cell.\n- **The perhydroxyl radical** is superoxide with a proton. It is the simplest member of the peroxyl family. Only a tiny part of superoxide is in this form. But it has no charge, so it enters membranes easily and can start lipid peroxidation."
    ],
    "4": [
      "==Oxygen needs **four electrons** to become water. Adding them *one at a time* makes reactive species.==",
      "### 1. One electron at a time\n>> Oxygen\n>> (1 electron) **Superoxide**\n>> (2 electrons) **Hydrogen peroxide**\n>> (3 electrons) **Hydroxyl radical**\n>> (4 electrons) **Water**\nIn mitochondria, **cytochrome oxidase** safely adds all four together. But a few always escape, so wherever there is life, there are oxidants.",
      "### 2. The Fenton reaction\n>> Fe²⁺ + hydrogen peroxide\n>> **Hydroxyl radical** + hydroxide ion + Fe³⁺\nIron gives one electron to hydrogen peroxide, which splits.",
      "### 3. The Haber–Weiss reaction\n>> Superoxide + hydrogen peroxide\n>> Oxygen + **hydroxyl radical** + hydroxide ion\nIt is very slow alone. Iron catalyses it. Superoxide turns Fe³⁺ back into Fe²⁺, which can do the Fenton reaction again.",
      "### 4. Copper does the same\nCuprous copper reacts with hydrogen peroxide and becomes cupric copper. Superoxide changes it back.\n!! The metal is used again and again. So a *trace* of free iron or copper is dangerous. This is why the body keeps iron tightly bound to proteins."
    ],
    "5": [
      "==**Nitric oxide** is a small gas that the body makes on purpose. With superoxide it becomes dangerous.==",
      "### 1. How it is made\n>> **Arginine**\n>> (**nitric oxide synthase**) **Nitric oxide** || Citrulline",
      "### 2. Three forms of the enzyme\n@@ In neurons | Nerve cells\n@@ In the endothelium | The lining of blood vessels\n@@ Inducible | Immune cells switch it on in inflammation. It can make *very large* amounts.",
      "### 3. What it does\nIt dissolves in both water and fat, so it passes freely into nearby cells.\n>> Nitric oxide enters smooth muscle\n>> (activates) **Guanylate cyclase**\n>> **Cyclic GMP**\n>> The muscle relaxes and the vessel widens\nIt can also attach to proteins and change their activity. This is **nitrosylation**, part of the redox regulation of the cell.",
      "### 4. The danger\nIn inflamed tissue, nitric oxide and superoxide are made in the same place. They react extremely fast.\n>> Nitric oxide + superoxide\n>> **Peroxynitrite** :: Not a radical, but a strong oxidant that crosses membranes\n>> (picks up a proton) Peroxynitrous acid || Further toxic products :: With carbon dioxide\n>> Peroxynitrous acid falls apart\n>> **Hydroxyl radical** + nitrogen dioxide :: No iron is needed",
      "### 5. The second cost\nThat nitric oxide can no longer relax the vessels. ==In **atherosclerosis** and **diabetes**, vessels lose nitric oxide *and* gain a damaging oxidant.== This helps to explain why the endothelium stops working properly."
    ]
  },
  "free-radicals-and-oxygen-toxicity-3": {
    "0": [
      "==Free radicals are also called **oxidants**, because they take electrons from other molecules.==",
      "### 1. What they damage\n| Target | Damage |\n| **Lipids**, especially polyunsaturated fatty acids in membranes | **Lipid peroxidation** damages the membranes of the cell and its organelles |\n| **Proteins** | They cross-link or break. Cysteine and methionine are oxidised. Enzymes and receptors may stop working. |\n| **DNA** | Strands break and bases change, which causes mutations |\n| **Cell molecules in general** | Some reactive products of foreign chemicals bind to them covalently |\n| **Calcium control** | Damaged membranes and pumps let calcium flood in. It activates destructive enzymes. |\n!! Proteins and DNA are generally *less* vulnerable than polyunsaturated fatty acids.",
      "### 2. What happens to the cell?\n:: Severe damage | The cell dies and is cleared away.\n:: Less severe | The cell survives. | But it has leaky membranes, altered function, or mutations that may lead to **cancer**.",
      "### 3. They also act as signals\nROS can switch on transcription factors such as **NF-κB**. This controls genes for immunity, inflammation, cell death and cell division. It may link ROS to many diseases."
    ],
    "1": [
      "==**Lipid peroxidation** is the oxidative breakdown of fats with carbon–carbon double bonds.== The most vulnerable are the **polyunsaturated fatty acids (PUFAs)** in membranes.",
      "### 1. Why PUFAs?\nA –CH₂– group sits *between two double bonds*. A double bond weakens the carbon–hydrogen bonds next to it. So these hydrogens are very easy to remove.",
      "### 2. The three stages\n>> **1. Initiation** :: A radical removes a hydrogen. A **carbon radical** is left in the fatty acid.\n>> **2. Propagation** :: It reacts with oxygen to form a **peroxyl radical**. This takes a hydrogen from the next fatty acid. A **lipid peroxide** and a new carbon radical form, and it repeats.\n>> **3. Termination** :: Two radicals meet and form a stable product\n==One radical can damage many fatty acids, spreading through the membrane.==",
      "### 3. What it does to the cell\n>> Lipid peroxides build up\n>> The membrane becomes leaky to ions\n>> Calcium floods in and the pH changes",
      "### 4. What stops it\n**Vitamin E** (a tocopherol) gives an electron to the peroxyl radical and breaks the cycle.",
      "### 5. Side reactions\n- **Conjugated dienes:** The double bonds shift so that they alternate with single bonds. They absorb ultraviolet light, so the laboratory uses them to detect *early* peroxidation.\n- **Other targets:** Peroxyl radicals can oxidise cholesterol and damage membrane proteins.\n- **Singlet oxygen:** Two peroxyl radicals can react and release it. It attacks more lipids.\n- **Cyclic peroxides:** A peroxyl radical may attack a double bond in its own chain. The ring that forms breaks down into products such as malondialdehyde.",
      "### 6. Why it matters in medicine\n- It is used as a *measure* of oxidative stress.\n- **Malondialdehyde** can attach to DNA bases and cause mutations that may lead to cancer.\n- It explains some side effects, such as the breakdown of red cells sometimes seen in newborns having phototherapy."
    ],
    "2": [
      "==Proteins do most of the cell’s work, so damage to them has wide effects. The **sulphur** amino acids are the easiest to oxidise.==",
      "### 1. Cysteine and methionine\n| | Cysteine | Methionine |\n| **Sulphur group** | **Thiol**, sulphur with a hydrogen | **Thioether** |\n| **Becomes** | A **disulphide bridge** with another sulphur | **Methionine sulphoxide** |\n| **Caused by** | It loses its hydrogen easily | Hydroxyl radical, singlet oxygen, hypochlorous acid, peroxynitrite |\n| **Result** | Many enzymes need a free thiol in the active site, so they switch off | It can be *undone*, by **methionine sulphoxide reductases** |\n!! Methionine on the surface of a protein can be a **sacrificial shield**. It absorbs oxidants, and is then repaired.",
      "### 2. Indirect damage\n- **Aldehydes** from lipid peroxidation, such as malondialdehyde and **4-hydroxynonenal**, attach to lysine and cysteine.\n- **Glycation:** High glucose lets sugars attach to proteins without an enzyme. Oxidation often follows.\n- Damaged proteins may unfold, break into pieces or stick together (**aggregates**).",
      "### 3. The result is lost function\n@@ Receptors | They fail to recognise their signals\n@@ Enzymes | They stop catalysing\n@@ Antibodies | They lose their grip on antigens\n@@ Transport and structural proteins | They stop doing their jobs\nOxidised proteins are raised in many diseases, including cancer. Protein aggregates are a feature of neurodegenerative disease."
    ],
    "3": [
      "==Damage to **DNA** is serious, because it can be passed to *every* daughter cell.==",
      "### 1. What happens\n| Damage | Result |\n| **Guanine** becomes **8-hydroxyguanine** | It pairs with the wrong base when DNA is copied, which causes mutations |\n| The ring of guanine opens | DNA copying is blocked altogether |\n| The strands break | |\nThis happens when hydroxyl radicals form close to DNA.",
      "### 2. An unexpected route\nIn one study, **estradiol** metabolites (catechol oestrogens) were oxidised with **copper**. Reactive species formed and damaged the DNA. The cause was possibly singlet oxygen, or a species bound near the DNA, and not free hydroxyl radicals. This suggests one way in which hormones might contribute to cancer.",
      "### 3. How much does one damaged base matter?\nIt depends on three things.\n1. *How many* there are.\n2. *Where* they lie. An essential gene or its control region matters far more than unused DNA.\n3. *How quickly* the cell repairs them.",
      "!! Guanine is the most easily oxidised of the four bases. So **8-hydroxydeoxyguanosine** is the most widely used marker of oxidative DNA damage."
    ],
    "4": [
      "==Cells repair most DNA damage. But oxidative stress also attacks the *repair system itself*.==",
      "### 1. How repair is harmed\n- **Polymerases and repair enzymes** are proteins. They can be oxidised and lose activity.\n- A damaged polymerase makes more copying errors.\n- **Calcium** rises and switches on **nucleases**, which cut DNA.",
      "### 2. One damaged base, many endings\nCytosine loses its amino group and becomes **uracil**. Uracil pairs with adenine instead of guanine.\n| What happens next | Result |\n| **Base excision repair** or **mismatch repair** works | Perfect repair |\n| The DNA is copied *before* repair | One daughter cell has a changed base pair, a **mutation** |\n| A **glycosylase** removes uracil, but the gap is filled carelessly | Any base may be inserted |\n| Cuts are close together on *both* strands | The chromosome **breaks** |\n| **Mismatch repair misfires**. It removes a long stretch, and error-prone polymerases fill it. | A *cluster* of new mutations |",
      "### 3. Types of damage and their causes\n| Cause | Damage |\n| Copying errors and deamination | Point mutations |\n| Slipping polymerases | Changed repeated sequences |\n| Heat | Purines are removed |\n| Alkylating chemicals | Methyl groups are added |\n| Ultraviolet light | Neighbouring thymines join into **dimers** |\n| X-rays | The strands break |",
      "### 4. Double-strand breaks are the most dangerous\n:: Join the ends directly | Some sequence may be lost.\n:: Copy the sister chromosome | It has the matching sequence, so this is *accurate*."
    ],
    "5": [
      "==In **atherosclerosis**, fatty plaques build up in artery walls. **Oxidised LDL** is the key.== Low-density lipoprotein (LDL) carries cholesterol in the blood.",
      "### 1. How a plaque starts\n>> LDL enters the artery wall\n>> (free radicals oxidise its lipids) **Oxidised LDL** :: Far more harmful than normal LDL\n>> (**scavenger receptors**) Macrophages take it up\n>> They fill with cholesterol ester droplets\n>> **Foam cells** :: The hallmark of early plaques\n!! Scavenger receptors are *not* switched off when the cell is full. The normal LDL receptor is.",
      "### 2. What else oxidised LDL does\n- It attracts more **monocytes and T cells**, and stops macrophages from leaving.\n- It is toxic to cells.\n- It makes LDL clump together, so even more is taken up.\n- It makes the lining cells produce signals that attract white cells, and **adhesion molecules** that trap them.\n- It makes **tissue factor**, which promotes clotting.\n- It makes coronary arteries less able to dilate.\n- It causes an immune response against itself.\n==Together these help a plaque to grow and become *unstable*.== So oxidation of LDL is thought to be a key step in heart disease."
    ]
  },
  "free-radicals-and-oxygen-toxicity-4": {
    "0": [
      "==An **antioxidant** gives an electron to a free radical and neutralises it, without becoming a *damaging* radical itself.== Some are made by the body, and others come from the diet.",
      "### 1. What makes a good antioxidant\n- After it gives its electron it is a radical, but a *weak* one that does not attack others.\n- It is quickly repaired by another antioxidant or an enzyme, so it can be reused.\n- In the end it breaks down into harmless products.",
      "### 2. The balance\n>> More radicals || Fewer antioxidants\n>> The balance is upset\n>> **Oxidative stress**",
      "!! The **total antioxidant capacity** of blood can be measured. One way is to see how well serum stops lipid peroxidation in a standard test."
    ],
    "1": [
      "==Antioxidants protect the body in several different ways.==",
      "### 1. Four ways\n| Type | How it works | Example |\n| **Chain-breaking** | It stops a chain that has already started | **Vitamin E** (α-tocopherol) in the fatty interior of membranes gives an electron to peroxyl radicals |\n| **Reducing** | It turns reactive species back into harmless forms | **Glutathione**, a small sulphur peptide, inside cells |\n| **Removing the starters** | It takes away radicals before they begin a chain | **Superoxide dismutase**, in the watery parts of the cell |\n| **Preventive** | It binds metals tightly, so the Fenton reaction cannot happen | See below |",
      "### 2. What binds the metals\n@@ Iron | Transferrin, lactoferrin and ferritin\n@@ Copper | Caeruloplasmin and albumin",
      "### 3. Where they work\nSome work mainly *outside* cells, in the blood: transferrin, caeruloplasmin, haptoglobin and haemopexin. Others work both inside and outside."
    ],
    "2": [
      "==The body defends itself at *every step*, from stopping reactive species forming to repairing the damage.==",
      "### 1. The layers of defence\n| Step | How |\n| **1. Limit contact with oxygen** | **Stem cells** sit in niches with little oxygen, which protects their DNA. Food is packed under nitrogen, in a vacuum or in wax, so fats do not go rancid. |\n| **2. Control formation** | Electron carriers are packed into large complexes, so electrons do not escape. **Uncoupling proteins** let protons leak back, which eases the pressure. |\n| **3. Remove what forms** | **Superoxide dismutase** and **catalase**. One enzyme molecule destroys a huge number. |\n| **4. Hide the metals** | **Transferrin, albumin and metallothionein** bind iron, copper and haem. Stored iron is kept away from where hydrogen peroxide is made (**compartmentalisation**). |\n| **5. Absorb energy** | Carotenoids, such as **lycopene and lutein**, take the extra energy of singlet oxygen and release it as heat |\n| **6. Sacrifice** | **Glutathione, vitamin E and vitamin C** react first, so more important molecules are spared |\n| **7. Shield** | **Chaperones** and DNA-binding proteins protect large molecules |",
      "### 2. Mild stress makes us stronger\n>> Nitrated fatty acids, or a little 4-hydroxynonenal\n>> (activate) **Nrf2** :: A transcription factor\n>> Genes for antioxidant and detoxifying enzymes are switched on\n>> Stronger defences\nThis is part of the reason why regular **exercise** gives muscles stronger defences.",
      "### 3. No defence is perfect\nSome reactive species are needed for signals, and making antioxidants costs energy. So a little damage always gets through.\n!! **Even an antioxidant can cause harm.** In the laboratory, **β-carotene** slows lipid peroxidation when oxygen is scarce, but *not* when it is plentiful. The lecture asks you to think how it might act as a **pro-oxidant** at high oxygen tension."
    ],
    "3": [
      "==Three enzymes work in sequence: **superoxide dismutase, catalase and glutathione peroxidase**.==",
      "### 1. The sequence\n>> Superoxide\n>> (**superoxide dismutase**, SOD) Hydrogen peroxide + oxygen\n>> (**catalase** or **glutathione peroxidase**) Water\nThe hydrogen peroxide must be removed *before* it makes hydroxyl radicals.",
      "### 2. The three enzymes\n| Enzyme | Where | Needs |\n| **SOD** | Mitochondria (manganese form), cytoplasm (copper and zinc form), and outside cells | Copper, zinc, manganese |\n| **Catalase** | Plenty in liver, kidney, blood and bone marrow. It gives water *and oxygen*. | |\n| **Glutathione peroxidase** | Cytoplasm and mitochondria, and important in red cells. It also removes **lipid peroxides**. | **Selenium**, as selenocysteine. Reduced glutathione gives the electrons. |\n!! A diet without these trace minerals weakens the defences.",
      "### 3. Three more that complete the system\n- **Glutathione reductase** turns oxidised glutathione back into reduced glutathione, with **NADPH**.\n- **Peroxiredoxins** destroy hydrogen peroxide with thiol groups. **Thioredoxin** keeps them working.\n- **Thioredoxin reductase** restores thioredoxin, also with **NADPH**.\n==So in the end, **NADPH** is the fuel of the antioxidant enzymes.=="
    ],
    "4": [
      "==Red cells are at special risk. They are full of **iron** and **oxygen**.==",
      "### 1. The problem\n>> Oxyhaemoglobin sometimes lets its oxygen go as **superoxide**\n>> **Methaemoglobin** :: Ferric iron, which cannot carry oxygen || Superoxide\n>> (**methaemoglobin reductase**, with NADH) Haemoglobin works again || Hydrogen peroxide :: Made by superoxide dismutase",
      "### 2. Three ways to remove hydrogen peroxide\n- Catalase\n- Glutathione peroxidase, which takes electrons from reduced glutathione\n- Peroxiredoxins",
      "### 3. Where the NADPH comes from\nRed cells have *no mitochondria*. Their only source of NADPH is the **pentose phosphate pathway**.\n>> **Glucose 6-phosphate dehydrogenase (G6PD)** :: The first enzyme of the pathway\n>> **NADPH**\n>> (glutathione reductase) **Reduced glutathione** || Peroxiredoxins keep working\n>> Hydrogen peroxide is removed\nReduced glutathione also keeps the thiol groups of proteins reduced. It reactivates enzymes that oxidation has switched off.",
      "### 4. G6PD deficiency\n>> Not enough NADPH, so glutathione stays oxidised :: Normally they cope\n>> (certain **antimalarial or sulfa drugs**, or **fava beans**) Oxidant stress rises\n>> Hydrogen peroxide and other oxidants build up, and haemoglobin is damaged\n>> Red cells burst :: **Haemolytic anaemia**"
    ],
    "5": [
      "==Several vitamins are antioxidants. Whether they dissolve in **fat** or **water** decides where they work.==",
      "### 1. The vitamins\n| Vitamin | Dissolves in | What it does |\n| **E** (α-tocopherol) | Fat | It sits in membranes and lipoproteins. It breaks lipid peroxidation and scavenges several radicals. It is the *most important* in membranes. |\n| **β-Carotene**, the precursor of vitamin A | Fat | It scavenges radicals and singlet oxygen, protects vitamin A from oxidation, and can bind transition metals |\n| **C** (ascorbic acid) | Water | It works in the fluid inside and outside cells. It scavenges superoxide, its protonated form, peroxyl and hydroxyl radicals, and hydrogen peroxide. It also neutralises the oxidants from neutrophils. |\n!! Vitamin C gives vitamin E an electron and makes it work again. The vitamins are a *team*.",
      "### 2. Other natural antioxidants\nGlutathione, **coenzyme Q10**, uric acid and albumin.",
      "### 3. Drugs that help\n@@ Allopurinol | It inhibits **xanthine oxidase**\n@@ Certain drugs | They reduce the activity of **NADPH oxidase**\n@@ Deferoxamine | An **iron chelator**. Iron can no longer catalyse radical formation.",
      "### 4. Why we must eat vitamin C\nMost animals make it from glucose. Humans, other primates and guinea pigs lack the last enzyme, **L-gulonolactone oxidase**.\n**Good sources:** Oranges, lemons, guava, berries, mango, broccoli and peppers."
    ],
    "6": [
      "==**Vitamin E** is the main defence of membranes, because of *where it sits* and *how fast it reacts*.==",
      "### 1. How it works\n- Its long fatty tail anchors it in the membrane.\n- Its reactive ring, with an –OH group, lies near the surface.\n- It gives a hydrogen atom to a lipid peroxyl radical, which becomes a hydroperoxide. The chain stops.\n- It reacts about **ten thousand** times faster than fatty acids do. So a small amount protects very many.",
      "### 2. What happens to vitamin E after that?\nIt becomes a stable, unreactive radical, because its unpaired electron is spread over the ring. It must be restored.\n@@ By vitamin C | At the watery surface of the membrane\n@@ By ubiquinol | The reduced form of coenzyme Q, inside the membrane\n@@ If not restored | It may join another radical. When other antioxidants are scarce, it may even attack lipids.",
      "### 3. The relay of electrons\n>> **NADPH**, from glucose\n>> **Glutathione**\n>> **Vitamin C** :: After it helps, it is dehydroascorbate. Glutathione restores it.\n>> **Vitamin E**\n>> The lipid radical is neutralised\n!! A shortage of any *one* link weakens the whole chain.",
      "### 4. Two enzymes clear the lipid hydroperoxides\n:: Glutathione peroxidase 4 | It works on them *while they are still in the membrane*. | It turns them into harmless alcohols.\n:: Paraoxonase 1 | It is carried on **HDL** in the blood. | It breaks them down, so LDL is less oxidised.",
      "### 5. When glutathione peroxidase 4 is blocked\n>> Blocked, for example by the experimental compound **RSL3**\n>> Iron turns hydroperoxides into alkoxyl radicals\n>> Peroxidation starts again\n>> The cell dies by **ferroptosis** :: An iron-dependent cell death"
    ],
    "7": [
      "==Antioxidants are found widely in **food**, and also as supplements.==",
      "### 1. Supplements\nVitamins A, C and E, sulphur-containing amino acids and glutathione, and the minerals selenium and zinc.",
      "### 2. Food\n| Food | Gives |\n| **Green and yellow vegetables**, such as carrots, spinach and broccoli, and **grapes, berries, tea, garlic and turmeric** | They are particularly rich |\n| **Red meat, liver and kidney** | Minerals such as selenium and zinc |",
      "### 3. Phytochemicals: plant antioxidants that are not vitamins\n:: Carotenoids | Yellow and orange pigments. | In carrots, tomatoes, mangoes and leafy greens.\n:: Flavonoids | A large group of **polyphenols**. | In berries, apples, green tea, red grapes and chocolate.",
      "### 4. How plant polyphenols work\n| Compound | From | Action |\n| **Catechins** | Green tea | They bind metal ions |\n| **Resveratrol** | Grapes | It switches on **Nrf2**, which raises the cell’s own antioxidant enzymes |\n| **Curcumin** | Turmeric | It switches on Nrf2, and also damps down **NF-κB**, which drives inflammation |\n| **Quercetin** | | It damps down NF-κB |\n!! The practical advice is simple: eat plenty of fresh fruit and vegetables. They also supply the selenium and zinc that the enzymes need."
    ]
  },
  "free-radicals-and-oxygen-toxicity-5": {
    "0": [
      "==When free radicals overwhelm the defences, **oxidative stress** damages proteins, lipids and DNA.==",
      "### 1. What happens to cells\n>> Oxidative stress\n>> **Necrosis** :: The cell bursts || **Apoptosis** :: Programmed cell death\n>> Over time :: Faster ageing, and more risk of cancer, atherosclerosis, Alzheimer’s disease and arthritis",
      "### 2. Diseases linked to free radicals\n- Cancer\n- Injury to the heart when its blood supply is restored\n- Tissue damage in shock\n- Hardening of the arteries\n- Rheumatoid arthritis\n- Acute lung injury\n- Diabetes, obesity and disorders of blood lipids",
      "### 3. Two examples\n:: Cancer | Radicals in the body may cause tumours much as ionising radiation does. | Some studies link high-fat diets to more deaths from certain cancers. | Lipid peroxidation is a possible reason.\n:: Atherosclerosis | Radical reactions of lipids in the artery wall may make **peroxides**. | They damage the lining, and plaques begin."
    ],
    "1": [
      "==Signs of oxidative stress do *not* prove that free radicals *caused* the disease.==",
      "### 1. Cause or consequence?\n- Almost any injury increases reactive species. So oxidative stress accompanies most, perhaps all, diseases.\n- In some, such as certain cancers, it is likely to be a *real cause*.\n- In most, it is a *consequence*. But once present, it makes the damage worse.",
      "### 2. Why injured tissue makes more\n| What happens | Effect |\n| Damaged cells and microbes release danger signals, **DAMPs and PAMPs** | Phagocytes come and pour out superoxide, hydrogen peroxide, nitric oxide, hypochlorous acid and peroxynitrite |\n| **Calcium** enters | It turns on **calpains** and nucleases, increases nitric oxide, and frees arachidonic acid for enzymes that make peroxides |\n| **Iron and copper** leave their safe stores | They catalyse the formation of hydroxyl and other radicals |\n| **Myoglobin and haemoglobin** escape from broken cells | They catalyse it too |\n| **Glutathione and vitamin C** are used up | The defences are weaker |\n| **Xanthine dehydrogenase** becomes xanthine oxidase | More radicals |\n| **Mitochondria** are damaged | They leak more electrons |",
      "!! Injury feeds oxidative stress, and oxidative stress feeds more injury."
    ],
    "2": [
      "==Cancer develops in **three stages**, and free radicals can help each one.==",
      "### 1. The three stages\n>> **1. Initiation** :: Radicals damage DNA. Mutations and chromosome breaks follow.\n>> **2. Promotion** :: Radicals activate chemicals that promote growth. The abnormal cell multiplies into a **premalignant** growth.\n>> **3. Progression** :: Cells become more abnormal, escape normal controls and need fewer growth signals. A clinical cancer forms.",
      "### 2. More about initiation\n- **Where the radicals come from:** Radiation, chemicals, inflammatory cells or ordinary respiration.\n- **Genes that drive division:** Proto-oncogenes become **oncogenes**.\n- **Genes that restrain it:** **Tumour suppressor genes** are inactivated.\n- At this early stage the immune system may still find the cell and remove it.",
      "### 3. Can antioxidants help?\n@@ In principle | They protect DNA, lipids and enzymes, and prevent initiation. Later they neutralise genotoxic agents and tumour promoters, and help to keep normal membranes and communication between cells.\n@@ The evidence | It is *mixed* for supplements. Most studies favour a diet rich in fruit and vegetables over high-dose supplements.",
      "### 4. Ionising radiation is a good model\n:: Direct | DNA absorbs the energy itself.\n:: Indirect | Radiation splits the water round DNA. | **Hydroxyl radicals** attack it.\n!! Initiation is an *irreversible* genetic change. It passes to every descendant of the cell."
    ],
    "3": [
      "==**p53** is the “guardian of the genome”. It can *lower* or *raise* reactive species to protect us.== It is a transcription factor that responds to DNA damage and other stresses.",
      "### 1. What p53 does\n| | Mild stress | Severe or long stress |\n| **Genes switched on** | Antioxidant enzymes, and DNA repair is helped | Genes that *raise* reactive species |\n| **Reactive species** | Fall | Surge |\n| **Result** | The cell recovers and grows normally | The cell cycle stops. The cell goes into **senescence** or **apoptosis**. |",
      "### 2. When p53 is faulty\nIt is mutated in about **half** of human cancers. Oxidation of its cysteines can also inactivate it.\n>> Neither response works\n>> Reactive species rise and DNA is damaged\n>> Mutations build up\n>> Nothing removes the abnormal cell",
      "### 3. Lung cancer: many pathways together\n>> Oxidants from *outside* :: Tobacco smoke, infections, exposure at work or at home || Oxidants from *inside* :: The respiratory chain, xanthine oxidase, cytochrome P450 and cyclooxygenase\n>> The defences are overwhelmed\n>> Proteins and lipids are damaged :: Including the proteins that repair DNA || **NF-κB and AP-1** are activated :: They switch on inflammatory cytokines\n>> Neutrophils and macrophages gather and release more oxidants :: The inflammation becomes **chronic**\n>> Damaged DNA is not repaired, and cells do not undergo apoptosis\n>> Initiation, promotion and progression :: **Lung cancer**\nThen reactive species help the tumour to grow new vessels, invade, spread and escape the immune system."
    ],
    "4": [
      "==Oxidative stress helps **HIV** to multiply, and HIV increases oxidative stress.==",
      "### 1. The vicious circle\n>> Hydrogen peroxide crosses cell membranes easily\n>> **NF-κB** is activated\n>> The genes of the virus are switched on, and it **multiplies**\n>> At sites of infection, tissues are damaged and cytokines are released\n>> More radicals are released, and the virus is activated further",
      "### 2. Weaker defences in people with HIV\n- Less **glutathione**\n- Lower activity of superoxide dismutase and glutathione peroxidase",
      "### 3. Can antioxidants help?\n- In the laboratory, extra glutathione *reduced* the expression of HIV in infected cells.\n- Vitamin C has been reported to help in several viral infections.\n!! This suggests that antioxidants may be useful *alongside* antiviral treatment."
    ],
    "5": [
      "==Pregnancy makes more free radicals, and the body answers with more antioxidants.== The causes are the stress of pregnancy and the rapid growth of the fetus.",
      "### 1. Healthy pregnancy\n- Vitamin E, glutathione peroxidase, caeruloplasmin and transferrin gradually **rise**.\n- There is *no evidence* that healthy pregnant women need antioxidant supplements.\n- Drugs that generate free radicals should be avoided.",
      "### 2. Poorly controlled diabetes\n>> Glucose, ketone bodies and amino acids go up and down\n>> Surges of glucose speed up electron flow in the embryo’s mitochondria\n>> More electrons leak, and more radicals form\n>> More risk of **birth defects**\n!! Keeping the mother’s blood glucose normal *before* and during pregnancy is crucial.",
      "### 3. Down syndrome\n- Free radicals rise with age. The risk of Down syndrome rises with the mother’s age.\n- Oxidative damage may play a part in the errors of chromosome separation.\n- Antioxidants might help to prevent it. This is *not* established."
    ],
    "6": [
      "==A **transplanted organ** can be damaged when blood flow *returns* to it.== This is ischaemia–reperfusion injury.",
      "### 1. How it happens\n>> The organ has no blood or oxygen for hours\n>> It is connected to the recipient, and blood returns suddenly\n>> A burst of free radicals :: Largely by **xanthine oxidase**\n>> Damage to the liver, kidney or heart\nIt also happens in the heart after bypass surgery, and whenever a blocked artery is reopened after a heart attack or stroke.",
      "### 2. Treatments that reduced it\n| Treatment | Result |\n| **Allopurinol**, which blocks xanthine oxidase | The heart pumps better after cardiopulmonary bypass |\n| **Superoxide dismutase** | Less kidney failure after kidney transplants |\n| **Superoxide dismutase, catalase and allopurinol** together | They helped to preserve organ function after ischaemia |\nIn some countries, antioxidant treatment before bypass surgery and kidney transplantation is routine.",
      "### 3. Measuring oxidative stress\n:: The defences | Total antioxidant capacity. | Superoxide dismutase and catalase. | Glutathione peroxidase and reductase. | The ratio of reduced to oxidised glutathione.\n:: The damage | **Malondialdehyde**, from lipid peroxidation. | Hydrogen peroxide. | Total nitric oxide.",
      "### 4. Stored blood\nRed cells kept for transfusion slowly collect reactive species and oxidative damage. Older units can harm the recipient, together with the inflammation they cause."
    ],
    "7": [
      "==Reactive species are too short-lived to measure in patients. We measure the **marks** they leave.== Measuring several gives a fuller picture than any one alone.",
      "### 1. The markers\n| Molecule | Markers |\n| **Lipids** | Lipid peroxides, malondialdehyde, 4-hydroxynonenal and other aldehydes, oxidised cholesterol, and **isoprostanes** |\n| **DNA** | **8-hydroxydeoxyguanosine** and other altered bases in cells and urine, aldehyde adducts on bases, and fragments of deoxyribose |\n| **Proteins** | Oxidised thiol groups, **carbonyl groups**, aldehyde adducts, oxidation products of many amino acids, and changed tyrosine |",
      "### 2. Two to remember\n- **Isoprostanes** form when arachidonic acid is peroxidised by *free radicals*, not enzymes. Measuring them in urine or plasma is one of the *most reliable* ways to assess lipid peroxidation.\n- **Tyrosine** with a **nitro** or **halogen** group points to attack by peroxynitrite, or by hypochlorous acid from neutrophils."
    ]
  },
  "free-radicals-and-oxygen-toxicity-7": {
    "0": [
      "==**Vitamin C** is **L-ascorbic acid**. It gives up electrons easily.==",
      "### 1. What it is like\n@@ Dissolves in | Water, so it works in the watery parts of cells and blood. Vitamin E sits in membranes.\n@@ Reduced form | **Ascorbic acid**\n@@ Oxidised form | **Dehydroascorbic acid**\n@@ Weakness | It is fragile. A solution slowly spoils in air.",
      "### 2. Why it is a vitamin for us\nMost mammals make it in the liver. The last enzyme is **L-gulonolactone oxidase**.\n>> Humans, other primates and a few other species have a damaged copy of this gene\n>> The enzyme is not active\n>> Vitamin C must come from **food** :: Mainly fruit and vegetables"
    ],
    "1": [
      "==Vitamin C is a **reducing agent**, and most of its jobs follow from that.==",
      "### 1. Its jobs\n| Job | How |\n| **Antioxidant** | It gives an electron to a free radical. It becomes a fairly unreactive radical itself. |\n| **Restores vitamin E** | It gives an electron to the vitamin E radical in membranes, so that it can trap more lipid radicals |\n| **Collagen** | It keeps the iron-containing enzymes working that put –OH groups on **proline and lysine**. Without it, collagen is weak. |\n| **Noradrenaline** | It helps an enzyme in its synthesis |\n| **Others** | Immune function, and iron absorption from food |\nIt does this for certain **iron- and copper-containing** enzymes.",
      "### 2. Without vitamin C for weeks: scurvy\n- Bleeding gums\n- Easy bruising\n- Poor wound healing\n- Loose teeth\nThe lecture also shows **furunculosis**, a skin infection with boils, among the pictures of deficiency."
    ],
    "2": [
      "==One fact is well established: vitamin C prevents and cures **scurvy**. Many other claims are weak.==",
      "### 1. Two kinds of statement\n:: Well established | Vitamin C prevents and cures scurvy.\n:: Claims | Benefit in colds, gum disease, skin infection and tuberculosis. | The evidence is weak or mixed. | The slides give no doses or trial data.",
      "### 2. Vitamin C and cancer\n- Diets rich in fruit and vegetables may protect against cancer. Vitamin C might limit the spread of breast cancer.\n- These ideas come from *observation*. It cannot tell whether vitamin C or something else in the food is responsible.\n!! The app marks these slide statements as *claims to check*, not as treatment advice."
    ],
    "3": [
      "==Vitamin C is measured with a **colour reaction**. The deeper the **red**, the more vitamin C.==",
      "### 1. The steps\n>> Plasma\n>> (**trichloroacetic acid**, then centrifuge) Proteins are removed :: They would cloud the reaction\n>> **Supernatant** :: The clear liquid\n>> Ascorbic acid is oxidised to dehydroascorbic acid\n>> (**2,4-dinitrophenylhydrazine**, and incubate) A red derivative\n>> (**sulphuric acid**) The colour develops\n>> (spectrophotometer at **520 nm**) Absorbance",
      "### 2. From absorbance to concentration\n- Absorbance is *proportional* to the concentration of the coloured complex. This is the basis of the **Beer–Lambert law**.\n- Use standards of known vitamin C, or the **extinction coefficient**, to change the reading into a concentration."
    ],
    "4": [
      "==The **Beer–Lambert law**: absorbance **A = ε × l × c**.==",
      "### 1. The letters\n@@ A | Absorbance\n@@ ε | Molar extinction coefficient\n@@ l | Path length of the cuvette, usually **1 cm**\n@@ c | Concentration",
      "### 2. The calculation\n>> c = A ÷ (ε × l) :: In mol per litre\n>> (× **176.13** g/mol, the molar mass of vitamin C) Grams per litre\n>> (× **1000**) mg/L",
      "### 3. What does the result mean?\n- Compare it with the expected range. A result means little by itself.\n- One measurement of one person cannot show deficiency or excess.\n- The stored sample, the time of day and recent intake can all change it."
    ]
  },
  "free-radicals-and-oxygen-toxicity-6": {
    "0": [
      "==**Atherosclerosis** is the build-up of fatty, inflamed plaques in large arteries. It is behind most heart attacks and many strokes.==",
      "### 1. How a plaque grows\n>> The **endothelium** stops working normally :: The single layer of cells that lines the artery\n>> LDL slips into the wall, is trapped and is oxidised\n>> **NF-κB** and other redox-sensitive factors are switched on\n>> The cells show **VCAM-1 and ICAM-1** :: Adhesion molecules that catch **monocytes**\n>> Monocytes enter and become **macrophages**\n>> They swallow oxidised LDL through scavenger receptors\n>> **Foam cells** :: They give early plaques their yellow streaks",
      "### 2. What oxidises LDL?\nSuperoxide and hydrogen peroxide *cannot* do it by themselves. The likely cause is **peroxynitrite**, in its acid form.\n!! The same reaction removes protective nitric oxide *and* makes the oxidant that drives plaques.",
      "### 3. How a plaque causes a blocked artery\n>> Foam cells release cytokines, and inflammation goes on\n>> Smooth muscle cells move in and lay down collagen :: The **fibrous cap** || Dying macrophages leave a soft **core** :: Lipid and cholesterol crystals\n>> (**matrix metalloproteinases** from activated macrophages digest the cap) The cap is thin\n>> It **ruptures**\n>> Platelets pile on, and a **thrombus** forms\n>> A coronary or cerebral artery is suddenly blocked",
      "### 4. Other diseases of the heart and circulation\n| Disease | What reactive species do |\n| **Hypertension** | Vessels relax less, and the kidney handles salt differently |\n| **Heart failure** | They damage heart muscle cells and mitochondria. Energy falls and fibrosis grows. |\n| **Myocardial infarction** | They act through ischaemia–reperfusion injury |"
    ],
    "1": [
      "==**Ischaemia** is too little blood. Yet the return of oxygen causes *more* damage: **reperfusion injury**.==",
      "### 1. The usual cause in the heart and brain\n>> An atherosclerotic plaque ruptures\n>> A thrombus blocks the artery\n>> Treatment: dissolve the clot or open the artery *fast*\n>> Oxygen returns :: Further damage",
      "### 2. Explanation 1: the breakdown of ATP\n>> No oxygen, so ATP is broken down\n>> Adenosine, then inosine, then **hypoxanthine** builds up\n>> (oxygen returns) **Xanthine oxidase** turns it into xanthine and then urate\n>> A burst of superoxide and hydrogen peroxide\n>> (iron and copper from damaged tissue) **Hydroxyl radical**",
      "### 3. The enzyme that changes\n| | Xanthine dehydrogenase | Xanthine oxidase |\n| **When** | Normal | After ischaemia |\n| **Gives electrons to** | NAD⁺ | **Oxygen** |\nIt changes when its sulphur groups are oxidised, or when calcium-activated proteases clip it.",
      "### 4. Explanation 2: ions and mitochondria\n>> Anaerobic glycolysis fills the cell with **lactic acid**\n>> Hydrogen ions are swapped for **sodium**\n>> Sodium is swapped for **calcium**\n>> Calcium floods the cytoplasm and mitochondria\n>> (oxygen returns) A burst of reactive species\n>> The **permeability transition pore** opens in the inner membrane\n>> Mitochondria swell and stop making ATP :: Energy is lost || **Cytochrome c** is released :: It triggers apoptosis",
      "!! This matters in heart attacks, strokes, heart surgery and transplants. **Allopurinol**, which blocks xanthine oxidase, has been used to protect organs."
    ],
    "2": [
      "==In **obesity** and **diabetes**, oxidative stress makes the disease worse, and the disease makes more oxidative stress.==",
      "### 1. Obesity\n>> Large fat cells, and the macrophages round them\n>> Cytokines :: Interleukin-1β, interleukin-6, MCP-1 and TNF-α\n>> Low-grade inflammation\n>> More reactive species\nPeople with obesity have more oxidative damage to lipids and proteins. They also have less **glutathione S-transferase A4**, which uses glutathione to remove toxic aldehydes such as 4-hydroxynonenal.",
      "### 2. Diabetes: a vicious circle\n>> High blood glucose\n>> More electrons leak in mitochondria || **Advanced glycation end products** form :: Glucose on proteins. They make reactive species too.\n>> Oxidative stress\n>> β-Cells are damaged || Tissues respond less to insulin\n>> Blood glucose rises even more",
      "### 3. Why are β-cells so easily damaged?\nThey have unusually little catalase and glutathione peroxidase. One suggested reason is that they use reactive species, including hydrogen peroxide, as part of the *signal* for how much insulin to release. Strong defences might blunt that signal.",
      "### 4. The long-term complications\n| Where | What happens |\n| **Nerves** | Glucose goes into the **polyol pathway**. It uses up NADPH, so there is less glutathione, and there is osmotic damage. |\n| **Kidney** | Inflammation, large glomeruli and scarring |\n| **Retina** | **HIF-1α and VEGF** are activated. New, *leaky* vessels form. |\n| **Arteries** | The endothelium is damaged and LDL is oxidised. Nitric oxide falls and the walls stiffen. |"
    ],
    "3": [
      "==The **brain** is very vulnerable to oxidative stress.==",
      "### 1. Why?\n- It is only a few per cent of body weight, but uses about a **fifth** of the oxygen at rest. So its mitochondria make a lot of superoxide.\n- Its membranes are rich in **polyunsaturated fatty acids**.\n- Some neurotransmitters, including **dopamine**, react with oxygen and make hydrogen peroxide and other oxidants.\n- Some regions are rich in **iron**.\n- Neurons must last a lifetime and are hard to replace.",
      "### 2. In Alzheimer’s and Parkinson’s disease\n>> Reactive species inhibit **complex I**\n>> It leaks more electrons\n>> Badly damaged mitochondria release signals\n>> **Caspases 3 and 9** kill neurons by apoptosis\n**Microglia**, the brain’s immune cells, add to it. They release cytokines, nitric oxide and myeloperoxidase (**neuroinflammation**).",
      "### 3. Misfolded proteins\n>> Oxidised proteins misfold\n>> Normally :: Ubiquitin tags them and the proteasome destroys them || If the system is overwhelmed or damaged :: They pile up and clump",
      "### 4. Compare the two diseases\n| | Alzheimer’s disease | Parkinson’s disease |\n| **Proteins** | **Amyloid-β** forms plaques. **Tau** forms neurofibrillary tangles. | **α-Synuclein** forms **Lewy bodies** |\n| **Cells** | Neurons and their supporting signals are lost, which disturbs brain function and behaviour | Dopamine neurons. The oxidation of dopamine adds to the stress. |",
      "### 5. Other disorders\n@@ Huntington’s disease | Failing mitochondria and weak defences damage motor neurons\n@@ Multiple sclerosis | Reactive species help to destroy **myelin**\n@@ Rheumatoid arthritis and lupus | Oxidation changes the body’s own proteins. The immune system takes them for foreign antigens."
    ],
    "4": [
      "==Why do we age? The **free radical theory of ageing** was suggested by **Denham Harman** in 1956.==",
      "### 1. The idea\n>> Normal metabolism makes free radicals\n>> They cause small amounts of damage\n>> The body never repairs all of it\n>> Over decades it builds up, and tissues no longer work well\nIt is one of the most influential ideas in the biology of ageing.",
      "### 2. Today the picture is more complicated\nReactive species also act in other ways.\n- They can push cells, including stem cells, into apoptosis or a permanent stop called **senescence**.\n- They can send the wrong signals, for example through the insulin pathway.\n- They contribute to age-related diseases.\n- They can *increase or reduce* inflammation.",
      "### 3. A little can be good: hormesis\nA mild oxidative stress switches on the body’s own defences.\n:: Antioxidant supplements | They have *not* reliably slowed ageing.\n:: Exercise | It briefly raises reactive species, and it *improves* health.",
      "### 4. Genes matter too\nGenes and **epigenetic** changes affect how much reactive species are made, how strong the defences are, and how well damage is repaired. So they can change **lifespan** and **health span**, the years lived in good health.\n!! Most likely, ageing comes from several of these effects acting together."
    ]
  }
};
