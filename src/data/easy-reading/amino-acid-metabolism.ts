// The easy-reading text of this topic (Settings → Easy reading, data/easy-reading/index.ts): lesson id → section index → paragraphs.
// The notes everyone else reads are in data/teaching/. Line syntax: data/lesson-marks.ts. Written with scripts/reading/apply.mjs.
import type { Teaching } from '@/data/teaching/types';

export const teaching: Teaching = {
  "amino-acid-metabolism-1": {
    "0": [
      "==Proteins are long chains of smaller units called **amino acids**. Every amino acid has the same basic design.==",
      "### 1. The design\nAt the centre is a carbon, the **α-carbon**. Four things are attached to it, arranged in a tetrahedron.\n| Attached group | Note |\n| **Amino group** (–NH₂) | The “amino” in the name |\n| **Carboxyl group** (–COOH) | The “acid” in the name |\n| **Hydrogen atom** | |\n| **Side chain**, written **R** | It makes each amino acid *different*. It can be as small as a hydrogen or a large ring. |",
      "### 2. Left-handed and right-handed forms\n- Four *different* groups make the α-carbon **chiral**. The molecule has two mirror-image forms that cannot be placed exactly on each other.\n- They are called **L and D**. The newer names are S and R.\n- ==Proteins in living things are made almost entirely of the **L** forms.==\n!! **The only exception is glycine.** Its side chain is a hydrogen, so two of its groups are the same. It is **achiral** and optically inactive.",
      "### 3. How many are there?\n@@ In nature | Hundreds\n@@ Common in proteins | **20**\n@@ Coded for by the genetic code | **22** in total"
    ],
    "1": [
      "==Amino acids are **amphoteric**: they can act as both acids and bases.==",
      "### 1. The two groups\n| | Carboxyl group | Amino group |\n| **What it does** | *Gives up* a hydrogen ion | *Accepts* a hydrogen ion |\n| **It becomes** | **–COO⁻** | **–NH₃⁺** |\n| **When** | It gives it up easily, at about pH 2 | It holds the extra one until about pH 9 |\nWhich one happens depends on the pH around it.",
      "### 2. The zwitterion\nAt body pH, about **7.4**, both groups are charged. ==An amino acid with one positive and one negative charge, but *no net charge*, is a **zwitterion**.==",
      "### 3. The isoelectric point (pI)\nIt is the pH at which the amino acid has no overall charge.\n| pH | What happens | Charge | In an electric field |\n| **Below the pI** (more acidic) | It picks up hydrogen ions | Positive | It moves |\n| **At the pI** | | None | It does *not* move |\n| **Above the pI** (more basic) | It loses hydrogen ions | Negative | It moves |\n!! This is how **electrophoresis** separates amino acids and proteins."
    ],
    "2": [
      "==Amino acids are joined by **peptide bonds**.== The carboxyl group of one reacts with the amino group of the next. Water is released, so it is a **condensation reaction**.",
      "### 1. Names by length\n@@ Oligopeptide | About 2 to 10 amino acids\n@@ Polypeptide | A longer chain, up to about 100\n@@ Protein | Longer chains, or several chains together",
      "### 2. The four levels of structure\n| Level | What it is | Held by |\n| **Primary** | The sequence of amino acids | Peptide bonds |\n| **Secondary** | Short stretches folded into regular shapes: the **α-helix** (a coil) and the **β-pleated sheet** (a zigzag) | Hydrogen bonds between *backbone* atoms |\n| **Tertiary** | The three-dimensional shape of a *whole chain*, with its helices and sheets folded together | Bonds between *side chains*: hydrogen bonds, ionic bonds and van der Waals attractions. Water-avoiding side chains also cluster inside. |\n| **Quaternary** | How *several chains* fit together. Haemoglobin has four. | Mostly non-covalent bonds, sometimes disulphide bonds |"
    ],
    "3": [
      "==Amino acids are also raw materials for many other important molecules.==",
      "### 1. What they make\n| Amino acid | What it gives |\n| **Many of them** | Glucose (**gluconeogenesis**), vital in fasting. Also atoms for the purine and pyrimidine bases of DNA and RNA. |\n| **Glycine** | Haem. It is also joined to bile acids, and is itself a neurotransmitter. |\n| **Glutamate** | It is itself a neurotransmitter |\n| **Serine** | Part of some phospholipids |\n| **Tyrosine** | Adrenaline and thyroid hormones |\n| **Tryptophan** | Serotonin |\n| **Histidine** | Histamine |",
      "### 2. Some that are not found in proteins\n- **Ornithine and citrulline** are intermediates of the **urea cycle**.\n- Unusual ones, such as ornithine and **hydroxyproline** (in collagen), are made by changing the common ones.",
      "### 3. What they look like\nThey are colourless crystalline solids. They do not evaporate. At high temperature they decompose instead of melting. This shows their charged, salt-like nature."
    ]
  },
  "amino-acid-metabolism-2": {
    "0": [
      "==The 20 amino acids differ only in their **side chains**, and the side chain decides how each one behaves.== It decides whether it dissolves in water, whether it is charged, and how it reacts.",
      "### 1. The groups\n| Group | Amino acids | What to know |\n| **Aliphatic, non-polar** | Glycine, alanine, valine, leucine, isoleucine, proline, methionine | Hydrocarbon side chains that avoid water. They tend to be buried inside proteins. |\n| **Aromatic** | Phenylalanine, tyrosine, tryptophan | Rings. They are hydrophobic and absorb ultraviolet light at **280 nm**. This is often used to measure protein. |\n| **Polar, uncharged** | Serine, threonine, asparagine, glutamine | They interact with water and form hydrogen bonds |\n| **Negative** | Aspartate, glutamate | An extra carboxyl group, ionised at body pH. So the names end in “-ate”. |\n| **Positive** | Lysine, arginine, histidine | An extra basic group |",
      "### 2. Useful details\n- **Branched-chain amino acids:** Leucine, isoleucine and valine.\n- **Amides:** Asparagine is the amide of aspartate. Glutamine is the amide of glutamate.",
      "### 3. The basic groups\n@@ Lysine | An **amino** group\n@@ Arginine | A **guanidino** group\n@@ Histidine | An **imidazole** ring",
      "### 4. Other chemical features\n:: Sulphur | **Cysteine** and **methionine**. | Two cysteines can join to form **cystine**, a disulphide bond that helps to stabilise proteins.\n:: –OH group | **Serine, threonine and tyrosine**. | They can be phosphorylated to control protein activity."
    ],
    "1": [
      "==**Essential** amino acids must come from the diet, because we cannot make them.== Plants and bacteria make all twenty. Animals, including humans, have lost the enzymes for about half.",
      "### 1. The two groups\n:: Essential | **Ten**. | We cannot make them, so we must eat them.\n:: Non-essential | **Ten**. | The body can make them.\n!! Non-essential does *not* mean unimportant. It only means we need not eat them.",
      "### 2. Conditionally essential\nNormally the body makes enough of these. In some situations it cannot.\n| Amino acid | Normally made from | When it is essential |\n| **Arginine** | The urea cycle | When the cycle does not make enough, especially in growing children |\n| **Histidine** | | For growth in children |\n| **Tyrosine** | Phenylalanine | In **phenylketonuria (PKU)**, where this change is blocked |\n| **Cysteine** | Methionine | When methionine cannot be changed |\nSo what is essential depends on the body’s *enzymes*."
    ],
    "2": [
      "==After the amino group is removed, the **carbon skeleton** decides what the body can make: glucose, ketone bodies or both.==",
      "### 1. Compare them\n| | Glucogenic | Ketogenic |\n| **Broken down to** | Pyruvate or citric acid cycle intermediates: succinyl-CoA, α-ketoglutarate, fumarate, oxaloacetate | Acetyl-CoA or acetoacetyl-CoA |\n| **Can make glucose?** | **Yes**, by gluconeogenesis, for use in fasting | **No** |\n| **Can make** | Glucose | Ketone bodies or fatty acids |\n| **Which** | Most of them, including alanine, aspartate, glutamine, methionine and valine | Only **leucine and lysine** are purely ketogenic |",
      "### 2. Both\n**Isoleucine, phenylalanine, tryptophan and tyrosine.** Their skeletons split into parts that go both ways.",
      "!! The body has *no way* to turn acetyl-CoA into glucose."
    ]
  },
  "amino-acid-metabolism-3": {
    "0": [
      "==The **amino acid pool** is the body’s supply of free amino acids. It comes from food and from the body’s own proteins.== The body draws on it to build new proteins and other molecules.",
      "### 1. Protein from food\n>> **Stomach** :: Pepsinogen becomes **pepsin**, which works best in acid\n>> **Small intestine** :: Most digestion happens here. **Enteropeptidase** turns trypsinogen into **trypsin**.\n>> Trypsin activates the other pancreatic proteases\n>> **Enzymes on the lining** finish the job\n>> Amino acids enter the blood",
      "### 2. The body’s own proteins\nThey are constantly broken down and replaced, in a controlled way.\n>> A protein is damaged or no longer needed\n>> (tagged with) **Ubiquitin** :: A small protein that marks it for destruction\n>> **Proteasome** :: A barrel-shaped machine\n>> Short peptides"
    ],
    "1": [
      "==Some signalling molecules are made by removing the carboxyl group of an amino acid as carbon dioxide. This is **decarboxylation**.== An **amine** is left. The enzymes are **decarboxylases**, and their cofactor is **vitamin B₆**.",
      "### 1. The three to know\n| Start | Product | What it does |\n| **Histidine** | **Histamine** | It makes the stomach secrete acid. Mast cells release it in allergic and immune reactions, which causes itching, swelling and redness. |\n| **DOPA**, from tyrosine | **Dopamine** | A neurotransmitter for reward and movement. It is also the precursor of noradrenaline and adrenaline. |\n| **5-Hydroxytryptophan**, from tryptophan | **Serotonin** (5-hydroxytryptamine) | A neurotransmitter for mood, sleep, appetite and memory |"
    ],
    "2": [
      "==**Transamination** moves an amino group from an amino acid to a **keto acid**.== The enzyme is an **aminotransferase**, also called a transaminase.",
      "### 1. What happens\n>> Amino acid **1** || Keto acid **2**\n>> (**aminotransferase** with **PLP**) They swap the amino group\n>> Keto acid **1** || Amino acid **2**",
      "### 2. Two enzymes to know\n| Enzyme | Reaction |\n| **ALT**, alanine aminotransferase | Alanine + α-ketoglutarate → pyruvate + glutamate |\n| **AST**, aspartate aminotransferase | It does the same with aspartate |\n!! Liver cells are rich in both. So blood ALT and AST are used to detect **liver damage**.",
      "### 3. The helper: pyridoxal phosphate (PLP)\nIt is made from **vitamin B₆** and is the prosthetic group of *all* aminotransferases. It is a temporary carrier.\n>> PLP\n>> (takes the amino group) Pyridoxamine phosphate\n>> (gives it to the keto acid) PLP again",
      "### 4. Why this matters\n- The commonest acceptor is **α-ketoglutarate**. So the amino groups of many amino acids are collected on **glutamate**.\n- From there nitrogen can be removed and made into urea.\n- **Exceptions:** Lysine, threonine and proline are not transaminated. The amino group of proline is part of a ring."
    ],
    "3": [
      "==**Glutamate dehydrogenase (GDH)** releases the amino group of glutamate as **ammonia**, in liver mitochondria.== This is **oxidative deamination**, because it involves oxidation.",
      "### 1. The reaction\n>> Glutamate\n>> (**GDH**, and NADH or NADPH is made) α-Ketoglutarate || Ammonium :: It goes to the **urea cycle**",
      "### 2. How GDH is controlled\n| | Switched on | Switched off |\n| **By** | **GDP and ADP** | **GTP and ATP** |\n| **Meaning** | Energy is low | Energy is plentiful |\n| **Result** | Amino acids are broken down. α-Ketoglutarate fuels the citric acid cycle. | |\nGDH is found mainly in liver cells. Its level in the blood is a marker of liver damage.",
      "### 3. The two work together: transdeamination\n>> Many amino acids\n>> (aminotransferases move the amino group to α-ketoglutarate) **Glutamate**\n>> (GDH) **Ammonia** || α-Ketoglutarate :: Ready to be used again\n==This route removes the amino group from almost *any* amino acid.=="
    ]
  },
  "amino-acid-metabolism-4": {
    "0": [
      "==Free **ammonia** is toxic, so the body quickly traps it in **glutamate** and **glutamine**.== Nitrogen comes in as amino acids in food, and as ammonia from gut bacteria. Glutamate and glutamine then pass it on safely to make other molecules.",
      "### 1. Two reactions catch it\n>> α-Ketoglutarate + ammonia\n>> (**glutamate dehydrogenase** in reverse, with NADPH) **Glutamate**\n>> (**glutamine synthetase** adds a second ammonia, with ATP) **Glutamine** :: It also gives nitrogen to make others, such as asparagine",
      "### 2. In the brain\nGlutamine synthetase is mainly in **astrocytes**, the support cells round neurons. They take up two dangerous things and make harmless glutamine.\n- **Extra glutamate.** This neurotransmitter can overexcite and kill neurons.\n- **Ammonia.**\n!! Problems with this enzyme have been linked to Alzheimer’s disease, epilepsy and a type of brain tumour.",
      "### 3. In the liver, two kinds of cells\n| Cells | Enzyme | Job |\n| The cells with the **urea cycle** | **Glutaminase** | It *releases* ammonia from glutamine |\n| A small group round the veins that drain the liver | **Glutamine synthetase** | It *catches* ammonia that escaped the urea cycle |\nSo very little ammonia reaches the general circulation."
    ],
    "1": [
      "==Ammonia is too toxic to travel free in the blood. It is carried as **glutamine** and **alanine**.== It goes to the liver to make urea, or to the kidney to be excreted.",
      "### 1. Glutamine: from most tissues\n>> Tissue: ammonia + glutamate\n>> (glutamine synthetase) **Glutamine** in the blood\n>> Liver :: Glutaminase releases the ammonia, which becomes urea. Glutamate is left. || Kidney :: Ammonia leaves in the urine as ammonium",
      "### 2. When the blood is too acidic\n- More glutamine goes to the **kidney**.\n- **Glutaminase**, then **glutamate dehydrogenase**, release ammonia.\n- It is excreted as ammonium, which removes *acid* from the body.\n- It also saves **bicarbonate**, which making urea would use up.",
      "### 3. Alanine: from muscle\nThis is the **glucose–alanine cycle**. It works in exercise and fasting.\n>> Muscle protein is broken down\n>> (amino groups go to **pyruvate**, from glycolysis) **Alanine**\n>> (blood) Liver :: Alanine is transaminated back to pyruvate\n>> Nitrogen becomes **urea** || Pyruvate becomes **glucose**\n>> (glucose returns) Muscle uses it as fuel\n!! It carries nitrogen to the liver, and moves the work of making glucose to the liver."
    ],
    "2": [
      "==Ammonia is highly toxic to the **brain**. Even a modest rise can cause confusion, coma and death.==",
      "### 1. It starves the brain of energy\n>> Ammonia builds up in brain cells\n>> Glutamate dehydrogenase runs in reverse\n>> α-Ketoglutarate is drained from the citric acid cycle\n>> The cycle slows, and less **ATP** is made\n>> Active transport fails\n>> Ion gradients are lost, so nerves cannot send impulses",
      "### 2. It makes the brain swell\n>> Astrocytes turn extra ammonia into **glutamine**\n>> Glutamine builds up and draws in water\n>> The cells swell\n>> Brain swelling (**encephalopathy**)",
      "### 3. Other effects\n- It may reduce the making of **GABA**, the brain’s main inhibitory neurotransmitter.\n- It disturbs acid–base balance.\n- It interferes with the transport of amino acids.\n- It interferes with the sodium–potassium pump."
    ],
    "3": [
      "==Animals get rid of nitrogen as **ammonia**, **urea** or **uric acid**, depending on where they live.==",
      "### 1. The three ways\n| | Ammonotelic | Ureotelic | Uricotelic |\n| **Excrete** | Ammonia | **Urea** | Uric acid |\n| **Who** | Many water animals, such as bony fish | Mammals, including **humans** | Birds and reptiles |\n| **Toxic?** | Yes | Much less | Less toxic |\n| **Dissolves?** | Very soluble | Very soluble | *Insoluble* |\n| **Why it suits them** | The water around quickly dilutes it and carries it away | It can be safely concentrated in urine | It leaves as a paste with very little water. This suits animals that develop in eggs. |",
      "!! Land animals cannot afford to lose much water. So they change ammonia into less toxic forms."
    ]
  },
  "amino-acid-metabolism-5": {
    "0": [
      "==The **urea cycle** is the body’s main way to get rid of nitrogen. It happens mainly in the **liver**.==",
      "### 1. Where the atoms of urea come from\n@@ First nitrogen | **Ammonia**\n@@ Second nitrogen | **Aspartate**\n@@ Carbon | Carbon dioxide",
      "### 2. The five steps\n| Step | Where | Enzyme | What happens |\n| **1** | Mitochondria | **Carbamoyl phosphate synthetase I** | Ammonia + carbon dioxide + 2 ATP → carbamoyl phosphate. It works only when **N-acetylglutamate** activates it. |\n| **2** | Mitochondria | **Ornithine transcarbamoylase** | Carbamoyl group + ornithine → **citrulline**, which goes to the cytosol |\n| **3** | Cytosol | **Argininosuccinate synthetase** | Citrulline + aspartate + ATP → argininosuccinate. The second nitrogen comes in. |\n| **4** | Cytosol | **Argininosuccinate lyase** | Argininosuccinate → arginine + **fumarate** |\n| **5** | Cytosol | **Arginase** | Arginine → **urea** + ornithine |\nThe ornithine goes back into the mitochondria to start again. This is why it is a *cycle*.",
      "### 3. Two blood tests\n:: Blood urea | It shows **kidney** function. | It rises when the kidneys fail, because urea leaves in the urine.\n:: Blood ammonia | It shows **liver** function. | It rises when the liver cannot make urea."
    ],
    "1": [
      "==The urea cycle and the citric acid cycle share **fumarate** and **aspartate**.== The link is called the **aspartate–argininosuccinate shunt**, or the “Krebs bicycle”.",
      "### 1. The link\n>> Argininosuccinate splits :: Step 4 of the urea cycle\n>> **Fumarate** :: Also part of the citric acid cycle\n>> Malate\n>> **Oxaloacetate**\n>> (transamination) **Aspartate** :: It brings the second nitrogen to step 3",
      "### 2. What else can oxaloacetate do?\n- Join acetyl-CoA in the citric acid cycle.\n- Be made into glucose.",
      "!! The carbon skeleton leaves as fumarate and returns as aspartate with a *new nitrogen*. So getting rid of nitrogen is linked to energy metabolism."
    ],
    "2": [
      "==The main control point is the first enzyme, **carbamoyl phosphate synthetase I**. It cannot work without **N-acetylglutamate (NAG)**.==",
      "### 1. Fast control\n>> A lot of protein is eaten\n>> More amino acids are broken down, and **glutamate** rises\n>> (**NAG synthase** joins acetyl-CoA and glutamate) More **NAG**\n>> Carbamoyl phosphate synthetase I is activated\n>> The cycle speeds up\n**Arginine** also stimulates NAG synthase. So the cycle speeds up by itself when there is more nitrogen.",
      "### 2. Slow control\nThe liver changes how much of each enzyme it makes, by changing gene expression.\n- **Hormones:** Glucagon, insulin and glucocorticoids control this.\n- **When it makes more:** In fasting, or on a high-protein diet, because more protein is broken down."
    ],
    "3": [
      "==If a urea cycle enzyme is missing, ammonia builds up in the blood. This is **hyperammonaemia**.== An inherited defect can affect *any* of the enzymes.",
      "### 1. How bad is it?\n| | Complete deficiency | Partial deficiency |\n| **Start** | The baby seems normal at birth, but is ill within *days* of starting to feed | The person may live into childhood or adulthood |\n| **Course** | The baby may die | Episodes of illness, triggered by high-protein meals or infections |",
      "### 2. Symptoms\n- Lethargy and drowsiness\n- Vomiting\n- Convulsions\n- Brain damage, then coma and death in severe cases",
      "### 3. Treatment\n@@ Low-protein diet | There is less nitrogen to get rid of\n@@ α-Keto acid analogues of the essential amino acids | They pick up ammonia by transamination and become essential amino acids. So the extra nitrogen is *used*."
    ]
  },
  "amino-acid-metabolism-6": {
    "0": [
      "==**Leucine, isoleucine and valine** are the **branched-chain amino acids (BCAAs)**. They are broken down mainly in **muscle**, not the liver.==",
      "### 1. What to know about them\n- They are **essential** and hydrophobic.\n- Muscle uses them to build protein.\n- In starvation they are an alternative fuel for the brain.\n- About **two-thirds** of the first step happens in muscle. Fat, kidney and brain also take part.",
      "### 2. The three shared steps\n>> Branched-chain amino acid\n>> (**1.** Branched-chain aminotransferase gives the amino group to α-ketoglutarate, making glutamate) Branched-chain **α-keto acid**\n>> (**2.** Branched-chain α-keto acid dehydrogenase complex removes carbon dioxide and adds coenzyme A) An acyl-CoA\n>> (**3.** A dehydrogenation that uses **FAD**) The paths then separate\nThe step 2 complex resembles **pyruvate dehydrogenase**. Adding phosphate switches it off. Removing phosphate switches it on.",
      "### 3. What each one gives\n| Amino acid | Product | Type |\n| **Valine** | Succinyl-CoA | Glucogenic |\n| **Leucine** | Acetyl-CoA and acetoacetate | Ketogenic |\n| **Isoleucine** | Both kinds | Both |"
    ],
    "1": [
      "==**Maple syrup urine disease** is the most important defect. The **branched-chain α-keto acid dehydrogenase complex** is missing.==",
      "### 1. What happens\n>> The dehydrogenase complex is deficient\n>> BCAAs and their α-keto acids build up in the blood\n>> They are excreted :: Urine and sweat smell sweet, like maple syrup",
      "### 2. The two forms\n| | Severe form | Intermittent branched-chain ketonuria |\n| **Enzyme** | Very low | *Partly* active |\n| **Signs** | Poor feeding, vomiting, abnormal brain development and intellectual disability. Without treatment, death in infancy. | Later, and only in illness or with high protein intake |\n| **Treatment** | Carefully restricted BCAAs. Some patients respond to large doses of **thiamine (vitamin B₁)**, a cofactor of the complex. | Diet works better |",
      "### 3. Isovaleric acidaemia\n@@ Enzyme | **Isovaleryl-CoA dehydrogenase**, further down the *leucine* pathway\n@@ Builds up | Isovaleric acid\n@@ Smell | Breath and urine smell like **sweaty feet or cheese**\n@@ After a protein meal | Vomiting, acidosis and coma\n@@ Also | Mild learning difficulties may occur\n@@ Treatment | Restrict leucine"
    ],
    "2": [
      "==**Phenylketonuria (PKU)**: phenylalanine cannot be turned into tyrosine.==",
      "### 1. The normal step\n>> Phenylalanine\n>> (**phenylalanine hydroxylase**, with **tetrahydrobiopterin**) Tyrosine\nThe cofactor is oxidised in the reaction. Another enzyme must regenerate it.",
      "### 2. Two causes\n:: Common | The **hydroxylase** itself is deficient.\n:: Less often | The **cofactor** cannot be made or regenerated.",
      "### 3. What goes wrong\n| Problem | Result |\n| **Phenylalanine** builds up | It damages the developing brain: severe learning disability and low IQ if untreated |\n| **Phenylketones**, such as phenylpyruvate, are made | They appear in the urine a few weeks after birth, with a **musty** smell |\n| Less **tyrosine**, and less melanin | Often fair skin and hair |",
      "### 4. How it is inherited\nIt is **autosomal recessive**, from a gene on **chromosome 12**.\n>> About **1 in 50** people is a carrier\n>> Two carriers have children together :: 1/50 × 1/50\n>> A quarter of their children are affected :: One in four\n>> About **1 in 10,000** :: Close to what is observed",
      "### 5. Treatment\n- A diet low in phenylalanine, started as *early* as possible. This is why **all babies are screened**.\n- **Tyrosine** becomes essential and must be in the diet.\n- In the cofactor forms, **tetrahydrobiopterin** is given.\n!! People with PKU must avoid the sweetener **aspartame**. It contains phenylalanine."
    ]
  },
  "amino-acid-metabolism-7": {
    "0": [
      "==**Tyrosine** makes catecholamines, melanin and thyroid hormones.== It can also be broken down for energy. It gives fumarate (glucogenic) and acetoacetate (ketogenic).",
      "### 1. Catecholamines, in the adrenal medulla and nerve cells\n>> **Tyrosine**\n>> (**tyrosine hydroxylase**, with tetrahydrobiopterin) **L-DOPA** :: The *rate-limiting* step\n>> (**aromatic amino acid decarboxylase**) **Dopamine**\n>> (**dopamine β-hydroxylase**) **Noradrenaline**\n>> (a methyl group from S-adenosylmethionine, **SAM**) **Adrenaline**",
      "### 2. Melanin, in pigment cells (melanocytes)\n>> Tyrosine\n>> Dopaquinone\n>> **Eumelanin** :: Brown or black || **Pheomelanin** :: Red or yellow. Its colour comes from the sulphur of cysteine.\nMelanin is the pigment of skin, hair and eyes.",
      "### 3. Thyroid hormones, in the thyroid gland\nIodine is added to the tyrosines in the protein **thyroglobulin**. This makes **T₄ and T₃**."
    ],
    "1": [
      "==Each disease of tyrosine breakdown has a *different* missing enzyme.==",
      "### 1. The three tyrosinaemias\n| Type | Missing enzyme | What it affects |\n| **I**, the most severe | **Fumarylacetoacetase**, the *last* enzyme | Toxic intermediates damage the **liver and kidneys**. Infants fail to thrive, vomit and get liver failure, with a **cabbage-like smell**. Survivors get cirrhosis, nerve damage and kidney tubule damage (**Fanconi syndrome**). |\n| **II** | **Tyrosine aminotransferase**, the *first* enzyme | The **eyes and skin**. Painful lesions on the palms and soles, and sometimes learning difficulty. |\n| **III** | **4-Hydroxyphenylpyruvate dioxygenase** | Learning difficulty, seizures and unsteadiness |",
      "!! Newborn babies, especially premature ones, often have high tyrosine for a short time. Their liver enzymes are immature, or they lack **vitamin C**, a cofactor. It usually resolves.",
      "### 2. Alkaptonuria\nThis disease led **Garrod** to the idea of inborn errors.\n>> **Homogentisate dioxygenase** is missing\n>> Homogentisic acid builds up\n>> Urine turns **dark** on standing :: The acid is oxidised || Over many years, pigment settles in connective tissue :: Dark cartilage (**ochronosis**) and arthritis in later life",
      "### 3. Albinism\n>> **Tyrosinase** is missing :: It begins melanin synthesis\n>> No melanin in skin, hair and eyes\n>> Very sensitive to light || Poor vision || Sunburn and skin cancer\n!! People with PKU may be fair, but they are *not* albinos. They still get enough tyrosine from food to make melanin."
    ],
    "2": [
      "==**Tryptophan** is the precursor of **serotonin**.==",
      "### 1. How it is made\n>> **Tryptophan**\n>> (**tryptophan hydroxylase**, with tetrahydrobiopterin) 5-Hydroxytryptophan\n>> (**aromatic amino acid decarboxylase**) **Serotonin** :: 5-hydroxytryptamine, 5-HT\n>> (two steps, in the pineal gland) **Melatonin**\nAll the aromatic amino acid hydroxylases need tetrahydrobiopterin.",
      "### 2. What serotonin does\n| Place | Role |\n| **Brain** | Mood, sleep and appetite |\n| **Platelets** | They store it and release it when they clump. Blood vessels constrict. |\n| **Gut** | **Enterochromaffin cells** hold most of the body’s serotonin. It controls the contraction of smooth muscle. |",
      "### 3. Drugs that act on serotonin\n- Antidepressants, such as the selective serotonin reuptake inhibitors (**SSRIs**)\n- Drugs for migraine, schizophrenia and obsessive–compulsive disorder\n- Drugs for vomiting caused by chemotherapy\n- **LSD**, a hallucinogen, stimulates serotonin receptors",
      "### 4. Two other products\n:: Melatonin | Controlled by light. | It is made mainly in the *dark*. | It helps to regulate the sleep–wake cycle.\n:: Niacin and NAD | Made through a longer pathway. | A diet rich in tryptophan can partly make up for a lack of niacin (nicotinic acid)."
    ],
    "3": [
      "==**Histidinaemia** is a usually harmless lack of **histidase**. **Serine** makes glycine and one-carbon units.==",
      "### 1. Histidine\n>> Histidine\n>> (**histidase** removes the amino group) Urocanic acid\nIn **histidinaemia**, histidase is deficient.\n@@ Inheritance | Autosomal recessive\n@@ High | Histidine in the blood, cerebrospinal fluid and urine\n@@ Low | Urocanic acid\n@@ Effect | Harmless in most people. A few have problems with the nervous system, eyes, speech or learning.",
      "### 2. Serine and glycine\nSerine is non-essential. It is made from a product of glycolysis.\n>> 3-Phosphoglycerate\n>> (1. dehydrogenation, 2. transamination, 3. removal of phosphate) **Serine**\n>> (**serine hydroxymethyltransferase**, with pyridoxal phosphate) **Glycine** || N⁵,N¹⁰-methylene-tetrahydrofolate :: The carbon removed from serine is *not wasted*",
      "### 3. Why it matters\n- The **one-carbon unit** is needed to make purines, and thymine for DNA.\n- **Glycine** is used to make haem, porphyrins and purines."
    ]
  },
  "amino-acid-metabolism-8": {
    "0": [
      "==Four **sulphur** amino acids matter: **methionine, cysteine, homocysteine and taurine**.== Only methionine and cysteine are built into proteins. Methionine is essential. Cysteine can be made from it.",
      "### 1. What they control together\n- The body’s sulphur supply\n- The transfer of methyl groups\n- The balance of oxidation and reduction in cells\n- The detoxification of harmful substances",
      "### 2. From methionine to homocysteine\n>> **Methionine**\n>> **SAM** (S-adenosylmethionine) :: The main donor of **methyl groups**. It is used to make adrenaline, creatine, phospholipids and many others, and to methylate DNA.\n>> (gives up its methyl group) S-Adenosylhomocysteine\n>> **Homocysteine**",
      "### 3. Homocysteine stands at a crossroads\n| | Back to methionine | On to cysteine |\n| **Name** | Remethylation | **Trans-sulphuration** |\n| **How** | It gets a methyl group from methyl-tetrahydrofolate | It joins serine to make cystathionine. This cannot be reversed. Cystathionine is then split into **cysteine** and α-ketobutyrate. |\n| **Enzymes** | | **Cystathionine β-synthase**, then **cystathionine γ-lyase** |\n| **Vitamins** | **B₁₂** and folate | **B₆**, for both enzymes |\nα-Ketobutyrate becomes **propionyl-CoA**.",
      "!! The *sulphur* of cysteine comes from methionine. Its *carbon skeleton* comes from serine. When cysteine is plentiful it slows this pathway, so methionine is saved."
    ],
    "1": [
      "==**Homocystinuria** is a lack of **cystathionine β-synthase**.== All its forms are autosomal recessive. Homocysteine rises in the blood and spills into the urine. Methionine rises in the blood.",
      "### 1. Why high homocysteine is harmful\n| What it does | Result |\n| It makes blood clot easily | Heart attacks and strokes |\n| It reacts with the **aldehyde** groups that collagen uses for cross-links | Weak connective tissue |\n| A reactive form changes **LDL** | Fatty plaques in arteries |",
      "### 2. Features\n- **Eyes:** *Displaced lenses* in both eyes. This is characteristic.\n- **Bones and joints:** A curved spine, weak bones and dislocated joints.\n- **Aorta:** Aneurysms.\n- **Brain:** Intellectual disability.\n- **Often:** A fair complexion, blue eyes and an enlarged liver.",
      "### 3. Treatment depends on the type\n@@ Vitamin B₆ | Large doses help many patients. It is the enzyme’s cofactor.\n@@ Diet | Less methionine, more cysteine\n@@ Vitamin B₁₂, folate and betaine | They help to turn homocysteine back into methionine",
      "### 4. Cystathioninuria\nIt is a rare lack of the *next* enzyme, **cystathionine γ-lyase**, or of its binding of vitamin B₆. Cystathionine builds up in blood and urine, but most people have no symptoms."
    ],
    "2": [
      "==**Cysteine** is the main source of **sulphur** for many important molecules.==",
      "### 1. What cysteine gives\n- **Vitamins and cofactors:** Thiamine, biotin, lipoic acid and coenzyme A.\n- **Iron–sulphur clusters** in enzymes.\n- **Active sites:** Its –SH (sulphydryl) group is part of the active site of many enzymes.\n- **Disulphide bonds** between two cysteines, which stabilise proteins.\n- **Glutathione and thioredoxin**, which protect cells against oxidative damage.",
      "### 2. How it is broken down\n>> Cysteine\n>> Pyruvate :: The main product || **Sulphite** :: Its sulphur\n>> (**sulphite oxidase**, in the mitochondria) **Sulphate**\n>> (activated) **PAPS** :: 3′-phosphoadenosine 5′-phosphosulphate\n>> It gives sulphate to many molecules :: Such as the sulphated sugars of the extracellular matrix\n!! **Sulphite oxidase deficiency:** Sulphite and thiosulphate build up and are excreted. Babies have severe brain damage from birth and die early.",
      "### 3. Taurine\n>> Cysteine\n>> Hypotaurine\n>> **Taurine**\n- It joins bile acids (**taurocholic acid**), which helps to remove cholesterol.\n- It helps to remove foreign chemicals and toxins.\n- It may be important for the developing brain.\n- It may help to control calcium levels and the volume of cells."
    ]
  },
  "amino-acid-metabolism-9": {
    "0": [
      "==Many reactions add a *single carbon*. Free **one-carbon units** are reactive or toxic, so **carriers** hold them.==",
      "### 1. The forms, from most oxidised to most reduced\n>> Carbon dioxide :: The most oxidised\n>> Formyl :: –CHO\n>> Formimino :: –CHNH–\n>> Methenyl :: –CH=\n>> Methylene :: –CH₂–\n>> Methyl :: –CH₃, the most reduced",
      "### 2. The three carriers\n| Carrier | What it carries | Notes |\n| **Biotin** | Carbon dioxide | For carboxylations, by **acetyl-CoA carboxylase** and **pyruvate carboxylase**. It comes from food and gut bacteria. |\n| **Tetrahydrofolate (FH₄)** | Formyl, methenyl, methylene and methyl | The forms in the middle |\n| **S-Adenosylmethionine (SAM)** | Methyl | The *main* donor for methylation |",
      "!! Raw egg white contains **avidin**. It binds biotin tightly and can cause deficiency."
    ],
    "1": [
      "==**Folate (vitamin B₉)** works only after it is *reduced* to **tetrahydrofolate (FH₄)**.==",
      "### 1. Its three parts\n- A **pteridine** ring\n- **Para-aminobenzoic acid (PABA)**\n- One or more **glutamates**",
      "### 2. Where it comes from\nLeafy vegetables and gut bacteria. The form in supplements and fortified foods is called **folic acid**.",
      "### 3. How it is activated\n>> Folate\n>> (**dihydrofolate reductase**, NADPH) Dihydrofolate, FH₂\n>> (**dihydrofolate reductase**, NADPH) **Tetrahydrofolate, FH₄**",
      "### 4. How it carries carbon\nThe unit sits on nitrogen **N⁵** or **N¹⁰**, or bridges the two. The forms can be changed into each other by oxidation or reduction. So the cell can supply whichever form it needs.",
      "!! **Methotrexate** blocks dihydrofolate reductase. Cells cannot make DNA, so it is used to treat **cancer**."
    ],
    "2": [
      "==The **one-carbon pool** is filled mainly by **serine**.==",
      "### 1. Where the units come from\n| Source | What it gives |\n| **Serine**, when it becomes glycine | N⁵,N¹⁰-**methylene**-tetrahydrofolate. Serine is made from glucose, so carbohydrate is a major source. |\n| **Glycine** | One-carbon units |\n| **Formate and tryptophan** | The **formyl** form |\n| **Histidine**, through formiminoglutamate | A **formimino** group, which becomes the **methenyl** form |",
      "### 2. What each form is used for\n| Form | Use |\n| **Formyl and methenyl** | Carbons **2 and 8** of the purine ring, for adenine and guanine |\n| **Methylene** | It turns dUMP into **dTMP**, to make thymine for DNA |\n| **Methyl** (N⁵-methyl) | It turns homocysteine back into **methionine** |",
      "### 3. How the methyl form works\n>> Methylene-tetrahydrofolate\n>> (reduced) N⁵-Methyl-tetrahydrofolate\n>> (gives its methyl group to) **Vitamin B₁₂**\n>> (gives it to) Homocysteine → **methionine**\n==So folate supports the making of methionine, purines and thymine.=="
    ],
    "3": [
      "==**Sulphonamides** kill bacteria because bacteria *make* folate, while humans must *eat* it.==",
      "### 1. The difference\n| | Humans | Many bacteria |\n| **Folate** | From the diet | They cannot take it up, so they make it |\n| **Dihydropteroate synthetase** | No | Yes. It adds PABA to a pteridine. |",
      "### 2. How sulphonamides work\n>> They look like **PABA**\n>> They compete for the bacterial enzyme and block it\n>> No folate\n>> No DNA\nHuman cells are not affected. So the drug is **selective**.",
      "### 3. Inherited disorders of folate\n- Hereditary folate malabsorption\n- Glutamate formiminotransferase deficiency\n- Methylenetetrahydrofolate reductase deficiency\n- Defects in the B₁₂-dependent **methionine synthase** and its reductase",
      "### 4. What poor folate does\n| Less of | Result |\n| **SAM** | DNA is under-methylated, and homocysteine rises |\n| **Thymidylate** | Uracil is wrongly built into DNA |\n| **Purines** | Their synthesis falls |\nDNA synthesis and cell division slow down.",
      "### 5. Diseases linked to low folate\nAnaemia, cancer, cardiovascular disease, damage to nerve myelin, and **neural tube defects** in babies.\n!! This is why women are advised to take **folic acid** before and during early pregnancy."
    ]
  }
};
