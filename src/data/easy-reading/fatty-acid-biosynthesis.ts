// The easy-reading text of this topic (Settings → Easy reading, data/easy-reading/index.ts): lesson id → section index → paragraphs.
// The notes everyone else reads are in data/teaching/. Line syntax: data/lesson-marks.ts. Written with scripts/reading/apply.mjs.
import type { Teaching } from '@/data/teaching/types';

export const teaching: Teaching = {
  "fatty-acid-biosynthesis-1": {
    "0": [
      "==**Fat** is the body’s long-term energy store. **Acetyl-CoA** sits at the crossroads between breaking it down and making it.==",
      "### 1. When fat is made and when it is used\n:: We eat more than we need | The extra is turned into fatty acids. | It is stored as **triglyceride** in fat tissue.\n:: We are short of fuel | The fatty acids are broken down. | Energy is released.",
      "### 2. Breakdown and synthesis mirror each other\nA **fatty acid** is a long chain of carbon atoms, usually an *even* number.\n| | β-oxidation | Fatty acid synthesis |\n| **What it does** | It cuts the chain into two-carbon pieces | It joins two-carbon units, step by step |\n| **Acetyl-CoA is** | The end product | The starting material |\n| **Where** | Inside the mitochondria | A different part of the cell |\nAcetyl-CoA from β-oxidation can be burned in the citric acid (**TCA**) cycle to release energy.",
      "!! The cell does *not* simply run β-oxidation backwards. It uses a separate set of enzymes in a different place."
    ],
    "1": [
      "==Most enzyme names follow a pattern: the first part is what it works **on**, and the ending is what it **does**.== Names end in “-ase”. Learn the reaction words and you can work out a new enzyme from its name.",
      "### 1. The reaction words\n| Ending | What it does |\n| **Kinase** | It moves a phosphate group from one molecule (usually ATP) to another. It is a kind of transferase. |\n| **Synthase** | It joins smaller pieces into a bigger molecule |\n| **Hydrolase** | It breaks a bond by adding water across it. This is **hydrolysis**, which is how digestive enzymes break down food. |\n| **Hydratase** | It adds water across a carbon–carbon double bond |",
      "### 2. Hydrolase or hydratase?\nBoth use water, but in different ways.\n:: Hydrolase | Water *splits* the molecule.\n:: Hydratase | The molecule is *not* split. | The double bond becomes a single bond with an –OH group. | It belongs to the **lyases**, which make or break bonds without using water to cut or adding electrons."
    ],
    "2": [
      "==Synthase and synthetase both build molecules. The difference is where the **energy** comes from.==",
      "### 1. Compare the two\n| | Synthetase | Synthase |\n| **Splits ATP during the reaction?** | **Yes**. It cannot work without it. | **No** |\n| **Energy from** | ATP, in the reaction itself | Somewhere else, such as a substrate that was “energised” earlier |",
      "### 2. Why it is called fatty acid *synthase*\n>> ATP is spent *first* :: Acetyl-CoA is activated to malonyl-CoA\n>> The large enzyme complex builds the fatty acid :: It uses no ATP itself\n!! The correct name is **fatty acid synthase**, and this course uses it. The slides sometimes call it a synthetase."
    ],
    "3": [
      "==A hydratase **adds** water. A **de**hydratase **removes** it.== The prefix “de-” means removal.",
      "### 1. Compare the two\n| | Hydratase | Dehydratase |\n| **Water** | Added across a double bond | Removed: an –OH group and a neighbouring hydrogen |\n| **Double bond** | Disappears, and an –OH group appears | Is created |\n| **Example in this topic** | Enoyl-CoA hydratase, in β-oxidation | β-hydroxyacyl-ACP dehydratase, in synthesis |",
      "!! The same rule works elsewhere. A **de**hydrogenase removes *hydrogen*, which means electrons, from its substrate."
    ],
    "4": [
      "==Every enzyme of fatty acid metabolism can be worked out from its name.== Read the first part for what it acts on. Read the ending for what it does.",
      "### 1. The enzymes of this topic\n| Ending | What it does | Example |\n| **Carboxylase** | Adds a carboxyl group, made from carbon dioxide | Acetyl-CoA carboxylase adds one to acetyl-CoA |\n| **Transacylase** | Moves an acyl group (a fatty acid chain or a piece of one) between carriers | It loads acetyl and malonyl onto the synthase |\n| **Synthase** | Joins two groups | Ketoacyl-ACP synthase makes the new carbon–carbon bond that lengthens the chain |\n| **Reductase** | Adds electrons, here from NADPH | It reduces a keto group or a double bond |\n| **Dehydratase** | Removes water | |\n| **Dehydrogenase** | Removes electrons and gives them to a carrier | NAD⁺ or FAD |\n| **Thioesterase** | Breaks a thioester bond, which holds the chain on its carrier, by adding water | It releases the finished fatty acid |\n| **Lyase** | Splits a molecule without using water or oxidation | ATP-citrate lyase splits citrate |"
    ]
  },
  "fatty-acid-biosynthesis-2": {
    "0": [
      "==Fatty acid synthesis is **anabolic**. It runs only when the body is well fed.==",
      "### 1. Two directions of metabolism\n:: Catabolic | Breaks large molecules into small ones. | *Releases* energy.\n:: Anabolic | Builds large molecules from small ones. | *Uses* energy.\nMaking fat costs **ATP** (energy) and **NADPH** (reducing power, which means electrons).",
      "### 2. From a meal to stored fat\n>> After a meal the liver takes up glucose\n>> A little becomes glycogen :: The liver’s glycogen store is small || The extra becomes acetyl-CoA\n>> Fatty acids\n>> Packed into triglyceride\n>> Sent to fat tissue",
      "### 3. How the acetyl group gets out of the mitochondria\n>> Glucose\n>> Pyruvate :: It enters the mitochondria\n>> Acetyl-CoA\n>> (joins oxaloacetate) **Citrate** :: In the TCA cycle\n>> (plenty of energy, so the cycle slows) Citrate builds up\n>> (it leaves the mitochondria) **Cytosol** :: The enzymes of fatty acid synthesis are here\nThe final lesson of this topic shows exactly how this shuttle works."
    ],
    "1": [
      "==Synthesis is *not* β-oxidation in reverse, because a pathway that runs both ways cannot be controlled.== The cell could not choose to store or burn fat, and would waste energy going round between the two.",
      "### 1. Two changes drive it one way\n- **Activation:** A carbon dioxide is attached to acetyl-CoA to make **malonyl-CoA**. This costs ATP. It makes the chain-joining step energetically downhill.\n- **NADPH:** The reductions use NADPH, a strong electron donor kept at a high level in the cytosol.",
      "### 2. Keeping them apart\n| | β-oxidation | Synthesis |\n| **Electrons** | *Removed*, by FAD and NAD⁺ | *Put back*, by NADPH |\n| **Place** | Mitochondria | Cytosol |",
      "!! Because they are kept apart, they can be controlled independently."
    ],
    "2": [
      "==Synthesis is a repeating cycle. Each turn adds **two carbons**.==",
      "### 1. The five stages of one turn\n>> **1. Transfer** :: An acetyl group (to start) and a malonyl group (to extend) are loaded onto the synthase\n>> **2. Elongation** :: The two are joined. The chain is two carbons longer, with a keto (C=O) group.\n>> **3. Reduction** :: NADPH turns the keto group into an alcohol (–OH)\n>> **4. Dehydration** :: Water is removed, and a double bond forms\n>> **5. Second reduction** :: NADPH removes the double bond. The chain is saturated.\nStages 3 to 5 remove the keto group, because a finished fatty acid does not have one.",
      "### 2. Then it goes round again\nThe growing chain takes the place of the original acetyl group. ==At **16 carbons** it is released as **palmitate**, the main product.=="
    ]
  },
  "fatty-acid-biosynthesis-3": {
    "0": [
      "==The first committed step turns acetyl-CoA into **malonyl-CoA**.== Acetyl-CoA alone is not reactive enough to build a chain, so it is “activated”.",
      "### 1. The reaction\n>> Acetyl-CoA :: Two carbons\n>> (**acetyl-CoA carboxylase** adds carbon dioxide) **Malonyl-CoA** :: Its acyl part has three carbons, two from acetyl and the new carboxyl carbon\nMalonyl-CoA is the activated donor. It gives two carbons in every turn of the cycle.",
      "### 2. This is the main control point\n| State | Hormone | Acetyl-CoA carboxylase |\n| **Fed** | Insulin is high | **On** |\n| **Fasting** | Hormones such as glucagon | **Off** |"
    ],
    "1": [
      "==Acetyl-CoA carboxylase uses **biotin**, a B vitamin, to carry carbon dioxide.== Biotin is attached to the enzyme.",
      "### 1. The two halves of the reaction\n>> Carbon dioxide from **bicarbonate**\n>> (ATP is broken down) Carbon dioxide on **biotin**\n>> (the enzyme swings biotin over to acetyl-CoA) **Malonyl-CoA**\nThe reaction cannot easily run backwards.",
      "### 2. The cost\n==**One ATP** is used for every malonyl-CoA.== Each turn of the cycle uses one malonyl-CoA. So every two carbons added cost one ATP at this step."
    ],
    "2": [
      "==Carbon dioxide is added in one step so that it can be *removed* in the next. Its loss drives the chain-building.==",
      "### 1. Like a loaded spring\n>> ATP attaches carbon dioxide :: Energy is stored\n>> Malonyl meets the growing chain\n>> Carbon dioxide leaves :: Energy is released\n>> The electrons from the broken bond attack the chain\n>> A new **carbon–carbon bond**",
      "### 2. Questions to check yourself\n?? Why can’t two acyl groups just join by themselves?\n=> Making a carbon–carbon bond is energetically uphill. The reaction would not go.\n?? What makes it favourable?\n=> It is coupled to the loss of carbon dioxide.\n?? What is made in the first turn?\n=> An acetyl group and a malonyl group give a four-carbon chain, **acetoacetyl-ACP**."
    ]
  },
  "fatty-acid-biosynthesis-4": {
    "0": [
      "==In animals, one large protein, the **fatty acid synthase complex**, does all the steps, and the chain never leaves it.== It has several active sites, each for one step. Intermediates are not lost, and the steps follow each other efficiently.",
      "### 1. The two places that hold the chain\n| | ACP₁ | ACP₂ |\n| **Holds the chain by** | The –SH of a **cysteine** | The –SH at the end of a long, flexible arm, **phosphopantetheine** |\n| **Its job** | A *parking place*. It holds the acetyl group at the start, and later the growing chain, while the next malonyl is loaded. | A *crane arm*. It carries the chain from one active site to the next during joining and reduction. |\n| **Textbook name** | The cysteine of the ketoacyl synthase | The **acyl carrier protein** itself |",
      "!! ACP₁ and ACP₂ are the lecture’s names. The chemistry is the same. Only the labels differ."
    ],
    "1": [
      "==Before the chain can grow, both places on the synthase must be **loaded**.== The building blocks arrive on coenzyme A. **Transacylases** move them onto the enzyme.",
      "### 1. Loading\n>> Acetyl-CoA || Malonyl-CoA\n>> (acetyl-CoA:ACP transacylase, and malonyl-CoA:ACP transacylase) Acetyl on ACP₁ :: On the cysteine –SH || Malonyl on ACP₂ :: On the phosphopantetheine –SH\n>> Held side by side, ready to be joined",
      "### 2. The primer\nThe acetyl group is the **primer**, or starting point. Its two carbons end up at the *far end* of the finished fatty acid."
    ],
    "2": [
      "==**Ketoacyl-ACP synthase** joins the two groups. This step lengthens the chain.== It is the elongation stage.",
      "### 1. What happens\n>> Acetyl on ACP₁ || Malonyl on ACP₂\n>> (malonyl loses carbon dioxide) Energy and electrons are released :: The same carbon that acetyl-CoA carboxylase attached\n>> (they attack the acetyl group) A new carbon–carbon bond :: The acetyl moves across to ACP₂\n>> A **β-ketoacyl** group :: It has a keto (C=O) group on the β-carbon, the third from the attachment point",
      "### 2. Count the carbons of the first round\n@@ Acetyl | 2\n@@ Malonyl | + 3\n@@ Carbon dioxide lost | − 1\n@@ **Acetoacetyl-ACP** | = **4**",
      "!! Every condensation adds exactly two carbons. This is why natural fatty acids usually have an *even* number.",
      "The keto group must now be removed by three steps, which are the reverse of three steps in β-oxidation. The next lesson describes them."
    ]
  },
  "fatty-acid-biosynthesis-5": {
    "0": [
      "==After each joining step, the **keto group** must be turned into a plain –CH₂– group.== A saturated fatty acid has no oxygen along its chain.",
      "### 1. Three steps do it\n>> Keto group (C=O)\n>> (**reduction**) –OH group\n>> (**dehydration**) Double bond\n>> (**second reduction**) –CH₂– :: Saturated",
      "### 2. It mirrors β-oxidation\n| β-oxidation | Synthesis |\n| A –CH₂–CH₂– bond is oxidised to a double bond | The double bond is reduced |\n| Water is added | Water is removed |\n| The –OH is oxidised to a keto group | The keto group is reduced |",
      "!! The chemistry mirrors itself, but the enzymes and carriers are different."
    ],
    "1": [
      "==Three enzymes turn **acetoacetyl-ACP** into **butyryl-ACP**, using **two NADPH**.==",
      "### 1. The first round\n>> Acetoacetyl-ACP :: Four carbons, with a keto group\n>> (**KR**, β-ketoacyl-ACP reductase, with NADPH) D-β-hydroxybutyryl-ACP :: An –OH group\n>> (**DH**, β-hydroxyacyl-ACP dehydratase, removes water) Crotonyl-ACP :: Also called trans-Δ²-butenoyl-ACP\n>> (**ER**, enoyl-ACP reductase, with NADPH) **Butyryl-ACP** :: Saturated, four carbons",
      "### 2. Details that are tested\n- **D or L?** Synthesis makes the **D** form. β-oxidation makes the **L** form. This is a sign that different enzymes are involved.\n- **The double bond** lies between the second and third carbons, and is *trans*. The water comes from the –OH group and a hydrogen of the neighbouring carbon.\n- **The last step** adds two hydrogen atoms. In β-oxidation an FAD-linked enzyme *made* this double bond. Here NADPH removes it."
    ],
    "2": [
      "==Before the next turn, the chain must move from **ACP₂** back to **ACP₁**.== ACP₂ is needed for the next malonyl group.",
      "### 1. Moving the chain\n>> The saturated chain is on ACP₂\n>> (an **acyltransferase** moves it) The chain is on ACP₁ :: The cysteine where the acetyl group first sat\n>> ACP₂ is free :: It takes a new malonyl group from malonyl-CoA\n>> Condensation :: Two carbons are added\n>> Reduction, dehydration, reduction",
      "### 2. How the chain grows\n>> 4 carbons\n>> 6 carbons\n>> 8 carbons\n>> (and so on) **16 carbons**"
    ],
    "3": [
      "==Each turn follows the same pattern. At **16 carbons** the cycle stops.==",
      "### 1. The three activities, in order\n1. The ketoreductase (**KR**)\n2. The dehydratase (**DH**)\n3. The enoyl reductase (**ER**)\nThey fully saturate the β-keto group. The flexible phosphopantetheine arm of the acyl carrier protein swings the chain from one active site to the next.",
      "### 2. How it ends\n>> 16 carbons :: The active site cannot hold a longer chain\n>> (**thioesterase**, TE, breaks the thioester bond by adding water) Free **palmitate** :: A saturated 16-carbon fatty acid\n>> The carrier is free for the next round",
      "### 3. Animals and bacteria\n:: Animals | Free palmitate is released.\n:: Bacteria such as *E. coli* | It is *not* released. | Palmitoyl-ACP goes directly into membrane lipids, such as triglycerides and phospholipids."
    ],
    "4": [
      "==One palmitate needs **8 acetyl-CoA, 7 ATP and 14 NADPH**.==",
      "### 1. Where each number comes from\n| What | How many | Why |\n| **Acetyl group** to start | 1 | It gives 2 carbons |\n| **Malonyl-CoA** | 7 | They give the other 14 carbons, two each |\n| **Turns of the cycle** | 7 | The first makes butyryl (4 carbons). Six more reach 16. |\n| **NADPH** | 14 | Two reductions in each turn |\n| **Carbon dioxide released** | 7 | One in each condensation. These are the same seven added to make malonyl-CoA. |\n| **ATP** | 7 | One for each malonyl-CoA |",
      "!! This is why synthesis needs a well-fed cell, with plenty of acetyl-CoA, ATP and NADPH."
    ]
  },
  "fatty-acid-biosynthesis-6": {
    "0": [
      "==**β-Oxidation** happens in the mitochondria. Each round removes two carbons in four reactions.== The fatty acid is attached to coenzyme A.",
      "### 1. The four reactions\n>> Fatty acyl-CoA\n>> (**acyl-CoA dehydrogenase**, FAD becomes FADH₂) A double bond :: Between the second and third carbons\n>> (**enoyl-CoA hydratase** adds water) An –OH on the β-carbon :: The third carbon, in the **L** form\n>> (**L-3-hydroxyacyl-CoA dehydrogenase**, NAD⁺ becomes NADH) A keto group\n>> (**thiolase**, with a new coenzyme A) Acetyl-CoA || A chain two carbons shorter :: Ready for another round\nThiolase is also called acetyl-CoA acyltransferase.",
      "### 2. What the electrons do\nFADH₂ and NADH carry their electrons to the respiratory chain to make ATP."
    ],
    "1": [
      "==Read the synthesis cycle backwards, and each step undoes a step of β-oxidation.==",
      "### 1. Side by side\n| β-oxidation | Synthesis | Synthesis enzyme |\n| *Makes* a double bond, with FAD | *Removes* a double bond, with NADPH | Enoyl-ACP reductase |\n| *Adds* water to the double bond | *Removes* water to make it | Dehydratase |\n| *Oxidises* –OH to a keto group, with NAD⁺ | *Reduces* a keto group to –OH, with NADPH | Ketoacyl reductase |\n| *Cuts off* two carbons as acetyl-CoA | *Adds* two carbons from malonyl, and loses carbon dioxide | Ketoacyl synthase |",
      "!! **The key point:** The chemistry is the same in reverse, but every enzyme is different. So the cell can switch one pathway on and keep the other off."
    ],
    "2": [
      "==Ask the same questions of both pathways, and the differences become clear.==",
      "### 1. The differences\n| Question | Synthesis | β-oxidation |\n| **How does the chain change?** | It gains two carbons per turn, from malonyl | It loses two carbons per turn, as acetyl-CoA |\n| **Where?** | Cytosol | Mitochondria |\n| **What holds the intermediates?** | **ACP**, the acyl carrier protein of the synthase | **Coenzyme A** |\n| **Which electron carriers?** | **NADPH**, which reduces | **FAD and NAD⁺**, which oxidise |\n| **Which hydroxy intermediate?** | **D** | **L** |",
      "!! Separate compartments stop the two pathways from undoing each other. Different enzymes make both of them controllable."
    ],
    "3": [
      "==NADH and NADPH differ by only one **phosphate group**. It is a tag that lets enzymes tell them apart.==",
      "### 1. Two separate pools of electrons\n| | NAD⁺ / NADH | NADPH |\n| **Used in** | *Breakdown* pathways | *Building* pathways |\n| **What it does** | NAD⁺ accepts electrons. NADH then feeds the respiratory chain. | It donates electrons |\n| **In the cytosol** | | Most is kept reduced, always ready to donate |",
      "### 2. Why synthesis uses NADPH\n- Each turn needs electrons *twice*: for the keto group and for the double bond.\n- NADPH is a stronger reducing agent than FADH₂ in these conditions.\n- With its own carrier, fat synthesis does not compete with energy production for electrons."
    ],
    "4": [
      "==Is synthesis just β-oxidation run backwards? The honest answer is “partly”.==",
      "### 1. What is the same and what is different\n:: The same | Reduction, dehydration and reduction are the reverse of three steps of β-oxidation. | So the lecture can call them a reversal.\n:: Different | The two-carbon unit is first activated to malonyl-CoA, which costs ATP. | It uses NADPH, not FAD and NAD⁺. | Intermediates are on ACP, not coenzyme A. | Its enzymes form one complex, in the cytosol.",
      "### 2. Why the separation matters\n| | Synthesis | Breakdown |\n| **After a meal** | On | Off |\n| **During fasting** | Off | On |\nThe two pathways do not cancel each other out."
    ]
  },
  "fatty-acid-biosynthesis-7": {
    "0": [
      "==The synthase always makes **palmitate** (16 carbons). Other fatty acids are made from it.==",
      "### 1. From palmitate to the others\n>> **Palmitate**\n>> Shorter fatty acids :: β-oxidation trims two carbons at a time || Longer fatty acids :: Elongation systems add two carbons at a time || With double bonds :: Made by **desaturases**"
    ],
    "1": [
      "==The main elongation system is on the **endoplasmic reticulum (ER)**.== Palmitate must first be activated to **palmitoyl-CoA**.",
      "### 1. One more round\n>> Palmitoyl-CoA :: 16 carbons\n>> (two carbons from malonyl-CoA, and carbon dioxide is lost) A keto group\n>> (reduce, remove water, reduce, with NADPH) **Stearoyl-CoA** :: 18 carbons, saturated\n>> (desaturated) **Oleate** :: The most common monounsaturated fatty acid",
      "### 2. ER system or synthase?\n| | Synthase | ER elongation |\n| **Chemistry** | The same | The same |\n| **Enzymes** | One large complex | A *separate* enzyme for each step |\n| **Chain carried on** | ACP | Coenzyme A |\nThe elongation enzymes work best on chains of up to 16 carbons. So the main product is stearoyl-CoA. Stearate is very common in the body."
    ],
    "2": [
      "==Saturated chains are rarely made longer than **18 carbons**. Unsaturated chains can reach **24**.==",
      "### 1. Why?\n:: Long saturated chain | It is straight. | It is a poor substrate. | It is rarely elongated beyond 18 carbons.\n:: Unsaturated chain | Its *cis* double bonds put a **kink** in it. | It is more compact, so the enzyme “sees” a shorter chain. | It still fits, and can be elongated to **20, 22 and 24** carbons.",
      "### 2. Why they matter\nMost very long fatty acids are **polyunsaturated**.\n- They are important parts of cell membranes, especially in the **brain and retina**.\n- They are precursors of signalling molecules."
    ],
    "3": [
      "==We cannot make **omega-3** and **omega-6** fatty acids from nothing, so their parents must come from food.==",
      "### 1. What the names mean\nCount from the methyl end of the chain. This is the **omega** end, the farthest from the carboxyl group.\n- **Omega-3 (n−3):** The first double bond is three carbons from it.\n- **Omega-6 (n−6):** The first double bond is six carbons from it.",
      "### 2. Why they are essential\nHuman desaturases add double bonds only up to the **ninth** carbon from the *carboxyl* end. They cannot reach the methyl end.",
      "### 3. The two families\n| | Omega-6 | Omega-3 |\n| **Essential parent** | **Linoleic acid**: 18 carbons, 2 double bonds | **α-Linolenic acid**: 18 carbons, 3 double bonds |\n| **Becomes** | Arachidonic acid | EPA and DHA |\n| **How** | Elongation and desaturation | Elongation and desaturation |\n!! The first double bond never moves. The body *cannot* turn an omega-6 into an omega-3, so both are needed in the diet.",
      "### 4. Omega-3 and inflammation\n- EPA and DHA are thought to have **anti-inflammatory** properties. They compete with arachidonic acid and give mediators that are less inflammatory.\n- The body makes them only slowly. The main source is marine: **oily fish and fish oils**, which carry them ready-made."
    ],
    "4": [
      "==A second elongation system works in the **mitochondrial matrix**.== It probably makes long fatty acids for the mitochondria’s own structures, such as their membranes.",
      "### 1. It runs β-oxidation in reverse\n| Enzyme | Can it run in reverse? |\n| **Thiolase** | Yes |\n| **Hydroxyacyl dehydrogenase** | Yes |\n| **Hydratase** | Yes |\n| **FAD-linked dehydrogenase** (the first step of β-oxidation) | **No** |\n!! The step that cannot be reversed is replaced by an **enoyl-CoA reductase**, which uses NADPH to reduce the double bond."
    ],
    "5": [
      "==Deck B has an extra chart of fatty acid elongation in the ER.== It is a screenshot added to the slides, not part of the lecture. Treat it as background reading until the lecturer confirms that it is examinable.",
      "### 1. What the chart shows\n>> Long-chain fatty acid\n>> (ATP attaches coenzyme A) Activated fatty acid\n>> (condensed with malonyl-CoA) Two carbons longer\n>> (reduction, dehydration, reduction) The keto group is removed",
      "### 2. What can happen next\n- **Desaturation:** Stearoyl-CoA becomes oleoyl-CoA. **Stearoyl-CoA desaturase** uses oxygen and NADPH. The electrons pass through **cytochrome b5** and its reductase.\n- **Sphingolipids:** Long-chain acyl-CoAs are used to make ceramide and sphingomyelin.\n- **Proteins:** They can also be attached to proteins."
    ]
  },
  "fatty-acid-biosynthesis-8": {
    "0": [
      "==Acetyl-CoA is made *inside* the mitochondria but is needed *outside*, and it cannot cross the inner membrane.==",
      "### 1. The problem and the answer\n>> Acetyl-CoA in the mitochondria :: From pyruvate (glucose) and amino acids\n>> (packed into) **Citrate** :: This can leave\n>> (unpacked in the cytosol) Acetyl-CoA :: Where the synthase is\nThis shuttle is the **pyruvate–malate cycle**, also called the **citrate–pyruvate cycle**.",
      "### 2. It does more than one job\n- It delivers acetyl groups to the cytosol.\n- It changes NADH into **NADPH**, which gives some of the reducing power that synthesis needs.\n- It starts with pyruvate from glycolysis, so it links fat synthesis to the breakdown of glucose."
    ],
    "1": [
      "==Follow the cycle from glucose after a meal, out to the cytosol and back.==",
      "### 1. Going out\n>> Glucose\n>> (glycolysis, in the cytosol) Pyruvate :: It enters the mitochondria\n>> (**pyruvate dehydrogenase complex**) Acetyl-CoA\n>> (**citrate synthase** adds oxaloacetate) Citrate :: It builds up when there is plenty of energy\n>> (a membrane carrier exports it, and **ATP-citrate lyase** splits it with ATP) Acetyl-CoA :: Becomes malonyl-CoA and then fatty acids || Oxaloacetate :: It must be recycled",
      "### 2. Coming back\nOxaloacetate cannot return directly.\n>> Oxaloacetate\n>> (**malate dehydrogenase**, with electrons from NADH) Malate\n>> (**malic enzyme** makes NADPH and releases carbon dioxide) Pyruvate :: It re-enters the mitochondria\n>> (**pyruvate carboxylase**, with ATP and carbon dioxide) Oxaloacetate :: Ready for another acetyl group"
    ],
    "2": [
      "==The cycle uses **two ATP** for each acetyl group, and turns one NADH into one NADPH.==",
      "### 1. In the mitochondria\n| Enzyme | From | To | Cost or gain |\n| **Pyruvate dehydrogenase** | Pyruvate | Acetyl-CoA | Makes NADH, releases carbon dioxide |\n| **Pyruvate carboxylase** | Pyruvate | Oxaloacetate | Uses **ATP** |\n| **Citrate synthase** | Acetyl-CoA and oxaloacetate | Citrate | |",
      "### 2. In the cytosol\n| Enzyme | From | To | Cost or gain |\n| **ATP-citrate lyase** | Citrate | Acetyl-CoA and oxaloacetate | Uses **ATP** |\n| **Malate dehydrogenase** | Oxaloacetate | Malate | Uses NADH |\n| **Malic enzyme** | Malate | Pyruvate | Makes **NADPH**, releases carbon dioxide |",
      "!! The two ATP are used at ATP-citrate lyase and at pyruvate carboxylase. The cycle crosses the mitochondrial membrane twice."
    ],
    "3": [
      "==The electrons start on **NADH** and end on **NADPH**. Malate carries them between the two.==",
      "### 1. The electron swap\n>> NADH :: Made in glycolysis, when glucose is plentiful\n>> (malate dehydrogenase puts them into oxaloacetate) **Malate**\n>> (malic enzyme puts them onto NADP⁺) **NADPH** :: The form that fat synthesis needs",
      "### 2. Where the cytosol gets its NADPH\nThere are two major sources in liver and fat cells. Together they give the **fourteen** NADPH for each palmitate.\n:: Malic enzyme | From malate.\n:: Pentose phosphate pathway | From glucose-6-phosphate."
    ],
    "4": [
      "==The pyruvate–malate cycle ties fat synthesis to the rest of metabolism.==",
      "### 1. Why it matters\n@@ Place | It moves acetyl groups from the mitochondria, as citrate, to the cytosol\n@@ NADPH | It changes NADH into NADPH through malic enzyme, for the two reduction steps of each turn\n@@ Glucose | Glycolysis supplies the pyruvate. Citrate builds up and leaves only when the cell has more energy than it needs.\n@@ Cost | It uses ATP at ATP-citrate lyase and at pyruvate carboxylase",
      "!! This is why a diet rich in **carbohydrate** leads to fat being made and stored. Making fat costs energy, so the body does it only when it is well fed."
    ]
  }
};
