// The easy-reading text of this topic (Settings → Easy reading, data/easy-reading/index.ts): lesson id → section index → paragraphs.
// The notes everyone else reads are in data/teaching/. Line syntax: data/lesson-marks.ts. Written with scripts/reading/apply.mjs.
import type { Teaching } from '@/data/teaching/types';

export const teaching: Teaching = {
  "oxygen-carriers-1": {
    "0": [
      "==Oxygen dissolves poorly in water, so animals carry it on proteins: **myoglobin** and **haemoglobin**.== Plasma alone could carry only a tiny part of what the body needs.",
      "### 1. Compare the two\n| | Myoglobin | Haemoglobin |\n| **Where** | Muscle, especially red muscle such as the heart and muscles used for sustained activity | Red blood cells |\n| **Structure** | One protein chain | Four chains |\n| **Job** | It **stores** oxygen and releases it when the cell runs low. It also helps oxygen to move to the mitochondria. | It **transports** oxygen from the lungs to the tissues |\n| **Carbon dioxide and hydrogen ions** | They hardly affect it | It carries them, and they change how strongly it binds oxygen |",
      "!! Both bind oxygen through the same non-protein group, **haem**. So the differences must come from their *protein* parts."
    ],
    "1": [
      "==Oxygen binds to the **iron** at the centre of haem, and only when the iron is **ferrous** (Fe²⁺).==",
      "### 1. The six bonds of iron\n- **Four** go to the nitrogens of the porphyrin ring, in one plane.\n- **Two** more are free, one on each side of the ring. They are the **fifth and sixth coordination positions**.",
      "### 2. Two oxidation states\n| | Ferrous, Fe²⁺ | Ferric, Fe³⁺ |\n| **Binds oxygen?** | Yes, reversibly | No |\n| **Haemoglobin is called** | Ferrohaemoglobin | Ferrihaemoglobin, better known as **methaemoglobin** |\n| **Myoglobin is called** | Ferromyoglobin | Ferrimyoglobin |",
      "!! The protein must keep the iron ferrous. With too much methaemoglobin, the blood carries less oxygen and the patient may look **blue**."
    ],
    "2": [
      "==**Myoglobin** was the first protein whose three-dimensional structure was worked out, by **X-ray crystallography**.==",
      "### 1. Its shape\n- It is compact and roughly globular.\n- About **three-quarters** of the chain is folded into α-helices.\n- There are **eight** helices, labelled **A to H** from the start of the chain.",
      "### 2. How the residues are named\n| Name | What it means |\n| **A1, A2** | The first and second residues of helix A. The numbering carries on along each helix. |\n| **CD** | The stretch between helices C and D. Its first residue is CD1. |\n| **NA** | The few residues before helix A |\n| **HC** | The residues after helix H |",
      "### 3. Why this is useful\nThe same names work for myoglobin and for haemoglobin chains of *any* species, even if their sequences and lengths differ. ==A residue with the same name, such as **F8**, sits in the same position in the folded structure.=="
    ],
    "3": [
      "==**Proline** is the best known residue that stops an **α-helix**.== Why a helix stops where it does is not fully understood.",
      "### 1. How proline breaks a helix\n>> Its side chain loops back and joins its own backbone nitrogen\n>> A rigid five-membered ring forms\n>> The backbone cannot twist into a helix || The hydrogen needed for a hydrogen bond is gone\n>> Proline is found only at the *ends* of helices",
      "### 2. Proline cannot explain everything\nMyoglobin has **eight** helices but only **four** prolines. Something else must end the others.\n- An example is the side chain of **serine** or **threonine**.\n- Its –OH group can hydrogen-bond with a backbone carbonyl group.\n- This takes the place of the bond that would continue the helix, so the helix ends."
    ],
    "4": [
      "==A protein folds mainly according to which amino acids want to **avoid water**.==",
      "### 1. Inside or outside?\n| Residues | Where | Examples |\n| **Nonpolar** | Packed in the interior. Some are also on the surface. | Leucine, valine, methionine, phenylalanine |\n| **Charged** | Only outside | Glutamate, aspartate, lysine, arginine |\n| **Polar amides** | Only outside | Glutamine, asparagine |\n| **Both polar and nonpolar parts** | The nonpolar part faces in, and the polar part faces out | Threonine, tyrosine, tryptophan |",
      "!! Only *two* polar residues lie in the interior: **two histidines**. They form the **oxygen-binding site** round the haem."
    ]
  },
  "oxygen-carriers-2": {
    "0": [
      "==The haem sits in a pocket between helices **E and F**, with a **histidine** on each side.==",
      "### 1. The two histidines\n| | Proximal histidine, **F8** | Distal histidine, **E7** |\n| **Bonded to the iron?** | **Yes**, at the fifth position | **No** |\n| **Its job** | It is the *only* bond that holds the haem to the protein | It shapes the space where oxygen binds |\n| **Also** | Without oxygen, it pulls the iron slightly out of the plane of the ring | It hydrogen-bonds to the oxygen, protects the iron from oxidation, and makes it harder for carbon monoxide to bind |",
      "!! Oxygen binds at the **sixth** position, on the same side as E7."
    ],
    "1": [
      "==Haem alone is a useless oxygen carrier. In water its iron is oxidised in a *moment*.==",
      "### 1. What goes wrong with free haem\n>> Free haem binds oxygen\n>> Another haem comes close\n>> A sandwich forms :: haem–O₂–haem\n>> An electron leaves the iron\n>> **Methaem** :: Ferric iron, which cannot bind oxygen",
      "### 2. How the protein prevents it\nThe haem is buried in a pocket. The distal histidine and other residues stop a second haem from coming near. The sandwich cannot form, so the iron stays ferrous.",
      "!! The protein chain does *not* bind oxygen itself. It gives a sheltered place where haem can bind oxygen reversibly, over and over."
    ],
    "2": [
      "==**Carbon monoxide** binds haem iron much more tightly than oxygen does.==",
      "### 1. How much more tightly?\n| | Carbon monoxide binds |\n| **Free haem** in solution | About **25,000** times more strongly than oxygen |\n| **Haem in myoglobin and haemoglobin** | About **200** times more strongly |",
      "### 2. Why the protein weakens it\n:: Carbon monoxide | It wants iron, carbon and oxygen in a *straight* line. | The distal histidine is right above the iron, so there is no room. | It is forced to an angle, which weakens its bond.\n:: Oxygen | It naturally binds at an *angle*. | It is not affected.",
      "### 3. Why this matters\nWe make a little carbon monoxide ourselves, when haem is broken down. Without this protection it would block a large part of our haemoglobin. The protection is not complete, so carbon monoxide poisoning is still dangerous."
    ],
    "3": [
      "==Residues that are the *same* in nearly all species are **conserved**, and they must be essential.== A change in them would have been harmful and was removed by evolution. Most other positions have changed over millions of years.",
      "### 1. At the oxygen-binding site\n| Residue | Its job |\n| **Histidine F8** | It holds the iron |\n| **Histidine E7** | It shapes the oxygen site |\n| **Phenylalanine CD1 and leucine F4** | They touch the haem and help to hold it in its pocket |",
      "### 2. For the structure\n| Residue | Its job |\n| **Glycine B6** | Helices B and E cross here. They are so close that only glycine’s single hydrogen fits. |\n| **Proline C2** | It ends a helix |\n| **Tyrosine HC2** | It forms a bond that links helices H and F |\n| **Threonine C4 and lysine H10** | The reason is not yet clear |"
    ]
  },
  "oxygen-carriers-3": {
    "0": [
      "==**Haemoglobin** has four chains, each with its own haem.== Each chain is folded much like myoglobin.",
      "### 1. Normal adult haemoglobin (haemoglobin A)\n@@ Formula | **α₂β₂**\n@@ α chains | Two, each with **141** amino acids\n@@ β chains | Two, each with **146** amino acids\n@@ Shape | Roughly spherical\n@@ Haems | Four, in pockets near the surface, quite far apart\n@@ Contacts | Each α chain touches *both* β chains",
      "### 2. Why four is better than one\nThe chains influence each other. ==Binding oxygen to one changes how the others behave.== This makes haemoglobin much better than myoglobin at *delivering* oxygen."
    ],
    "1": [
      "==In an **allosteric** protein, binding at one site changes a different, distant site.== The word means “other shape”.",
      "### 1. How it works\n>> A molecule binds at one site\n>> The protein changes shape\n>> Another site, far away, is changed",
      "### 2. What acts on haemoglobin\nNone of these three binds at the haem, yet each changes how strongly the haems bind oxygen.\n- **Hydrogen ions**\n- **Carbon dioxide**\n- **2,3-bisphosphoglycerate** (2,3-BPG, also called 2,3-DPG), an organic phosphate made in red cells\n!! **Oxygen** acts allosterically too. Binding to one haem changes the affinity of the others. So haemoglobin releases oxygen where it is most needed."
    ],
    "2": [
      "==Haemoglobin has two shapes: **T** (tense) and **R** (relaxed).==",
      "### 1. Compare them\n| | T state | R state |\n| **Name** | Deoxyhaemoglobin, *without* oxygen | Oxyhaemoglobin |\n| **Bonds between chains** | Many: hydrogen bonds, **salt bridges** and other weak forces | Many are broken |\n| **Affinity for oxygen** | **Low** | **High** |\n| **Bond at the α₁β₂ contact** | Tyrosine on α₁ with aspartate on β₂ | Aspartate on α₁ with asparagine on β₂ |\nSalt bridges are attractions between oppositely charged groups.",
      "### 2. The two kinds of contact\n:: α₁ and β₁ (and α₂ and β₂) | Large, and changes little. | It holds each αβ pair together.\n:: α₁ and β₂ | The shape changes *here*. | The two αβ pairs rotate and slide across each other. | It is shaped like interlocking teeth (**dovetailed**), so only two positions are possible.\nThe molecule snaps between the two. There is no stable halfway state.",
      "### 3. How oxygen causes the change\n>> Oxygen binds the iron\n>> The iron moves into the plane of the haem\n>> It pulls the proximal histidine and its helix\n>> The movement reaches the contacts between chains\n>> Salt bridges break\n>> The molecule moves to the **R** state"
    ],
    "3": [
      "==Haemoglobin binds oxygen **cooperatively**: the first makes the next easier.==",
      "### 1. Why the first is hard and the later ones easy\n>> First oxygen :: It must bind the T state. Breaking the bonds costs energy, so it binds weakly.\n>> Some bonds are broken\n>> The molecule moves towards the R state\n>> Later oxygens bind more easily",
      "### 2. Myoglobin or haemoglobin?\n| | Myoglobin | Haemoglobin |\n| **Cooperative?** | No, it is a single chain | Yes |\n| **Affected by pH, carbon dioxide and 2,3-BPG?** | No | Yes. All three stabilise the **T** state. |\n| **Suits its role** | It stores oxygen and holds it until the cell is very short | It loads in the lungs and unloads in the tissues |"
    ],
    "4": [
      "==The **oxygen dissociation curve** shows how saturation depends on the partial pressure of oxygen.== Saturation is the fraction of binding sites that hold oxygen.",
      "### 1. The two curves\n| | Myoglobin | Haemoglobin |\n| **Shape** | **Hyperbolic**. It rises steeply, then levels off. | **Sigmoid** (S-shaped), because of cooperativity |\n| **P50** | About **1 torr** | About **26 torr** |\n| **Affinity** | Very high | Lower. The curve lies to the *right*. |\n**P50** is the pressure at which half the sites are occupied.",
      "### 2. What happens in the body\n| | Lungs, about 100 torr | Working muscle, about 20 torr |\n| **Myoglobin** | Almost full | Still almost full, so it releases almost *none* |\n| **Haemoglobin** | Nearly full | Much less full, so it releases a *large part* |\nThe P50 of haemoglobin lies between the two pressures, on the steep part of the curve. This is just right for loading and unloading.",
      "!! Myoglobin has the higher affinity at *every* pressure. So it can take oxygen from haemoglobin in the muscle capillaries."
    ]
  },
  "oxygen-carriers-4": {
    "0": [
      "==**The Bohr effect:** a fall in pH or a rise in carbon dioxide makes haemoglobin hold oxygen *less* strongly.== The curve shifts to the **right**. Myoglobin shows no such effect.",
      "### 1. In the tissues and in the lungs\n| | Active tissues | Lungs |\n| **Carbon dioxide** | High | Falls, as it is breathed out |\n| **pH** | Low | Rises |\n| **Curve** | Shifts **right** | Shifts **left** |\n| **Haemoglobin** | *Releases* more oxygen | *Loads* more oxygen |\nSo the tissues that work hardest automatically get more oxygen.",
      "### 2. The reverse: the Haldane effect\nBinding oxygen makes haemoglobin release hydrogen ions and carbon dioxide.\n!! Together, the two effects help oxygen and carbon dioxide to be exchanged in both the lungs and the tissues."
    ],
    "1": [
      "==The Bohr effect works because some groups on haemoglobin hold hydrogen ions *more strongly in the T state*.== There they form salt bridges that stabilise it.",
      "### 1. Which groups count?\n| Group | In the tissues | In the lungs | Does it help? |\n| **Too basic** | Holds hydrogen ions | Still holds them | No |\n| **Too acidic** | Never binds them | Never binds them | No |\n| **Just the right range** | Binds them | Releases them | **Yes** |",
      "### 2. A second benefit\nBy binding hydrogen ions in the tissues, these groups act as a **buffer**. They keep the pH of the blood steady as acid is made."
    ],
    "2": [
      "==**2,3-BPG** binds only to *deoxyhaemoglobin* and holds it in the **T** state.== It is a small, highly negatively charged molecule made in red cells.",
      "### 1. Where it binds\nOne molecule binds each haemoglobin, in the central cavity *between the two β chains*. Each β chain has three positive groups there.\n- The amino group at the start of the chain (with histidine NA2)\n- **Lysine 82**\n- **Histidine 143**\nThese **six** positive charges hold the negative 2,3-BPG.",
      "### 2. Why only in the T state?\n:: T state | The cavity is wide. | 2,3-BPG fits and cross-links the two β chains.\n:: R state | The β chains move closer. | The cavity is narrow, so 2,3-BPG no longer fits.",
      "!! Oxygen and 2,3-BPG are **mutually exclusive**. When 2,3-BPG is bound, oxygen binds less readily. Red cells have about as much 2,3-BPG as haemoglobin, so its effect is large."
    ],
    "3": [
      "==Without 2,3-BPG, haemoglobin would release *no* oxygen to the tissues.==",
      "### 1. The effect in numbers\n| | Without 2,3-BPG | With 2,3-BPG |\n| **P50** | About 1 torr, almost like myoglobin | About **26 torr**, a 26-fold drop in affinity |\n| **In the tissues, at about 26 torr** | Fully saturated | About half saturated |\n| **Oxygen released** | None | **Half** |",
      "### 2. The body adjusts it\n>> Oxygen is short :: High altitude, chronic lung disease or anaemia\n>> (within a day or two) Red cells make more 2,3-BPG\n>> The curve shifts further right\n>> More oxygen is released",
      "### 3. Stored blood\nBlood stored for transfusion slowly *loses* its 2,3-BPG. Its haemoglobin holds oxygen more tightly until the transfused red cells rebuild their supply."
    ],
    "4": [
      "==**Fetal haemoglobin (HbF)** binds oxygen more tightly than the mother’s, so oxygen crosses the placenta to the fetus.==",
      "### 1. Adult and fetal haemoglobin\n| | HbA | HbF |\n| **Chains** | α₂β₂ | **α₂γ₂** |\n| **Position 143 (H21)** | **Histidine**, positive | **Serine**, no positive charge |\n| **Holds 2,3-BPG** | Strongly | Weakly |\n| **Oxygen affinity** | Lower | **Higher** |\n| **Curve** | | To the *left* of the mother’s |",
      "### 2. Step by step\n>> Fewer positive charges in the cavity\n>> Less 2,3-BPG binds\n>> Higher oxygen affinity\n>> At the placenta the mother’s haemoglobin releases oxygen, and the fetal one takes it\nAfter birth, γ chains are slowly replaced by β chains."
    ]
  },
  "oxygen-carriers-5": {
    "0": [
      "==In the **thalassaemias**, one kind of globin chain is made too slowly or not at all.== The body normally makes α and β chains in exactly matched amounts.",
      "### 1. Thalassaemia or sickle cell disease?\n:: Thalassaemia | Too little of a *normal* chain.\n:: Sickle cell disease | An *abnormal* chain.",
      "### 2. How the extra chain does harm\n>> Unpaired chains cannot form stable haemoglobin\n>> They clump inside developing red cells and damage their membranes\n>> Many cells die in the marrow before release :: **Ineffective erythropoiesis**\n>> The marrow expands to try to compensate",
      "### 3. Where it is common\nIt is commonest from the Mediterranean, through Africa and the Middle East, to India and Southeast Asia. This is the old range of **falciparum malaria**.\n!! Carriers are partly protected against severe malaria. So the genes became frequent there, like the sickle cell gene."
    ],
    "1": [
      "==**Alpha thalassaemia** usually comes from *deleting* α genes. The more are lost, the worse it is.== Each person has **four**, two on each copy of **chromosome 16**.",
      "### 1. Count the lost genes\n| Genes lost | Result |\n| **1** | No illness |\n| **2** | A mild trait, with small red cells but little anaemia |\n| **3** | **Haemoglobin H disease** |\n| **4** | **Hydrops fetalis**. The fetus dies in the womb. |",
      "### 2. Losing three\n>> Too few α chains\n>> Extra β chains join in fours :: **Haemoglobin H (HbH)**\n>> It is unstable and holds oxygen too tightly\n>> Cells break down :: Moderate anaemia, an enlarged liver and spleen, and jaundice",
      "### 3. Losing all four\n>> No α chains at all\n>> The fetus makes **Hb Barts** from four γ chains\n>> It holds oxygen so tightly that it cannot release it\n>> Severe swelling"
    ],
    "2": [
      "==**Beta thalassaemia** usually comes from small **point mutations**, not deletions.== Each person has two β genes, so the severity depends on both.\n- **β⁺:** The gene still makes a little β chain.\n- **β⁰:** The gene makes none.",
      "### 1. The three forms\n| Form | Genes | What happens |\n| **Trait (minor)** | One normal | The person is usually well, with mild anaemia and small red cells |\n| **Intermedia** | Two mildly reduced | Moderate anaemia. No regular transfusion is needed. |\n| **Major (Cooley’s anaemia)** | Two severely affected | Almost no normal adult haemoglobin. Transfusion is needed for life. |",
      "!! The trait is easily mistaken for **iron deficiency**. But iron is normal, and **HbA₂ is raised**. This is the key test.",
      "### 2. The major form\n>> In the first year, fetal haemoglobin declines\n>> Severe anaemia\n>> The marrow expands enormously :: The skull and facial bones thicken || Blood is made outside the marrow :: In the liver and spleen\n>> Regular transfusion for life\n>> **Iron builds up** in the heart, liver and endocrine glands\n>> Heart failure || Diabetes || Growth problems"
    ],
    "3": [
      "==A few **rare variants** are worth recognising.==",
      "### 1. The variants\n| Variant | What is different | Behaves like |\n| **Haemoglobin Lepore** | Part of a **δ** chain is fused to part of a **β** chain, from unequal crossing-over between neighbouring genes | β thalassaemia |\n| **Haemoglobin Constant Spring** | The α chain is too long by **31** amino acids, because its **stop codon** is mutated. It is unstable and made in small amounts. | α thalassaemia |\n| **Hereditary persistence of fetal haemoglobin** | The switch from γ to β chains after birth does not happen | Usually harmless |",
      "!! The last one shows why raising **HbF** can soften the effects of β thalassaemia."
    ],
    "4": [
      "==Diagnosis starts with a full **blood count** and film. Treatment of the major form rests on regular **transfusion**.==",
      "### 1. Diagnosis\n| Test | What it shows |\n| **Blood count and film** | Small, pale red cells and **target cells** |\n| **Iron studies** | They rule out iron deficiency |\n| **Electrophoresis**, with HbA₂ and HbF | Raised **HbA₂** suggests β trait. Very high **HbF** with *no* HbA suggests the major form. |",
      "### 2. Treatment of the major form\n| Treatment | Why |\n| **Regular transfusion** | It keeps haemoglobin high enough for normal growth and switches off the overactive marrow |\n| **Desferrioxamine**, a chelating drug | The body cannot excrete transfused iron. The drug binds it so that it leaves in the urine. **Vitamin C** increases this. |\n| **Removing the spleen** | If it is enlarged and overactive |\n| **Hormone replacement** | For glands damaged by iron |\n| **Matched bone marrow transplant** | It can *cure* the disease |",
      "### 3. Prevention\nTwo carriers have a **one in four** chance, in each pregnancy, of a child with the major form.\n- Screening and genetic counselling of couples at risk.\n- Antenatal diagnosis from fetal blood or DNA, so parents can make an informed choice."
    ]
  }
};
