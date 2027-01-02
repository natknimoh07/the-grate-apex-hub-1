// The easy-reading text of this topic (Settings → Easy reading, data/easy-reading/index.ts): lesson id → section index → paragraphs.
// The notes everyone else reads are in data/teaching/. Line syntax: data/lesson-marks.ts. Written with scripts/reading/apply.mjs.
import type { Teaching } from '@/data/teaching/types';

export const teaching: Teaching = {
  "collagen-synthesis-1": {
    "0": [
      "==**Structural proteins** hold the body together and give tissues their shape and strength.== Proteins are the working molecules of the body, and they can be grouped by the jobs they do.",
      "### 1. The jobs of proteins\n| Job | Examples |\n| **Give structure** | Keratin in hair and nails, and the proteins of the extracellular matrix |\n| **Transport** | Haemoglobin carries oxygen. Albumin carries many small molecules in the blood. |\n| **Regulate** | The protein hormone insulin |\n| **Catalyse reactions** | The enzymes |\n| **Produce movement** | Actin and myosin in muscle |",
      "### 2. Structural proteins are different from enzymes\n:: Enzymes | Usually compact and **globular**.\n:: Structural proteins | Long and **fibrous**. | Often arranged in regular, repeating structures. | This gives them great strength or elasticity.",
      "### 3. Two to know\n- **Keratin:** The tough protein of skin, hair and nails in humans. In other animals it is in fur, hooves, claws and scales.\n- **Collagen:** ==It is the most important structural protein in the body.=="
    ],
    "1": [
      "==Structural proteins are divided by where they work: in or on cells, or outside them.==",
      "### 1. Inside or on the surface of cells\n- **Cytoskeleton:** A network of protein filaments. It gives cells their shape and lets them move.\n- **Cell wall proteins:** Found in organisms that have a cell wall.\n- **Proteins that cross the membrane:** An example is the **integrins**. They connect the inside of a cell to its surroundings.",
      "### 2. Outside cells\nThe **extracellular matrix** is the material that fills the spaces between cells and holds tissues together. It has two main fibrous proteins.\n:: Collagen | It gives **strength**. | It resists stretching.\n:: Elastin | It gives **elasticity**. | Tissues can stretch and spring back."
    ],
    "2": [
      "==Connective tissue supports and binds the body’s organs. It is made of cells scattered in a large amount of extracellular matrix.==",
      "### 1. What is in it?\n| Part | What it is | Its job |\n| **Fibroblasts** | Cells | They make the matrix |\n| **Macrophages** | Cells | They clean up debris and fight infection |\n| **Mast cells** | Cells | They release histamine |\n| **Collagen** | Fibres | Strength |\n| **Elastic fibres** | Fibres | Stretch |\n| **Ground substance** | A gel of hyaluronan, proteoglycans and glycoproteins | It holds water and resists compression |",
      "### 2. How a cell is joined to the matrix\nCells do not just float in the matrix. They are attached to it, so they can sense and respond to their surroundings.\n>> Collagen fibre :: Outside the cell\n>> (is bound by) **Fibronectin** :: A large extracellular protein\n>> (its RGD sequence is recognised by) **Integrin** :: A receptor that crosses the cell membrane\n>> (through several linking proteins) Actin filaments :: The cytoskeleton inside the cell\n!! Integrins link the matrix outside to the skeleton inside. Forces and signals can then pass across the membrane.",
      "### 3. Details to remember\n- **Fibronectin** has separate binding regions for collagen, for heparin (part of the ground substance), for other fibronectin molecules and for cells.\n- **RGD** is a short sequence of three amino acids: arginine–glycine–aspartate. It lies in the cell-binding region.\n- **Integrins** have two subunits, **α** and **β**. Both pass through the cell membrane."
    ],
    "3": [
      "==**Fibroblasts** are the most common cells of connective tissue, and they are its builders.==",
      "### 1. What fibroblasts make\n- **Ground substance:** It is made of hyaluronan and proteins, which form glycosaminoglycans and proteoglycans.\n- **Fibre proteins:** Collagen and elastin.",
      "### 2. The related cells\n| Cell | What it does |\n| **Chondrocytes** | Specialised cells that make cartilage |\n| **Osteocytes and osteoblasts** | Specialised cells that make bone |\n| **Mesenchymal cells** | The **stem cells** of connective tissue. After injury they divide and differentiate to replace lost cells, such as fibroblasts and fat cells. |\n| **Myofibroblasts** | Fibroblasts that have changed during wound healing |",
      "### 3. Myofibroblasts: helpful or harmful?\nThey contain contractile **α-smooth muscle actin**, like smooth muscle.\n:: In normal healing | They pull the edges of a wound together. | They make large amounts of collagen.\n:: If they persist or are overactive | They make *too much* collagen. | This causes keloids and hypertrophic scars. | It also causes fibrotic diseases such as **scleroderma**."
    ],
    "4": [
      "==Skin heals in four overlapping phases, and making new matrix, especially collagen, is central to all of it.==",
      "### 1. The four phases\n>> **1. Haemostasis** :: Begins within seconds\n>> **2. Inflammation** :: Hours to days\n>> **3. Proliferation** :: Days to about a week\n>> **4. Remodelling** :: Weeks to months",
      "### 2. What happens in each phase\n| Phase | What happens |\n| **Haemostasis** | The damaged vessels constrict. Platelets gather and a fibrin clot forms. This stops the bleeding and gives a temporary framework. Platelets also release growth factors, such as **TGF-β**, which call other cells to the wound. |\n| **Inflammation** | **Neutrophils** arrive first to kill bacteria. **Macrophages** follow. They engulf debris and bacteria and release more growth factors. |\n| **Proliferation** | **Fibroblasts** multiply and make new collagen and other matrix. New blood vessels grow into the area (**angiogenesis**). This forms red, granular new tissue called **granulation tissue**. The skin cells grow across to cover the wound. |\n| **Remodelling** | The collagen is reorganised and cross-linked. The scar matures and becomes paler and flatter. The wound slowly gains strength. |\n!! A scar never becomes quite as strong as the original skin."
    ],
    "5": [
      "==The kind of scar depends on how much collagen is laid down and how it is organised.==",
      "### 1. Compare the scars\n| Scar | Collagen | How it looks |\n| **Normal** | A balanced amount | Flat and pale |\n| **Atrophic** | Too little new tissue | Sunken, as in some acne scars |\n| **Hypertrophic** | Too much | Raised, but it stays *within* the original wound. It may flatten over time. |\n| **Keloid** | Too much | A raised, firm growth that extends *beyond* the original wound. It does not regress. |",
      "!! Hypertrophic scars and keloids both come from **overactive myofibroblasts**, which make too much collagen."
    ]
  },
  "collagen-synthesis-2": {
    "0": [
      "==**Collagen** is the most abundant protein in mammals. It is about a quarter of all the protein in the body.==",
      "### 1. What it is\n- It is not one protein. It is a *family* of related fibrous proteins.\n- It is the main structural part of skin, bone, tendon, cartilage, blood vessels and teeth. It gives them their strength.\n- Its fibres are **insoluble**.\n- Its fibres have high **tensile strength**, which means they are very strong when pulled. ==Weight for weight, they can be stronger than steel wire.==",
      "### 2. What it does\n:: In mature tissues | Its role is mainly structural.\n:: In developing tissues | It also guides how cells move and organise themselves.",
      "### 3. The fibres are arranged to suit the tissue\n| Tissue | Arrangement | Why |\n| **Tendon** | Parallel | It resists pulling in *one* direction |\n| **Skin, bone and cornea** | In layers, each at an angle to the next, like plywood | It resists forces in *several* directions |\n!! In the **cornea**, this exact arrangement also makes the tissue transparent."
    ],
    "1": [
      "==There are many types of collagen. Each is made of three chains, called **α chains**, which may be identical or different.== The types are numbered with Roman numerals and grouped by the structure they form.",
      "### 1. Fibril-forming collagens (long fibres)\n| Type | Where it is found | Note |\n| **I** | Bone, skin, tendons, ligaments and the cornea | The most abundant, about **90%** of the body’s collagen. It has two α1(I) chains and one α2(I) chain. |\n| **II** | Cartilage, the intervertebral disc and the vitreous of the eye | |\n| **III** | Skin, blood vessels and internal organs | Often alongside type I |\n| **V** | With type I | It forms fibrils together with type I |\n| **XI** | With type II | It forms fibrils together with type II |",
      "### 2. The other groups\n:: Fibril-associated (IX and XII) | They do *not* form fibrils themselves. | They attach to the surface of other fibrils. | They link fibrils to each other and to the matrix.\n:: Network-forming (IV and VII) | They make sheets, not fibres. | **Type IV** forms a mesh in the basal lamina (basement membrane) under epithelia. | **Type VII** forms anchoring fibrils that attach the epidermis to the tissue below.\n:: Membrane-crossing (XVII) | They cross the cell membrane. | They help to anchor cells.",
      "### 3. Which type, which disease?\n@@ Type I defect | Affects **bone**: osteogenesis imperfecta\n@@ Type III defect | Affects **blood vessels and skin**\n@@ Type IV defect | Affects the **kidneys’ filtering membranes**"
    ],
    "2": [
      "==The basic unit of collagen is **tropocollagen**: three chains wound round each other into a **triple helix**.==",
      "### 1. How it is built\n>> One chain :: About a thousand amino acids long\n>> (coils by itself into) A **left-handed** helix :: About three residues per turn\n>> (three of them twist the opposite way into) A **right-handed** superhelix :: Tropocollagen",
      "### 2. Its size and shape\n- **Length:** About **3000 Å** (300 nm).\n- **Width:** Only about **15 Å**. It is very long and thin, like a rope.\n- **Each chain:** It is *not* the α-helix of most proteins. It is more extended. Chains of the amino acid **proline** take the same shape, because collagen is rich in proline.\n- **Which chains:** This depends on the type of collagen.",
      "### 3. Why is it so strong?\nThe two levels twist in *opposite* directions. ==As in a real rope, tension pulls the strands tighter together and does not unravel them.=="
    ],
    "3": [
      "==Collagen repeats one pattern: **glycine–X–Y**. X is often proline, and Y is often hydroxyproline.==",
      "### 1. Why glycine?\nGlycine is the smallest amino acid. It makes up a **third** of all the residues.\n>> Every third residue faces the centre of the helix\n>> (but) The centre is crowded\n>> (so only) **Glycine** fits :: Its side chain is a single hydrogen atom",
      "### 2. What each special amino acid does\n| Amino acid | Its job |\n| **Glycine** | It fits in the crowded centre |\n| **Proline and hydroxyproline** | Their rigid rings help to fix the chain in its extended, helical shape |\n| **Hydroxyproline** | It forms hydrogen bonds that stabilise the triple helix |\n| **Hydroxylysine** | It gives sites for cross-links and for attaching sugars |\nHydroxyproline and hydroxylysine are *modified* amino acids. They are rarely found in other proteins.",
      "### 3. Fibrous or globular?\n:: Fibrous proteins | Repeating sequences are typical. | Examples are silk, elastin and collagen.\n:: Globular proteins | Repeating sequences are rare. | Their irregular sequences let them fold into complex shapes."
    ]
  },
  "collagen-synthesis-3": {
    "0": [
      "==Making collagen starts *inside* the fibroblast and finishes *outside* it.== Every step is needed. Failure at any step can cause disease.",
      "### 1. Inside the cell\n>> The chains are made on ribosomes :: On the rough endoplasmic reticulum\n>> **Hydroxylation** :: Hydroxyl groups are added to some proline and lysine, while the chains are still separate\n>> **Glycosylation** :: Some of the new hydroxylysines receive sugar groups\n>> The three chains join :: Disulphide bonds between extra pieces at the C-terminal ends hold them, and help the helix form correctly\n>> **Triple helix** forms :: Now called **procollagen**, with extension pieces at both ends\n>> Secretion from the cell",
      "### 2. Outside the cell\n>> **Procollagen**\n>> (enzymes cut off the extension pieces) **Tropocollagen**\n>> (molecules assemble themselves near the cell surface) **Fibrils**\n>> (covalent cross-links form) Mature, strong collagen **fibres**",
      "### In short\n@@ Inside | Make, hydroxylate, add sugar, wind, secrete\n@@ Outside | Cut, assemble, cross-link"
    ],
    "1": [
      "==Hydroxyproline and hydroxylysine are made *after* the chain is built. This is a **post-translational modification**.==",
      "### 1. How they get there\n>> Ordinary proline and lysine\n>> (are built into) The collagen chain\n>> (special enzymes add hydroxyl groups) Hydroxyproline || Hydroxylysine",
      "### 2. Questions to check yourself\n?? Is there a code for hydroxyproline in the genetic code?\n=> No. There is none for hydroxylysine either.\n?? If free hydroxyproline is given to cells, is it built into collagen?\n=> No.\n?? What is a post-translational modification?\n=> A change made after the protein chain has been built.",
      "!! The hydroxylation enzymes, and everything they need, are essential for normal collagen. One of their essential helpers is **vitamin C**."
    ],
    "2": [
      "==**Prolyl-4-hydroxylase** adds a hydroxyl group to proline, and vitamin C keeps it working.==",
      "### 1. What the enzyme needs\nIt is a **dioxygenase**, which means it uses *both* atoms of a molecule of oxygen.\n- **Iron** at its active site, in the **ferrous** (Fe²⁺) form\n- **Molecular oxygen**\n- **α-ketoglutarate**\n- **Ascorbate** (vitamin C)",
      "### 2. Where the two oxygen atoms go\n>> O₂ :: Iron activates it\n>> (one atom each) To proline :: Makes **hydroxyproline** || To α-ketoglutarate :: Splits it into **succinate** and carbon dioxide",
      "### 3. What vitamin C does\n>> Ferrous iron, Fe²⁺ :: The enzyme works\n>> (sometimes oxidised to) Ferric iron, Fe³⁺ :: The enzyme is inactive\n>> (ascorbate reduces it back to) Ferrous iron, Fe²⁺ :: The enzyme works again\n!! This is why vitamin C is needed to make collagen.",
      "### 4. Who must eat vitamin C?\n:: Cannot make it | Humans, other primates and guinea pigs. | They must get it from the diet.\n:: Can make it | Most other animals."
    ],
    "3": [
      "==Hydroxylation happens inside the cell, on new chains, *before* the triple helix forms.==",
      "### 1. When prolyl hydroxylase works\nIt acts only on proline that is:\n- Part of a newly made collagen chain, *not* free proline.\n- Not yet wound into the triple helix. The helix hides the prolines from the enzyme.\n- Just before a glycine. This is the **Y** position of glycine–X–Y.",
      "### 2. The enzymes, sorted by job\n| Enzyme | What it does | Where | What it needs |\n| **Prolyl-4-hydroxylase** | Adds –OH to proline | Inside the cell, before the helix | Fe²⁺, oxygen, α-ketoglutarate and vitamin C |\n| **Prolyl-3-hydroxylase** | Adds –OH to a few prolines at carbon 3 | | |\n| **Lysyl hydroxylase** | Adds –OH to a few lysines at carbon 5 | Inside the cell, before the helix | Fe²⁺, oxygen, α-ketoglutarate and ascorbate |\n| **Glycosyl transferases** | Add sugar to hydroxylysine. The hydroxylases do *not*. | | |\n| **Lysyl oxidase** | Makes the aldehyde *allysine* for cross-links | *Outside* the cell | **Copper**. It does *not* use α-ketoglutarate. |",
      "### 3. The proof that hydroxylation matters\n>> **α,α′-bipyridyl** :: A chemical that binds iron\n>> (pulls the iron out of) Prolyl hydroxylase :: It stops working\n>> Collagen without hydroxyproline\n>> (at body temperature) No stable triple helix :: It becomes helical only below about **24 °C**\n==Hydroxyproline is what makes the collagen helix stable at body temperature.==",
      "!! **Exams test this as true or false pairs.** In vitamin C deficiency the enzymes *still* need oxygen and α-ketoglutarate. They are slow because their iron is no longer kept as Fe²⁺."
    ],
    "4": [
      "==The triple helix is held together by a very large number of *weak* **hydrogen bonds** working together.==",
      "### 1. What happens when it is heated\n>> Tropocollagen in solution\n>> (heat breaks the hydrogen bonds) The helix suddenly falls apart :: This is called **melting**\n>> Separate, randomly coiled chains :: **Gelatin**\nThis is why cooking softens tough meat, and why bones boiled for soup make a jelly.",
      "### 2. What you can measure as it warms\nThese changes come together, within a few degrees, because all the bonds cooperate.\n- **Viscosity** falls sharply. Long stiff rods become loose coils.\n- **Optical rotation** changes, because the helix is lost.\n- **Hydrogen bonds** break, and the product is gelatin.\n!! The graph of helix against temperature is **S-shaped** (*sigmoidal*). It is *not* a parabola.",
      "### 3. Two temperatures\n@@ Tm | The **melting temperature**. Half of the helical structure has been lost.\n@@ Ts | The **shrinkage temperature**. It is for intact collagen fibres. The fibres suddenly shrink.",
      "### 4. What makes the helix more stable?\n==The more proline and hydroxyproline there is, the higher the melting temperature.== These two are together called **imino acids**.\n| Collagen from | Imino acids | Melts at about |\n| **Calf skin** (warm-blooded mammal) | Rich | **39 °C** |\n| **Cod** (cold-water fish) | Much less | **16 °C** |\nThe collagen of each species is just stable enough for its body temperature. Evolution has tuned the hydroxyproline to the animal’s environment.",
      "### 5. Do covalent bonds hold it together?\nNo, not within one molecule. Covalent bonds join molecules *to each other*. Their number rises with age, so old collagen is stiffer."
    ],
    "5": [
      "==Some hydroxylysines carry a **disaccharide** made of galactose and glucose.==",
      "### 1. How the sugars are added\n>> Hydroxylysine in a new chain :: Before the triple helix forms\n>> (galactosyl transferase adds) **Galactose** :: On the hydroxyl group\n>> (glucosyl transferase adds) **Glucose** :: On the galactose",
      "### 2. How much sugar?\n| Collagen | Sugar | How it packs |\n| **Type I**, in tendon | Very few units per molecule | Tightly packed fibres |\n| **Type IV**, in the lens capsule and basement membranes | Many | Looser networks |\nThe sugars are thought to influence how the molecules pack together."
    ]
  },
  "collagen-synthesis-4": {
    "0": [
      "==Outside the cell, **procollagen peptidases** cut the extension pieces off procollagen and leave **tropocollagen**.==",
      "### 1. From procollagen to fibre\n>> Procollagen :: Extra pieces, called **propeptides**, at both ends of each chain\n>> (procollagen peptidases cut) Tropocollagen\n>> (assembles into) Fibres\nThe peptidases control *where* and *when* fibres form.",
      "### 2. What the extension pieces do\n- They bring the three chains together in the right register, so the triple helix forms correctly. Disulphide bonds at the C-terminal end do this.\n- They keep procollagen **soluble**. It cannot assemble into fibres too early inside the cell, where they would cause damage.\n- They may help to guide procollagen out of the cell.",
      "### 3. The two ends are not alike\n| | Amino-terminal | Carboxy-terminal |\n| **Disulphide bonds within each chain** | Yes | Yes |\n| **Disulphide bonds between the three chains** | No | **Yes** |\n| **Glycine–X–Y repeat** | No | No |\n| **Part of the main triple helix** | No | No |\n| **Removed by** | Procollagen peptidases, outside the cell | Procollagen peptidases, outside the cell |\n!! **Common trap:** *Collagenases* cannot remove these pieces. A collagenase cuts the *finished* triple helix.",
      "### 4. If the peptidases are deficient\nCollagen fibres form poorly. This happens in some forms of **Ehlers-Danlos syndrome**."
    ],
    "1": [
      "==Collagen molecules line up by themselves, each row shifted by about a **quarter** of a molecule’s length.==",
      "### 1. Why they assemble by themselves\n:: Most proteins | They fold into compact shapes. | Their side chains are tucked inside.\n:: Collagen | Its triple helix is long and extended. | Many side chains are exposed on the surface. | They interact with neighbouring molecules, so fibrils form spontaneously.",
      "### 2. The quarter-staggered arrangement\n- **Between rows:** Each row is shifted by about a quarter of a molecule relative to the next.\n- **Within a row:** The molecules are not joined end to end. There is a gap of about **400 Å** between one molecule and the next.",
      "### 3. Why it matters\n@@ Banding | Overlaps and gaps give the fibrils a **banded** look under the electron microscope\n@@ Bone | The gaps are thought to be where **calcium phosphate** crystals begin to form when bone is mineralised"
    ],
    "2": [
      "==A new fibril is not yet strong. Its strength comes from **covalent cross-links**.== They tie chains together within each molecule and between neighbouring molecules.",
      "### 1. How a cross-link forms\n>> Lysine (or hydroxylysine) side chain\n>> (**lysyl oxidase**, which contains copper) **Allysine** :: The amino group at the end is now an aldehyde\n>> (two allysines join by an aldol condensation) **Aldol cross-link**\n>> (a histidine can add to it) The product\n>> (links through a Schiff base to) A further side chain, such as hydroxylysine :: **Four** side chains are now joined\n!! Lysyl oxidase needs **copper**. This is why copper deficiency weakens connective tissue.",
      "### 2. How much cross-linking?\n| More cross-links | Fewer cross-links |\n| Tendons that bear great loads, such as the **Achilles tendon** | Flexible tissues |\n| **Older** people | Younger people |\n==Cross-linking increases with age. This is one reason why tissues become stiffer and less elastic.=="
    ]
  },
  "collagen-synthesis-5": {
    "0": [
      "==**Scurvy** is caused by a lack of **vitamin C** (ascorbic acid) in the diet.== It was once common among sailors on long voyages without fresh fruit and vegetables.",
      "### 1. From no vitamin C to weak tissue\n>> No vitamin C\n>> Iron in prolyl hydroxylase is not kept ferrous\n>> Prolines are not properly hydroxylated\n>> Collagen is less stable :: It has a lower melting temperature\n>> No strong fibres at body temperature\n>> (as old collagen is replaced) Tissues gradually weaken",
      "### 2. What the patient has\n| Place | What you see |\n| **Blood vessels** | Fragile walls. They bleed easily from the gums, around hair follicles, into the joints and into other organs. |\n| **Gums and teeth** | The gums are swollen and inflamed, the breath smells and teeth loosen |\n| **Wounds** | They heal poorly, and old scars may reopen |\n| **Whole body** | Listless, loss of appetite and wasting |\n| **Infants** | Bone formation is disturbed. The limbs are painful and tender. |",
      "### 3. Diagnosis and cure\n@@ Diagnosis | Mainly the clinical picture and a history of poor diet. No test is completely reliable.\n@@ Blood test | Vitamin C is low in the **white blood cells**\n@@ Cure | Give vitamin C"
    ],
    "1": [
      "==**Ehlers-Danlos syndrome** is a group of rare inherited diseases in which collagen is made abnormally.==",
      "### 1. The known causes\nDifferent forms have different defects, and many are not fully understood.\n- A defect in making **type III** collagen.\n- Lack of the **procollagen peptidases**, which remove the extension pieces.\n- Poor **hydroxylation of lysine**.\n- Lack of **lysyl oxidase**, which forms the cross-links.",
      "### 2. What the patient has\n:: Joints | Unusually flexible. | They bend beyond the normal range (**hypermobility**).\n:: Skin | It stretches much further than normal. | It bruises easily. | It tears or splits after minor injuries.\n:: Blood vessels | Affected in some forms. | They may rupture.",
      "### 3. Type VII: the proof in the skin\n>> Peptidase is lacking, or its cutting site is altered\n>> The extension pieces stay on\n>> The skin has normal α1 and α2 chains, *and* **pro-α1** and **pro-α2** chains\n>> The collagen cannot form proper fibres\nThis shows directly that the extensions have not been removed."
    ],
    "2": [
      "==**Dermatosparaxis** is a recessive inherited disease of **cattle** in which the skin tears easily.==",
      "### 1. What goes wrong\n>> One procollagen peptidase is missing\n>> The **amino-terminal** pieces stay on\n>> Collagen cannot assemble into normal fibres\n>> Disorganised bundles and fragile skin\nIt shows why removing the pieces is essential. It resembles one form of Ehlers-Danlos syndrome in humans.",
      "### 2. Work out the answers from the missing enzyme\n?? Is the peptidase level high or low?\n=> Low.\n?? Which pieces stay on?\n=> The amino-terminal ones. The carboxy-terminal pieces are removed as usual.\n?? Are the fibres thick or thin?\n=> Thin and badly packed, because the pieces are in the way.\n?? Is the skin tough?\n=> No. It is weak and torn."
    ],
    "3": [
      "==**Lathyrism** comes from eating large amounts of the seeds of certain peas, which stops collagen cross-linking.==",
      "### 1. How it happens\n>> Seeds of *Lathyrus* species, such as the sweet pea\n>> (contain the toxin) **β-aminopropionitrile**\n>> (blocks) **Lysyl oxidase** :: It should turn lysine side chains into aldehydes, the first step of cross-linking\n>> No cross-links\n>> Fibres line up but have little strength",
      "### 2. What it does to the body\nIt affects animals, and sometimes people.\n- Weak blood vessels that may rupture\n- Skeletal deformities\n- Fragile connective tissue\n!! A related *human* disease affects the nervous system. It causes **paralysis** in people who eat large amounts of one species of pea. A different toxin is thought to cause it."
    ],
    "4": [
      "==**Osteogenesis imperfecta** is caused by defects in **type I collagen**, the main protein of bone.== The name means “imperfect bone formation”.",
      "### 1. What the patient has\n- The bones are brittle, break easily and often many times, and become deformed.\n- The severity varies enormously. Some forms are mild. Some are fatal before or soon after birth.",
      "### 2. How one wrong amino acid does this\nEvery third residue must be glycine, because only glycine fits into the centre of the triple helix.\n>> Glycine 988 of the α1 chain becomes **cysteine**\n>> (too bulky to fit) The triple helix is disrupted near its end\n>> (it folds slowly) The chains stay exposed longer to the enzymes that add hydroxyl groups and sugars\n>> The chains become over-modified\n>> (at 37 °C) The collagen is partly unwound :: It cannot pack into orderly fibrils\n!! One changed base out of three billion in the genome is enough to cause a fatal disease.",
      "### 3. Why one bad gene is enough\nThe faulty gene is **dominant**. Each collagen molecule has *three* chains.\n| If the mutant chain were not made at all | What really happens |\n| The person would make *less* collagen | The abnormal chain is built in alongside normal chains |\n| That collagen would be normal | It spoils them, so *most* of the collagen is defective |\n==This is a **dominant negative effect**: an abnormal protein interferes with the normal one.=="
    ]
  },
  "collagen-synthesis-6": {
    "0": [
      "==**Elastin** lets tissues stretch and then spring back to their original shape.==",
      "### 1. What it is\n- It is found in most connective tissues alongside collagen.\n- It is the main part of **elastic fibres**. They stretch to several times their resting length and recoil rapidly, like rubber bands.",
      "### 2. Where it is\n| A lot | Relatively little |\n| Walls of large arteries, above all the **aorta** near the heart. They stretch with each heartbeat and recoil between beats, which keeps blood flowing. | Skin |\n| Elastic ligaments, such as those between the vertebrae | Tendon |\n| The lungs, which must recoil after each breath | Loose connective tissue |",
      "### 3. How it works\nElastin is a network. Its molecules are joined by cross-links.\n>> At rest :: Each molecule is a flexible, random **coil**\n>> (stretch) The coils are pulled out straight\n>> (tension released) They spring back into coils :: The cross-links bring the whole network back to its shape"
    ],
    "1": [
      "==Elastin is rich in glycine and proline like collagen, but it does *not* form a rigid triple helix.==",
      "### 1. Collagen and elastin\n| Feature | Collagen | Elastin |\n| **Glycine** | About a third | About a third |\n| **Proline** | Rich | Rich |\n| **Hydroxyproline** | Yes | Very little |\n| **Hydroxylysine** | Yes | None |\n| **Sugar attached** | Yes | None |\n| **Triple helix** | Yes | No |",
      "### 2. Why elastin recoils\n>> Many **non-polar** amino acids :: Alanine, valine, leucine and isoleucine, with few polar ones\n>> (they avoid water, so) The chains collapse into disordered coils\n>> (after stretching) The chains tend to return to coils :: This drives **elastic recoil**",
      "### 3. Mature elastin\nIt is very heavily cross-linked. ==This makes it highly insoluble and resistant to breakdown, so it can last for a lifetime.== It also makes it difficult to study."
    ],
    "2": [
      "==Elastin’s cross-links are made from **lysine** side chains, as in collagen.==",
      "### 1. How the lysines meet\n- Lysines are concentrated in particular parts of the sequence. They lie in short repeats, such as lysine–alanine–alanine–lysine.\n- The alanine-rich stretches tend to form helices. These bring the lysines on neighbouring chains close together, so they can be joined.",
      "### 2. The three cross-links\n| Cross-link | How it forms | Found in |\n| **Aldol** | Two lysine-derived aldehydes join | Collagen and elastin |\n| **Lysinonorleucine** | An aldehyde joins an unmodified lysine through a Schiff base, which is then reduced | Collagen and elastin |\n| **Desmosine** | A ring made from **four** lysine side chains. It can join up to four chains at one point. | *Only* elastin |",
      "### 3. Why it springs back\n:: Cross-links | They tie the network together.\n:: The stretches between them | Rich in glycine, proline and valine. | They form the flexible coils that stretch and recoil.\n!! The cross-links make sure the network returns to its original shape after stretching."
    ]
  }
};
