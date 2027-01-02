// The easy-reading text of this topic (Settings → Easy reading, data/easy-reading/index.ts): lesson id → section index → paragraphs.
// The notes everyone else reads are in data/teaching/. Line syntax: data/lesson-marks.ts. Written with scripts/reading/apply.mjs.
import type { Teaching } from '@/data/teaching/types';

export const teaching: Teaching = {
  "heme-metabolism-1": {
    "0": [
      "==**Haem** is a small, flat molecule with an iron atom at its centre.== It is not a protein. It is a **prosthetic group**, a non-protein part that is tightly attached to a protein and gives it its function.",
      "### 1. What haem does in each protein\nThe protein around the haem decides what job it does.\n| Protein | What the haem does |\n| **Haemoglobin**, in red blood cells | It binds oxygen reversibly, so oxygen can be *carried* |\n| **Myoglobin**, in muscle | It binds oxygen reversibly, so oxygen can be *stored* |\n| **Cytochromes** of the mitochondrial respiratory chain | Its iron switches between two charge states and passes electrons along to make ATP |\n| **Catalase and peroxidases** | Break down hydrogen peroxide |\n| **Tryptophan pyrrolase** | Breaks down the amino acid tryptophan |\n| **Cytochrome P450** | Modifies drugs and toxins |\n| **Nitric oxide synthase** | Makes the signalling gas nitric oxide |\n| **Guanylyl cyclase** | Senses nitric oxide |",
      "!! So many vital proteins depend on haem that nearly *every* cell can make it."
    ],
    "1": [
      "==All **porphyrins** are built on one ring, called **porphin**.== Haem belongs to this family.",
      "### 1. How the ring is built\n>> **Pyrrole** :: A five-membered ring of four carbons and one nitrogen\n>> (four pyrroles are joined in a circle by four one-carbon **methene bridges**, –CH=) **Porphin** :: A large, flat ring, also called a macrocycle",
      "### 2. Why porphyrins are coloured\nThe ring is highly **unsaturated**. It has many alternating double bonds, and these absorb visible light strongly.\n- Haem makes blood **red**.\n- The related chlorophyll makes plants **green**.",
      "### 3. The pocket for a metal\nThe four pyrrole nitrogens point inwards. They make a perfect pocket for a metal ion.\n| Molecule | Metal |\n| **Haem** | Iron |\n| **Chlorophyll** | Magnesium |\n| **Vitamin B₁₂** | Cobalt |",
      "!! Porphin itself has *no* side chains. Different porphyrins have different groups attached round the edge."
    ],
    "2": [
      "==Porphyrins are named after their **side chains**, which change step by step as haem is made.== Each pyrrole has two outer positions, so there are **eight** in all.",
      "### 1. The three types, in order\n>> **Uroporphyrin** :: One acetate and one propionate on each pyrrole\n>> (each acetate loses a carbon dioxide and becomes a methyl) **Coproporphyrin** :: One methyl and one propionate on each pyrrole\n>> (two of the four propionates become vinyl groups) **Protoporphyrin** :: Four methyls, two vinyls and two propionates",
      "### 2. Know the groups\n@@ Acetate (A) | –CH₂–COO⁻\n@@ Propionate (P) | –CH₂–CH₂–COO⁻\n@@ Methyl | –CH₃\n@@ Vinyl | –CH=CH₂",
      "### 3. Where the names come from\n- **Uro**porphyrin was first found in *urine*.\n- **Copro**porphyrin was first found in *faeces*. “Copro” means dung.\n- They appear in these same places in diseases of haem synthesis."
    ],
    "3": [
      "==The same side chains can be arranged in different orders, which gives **isomers**. Only **type III** leads to haem.==",
      "### 1. Type I and type III\nThere are four possible uroporphyrins, called I to IV. Only types I and III occur in nature.\n| | Type I | Type III |\n| **Pattern** | AP-AP-AP-AP | AP-AP-AP-**PA** |\n| **Shape** | Symmetrical. It repeats all the way round. | Asymmetrical. One pyrrole is turned round. |\n| **Leads to haem?** | No | **Yes** |",
      "### 2. How many isomers?\n| Porphyrin | Kinds of side chain | Isomers |\n| **Uroporphyrin** | Two (acetate and propionate) | 4 |\n| **Coproporphyrin** | Two (methyl and propionate) | 4 |\n| **Protoporphyrin** | Three | **15** |",
      "!! The *ninth* of these fifteen is **protoporphyrin IX**. It is the one in haem and in all haem proteins."
    ],
    "4": [
      "==**Haem** is protoporphyrin IX with an iron atom in its centre. It is called **ferroprotoporphyrin IX**.==",
      "### 1. The side chains of protoporphyrin IX\nThey are numbered 1 to 8 around the ring.\n| Group | Positions |\n| **Methyl** | 1, 3, 5 and 8 |\n| **Vinyl** | 2 and 4 |\n| **Propionate** | 6 and 7 |\nThe two propionates are the longest side chains, and they are negatively charged. In haemoglobin they point out towards the water. The rest of the haem is tucked inside the protein.",
      "### 2. The six bonds of iron\n- **Four** go to the nitrogens, in the plane of the ring.\n- **One** goes to a **histidine** of the protein.\n- **One** is where **oxygen** binds.\nThe last two lie above and below the ring.",
      "### 3. The two states of iron\n:: Ferrous, Fe²⁺ | It *can* bind oxygen.\n:: Ferric, Fe³⁺ | It *cannot* bind oxygen. | Haemoglobin with ferric iron is called **methaemoglobin**.\n!! Red cells have enzymes that constantly reduce methaemoglobin back to the ferrous form."
    ]
  },
  "heme-metabolism-2": {
    "0": [
      "==Haem is built from **glycine** and **succinyl-CoA**. The first step joins them to make **ALA**.==",
      "### 1. Step 1\n>> Glycine :: An amino acid || Succinyl-CoA :: From the citric acid (TCA) cycle\n>> (**ALA synthase**, with vitamin B₆) **ALA** :: δ-aminolevulinic acid\n>> (released) Coenzyme A || Carbon dioxide :: From the carboxyl group of glycine",
      "### 2. Key facts\n@@ Enzyme | δ-aminolevulinate synthase (**ALA synthase**)\n@@ Where | Inside the **mitochondria**, where succinyl-CoA is made\n@@ Cofactor | **Pyridoxal phosphate**, the active form of vitamin B₆\n@@ ALA | A five-carbon compound with an amino group at one end and a keto group in the middle",
      "### 3. Why it matters\n- Vitamin B₆ deficiency can cause **anaemia**, because the enzyme needs it.\n- ==This is the **committed step**.== Once ALA is made, it can only go on towards haem. So this is where the pathway is controlled."
    ],
    "1": [
      "==All the **nitrogen** of haem comes from glycine. Most of the **carbon** comes from succinyl-CoA.== Experiments with radioactively labelled glycine and acetate showed this.",
      "### 1. Where each atom comes from\n| Atoms | Number | Source |\n| **Nitrogen** | 4 | Glycine. Each was the amino group of one glycine molecule, and each pyrrole carries one. |\n| **Carbon** | 8 | The central (**α**) carbon of glycine |\n| **Carbon** | 26 | Succinyl-CoA |\n| **Carbon, total** | **34** | |",
      "!! *No* carbon comes from the carboxyl carbon of glycine. It is lost as carbon dioxide in the first step.",
      "### 2. The link to energy metabolism\n>> Acetate\n>> Acetyl-CoA\n>> TCA cycle\n>> Succinyl-CoA\n>> Haem"
    ],
    "2": [
      "==In step 2, two molecules of ALA join to make **porphobilinogen (PBG)**, the first molecule with a **pyrrole** ring.==",
      "### 1. Step 2\n>> ALA || ALA\n>> (**ALA dehydratase**, which needs zinc) **PBG**\n>> (two molecules of water are lost) Four PBG will later make the porphyrin ring",
      "### 2. The side chains of PBG\n- An acetate\n- A propionate\n- An **aminomethyl** group, which later forms the bridges between pyrroles",
      "### 3. Key facts\n@@ Other names | ALA dehydrase, porphobilinogen synthase\n@@ Where | The **cytosol**, so ALA must leave the mitochondria\n@@ Metal | **Zinc**\n!! **Lead** can displace the zinc and block the enzyme. This is one of the main effects of lead poisoning."
    ],
    "3": [
      "==In step 3, four PBG molecules are joined in a line by **porphobilinogen deaminase**.== It is also called uroporphyrinogen I synthase.",
      "### 1. Why “deaminase”?\nAs each PBG is added, its aminomethyl group forms a bridge to the next pyrrole. Its amino group is released as **ammonium**.",
      "### 2. How the enzyme holds the chain\n>> The enzyme makes its own **primer** from two PBG :: A dipyrromethane, joined to the enzyme through the sulphur of a cysteine\n>> Four more PBG are added to the end, one at a time\n>> A chain of **six** pyrroles :: A linear hexapyrrole, still attached\n>> (the enzyme cuts between the second and third) **Hydroxymethylbilane** :: The four newest pyrroles, a linear tetrapyrrole || The primer :: It stays on the enzyme for the next round"
    ],
    "4": [
      "==In step 4 the straight chain is closed into a ring. An enzyme is needed to make the right isomer, **type III**.==",
      "### 1. Two ways to close the ring\n| | Without the enzyme | With the enzyme |\n| **What happens** | The chain closes by itself | **Uroporphyrinogen III synthase** (cosynthase) flips the *last* pyrrole over |\n| **Order** | AP-AP-AP-AP | AP-AP-AP-PA |\n| **Product** | Uroporphyrinogen **I**, symmetrical | Uroporphyrinogen **III**, asymmetric |\n| **Becomes haem?** | No | **Yes** |\nThe flip probably goes through an unusual **spiro**-shaped intermediate. Normally the enzyme is fast, so nearly all the chain goes to type III.",
      "### 2. If the cosynthase is deficient\n>> **Congenital erythropoietic porphyria**\n>> Type I isomer builds up\n>> It cannot become haem, so it is excreted\n>> Its derivatives cause severe **light sensitivity**",
      "### 3. Porphyrinogen or porphyrin?\n:: Porphyrinogen (“-ogen”) | Fewer double bonds. | **Colourless**. | All the intermediates of the pathway are these.\n:: Porphyrin | It forms when a porphyrinogen is oxidised. | **Coloured**. | This happens at the end of the pathway, or abnormally."
    ]
  },
  "heme-metabolism-3": {
    "0": [
      "==In step 5, the four **acetate** side chains each lose a carbon dioxide and become **methyl** groups.==",
      "### 1. Step 5\n>> Uroporphyrinogen III\n>> (**uroporphyrinogen decarboxylase**) **Coproporphyrinogen III** :: One methyl and one propionate on each pyrrole",
      "### 2. Key facts\n@@ Where | The **cytosol**, like the previous three enzymes\n@@ If deficient | **Porphyria cutanea tarda**, described in a later lesson"
    ],
    "1": [
      "==In step 6, two of the four **propionates** become **vinyl** groups.== They are the ones at positions **2 and 4**.",
      "### 1. Step 6\n>> Coproporphyrinogen III :: It moves back into the **mitochondria**\n>> (**coproporphyrinogen oxidase**) **Protoporphyrinogen IX**",
      "### 2. What happens to each propionate\n>> –CH₂–CH₂–COO⁻\n>> (loses a carbon dioxide and two hydrogens) –CH=CH₂ :: A vinyl group\nIt is a decarboxylation *and* an oxidation, so it is called an **oxidative decarboxylation**.\n!! The two propionates at positions **6 and 7** stay in the finished haem."
    ],
    "2": [
      "==The last two steps make the coloured ring, and then put the **iron** in.== Both are in the mitochondria.",
      "### 1. Steps 7 and 8\n>> Protoporphyrinogen IX :: Colourless\n>> (**protoporphyrinogen oxidase** removes six hydrogens) **Protoporphyrin IX** :: Intensely coloured, with alternating double bonds all round the ring\n>> (**ferrochelatase** inserts Fe²⁺) **Haem** :: The iron binds the four nitrogens\nFerrochelatase is also called **haem synthase**. It sits on the inner mitochondrial membrane.",
      "### 2. Iron comes last\nThe iron is added only at the very end, when the ring is fully built.\n>> Iron is lacking, or ferrochelatase is blocked (as in lead poisoning)\n>> Protoporphyrin builds up in red cells\n>> (zinc may go in instead of iron) **Zinc protoporphyrin** :: A useful laboratory marker"
    ],
    "3": [
      "==Haem synthesis starts in the **mitochondria**, moves to the **cytosol**, and returns to the mitochondria to finish.==",
      "### 1. Where each enzyme works\n| Place | Enzymes |\n| **Mitochondria** (start) | ALA synthase, because succinyl-CoA is made there |\n| **Cytosol** (middle four) | ALA dehydratase, PBG deaminase, uroporphyrinogen III synthase and uroporphyrinogen decarboxylase |\n| **Mitochondria** (last three) | Coproporphyrinogen oxidase, protoporphyrinogen oxidase and ferrochelatase |",
      "### 2. Questions to check yourself\n?? Why does the last step happen in the mitochondria?\n=> Haem is needed there for the cytochromes, and the iron is put in there.\n?? Can a mature red cell make haem?\n=> No. It has lost its mitochondria.\n?? Why can some of these enzymes be measured in red cells?\n=> Red cells still have the four cytosolic enzymes.\n?? Which enzyme needs a metal to work?\n=> Only ALA dehydratase. It needs zinc."
    ]
  },
  "heme-metabolism-4": {
    "0": [
      "==**ALA synthase** controls haem synthesis. It is usually the slowest step, so it sets the rate of the whole pathway.==",
      "### 1. Why it must be controlled\nHaem is essential. But its precursors are toxic when they build up, and free haem can damage cells. So the cell makes only what it needs.",
      "### 2. Haem switches ALA synthase off\nThis is **feedback**. It happens in most cells, including the liver. When haem is plentiful:\n- It represses the **transcription** of the ALA synthase gene, so less enzyme is made.\n- It **inhibits** the enzyme already present.\n- It can block the **transport** of new enzyme into the mitochondria.",
      "### 3. When haem is used up\n>> The liver makes more cytochrome P450 :: For example, to break down a drug\n>> Haem is used up\n>> The repression is lifted\n>> More ALA synthase is made",
      "### 4. Developing red cells are different\n| | Liver and most cells | Developing red cells |\n| **Controlled by** | Haem | The supply of **iron**, sensed as iron–sulphur clusters |\n| **Enzyme** | The usual ALA synthase | A different version |\n!! This makes sense. A red cell must make a lot of haem, as much as its iron allows. Its own haem must not shut the pathway down."
    ],
    "1": [
      "==Developing **red cells** make about **85%** of the body’s haem. The **liver** is the other main producer.==",
      "### 1. Compare the two\n| | Red cells in the bone marrow | Liver |\n| **Use of haem** | To build haemoglobin | Mostly to make **cytochrome P450**, which breaks down drugs and toxins |\n| **Demand** | Haem also stimulates the making of globin, so the two are produced together | It changes greatly, because many drugs increase P450 |\n| **Control** | Spread over several steps: ferrochelatase, PBG deaminase and the iron-sensitive ALA synthase | Mainly ALA synthase, the **rate-limiting** step |\n| **When it stops** | For good, when the cell matures and loses its mitochondria and nucleus | |",
      "!! This is why drugs that induce liver enzymes can trigger attacks of the **hepatic** porphyrias."
    ],
    "2": [
      "==A red cell needs one haem for every globin chain. **Hemin** keeps the two in balance.==",
      "### 1. Why balance matters\n:: Too much globin | The chains precipitate.\n:: Too much haem | Free haem damages the cell.",
      "### 2. What hemin does\nHemin is haem with *ferric* iron.\n>> Free haem builds up\n>> (is oxidised to) **Hemin**\n>> Represses ALA synthase :: Less new haem || Inhibits the eIF2 kinase :: More globin\n>> The extra globin combines with the extra haem",
      "### 3. The kinase switch\nThe **kinase** phosphorylates **eIF2**, a factor needed to start translation. This switches protein synthesis off.\n| | Plenty of haem | Haem is scarce |\n| **Kinase** | Inhibited by hemin | Active |\n| **eIF2** | Stays active | Switched off |\n| **Globin** | Made | *Not* made, as there is no haem to pair with it |"
    ],
    "3": [
      "==**Hemin** is used as a drug to treat acute attacks of **porphyria**.== It works especially in acute intermittent porphyria.",
      "### 1. How it works\n>> In an attack, the toxic precursors **ALA** and **PBG** build up in the liver\n>> Hemin is given by intravenous infusion\n>> The liver takes it up\n>> It represses ALA synthase, like the body’s own haem\n>> Less ALA and PBG are made, and their levels fall",
      "### 2. Hemin and hematin\n| | Hemin | Hematin |\n| **What it is** | Haem with ferric iron and a **chloride** | The chloride is replaced by a **hydroxide** |\n| **Remember** | The drug is called Panhematin | It is the “**X factor**” of *Haemophilus influenzae* |\nThe two names are sometimes used for each other.\n!! *Haemophilus influenzae* cannot make haem itself. This is why it is grown on agar containing blood."
    ]
  },
  "heme-metabolism-5": {
    "0": [
      "==If one enzyme is missing, the pathway is broken at that point, and you can **predict** many features of the disease.==",
      "### 1. What follows a block\n>> **One enzyme is missing or faulty**\n>> Before the block :: Substrate and intermediates build up || After the block :: Less final product || To the side :: Another pathway makes an unusual product\n>> The accumulated substances may be excreted in the urine :: Or deposited in tissues, where they cause damage",
      "### 2. Apply it to haem\n==Each **porphyria** is a deficiency of *one* enzyme of haem synthesis.== The intermediates that build up depend on which enzyme it is."
    ],
    "1": [
      "==The **porphyrias** are a group of rare diseases. Most are **autosomal dominant**.==",
      "### 1. Why many carriers stay well\nThey have one faulty gene and one normal gene, so they have about *half* of the enzyme. This usually makes enough haem.",
      "### 2. What sets off an attack\n>> A trigger :: Drugs (such as barbiturates), chemicals, alcohol, fasting or hormonal changes\n>> The liver needs more cytochrome P450\n>> The repression of ALA synthase is lifted\n>> More ALA is made\n>> The partly blocked enzyme cannot keep up\n>> Toxic precursors build up\n**Sunlight** can also trigger the forms that affect the skin.",
      "### 3. The symptoms depend on what builds up\n:: Too much ALA and PBG | They affect the **nervous system**. | Abdominal pain. | Neuropsychiatric symptoms.\n:: Too much porphyrin | Porphyrins absorb light. | The **skin** is damaged by sunlight.",
      "### 4. Treatment\n@@ Acute attack | **Hemin**. It represses ALA synthase, so precursors stop building up.\n@@ Prevention | Avoid the triggers"
    ],
    "2": [
      "==Each step of haem synthesis has its own porphyria.==",
      "### 1. Which enzyme, which porphyria?\n| Enzyme that is deficient | Porphyria |\n| **ALA dehydratase** | ALA dehydratase porphyria (very rare) |\n| **PBG deaminase** | Acute intermittent porphyria |\n| **Uroporphyrinogen III cosynthase** | Congenital erythropoietic porphyria. Type I isomers build up. |\n| **Uroporphyrinogen decarboxylase** | Porphyria cutanea tarda |\n| **Coproporphyrinogen oxidase** | Hereditary coproporphyria |\n| **Protoporphyrinogen oxidase** | Variegate porphyria |\n| **Ferrochelatase** | Erythropoietic protoporphyria |",
      "### 2. The pattern to remember\n:: Early block | ALA and PBG build up. | They are *not* light-sensitive. | **Nerve and abdominal** symptoms.\n:: Late block | Porphyrins build up. | They *are* light-sensitive. | **Skin** symptoms.\n:: Both | Hereditary coproporphyria and variegate porphyria can give both."
    ],
    "3": [
      "==**Acute intermittent porphyria** is a deficiency of **PBG deaminase**, and it does *not* affect the skin.==",
      "### 1. Key facts\n@@ Enzyme | **Porphobilinogen deaminase**, which joins PBG units into a chain\n@@ Main organ | The liver. It is a **hepatic** porphyria.\n@@ Inheritance | **Autosomal dominant**\n@@ What builds up | **PBG and ALA**, with some uroporphyrin, in the blood and urine\n@@ Urine | It may **darken on standing**, as the PBG oxidises\n@@ Skin | Not affected, because ALA and PBG are not light-sensitive",
      "### 2. What an attack looks like\n| Body | Mind and nerves |\n| Severe **abdominal pain** | Anxiety |\n| Vomiting | Confusion |\n| Constipation | Hallucinations |\n| | Weakness from nerve damage |\nThese are called **neurovisceral** symptoms.",
      "### 3. Triggers and treatment\n- **Triggers:** Drugs, alcohol, fasting and hormonal changes.\n- **Treatment:** **Hemin** and **glucose**. Both reduce ALA synthase."
    ],
    "4": [
      "==**Porphyria cutanea tarda** is a deficiency of **uroporphyrinogen decarboxylase**, and its main problem is the **skin**.==",
      "### 1. Key facts\n@@ Main organ | The liver. It is a **hepatic** porphyria.\n@@ Inheritance | The inherited form is **autosomal dominant**\n@@ Acquired forms | Common. They go with alcohol, liver disease and excess iron.\n@@ What builds up | **Uroporphyrinogen**, which is excreted in the urine\n@@ “Tarda” | It means *late*. Symptoms typically begin in adulthood.",
      "### 2. How light damages the skin\n>> Porphyrinogens are deposited in the skin\n>> (oxidised to) Porphyrins, which absorb light\n>> (light strikes them, and they react with oxygen) **Reactive oxygen species** :: Oxygen radicals\n>> Skin damage",
      "### 3. What the patient has\nThis is **cutaneous photosensitivity**.\n- Blisters\n- Fragile skin\n- Scarring on sun-exposed areas, such as the backs of the hands\n!! Avoiding sunlight is part of the treatment."
    ],
    "5": [
      "==**Lead** mainly blocks two enzymes: **ALA dehydratase** (most strongly) and **ferrochelatase**.== Its effects look like a porphyria.",
      "### 1. How lead blocks ALA dehydratase\nThe enzyme holds **zinc** with the sulphur groups of cysteine. Lead binds strongly to these same sites in place of zinc and inactivates it.",
      "### 2. What builds up\n>> **Lead**\n>> ALA dehydratase blocked :: ALA builds up in the blood and urine || Ferrochelatase blocked :: Protoporphyrin gets no iron. Zinc goes in instead, as **zinc protoporphyrin**.\n>> Less haem is made :: The patient becomes **anaemic**\n>> (the repression of ALA synthase is lifted) ALA rises even more\n**Coproporphyrin** also appears in the urine.",
      "### 3. Why the nerves suffer\nThe symptoms are like those of acute intermittent porphyria: abdominal pain and nerve damage.\n- **ALA** looks like **GABA**, the brain’s inhibitory transmitter. It may disturb nerve signals.\n- ALA can make reactive oxygen species.\n- Lead also damages the nervous system *directly*.",
      "### 4. The laboratory tests\n| Test | What it shows |\n| Raised **ALA** in urine, and low **ALA dehydratase** activity in red cells | *Recent* exposure |\n| Raised **zinc protoporphyrin** in red cells | Exposure over the life of the red cells, which is *months* |"
    ]
  },
  "heme-metabolism-6": {
    "0": [
      "==Most of the haem that is broken down comes from old **red blood cells**, which live for about **120 days**.==",
      "### 1. The end of a red cell\n>> A red cell ages and becomes stiffer\n>> Macrophages of the **reticuloendothelial system** remove it, especially in the **spleen**\n>> Its haemoglobin is broken down\n>> Haem",
      "### 2. The smaller sources\n- **Other haem proteins:** Cytochrome P450 of the liver, myoglobin, catalase and the respiratory chain cytochromes.\n- **Ineffective erythropoiesis:** Red cells destroyed while still developing in the bone marrow. This increases greatly in **pernicious anaemia** and **thalassaemia**.",
      "!! **Number to know:** The body makes about **250–300 mg** of bilirubin each day. Most comes from the haemoglobin of old red cells."
    ],
    "1": [
      "==**Haem oxygenase** starts the breakdown of haem. It opens the porphyrin ring.==",
      "### 1. The reaction\n>> Haem\n>> (**haem oxygenase**, with oxygen and electrons from NADPH) The ring opens at the **α-methene bridge**\n>> Carbon monoxide :: The carbon of the bridge || Iron :: Recycled to make new haem || Biliverdin :: The open chain\nThe α-methene bridge lies between the two pyrroles that carry vinyl groups.",
      "### 2. Carbon monoxide\n- This is the *only* reaction in the body that makes carbon monoxide (**CO**).\n- It is breathed out through the lungs.\n- A small fraction of our haemoglobin always carries it.",
      "### 3. Two features of the enzyme\n- **Induced by its substrate:** When more haem needs breaking down, more enzyme is made.\n- **Acts only on haem:** It does not break down protoporphyrin *without* iron."
    ],
    "2": [
      "==Haem becomes green **biliverdin**, and then orange-yellow **bilirubin**.==",
      "### 1. The two steps\n>> Haem\n>> (haem oxygenase) **Biliverdin IXα** :: Green, a straight chain of four pyrroles\n>> (**biliverdin reductase**, in the cytosol, with NADPH) **Bilirubin IXα** :: Orange-yellow. Hydrogen is added to the central bridge.",
      "### 2. You can see it in a bruise\n| Colour | Pigment |\n| **Purple-black** | Haemoglobin |\n| **Green**, over the following days | Biliverdin |\n| **Yellow** | Bilirubin |\nThen it fades away."
    ],
    "3": [
      "==An old red cell is broken down inside a **macrophage**, and its parts are reused or removed.==",
      "### 1. What happens to each part\n>> The macrophage engulfs the red cell :: **Phagocytosis**\n>> It is digested in a **phagolysosome**\n>> Globin :: Broken into amino acids, which are reused || Iron :: Stored or sent to the marrow || Porphyrin ring :: Becomes bilirubin",
      "### 2. Where the iron goes\n| Choice | How |\n| **Stored in the macrophage** | As **ferritin** or haemosiderin |\n| **Released into the blood** | It binds **transferrin**, the carrier protein. The copper-containing protein **ceruloplasmin** helps. Transferrin takes it to the bone marrow to make new red cells. |",
      "### 3. Where the bilirubin goes\nIt leaves the macrophage. The liver has not changed it yet, so it is called **unconjugated bilirubin**. ==It is insoluble in water, so it travels in the blood bound to **albumin**.=="
    ]
  },
  "heme-metabolism-7": {
    "0": [
      "==Unconjugated bilirubin is poorly soluble and **toxic**, especially to the brain, so it is carried on **albumin**.== It may also bind to some α-globulins.",
      "### 1. From the spleen into the liver cell\n>> Bilirubin from the spleen and other sites\n>> (bound to) **Albumin** :: It keeps bilirubin in solution and out of the brain\n>> Liver :: Bilirubin is released and taken up across the membrane that faces the blood\n>> (held inside the cell by) **Ligandin** and other carrier proteins\n>> The enzymes that process it"
    ],
    "1": [
      "==The liver makes bilirubin **water-soluble** by joining it to **glucuronic acid**. This is **conjugation**.==",
      "### 1. The reaction\n>> Bilirubin :: It has two propionate side chains\n>> (**UGT** adds two glucuronic acids from UDP-glucuronate, by ester bonds) **Bilirubin diglucuronide** :: Conjugated bilirubin\n>> (pumped actively into) Bile canaliculi\n>> Intestine",
      "### 2. Key facts\n@@ Enzyme | UDP-glucuronyl transferase (**UGT**)\n@@ Where | The endoplasmic reticulum of the liver cell\n@@ Glucuronic acid | A sugar acid, supplied in the activated form **UDP-glucuronate**",
      "### 3. Unconjugated or conjugated?\n| | Unconjugated | Conjugated |\n| **Soluble in water?** | No | Yes |\n| **In the blood** | Bound to albumin | |\n| **Can appear in urine?** | **No** | **Yes**, if it builds up in the blood |"
    ],
    "2": [
      "==Gut **bacteria** turn bilirubin into **urobilinogen**, which gives the stool and urine their colours.==",
      "### 1. In the gut\n>> Conjugated bilirubin :: The intestinal lining does not absorb it well\n>> (bacteria remove the glucuronic acid, in the end of the small intestine and the colon) Bilirubin\n>> (bacteria reduce it) **Urobilinogens** :: Colourless, also called stercobilinogens",
      "### 2. Where urobilinogen goes\n| How much | Where it goes | Result |\n| **Most** | It stays in the gut and is oxidised to **stercobilins** | **Brown** stools |\n| **Some** | It is absorbed into the blood. The liver puts most of it back into the bile. | The **enterohepatic circulation** |\n| **A little** | It escapes to the kidneys and is oxidised to **urobilin** | **Yellow** urine |",
      "!! If bile cannot reach the gut, as in a blocked bile duct, the stools become **pale**."
    ],
    "3": [
      "==**Jaundice** is a yellow colour of the skin and the whites of the eyes, caused by too much bilirubin in the blood.== It is a sign, not a disease.",
      "### 1. Ask where the problem is\n| | Prehepatic | Hepatic | Posthepatic (obstructive) |\n| **Where** | Before the liver | In the liver | Bile cannot drain, within the liver or in the ducts outside it |\n| **What is wrong** | Too much bilirubin is made, usually by **haemolysis** | The liver is damaged, or one step is faulty | The flow of bile is **blocked** |\n| **What rises** | *Unconjugated*. The liver cannot conjugate it fast enough. | It depends on the step | *Conjugated*. It backs up into the blood. |",
      "### 2. Causes\n:: Prehepatic | Blood group incompatibility (ABO or Rhesus). | G6PD deficiency. | Sickle cell disease. | Thalassaemia.\n:: Hepatic | Viral hepatitis. | Alcohol and paracetamol overdose. | Wilson’s disease. | α₁-antitrypsin deficiency. | Autoimmune hepatitis.\n:: Posthepatic, within the liver | Drugs such as oral contraceptives. | Primary biliary cirrhosis. | Inflammation of the bile ducts.\n:: Posthepatic, outside the liver | Gallstones. | Tumours, such as cancer of the head of the pancreas.",
      "### 3. The inherited liver defects\n| Syndrome | Step that fails | What rises |\n| **Gilbert’s and Crigler–Najjar** | Uptake or conjugation | Unconjugated |\n| **Dubin–Johnson and Rotor** | Excretion of conjugated bilirubin | Conjugated |",
      "!! In obstructive jaundice the urine is **dark** and the stools are **pale**."
    ],
    "4": [
      "==Many newborn babies become slightly yellow, because their **UDP-glucuronyl transferase** is not yet fully active.==",
      "### 1. Why it happens\n>> Before birth :: The placenta removed bilirubin\n>> After birth :: The baby’s liver must do it, but its enzyme is not ready\n>> (at the same time) The baby breaks down extra red cells\n>> Unconjugated bilirubin builds up",
      "### 2. Is it dangerous?\n:: Usually no | It fades as the liver matures.\n:: If it rises very high | It crosses into the brain and damages it. | This is **kernicterus**. | High levels must be treated.",
      "### 3. Phototherapy\n>> Blue light on the skin\n>> The shape of bilirubin changes\n>> **Photoisomers** :: More water-soluble and less toxic\n>> They leave in bile and urine *without* conjugation\n>> Bilirubin falls"
    ]
  }
};
