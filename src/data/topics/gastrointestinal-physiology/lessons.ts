// Physiology → Gastrointestinal Physiology — the nine lessons (reading
// layer). Source: the "Digestive System" lecture deck (ds in sources.ts).
//
// Formatting (owner, 2026-12-07: "no numberings and bullets and highlighted sentences … the slides are
// more readable"): lecture paragraphs and key points use **bold** (terms, numbers), *italic*
// (contrasts), ==highlight== (the line to remember) and "\n- " / "\n1. " lists (data/lesson-marks.ts).
// Marks work in `paragraphs` and `keyPoints`; steps, tables and terms are drawn as plain text, and a
// key point is one bullet (a list inside it would not show on the HB2 lesson page), so figure
// descriptions with several items or steps are written as paragraphs with lists.
import type { LessonDraft } from '@/data/topics/build';
import { ds, dsTelegramOnly, type ConceptId } from '@/data/topics/gastrointestinal-physiology/sources';
import { interactive, readingExtras } from '@/data/topics/gastrointestinal-physiology/interactive';
import { withSimulation } from '@/data/topics/gastrointestinal-physiology/simulations';

type Draft = LessonDraft<ConceptId>;

const lesson1: Draft = {
  id: 'gastrointestinal-physiology-1',
  title: 'Organisation of the Digestive System',
  description: 'What the digestive system does, the GI tract and accessory organs, the four layers of the gut wall and the five digestive processes.',
  xp: 25,
  sourceRefs: ds([1, 2, 3, 4, 6, 7, 8, 9, 10, 12, 13, 14, 15]),
  objectives: [
    'List the functions and components of the digestive system',
    'Name the parts of the GI tract and the accessory organs',
    'Describe the four layers of the gut wall and the two nerve plexuses',
    'Define the five digestive processes',
  ],
  chunks: [
    {
      title: 'What the digestive system does',
      kind: 'overview',
      paragraphs: [
        'The digestive system **converts food into nutrients that are absorbed**, and **eliminates unused waste** (slide 1). Its functions:',
      ],
      steps: [
        { label: 'Processing and storing food' },
        { label: 'Manufacture', detail: 'Enzymes, HCl, intrinsic factor and mucus; vitamin K and some B vitamins in the large intestine (by bacteria).' },
        { label: 'Absorption', detail: 'From the small intestine into capillaries.' },
        { label: 'Reabsorption and elimination', detail: 'Water, minerals and vitamins reabsorbed; faeces formed and defecated.' },
      ],
      sourceRefs: ds([1, 2]),
    },
    {
      title: 'Tract and accessory organs',
      kind: 'structure',
      paragraphs: [
        'The **GI tract (alimentary canal)** is a continuous tube about **7 m** long from mouth to anus (slide 3):\n1. Mouth\n2. Pharynx\n3. Oesophagus\n4. Stomach\n5. **Small intestine**: duodenum, jejunum, ileum\n6. **Large intestine**: caecum, appendix, colon, rectum\n7. Anus',
        'The **accessory organs** are ==mostly outside the tract and mostly exocrine glands== (slide 4):\n- Teeth\n- Tongue\n- Salivary glands\n- Liver\n- Gallbladder\n- Pancreas',
      ],
      sourceRefs: ds([2, 3, 4]),
    },
    {
      title: 'The gut wall',
      kind: 'structure',
      paragraphs: [
        'The whole tract has the same basic **four-layered wall**, with regional variations (slide 6). From inside out: **mucosa → submucosa → muscularis externa → serosa**.',
        '==Meissner’s plexus is in the submucosa; Auerbach’s plexus lies between the circular and longitudinal muscle.==',
      ],
      table: {
        columns: ['Layer', 'What it is'],
        rows: [
          ['Mucosa (innermost, folded)', 'Epithelium (usually columnar, rich in mucus cells, with exocrine and endocrine glands); lamina propria (connective tissue with vessels, nerves and gut-associated lymphoid tissue); muscularis mucosae (thin smooth muscle)'],
          ['Submucosa', 'Thick connective tissue giving distensibility; large blood and lymph vessels; the submucosal (Meissner’s) plexus'],
          ['Muscularis externa', 'The main smooth muscle: inner circular and outer longitudinal layers, with the myenteric (Auerbach’s) plexus between them'],
          ['Serosa', 'Outer connective tissue that secretes serous fluid to prevent friction; continuous with the mesentery'],
        ],
      },
      sourceRefs: ds([6, 7, 8, 9, 10]),
    },
    {
      title: 'Five digestive processes',
      kind: 'definitions',
      terms: [
        { term: 'Mechanical processing and motility', meaning: 'Chewing, and smooth muscle contractions that mix (mixing movements) and propel (propulsive movements) food along.' },
        { term: 'Secretion', meaning: 'Digestive juices — water, electrolytes, enzymes, bile salts, acid and mucus — released by exocrine glands under neural and hormonal control.' },
        { term: 'Digestion', meaning: 'Breaking complex food into small absorbable units, mechanically and chemically.' },
        { term: 'Absorption', meaning: 'Moving those units into blood or lymph, mainly in the small intestine, together with water, electrolytes and vitamins.' },
        { term: 'Elimination', meaning: 'Undigested material and bile pigments leave through the anus as faeces.' },
      ],
      paragraphs: ['**Five processes**: ==motility, secretion, digestion, absorption, elimination== (slides 12–15).'],
      sourceRefs: ds([12, 13, 14, 15]),
    },
  ],
  summary: [
    'GI tract ~7 m: mouth → pharynx → oesophagus → stomach → small intestine → large intestine → anus.',
    'Accessory organs: teeth, tongue, salivary glands, liver, gallbladder, pancreas.',
    'Wall: mucosa (epithelium, lamina propria, muscularis mucosae), submucosa (Meissner’s plexus), muscularis externa (circular + longitudinal with Auerbach’s plexus), serosa.',
    'Processes: motility, secretion, digestion, absorption, elimination.',
  ],
};

const lesson2: Draft = {
  id: 'gastrointestinal-physiology-2',
  title: 'Digestion and Absorption of Nutrients',
  description: 'How carbohydrate, protein and fat are broken down and absorbed — the enzymes, transporters, micelles and chylomicrons.',
  xp: 25,
  sourceRefs: ds([16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35]),
  objectives: [
    'Trace carbohydrate digestion from mouth to brush border',
    'Name the transporters that absorb glucose, galactose and fructose',
    'Describe protein digestion by pepsin, pancreatic proteases and peptidases, and how they are activated',
    'Explain how peptides and amino acids are absorbed',
    'Explain emulsification and the action of pancreatic lipase and colipase',
    'Trace lipid absorption through micelles, chylomicrons and lacteals',
  ],
  chunks: [
    {
      title: 'Carbohydrate: digestion',
      kind: 'pathway',
      paragraphs: [
        'Dietary carbohydrate is (slides 16–17):\n- **plant starch** (amylopectin);\n- **animal starch** (glycogen);\n- **disaccharides**: sucrose, maltose, lactose;\n- **monosaccharides**: glucose, fructose, galactose;\n- **cellulose**, which our enzymes cannot digest.',
        '==Only monosaccharides can be absorbed.==',
      ],
      steps: [
        { label: 'Mouth', detail: 'Salivary amylase starts breaking starch into maltose.' },
        { label: 'Stomach', detail: 'Acid inactivates salivary amylase; no further carbohydrate digestion.' },
        { label: 'Duodenum', detail: 'Pancreatic amylase completes starch digestion to oligosaccharides within about 10 minutes — maltose and short branched glucose chains.' },
        { label: 'Brush border', detail: 'Lactase (lactose → glucose + galactose), sucrase (sucrose → glucose + fructose), α-dextrinase (debranches α-limit dextrins), maltase (maltose → glucose).' },
      ],
      keyPoints: [
        '**Lack of lactase** causes **lactose intolerance** (slide 18).',
        'Flow chart (slide 19): **polysaccharides → dextrins** (salivary and pancreatic α-amylase) **→ maltose**.',
        'The disaccharides **maltose, sucrose and lactose** are split at the brush border by **maltase, sucrase and lactase**; monosaccharides need no digestion.',
        '==Every route ends in glucose, fructose or galactose.==',
        'In the brush-border picture, luminal **α-amylase** (ptyalin from saliva, pancreatic α-amylase) leaves **α-limit dextrins, isomaltose, maltotriose and maltose**.',
        '**Sucrase–isomaltase** (also called invertase / α-dextrinase / α-1,6-glucosidase) acts on sucrose, isomaltose and α-limit dextrins.',
        '**Maltase** (α-glucosidase) acts on maltose and maltotriose; **glucoamylase** (exo-α-1,4-glucosidase) on dextrins and amylose.',
        '**Lactase** (β-galactosidase) acts on lactose; **trehalase** on trehalose; **glucocerebrosidase** (β-glucosidase) splits glucosyl-ceramide into glucose and ceramide.',
        'All the oligosaccharidases sit in the brush border of the **jejunal mucosal cell**; glucose, fructose and galactose then go to the **portal blood**.',
      ],
      sourceRefs: ds([16, 17, 18, 19, 20]),
    },
    {
      title: 'Carbohydrate: absorption',
      kind: 'mechanism',
      paragraphs: ['The **duodenum and upper jejunum** absorb sugars best (slide 21).'],
      table: {
        columns: ['Sugar', 'Into the cell (brush border)', 'Out of the cell (basolateral)'],
        rows: [
          ['Glucose, galactose', 'SGLT1 — Na⁺-powered secondary active transport', 'GLUT2 — facilitated diffusion'],
          ['Fructose', 'GLUT5 — facilitated diffusion', 'GLUT2'],
        ],
      },
      keyPoints: [
        'In the cell picture, **glucose enters with Na⁺ on the SGLT symporter** and leaves on **GLUT2**.',
        '**Fructose enters on GLUT5** and also leaves on GLUT2.',
        '==The Na⁺/K⁺ pump on the basolateral membrane keeps the cell’s Na⁺ low, which powers SGLT.==',
      ],
      sourceRefs: ds([21, 22]),
    },
    {
      title: 'Protein: digestion',
      kind: 'pathway',
      paragraphs: ['Digested protein includes **dietary protein, secreted enzymes** and **protein from sloughed mucosal cells** (slide 23).'],
      steps: [
        { label: 'Stomach', detail: 'Chief cells secrete pepsinogens, converted to pepsins by acid. Pepsins work best at pH 1.5–2.5 and digest 10–15% of dietary protein; they are inactivated by the high pH of the duodenum.' },
        { label: 'Activation in the duodenum', detail: 'Enteropeptidase (enterokinase) from the duodenal and jejunal mucosa converts trypsinogen to trypsin; trypsin activates more trypsinogen, chymotrypsinogen and procarboxypeptidases.' },
        { label: 'Pancreatic proteases', detail: 'Trypsin, chymotrypsin, carboxypeptidase.' },
        { label: 'Brush border peptidases', detail: 'Finish the job: small peptides and single amino acids.' },
      ],
      keyPoints: [
        'Protein flow chart (slide 26): **proteins → pepsin and H⁺** (gastric lumen) **→ proteins and oligopeptides**.',
        'Then **trypsin, chymotrypsin, carboxypeptidases A and B and elastase** (intestinal lumen) **→ oligopeptides**.',
        'At the brush border: **aminooligopeptidase** handles oligopeptides of **3–8 residues**; **dipeptidyl aminopeptidase** works where the penultimate residue is **proline or alanine**; **aminopeptidases** release single amino acids.',
        'Di- and tripeptides enter by the **peptide transport protein** and are finished inside the cell by **cytoplasmic peptidases** (prolidase, dipeptidase, tripeptidase).',
        '==Only amino acids reach the cytosol and blood.==',
      ],
      sourceRefs: ds([23, 24, 25, 26]),
    },
    {
      title: 'Protein: absorption',
      kind: 'mechanism',
      paragraphs: [
        '**Di- and tripeptides** are absorbed **faster** than single amino acids, by a single broad-specificity transporter coupled to an **H⁺ gradient** (secondary active transport), then hydrolysed to amino acids inside the cell.',
        '**Amino acids** enter by transporters that may or may not depend on Na⁺, and leave across the basolateral membrane by facilitated diffusion.',
        'Some **intact proteins and large peptides** are taken up by **endocytosis and exocytosis** (slides 27–28).',
      ],
      keyPoints: [
        'In the picture, three routes across the enterocyte, then on into the capillary.',
        '**Single amino acids with Na⁺** (the Na⁺/K⁺ pump keeps the gradient).',
        '**Small peptides with H⁺.**',
        '**Large peptides or whole proteins in vesicles** (endocytosis).',
      ],
      sourceRefs: ds([27, 28, 29]),
    },
    {
      title: 'Lipid: digestion',
      kind: 'mechanism',
      paragraphs: [
        'Most dietary lipid is **triglyceride**, with some cholesterol, sterol esters and phospholipids. Insoluble in water, lipids clump into large droplets, and only the surface is reachable by water-soluble lipases (slide 30).',
        'In the duodenum **bile acids emulsify** the fat into small coated droplets with a large surface area (slides 30–31). **Lingual and gastric lipase** start digestion, but **pancreatic lipases do most of it**:',
      ],
      terms: [
        { term: 'Pancreatic lipase', meaning: 'Cleaves two fatty acids from a triglyceride, leaving free fatty acids and a monoglyceride.' },
        { term: 'Colipase', meaning: 'Essential for pancreatic lipase: binds it and holds it on the surface of the oil droplet.' },
        { term: 'Cholesterol esterase', meaning: 'Splits cholesterol ester into a fatty acid and free cholesterol.' },
      ],
      sourceRefs: ds([30, 31, 32]),
    },
    {
      title: 'Lipid: absorption',
      kind: 'pathway',
      steps: [
        { label: 'Micelles', detail: 'Bile salts, fatty acids, monoglycerides, cholesterol and phospholipids cluster together and diffuse among the microvilli, keeping the fluid at the brush border saturated.' },
        { label: 'Entry', detail: 'The contents diffuse across the brush border membrane (with some specific transporters).' },
        { label: 'Smooth ER', detail: 'Reassembled into triglycerides and phospholipids.' },
        { label: 'Chylomicrons', detail: 'Lipid droplets coated with protein, packaged in the Golgi and released by exocytosis.' },
        { label: 'Lacteals', detail: 'Too big for blood capillaries, chylomicrons enter the lacteals and leave in the lymph.' },
      ],
      paragraphs: [
        '==Lipid absorption is complete by the middle of the jejunum== (slide 34).',
        'The five steps in the picture:\n1. **Bile salts** from the liver coat the large fat droplets from the stomach.\n2. **Pancreatic lipase and colipase** break fat into **monoglycerides and fatty acids**, held in **micelles**.\n3. **(a)** Monoglycerides and fatty acids leave the micelles and enter the cells by **diffusion**; **(b)** **cholesterol** is carried into the cells.\n4. In the intestinal cell (**smooth ER, then Golgi**) the fats combine with cholesterol and protein to form **chylomicrons**.\n5. The **lymphatic system** removes the chylomicrons through the **lacteal**, and the lymph drains to the **vena cava**.',
        'The bile salts are **recycled**.',
      ],
      sourceRefs: ds([32, 33, 34, 35]),
    },
  ],
  summary: [
    'Carbohydrate: salivary amylase → (stopped by acid) → pancreatic amylase → brush border lactase, sucrase, maltase, α-dextrinase.',
    'Glucose and galactose in by SGLT1 (Na⁺); fructose by GLUT5; all out by GLUT2.',
    'Protein: pepsin (pH 1.5–2.5, 10–15%) → enterokinase activates trypsin → trypsin activates the rest → brush border peptidases.',
    'Di/tripeptides absorbed with H⁺, faster than amino acids.',
    'Fat: bile emulsifies; pancreatic lipase + colipase → fatty acids + monoglycerides → micelles → chylomicrons → lacteals.',
  ],
};

const lesson3: Draft = {
  id: 'gastrointestinal-physiology-3',
  title: 'Absorption of Water, Electrolytes, Minerals and Vitamins',
  description: 'How the intestine absorbs water, sodium, chloride and bicarbonate, calcium, iron and vitamins, including vitamin B12.',
  xp: 25,
  sourceRefs: ds([36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55]),
  objectives: [
    'Account for the water entering and leaving the gut each day',
    'Explain how water follows sodium',
    'Describe the routes of Na⁺ absorption along the small intestine',
    'Describe transcellular calcium absorption and the role of vitamin D',
    'Trace iron absorption and its control by hepcidin',
    'Explain how vitamin B12 is absorbed',
  ],
  chunks: [
    {
      title: 'Water',
      kind: 'mechanism',
      paragraphs: [
        'About **2 L** of water is drunk and about **7 L** secreted into the gut each day. About **90%** is absorbed in the small intestine; only **50–150 mL** is lost in faeces, the rest being absorbed by the colon (slide 36).',
        'Water moves **entirely by osmosis**, freely in both directions:\n- **Duodenum**: hypertonic chyme from the stomach is made isotonic within minutes, with little net absorption.\n- **Jejunum and ileum**: water follows the osmotic gradient created by nutrient absorption, above all by **active Na⁺ transport into the lateral spaces**, with Cl⁻ following (slides 36–38).',
      ],
      keyPoints: [
        'In the water-balance picture, about **2 L drunk**, plus gut secretions in mL/day: **saliva 1500, gastric 2500, bile 500, pancreatic 1500, intestinal 1000**.',
        'The **small intestine absorbs about 7000 mL/day** and the **colon about 1900 mL/day**; the rest is excreted in faeces.',
        'In the sodium picture, luminal Na⁺ is about **142 mEq/L** and the cell and space about **50 mEq/L**.',
        '==Active transport of Na⁺ out of the cell creates the osmotic gradient, so water follows by osmosis== (and by diffusion between the cells).',
      ],
      sourceRefs: ds([36, 37, 38, 39, 40]),
    },
    {
      title: 'Sodium, chloride and bicarbonate',
      kind: 'mechanism',
      paragraphs: [
        '**Na⁺** is absorbed along the whole small intestine, more proximally than distally. It enters down its electrochemical gradient and is pumped out by the basolateral **Na⁺/K⁺-ATPase**. So it is absorbed even without a concentration gradient, since luminal Na⁺ is about the same as plasma (slide 41).',
      ],
      table: {
        columns: ['Route', 'Where'],
        rows: [
          ['SGLT1 and Na⁺–amino acid transporters', 'Jejunum — where Na⁺ absorption is fastest'],
          ['Na⁺/H⁺ exchanger', 'Ileum and colon — the main active route in the ileum'],
          ['Passive, paracellular', 'Throughout, greatest in the leaky duodenum'],
        ],
      },
      keyPoints: [
        '**Glucose-coupled Na⁺ absorption** is the basis of **oral rehydration therapy** (slide 43).',
        '**Coupled Na⁺/H⁺ and Cl⁻/HCO₃⁻ exchange**: secreted H⁺ meets HCO₃⁻ → H₂CO₃ → CO₂ + water, and CO₂ diffuses into the blood.',
        'The ileum and colon **secrete HCO₃⁻ when luminal HCO₃⁻ is below about 40–45 mM** and **absorb it above that** (slides 45–46).',
        'On the lumen side of the first cell picture: **SGLT1** (2 Na⁺ with glucose), **Na⁺–amino acid cotransport**, **NHE-3** (Na⁺ in, H⁺ out) and a **Cl⁻/HCO₃⁻ exchanger** (labelled “DRA? PAT1?”).',
        'On the blood side of the same cell: the **Na⁺/K⁺-ATPase** (3 Na⁺ out, 2 K⁺ in), **GLUT2** for glucose, a **K⁺ channel** and **KCC1** (K⁺ and Cl⁻ out).',
        'The second cell picture adds the **carbonic anhydrase (CA)** steps: luminal **Slc26** Cl⁻/HCO₃⁻ exchange, **NBCn2** and **NHE2/3**; basolateral **Kir7.1** (K⁺), the Na–K pump and the **ClC-2** Cl⁻ channel.',
      ],
      notes: [{ kind: 'check', text: 'Slide 44 labels the luminal Cl⁻/HCO₃⁻ exchanger “DRA? PAT1?” — the slide itself is unsure which exchanger it is, so do not memorise either name from this slide.' }],
      sourceRefs: ds([41, 42, 43, 44, 45, 46]),
    },
    {
      title: 'Calcium',
      kind: 'mechanism',
      paragraphs: ['Calcium is absorbed by **two routes** (slides 47–48):'],
      steps: [
        { label: 'Transcellular, active (duodenum and upper jejunum)', detail: 'Entry by CaT1/TRPV6 → carried across the cell by calbindin (CaBP) → extruded by Ca-ATPase (PMCA), Na⁺/Ca²⁺ exchange or exocytosis.' },
        { label: 'Paracellular, passive (whole intestine)' },
      ],
      keyPoints: [
        '==Active when intake is low, passive when intake is high.== Transcellular transport matters most at low intake; with high intake **CaT1 and CaBP are down-regulated** and it contributes little.',
        'Most calcium leaves the enterocyte through **Ca²⁺-ATPase (PMCA)**; a smaller amount leaves through **Na⁺/Ca²⁺ exchange**.',
        'Chyme takes about **3 hours** to travel through the small intestine, spending only **minutes in the duodenum** but **over 2 hours in its distal half** (slide 50).',
        '**CaBP synthesis is fully, and CaT1 function about 90%, vitamin D–dependent** (slide 48).',
        'In the calcium picture, **Ca²⁺ enters through TRPV5/6** (free Ca²⁺ about **1 mM** in the lumen against about **100 nM** inside the cell).',
        'It is carried by **calbindin-D** (Ca²⁺–calbindin-D) and leaves by **PMCA1b** (ATP) or **NCX1** (Ca²⁺ out for 3 Na⁺ in) into the interstitial space and blood (free Ca²⁺ about **1.2 mM**).',
        '**1,25(OH)₂D₃** switches on the mRNA and protein synthesis for the channel and calbindin. The paracellular route runs between the cells.',
        'The slide 49 screenshot summarises it as “**active when low, passive when high**”: the **transcellular** route (TRPV6 entry as the rate-limiting, vitamin D–regulated step) matters at low intake; the **paracellular** route (through tight junctions, by concentration gradient and solvent drag with Na⁺-driven water) dominates at high intake.',
      ],
      notes: [{ kind: 'check', text: 'Slide 49 is a pasted screenshot of an AI-chat answer, not a textbook figure. It says calbindin speeds diffusion “~60×”; the lecture’s own slides (47–48, 50) give no such number, so treat it as unconfirmed.' }],
      sourceRefs: ds([47, 48, 49, 50]),
    },
    {
      title: 'Iron',
      kind: 'pathway',
      paragraphs: [
        'Iron absorption is **regulated by the body’s needs** — more in deficiency, less in overload. Dietary iron is **haem iron** (meat, poultry, fish) or **non-haem iron** (cereals, pulses, fruit, vegetables). It is absorbed in the **proximal duodenum**, best in an **acid** environment (slide 51).',
      ],
      steps: [
        { label: 'Reduction', detail: 'Brush border ferrireductase reduces Fe³⁺ to Fe²⁺.' },
        { label: 'Entry', detail: 'Fe²⁺ enters by DMT-1 (which carries other divalent metals too); haem enters by facilitated diffusion and its iron is released.' },
        { label: 'In the cell', detail: 'Stored as ferritin (lost when the cell is shed) or carried through.' },
        { label: 'Exit', detail: 'Ferroportin 1 exports Fe²⁺; hephaestin oxidises it so it can bind plasma transferrin.' },
      ],
      keyPoints: [
        '==Hepcidin==, a peptide hormone from the **liver**, **blocks intestinal iron absorption and the release of iron from stores** (slide 53).',
        'In the iron picture, **haem iron** enters by the haem transporter; **non-haem Fe³⁺** is reduced to Fe²⁺ by **duodenal cytochrome B** and enters by **DMT1**.',
        'In the cell the iron is either held as **mucosal ferritin** (lost when the epithelial cell is shed) or leaves by **ferroportin 1**.',
        '**Hephaestin** oxidises it to Fe³⁺ for **plasma transferrin**, which carries it to the **erythroid marrow**. **Hepcidin** from the liver **blocks ferroportin 1**.',
      ],
      sourceRefs: ds([51, 52, 53, 54]),
    },
    {
      title: 'Vitamins',
      kind: 'mechanism',
      paragraphs: [
        '**Fat-soluble vitamins (A, D, E, K)** follow the fat absorption pathway. **Water-soluble vitamins (C and B complex)** are absorbed by diffusion or mediated transport — **except B12** (slide 55).',
        '**Vitamin B12** is large and charged:\n1. It binds **intrinsic factor** from the stomach’s acid-secreting cells.\n2. The complex is taken up in the **lower ileum** by receptor-mediated endocytosis.\n\nA little B12 is absorbed passively throughout the small intestine.',
      ],
      sourceRefs: ds([55]),
    },
  ],
  summary: [
    '~9 L/day enters the gut (2 L drunk + 7 L secretions); ~90% absorbed in the small intestine; 50–150 mL lost in faeces.',
    'Water follows Na⁺ by osmosis; Na⁺ pumped out by the basolateral Na⁺/K⁺-ATPase.',
    'Na⁺ entry: SGLT1 and amino acid transporters (jejunum), Na⁺/H⁺ exchange (ileum, colon), paracellular (duodenum).',
    'Ca²⁺: TRPV6 → calbindin → PMCA (vitamin D–dependent, duodenum) plus paracellular.',
    'Fe: ferrireductase → DMT-1 → ferritin or ferroportin → hephaestin → transferrin; hepcidin blocks absorption.',
    'B12 + intrinsic factor → terminal ileum by endocytosis.',
  ],
};

const lesson4: Draft = {
  id: 'gastrointestinal-physiology-4',
  title: 'Saliva and Gastric Juice',
  description: 'The salivary glands and how saliva is made and controlled, and the mucus, acid, intrinsic factor, enzymes and gastrin of the stomach.',
  xp: 25,
  sourceRefs: ds([56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 117, 118, 119, 120]),
  objectives: [
    'State the daily volume of GI secretions and their sources',
    'Describe the two stages of saliva formation and why final saliva is hypotonic',
    'List the functions and composition of saliva',
    'Explain the neural control of salivation',
    'Describe gastric mucus and how the parietal cell secretes HCl',
    'Describe intrinsic factor, pepsinogen, gastric lipase and gastrin',
  ],
  chunks: [
    {
      title: 'Secretion overall',
      kind: 'overview',
      paragraphs: [
        'About **9 L** of fluid passes through the GI tract daily, only about **2 L** of it drunk. About **half** the secretion (3.5 L) comes from **accessory organs**, **half** from the tract’s own epithelium, and nearly all is absorbed. Secretion is triggered by **neurocrine, endocrine and paracrine** substances called **secretagogues** (slide 56).',
      ],
      keyPoints: [
        'Daily volumes (slide 57), in mL: **saliva 1500, gastric secretions 2500, bile 500, pancreatic juice 1500, intestinal secretions 1000**.',
        '==That is about 7000 mL added to the roughly 2 L drunk.==',
      ],
      sourceRefs: ds([56, 57]),
    },
    {
      title: 'Salivary glands',
      kind: 'structure',
      paragraphs: [
        '**Three major pairs** — ==parotid, submandibular and sublingual== — plus many small buccal glands make saliva. Each gland is made of **acini** draining into **intercalated ducts**, then **salivary ducts**.',
        '- **Serous acini** have **zymogen granules** with **salivary amylase**.\n- **Mucous acini** secrete **mucins** (slides 58–59).',
      ],
      keyPoints: [
        'In the two pictures: the **parotid gland** (in front of the ear), the **submandibular** and **sublingual** glands (under the jaw and tongue).',
        'An enlarged salivary unit: **serous (acinar) cells forming demilunes around mucous cells**, then the **intercalated duct** and the larger **secretory salivary duct**, all on a basement membrane.',
      ],
      sourceRefs: ds([58, 59, 60]),
    },
    {
      title: 'Making saliva',
      kind: 'pathway',
      steps: [
        { label: 'Primary stage — acini', detail: 'Autonomic stimulation raises intracellular Ca²⁺, opening apical Cl⁻ channels. Cl⁻ (loaded by the basolateral Na⁺-K⁺-2Cl⁻ co-transporter) enters the lumen; Na⁺ follows between the cells, and water follows the NaCl. Primary saliva is isotonic and plasma-like.' },
        { label: 'Modification stage — ducts', detail: 'Duct cells actively reabsorb Na⁺ and secrete K⁺ (more Na⁺ out than K⁺ in, so Cl⁻ follows passively) and secrete HCO₃⁻. The ducts are impermeable to water, so final saliva is hypotonic.' },
      ],
      paragraphs: ['==Primary saliva is isotonic; the water-tight ducts make final saliva hypotonic.=='],
      keyPoints: [
        'In the picture, stage 1 (fluid secretion by the acinus): the basolateral **Na⁺/K⁺/2Cl⁻ cotransporter (NKCC1)** and **Cl⁻/HCO₃⁻ exchanger**, **Na⁺/H⁺ exchanger (NHE1)**, the **Na⁺/K⁺-ATPase** and **K⁺ channels (IK1 and Maxi-K)** load the cell.',
        'Apical **Cl⁻ channels (TMEM16A)** let Cl⁻ out and **aquaporin-5 (AQP5)** water channels let water follow.',
        'Stage 2 (in the duct): NaCl is reabsorbed and K⁺ secreted using **ENaC** (Na⁺ channels), **CFTR** (Cl⁻ channels), a K⁺ channel and a Cl⁻/HCO₃⁻ exchanger, with the **Na⁺/K⁺-ATPase** on the basolateral side.',
      ],
      sourceRefs: ds([61, 62, 63, 64]),
    },
    {
      title: 'What saliva does and contains',
      kind: 'definitions',
      paragraphs: ['Saliva is **97–99.5% water**. The slide pairs each function with a component (slides 65–66):'],
      table: {
        columns: ['Functions', 'Composition'],
        rows: [
          ['Cleans the mouth', 'Water, 97–99.5%'],
          ['Moistens and dissolves food', 'Electrolytes: Na⁺, K⁺, Cl⁻, HCO₃⁻'],
          ['Contains enzymes', 'Salivary amylase and lingual lipase'],
          ['Lubricates the mouth for speech', 'Mucin'],
          ['Helps control water balance', 'Antimicrobials: a cyanide compound, lysozyme, IgA'],
          ['Reduces decay and infection by removing debris and bacteria', 'Wastes: urea and uric acid'],
        ],
      },
      sourceRefs: ds([65, 66]),
    },
    {
      title: 'Control of salivation',
      kind: 'regulation',
      paragraphs: [
        'Salivation is **purely neural** — a reflex through the **superior and inferior salivatory nuclei** in the medulla. **Taste** is the main stimulus (**sour** most strongly), with touch, smell and sight; afferents run in the **facial (VII)** and **glossopharyngeal (IX)** nerves (slides 117–118).',
        '==Both divisions increase salivation, but with different saliva.== Parasympathetic: copious and protein-poor. Sympathetic: sparse and protein-rich.',
      ],
      table: {
        columns: ['', 'Parasympathetic', 'Sympathetic'],
        rows: [
          ['Pathway', 'VII via the submandibular ganglion (submandibular, sublingual); IX via the otic ganglion (parotid)', 'From the cervical sympathetic ganglion'],
          ['Saliva', 'Copious, protein-poor, with marked vasodilatation', 'Sparse, protein-rich'],
          ['Transmitter and pathway', 'ACh, via IP₃ (with co-transmitters substance P, VIP, NO)', 'Noradrenaline, via cAMP'],
        ],
      },
      keyPoints: ['**Both divisions increase salivation** (slide 117).'],
      sourceRefs: ds([63, 117, 118, 119, 120]),
    },
    {
      title: 'Gastric mucus',
      kind: 'mechanism',
      paragraphs: [
        '**Gastric juice** is a mixture of **mucus, HCl, intrinsic factor and enzymes**; the main gastric hormone is **gastrin** (slide 67).',
        '**Mucus** is **5% mucins** (large glycoproteins) and **95% water**, with electrolytes and some immunoglobulin. **Mucous neck cells and surface cells** release it by exocytosis. It forms a sticky gel that resists acid and enzymes and is rich in **HCO₃⁻**, which neutralises acid; ==failure of this barrier leads to gastric ulcer== (slides 69–70).',
      ],
      keyPoints: [
        'In the gastric-gland picture: the **gastric pit** and **gastric gland**.',
        '**Mucous cells** make alkaline protective mucus; **parietal cells** make HCl and intrinsic factor.',
        '**Chief cells** make pepsinogen (in newborns and infants, rennin and gastric lipase); **G cells** are enteroendocrine cells at the base.',
      ],
      notes: [{ kind: 'check', text: 'Slide 68 says G cells produce gastrin, somatostatin, histamine and serotonin. In standard texts G cells make gastrin only; somatostatin comes from D cells, histamine from ECL cells and serotonin from enterochromaffin cells.' }],
      sourceRefs: ds([67, 68, 69, 70]),
    },
    {
      title: 'How the parietal cell makes acid',
      kind: 'pathway',
      paragraphs: [
        '**HCl** kills swallowed pathogens, helps solubilise food and activates pepsinogen. **Parietal (oxyntic) cells** in the gastric pits make it; capacity is roughly proportional to parietal cell number, and their secretion has about **3 million times** the H⁺ concentration of blood (slide 70).',
      ],
      steps: [
        { label: 'H⁺ from water', detail: 'H⁺ is generated by dissociation of water inside the cell.' },
        { label: 'OH⁻ + CO₂ → HCO₃⁻', detail: 'Catalysed by carbonic anhydrase, with CO₂ from plasma.' },
        { label: 'HCO₃⁻ out, Cl⁻ in', detail: 'Basolateral HCO₃⁻/Cl⁻ exchange. HCO₃⁻ in the blood causes the “alkaline tide”.' },
        { label: 'Into the canaliculus', detail: 'Cl⁻ and K⁺ leave through channels; the H⁺/K⁺-ATPase (proton pump) swaps H⁺ out for K⁺ in, recycling K⁺.' },
        { label: 'HCl', detail: 'Pure secretion has pH about 0.8; gastric pH is 1.5–3.5.' },
      ],
      keyPoints: [
        'The slide 73 cell is numbered, with the Na⁺/H⁺ exchanger and Na⁺/K⁺-ATPase working on the blood side.',
        '**(1) K⁺ is recycled**: the H⁺/K⁺-ATPase brings K⁺ in and the K⁺ channel lets it out.',
        '**(2)** The basolateral **anion exchanger** sends **HCO₃⁻ to the blood in exchange for Cl⁻**.',
        '**(3)** The **Cl⁻ channel** releases Cl⁻ into the gland lumen.',
        'H⁺ is made from water, and **OH⁻ + CO₂ → HCO₃⁻** by **carbonic anhydrase (CA)**.',
      ],
      sourceRefs: ds([70, 71, 72, 73]),
    },
    {
      title: 'Intrinsic factor, enzymes and gastrin',
      kind: 'definitions',
      terms: [
        { term: 'Intrinsic factor', meaning: 'Glycoprotein from parietal cells needed for B12 absorption; stimulated by histamine, gastrin and ACh. Its loss causes pernicious anaemia.' },
        { term: 'Pepsinogen and gastric lipase', meaning: 'From chief cells; pepsinogen is activated to pepsin by HCl.' },
        { term: 'Gastrin', meaning: 'From G cells at the bottom of the gastric pits. Increases acid, pancreatic juice, bile and gastric motility. Released by vagal activity, amino acids in the stomach and stretch of the stomach wall.' },
      ],
      paragraphs: ['**Who makes what**: ==parietal cells make acid and intrinsic factor; chief cells make pepsinogen and lipase; G cells make gastrin== (slides 74–76).'],
      sourceRefs: ds([74, 75, 76]),
    },
  ],
  summary: [
    '~9 L/day through the gut; half the secretions from accessory organs, half from the tract.',
    'Saliva: isotonic primary secretion from acini → ducts reabsorb Na⁺/Cl⁻, secrete K⁺/HCO₃⁻, impermeable to water → hypotonic.',
    'Salivation is purely neural: taste (sour) → salivatory nuclei → parasympathetic (copious, watery, ACh/IP₃) and sympathetic (scant, protein-rich, NA/cAMP).',
    'Mucus: mucin gel with HCO₃⁻.',
    'Parietal cell: carbonic anhydrase; HCO₃⁻/Cl⁻ exchange (alkaline tide); H⁺/K⁺-ATPase.',
    'Intrinsic factor (parietal), pepsinogen and lipase (chief), gastrin (G cells).',
  ],
};

const lesson5: Draft = {
  id: 'gastrointestinal-physiology-5',
  title: 'Pancreatic and Intestinal Secretion',
  description: 'The exocrine pancreas, its enzymes and bicarbonate, the phases of pancreatic secretion, and the secretions of the small and large intestine.',
  xp: 25,
  sourceRefs: ds([76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 121, 122, 123, 124, 125, 126, 127]),
  objectives: [
    'Describe the structure of the exocrine pancreas',
    'List the pancreatic enzymes and explain how proteases are kept inactive',
    'Explain how duct cells secrete bicarbonate',
    'Describe the cephalic, gastric and intestinal phases of pancreatic secretion and the roles of secretin and CCK',
    'Describe the secretions of the small intestine and how chloride drives them',
    'Describe secretion by the large intestine',
  ],
  chunks: [
    {
      title: 'The exocrine pancreas',
      kind: 'structure',
      paragraphs: [
        'The pancreas has **exocrine tissue** (pancreatic juice) and **endocrine islets** (insulin, glucagon). The exocrine part is a **compound acinar gland**, like the parotid, made of **acinar and duct cells**.',
        '- Each **acinus** is a ring of serous, protein-secreting cells around a tiny lumen.\n- Pale **centroacinar cells** start the **intercalated duct**.\n- Intercalated ducts join **intralobular ducts** lined by columnar epithelium.\n- **Zymogen granules** are most numerous after fasting (slides 76–78).',
      ],
      keyPoints: [
        'In the labelled picture: **acini**, **intercalated and intralobular ducts**, **centroacinar cells**, an **islet of Langerhans** with its capillary and intercellular canaliculi.',
        'The acinar cell is drawn with its **nucleus, rough ER, Golgi apparatus, mitochondria and zymogen granules** — the organelles of a cell that exports protein.',
      ],
      sourceRefs: ds([76, 77, 78, 79]),
    },
    {
      title: 'Pancreatic enzymes',
      kind: 'classification',
      paragraphs: ['Pancreatic juice has **two products**: **enzymes from acinar cells** and **bicarbonate from duct cells** (slide 80).'],
      table: {
        columns: ['Group', 'Enzymes'],
        rows: [
          ['Proteases', 'Trypsin, chymotrypsin, carboxypeptidase, elastase — secreted as inactive proenzymes (trypsinogen, chymotrypsinogen, procarboxypeptidase) so they cannot digest the pancreas'],
          ['Lipases', 'Pancreatic lipase, phospholipase, cholesterol esterase'],
          ['Amylase', 'Pancreatic amylase digests carbohydrate'],
        ],
      },
      keyPoints: ['==Activation starts with duodenal enterokinase converting trypsinogen to trypsin, which activates the rest== (slide 82).'],
      sourceRefs: ds([80, 81, 82, 83]),
    },
    {
      title: 'Bicarbonate',
      kind: 'mechanism',
      paragraphs: [
        '**Acinar cells** secrete a small volume of isotonic NaCl-rich fluid; **duct cells** (mainly intercalated and small intralobular ducts) secrete **most of the fluid and the HCO₃⁻** (slide 83).',
      ],
      steps: [
        { label: 'Signal', detail: 'Secretin raises cAMP; ACh raises Ca²⁺.' },
        { label: 'Cl⁻ channels open', detail: 'Luminal Cl⁻ channels (and basolateral K⁺ channels) open; Cl⁻ enters the lumen.' },
        { label: 'Exchange', detail: 'A Cl⁻/HCO₃⁻ antiport swaps luminal Cl⁻ for HCO₃⁻; CFTR also passes HCO₃⁻.' },
        { label: 'Supplying HCO₃⁻', detail: 'From CO₂ + water (carbonic anhydrase) and by a basolateral Na⁺–HCO₃⁻ co-transporter; H⁺ is removed by basolateral Na⁺/H⁺ exchange and an H⁺-ATPase.' },
        { label: 'Na⁺ and water follow', detail: 'Between the cells.' },
      ],
      notes: [{ kind: 'check', text: 'Slide 83 says secretin binds receptors “on the acinar cells” but raises cAMP “in the ductal cell”; slide 125 says it acts on duct cells.' }],
      sourceRefs: ds([83, 84, 85, 86]),
    },
    {
      title: 'Three phases of pancreatic secretion',
      kind: 'regulation',
      paragraphs: ['**Intestinal phase**: ==acid → secretin → HCO₃⁻ and water; fat and peptides → CCK → enzymes.== The three phases:'],
      table: {
        columns: ['Phase', 'Share', 'Trigger and control'],
        rows: [
          ['Cephalic', '20–25%', 'Sight, smell, taste, chewing (and long-chain fatty acids in the mouth) → dorsal vagal complex → vagus → ACh; peptides such as VIP and GRP may contribute'],
          ['Gastric', '~10%', 'Gastric distension and peptides in the antrum → vagovagal and antropancreatic reflexes, gastrin; mainly enzymes with little HCO₃⁻'],
          ['Intestinal', '50–80%', 'Acid chyme → secretin from S cells → HCO₃⁻ and water from duct cells. Peptides and fatty acids → CCK from I cells → enzymes from acinar cells. Each hormone potentiates the other; vagovagal and enteropancreatic reflexes (M1, M3 receptors) amplify'],
        ],
      },
      sourceRefs: ds([121, 122, 123, 124, 125, 126, 127]),
    },
    {
      title: 'Small intestinal secretion',
      kind: 'mechanism',
      paragraphs: [
        '**Brunner’s glands** secrete mucus that protects the duodenum from acid. In the **crypts of Lieberkühn**, **goblet cells** secrete mucus and **enterocytes** secrete nearly **2 L/day** of fluid like ECF (slides 87–88).',
        'Fluid secretion is **driven by Cl⁻** (slides 89–90):\n1. The basolateral **Na⁺-K⁺-2Cl⁻** carrier (1:1:2) loads the cell with Cl⁻.\n2. Cl⁻ leaves through apical **CFTR** channels.\n3. Na⁺ and water follow passively.\n4. The Na⁺ pump and basolateral K⁺ channels recycle Na⁺ and K⁺.\n5. **Ca²⁺, cAMP and cGMP** regulate the transporters — the basis of **cholera toxin’s** effect.',
        '==No enzymes are secreted into intestinal juice: the small intestine’s enzymes work in the brush border membrane== (slide 90).',
      ],
      keyPoints: [
        'The control picture (“Control of fluid secretion by the small intestine”) shows **three signals converge on Cl⁻ secretion**.',
        '**ACh** acts on **M3** receptors (Gq → phospholipase C → InsP₃ → Ca²⁺ from the ER → CaMKII).',
        '**VIP** acts through **Gs** and adenylyl cyclase → **cAMP** → protein kinase A.',
        '**Guanylin**, and the heat-stable *E. coli* toxin **STa**, bind a guanylyl cyclase (PGC-C) → **cGMP** → cGKII; **cholera toxin** raises cAMP.',
        'These phosphorylate and open **CFTR** and the **Na⁺/K⁺/2Cl⁻ cotransporter**, so Cl⁻ goes into the lumen and Na⁺ and water follow.',
      ],
      sourceRefs: ds([87, 88, 89, 90, 91]),
    },
    {
      title: 'Large intestinal secretion',
      kind: 'mechanism',
      paragraphs: [
        'Colonic glands secrete mostly **mucus**, which:\n- lubricates the stool;\n- protects the mucosa;\n- probably limits bacterial overgrowth.\n\nIt carries some **HCO₃⁻**. Acid from bacteria is removed by **Cl⁻/HCO₃⁻ and Na⁺/H⁺ exchange**. ==When irritated, the colon can secrete large amounts of water and electrolytes to wash the irritant away== (slides 92–93).',
      ],
      sourceRefs: ds([92, 93]),
    },
  ],
  summary: [
    'Exocrine pancreas: acini (enzymes) and ducts (HCO₃⁻ and water).',
    'Proteases secreted inactive; enterokinase → trypsin → activates the rest.',
    'Duct HCO₃⁻: Cl⁻ channels + Cl⁻/HCO₃⁻ exchange + CFTR; carbonic anhydrase.',
    'Phases: cephalic 20–25% (vagus), gastric ~10%, intestinal 50–80% (secretin → HCO₃⁻; CCK → enzymes).',
    'Small intestine: Brunner’s mucus; crypt fluid ~2 L/day driven by Cl⁻ through CFTR; no secreted enzymes.',
    'Colon: mucus, some HCO₃⁻; large fluid secretion when irritated.',
  ],
};

const lesson6: Draft = {
  id: 'gastrointestinal-physiology-6',
  title: 'Control of the Gut',
  description: 'Endocrine, paracrine and neural control, the enteric nervous system, the extrinsic nerves and the three phases of gastric secretion.',
  xp: 25,
  sourceRefs: ds([94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115]),
  objectives: [
    'Distinguish endocrine and paracrine control in the gut',
    'Contrast long and short reflexes',
    'Describe the two plexuses and the neurons of the enteric nervous system',
    'Describe the parasympathetic and sympathetic supply and their effects',
    'Explain the cephalic, gastric and intestinal phases of gastric secretion',
  ],
  chunks: [
    {
      title: 'Endocrine and paracrine control',
      kind: 'regulation',
      paragraphs: [
        '**Three principal mechanisms** regulate the gut: **endocrine, paracrine and neural** (slide 94).',
        '- **Endocrine**: an **enteroendocrine cell (EEC)** senses a chemical or mechanical stimulus (or neural input) and releases a **hormone into the blood**, acting on other parts of the gut, on glands such as the pancreas, and even on the liver and brain.\n- **Paracrine**: a messenger from a sensing cell **diffuses to nearby** smooth muscle cells, enterocytes, gland cells or other EECs (slides 94–96).',
        '==With so many endocrine cells, the GI tract has been called the largest endocrine organ.== Its peptides, spread from oesophagus to pancreas but localised to regions, regulate **motility, secretion, absorption, growth and development** (slides 96–97).',
      ],
      table: {
        columns: ['Hormone', 'Where (cell)', 'Main actions (slide 98)'],
        rows: [
          ['Gastrin', 'Gastric antrum, duodenum (G cells)', 'Stimulates gastric acid and intrinsic factor from parietal cells and pepsinogen from chief cells; promotes gastric and intestinal motility and mucosal growth'],
          ['Cholecystokinin (CCK)', 'Duodenum, jejunum (I cells)', 'Contracts the gallbladder; stimulates pancreatic enzyme release; relaxes the sphincter of Oddi so bile and enzymes can flow; induces satiety'],
          ['Secretin', 'Duodenum, jejunum (S cells)', 'Stimulates HCO₃⁻ secretion from the pancreas; inhibits gastrin and gastric acid secretion'],
          ['Vasoactive intestinal peptide (VIP)', 'Enteric nerves', 'Increases water and electrolyte secretion from pancreas and gut; relaxes smooth muscle (through nitric oxide)'],
          ['Gastric inhibitory polypeptide (GIP)', 'Duodenum, jejunum (K cells)', 'Reduces gastric acid secretion and intestinal motility; stimulates insulin release'],
          ['Motilin', 'Throughout the gut (Mo cells)', 'Increases small-bowel motility (the MMC during fasting) and gastric emptying'],
          ['Somatostatin', 'Stomach, small intestine, pancreas (D cells)', 'Inhibits secretion and the action of many hormones, including all of the above'],
        ],
      },
      notes: [{ kind: 'check', text: 'Slide 98 lists the source of motilin as “Mo cells and ECL cells”. ECL cells are the histamine-releasing cells of the stomach; most textbooks give motilin to Mo cells of the duodenum and jejunum, so treat “ECL” here as a probable slip.' }],
      sourceRefs: ds([94, 95, 96, 97, 98]),
    },
    {
      title: 'Long and short reflexes',
      kind: 'comparison',
      table: {
        columns: ['Long reflexes', 'Short reflexes'],
        rows: [['Extrinsic nervous system: sensory information (from the gut or outside it) goes to the brain, which sends commands back', 'Intrinsic (enteric) nervous system: sensation is received, integrated and acted on in the gut wall alone']],
      },
      paragraphs: [
        'The flow chart in the picture:\n- **Long reflex**: through the **CNS and autonomic nervous system**, which also take in sight, taste and smell of food and emotional states.\n- **Short reflex**: straight to the **enteric nervous system**.\n- The ENS acts on **effector cells** (smooth muscle or endocrine glands) directly, or through endocrine cells that release a hormone into the blood.\n- The response is a change in **secretory activity or motility**.',
      ],
      keyPoints: [
        'A **vagovagal reflex**: vagal afferents reach the medulla and vagal efferents carry the response back (slide 100).',
        'In the “Reflex control of gut activity” picture, **chemoreceptors and mechanoreceptors** in the gut wall send **local afferents** to the myenteric and submucosal plexuses and, through **splanchnic and vagal afferents**, to the CNS.',
        'The CNS returns **parasympathetic and sympathetic efferents**; local efferents reach the gut wall muscle, endocrine cells, secretory cells and blood vessels.',
      ],
      sourceRefs: ds([99, 100, 101, 102]),
    },
    {
      title: 'The enteric nervous system',
      kind: 'structure',
      paragraphs: [
        'The **“brain of the gut”** can regulate motility and secretion without extrinsic input. It has **two plexuses** running from the oesophagus to the anus (slides 103–104):',
      ],
      table: {
        columns: ['Plexus', 'Where', 'Controls'],
        rows: [
          ['Myenteric (Auerbach’s)', 'Between the longitudinal and circular muscle; continuous from upper oesophagus to internal anal sphincter', 'Mainly motility'],
          ['Submucosal (Meissner’s)', 'Submucosa — in the small and large intestine, not the stomach and oesophagus', 'Local secretion, absorption and submucosal muscle'],
        ],
      },
      terms: [
        { term: 'Intrinsic primary afferent neurons (IPANs)', meaning: 'Sensory: receive from receptors in the mucosa and muscle.' },
        { term: 'Motor neurons', meaning: 'Muscle motor, secretomotor and vasodilator neurons.' },
        { term: 'Interneurons', meaning: 'Carry signals from IPANs to motor neurons and to each other.' },
      ],
      keyPoints: [
        'Both plexuses receive **CNS output through vagal, sympathetic and pelvic pathways** (slide 106).',
        'The cross-section drawn there labels the **paravascular, perivascular and subserous nerves** entering through the mesentery, the **myenteric plexus** between the muscle layers, and the **deep muscular, submucosal and mucosal plexuses**.',
      ],
      sourceRefs: ds([103, 104, 105, 106]),
    },
    {
      title: 'Extrinsic nerves',
      kind: 'comparison',
      table: {
        columns: ['', 'Parasympathetic', 'Sympathetic'],
        rows: [
          ['Route', 'Vagus (oesophagus to proximal colon, gallbladder, pancreas); pelvic nerves (distal colon, anorectum)', 'Preganglionic from T5–L2 → coeliac, superior and inferior mesenteric ganglia → all parts of the ENS, blood vessels and glands'],
          ['Effect', 'More motility and secretion; sphincters relax', 'Less secretion and motility; sphincters and vessels contract'],
        ],
      },
      keyPoints: ['**Afferents** in the vagal and spinal nerves report **acidity, nutrients, osmolality, stretch and pain** to the CNS (slides 108–109).'],
      sourceRefs: ds([107, 108, 109]),
    },
    {
      title: 'Three phases of gastric secretion',
      kind: 'pathway',
      steps: [
        { label: 'Cephalic phase', detail: 'Before food arrives: sight, smell, taste or thought of food → cortex and hypothalamus → vagal nuclei → vagus → ACh stimulates parietal cells directly and via gastrin (G cells) and histamine (ECL cells). Secretion reaches about 40% of the maximum rate.' },
        { label: 'Gastric phase', detail: 'Food in the stomach: distension (vagovagal and local reflexes) and protein products (peptones, peptides, amino acids acting on G cells) release gastrin. About 70% of the acid secreted with a meal.' },
        { label: 'Intestinal phase — stimulation', detail: 'Early, while chyme pH is above 3: peptides and amino acids in the duodenum release gastrin from duodenal and jejunal G cells.' },
        { label: 'Intestinal phase — inhibition', detail: 'Later, as chyme pH falls below 2: the enterogastric reflex (duodenal distension and acid → vagal afferents → medulla) inhibits gastric motility and secretion and tightens the pylorus; acid releases secretin and fat releases GIP and CCK, which inhibit acid secretion.' },
      ],
      paragraphs: ['**Cephalic**: about 40% of the maximum rate. **Gastric**: about 70% of the meal’s acid. **Intestinal**: ==first stimulates, then inhibits.=='],
      sourceRefs: ds([110, 111, 112, 113, 114, 115]),
    },
  ],
  summary: [
    'Endocrine (EEC hormone in blood), paracrine (diffuses to neighbours), neural.',
    'Long reflexes via the CNS; short reflexes via the ENS alone; vagovagal reflexes.',
    'Myenteric plexus: motility. Submucosal plexus: secretion and absorption (intestines only).',
    'Parasympathetic (vagus, pelvic) stimulates; sympathetic (T5–L2, prevertebral ganglia) inhibits.',
    'Gastric secretion: cephalic (~40% of max; vagus, ACh, gastrin, histamine) → gastric (~70% of acid; distension, peptides, gastrin) → intestinal (first stimulates, then inhibits: enterogastric reflex, secretin, GIP, CCK).',
  ],
};

const lesson7: Draft = {
  id: 'gastrointestinal-physiology-7',
  title: 'Motility I: Smooth Muscle, Swallowing and the Stomach',
  description: 'GI smooth muscle and slow waves, peristalsis and segmentation, the three phases of swallowing and how the stomach stores, mixes and empties.',
  xp: 25,
  sourceRefs: ds([128, 129, 130, 131, 132, 133, 134, 135, 136, 137, 139, 140, 141, 142, 143, 144, 145, 146, 147, 148, 149, 150, 151, 152, 153, 154, 155, 156, 157, 158, 159, 160, 161, 162, 163]),
  objectives: [
    'Describe GI smooth muscle and how it works as a syncytium',
    'Explain slow waves, spikes and the interstitial cells of Cajal',
    'Contrast phasic and tonic contractions, and peristalsis and segmentation',
    'Describe the oral, pharyngeal and oesophageal phases of swallowing and their control',
    'Describe the roles of the proximal and distal stomach and how the stomach empties',
    'Describe the control of fundic and antral motility, and the migrating motor complex',
  ],
  chunks: [
    {
      title: 'GI smooth muscle',
      kind: 'structure',
      paragraphs: [
        'All gut muscle is **smooth** except the **first part of the oesophagus** and the **external anal sphincter**. It is arranged in **inner circular** and **outer longitudinal** layers of bundles of up to **1000 fibres**.',
        'It is **unitary smooth muscle**: **gap junctions** link the fibres so signals spread easily (faster along a bundle than sideways), and the bundles fuse into a layer that acts as a **syncytium** (slides 128–129).',
      ],
      sourceRefs: ds([128, 129]),
    },
    {
      title: 'Slow waves and spikes',
      kind: 'mechanism',
      paragraphs: [
        'Most GI smooth muscle shows **slow waves** — the basic electrical rhythm — made by pacemaker **interstitial cells of Cajal** joined to the muscle by gap junctions. Slow waves bring the membrane towards threshold; **spikes (action potentials)** on top of them cause contraction (slide 131).',
        'Depolarisation is promoted by **stretch (food), ACh and parasympathetic stimulation**, and some GI hormones; **noradrenaline and adrenaline hyperpolarise** the fibres (slide 132).',
      ],
      keyPoints: [
        'In the gut-wall picture, from outside in: **serosa, longitudinal muscle, myenteric plexus and ganglia** (with the myenteric interstitial cells of Cajal, “myenteric ICC”), **circular muscle, submucosal plexus and ganglia**, and the **mucosal layer**.',
        'In the graph, the membrane potential (about **−60 mV** at rest) rises and falls as slow waves; **action potentials fire only where a slow wave crosses the dashed threshold line**, and the muscle-tension trace below rises with the number of spikes.',
        '==No spikes means little or no contraction.==',
        'The AI-chat screenshots on slide 133 add: slow waves run between about **−50 and −60 mV** towards a threshold near **−40 mV**; the spikes are **Ca²⁺ spikes**.',
        'Rhythm by region: **stomach about 3 per minute, duodenum and jejunum about 12, ileum about 8–10**; the maximum frequency of contraction at any site equals the slow-wave frequency there.',
      ],
      notes: [{ kind: 'check', text: 'The numbers from slide 133 (−50 to −60 mV, −40 mV, 3 / 12 / 8–10 per minute) come from pasted AI-chat screenshots, not from a textbook figure; the lecture’s own graph shows only −60 mV and the threshold line. Check them against Guyton or Costanzo before relying on exact values.' }],
      table: {
        columns: ['Phasic contractions', 'Tonic contractions'],
        rows: [['Periodic, with relaxation: oesophagus, gastric antrum, small intestine', 'Sustained tone: lower oesophageal sphincter, orad stomach, ileocaecal sphincter, internal anal sphincter']],
      },
      sourceRefs: ds([130, 131, 132, 133, 134]),
    },
    {
      title: 'Peristalsis and segmentation',
      kind: 'comparison',
      paragraphs: ['**Peristalsis** ==propels==; **segmentation** ==mixes== (slides 135–137).'],
      table: {
        columns: ['', 'Peristalsis', 'Segmentation'],
        rows: [
          ['Purpose', 'Propels contents aborally', 'Mixes contents, moving them both ways'],
          ['Where', 'Oesophagus, stomach, small and large intestine', 'Small intestine (mainly) and large intestine'],
          ['How', 'Distension → circular muscle contracts just orally, the segment beyond relaxes (receptive relaxation), longitudinal muscle shortens the tube', 'Localised contractions of circular muscle divide the gut into segments'],
          ['Control', 'Myenteric (Auerbach’s) plexus; also chemical stimuli and strong parasympathetic activity', 'Exposes food to enzymes and to the lining for absorption'],
        ],
      },
      sourceRefs: ds([135, 136, 137]),
    },
    {
      title: 'Swallowing',
      kind: 'pathway',
      steps: [
        { label: 'Oral phase (voluntary)', detail: 'Preparatory: chewing and mixing with saliva into a bolus. Propulsive: the tongue presses the bolus against the hard palate, lips sealed, and a reflex wave pushes it back into the pharynx.' },
        { label: 'Pharyngeal phase (involuntary, ~1 s)', detail: 'Pharyngeal receptors trigger it. Constrictors push the bolus down; the soft palate seals the nasopharynx; the larynx rises and the epiglottis covers it; the Eustachian tubes open; the upper oesophageal sphincter relaxes, then shuts.' },
        { label: 'Oesophageal phase (involuntary, < 10 s)', detail: 'Peristalsis carries the bolus down; the lower oesophageal sphincter relaxes to let it in, then closes to stop reflux.' },
      ],
      paragraphs: [
        'The picture has four panels on a side view of the head:\n1. **Oral preparatory phase**: bolus held on the tongue against the hard palate.\n2. **Oral transit phase**: the tongue pushes the bolus back past the vellum and the valleculae.\n3. **Pharyngeal phase**: bolus passes the epiglottis, hyoid and vocal folds.\n4. **Oesophageal phase.**\n\nLabels: hard palate, vellum (soft palate), valleculae, pharynx, epiglottis, oesophagus, hyoid, vocal folds, trachea.',
        'In the pharyngeal phase, food in the pharynx → **afferent input by the vagus and glossopharyngeal nerves** → **swallowing centre** → brain-stem nuclei → **efferent output** to the pharynx and oesophagus (peristalsis).',
      ],
      keyPoints: [
        '**Control**: afferents in the **trigeminal and glossopharyngeal** nerves reach the **swallowing centre in the medulla and pons**, which sends motor signals through **cranial nerves V, IX, X and XII** and some upper cervical nerves (slides 145–146).',
        '**Primary peristalsis** is driven by the swallowing centre; **secondary peristalsis** by enteric reflexes to oesophageal distension, backed by the vagus and glossopharyngeal nerves (slides 146–147).',
        'The “Nervous control of swallowing” picture labels the **trigeminal, glossopharyngeal and vagus** nerves running to the swallowing centre in the medulla; sensory input comes from the pharynx and oesophagus.',
        '==The centre coordinates vagal nuclei with other centres — it inhibits the respiratory centre, so breathing stops during the swallow.==',
      ],
      sourceRefs: ds([139, 140, 141, 142, 143, 144, 145, 146, 147]),
    },
    {
      title: 'The stomach',
      kind: 'comparison',
      paragraphs: ['The stomach **stores food, breaks it into chyme**, and **delivers chyme to the duodenum no faster than the intestine can handle** (slide 148).'],
      table: {
        columns: ['', 'Proximal stomach (cardia, fundus, body)', 'Distal stomach (antrum, pylorus)'],
        rows: [
          ['Role', 'Storage — the gastric reservoir', 'The gastric pump: mixing, grinding and emptying'],
          ['Muscle', 'Thin, weak tonic contractions', 'Thick and powerful, phasic contractions'],
          ['Key reflexes', 'Receptive relaxation (as food is swallowed) and adaptive relaxation (as pressure rises)', 'Peristaltic waves from mid-stomach to the closed pylorus, strongest near it, make chyme'],
        ],
      },
      keyPoints: [
        '==The stomach empties when peristaltic pressure exceeds the closing pressure of the pylorus== — by stronger waves or a relaxing pylorus.',
        '**Excess acid or undigested fat in the small intestine delays emptying** (slides 153–154).',
        'The stomach picture shows two functional units: the **proximal gastric unit** (upper part: cardia, fundus and upper body) and the **distal gastric unit** (lower body, antrum and pylorus).',
        'In the stomach anatomy picture: **oesophagus, cardia, fundus, body, lesser and greater curvature, pylorus, pyloric antrum and duodenum**.',
        'In the pyloric picture, **(a)** the pyloric valve is **closed** as the peristaltic wave begins at the body.',
        '**(b)** The wave moves towards the antrum with the valve **still closed**.',
        '**(c)** The valve **opens slightly**, so a small squirt of chyme enters the duodenum while the rest is **thrown back into the body** for further mixing.',
      ],
      sourceRefs: ds([148, 149, 150, 151, 152, 153, 154, 155]),
    },
    {
      title: 'Control of gastric motility',
      kind: 'regulation',
      paragraphs: [
        '**Pacemaker cells** sit in the **greater curvature of the fundus**, but slow waves do not spread into the proximal fundus, whose membrane is less negative (slide 156).',
        '**Fundus**: under **vagal** control (slides 157–160).\n- **Receptive and adaptive relaxation** come from **NANC** (non-adrenergic non-cholinergic) inhibition — **NO, PACAP, VIP and ATP** from enteric motor neurons, triggered by vagovagal reflexes — and by sympathetic noradrenaline.\n- **Relax it**: GRP, gastrin, CCK, secretin, VIP, somatostatin, glucagon, bombesin.\n- **Contract it**: motilin and TRH.\n- **Reduce fundic tone**: duodenal distension, acid, protein and fat.',
        '**Distal stomach** (slides 160–163):\n- **Between meals**: the **migrating motor complex (MMC)** sweeps residue along **every 1.5–2 hours**, enhanced by **motilin**; duodenal acid abolishes it.\n- **After a meal**: slow waves from the interstitial cells of Cajal give contractions **only when ACh is released** (cephalic and gastric reflexes).\n- **Increase antral contractions**: CCK, substance P, bombesin and opiates.\n- **Inhibit them**: secretin, somatostatin, GRP, glucagon and TRH, sympathetic and NANC nerves, and duodenal distension, fat, protein and acid.',
      ],
      sourceRefs: ds([156, 157, 158, 159, 160, 161, 162, 163]),
    },
  ],
  summary: [
    'Unitary smooth muscle linked by gap junctions acts as a syncytium.',
    'Interstitial cells of Cajal make slow waves; spikes cause contraction; stretch and ACh depolarise, noradrenaline hyperpolarises.',
    'Peristalsis propels (myenteric plexus); segmentation mixes (small intestine).',
    'Swallowing: oral (voluntary) → pharyngeal (involuntary, ~1 s) → oesophageal (< 10 s). Centre in medulla/pons; nerves V, IX, X, XII.',
    'Proximal stomach stores (receptive and adaptive relaxation, NANC: NO, VIP, PACAP, ATP). Distal stomach mixes and empties.',
    'MMC every 1.5–2 h between meals, driven by motilin.',
  ],
};

const lesson8: Draft = {
  id: 'gastrointestinal-physiology-8',
  title: 'Motility II: Intestines, Defecation and Vomiting',
  description: 'Small intestinal motility and the MMC, the structure and movements of the colon, the defecation reflex and the control of vomiting.',
  xp: 25,
  sourceRefs: ds([163, 164, 165, 166, 167, 168, 169, 170, 171, 172, 173, 174, 175, 176, 177, 178, 179, 180, 181, 182, 183, 184, 185, 186, 187, 188, 189, 190, 191, 192]),
  objectives: [
    'Describe small intestinal slow waves, contractions and the MMC',
    'Describe the structure and functions of the large intestine',
    'Describe haustral contractions, peristalsis, antiperistalsis and mass movements',
    'Explain the gastrocolic reflex',
    'Describe the sphincters and reflexes of defecation',
    'Describe the stages and control of vomiting',
  ],
  chunks: [
    {
      title: 'The small intestine',
      kind: 'mechanism',
      paragraphs: [
        '**Interstitial cells of Cajal** start slow waves that spread aborally through gap junctions. Their frequency — and so the **maximum frequency of contractions** — **falls from duodenum to ileum** (slides 163–164).',
        'The small intestine shows (slides 164–165):\n- **Segmentation.**\n- **Peristaltic waves**: fast and far-spreading proximally, shorter and slower distally.\n- Between meals, the **MMC**.\n\nThe **ENS generates** the MMC; **motilin elicits** it; **a meal suppresses it** through vagovagal reflexes and hormones such as gastrin, secretin and CCK.',
      ],
      sourceRefs: ds([163, 164, 165]),
    },
    {
      title: 'The large intestine',
      kind: 'structure',
      paragraphs: [
        'The colon **reabsorbs water and compacts faeces**, **absorbs vitamins made by bacteria and electrolytes**, and **stores faeces** before defecation; apart from bacterial digestion, ==**no digestion** happens there==. It comprises the **caecum, colon, rectum and anal canal** (slides 165–166).',
        'Its longitudinal muscle is reduced to **three bands, the taeniae coli**. Being shorter than the colon, they gather it into pouches — **haustra**. Fat-filled **epiploic appendages** hang from the taeniae (slides 166–167).',
      ],
      keyPoints: [
        'In the labelled colon picture: **ileum and ileocaecal valve**, **caecum and vermiform appendix**, **ascending colon**, **right colic (hepatic) flexure**, **transverse colon** with its mesocolon.',
        '**Left colic (splenic) flexure**, **descending colon**, **sigmoid colon**, **rectum**, **anal canal** and **external anal sphincter**.',
        'Also **haustra, taenia coli, epiploic appendages**, the **superior mesenteric artery** and the cut edge of the **mesentery**.',
      ],
      sourceRefs: ds([165, 166, 167, 168]),
    },
    {
      title: 'Colonic movements',
      kind: 'comparison',
      table: {
        columns: ['Pattern', 'What happens'],
        rows: [
          ['Haustral contractions', 'Sluggish segmentation, mainly in the transverse and descending colon: a distended haustrum contracts, pushing residue on — about every 30 min, lasting about 1 min; mixing helps water absorption'],
          ['Peristalsis and antiperistalsis', 'Slow forward movement; antiperistalsis towards the ileum slows transit, allowing more absorption'],
          ['Mass movements', 'Strong, prolonged waves from mid-transverse colon to the rectum, clearing a segment; 3–4 times a day, during or after meals; only in the large intestine'],
        ],
      },
      keyPoints: [
        '**Food in the stomach** and **digestion products in the small intestine** increase colonic motility — the **gastrocolic reflex**; **duodenal distension** triggers the **duodenocolic reflex**.',
        'Both are started rapidly by the **parasympathetic system** and more slowly by **gastrin and CCK** (slides 172–173).',
        '**Parasympathetic activity, ACh and substance P stimulate** the colon; **sympathetic, NANC and adrenergic nerves inhibit** it.',
        '==Fibre softens stool and strengthens contractions== (slides 169, 173).',
      ],
      sourceRefs: ds([169, 170, 171, 172, 173]),
    },
    {
      title: 'Defecation',
      kind: 'pathway',
      paragraphs: [
        '**Continence** depends on three structures (slides 174–175):\n- the **internal anal sphincter** (smooth muscle, enteric nerves);\n- the **external anal sphincter** (skeletal muscle, **pudendal nerve**, voluntary);\n- the **puborectalis sling**, which keeps an **acute anorectal angle**.',
        'The defecation picture:\n1. **Sensory nerve fibres** in the **pelvic nerve** carry rectal stretch to the sacral cord.\n2. **Involuntary parasympathetic motor nerves** contract the sigmoid colon and rectum and **relax the internal anal sphincter** (smooth muscle).\n3. The **voluntary motor nerve — the pudendal nerve** — controls the **external anal sphincter** (skeletal muscle), under conscious control from the **cerebral cortex**.',
      ],
      steps: [
        { label: 'Mass movement fills the rectum' },
        { label: 'Defecation reflex', detail: 'Rectal pressure → sigmoid and rectum contract, internal sphincter relaxes, external sphincter contracts. This produces the urge, not defecation itself.' },
        { label: 'If delayed', detail: 'The external sphincter stays shut; reverse peristalsis relieves pressure. Prolonged delay lets more water be absorbed — firmer stool, constipation.' },
        { label: 'Defecation', detail: 'External sphincter and puborectalis relax; rectal and sigmoid peristalsis expel the faeces, helped by the Valsalva manoeuvre.' },
      ],
      keyPoints: [
        'The **intrinsic (enteric) reflex is weak**; a stronger **parasympathetic reflex through the sacral cord and pelvic nerves** intensifies rectal peristalsis and relaxes the internal sphincter. **Higher centres decide** via the external sphincter (slides 180–182).',
        'In the anal canal picture (a section): the **rectum** above, the **internal sphincter** (inner, smooth muscle), the **external sphincter** (outer, skeletal muscle) and the **anus**.',
        'In the pelvis picture, at rest, the **puborectalis sling pulls the rectum forward** and keeps an **acute anorectal angle**, with both anal sphincters closed.',
        'When straining, the **pelvic floor descends** and the **anorectal angle opens**, so the faeces can pass.',
        'The sitting-versus-squatting picture shows the same puborectalis, internal and external sphincters: **squatting** (or raising the feet on a stool) lets the pelvic floor descend and **straightens the anorectal angle more than sitting does**, so less straining is needed.',
      ],
      sourceRefs: [...ds([174, 175, 176, 177, 179, 180, 181, 182, 183]), ...dsTelegramOnly([178])],
    },
    {
      title: 'Vomiting',
      kind: 'pathway',
      paragraphs: [
        '**Vomiting** is the forceful expulsion of stomach (and sometimes upper intestinal) contents. It can cause **acid–base and electrolyte disturbance, volume depletion, malnutrition and aspiration pneumonia** (slide 184).',
        'The act of vomiting, as the picture shows:\n1. **Higher centres** (hypothalamus, cerebellum, labyrinth, area postrema) feed the **vomiting centre**.\n2. It sends signals that **close the glottis, raise the soft palate, stop respiration, relax the lower oesophageal sphincter** and drive the **somatomotor** output.\n3. The **diaphragm and abdominal muscles contract**, abdominal pressure rises and the stomach is squeezed, with **antiperistalsis** in the small intestine.\n4. The vomit is **expelled through the mouth**.',
        'The emetic pathway, as the picture shows:\n1. **Vagal afferents** from **enterochromaffin cells** in the stomach and gut (releasing **5-HT**) reach both the **emetic centre** and the **area postrema (CTZ)**.\n2. **Higher cortical centres** also feed the emetic centre.\n3. Receptors marked: **5-HT3, NK-1 (substance P) and D2 (dopamine)**.\n4. The output is the **emetic reflex**.\n\n==Cytotoxic chemotherapy (cell damage, inflammation, necrosis) sets this off, which is why 5-HT3 and NK-1 blockers are used against it.==',
      ],
      steps: [
        { label: 'Nausea', detail: 'Cold sweat, pallor, salivation, loss of gastric tone, duodenal contraction, reflux into the stomach, reverse peristalsis.' },
        { label: 'Retching', detail: 'Spasmodic breathing against a closed glottis; antrum contracts, fundus and cardia relax.' },
        { label: 'Emesis', detail: 'Deep breath, glottis closed, larynx raised (opening the upper sphincter), soft palate raised; the diaphragm drops sharply and the abdominal muscles squeeze the stomach; with the pylorus closed, contents leave by the mouth.' },
      ],
      keyPoints: [
        '**Control**: the **vomiting centre** in the medullary reticular formation and the **chemoreceptor trigger zone (CTZ)** in the **area postrema** (floor of the fourth ventricle) (slides 188–190).',
        '**Inputs**: the **GI tract** (vagus), **cortex and thalamus**, the **vestibular system** (motion sickness) and the **CTZ** (drugs, uraemia, hypoxia, diabetic ketoacidosis).',
        '**Outputs**: **phrenic nerve** (diaphragm), **spinal nerves** (abdominal and chest wall), **vagus** (oesophagus, larynx, pharynx).',
        '**Other triggers**: unpleasant tastes, emotion, **opioid drugs** (codeine, morphine, pethidine) and cancer therapy. **Transmitters**: dopamine, serotonin, ACh, histamine and substance P (slides 190–191).',
      ],
      sourceRefs: ds([184, 185, 186, 187, 188, 189, 190, 191, 192]),
    },
  ],
  summary: [
    'Small intestine: slow-wave frequency falls distally; segmentation, peristalsis and the MMC (motilin; suppressed by meals).',
    'Colon: taeniae coli and haustra; absorbs water and electrolytes, stores faeces.',
    'Haustral contractions (~every 30 min), slow peristalsis and antiperistalsis, mass movements (3–4/day).',
    'Gastrocolic and duodenocolic reflexes increase colonic motility after meals.',
    'Defecation reflex → urge; voluntary relaxation of the external sphincter and puborectalis; Valsalva helps.',
    'Vomiting: nausea → retching → emesis; vomiting centre (medulla) and CTZ (area postrema).',
  ],
};

const lesson9: Draft = {
  id: 'gastrointestinal-physiology-9',
  title: 'The Liver, Bile and Jaundice',
  description: 'The structure and functions of the liver, the composition and production of bile, the gallbladder, control of bile secretion and the types of jaundice.',
  xp: 25,
  sourceRefs: ds([193, 194, 195, 196, 197, 198, 199, 200, 201, 202, 203, 204, 205, 206, 207, 208, 209, 210, 211, 212, 213, 214, 215, 216, 217]),
  objectives: [
    'Describe the lobule, sinusoids and portal area of the liver',
    'List the functions of the liver',
    'Describe the composition of bile and how bile acids become bile salts',
    'Explain how the gallbladder concentrates bile and why pigment stones form',
    'Explain the control of bile secretion by CCK, secretin and the vagus',
    'Classify jaundice as pre-hepatic, hepatic or post-hepatic, with causes',
  ],
  chunks: [
    {
      title: 'The liver',
      kind: 'structure',
      paragraphs: [
        'The **biliary system** — liver, gallbladder and bile ducts — **makes, stores and carries bile** (slide 193).',
        'The liver, the largest organ, has **four lobes** (left, right, caudate, quadrate) made of **hexagonal lobules**:\n- **Plates of hepatocytes** radiate from a **central vein**.\n- Between them, **sinusoids** receive **oxygen-rich blood from the hepatic artery** and **nutrient-rich blood from the portal vein**.\n- **Kupffer cells** (macrophages) in the sinusoids recycle old red cells.\n- At each corner a **portal area** holds branches of the **portal vein, hepatic artery, bile duct** and nerves (slides 195–196).',
        '**Bile** drains from canaliculi into the **hepatic duct**, which joins the **cystic duct** from the gallbladder to form the **common bile duct** to the duodenum (slide 196).',
      ],
      table: {
        columns: ['Figure', 'What it shows'],
        rows: [
          ['Slide 194 — bile ducts', 'Right and left hepatic ducts join as the common hepatic duct (together the extrahepatic bile duct); the cystic duct from the gallbladder joins it to form the common bile duct, which runs beside the pancreas and its pancreatic duct to the small intestine (duodenum).'],
          ['Slide 197 — hepatic lobules', 'Hexagonal lobules with a central vein; hepatocytes in plates; hepatic sinusoids; bile canaliculi; at each corner a portal triad (branch of bile duct, hepatic portal vein, hepatic artery). The histology picture marks C (central vein), PV (portal vein), B (bile duct), HA (hepatic artery), L (lymphatic) and H (hepatocytes).'],
          ['Slide 198 — one sector', 'Branches of the hepatic artery and portal vein feed the sinusoids; Kupffer cells sit in the sinusoid wall; the blood flows towards the branch of the hepatic vein (central vein); bile flows the other way, in the bile canaliculus towards the branch of the bile duct.'],
        ],
      },
      keyPoints: [
        '**Functions of the liver** (slide 199):',
        '**Protein synthesis**: albumin, prothrombin, fibrinogen.',
        '**Bile** production.',
        '**Metabolism of lipid-soluble drugs** (detoxification) and **steroids** (including cholesterol synthesis).',
        '**Lipoproteins**; **carbohydrate metabolism**; **urea formation**.',
      ],
      sourceRefs: ds([193, 194, 195, 196, 197, 198, 199]),
    },
    {
      title: 'Bile',
      kind: 'definitions',
      paragraphs: [
        '**Bile** is an aqueous, **alkaline, greenish-yellow** liquid; **0.25–1 L** is made daily. ==It emulsifies fat and eliminates substances from the liver.== It is **95% water**, with bile acids, cholesterol, phospholipids, bile pigments (**bilirubin, biliverdin**), electrolytes and HCO₃⁻, steroids, enzymes, porphyrins, vitamins, heavy metals, drugs and toxins (slides 200–201).',
        'The two **primary bile acids** are **cholic and chenodeoxycholic acid**. Conjugated with **glycine or taurine** they become **bile salts**, which are more soluble and act as detergents (slides 201–202).',
      ],
      steps: [
        { label: 'Hepatocytes', detail: 'Secrete bile rich in bile acids, cholesterol and organic molecules into canaliculi.' },
        { label: 'Bile ducts', detail: 'Add a watery, HCO₃⁻-rich secretion.' },
        { label: 'Gallbladder', detail: 'Stores and concentrates it about five-fold during fasting.' },
      ],
      sourceRefs: ds([200, 201, 202]),
    },
    {
      title: 'The gallbladder',
      kind: 'mechanism',
      paragraphs: [
        'The gallbladder **absorbs water** actively (**Na⁺/H⁺ exchange**) and passively (**aquaporins**), and absorbs **Cl⁻ and HCO₃⁻ through CFTR**, keeping almost all the organic molecules. **Secreting H⁺ and absorbing HCO₃⁻** turns basic hepatic bile into **acidic gallbladder bile** (slides 203–204).',
        'It absorbs **Ca²⁺ and Mg²⁺ less efficiently** than Na⁺ and water, so **Ca²⁺ concentrates**; **bilirubin**, not actively absorbed, may concentrate **ten-fold**. ==So calcium bilirubinate — the main component of pigment gallstones — precipitates much more readily in the gallbladder== (slide 204).',
      ],
      keyPoints: [
        'The gallbladder cell (slide 206): **Na⁺ enters on an Na⁺/H⁺ exchanger (NHE)** in exchange for H⁺, and **CO₂ + H₂O → H⁺ + HCO₃⁻** supplies the H⁺.',
        '**Cl⁻ and HCO₃⁻ are absorbed**, and the basolateral **Na⁺/K⁺-ATPase** pumps Na⁺ out.',
        '**Water follows** through the cells and between them (driven by the osmotic and hydrostatic pressure) into the capillary, while **bile acid anions (BA⁻) stay in the lumen** — which is how the bile is concentrated.',
      ],
      sourceRefs: ds([203, 204, 206]),
    },
    {
      title: 'What bile does and how it is released',
      kind: 'regulation',
      paragraphs: [
        'Bile is the **main route for excreting lipophilic toxins, bilirubin and bile salts** (too large for the kidney) and for **eliminating cholesterol**. **Bile salts emulsify fat** for absorption. Bile also protects against enteric infection (IgA, cytokines, innate immunity), is part of the **enterohepatic and cholehepatic circulation**, and carries hormones out of the body (slides 207–208).',
        'The bile circulation picture:\n1. **Hepatocytes** secrete bile acids, cholesterol, water and ions (Ca²⁺, K⁺, Cl⁻, Na⁺) into the canaliculi.\n2. The **ducts** add HCO₃⁻, Na⁺ and water under **secretin**.\n3. The **gallbladder** absorbs Na⁺, Cl⁻, HCO₃⁻ and water; **CCK and ACh** make it contract.\n4. Bile reaches the **duodenum**.\n5. The bile acids are **reabsorbed in the ileum** and returned to the liver in the portal blood: the **enterohepatic circulation**.',
        'The regulation picture:\n1. **Parasympathetic impulses along the vagus** stimulate bile production by the liver.\n2. **Fatty acids and amino acids** in chyme entering the duodenum stimulate release of **CCK** into the blood, and **acidic chyme** stimulates release of **secretin**.\n3. **CCK** causes **contraction of the gallbladder**.\n4. **Secretin** enhances the flow of bile **rich in HCO₃⁻** from the liver.\n\nBoth hormones come from **enteroendocrine cells** of the small-intestinal mucosa.',
      ],
      table: {
        columns: ['Signal', 'Effect'],
        rows: [
          ['Vagal stimulation', 'Increases bile secretion'],
          ['Splanchnic (sympathetic) stimulation', 'Vasoconstriction, less hepatic blood flow, less bile'],
          ['CCK (from fatty acids in the duodenum)', 'Contracts the gallbladder and relaxes the sphincter of Oddi'],
          ['Secretin (from acid chyme)', 'Duct cells add HCO₃⁻ to bile'],
          ['Bile salts returning by the enterohepatic circulation', 'Set the rate of bile salt synthesis — the most important regulator of bile volume'],
        ],
      },
      sourceRefs: ds([205, 207, 208, 209, 210]),
    },
    {
      title: 'Jaundice',
      kind: 'clinical',
      paragraphs: [
        '**Jaundice** is **yellowing of the skin, mucous membranes and sclerae** from raised blood **bilirubin**, usually seen above **2.5–3 mg/dL**. ==It is a sign, not a disease.==',
        'How bilirubin is handled (slides 211–212):\n1. It comes mostly from the **haem** of broken-down red cells.\n2. The **liver conjugates** it (making it water-soluble) and excretes it in **bile**.\n3. Some is lost in **faeces**.\n4. Some is changed by **bacteria** and excreted in **urine**.',
      ],
      table: {
        columns: ['Type', 'Problem', 'Bilirubin', 'Causes'],
        rows: [
          ['Pre-hepatic', 'Excess haemolysis overwhelms the liver', 'Unconjugated', 'Malaria; thalassaemia, sickle cell, G6PD deficiency, spherocytosis; haemolytic uraemic syndrome; drugs and toxins; autoimmune'],
          ['Hepatic', 'Faulty metabolism or excretion in the liver', 'Unconjugated and/or conjugated', 'Hepatitis, cirrhosis, Gilbert’s, Crigler–Najjar, Rotor and Dubin–Johnson syndromes, liver cancer'],
          ['Post-hepatic', 'Obstruction to bile drainage', 'Conjugated', 'Gallstones in the common bile duct, pancreatic cancer, pancreatitis, biliary atresia, gallbladder cancer, cholangitis, liver flukes, primary biliary cirrhosis'],
        ],
      },
      keyPoints: [
        '**Pre-hepatic**: too much haemolysis → **unconjugated** bilirubin.',
        '**Hepatic**: the liver itself is faulty → **unconjugated and/or conjugated**.',
        '**Post-hepatic**: blocked drainage → **conjugated** bilirubin.',
      ],
      sourceRefs: ds([211, 212, 213, 214, 215, 216, 217]),
    },
  ],
  summary: [
    'Lobules: hepatocyte plates around a central vein; sinusoids get hepatic arterial and portal blood; Kupffer cells; portal triads at the corners.',
    'Liver functions: plasma proteins, bile, drug and steroid metabolism, lipoproteins, carbohydrate, urea.',
    'Bile: 0.25–1 L/day; cholic and chenodeoxycholic acids conjugated with glycine/taurine → bile salts.',
    'Gallbladder concentrates bile ~5× and acidifies it; concentrated Ca²⁺ and bilirubin → pigment stones.',
    'CCK contracts the gallbladder and relaxes the sphincter of Oddi; secretin adds HCO₃⁻; vagus increases bile.',
    'Jaundice > 2.5–3 mg/dL: pre-hepatic (haemolysis, unconjugated), hepatic, post-hepatic (obstruction, conjugated).',
  ],
};

export const lessons: Draft[] = [lesson1, lesson2, lesson3, lesson4, lesson5, lesson6, lesson7, lesson8, lesson9].map((lesson) => ({
  ...lesson,
  ...readingExtras[lesson.id],
  interactive: withSimulation(lesson.id, interactive[lesson.id]),
}));
