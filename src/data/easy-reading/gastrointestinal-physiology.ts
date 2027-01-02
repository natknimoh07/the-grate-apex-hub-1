// The easy-reading text of this topic (Settings → Easy reading, data/easy-reading/index.ts): lesson id → section index → paragraphs.
// The notes everyone else reads are in data/teaching/. Line syntax: data/lesson-marks.ts. Written with scripts/reading/apply.mjs.
import type { Teaching } from '@/data/teaching/types';

export const teaching: Teaching = {
  "gastrointestinal-physiology-1": {
    "0": [
      "==The **digestive system** turns *meals into molecules*.== Every cell needs fuel and building materials. But food arrives in large, complex pieces, such as meat, bread and vegetables. Cells cannot use these directly.",
      "### 1. Four groups of tasks\n>> **Process and store** :: The stomach holds a meal and releases it slowly\n>> **Manufacture** :: Enzymes, acid, mucus and intrinsic factor\n>> **Absorb** :: Mainly in the small intestine, into blood capillaries\n>> **Reabsorb and eliminate** :: Water, minerals and vitamins are taken back. The rest becomes faeces.",
      "### 2. A useful extra\nBacteria that live in the large intestine make **vitamin K** and some **B vitamins**.\n!! Think of a *disassembly line*. It takes food apart, and then absorbs the small pieces."
    ],
    "1": [
      "==The digestive system has two parts: the **gastrointestinal (GI) tract**, a muscular tube about **7 m** long, and the **accessory organs**.==",
      "### 1. The path of food\n>> Mouth\n>> Pharynx\n>> Oesophagus\n>> Stomach\n>> Small intestine :: Duodenum, jejunum, ileum. *Most digestion and absorption*.\n>> Large intestine :: Caecum with appendix, colon, rectum. Mainly *water and waste*.\n>> Anus\n!! The inside of this tube is really *outside* the body, like the hole in a doughnut. Food enters the body only when it is absorbed.",
      "### 2. Accessory organs\nFood never passes through most of them. They help from outside.\n| Organ | How it helps |\n| **Teeth and tongue** | They break up and move food in the mouth |\n| **Salivary glands, liver and pancreas** | Exocrine glands. They pour secretions into the tract by ducts. |\n| **Gallbladder** | It stores the liver’s bile |"
    ],
    "2": [
      "==The wall of the gut has the same plan everywhere: **four layers, from the inside out**.== Learn it once, and every region is easier.",
      "### 1. The four layers\n| Layer | What it is | Job |\n| **Mucosa** | Epithelium with mucus cells and hormone cells. **Lamina propria** with vessels, nerves and lymphoid tissue. **Muscularis mucosae**, a thin sheet of smooth muscle. | It faces the food. It secretes, absorbs and guards against microbes. The thin muscle moves the mucosa. |\n| **Submucosa** | Thick connective tissue, larger blood and lymph vessels, **submucosal (Meissner’s) plexus** | The tube can stretch |\n| **Muscularis externa** | **Inner circular** and **outer longitudinal** muscle, with the **myenteric (Auerbach’s) plexus** between them | Circular *narrows* the tube. Longitudinal *shortens* it. |\n| **Serosa** | A slippery cover that goes on into the mesentery | Its fluid lets loops of gut slide without friction |",
      "### 2. Two nerve networks, two places\n@@ **Meissner’s** | In the submucosa\n@@ **Auerbach’s** | Between the two muscle layers. It coordinates them."
    ],
    "3": [
      "==**Five processes** describe everything the gut does: *motility, secretion, digestion, absorption, elimination*.==",
      "### 1. The five processes\n| Process | What it means |\n| **Motility** | Movement. It starts with chewing. Then smooth muscle *mixes* food, or *pushes* it forward. |\n| **Secretion** | Glands release juices: water, electrolytes, enzymes, bile salts, acid and mucus. Nerves and hormones control this. |\n| **Digestion** | Food is broken into small units that can be absorbed |\n| **Absorption** | Small units, water, electrolytes and vitamins cross the lining into blood or lymph. Mainly in the small intestine. |\n| **Elimination** | What is not digested or absorbed leaves as faeces, with bile pigments |",
      "### 2. Two kinds of digestion\n| *Mechanical* | *Chemical* |\n| Chewing and churning | Enzymes |\n| It increases the surface area | Proteins → amino acids. Starch → glucose. Fat → fatty acids. |"
    ]
  },
  "gastrointestinal-physiology-2": {
    "0": [
      "==Only **monosaccharides** (single sugars) can be absorbed. Every other carbohydrate must be *broken down* first.== Carbohydrate is our main source of energy.",
      "### 1. The forms of carbohydrate\n| Form | Examples |\n| Long chains of glucose | **Starch** (plants), **glycogen** (animals) |\n| **Disaccharides** | Sucrose (table sugar), maltose (malt sugar), lactose (milk sugar) |\n| **Monosaccharides** | Glucose, fructose, galactose |\n| **Cellulose** | Our enzymes cannot break it. It passes as *fibre*. |",
      "### 2. The steps\n>> **Mouth** :: Salivary amylase cuts starch into shorter chains\n>> **Stomach** :: Acid soaks in and stops salivary amylase\n>> **Duodenum** :: Pancreatic amylase fast makes double sugars and short chains\n>> **Brush border** :: Enzymes on the cells finish the job",
      "### 3. Brush border enzymes\n@@ **Lactase** | Splits lactose\n@@ **Sucrase** | Splits sucrose\n@@ **Maltase** | Splits maltose\n@@ **α-dextrinase** | Cuts the branch points left by amylase\nSingle sugars are released right where they are absorbed. So they are taken up at once.",
      "### 4. **Lactose intolerance**\n>> Many adults lose **lactase**\n>> Lactose passes to the large intestine\n>> Bacteria ferment it\n>> Gas, bloating and diarrhoea"
    ],
    "1": [
      "==Each sugar crosses the cell in two steps: *in* by the **brush border**, and *out* by the **basolateral** side.== The brush border faces the gut. The basolateral side faces the blood. Most sugar is absorbed in the **duodenum and upper jejunum**.",
      "### 1. The carriers\n| | Glucose and galactose | Fructose |\n| **In** | **SGLT1**, *with sodium* | **GLUT5**, *no* sodium |\n| **Type** | **Secondary active transport** | Facilitated diffusion |\n| **Out** | **GLUT2** | **GLUT2** |",
      "### 2. How sodium pulls glucose in\n>> The sodium pump on the basolateral side keeps sodium low in the cell\n>> Sodium keeps flowing in\n>> It drags glucose with it, even *uphill*\nThe energy comes *indirectly* from the sodium pump.\n!! This is why **oral rehydration solution** has *sugar as well as salt*."
    ],
    "2": [
      "==Enzymes called **proteases** break down protein. Everything starts with *one switch*: **enteropeptidase** turns trypsinogen into **trypsin**.==\nThe protein is not only from food. The gut also digests its own enzymes and the cells it sheds, and uses their amino acids again.",
      "### 1. The steps\n>> **Stomach** :: Chief cells secrete **pepsinogen**. Acid turns it into **pepsin**.\n>> **Duodenum** :: **Enteropeptidase** (enterokinase) turns **trypsinogen** into **trypsin**\n>> Trypsin activates more trypsinogen and the other proteases\n>> **Pancreatic proteases** :: Trypsin, chymotrypsin and carboxypeptidase make shorter peptides\n>> **Brush border peptidases** :: They leave single amino acids, and peptides of two or three",
      "### 2. About pepsin\n- It works best at a *very low pH*. It stops in the less acidic duodenum.\n- It digests only about a *tenth* of the protein, into large pieces.\n!! The pancreas releases its proteases *inactive*, so they do not digest the **pancreas** itself."
    ],
    "3": [
      "==Small peptides are absorbed *faster* than single amino acids.==",
      "### 1. How each form gets in\n| Form | How it enters |\n| **Di- and tripeptides** | One carrier for many kinds, powered by an **H⁺ gradient**. Na⁺/H⁺ exchange keeps this up, and the sodium pump drives that. It is secondary active transport. |\n| **Single amino acids** | Many carriers, each for a group of similar ones. Some need sodium and some do not. |\n| **Whole proteins** | A small amount, by **endocytosis** and then exocytosis |",
      "### 2. From the cell to the liver\n>> Small peptides in the cell\n>> (peptidases) Single amino acids\n>> (facilitated diffusion) Blood\n>> Portal vein\n>> Liver",
      "### 3. Whole proteins: why they matter\n@@ Adults | Very little, but it can matter in *allergies*\n@@ Newborns | *Antibodies* from breast milk are absorbed"
    ],
    "4": [
      "==Fat does not dissolve in water. So it must first be broken into *tiny droplets*. This is **emulsification**.== Most fat in food is **triglyceride**, three fatty acids on glycerol. There is some cholesterol and phospholipid too.",
      "### 1. The problem and the answer\n>> In the watery gut, fat forms large droplets\n>> Lipases dissolve in water, so they work only on the *surface*\n>> A big droplet has little surface\n>> **Bile salts** coat the fat, and the gut churns\n>> Many tiny droplets, and a *huge* surface\n!! Bile salts are detergents. They do *not* digest fat. They make it easy for lipase to reach.",
      "### 2. The enzymes\n| Enzyme | What it does |\n| **Lingual and gastric lipase** | They start |\n| **Pancreatic lipase** | It does *most*. It cuts off two fatty acids, and leaves a **monoglyceride**. |\n| **Colipase** | The helper. Bile salts push lipase away, and colipase *anchors* it. |\n| **Cholesterol esterase** | It splits cholesterol esters into cholesterol and a fatty acid |"
    ],
    "5": [
      "==**Micelles** are like *taxis*. They carry digested fat to the wall of the gut.== They are tiny clusters of bile salts. In their centre are fatty acids, monoglycerides, cholesterol and fat-soluble vitamins. They slip between the microvilli.",
      "### 1. The path of absorbed fat\n>> **Entry** :: Fat leaves the micelle and mostly diffuses through the membrane. Some uses carriers.\n>> **Smooth ER** :: Triglycerides and phospholipids are built again\n>> **Chylomicrons** :: In the Golgi, they are packed with cholesterol and a protein coat. They leave by exocytosis.\n>> **Lacteals** :: The lymph vessel of each villus\n>> Blood near the heart",
      "### 2. Two points\n- Bile salts stay behind and collect more fat. Later they are reabsorbed in the ileum and used again.\n- Chylomicrons are *too large* for blood capillaries. So they enter lymph, and *miss the liver* at first.",
      "### 3. When fat is not absorbed\nFat absorption is complete by the **middle of the jejunum**.\n>> No bile, or no pancreatic lipase\n>> Fat is not absorbed\n>> The stool is *pale, greasy and smells bad*"
    ]
  },
  "gastrointestinal-physiology-3": {
    "0": [
      "==The gut has no pump for **water**. Water always moves by *osmosis*, *following solutes*.==",
      "### 1. Water each day\n| | Amount |\n| **We drink** | About **2 L** |\n| **The gut secretes** | About **7 L** more |\n| **Small intestine absorbs** | About **90%** |\n| **Colon absorbs** | Most of the rest |\n| **Lost in faeces** | Only **50–150 mL** |",
      "### 2. The key solute is **sodium**\n>> Cells pump sodium into the narrow spaces between them\n>> Chloride follows\n>> Water follows by osmosis\n>> It flows into the capillaries\nSugars and amino acids bring sodium with them, so they help.",
      "### 3. Two situations\n- Chyme from the stomach is *more* concentrated than blood. Water *enters* the duodenum until they match.\n- The intestine absorbs solutes. Water *leaves* with them.\n!! **Diarrhoea** stops salt absorption. So water is lost very fast."
    ],
    "1": [
      "==**Sodium** is absorbed along the whole small intestine, mostly in the upper part.== The gut fluid has about as much sodium as plasma. But the **sodium pump** on the blood side keeps sodium in the cell low, so it keeps flowing in.",
      "### 1. The way in depends on the region\n| Region | How sodium enters |\n| **Jejunum**, the fastest | With glucose (SGLT1) and amino acids (Na⁺–amino acid cotransporters) |\n| **Ileum and colon** | In exchange for hydrogen ions (**Na⁺/H⁺ exchanger**) |\n| **Everywhere**, especially the leaky duodenum | Some passes between the cells |",
      "### 2. **Chloride** and bicarbonate\nChloride usually follows sodium. In the ileum and colon, two exchangers work together.\n>> Na⁺/H⁺ exchange :: H⁺ goes out || **Cl⁻/HCO₃⁻ exchange** :: HCO₃⁻ goes out\n>> They make carbonic acid in the gut\n>> CO₂ + water\n>> CO₂ diffuses into the blood\nThe lower intestine can *secrete or absorb* bicarbonate. It depends on the level in the gut.",
      "### 3. **Cholera** and oral rehydration\n>> The toxin makes the gut secrete a lot of salt and water\n>> But the glucose–sodium carrier *still works*\n>> Salt + sugar by mouth pulls sodium and water back\n!! This simple treatment has saved *millions* of lives."
    ],
    "2": [
      "==**Calcium** is absorbed by **two routes**: *active* when intake is low, *passive* when intake is high.==",
      "### 1. Compare the two routes\n| | **Through the cells** (transcellular) | **Between the cells** (paracellular) |\n| **Type** | Active | Passive |\n| **Where** | Mainly duodenum and upper jejunum | The whole intestine |\n| **When** | Intake is *low*. It works even if the gut has little. | Gut calcium is *higher* than blood calcium |\n| **Control** | **Vitamin D** | None |",
      "### 2. The active route\n>> In by a brush-border channel :: **CaT1/TRPV6**\n>> Bound at once to **calbindin** :: Free calcium is toxic. Calbindin carries it across.\n>> Out by the **Ca²⁺-ATPase (PMCA)** || Out in exchange for sodium",
      "### 3. Why vitamin D matters\nIt makes the cells build calbindin and the entry channel. Without it, calcium is not absorbed well, even from a good diet.\n@@ Children | **Rickets**\n@@ Adults | **Osteomalacia**\nIn both, the bones are soft and weak."
    ],
    "3": [
      "==The body has *no active way to get rid of* **iron**. So it is controlled **at absorption**.== More is absorbed when stores are low, and less when they are full. This happens in the **upper duodenum**, best in acid.",
      "### 1. Two forms of iron\n| | **Haem iron** | **Non-haem iron** |\n| **From** | Meat, poultry, fish | Cereals, pulses, vegetables |\n| **Absorbed** | *Easily*. Taken in whole, and iron is released in the cell. | *Poorly*. Mostly oxidised Fe³⁺. |",
      "### 2. The steps for non-haem iron\n>> **Reduction** :: Ferrireductase turns Fe³⁺ into **Fe²⁺**. Stomach acid and *vitamin C* help.\n>> **Entry** :: By the carrier **DMT-1**\n>> **In the cell** :: Stored on **ferritin**, or passed on\n>> **Exit** :: **Ferroportin** sends out Fe²⁺\n>> **Hephaestin** turns it back to Fe³⁺\n>> **Transferrin** carries it in plasma\nIron on ferritin is lost when the cell is shed from the villus tip, after a few days. This is one way to lose extra iron.",
      "### 3. The master controller: **hepcidin**\nThe liver makes it.\n| Iron stores | Hepcidin | Result |\n| *High* | Rises. It *destroys ferroportin*. | Iron cannot leave the cells, and is lost with them |\n| *Low* | Falls | More iron enters the blood |"
    ],
    "4": [
      "==Vitamins are absorbed by *fat* or by *water*. The great exception is **vitamin B12**.==",
      "### 1. The two groups\n| | **Fat-soluble (A, D, E, K)** | **Water-soluble (C and B group)** |\n| **How** | With fat: micelles, cells, then chylomicrons | Mostly simple diffusion or carriers |\n| **Problem** | Poor fat absorption, such as no bile, causes deficiency | |",
      "### 2. Vitamin B12 needs an *escort*\nIt is large and charged.\n>> **Parietal cells** of the stomach secrete **intrinsic factor**\n>> B12 binds it in the small intestine\n>> They travel to the **terminal ileum**\n>> Special receptors take them up :: Receptor-mediated endocytosis\nOnly a little B12 is absorbed passively elsewhere.",
      "### 3. When B12 is not absorbed\n- **Pernicious anaemia**. The immune system attacks the parietal cells.\n- After stomach surgery.\n- The terminal ileum is diseased or removed.\n!! The result is *anaemia and nerve damage*."
    ]
  },
  "gastrointestinal-physiology-4": {
    "0": [
      "==About **9 L** of fluid pass through the gut each day. We drink only about **2 L**. The rest is *secreted*.==",
      "### 1. Where it comes from\n- Roughly **half** is from the accessory organs: salivary glands, pancreas and liver.\n- Roughly **half** is from the lining of the stomach and intestines.\n- Almost all of it is **absorbed again** further down.\nIt carries enzymes, acid, bile and mucus. Water also dissolves food, so enzymes can reach it.",
      "### 2. What triggers secretion: **secretagogues**\n| Kind | From |\n| **Neurocrine** | Nerve endings |\n| **Endocrine** | Hormones in the blood |\n| **Paracrine** | Messengers that act on neighbour cells |\n!! Most secretions use *all three*. So the right juice arrives at the right time."
    ],
    "1": [
      "==**Three pairs of large glands** make most saliva: *parotid, submandibular and sublingual*.== Many small glands in the lining of the mouth help.",
      "### 1. The three glands\n| Gland | Where | Saliva |\n| **Parotid** | In front of the ears | Mainly *serous* |\n| **Submandibular** | Under the jaw | Mixed |\n| **Sublingual** | Under the tongue | Mixed |",
      "### 2. Built like a bunch of grapes\n>> **Acini** :: Small sacs of secreting cells\n>> **Intercalated ducts** :: Tiny\n>> **Salivary ducts** :: Larger\n>> Mouth",
      "### 3. Two kinds of acinus\n| **Serous acini** | **Mucous acini** |\n| A *watery* fluid with **salivary amylase**, stored in zymogen granules | **Mucin**, which makes saliva *slippery* |\nSo saliva is thin or thick, depending on which glands are working."
    ],
    "2": [
      "==Saliva is made in *two* stages. The **acini** make it and the **ducts** change it.==",
      "### 1. Stage 1: **primary secretion**\n>> Nerve signals raise Ca²⁺ in the acinar cells\n>> **Cl⁻ channels** open on the lumen side\n>> Cl⁻ flows out :: The basolateral Na⁺-K⁺-2Cl⁻ carrier had collected it\n>> Na⁺ follows between the cells\n>> Water follows by osmosis\n>> A fluid like plasma :: **Isotonic**",
      "### 2. Stage 2: **modification** in the ducts\n| Taken back | Added |\n| **Na⁺ and Cl⁻** | **K⁺ and HCO₃⁻** |\nThe ducts are **impermeable to water**, so water cannot follow the salt.\n!! Final saliva has *less salt* than plasma. It is **hypotonic**.",
      "### 3. Fast or slow flow?\n@@ Fast | The ducts have less time, so saliva is *closer to plasma*. More Na⁺ and Cl⁻.\n@@ Slow | More time to change it\nIts bicarbonate helps to neutralise acid in the mouth."
    ],
    "3": [
      "==Saliva is **97–99.5% water**. The water explains much of what it does.==",
      "### 1. What the water does\n- It wets and dissolves food. We can *taste* only dissolved substances, and we can swallow.\n- It keeps the mouth moist for *speech*.\n- It washes away food and bacteria. So there is less decay and infection.",
      "### 2. The other ingredients\n| Ingredient | Job |\n| **Salivary amylase** | It starts on *starch* |\n| **Lingual lipase** | It starts on *fat* |\n| **Mucin** | It lubricates |\n| **Protective agents** | Lysozyme (attacks bacterial walls), a thiocyanate (cyanide) compound, **IgA** antibodies |\n| **Electrolytes** (Na⁺, K⁺, Cl⁻, HCO₃⁻) | Bicarbonate buffers bacterial acid and protects teeth |\n| **Wastes** | Urea and uric acid |",
      "### 3. A dry mouth\nDisease or some drugs can cause it.\n- Tooth decay\n- Mouth infections\n- Difficulty in swallowing\nIt also makes us *thirsty*, which helps to control water balance."
    ],
    "4": [
      "==Salivation is controlled **entirely by nerves**. No hormone takes part.==",
      "### 1. The reflex\n>> Mouth receptors\n>> **Salivatory nuclei** in the brainstem\n>> Glands\n**Taste** is the strongest trigger, *sour* most of all. Touch, smell, sight and even the thought of food also work.",
      "### 2. Both divisions *stimulate*, but in different ways\n| | **Parasympathetic** | **Sympathetic** |\n| **Saliva** | **A lot, watery** | **A little, thick, rich in protein** |\n| **Nerves** | Facial VII, glossopharyngeal IX | |\n| **Transmitter** | **Acetylcholine** | **Noradrenaline** |\n| **Inside the cell** | Ca²⁺, via IP₃ | Cyclic AMP |\n| **Blood vessels** | They widen to bring fluid | |",
      "### 3. What dries the mouth\n- **Fear and anxiety**. The sympathetic is active and the parasympathetic is held back. The mouth is dry and sticky.\n- **Cholinolytics** (anticholinergic drugs), such as atropine.\n- **Adrenomimetic** drugs and catecholamines. They leave only a little thick saliva."
    ],
    "5": [
      "==Gastric juice has **mucus, HCl, intrinsic factor and enzymes**. **Mucus** is the stomach’s *main protection*.== The stomach holds strong acid and enzymes that digest protein, but it is made of protein itself. Its main hormone is **gastrin**.",
      "### 1. About the mucus\n@@ Made of | About **95% water and 5% mucins**, very large glycoproteins that form a sticky gel\n@@ Made by | **Surface cells** and **mucous neck cells**, by exocytosis. It coats the whole lining.\n@@ **Bicarbonate** | It is rich in this",
      "### 2. How it protects\n>> Acid moves slowly into the thick gel\n>> Bicarbonate neutralises it on the way\n>> The cells beneath are in nearly *neutral* fluid",
      "### 3. When it fails\n>> *Helicobacter pylori* || Aspirin and other anti-inflammatory drugs || Alcohol\n>> Acid and pepsin reach the lining and digest it\n>> **Peptic (gastric) ulcer**"
    ],
    "6": [
      "==**Parietal (oxyntic) cells** make acid. They concentrate H⁺ to about **3 million times** the level in blood.== This costs a lot of energy. More parietal cells means more acid.",
      "### 1. What acid does\n- It kills most swallowed microbes.\n- It helps to break down food.\n- It turns pepsinogen into pepsin.",
      "### 2. How HCl is made\n>> Water splits into H⁺ and OH⁻\n>> **OH⁻ + CO₂ → HCO₃⁻** :: **Carbonic anhydrase** speeds it\n>> Blood side: **HCO₃⁻ goes out, Cl⁻ comes in**\n>> Stomach side: Cl⁻ and K⁺ leave into the **canaliculi**\n>> **H⁺/K⁺-ATPase (proton pump)** :: H⁺ goes out and K⁺ comes back in\n>> H⁺ + Cl⁻ = **HCl**\n@@ pH | The pure secretion is about 0.8. Gastric pH is 1.5–3.5.\n@@ **Alkaline tide** | After a meal, bicarbonate makes the blood slightly alkaline",
      "!! The proton pump is the *last common step*. So **proton pump inhibitors**, such as **omeprazole**, reduce acid the most. They are used for ulcers and reflux."
    ],
    "7": [
      "==The stomach also secretes **intrinsic factor**, **pepsinogen**, **gastric lipase** and **gastrin**.==",
      "### 1. Who makes what\n| Product | Cell | Job |\n| **Intrinsic factor** | Parietal | Needed for *B12* in the ileum. The same signals drive it as acid. |\n| **Pepsinogen** | Chief | Inactive, so it does not digest its own cell. Acid makes **pepsin**, and pepsin activates more. |\n| **Gastric lipase** | Chief | It starts fat digestion |\n| **Gastrin** | **G cells**, deep in the glands, especially of the lower stomach | It increases acid |\n!! We can live without stomach acid. Without intrinsic factor, **pernicious anaemia** develops unless B12 is injected.",
      "### 2. Gastrin\n>> The **vagus** is active || **Protein products** in the stomach || The **stomach wall is stretched**\n>> A meal has arrived, so G cells release gastrin\n>> It travels in the blood\n>> **More acid** || More stomach movement || More pancreatic juice and bile"
    ]
  },
  "gastrointestinal-physiology-5": {
    "0": [
      "==The pancreas is *two organs in one*. **Acinar cells** make enzymes, and **duct cells** make the bicarbonate-rich fluid.==",
      "### 1. The two parts\n| **Exocrine tissue**, most of it | **Endocrine islets of Langerhans** |\n| Pancreatic juice | Insulin and glucagon |\n| By ducts, into the duodenum | Into the *blood* |",
      "### 2. The path of the juice\nIt is built like the salivary glands.\n>> **Acini** :: Rings of cells full of **zymogen granules** of enzymes\n>> Tiny central lumen\n>> **Centroacinar cells** :: Pale, the first duct cells, in the middle of the acinus\n>> Larger ducts\n>> **Main pancreatic duct** :: It enters the duodenum with the bile duct\nGranules are many after *fasting*, and empty after a *meal*."
    ],
    "1": [
      "==Pancreatic juice has the enzymes that do *most* of the digestion in the small intestine.==",
      "### 1. One group for each food\n| Group | Enzymes | For |\n| **Proteases** | Trypsin, chymotrypsin, carboxypeptidase, elastase | Protein |\n| **Lipases** | Pancreatic lipase, phospholipase, cholesterol esterase | Fat |\n| **Amylase** | Pancreatic amylase | Starch |",
      "### 2. How the pancreas protects itself\n- Proteases are made *inactive*, as **proenzymes**: trypsinogen, chymotrypsinogen, procarboxypeptidase.\n- It also makes a **trypsin inhibitor**, which blocks trypsin that is activated too early.",
      "### 3. Safe activation, in the duodenum\n>> **Enterokinase** on the lining\n>> Trypsinogen → **trypsin**\n>> Trypsin activates more trypsinogen and the other proteases",
      "### 4. **Acute pancreatitis**\n>> A gallstone blocks the duct\n>> Enzymes are activated *inside* the pancreas\n>> It digests itself"
    ],
    "2": [
      "==Duct cells send **bicarbonate-rich fluid** to *neutralise* stomach acid.== Acid would damage the duodenum. It would also stop pancreatic enzymes, which work best near neutral pH. Acinar cells make only a little salty fluid.",
      "### 1. How a duct cell does it\n>> **Signal** :: **Secretin** raises cAMP. ACh raises Ca²⁺.\n>> **Cl⁻ channels open**, especially **CFTR** :: Cl⁻ flows into the lumen\n>> **Cl⁻/HCO₃⁻ exchanger** :: Cl⁻ comes back and HCO₃⁻ goes out\n>> **Na⁺ and water follow** between the cells\nCFTR can also pass HCO₃⁻ directly.",
      "### 2. Where the **HCO₃⁻** comes from\n- CO₂ + water, by carbonic anhydrase.\n- A basolateral Na⁺–HCO₃⁻ cotransporter.\nThe H⁺ left over goes to the blood, by Na⁺/H⁺ exchange and an H⁺-ATPase.",
      "### 3. **Cystic fibrosis**\n>> CFTR is faulty\n>> No Cl⁻, HCO₃⁻ or water is secreted\n>> Thick juice blocks the ducts\n>> Enzymes cannot reach the gut\n!! Patients need **enzyme supplements**."
    ],
    "3": [
      "==Pancreatic secretion has **three phases**, named after *where the food is*.==",
      "### 1. The three phases\n| Phase | How much | What drives it |\n| **Cephalic** | About 20–25% | Sight, smell, taste, chewing → brainstem → **vagus** → ACh on the acini. It gets ready. |\n| **Gastric** | About 10% | Stretch and protein products → nerve reflexes and gastrin. Mostly enzymes, little HCO₃⁻. |\n| **Intestinal** | About 50–80%, the *largest* | Secretin and CCK |",
      "### 2. The two hormones\n| | **Secretin** | **CCK** |\n| **Cells** | S cells | I cells |\n| **Released by** | **Acid** | **Fats and proteins** |\n| **Acts on** | Duct cells | Acinar cells |\n| **Result** | **Bicarbonate and water** | **Enzymes** |\n!! Together they give *more* than the sum of each alone. Nerve reflexes between intestine and pancreas add more."
    ],
    "4": [
      "==The small intestine secretes fluid to *protect* itself and to *mix* food. It secretes **no enzymes** into its juice.== Its own enzymes stay on the brush border.",
      "### 1. Where it comes from\n| Source | Makes | Why |\n| **Brunner’s glands**, first part of the duodenum | Thick alkaline mucus | It protects from stomach acid |\n| **Crypts of Lieberkühn**, small pits between villi | Nearly **2 L/day** of watery fluid, like extracellular fluid (ECF) | Enough water to digest and mix |\n| **Goblet cells** | Mucus | |\nThe villi mostly take the fluid back. So water goes round between crypts and villi.",
      "### 2. **Chloride** drives it\n>> **Na⁺-K⁺-2Cl⁻** carrier loads the crypt cell with Cl⁻\n>> Cl⁻ leaves by **CFTR**\n>> Na⁺ and water follow between the cells\n**Ca²⁺, cAMP and cGMP** control the channels.",
      "### 3. Cholera\n>> The toxin switches cAMP on *for good*\n>> The cells secrete litres of fluid\n>> Massive watery diarrhoea"
    ],
    "5": [
      "==The large intestine secretes mainly **mucus**, from many goblet cells.==",
      "### 1. What the mucus does\n- It lubricates the faeces as they get firmer.\n- It protects the lining.\n- It probably stops the many bacteria from getting in.\n- Its **bicarbonate** neutralises bacterial acids. Cl⁻/HCO₃⁻ and Na⁺/H⁺ exchange also remove them.",
      "### 2. Normal or irritated?\n@@ Normal | It absorbs far *more* than it secretes\n@@ **Irritated**, for example by infection | It secretes a lot of water and electrolytes\n!! This diarrhoea has a purpose. It *flushes the irritant out* fast."
    ]
  },
  "gastrointestinal-physiology-6": {
    "0": [
      "==The gut controls itself with **three kinds of signal**: *hormones, local messengers and nerves*.==",
      "### 1. The three signals\n| Signal | How far | Example |\n| **Endocrine** | By *blood*, to the gut, pancreas, gallbladder, liver, even the brain (appetite) | Gastrin, secretin, CCK |\n| **Paracrine** | Only to *neighbours*: nearby muscle, gland or endocrine cells | **Histamine**, **somatostatin** |\n| **Neural** | By nerves | |",
      "### 2. **Enteroendocrine cells (EECs)**\n>> They are scattered in the lining, with a surface that faces the food\n>> They sense acid, fat, amino acids or stretch\n>> They release a **hormone into the blood**\nEach hormone is made in its own region. They control movement, secretion, absorption and growth of the lining.\n!! There are so many that the gut has been called the *largest endocrine organ*."
    ],
    "1": [
      "==The gut has *short* and *long* reflexes. The difference is **where the information is processed**.==",
      "### 1. Compare them\n| | **Short reflex** | **Long reflex** |\n| **Processed in** | The gut wall, by the **enteric nervous system** | The **CNS** |\n| **Brain needed?** | *No* | *Yes* |\n| **Signals come from** | Stretch or chemicals in the gut | The gut, or sight and smell of food |\n| **Good for** | Local, routine work, such as moving a bolus | Linking distant parts of the gut, and the rest of the body |",
      "### 2. The **vagovagal reflex**\nIt is a long reflex. The vagus carries *both* signals.\n>> Gut\n>> (vagus, sensory) Brainstem\n>> (vagus, motor) Gut"
    ],
    "2": [
      "==The **enteric nervous system (ENS)** is the “**brain of the gut**”.== It has about as many neurons as the spinal cord. It works even if all links to the brain are cut.",
      "### 1. Three types of neuron\n>> **Sensory (IPANs)** :: Intrinsic primary afferent neurons. They detect stretch and chemicals.\n>> **Interneurons** :: They process and pass on\n>> **Motor neurons** :: They contract or relax muscle, start secretion, widen vessels",
      "### 2. **Two plexuses**\n| | **Myenteric (Auerbach’s)** | **Submucosal (Meissner’s)** |\n| **Where** | Between the two muscle layers, along the whole tract | Submucosa of the **intestines**, *not* stomach or oesophagus |\n| **Mainly controls** | **Motility** | **Secretion, absorption** and local blood flow |\nThey are linked. The vagus, sympathetic and pelvic nerves bring messages from the brain.\n!! The ENS is *independent*, but *not isolated*."
    ],
    "3": [
      "==The **parasympathetic** helps digestion. The **sympathetic** slows it.==",
      "### 1. Opposite effects\n| | **Parasympathetic** | **Sympathetic** |\n| **Called** | “**Rest and digest**” | “**Fight or flight**” |\n| **Movement and secretion** | *More* | *Less* |\n| **Sphincters** | *Relax* | *Contract* |\n| **Blood** | | Vessels narrow, and blood goes to muscles |\n| **Reaches the gut by** | **Vagus**: oesophagus to the first part of the colon, pancreas, gallbladder. **Pelvic nerves**: end of colon, rectum. | **T5–L2**, through the coeliac and mesenteric ganglia |",
      "### 2. Many fibres are **sensory**\nThey carry acidity, nutrients, concentration, stretch and pain to the brain.\n!! This is how we feel *full* or *sick*. It is also why gut pain can be felt elsewhere."
    ],
    "4": [
      "==Acid secretion comes in **three overlapping phases**: *cephalic, gastric, intestinal*.==",
      "### 1. The three phases\n| Phase | When | What happens |\n| **Cephalic** | *Before* food reaches the stomach | Seeing, smelling, tasting or thinking of food → **vagus** |\n| **Gastric** | Food is *in the stomach* | **Stretch** and **protein products**. *Most of the acid* of a meal. |\n| **Intestinal** | Chyme is *in the duodenum* | First a little more gastrin, then the **brake** |",
      "### 2. How the vagus and food drive acid\n>> ACh :: Straight on parietal cells || **Gastrin** :: From G cells || **Histamine** :: From ECL cells\n>> Parietal cells make acid\nStretch uses local and vagal reflexes. Protein products make G cells release gastrin.",
      "### 3. The brake\n>> Acid, fat and stretch in the duodenum\n>> **Enterogastric reflex** || **Secretin, CCK and GIP**\n>> Less acid, and the stomach empties more slowly\n!! So the stomach sends no more than the duodenum can *neutralise and digest*."
    ]
  },
  "gastrointestinal-physiology-7": {
    "0": [
      "==Almost all gut muscle is **smooth muscle**, which works without our control.== The exceptions are at the two ends.\n@@ **Upper oesophagus** | Skeletal. So we *start* a swallow by choice.\n@@ **External anal sphincter** | Skeletal. So we *choose* when to open our bowels.",
      "### 1. Two layers\nEach is made of bundles of up to 1000 fibres.\n| **Inner circular** | **Outer longitudinal** |\n| It *narrows* the tube | It *shortens* the tube |",
      "### 2. A **functional syncytium**\n>> One fibre is excited\n>> The signal passes by **gap junctions** :: Faster along a bundle than sideways\n>> A whole region contracts like *one big cell*\nThis is called unitary smooth muscle. It gives coordinated *waves*, not separate twitches."
    ],
    "1": [
      "==Gut muscle has its own electrical rhythm: **slow waves**. They set the *timing*. **Spikes** decide if it contracts.==",
      "### 1. Compare them\n| | **Slow waves** | **Spikes** |\n| **What** | The membrane potential slowly rises and falls, a few times a minute | True action potentials that let Ca²⁺ in |\n| **Made by** | **Interstitial cells of Cajal**, the pacemaker, by gap junctions | They fire *on top of* slow waves |\n| **Effect** | They bring the membrane towards **threshold** | *Contraction*. More spikes = stronger. |",
      "### 2. What changes the number of spikes\n| More spikes (**depolarise**) | Fewer spikes (**hyperpolarise**) |\n| Stretch from food | **Noradrenaline and adrenaline** (sympathetic) |\n| **Acetylcholine** (parasympathetic) | |\n| Some GI hormones | |",
      "### 3. Two patterns of contraction\n| | **Phasic** | **Tonic** |\n| **Pattern** | Contract, then relax | Held for minutes or hours |\n| **Where** | Oesophagus, lower stomach (antrum), small intestine | Lower oesophageal sphincter, upper stomach, ileocaecal and internal anal sphincters |\n| **Job** | Move and mix | Hold |"
    ],
    "2": [
      "==**Peristalsis** *pushes* food forward. **Segmentation** *mixes* it.==",
      "### 1. Peristalsis\n>> Food stretches a piece of gut\n>> The **circular muscle just behind** contracts\n>> The muscle **just ahead relaxes** :: Receptive relaxation. Longitudinal muscle shortens the piece.\n>> The wave moves on, like squeezing toothpaste\nThe **myenteric plexus** coordinates it, from the oesophagus to the colon.",
      "### 2. Segmentation\n>> Rings of circular muscle contract at several points\n>> They relax, and new rings contract in between\n>> Food is pushed back and forth, chopped and mixed\n>> It meets the lining again and again\nIt moves food forward only slowly. It is the *main* pattern in the small intestine after a meal.",
      "!! Together they mix enough to digest and absorb, and push enough to keep food moving."
    ],
    "3": [
      "==Swallowing has **three phases**. Only the *first* is voluntary.== It must keep food out of the airway, because mouth and nose share the pharynx with the larynx.",
      "### 1. The three phases\n| Phase | Control | What happens |\n| **Oral** | *Voluntary* | Chewing and saliva make a **bolus**. The lips close. The tongue presses it on the **hard palate** and back. |\n| **Pharyngeal** | *Involuntary*, about 1 s | A reflex that cannot be stopped |\n| **Oesophageal** | *Involuntary*, under 10 s | **Peristalsis** carries it down |",
      "### 2. What happens in the pharyngeal phase\n- The **soft palate** closes the nose.\n- The **larynx rises** and the **epiglottis** covers it. Breathing stops briefly.\n- The Eustachian tubes open.\n- The pharyngeal muscles push the bolus down.\n- The **upper oesophageal sphincter** relaxes, then closes behind it.",
      "### 3. At the bottom\nThe **lower oesophageal sphincter** opens, then closes, so acid does not flow back.\n!! If it is weak, there is *acid reflux and heartburn*.",
      "### 4. Who controls it?\n>> Mouth and pharynx\n>> **Swallowing centre** in the medulla and pons\n>> Cranial nerves **V, IX, X and XII**, and some upper cervical nerves\n!! Brainstem damage, such as a **stroke**, makes swallowing hard. Food can enter the *lungs*."
    ],
    "4": [
      "==The stomach has three jobs: **store** a meal, *grind* it into **chyme**, and *empty* it slowly.==",
      "### 1. Two regions share the work\n| | **Proximal stomach** | **Distal stomach** |\n| **Parts** | Cardia, fundus, upper body | Lower body, antrum, pylorus |\n| **Role** | The **store** | The **pump** |\n| **Muscle** | Thin, weak, long contractions | Thick, powerful, phasic |",
      "### 2. How the store works\n@@ **Receptive relaxation** | It relaxes *before* food comes, when we swallow\n@@ **Adaptive relaxation** | It relaxes more as food arrives\nSo a big meal hardly raises the pressure.",
      "### 3. How the pump works\n>> Waves start in the middle and get stronger\n>> The pylorus closes as each wave arrives\n>> Most food is squirted back and ground\n>> Only a little liquid chyme passes each time\nThe stomach empties when the peristaltic pressure is greater than the closing pressure of the pylorus.",
      "### 4. What slows emptying\nAcid, fat and concentrated solutions in the *duodenum*, by nerve reflexes and hormones.\n!! So a *fatty meal* stays longer and keeps you full."
    ],
    "5": [
      "==The *upper* stomach only holds food. The *lower* stomach has the **rhythm**.== **Pacemaker cells** lie along the greater curvature of the fundus. Slow waves do not spread into the proximal fundus.",
      "### 1. **Upper stomach (fundus)**, mainly under the **vagus**\n| Relaxes it | Contracts it |\n| **NANC** (non-adrenergic, non-cholinergic) nerves with **NO, VIP, PACAP and ATP**, by vagovagal reflexes | **Motilin and TRH** |\n| Sympathetic noradrenaline | |\n| GRP, gastrin, CCK, secretin, VIP, somatostatin, glucagon, bombesin | |\n| Nutrients, acid, protein and fat in the duodenum | |",
      "### 2. **Lower stomach (antrum)**\n| | **Between meals** | **After a meal** |\n| **Pattern** | **Migrating motor complex (MMC)**, every **1.5–2 hours** | Strong contractions with slow waves, only when **ACh** is released |\n| **Job** | It sweeps out what cannot be digested | It grinds food |\n| **Linked to** | **Motilin**. Duodenal acid stops it. | Cephalic and gastric reflexes |\nThe MMC makes an empty stomach *rumble*.",
      "### 3. What changes the contractions after a meal\n| Stronger | Weaker |\n| CCK, substance P, bombesin, opiates | Secretin, somatostatin, GRP, glucagon, TRH |\n| | Sympathetic and NANC nerves |\n| | A duodenum full of fat, protein or acid |\n!! The stomach empties only as fast as the duodenum can manage."
    ]
  },
  "gastrointestinal-physiology-8": {
    "0": [
      "==The small intestine has two patterns: **segmentation** *after a meal*, and the **MMC** *between meals*.== The **interstitial cells of Cajal** set slow waves. They are most frequent in the **duodenum** and fewer towards the **ileum**. So the upper part contracts more often, and food moves the right way.",
      "### 1. The two patterns\n| | **After a meal** | **Between meals** |\n| **Pattern** | Segmentation, and **peristaltic waves** | **Migrating motor complex (MMC)** |\n| **Job** | It mixes chyme, and brings it to the lining | It clears debris and bacteria, like a *housekeeper* |\n| **What it is like** | Waves are faster and go further in the upper part. Lower down they are shorter and slower, with more time to absorb. | Bursts of strong contractions from the stomach along the intestine |",
      "### 2. Who starts and stops the MMC\n@@ Made by | The ENS\n@@ Started by | Motilin\n@@ Stopped by | *Eating*, at once. Vagovagal reflexes, gastrin, secretin and CCK."
    ],
    "1": [
      "==When chyme reaches the large intestine, digestion and nearly all nutrient absorption are *finished*.==",
      "### 1. Its three jobs\n- It **reabsorbs** most of the water and electrolytes left. Chyme becomes solid faeces.\n- It **absorbs vitamins** made by its bacteria.\n- It **stores** faeces until they can leave.\nOnly bacterial fermentation happens there, no other digestion.",
      "### 2. Its parts\n>> **Caecum**, with the appendix\n>> **Colon** :: Ascending, transverse, descending, sigmoid\n>> **Rectum**\n>> **Anal canal**",
      "### 3. How to recognise it\n@@ **Taeniae coli** | Three ribbon-like bands of longitudinal muscle. They are *shorter* than the colon.\n@@ **Haustra** | Pouches, because the short bands pucker the colon\n@@ **Epiploic appendages** | Fatty tags on the surface"
    ],
    "2": [
      "==The colon moves slowly, to give time for *water* to be absorbed. It has **three movement patterns**.==",
      "### 1. The three patterns\n| Pattern | What happens | How often |\n| **Haustral contractions** | A pouch fills, stretches and contracts. Slow segmentation that churns food on the lining. | *Most common*. About every **30 minutes**, for about 1 minute. |\n| **Peristalsis and antiperistalsis** | Slow movement forward. *Backward* movement to the ileum slows it, so more is absorbed. | |\n| **Mass movements** | A powerful wave from the middle of the transverse colon to the rectum | About **three or four times a day**, often with a meal |\n!! Mass movements are found **nowhere but the large intestine**.",
      "### 2. Why we need the toilet after a meal\n>> Food is in the stomach and duodenum\n>> **Gastrocolic** and **duodenocolic reflexes**\n>> Nerves :: Fast || Gastrin and CCK :: Slower\n>> Mass movement, especially after *breakfast*"
    ],
    "3": [
      "==Three structures control **continence** and **defecation**.==",
      "### 1. The three structures\n| Structure | Type | Job |\n| **Internal anal sphincter** | Smooth, *automatic* | |\n| **External anal sphincter** | Skeletal, *voluntary* | By the **pudendal nerve** |\n| **Puborectalis** | A sling | It pulls the rectum forward into a sharp bend (acute anorectal angle). This holds faeces back. |",
      "### 2. The steps\n>> A **mass movement** fills the rectum\n>> Stretch starts the **defecation reflex** :: Rectum and sigmoid contract, internal sphincter relaxes, external contracts\n>> We feel the **urge**\n>> *Not now* :: External sphincter stays closed, rectum relaxes, faeces are pushed back, urge passes || *Now* :: External sphincter and puborectalis relax, the passage is straight, rectum and sigmoid contract\nThe **Valsalva manoeuvre** helps: breathe in, close the glottis, and contract the abdominal muscles.",
      "### 3. Two clinical points\n- If we wait too often, more water is absorbed and faeces harden. This is **constipation**.\n- The reflex in the gut wall is *weak*. A parasympathetic reflex, through the sacral cord and pelvic nerves, makes it strong. So injury to the *lower spinal cord* disturbs bowel control."
    ],
    "4": [
      "==**Vomiting** forces stomach contents out through the mouth. It is a *protective reflex*.== Sometimes it brings up the contents of the upper intestine.",
      "### 1. Three stages\n>> **Nausea** :: Unpleasant feeling, sweating, pallor, saliva. The stomach relaxes, the duodenum contracts and contents flow back.\n>> **Retching** :: Trying to breathe with a closed glottis. The antrum contracts, and the fundus and cardia relax.\n>> **Emesis** :: Deep breath, glottis closed, soft palate up, larynx up. Diaphragm and abdominal muscles contract, and the pylorus is closed.\n!! The stomach is mostly *passive*. The force comes from the **abdominal muscles**.",
      "### 2. What the **vomiting centre** in the brainstem listens to\n| Input | Example |\n| The **gut** | By the vagus |\n| **Higher centres** | Bad sights and smells, fear |\n| **Balance organs** | Motion sickness |\n| **Chemoreceptor trigger zone (CTZ)**, in the area postrema | Toxins, drugs and waste in blood. The blood–brain barrier is *weak* there. |\nAnti-sickness drugs block these pathways.",
      "### 3. Dangers, if severe or long\n- Loss of fluid, acid and electrolytes: dehydration and *alkalosis*\n- Malnutrition\n- **Aspiration pneumonia**, if vomit is breathed in"
    ]
  },
  "gastrointestinal-physiology-9": {
    "0": [
      "==In the liver, blood flows *in* to the central vein, and **bile** flows *out* to the bile duct.== The liver is the largest internal organ and does many jobs. For digestion, its key job is to make bile.\n**Biliary system** = liver + **gallbladder** (stores bile) + **bile ducts** (carry it).",
      "### 1. A liver **lobule**\nThere are thousands, each with six sides.\n@@ Centre | **Central vein**\n@@ Spokes | Plates of liver cells (**hepatocytes**)\n@@ Corners | **Portal area** (portal triad): a branch of the **hepatic artery**, a branch of the **portal vein**, and a small **bile duct**",
      "### 2. Blood flows *inwards*\n>> Hepatic artery :: Rich in *oxygen* || Portal vein :: Rich in *nutrients*\n>> **Sinusoids** :: Wide, leaky capillaries between the plates\n>> Central vein\n- Hepatocytes take up nutrients and toxins, and release their products.\n- **Kupffer cells** (macrophages) line the sinusoids. They remove gut bacteria and old red cells.",
      "### 3. Bile flows *outwards*\n>> Hepatocytes\n>> **Bile canaliculi**\n>> **Bile ducts** at the corners\n>> **Hepatic duct**\n>> (+ **cystic duct** from the gallbladder) **Common bile duct**\n>> Duodenum"
    ],
    "1": [
      "==**Bile** is a greenish-yellow, alkaline liquid. The liver makes up to about **1 L/day** (0.25–1 L).== It helps to **digest and absorb fat**, and it carries away substances we do not want.",
      "### 1. What is in it\n| Part | What to know |\n| **Water** | Most of it |\n| **Bile acids** | The most important. They become **bile salts**. |\n| **Cholesterol and phospholipids** | |\n| **Bile pigments** (bilirubin, biliverdin) | They give the *colour* |\n| **Electrolytes and HCO₃⁻** | With drugs, toxins and other wastes |",
      "### 2. How bile salts are made\n>> Cholesterol\n>> **Cholic acid** and **chenodeoxycholic acid**\n>> (+ **glycine or taurine**) **Bile salts**\nThey dissolve better and are better detergents. One side mixes with fat and the other with water. So they coat fat droplets and form micelles.",
      "### 3. How bile is made\n>> **Hepatocytes** :: First bile, rich in bile acids and organic substances\n>> **Bile duct cells** :: They add watery fluid rich in bicarbonate\n>> **Gallbladder**, between meals :: It stores and concentrates much of it"
    ],
    "2": [
      "==The gallbladder stores bile and makes it about **five times** stronger.== So a large dose is ready for a fatty meal.",
      "### 1. What it takes out and what it keeps\n| Absorbed | Kept |\n| *Water*, by Na⁺/H⁺ exchange and aquaporins | Bile salts |\n| *Cl⁻ and HCO₃⁻* | Cholesterol |\n| | Pigments |\nIt also secretes H⁺. So basic liver bile becomes **acidic gallbladder bile**.",
      "### 2. The bad side: **stones**\n| | **Pigment stones** | **Cholesterol stones** |\n| **How common** | | The *commonest* |\n| **Why** | Calcium is absorbed less well than sodium and water, so it gets stronger. Bilirubin may become **ten times** stronger. | Too much cholesterol for the bile salts to keep dissolved |\n| **Result** | **Calcium bilirubinate** | Crystals |\n!! Stones can block the bile ducts. This causes *pain, jaundice* or inflammation of the pancreas (*pancreatitis*)."
    ],
    "3": [
      "==Bile **emulsifies fat**, **excretes** what the kidney cannot, and **protects** the gut.==",
      "### 1. The three jobs\n| Job | Details |\n| **Emulsifies fat** | Bile salts form micelles |\n| **Excretes** | **Bilirubin**, many drugs and toxins, extra **cholesterol** (directly or as bile acids). They do not dissolve in urine. |\n| **Protects** | Against gut infection: IgA, cytokines, innate immunity. It also carries hormones out of the body. |",
      "### 2. **Enterohepatic circulation**: bile salts are used again\n>> Liver\n>> Gut, to help absorb fat\n>> **Terminal ileum** :: Most are reabsorbed\n>> Portal blood\n>> Back to the liver\nThe same salts work several times in *one meal*.\n!! The amount that returns is the main control. *High return = less new bile acid made*.",
      "### 3. When bile is released\n| Signal | Effect |\n| **CCK**, from fat in the duodenum | The gallbladder contracts and the **sphincter of Oddi** relaxes |\n| **Secretin**, from acid in the duodenum | Duct cells add **HCO₃⁻** |\n| **Vagus** | *More* bile |\n| **Sympathetic (splanchnic)** | Vessels narrow, so less liver blood flow and *less* bile |"
    ],
    "4": [
      "==**Jaundice** is a yellow colour from too much **bilirubin** in the blood. It is a **sign, not a disease**.== It shows in the skin, the whites of the eyes and the mucous membranes, at about **2.5–3 mg/dL**.",
      "### 1. How bilirubin is normally handled\n>> **Haem** from old red cells\n>> **Unconjugated** bilirubin :: Does not dissolve in water. It travels on albumin, and *cannot* enter urine.\n>> The **liver conjugates** it :: It adds sugar groups, so it dissolves in water\n>> Bile\n>> Gut bacteria change it :: Most leaves in faeces (*brown* colour). A little is absorbed and leaves in urine.",
      "### 2. Three places where it goes wrong\n| | **Pre-hepatic** | **Hepatic** | **Post-hepatic (obstructive)** |\n| **Problem** | Too many red cells break down | The liver is damaged or faulty | The ducts are blocked |\n| **Causes** | Malaria, sickle cell disease, thalassaemia, G6PD deficiency | Hepatitis, cirrhosis, Gilbert’s, Crigler–Najjar | Gallstone, pancreatic cancer |\n| **Bilirubin** | **Unconjugated** | **Either or both** | **Conjugated** |",
      "!! In obstructive jaundice the urine is *dark* and the stools are *pale*. Conjugated bilirubin dissolves in water and enters urine, but little reaches the gut."
    ]
  }
};
