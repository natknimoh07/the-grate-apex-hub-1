// The easy-reading text of this topic (Settings → Easy reading, data/easy-reading/index.ts): lesson id → section index → paragraphs.
// The notes everyone else reads are in data/teaching/. Line syntax: data/lesson-marks.ts. Written with scripts/reading/apply.mjs.
import type { Teaching } from '@/data/teaching/types';

export const teaching: Teaching = {
  "blood-coagulation-and-fibrinolysis-1": {
    "0": [
      "==Blood must stay liquid in the vessels, but turn solid within *minutes* when a vessel is cut.== Clotting proteins circulate in an **inactive** form, ready to be switched on.",
      "### 1. A cascade\nMost clotting factors are **serine proteases**. They cut other proteins at bonds next to the amino acid **arginine**.\n>> A tiny trigger :: Trace amounts of the first factors\n>> Each activated enzyme activates many of the next\n>> The signal is **amplified** at every step, like a pyramid\n>> Large amounts of fibrinogen become a clot",
      "### 2. What keeps it safe\n- **Inhibitors** in the blood mop up small amounts of activated factors. A weak stimulus, below a threshold, does not start the cascade.\n- **Flowing blood** carries activated factors away, so clotting stays local.\n- The **liver** does most of the clearing.",
      "### 3. Similar cascades in the blood\n| Cascade | What it does |\n| **Fibrinolysis** | Dissolves clots |\n| **Kinins**, such as bradykinin | Dilate blood vessels |\n| **Complement** | Part of the immune system |"
    ],
    "1": [
      "==**Haemostasis** means stopping bleeding. It has three overlapping steps.==",
      "### 1. The three steps\n>> **1. The vessel constricts** :: Less blood flows through it\n>> **2. Platelets form a soft plug** :: They stick to the exposed tissue and to each other. Collagen activates them, and they release substances that attract and activate more.\n>> **3. Fibrin makes it firm** :: The coagulation cascade makes a tough mesh, which traps red cells and gives a stable clot",
      "### 2. When it goes wrong\nA clot inside an *intact* vessel is a **thrombus**. It blocks the flow and can cause heart attacks and strokes."
    ],
    "2": [
      "==The cascade can start in two ways. Both lead to **factor X**, and then to **fibrin**.==",
      "### 1. Intrinsic pathway (an abnormal surface)\n>> Blood touches exposed collagen\n>> Factor **XII** :: With kallikrein and kininogen\n>> Factor **XI**\n>> Factor **IX**\n>> (with factor **VIIIa**, phospholipid and calcium) Factor **X**\n==Factor VIII speeds this step about a **thousand-fold**.== This is why its absence (haemophilia A) causes such severe bleeding.",
      "### 2. Extrinsic pathway (tissue damage)\n>> Damaged tissue exposes **tissue factor** (factor III)\n>> (binds and activates) Factor **VII**\n>> Factor **X**\nIt is short and fast. It is the *main* way clotting starts in the body.",
      "### 3. Common pathway\n>> Factor **Xa**, with factor **Va**\n>> (converts prothrombin, factor II) **Thrombin**\n>> (cuts fibrinogen, factor I) **Fibrin**\n>> (factor **XIIIa** cross-links it) A strong clot",
      "!! Factors **V** and **VIII** and **tissue factor** are *not* enzymes. They are helper proteins, called **cofactors**, which speed up the enzymes."
    ],
    "3": [
      "==The intrinsic pathway starts when **factor XII** meets a surface it sees as abnormal.==",
      "### 1. Which surfaces?\n| In the body | In the laboratory |\n| Collagen and other parts of a damaged vessel wall | **Glass** and **kaolin** (a clay) activate it. Blood clots quickly in a glass tube. |\n| Bacterial toxins: endotoxins of gram-negative bacteria, and wall products of gram-positive bacteria | **Silicone** and some plastics do *not*. They are used to keep blood liquid. |\n| Some fatty acids | |\n| Antigen–antibody complexes | |",
      "### 2. The contact system\nIt is factor XII, **prekallikrein** and **high-molecular-weight kininogen**.\n>> A little factor XII is activated\n>> It activates kallikrein\n>> Kallikrein activates more factor XII :: The system amplifies itself",
      "### 3. What else it does\n- It helps to activate the clot-dissolving system.\n- It makes **bradykinin**.\n- It activates parts of **complement**.",
      "!! People who lack factor XII or its partners do *not* bleed abnormally. So the **extrinsic** pathway is the main starter in the body."
    ],
    "4": [
      "==The factors are numbered in roughly the order they were *discovered*, not the order they work.== Many have older names, often after the first patients.",
      "### 1. The factors\n| Factor | Name | What it is |\n| **I** | Fibrinogen | It becomes fibrin |\n| **II** | Prothrombin | The precursor of thrombin |\n| **III** | Tissue factor | It starts the extrinsic pathway |\n| **IV** | Calcium | |\n| **V** | Proaccelerin | Cofactor |\n| **VI** | | *There is none.* It turned out to be activated factor V. |\n| **VII** | | Serine protease |\n| **VIII** | Antihaemophilic factor | Cofactor |\n| **IX** | Christmas factor | Serine protease |\n| **X** | Stuart–Prower factor | Serine protease |\n| **XI** | | Serine protease |\n| **XII** | Hageman factor | Serine protease |\n| **XIII** | Fibrin-stabilising factor | A **transglutaminase**. It cross-links fibrin. |",
      "### 2. Where they are made\n- **Liver:** Most of them. Severe liver disease therefore causes bleeding.\n- **Need vitamin K:** Factors **II, VII, IX and X**. Lack of vitamin K, and drugs such as **warfarin**, impair clotting.\n- **Lining of blood vessels:** Von Willebrand factor, which helps platelets to stick."
    ]
  },
  "blood-coagulation-and-fibrinolysis-2": {
    "0": [
      "==**Platelets** (thrombocytes) are small, disc-shaped fragments of large bone marrow cells called **megakaryocytes**.==",
      "### 1. What they are like\n- They have *no nucleus*.\n- They have mitochondria and other structures, so they are metabolically active.\n- There is roughly **one** platelet for every **twenty** red cells.",
      "### 2. What their granules hold\n| Dense granules | α-Granules |\n| **ADP**, which attracts and activates more platelets | Platelet factor 4 |\n| ATP | β-Thromboglobulin |\n| **Calcium**, needed for clotting | **Platelet-derived growth factor**, which helps to heal the wound |\n| **Serotonin**, which constricts blood vessels | Fibrinogen and von Willebrand factor |",
      "### 3. What they do in haemostasis\n>> **Stick** :: To exposed collagen, with the help of von Willebrand factor\n>> **Change shape and release** their granules\n>> **Stick to each other** :: This forms the plug\n>> **Give a surface** :: Their phospholipid membrane is where clotting factors assemble",
      "!! The lecture asks you to read further on platelet function. It is central to bleeding disorders and anti-platelet drugs."
    ],
    "1": [
      "==**Fibrinogen** is the raw material of the clot. **Thrombin** cuts it into **fibrin**.==",
      "### 1. What fibrinogen looks like\n- **Six chains:** Two each of **Aα**, **Bβ** and **γ**.\n- **Two halves:** They are symmetrical and joined at the middle.\n- **Under the electron microscope:** Three knobs joined by two rods. The central knob is where the halves meet.",
      "### 2. In the blood\nIt is a large, long protein at high concentration in plasma. While it is intact, it stays dissolved and does not clump.",
      "### 3. What thrombin does\nThrombin cuts **four** peptide bonds near the middle of the molecule. Each is between an **arginine** and a **glycine**."
    ],
    "2": [
      "==Thrombin removes four small peptides, called **fibrinopeptides**. What is left is the **fibrin monomer**.==",
      "### 1. What is cut off\n- **Two A peptides**, from the Aα chains.\n- **Two B peptides**, from the Bβ chains.\nThe fibrin monomer still has almost all of the original molecule.",
      "### 2. Why fibrinogen does not clot by itself\n| Before the cut | After the cut |\n| The peptides carry a large **negative** charge. They are rich in aspartate and glutamate. Peptide B also has a sulphated tyrosine. | The charge is gone |\n| The central knobs **repel** each other | Hidden binding sites are **exposed** |\n| The molecules stay apart in solution | The monomers stick together by themselves |",
      "### 3. From monomer to clot\n>> Fibrin monomers\n>> (stick end to middle) Long strands\n>> (branch and join) A mesh of fibrin fibres\n>> (traps blood cells) **Clot**"
    ],
    "3": [
      "==The first fibrin mesh is soft. **Factor XIII** makes it strong with **covalent cross-links**.==",
      "### 1. From soft to firm\n>> Soft mesh :: Held only by weak, non-covalent attractions\n>> (thrombin activates) **Factor XIIIa** :: A transglutaminase\n>> (joins a **glutamine** on one fibrin to a **lysine** on the next, and releases ammonia) Firm, stable clot :: It can stand the pressure of the blood",
      "### 2. If factor XIII is missing\n- Clots are too weak.\n- The person bleeds *after* the clot seems to have formed.\n- Wounds heal poorly."
    ]
  },
  "blood-coagulation-and-fibrinolysis-3": {
    "0": [
      "==**Thrombin** is the central enzyme of clotting.==",
      "### 1. How it is made\n>> **Prothrombin** (factor II) :: Inactive, in the blood\n>> (factor **Xa** with factor **Va**, on phospholipid, cuts it in two places) **Thrombin**",
      "### 2. What it is like\n- It has two chains, **A** and **B**. The B chain closely resembles trypsin, chymotrypsin and elastase.\n- It is a **serine protease**. A serine in its active site does the cutting.\n- It cuts bonds between **arginine and glycine**.",
      "### 3. What it does\n| Target | Effect |\n| **Fibrinogen** | Becomes fibrin |\n| **Factors V, VIII and XIII** | Activated |\n| **Platelets** | Activated |\n!! Thrombin speeds up its *own* production. This is a powerful **positive feedback** loop. Several anticoagulant drugs target it."
    ],
    "1": [
      "==Clotting happens on **surfaces**, mainly the phospholipid membranes of activated platelets.==",
      "### 1. Why it stays at the injury\n>> Platelets are activated at the wound\n>> **Negatively charged phospholipids** appear on their surface :: They are normally hidden inside\n>> Clotting factors bind and are concentrated enormously\n>> Their reactions speed up, *only here*",
      "### 2. Calcium is the bridge\nBoth the clotting factors and the phospholipid are negatively charged. ==**Calcium** joins them.== Without it the factors cannot bind, and clotting stops.",
      "### 3. Used in the laboratory\n- **Citrate, oxalate and EDTA** bind calcium tightly, so blood in the tube or in storage cannot clot.\n- **Adding calcium back** lets clotting start again. This is how clotting tests are started."
    ],
    "2": [
      "==Factors **II, VII, IX and X** need **vitamin K** so that they can grip calcium.== They are called the **prothrombin complex**.",
      "### 1. What vitamin K does\n>> Glutamate, near the start of each protein :: One carboxyl group. It binds calcium *weakly*.\n>> (a liver enzyme that needs **vitamin K** adds a carboxyl group) **γ-Carboxyglutamate** :: Two carboxyl groups, like a pincer. It grips calcium *strongly*.\n>> (through calcium) The factor attaches to the phospholipid membrane\n>> It can be activated\nThis is a **post-translational** change. It is made after the protein is built.",
      "### 2. Without vitamin K\nThe factors are still made, but they lack the extra carboxyl groups. They cannot bind calcium, so they do not work.",
      "### 3. Drugs that use this\n| | Warfarin and dicoumarol | Heparin |\n| **How** | They block the recycling of vitamin K | |\n| **Speed** | *Days*, because they act on the making of new factors | *Rapid* |\n| **Use** | To prevent thrombosis. In larger doses they are rat poisons, which kill by causing bleeding. | When a quick effect is needed |"
    ],
    "3": [
      "==Lack of **vitamin K** causes **bleeding**.==",
      "### 1. Where we get it\n- Green vegetables\n- Bacteria in the gut\nIt is fat-soluble, so its absorption depends on **bile**.",
      "### 2. When it is lacking\n- Bile cannot reach the intestine, as in **obstructive jaundice**.\n- Fat is poorly absorbed, as in **malabsorption**.\n- Nutrition is poor.",
      "### 3. Why newborn babies are at risk\n| Reason | Why |\n| **Placenta** | Little vitamin K crosses it |\n| **Mother** | Her intake may be low |\n| **Liver** | It is immature and makes little bile |\n| **Gut** | It has no bacteria yet to make vitamin K |\n!! Babies are routinely given an **injection of vitamin K at birth**. It prevents **haemorrhagic disease of the newborn**."
    ],
    "4": [
      "==**Haemophilia** is an inherited bleeding disorder caused by lack of a clotting factor.==",
      "### 1. The types\n| Type | Factor lacking | How common |\n| **Haemophilia A** | **VIII** | The commonest, over **80%** |\n| **Haemophilia B** (Christmas disease) | **IX** | About **15%** |\n| **Haemophilia C** | **XI** | Rare |\n| **Congenital parahaemophilia** | **V** | Rare |\nA and B have similar effects, because VIII and IX act together to activate factor X in the intrinsic pathway.",
      "### 2. How A and B are inherited\nThey are **X-linked recessive**.\n:: Men | They have only one X. | One faulty copy makes them *affected*.\n:: Women | One faulty copy usually makes them *carriers* without symptoms.",
      "### 3. What the patient has\n- Too much bleeding after injury or surgery.\n- Spontaneous bleeding deep in the body: into **joints** (haemarthrosis), which damages them over time, and into **muscles**.\n- Bleeding in the head and neck can block the airway.\n- Bleeding into the brain can be fatal.\n- Blood may appear in the urine.\n**Treatment:** Replace the missing factor."
    ],
    "5": [
      "==**Von Willebrand factor (vWF)** is not an enzyme. It is a sticky **bridge**.== It is a large glycoprotein made by the lining of blood vessels and by megakaryocytes.",
      "### 1. Its two jobs\n- It helps platelets to stick to exposed **collagen**, especially in fast-flowing blood.\n- It carries **factor VIII** in the blood and protects it from being broken down.",
      "### 2. Too little or too much\n:: Lacking or faulty | **Von Willebrand disease**, the *most common* inherited bleeding disorder. | Platelets do not stick properly, and factor VIII may fall. | Bleeding from the gums and nose, and heavy periods.\n:: High levels | Found in many cardiovascular, cancer and connective tissue diseases. | They may increase the risk of thrombosis.\n:: Other abnormalities | Involved in **thrombotic thrombocytopenic purpura**.",
      "### 3. Kallikreins\nThey are another family of serine proteases.\n>> **Plasma kallikrein** :: Part of the contact system\n>> (cuts kininogen) **Bradykinin**\n>> Vessels dilate and become leaky\n>> Redness, swelling and pain of acute inflammation"
    ]
  },
  "blood-coagulation-and-fibrinolysis-4": {
    "0": [
      "==Clotting must stay at the injury. If it spread, the blood would solidify.==",
      "### 1. What keeps it local\n| Mechanism | How |\n| **Fibrin** | As the clot forms, it binds thrombin and holds it there. So the clot removes the last active enzyme of the cascade. |\n| **Flowing blood** | It dilutes activated factors and carries them away |\n| **Plasma inhibitors** | They inactivate the factors |\n| **Liver and macrophages** of the reticuloendothelial system | They remove the factors from the blood |\n| **Other proteases** | They break the factors down |\n!! Clotting is strong at the wound but does not go far beyond it."
    ],
    "1": [
      "==**Antithrombin III** is the most important natural inhibitor of clotting.== It is a protein in the plasma.",
      "### 1. What it blocks\nIt binds **thrombin** in an *irreversible* complex and inactivates it for good. It also inhibits factors **IXa, Xa and XIa**, and plasmin.",
      "### 2. Heparin makes it fast\n>> Antithrombin alone :: It works fairly slowly\n>> (**heparin** binds it and changes its shape) It grips the clotting enzymes about a **hundred** times better\n>> Thrombin is neutralised almost instantly\nHeparin is a negatively charged polysaccharide, a **glycosaminoglycan**. It is found in mast cells near blood vessels and on the vessel lining.",
      "### 3. In the clinic\n- **Heparin as a drug:** It acts within *minutes*, unlike warfarin. It is used for a clot in the lung or leg.\n- **Inherited lack of antithrombin III:** These people are prone to dangerous thrombosis."
    ],
    "2": [
      "==**Fibrinolysis** dissolves clots. The enzyme is **plasmin**.== A clot must be removed when the wound has healed. Plasmin is also called fibrinolysin, and is a protease similar to trypsin.",
      "### 1. How plasmin is made\n>> **Plasminogen** :: Inactive, in the blood\n>> (an activator) **Plasmin**\n>> (cuts insoluble fibrin) **Fibrin degradation products** :: Small and soluble",
      "### 2. The activators\n| Activator | Where it comes from |\n| **Tissue plasminogen activator (TPA)**, the most important | The lining of blood vessels, especially when damaged |\n| One made in the blood | Factor XII and kallikrein |\n| **Urokinase** | The kidney. It keeps the urinary tract free of clots. |",
      "### 3. Why it acts only on the clot\n- Plasminogen **sticks** to fibrin and becomes part of the clot.\n- TPA also binds strongly to fibrin. It works much better when both are on the fibrin.\n- The plasmin formed binds tightly to the fibrin.\n- Plasmin that escapes is quickly inactivated by **antiplasmins**, including α₂-macroglobulin. So it does not destroy clotting factors in the rest of the body."
    ],
    "3": [
      "==Aspirin stops platelets. Thrombolytic drugs dissolve clots that are already there.==",
      "### 1. How aspirin works\n>> Activated platelets make **thromboxane A₂** from arachidonic acid :: The key enzyme is **COX-1** (cyclo-oxygenase-1)\n>> Thromboxane A₂ makes other platelets aggregate\n>> (**aspirin** attaches an acetyl group to a serine in the active site) COX-1 is blocked *permanently*\n>> No thromboxane",
      "### 2. Why a small daily dose is enough\nPlatelets have no nucleus, so they cannot make new enzyme. ==The effect lasts for the platelet’s whole life, about **ten days**.== Low-dose aspirin is used to prevent heart attacks and strokes.",
      "### 3. Thrombolytic drugs (“clot-busters”)\nThey activate **plasminogen**, so plasmin dissolves the clot.\n@@ Examples | **Streptokinase** (made by streptococcus bacteria), **urokinase** and **tissue plasminogen activator**\n@@ When | Soon after a heart attack or stroke caused by a clot, to reopen the artery\n@@ Also for | Clots in the lungs (**pulmonary embolism**), deep veins and catheters\n@@ Main risk | **Bleeding**"
    ]
  }
};
