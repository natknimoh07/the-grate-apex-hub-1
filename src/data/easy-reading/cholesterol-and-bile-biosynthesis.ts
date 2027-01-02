// The easy-reading text of this topic (Settings → Easy reading, data/easy-reading/index.ts): lesson id → section index → paragraphs.
// The notes everyone else reads are in data/teaching/. Line syntax: data/lesson-marks.ts. Written with scripts/reading/apply.mjs.
import type { Teaching } from '@/data/teaching/types';

export const teaching: Teaching = {
  "cholesterol-and-bile-biosynthesis-1": {
    "0": [
      "==**Cholesterol** is linked to heart disease when blood levels are high, but it is *essential to life*.==",
      "### 1. What the body uses it for\n- **Cell membranes:** Every animal cell membrane has it. It controls how fluid the membrane is.\n- **Steroid hormones:** Such as cortisol, aldosterone, testosterone and oestrogen.\n- **Vitamin D**\n- **Bile acids:** They help us to digest fat.",
      "### 2. Where it comes from\nThe body can make all the cholesterol it needs.\n>> Sugars, fats and some amino acids\n>> (broken down to) **Acetyl-CoA** :: The same two-carbon unit that builds fatty acids\n>> (the **mevalonate pathway** starts when two of them join) **Cholesterol**\nThe pathway is named after one of its key intermediates.",
      "### 3. What this topic covers\n1. The journey from acetyl-CoA to cholesterol.\n2. How the cell makes just the right amount.\n3. How the liver turns cholesterol into bile acids."
    ],
    "1": [
      "==All **steroids** share one core: four rings of carbon fused together, called the **steroid nucleus**.==",
      "### 1. The four rings\n| Part of the chemical name | What it means |\n| **Cyclopentano** | The one ring with *five* carbons |\n| **Phenanthrene** | The three rings with *six* carbons |\n| **Perhydro** | They are fully saturated with hydrogen |\nThe full name is **cyclopentanoperhydrophenanthrene**.",
      "### 2. They are not benzene rings\n| | Benzene ring | Steroid ring |\n| **Shape and bonds** | Flat and aromatic, with alternating double bonds | Mostly saturated, *not* aromatic |\n| **Can animals make it?** | **No** | **Yes** |\n!! This is why aromatic amino acids such as **phenylalanine** must come from our diet."
    ],
    "2": [
      "==Cholesterol has **27 carbons**, one –OH group, one double bond and one side chain.==",
      "### 1. The landmarks\n| Ring | What to find |\n| **A** (six carbons) | An **–OH group on carbon 3**. This makes it an alcohol, called a **sterol** (“steroid alcohol”). |\n| **B** (six carbons) | A **double bond** between carbons 5 and 6 |\n| **C** (six carbons) | |\n| **D** (five carbons) | A branched **side chain at carbon 17** |\nThe rings are labelled from left to right.",
      "### 2. How it sits in a membrane\nThe –OH group is the *only* part that interacts with water. It points to the watery surface. The rest sits among the fatty chains.",
      "### 3. How other steroids are made from it\n:: Hormones | The side chain is shortened or removed. | The rings are modified.\n:: Bile acids | More –OH groups are added. | The side chain is shortened."
    ],
    "3": [
      "==Almost every cell contains cholesterol, and most cells can make some, starting from **acetate** (as acetyl-CoA).==",
      "### 1. The major sites\n| Site | Why |\n| **Liver** | It plays the central role. It *makes* cholesterol, *packs* it into lipoproteins for the blood, and *converts* it into bile acids. |\n| **Lining of the intestine** | A major site of synthesis |\n| **Adrenal glands** | They need it for their steroid hormones |\n| **Ovaries and testes** | They need it for their steroid hormones |"
    ],
    "4": [
      "==All **27 carbons** of cholesterol come from **acetate**.== Experiments with radioactively labelled acetate showed this.",
      "### 1. The experiment\n>> Acetate has two carbons :: A **methyl** carbon (–CH₃) and a **carbonyl** carbon (C=O)\n>> One or the other was labelled and fed to animals\n>> The label appeared at particular positions in cholesterol\n>> Together the two accounted for the whole molecule",
      "### 2. What it means\nThe cell uses acetate in its activated form, **acetyl-CoA**. Cholesterol is built entirely from two-carbon units, like fatty acids, but by a very different route."
    ],
    "5": [
      "==Cholesterol is made *outside* the mitochondria, in the **cytosol** and on the **endoplasmic reticulum**.== Acetyl-CoA is made mainly inside, and it cannot cross the inner membrane.",
      "### 1. The pyruvate–malate cycle brings it out\nThis is the same shuttle that supplies fat synthesis.\n>> Acetyl-CoA and oxaloacetate, in the mitochondria\n>> **Citrate** :: It can cross the membranes\n>> (**ATP-citrate lyase**, with ATP) Acetyl-CoA || Oxaloacetate\n>> (oxaloacetate is reduced with NADH) Malate\n>> (**malic enzyme** makes **NADPH**) Pyruvate :: It returns to the mitochondria\n>> (**pyruvate carboxylase**) Oxaloacetate",
      "### 2. It supplies both things we need\n@@ Acetyl-CoA | The source of carbon\n@@ NADPH | The source of electrons for the reduction steps, including the key step by **HMG-CoA reductase**"
    ]
  },
  "cholesterol-and-bile-biosynthesis-2": {
    "0": [
      "==The pathway has **five stages**. Each builds a bigger unit from smaller ones.==",
      "### 1. The five stages\n>> Three acetyl-CoA :: 2 carbons each\n>> (**stage 1**) HMG-CoA :: 6 carbons\n>> (**stage 2**, reduced) Mevalonate :: 6 carbons\n>> (**stage 3**, one carbon dioxide is lost) IPP :: 5 carbons, an “isoprene” unit\n>> (**stage 4**, six units join) Squalene :: 30 carbons, a chain\n>> (**stage 5**, folds into four rings and loses three carbons) Cholesterol :: 27 carbons",
      "### 2. The names\n- **HMG-CoA** is 3-hydroxy-3-methylglutaryl-CoA.\n- **IPP** is isopentenyl pyrophosphate. Isoprene is the building block of a huge family of natural compounds.",
      "!! **Count the carbons:** Two to six, six to five, five to thirty, thirty to twenty-seven. Some textbooks join the first two stages and describe *four*. The reactions are the same."
    ],
    "1": [
      "==Stage 1 joins **three acetyl-CoA** into **HMG-CoA**.==",
      "### 1. The two reactions\n>> Acetyl-CoA || Acetyl-CoA\n>> (**thiolase**, and one coenzyme A is released) Acetoacetyl-CoA :: 4 carbons\n>> (**HMG-CoA synthase** adds a third acetyl-CoA and water) **HMG-CoA** :: 6 carbons, with a methyl branch and an –OH group",
      "### 2. Notes\n- **Thiolase** is the same type of enzyme that splits off acetyl-CoA in β-oxidation. Here it works in reverse.\n- The six carbons come from the three acetyl-CoA. Two of the six will be lost later."
    ],
    "2": [
      "==**HMG-CoA** has two fates. The part of the cell decides which: ketone bodies or cholesterol.==",
      "### 1. Compare the two\n| | In the mitochondria of the liver | Outside the mitochondria |\n| **Enzyme** | **HMG-CoA lyase**, a cleavage enzyme | **HMG-CoA reductase** |\n| **Product** | Acetoacetate and acetyl-CoA | Mevalonate |\n| **Leads to** | **Ketone bodies**, a fuel for other tissues in fasting | **Cholesterol** |\n| **HMG-CoA made by** | The mitochondrial HMG-CoA synthase | The cytosolic HMG-CoA synthase |",
      "!! The two synthases are **isozymes**, so the cell controls the two pathways independently.",
      "### 2. Where the reductase sits\nIt is anchored in the membrane of the **endoplasmic reticulum**. Its active site faces the cytosol."
    ],
    "3": [
      "==**HMG-CoA reductase** makes **mevalonate**. This is the **committed** and **rate-limiting** step.==",
      "### 1. The reaction\n>> HMG-CoA\n>> (**HMG-CoA reductase**, with two NADPH) **Mevalonate** || Coenzyme A :: Released\nThe thioester group, which held the molecule on coenzyme A, is reduced all the way to an alcohol.",
      "### 2. What the words mean\n:: Committed | Once mevalonate is made, its only major fate is to go on along the pathway.\n:: Rate-limiting | It is the *slowest* step. | It sets the pace for the whole pathway.\nSo this is where the cell controls how much cholesterol it makes. Lesson 4 explains how the enzyme is regulated.",
      "### 3. Statins act here\n>> **Statins** :: Lovastatin, simvastatin and atorvastatin\n>> (they look like mevalonate or HMG-CoA, and sit in the active site) **Competitive inhibitors**\n>> Less cholesterol is made\n>> The liver takes more **LDL** from the blood\nThey are used to manage atherosclerosis and high blood cholesterol.",
      "### 4. A rough guide to total plasma cholesterol\n| Value | Meaning |\n| Below about **5.2 mmol/L** | Desirable |\n| Above about **6.2 mmol/L** | High |\n| Below about **3.5 mmol/L** | Low. This is the opposite of hypercholesterolaemia. |"
    ]
  },
  "cholesterol-and-bile-biosynthesis-3": {
    "0": [
      "==Stage 3 turns mevalonate (6 carbons) into **IPP** (5 carbons). It takes three steps and **three ATP**.==",
      "### 1. The three steps\n>> Mevalonate\n>> (**ATP** adds a phosphate) 5-Phosphomevalonate\n>> (**ATP** adds another phosphate) 5-Pyrophosphomevalonate :: Now activated\n>> (**ATP**, and it loses carbon dioxide and its –OH) **Isopentenyl pyrophosphate (IPP)** :: 5 carbons, with a double bond and a pyrophosphate (two phosphates)",
      "### 2. The activated isoprenes\nSome IPP is changed into its isomer.\n:: IPP | Isopentenyl pyrophosphate.\n:: DMAPP | **Dimethylallyl pyrophosphate**, the isomer.\n==These two are the building blocks for the next stage.=="
    ],
    "1": [
      "==Stage 4 joins the five-carbon units into **squalene**, a chain of **30 carbons**.==",
      "### 1. How the chain grows\n>> Dimethylallyl pyrophosphate || IPP\n>> (join) **Geranyl pyrophosphate** :: 10 carbons\n>> (another IPP joins) **Farnesyl pyrophosphate** :: 15 carbons\n>> (two of these join *head to head*) **Squalene** :: 30 carbons",
      "### 2. How two units join\nPyrophosphate is a good **leaving group**. It leaves easily and takes a pair of electrons with it.\n>> A pyrophosphate next to a double bond :: An **allylic** pyrophosphate\n>> (the pyrophosphate leaves) A **carbocation** :: A positive, very reactive carbon\n>> (the double bond of IPP attacks it) The two units are joined",
      "!! The released pyrophosphate is quickly broken into two phosphates. This makes the reactions effectively *irreversible* and drives the pathway forward."
    ],
    "2": [
      "==Stage 5 folds squalene and closes **four rings at once**, with one enzyme.==",
      "### 1. From squalene to cholesterol\n>> Squalene\n>> (oxygen and NADPH add an oxygen to one end) Squalene 2,3-epoxide\n>> (a **cyclase** holds it folded, and the rings close one after another) **Lanosterol** :: 30 carbons. The first compound with the complete steroid nucleus.\n>> (about twenty more reactions) **Cholesterol** :: 27 carbons",
      "### 2. What changes after lanosterol?\n- *Three* methyl groups are removed.\n- Double bonds are moved."
    ],
    "3": [
      "==The pathway also makes other important molecules, so blocking it early with **statins** can have other effects.==",
      "### 1. The branches\n| From | Product | What it does |\n| **Geranyl and farnesyl pyrophosphate** | Attached to proteins (**prenylation**) | The fatty chain anchors the protein to a membrane. Many signalling proteins need this. |\n| **Farnesyl pyrophosphate** | **Dolichol** | It helps to add sugar chains to proteins |\n| **Farnesyl pyrophosphate** | **Ubiquinone** (coenzyme Q) | It carries electrons in the respiratory chain |\n| **Farnesyl pyrophosphate** | Side chain of **haem a** | Part of the enzyme cytochrome oxidase |\nFarnesyl pyrophosphate is the branch point just before squalene.",
      "### 2. What cholesterol becomes\n| Tissue | Product |\n| **Liver** | Bile acids |\n| **Adrenal cortex and gonads** | Steroid hormones: cortisol, aldosterone, oestrogen, progesterone and testosterone |\n| **Skin** | Vitamin D |",
      "!! **Common trap:** **Cholecystokinin** does *not* come from cholesterol. It is a peptide hormone, made of amino acids on the ribosome, in cells of the small intestine."
    ]
  },
  "cholesterol-and-bile-biosynthesis-4": {
    "0": [
      "==Cells need enough cholesterol, but too much is harmful, so the supply is carefully balanced.== Excess free cholesterol damages membranes. In the blood it contributes to **atherosclerosis**.",
      "### 1. How the balance is kept\n| Control | What happens |\n| **HMG-CoA reductase** (the most important) | Both its activity and its amount are controlled |\n| **ACAT** (acyl-CoA:cholesterol acyltransferase) | When there is too much free cholesterol, it adds a fatty acid. The **cholesterol ester** is stored in harmless droplets. |\n| **LDL receptors** | They capture LDL from the blood. A cell with enough cholesterol makes *fewer*. |\n| **HDL** | It collects extra cholesterol from tissues and takes it back to the liver. This is **reverse cholesterol transport**. |\n| **Use** | It is made into bile acids and hormones |",
      "!! The cell constantly senses its sterol content and adjusts all of these."
    ],
    "1": [
      "==The liver sends cholesterol out in **VLDL**, which becomes **IDL** and then **LDL**.==",
      "### 1. The journey\n>> **VLDL** :: The liver packs triacylglycerol and cholesterol. Its main protein is **apoB-100**.\n>> (**lipoprotein lipase** on capillary walls strips triacylglycerol) **IDL** :: Smaller and denser. The liver takes some back.\n>> (mainly **hepatic lipase**) **LDL** :: The most cholesterol-rich of the three\n>> (apoB-100 binds the **LDL receptor**) Cell :: The particle goes in, and cholesterol is used or stored",
      "### 2. The details\n- **Lipoprotein lipase** works in the capillaries of muscle and adipose tissue.\n- **ApoC-II** switches it on. VLDL picks this up from HDL.\n- The fatty acids enter the nearby tissues. The glycerol returns to the liver.\n- ==At each step the particle has less fat and relatively *more* cholesterol.==",
      "!! The number of LDL receptors a cell makes is one of the controls on blood cholesterol."
    ],
    "2": [
      "==**HMG-CoA reductase** is controlled in **four** ways.==",
      "### 1. The four controls\n| Control | How it works | Speed |\n| **1. Feedback inhibition** | Cholesterol and related products reduce the activity of the enzyme already there | Minutes |\n| **2. Gene expression** | The cell makes more or less new enzyme | Hours |\n| **3. Degradation** | Existing enzyme is destroyed faster or slower | Hours |\n| **4. Covalent modification** | Adding a phosphate switches it **off**. Removing it switches it **on**. | Minutes |",
      "!! Fast controls change the *activity*. Slow controls change the *amount*. So the cell can respond both quickly and for a long time."
    ],
    "3": [
      "==When cholesterol builds up, it turns down its own synthesis in **three** ways.==",
      "### 1. The three effects\n- It **inhibits** the HMG-CoA reductase already there.\n- It **reduces** the making of new enzyme.\n- It **speeds up** the destruction of existing enzyme.",
      "### 2. How the enzyme is destroyed\n>> Sterols are plentiful\n>> The enzyme’s **sterol-sensing domain** detects them :: It is in the part that spans the membrane\n>> Chains of **ubiquitin** are added :: Polyubiquitination\n>> The **proteasome** destroys it",
      "### 3. Destruction follows the flow\n:: High flow through the pathway | Products build up. | The enzyme is destroyed *faster*.\n:: Low flow | It is destroyed *more slowly*.",
      "### 4. Then how do statins still work?\n>> Statins inhibit the enzyme, so flow is low\n>> The enzyme lasts longer, and the cell makes more of it\n>> But the cell has less cholesterol\n>> It makes more **LDL receptors**\n>> More cholesterol leaves the blood"
    ],
    "4": [
      "==HMG-CoA reductase is **active without** a phosphate and much less active **with** one.==",
      "### 1. Switching it off when energy is low\n>> Energy is low, so **AMP** is high\n>> (AMPK kinase phosphorylates) **AMPK** is on :: AMP-activated protein kinase\n>> (adds a phosphate to) HMG-CoA reductase is **off**\n>> ATP and NADPH are not spent on cholesterol",
      "### 2. Switching it back on\n| Phosphatase | Removes phosphate from | Result |\n| **HMG-CoA reductase phosphatase** | The reductase | The reductase is on |\n| **Protein phosphatase 2C** | AMPK | AMPK is off, which also favours an active reductase |",
      "!! The balance between the kinases and the phosphatases decides how active the enzyme is."
    ],
    "5": [
      "==**Insulin** increases cholesterol synthesis. **Glucagon** and **adrenaline** reduce it.==",
      "### 1. Fed or fasting\n| | Insulin | Glucagon and adrenaline (epinephrine) |\n| **When** | After a meal | Fasting and stress |\n| **Phosphate on the reductase** | Removed | Stays on |\n| **Reductase** | Active | Inactive |\n| **Cholesterol synthesis** | Up, like fatty acid synthesis | Down |",
      "### 2. How glucagon and adrenaline work\n>> Cyclic AMP rises\n>> **Protein kinase A** (PKA) is activated\n>> (phosphorylates) **PPI-1** :: Phosphoprotein phosphatase inhibitor-1\n>> (blocks) The phosphatases of the reductase and of AMPK\n>> The reductase stays phosphorylated and inactive\nGlucagon uses the same strategy to switch off other energy-consuming building pathways during fasting."
    ]
  },
  "cholesterol-and-bile-biosynthesis-5": {
    "0": [
      "==The liver turns cholesterol into **bile acids**. **7α-hydroxylase** is the rate-limiting step.==",
      "### 1. The pathway\n>> Cholesterol\n>> (**7α-hydroxylase**, with oxygen and NADPH) 7-Hydroxycholesterol\n>> (more –OH groups are added, and the side chain is shortened) Cholyl-CoA :: Three –OH groups || Chenodeoxycholyl-CoA :: Two –OH groups\n>> (the primary bile acids) Cholic acid || Chenodeoxycholic acid\nShortening the side chain releases a three-carbon unit, **propionyl-CoA**.",
      "### 2. How it is controlled\n| | Effect on 7α-hydroxylase |\n| **Bile acids** returning to the liver | Inhibit |\n| **Cholesterol** | Stimulates |",
      "### 3. Why bile acids dissolve better than cholesterol\nThey have extra –OH groups, and a shorter side chain that ends in a *charged* group."
    ],
    "1": [
      "==Before secretion, bile acids are **conjugated**: joined to **glycine** or **taurine**.== The bond is an **amide** (–CO–NH–), between the carboxyl group of the side chain and the amino group of glycine or taurine.",
      "### 1. The two partners\n| Joined to | Cholic acid becomes | The side chain ends in |\n| **Glycine**, an amino acid | Glycocholic acid | A **carboxylic** acid group |\n| **Taurine**, an amino acid derivative with sulphur | Taurocholic acid | A **sulphonic** acid group |",
      "### 2. Why conjugate them?\n>> Conjugation makes them more acidic\n>> At the pH of the intestine they are almost completely ionised :: Now called **bile salts**\n>> More water-soluble || Better detergents || Not easily absorbed until the end of the small intestine\n>> They stay in the gut, where they are needed to digest fat"
    ],
    "2": [
      "==Bile acids are the body’s *only* significant way to get rid of excess cholesterol.==",
      "### 1. The four functions\n:: 1. Remove cholesterol | Animal cells cannot break its rings, so it gives no energy. | The liver turns it into bile acids. | Those lost in the faeces carry it out of the body.\n:: 2. Dissolve cholesterol in bile | Cholesterol is almost insoluble in water. | With **phospholipids**, bile acids form tiny particles that hold it in solution.\n:: 3. Break up fat | They are **detergents**. | They coat dietary fat and break it into very small droplets (**emulsification**). | This gives **pancreatic lipase** a large surface to work on.\n:: 4. Help absorption | They form **micelles**. | These carry the products of fat digestion and vitamins **A, D, E and K** to the intestinal lining.",
      "### 2. Two clinical points\n- **Gallstones:** If there is too much cholesterol to keep dissolved, it crystallises in the gallbladder.\n- **Drugs that bind bile acids in the gut:** They stop bile acids being reabsorbed. The liver must use more cholesterol to replace them, so blood cholesterol falls."
    ]
  }
};
