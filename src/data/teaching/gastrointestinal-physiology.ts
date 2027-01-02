import type { Teaching } from '@/data/teaching/types';

export const teaching: Teaching = {
  'gastrointestinal-physiology-1': {
    0: [
      'Every cell in the body needs a steady supply of fuel and building materials, but food arrives as large, complex pieces: meat, bread, vegetables. Cells cannot use these directly. The job of the **digestive system** is to take food in, break it down into molecules small enough to cross into the blood, absorb them, and get rid of whatever is left.',
      'To do this it carries out four groups of tasks:\n1. **Process and store** food: a meal is held in the stomach and released gradually.\n2. **Manufacture** what is needed to break food down: enzymes, acid, mucus and intrinsic factor. In the large intestine, resident bacteria even make **vitamin K** and some **B vitamins**.\n3. **Absorb** the products of digestion, mainly in the small intestine, into the blood capillaries.\n4. **Reabsorb and eliminate**: recover water, minerals and vitamins, then form the leftovers into faeces and expel them.',
      '==Think of the whole system as a disassembly line that turns meals into molecules.==',
    ],
    1: [
      'The digestive system has two parts. ==The first is the **gastrointestinal (GI) tract**, a continuous muscular tube about **7 m** long.== Food passes through it in order:\n1. Mouth\n2. Pharynx\n3. Oesophagus\n4. Stomach\n5. Small intestine (duodenum, jejunum, ileum)\n6. Large intestine (caecum with appendix, colon, rectum), then the anus.',
      'Strictly speaking, the inside of this tube is *outside* the body, like the hole through a doughnut; food only enters the body when it is absorbed through the wall. The small intestine is where most digestion and absorption happen; the large intestine deals mainly with water and waste.',
      'The second part is the **accessory organs**. Food never passes through most of them; they help from outside:\n- **Teeth and tongue** break up and move food in the mouth.\n- **Salivary glands, liver and pancreas** are exocrine glands that pour secretions into the tract through ducts.\n- The **gallbladder** stores the liver’s bile.',
    ],
    2: [
      'Although the tract changes along its length, its wall is built on the same plan everywhere: **four layers, from the inside out**. Learn this plan once and every region becomes easier to understand.',
      '1. **Mucosa**: faces the food. Its surface epithelium secretes and absorbs and contains mucus cells and hormone-releasing cells. Under it, the **lamina propria** carries vessels, nerves and lymphoid tissue that guards against microbes; a thin sheet of smooth muscle, the **muscularis mucosae**, moves the mucosa locally.\n2. **Submucosa**: thick connective tissue that lets the tube stretch and carries the larger blood and lymph vessels, plus the **submucosal (Meissner’s) plexus**.\n3. **Muscularis externa**: the main muscle. An **inner circular** layer narrows the tube and an **outer longitudinal** layer shortens it. Between them lies the **myenteric (Auerbach’s) plexus**, which coordinates them.\n4. **Serosa**: a slippery outer covering that secretes fluid so loops of gut slide without friction; it is continuous with the mesentery.',
      '==Two nerve networks, two places: Meissner’s in the submucosa, Auerbach’s between the two muscle layers.==',
    ],
    3: [
      'Everything the digestive system does can be described by **five processes**. Keep them distinct:\n1. **Motility**: movement. It starts with chewing, then smooth muscle either *mixes* the contents back and forth or *propels* them forward.\n2. **Secretion**: release of digestive juices (water, electrolytes, enzymes, bile salts, acid, mucus) by glands, controlled by nerves and hormones.\n3. **Digestion**: breakdown of food into small absorbable units. It is *mechanical* (chewing, churning, which increase surface area) and *chemical* (enzymes split proteins into amino acids, starch into glucose, fat into fatty acids).\n4. **Absorption**: transfer of those small units, with water, electrolytes and vitamins, across the lining into blood or lymph, mainly in the small intestine.\n5. **Elimination**: removal of what cannot be digested or absorbed, with bile pigments, as faeces through the anus.',
      '==Remember the order of the five processes: motility, secretion, digestion, absorption, elimination.==',
    ],
  },
  'gastrointestinal-physiology-2': {
    0: [
      'Carbohydrate is our main source of energy, in many forms:\n- **Starch** (plant) and **glycogen** (animal): long chains of glucose.\n- **Disaccharides**: sucrose (table sugar), maltose (malt sugar), lactose (milk sugar).\n- **Monosaccharides**: glucose, fructose, galactose.\n- **Cellulose**: our enzymes cannot break it down, so it passes through as fibre.',
      '==Only monosaccharides can be absorbed, so every other carbohydrate must be broken down first.==',
      'The steps of carbohydrate digestion:\n1. **Mouth**: salivary amylase begins cutting starch into shorter chains.\n2. **Stomach**: acid soaks into the bolus and inactivates salivary amylase.\n3. **Duodenum**: pancreatic amylase rapidly breaks starch into double sugars and short chains of glucose.\n4. **Brush border**: enzymes on the intestinal cells finish the job. **Lactase** splits lactose, **sucrase** splits sucrose, **maltase** splits maltose and **α-dextrinase** cuts the branch points left by amylase.',
      'Because the single sugars are released right where they are absorbed, they are taken up at once. If one enzyme is missing, its sugar cannot be absorbed. Many adults lose **lactase**: lactose passes to the large intestine, where bacteria ferment it, causing gas, bloating and diarrhoea (**lactose intolerance**).',
    ],
    1: [
      'Single sugars must cross the intestinal cell: *in* through the side facing the gut (the **brush border**) and *out* through the side facing the blood (the **basolateral** side). Different sugars use different carriers.',
      '- **Glucose and galactose** enter by **SGLT1**, a carrier that moves them together with **sodium**. The sodium pump on the basolateral side keeps sodium low inside the cell, so sodium keeps flowing in and drags glucose with it, even against glucose’s own gradient. This is **secondary active transport**: the energy comes indirectly from the sodium pump.\n- **Fructose** enters by facilitated diffusion through **GLUT5**, with no sodium.\n- **All three sugars leave** the cell into the blood through **GLUT2**, by facilitated diffusion.',
      'Most sugar is absorbed in the **duodenum and upper jejunum**. ==The glucose–sodium link is why oral rehydration solutions contain sugar as well as salt.==',
    ],
    2: [
      'Protein is broken down by enzymes called **proteases**. The protein digested is not only from food: the gut also digests its own secreted enzymes and the cells constantly shed from its lining, recycling their amino acids.',
      'The steps of protein digestion:\n1. **Stomach**: chief cells secrete **pepsinogen**, an inactive enzyme that acid converts into **pepsin**. Pepsin works best at very low pH and digests only about a tenth of dietary protein, cutting it into large pieces. In the less acidic duodenum it stops working.\n2. **Activation in the duodenum**: **enteropeptidase** (enterokinase) on the intestinal lining converts **trypsinogen** into **trypsin**; trypsin then activates more trypsinogen and the other pancreatic proteases. The pancreas releases them inactive so they do not digest the pancreas itself.\n3. **Pancreatic proteases**: trypsin, chymotrypsin and carboxypeptidase cut proteins into shorter peptides.\n4. **Brush border peptidases** finish the job, leaving peptides of two or three amino acids and single amino acids.',
      '==Everything in this chain starts with one switch: enteropeptidase turning trypsinogen into trypsin.==',
    ],
    3: [
      'Protein digestion products are absorbed in two forms, and surprisingly ==small peptides are absorbed faster than single amino acids==.',
      '- **Di- and tripeptides** enter by a single broad-specificity carrier powered by an **H⁺ gradient** (kept up by Na⁺/H⁺ exchange, itself driven by the sodium pump): another case of secondary active transport. Inside the cell, peptidases break them into single amino acids.\n- **Single amino acids** enter through a range of carriers, each handling a group of similar amino acids; some need sodium and some do not.\n- **Leaving the cell**: all amino acids leave on the blood side by facilitated diffusion and travel to the liver in the portal vein.\n- **Whole proteins**: a small amount of intact protein is taken up by **endocytosis** and released by exocytosis. In adults this is minor but can matter for allergies; in newborns it lets antibodies from breast milk be absorbed.',
    ],
    4: [
      'Fat poses a special problem. Most dietary fat is **triglyceride** (three fatty acids on glycerol), with some cholesterol and phospholipids. Fat does not dissolve in water, so in the watery gut it clumps into large droplets. Lipases are water-soluble and can only work at a droplet’s surface, and a big droplet has little surface for its volume.',
      'The solution is **emulsification**: in the duodenum, **bile salts** (detergents) coat the fat while gut churning breaks it into many tiny droplets, hugely increasing the surface area. ==Bile salts do not digest fat; they make it accessible to lipase.==',
      'Then the enzymes work:\n- **Lingual and gastric lipase** start digestion, but **pancreatic lipase** does most of it, cutting two fatty acids from each triglyceride and leaving free fatty acids and a **monoglyceride**.\n- **Colipase** is the helper: bile salts on the droplet would push lipase away, so colipase anchors it to the surface.\n- **Cholesterol esterase** splits cholesterol esters into cholesterol and a fatty acid.',
    ],
    5: [
      'Fatty acids and monoglycerides still dissolve poorly in water, so they need help to reach the wall. That help is **micelles**: tiny clusters of bile salts that carry fatty acids, monoglycerides, cholesterol and fat-soluble vitamins in their centre, like taxis. Micelles slip between the microvilli and keep delivering cargo to the cell surface.',
      'The path of absorbed fat:\n1. **Entry**: the fat products leave the micelle and, being fat-soluble, mostly diffuse through the membrane (some use carriers). Bile salts are left behind to collect more fat and are later reabsorbed in the ileum and recycled.\n2. **Smooth ER**: fatty acids and monoglycerides are rebuilt into triglycerides and phospholipids.\n3. **Chylomicrons**: these are packaged with cholesterol and a protein coat in the Golgi and leave by exocytosis.\n4. **Lacteals**: chylomicrons are too large for blood capillaries, so they enter the lymphatic vessel in each villus, travel in the lymph and join the blood near the heart, bypassing the liver at first.',
      'Fat absorption is complete by the **middle of the jejunum**. ==When bile or pancreatic lipase is missing, fat escapes absorption and the stool is pale, greasy and foul-smelling.==',
    ],
  },
  'gastrointestinal-physiology-3': {
    0: [
      'The gut handles far more water than we drink. Each day:\n- about **2 L** is drunk;\n- about **7 L** more is secreted into the gut;\n- about **90%** of this is absorbed in the small intestine, most of the rest in the colon;\n- only **50–150 mL** is lost in the faeces.',
      'The gut has no pump for water. ==Water always moves by osmosis, following solutes.== When chyme from the stomach is more concentrated than blood, water enters the duodenum until it matches; when the intestine absorbs solutes, water follows them out.',
      'The key solute is **sodium**. Intestinal cells pump sodium into the narrow spaces between them, making that fluid slightly concentrated.',
      'Chloride follows, water follows the salt by osmosis, then flows on into the capillaries. Sugars and amino acids, which carry sodium with them, add to this. That is why diarrhoea, which disrupts salt absorption, causes such rapid water loss.',
    ],
    1: [
      'Sodium is absorbed along the whole small intestine, mostly the upper part. The fluid in the gut has about as much sodium as plasma, yet sodium is still absorbed, because the **sodium pump** on the blood side keeps intracellular sodium low, so sodium keeps flowing in.',
      'Sodium uses different entry routes in different regions:\n- **Jejunum** (fastest absorption): together with glucose and amino acids on their carriers (SGLT1, Na⁺–amino acid cotransporters).\n- **Ileum and colon**: exchanged for hydrogen ions (**Na⁺/H⁺ exchanger**).\n- **Throughout**, especially in the leaky duodenum: some passes passively between the cells.',
      '**Chloride** usually follows sodium. In the ileum and colon, Na⁺/H⁺ exchange is paired with **Cl⁻/HCO₃⁻ exchange**: the secreted H⁺ and HCO₃⁻ combine in the gut into carbonic acid, which breaks down into CO₂ and water, and the CO₂ diffuses into the blood. Depending on the HCO₃⁻ level in the gut, the lower intestine can secrete or absorb bicarbonate.',
      '==In cholera a toxin makes the gut secrete huge amounts of salt and water, but the glucose–sodium carrier still works.== Oral rehydration therapy (salt plus sugar) uses it to pull sodium, and water with it, back into the body, and has saved millions of lives.',
    ],
    2: [
      'Calcium is absorbed by **two routes**:\n- **Through the cells (active, transcellular)**, mainly in the duodenum and upper jejunum. Calcium enters by a brush-border channel (**CaT1/TRPV6**). Free calcium is toxic, so it is bound at once to **calbindin**, which ferries it across, and on the far side it is pumped out by the **Ca²⁺-ATPase (PMCA)** or exchanged for sodium.\n- **Between the cells (passive, paracellular)**, along the whole intestine whenever gut calcium exceeds blood calcium.',
      'The two routes have different roles. ==Active when intake is low, passive when intake is high.== With low intake the cell route is essential because it can absorb calcium even when little is in the gut; with high intake the passive route is enough and the active machinery is switched down.',
      'The active route is controlled by **vitamin D**, which makes the cells build calbindin and the entry channel. Without vitamin D, calcium cannot be absorbed well even when the diet is adequate, leading to soft, weak bones: **rickets** in children and **osteomalacia** in adults.',
    ],
    3: [
      'Iron is unusual: the body has no active way to excrete it. So the amount in the body is controlled **at absorption**: more when stores are low, less when they are full. It is absorbed in the **upper duodenum**, best in acid.',
      'Iron comes in two forms:\n- **Haem iron** (meat, poultry, fish): absorbed easily; taken in whole and its iron released inside the cell.\n- **Non-haem iron** (cereals, pulses, vegetables): mostly oxidised Fe³⁺, which is poorly absorbed.',
      'The steps for non-haem iron:\n1. **Reduction**: a brush-border ferrireductase turns Fe³⁺ into **Fe²⁺**. Stomach acid and vitamin C help keep iron in this form.\n2. **Entry**: Fe²⁺ enters by the carrier **DMT-1**.\n3. **In the cell**: stored bound to **ferritin** (lost when the cell is shed from the villus tip after a few days, one way excess iron is disposed of) or passed on.\n4. **Exit**: **ferroportin** exports Fe²⁺; **hephaestin** oxidises it back to Fe³⁺ so it can bind **transferrin**, the iron carrier in plasma.',
      '==The master controller is hepcidin, a liver hormone made when iron stores are high. It destroys ferroportin, so iron cannot leave the cells and is lost when they are shed.== When iron is low, hepcidin falls and more iron enters the blood.',
    ],
    4: [
      'Vitamins are absorbed in two ways, depending on whether they dissolve in fat or water:\n- **Fat-soluble vitamins (A, D, E, K)** travel with dietary fat: they join micelles, enter the cells and leave in chylomicrons. Anything that disturbs fat absorption, such as lack of bile, can therefore cause deficiency.\n- **Water-soluble vitamins (C and the B group)** are absorbed mostly by simple diffusion or carriers.',
      '==The great exception is vitamin B12==, which is large and charged and needs an escort:\n1. In the stomach, **parietal cells** secrete **intrinsic factor**.\n2. In the small intestine B12 binds intrinsic factor.\n3. The complex travels to the **terminal ileum**, where specific receptors take it up by receptor-mediated endocytosis.',
      'If intrinsic factor is missing (**pernicious anaemia**, when the immune system attacks parietal cells; or after stomach surgery) or the terminal ileum is diseased or removed, B12 cannot be absorbed and anaemia and nerve damage follow. Only a little B12 is absorbed passively elsewhere.',
    ],
  },
  'gastrointestinal-physiology-4': {
    0: [
      'Digestion relies on large volumes of fluid. Each day about **9 L** pass through the gut, but only about **2 L** come from what we drink. The rest is secreted:\n- roughly **half** by the accessory organs (salivary glands, pancreas, liver);\n- roughly **half** by the lining of the stomach and intestines;\n- almost all of it is **absorbed again** further down.',
      'These secretions carry the enzymes, acid, bile and mucus that digestion needs, and the water dissolves food so enzymes can reach it.',
      'Secretion is triggered by **secretagogues**, which come from three sources: nerve endings (**neurocrine**), hormones in the blood (**endocrine**) and messengers acting on neighbouring cells (**paracrine**). ==Most secretions are controlled by all three together, so the right juice arrives at the right time.==',
    ],
    1: [
      'Saliva is made by **three pairs of large glands**, plus many small glands in the lining of the mouth:\n- **Parotid**: in front of the ears.\n- **Submandibular**: under the jaw.\n- **Sublingual**: under the tongue.',
      'Each gland is built like a bunch of grapes. The secreting cells form small sacs, the **acini**, which drain into tiny **intercalated ducts**, which join into larger **salivary ducts** that empty into the mouth.',
      'There are two kinds of acinus:\n- **Serous acini** make a watery fluid containing **salivary amylase**, stored in zymogen granules until needed.\n- **Mucous acini** make **mucin**, which makes saliva slippery.\n\n==The parotid is mainly serous; the submandibular and sublingual glands are mixed, so the mix of glands working decides whether saliva is thin or thick.==',
    ],
    2: [
      '==Saliva is made in two stages: the acini make a first fluid, and the ducts then modify it.==',
      '1. **Primary secretion (acini)**: nerve signals raise Ca²⁺ inside the acinar cells, which opens **Cl⁻ channels** on the side facing the lumen. Cl⁻ that the basolateral Na⁺-K⁺-2Cl⁻ carrier has accumulated then flows out into the lumen. Its negative charge draws Na⁺ through the gaps between the cells and water follows the salt by osmosis. The result is a primary saliva very like plasma (**isotonic**).\n2. **Modification (ducts)**: duct cells **reabsorb Na⁺ and Cl⁻** and **secrete K⁺ and HCO₃⁻**. The ducts are **impermeable to water**, so water cannot follow the salt. Final saliva has less salt than plasma: it is **hypotonic**.',
      'The faster saliva flows, the less time the ducts have to modify it, so fast-flowing saliva is closer to plasma, with more Na⁺ and Cl⁻. Its bicarbonate helps neutralise acid in the mouth.',
    ],
    3: [
      'Saliva is **97–99.5% water**, and that water explains many of its functions:\n- moistens and dissolves food, so we can taste it (receptors detect only dissolved substances) and swallow it;\n- keeps the mouth moist for speech;\n- washes away food debris and bacteria, reducing decay and infection.',
      'Its active ingredients:\n- **Salivary amylase** starts digesting starch; **lingual lipase** starts digesting fat.\n- **Mucin** lubricates food and mouth.\n- **Protective agents**: lysozyme (attacks bacterial walls), a thiocyanate (cyanide) compound and **IgA** antibodies.\n- **Electrolytes** (Na⁺, K⁺, Cl⁻, HCO₃⁻): bicarbonate buffers bacterial acid and protects the teeth.\n- **Wastes**: urea and uric acid.',
      '==A dry mouth (disease, some drugs) causes tooth decay, mouth infections and difficulty swallowing==, which shows how much we depend on saliva. A dry mouth also makes us thirsty, which helps control water balance.',
    ],
    4: [
      'Salivation is controlled **entirely by nerves**; no hormone is involved. It is a reflex: mouth receptors signal the **salivatory nuclei** in the brainstem, which signal the glands. **Taste** is the strongest trigger (sour most of all), but touch, smell, sight and even the thought of food work too.',
      'Both divisions of the autonomic system stimulate the salivary glands, but differently:\n- **Parasympathetic** (facial VII and glossopharyngeal IX): **large amounts of watery saliva**, and dilated gland blood vessels to supply the fluid. Transmitter **acetylcholine**, working by raising Ca²⁺ (via IP₃).\n- **Sympathetic**: a **small amount of thick, protein-rich saliva**, through **noradrenaline** and cyclic AMP.',
      '==Fear and anxiety make the mouth dry and sticky because the sympathetic system is active and the parasympathetic suppressed.== Drugs that block acetylcholine also cause a dry mouth. Salivary secretion is therefore inhibited by **cholinolytics** (anticholinergic drugs such as atropine) and by **adrenomimetic** drugs and catecholamines, which leave only a scanty, thick saliva.',
    ],
    5: [
      '==Gastric juice contains **mucus, HCl, intrinsic factor and enzymes**, and the stomach’s main hormone is **gastrin**.== The stomach has a problem: it holds strong acid and protein-digesting enzymes, yet it is made of protein. **Mucus is its main protection.**',
      'About gastric mucus:\n- It is about **95% water and 5% mucins**, very large glycoproteins that form a sticky gel.\n- **Surface cells** and **mucous neck cells** release it by exocytosis and it coats the whole lining.\n- It is rich in **bicarbonate**: acid diffuses slowly into the thick gel and is neutralised on the way, so the cells beneath sit in a nearly neutral environment.',
      'When the barrier fails, from *Helicobacter pylori*, aspirin and other anti-inflammatory drugs or alcohol, acid and pepsin reach the lining and digest it: a **peptic (gastric) ulcer**.',
    ],
    6: [
      'Stomach acid kills most swallowed microbes, helps break down food and converts pepsinogen into pepsin. It is made by **parietal (oxyntic) cells**, which concentrate H⁺ to about **3 million times** the level in blood, at great energy cost. The more parietal cells, the more acid.',
      'How the parietal cell makes HCl:\n1. **Inside the cell**, water splits into H⁺ and OH⁻.\n2. **OH⁻ + CO₂ → HCO₃⁻**, speeded by **carbonic anhydrase**.\n3. On the blood side **HCO₃⁻ is exchanged for Cl⁻**. The bicarbonate entering the blood makes it slightly alkaline after a meal: the **alkaline tide**.\n4. On the stomach side Cl⁻ and K⁺ leave through channels into the **canaliculi**.\n5. The **H⁺/K⁺-ATPase (proton pump)** pumps H⁺ out in exchange for K⁺, which is recycled.\n6. H⁺ and Cl⁻ together make **HCl** (pure secretion pH about 0.8; gastric pH 1.5–3.5).',
      '==The proton pump is the final common step, so proton pump inhibitors such as omeprazole are the most powerful way to reduce acid== and are widely used for ulcers and reflux.',
    ],
    7: [
      'Besides acid and mucus the stomach secretes three more key things:\n- **Intrinsic factor** (parietal cells): essential for B12 absorption in the ileum. It is driven by the same signals as acid. People can live without stomach acid, but without intrinsic factor they develop **pernicious anaemia** unless B12 is injected.\n- **Pepsinogen and gastric lipase** (chief cells): pepsinogen is stored inactive so it cannot digest its own cell; acid converts it to **pepsin**, and pepsin activates more pepsinogen. Gastric lipase starts fat digestion.\n- **Gastrin** (G cells, deep in the glands, especially the lower stomach).',
      'Gastrin is released when:\n- the **vagus** is active;\n- **protein products** are in the stomach;\n- the **stomach wall is stretched**.\n\nAll signal that a meal has arrived. ==Gastrin travels in the blood to **increase acid**, stomach movements, pancreatic juice and bile, preparing the gut for digestion.==',
    ],
  },
  'gastrointestinal-physiology-5': {
    0: [
      'The pancreas is really two organs in one:\n- **Exocrine tissue** (most of it) makes pancreatic juice and sends it by ducts into the duodenum.\n- **Endocrine islets of Langerhans** make insulin and glucagon and release them into the blood.',
      'The exocrine pancreas is built like the salivary glands. Its secreting units, the **acini**, are rings of cells packed with **zymogen granules** of enzymes, which empty into a tiny central lumen. Granules are most plentiful after fasting and emptied after a meal.',
      'From each acinus the first duct cells, sitting in the middle of the acinus, are the pale **centroacinar cells**. Ducts join into larger ones and finally the **main pancreatic duct**, which enters the duodenum with the bile duct. ==Acinar cells make the enzymes; duct cells make the bicarbonate-rich fluid.==',
    ],
    1: [
      'Pancreatic juice has the enzymes that do most digestion in the small intestine, one group for each food type:\n- **Proteases**: trypsin, chymotrypsin, carboxypeptidase, elastase.\n- **Lipases**: pancreatic lipase, phospholipase, cholesterol esterase.\n- **Amylase**: pancreatic amylase digests starch.',
      '==The proteases could digest the pancreas itself, so they are made and released inactive, as **proenzymes** (trypsinogen, chymotrypsinogen, procarboxypeptidase).== The pancreas also makes a **trypsin inhibitor** to block any trypsin activated too early.',
      'Activation happens safely in the duodenum:\n1. **Enterokinase** on the duodenal lining converts trypsinogen to **trypsin**.\n2. Trypsin activates more trypsinogen and the other proteases in a chain reaction.',
      'If activation happens *inside* the pancreas, for example when a gallstone blocks the duct, the pancreas digests itself: **acute pancreatitis**.',
    ],
    2: [
      'Acid chyme would damage the duodenum and inactivate the pancreatic enzymes, which work best near neutral pH. So the pancreas sends large volumes of **bicarbonate-rich fluid**. Acinar cells make only a small volume of salty fluid; **duct cells make most of the fluid and nearly all the HCO₃⁻**.',
      'How a duct cell secretes bicarbonate:\n1. **Signal**: **secretin** raises cAMP; ACh raises Ca²⁺.\n2. **Cl⁻ channels open** (especially **CFTR**) on the lumen side and Cl⁻ flows out.\n3. A **Cl⁻/HCO₃⁻ exchanger** swaps that Cl⁻ for HCO₃⁻, so chloride is recycled and bicarbonate builds up; CFTR can also pass HCO₃⁻ directly.\n4. **HCO₃⁻ supply**: from CO₂ + water by carbonic anhydrase, and by a basolateral Na⁺–HCO₃⁻ cotransporter. The leftover H⁺ is sent to the blood (Na⁺/H⁺ exchange, H⁺-ATPase).\n5. **Na⁺ and water follow** between the cells.',
      '==In cystic fibrosis CFTR is faulty, so duct cells cannot secrete Cl⁻, HCO₃⁻ and water. Juice becomes thick and blocks the ducts, enzymes cannot reach the gut, and patients need enzyme supplements.==',
    ],
    3: [
      'Pancreatic secretion, like gastric secretion, comes in **three phases**, named after where the food is:\n1. **Cephalic (about 20–25%)**: sight, smell, taste and chewing signal the brainstem and **vagus**, which releases ACh onto the acini. It gets the pancreas ready.\n2. **Gastric (about 10%)**: stomach stretch and protein products trigger nerve reflexes and gastrin; mostly enzymes with little HCO₃⁻.\n3. **Intestinal (about 50–80%)**: the largest phase, controlled by two hormones that match the juice to the food.',
      'The two hormones of the intestinal phase:\n- **Secretin** (S cells), released by **acid** in the duodenum: duct cells pour out **bicarbonate and water** to neutralise it.\n- **CCK** (I cells), released by **fats and proteins**: acinar cells release **enzymes** to digest them.',
      '==Secretin and CCK strengthen each other: together they give more secretion than the sum of their separate effects.== Nerve reflexes between the intestine and pancreas add more. The gut senses what it holds and responds with exactly the right juice.',
    ],
    4: [
      'The small intestine also secretes fluid, for a different purpose than the stomach or pancreas:\n- **Brunner’s glands** (first part of the duodenum) make a thick alkaline mucus that protects the lining from stomach acid.\n- **Crypts of Lieberkühn** (small pits between villi) secrete nearly **2 L/day** of watery fluid like ECF, giving contents enough water to be digested and mixed; **goblet cells** add mucus. The villi mostly reabsorb this fluid, so water circulates between crypts and villi.',
      'The fluid is driven by **chloride**, as in the pancreatic ducts:\n1. A basolateral **Na⁺-K⁺-2Cl⁻** carrier loads the crypt cell with Cl⁻.\n2. Cl⁻ leaves into the lumen through **CFTR** channels.\n3. Na⁺ and water follow between the cells.\n4. The channels are controlled by **Ca²⁺, cAMP and cGMP**.',
      '==Cholera toxin permanently switches on cAMP in these cells, so they secrete litres of fluid: massive watery diarrhoea.== The small intestine secretes **no enzymes** into its juice; its own enzymes stay attached to the brush border.',
    ],
    5: [
      'The large intestine secretes mainly **mucus**, from many goblet cells. The mucus:\n- lubricates the increasingly firm faeces;\n- protects the lining;\n- probably helps keep the large bacterial population from invading it.\n\nIt carries some **bicarbonate**, which neutralises bacterial acids; Cl⁻/HCO₃⁻ and Na⁺/H⁺ exchange also remove them.',
      'Normally the colon absorbs far more than it secretes. When **irritated**, for example by infection, it secretes large amounts of water and electrolytes. ==The diarrhoea this causes has a purpose: it flushes the irritant out quickly.==',
    ],
  },
  'gastrointestinal-physiology-6': {
    0: [
      'The gut constantly adjusts its secretions and movements to what it contains, using **three kinds of signal**: hormones (**endocrine**), local messengers (**paracrine**) and nerves (**neural**).',
      '- **Endocrine**: **enteroendocrine cells (EECs)** scattered in the lining have a surface facing the gut contents. They sense acid, fat, amino acids or stretch and release a **hormone into the blood**, which reaches other parts of the gut, the pancreas and gallbladder, the liver and even the brain (appetite).\n- **Paracrine**: a cell releases a messenger (for example **histamine** or **somatostatin**) that diffuses only to its neighbours: nearby muscle, gland or endocrine cells.',
      '==With so many endocrine cells, the gut has been called the largest endocrine organ.== Its hormones (gastrin, secretin, CCK and others), each made in a particular region, control movement, secretion, absorption and growth of the lining.',
    ],
    1: [
      'The gut uses reflexes at two levels; the difference is **where the information is processed**.',
      '- **Short reflex**: everything happens in the gut wall. Sensory neurons detect stretch or chemicals and the **enteric nervous system** processes the information and commands nearby muscle and glands, with no brain involved. Handles local, routine tasks such as moving a bolus along.\n- **Long reflex**: signals travel to the **CNS**, which processes them and sends commands back. Input may come from the gut or elsewhere (sight and smell of food). Long reflexes coordinate distant parts of the gut and link digestion to the rest of the body.',
      '==A **vagovagal reflex** is a long reflex in which the vagus carries both the sensory signal to the brainstem and the motor response back.==',
    ],
    2: [
      'The gut has its own nervous system, the **enteric nervous system (ENS)**, with about as many neurons as the spinal cord. It is called the **“brain of the gut”** because it can control movement and secretion on its own, even when all connections to the brain are cut.',
      'It has three types of neuron:\n- **Sensory (IPANs, intrinsic primary afferent neurons)**: detect stretch and chemicals.\n- **Interneurons**: process and pass on the information.\n- **Motor neurons**: contract or relax muscle, stimulate secretion, dilate vessels.',
      'They are organised into **two plexuses**:\n- **Myenteric (Auerbach’s)**: between the two muscle layers along the whole tract; mainly controls **motility**.\n- **Submucosal (Meissner’s)**: in the submucosa of the **intestines** (not stomach or oesophagus); mainly controls **secretion, absorption** and local blood flow.',
      'The plexuses are linked, and both receive input from the brain through the vagus, sympathetic and pelvic nerves. ==The ENS is independent but not isolated.==',
    ],
    3: [
      'The brain influences the gut through the two divisions of the autonomic system, which have opposite effects:\n- **Parasympathetic, “rest and digest”**: increases movement and secretion and relaxes the sphincters. It reaches the gut by the **vagus** (oesophagus to the first part of the colon, plus pancreas and gallbladder) and the **pelvic nerves** (end of the colon and rectum).\n- **Sympathetic, “fight or flight”**: reduces movement and secretion, contracts sphincters and vessels, and diverts blood to muscles. Fibres leave the cord at **T5–L2** and pass through the coeliac and mesenteric ganglia.',
      'Many fibres in these nerves are actually **sensory**, carrying acidity, nutrients, concentration, stretch and pain to the brain. ==This is how we feel full or nauseated, and why gut problems can be felt as pain elsewhere.==',
    ],
    4: [
      'Acid secretion is not switched on all at once. It comes in **three overlapping phases**:\n1. **Cephalic**: before food reaches the stomach. Seeing, smelling, tasting or thinking about food activates the brain and the **vagus**. ACh stimulates parietal cells directly and indirectly, by releasing **gastrin** (G cells) and **histamine** (ECL cells). This prepares the stomach.\n2. **Gastric**: food in the stomach, which produces most of the acid of a meal. **Stretch** (local and vagal reflexes) and **protein products** (which stimulate G cells to release gastrin). Gastrin and histamine drive the parietal cells strongly.\n3. **Intestinal**: chyme reaches the duodenum. At first protein products release a little more gastrin. Later the duodenum **brakes**: acid, fat and stretch trigger the **enterogastric reflex** and release **secretin, CCK and GIP**, which inhibit acid secretion and stomach emptying.',
      '==The intestinal phase is a feedback loop: it makes sure the stomach sends no more acid and food than the duodenum can neutralise and digest.==',
    ],
  },
  'gastrointestinal-physiology-7': {
    0: [
      'Almost all gut muscle is **smooth muscle**, which works without conscious control. The exceptions are at the two ends: the **upper oesophagus** and the **external anal sphincter** are skeletal muscle, which is why swallowing starts voluntarily and we can choose when to open our bowels.',
      'The wall muscle has two layers, each made of bundles of up to 1000 fibres:\n- **Inner circular** layer: narrows the tube.\n- **Outer longitudinal** layer: shortens the tube.',
      'The key feature is that the fibres are electrically linked by **gap junctions**. When one is excited, the signal passes to its neighbours (faster along a bundle than sideways), so a whole region contracts together as if it were one big cell: a **functional syncytium** (unitary smooth muscle). ==This lets the gut produce coordinated waves of contraction, not isolated twitches.==',
    ],
    1: [
      'Gut muscle has a built-in electrical rhythm. The membrane potential rises and falls slowly a few times a minute: these are **slow waves**, made by pacemaker cells, the **interstitial cells of Cajal**, linked to the muscle by gap junctions.',
      'Slow waves alone usually do not make the muscle contract much; they bring the membrane towards **threshold**. Contraction needs **spikes** (true action potentials, letting Ca²⁺ in) firing on top of the slow waves. ==Slow waves set the timing; spikes decide whether contraction happens, and more spikes mean stronger contraction.==',
      'What moves the membrane relative to threshold:\n- **Depolarise** (more spikes): stretch from food, **acetylcholine** (parasympathetic), some GI hormones.\n- **Hyperpolarise** (fewer spikes): **noradrenaline and adrenaline** (sympathetic).',
      'Two patterns of contraction:\n- **Phasic**: contract then relax; oesophagus, lower stomach (antrum), small intestine, where they move and mix food.\n- **Tonic**: sustained for minutes or hours; lower oesophageal sphincter, upper stomach, ileocaecal and internal anal sphincters.',
    ],
    2: [
      'The gut moves its contents in two basic patterns, each suited to a different job: pushing food forward, or mixing it.',
      '**Peristalsis** moves food forward:\n1. Food stretches a segment of gut.\n2. The **circular muscle just behind** it contracts, squeezing the food on.\n3. The muscle **just ahead relaxes** to receive it (receptive relaxation) and the longitudinal muscle shortens the segment.\n4. The wave travels along the tube like squeezing toothpaste, coordinated by the **myenteric plexus**, from the oesophagus to the colon.',
      '**Segmentation** mixes food:\n1. Rings of circular muscle contract at several points at once, dividing the gut into segments.\n2. They relax and new rings contract in between.\n3. Contents are pushed back and forth, chopped and mixed with juices and repeatedly brought to the lining for absorption, with only slow net forward movement.',
      '==Peristalsis propels; segmentation mixes (the main pattern in the small intestine after a meal).== Together they give enough mixing to digest and absorb and enough forward movement to keep things moving.',
    ],
    3: [
      'Swallowing moves food from mouth to stomach without letting it enter the airway (mouth and nose share the pharynx with the larynx). It has **three phases**:\n1. **Oral phase (voluntary)**: chewing mixes food with saliva into a **bolus**; with the lips sealed, the tongue presses it against the **hard palate** and back into the pharynx.\n2. **Pharyngeal phase (involuntary, about 1 s)**: once the bolus touches the pharynx a reflex starts that cannot be stopped. The **soft palate** seals the nose, the **larynx rises** and the **epiglottis** covers it (breathing stops briefly), the Eustachian tubes open, the pharyngeal muscles push the bolus down and the **upper oesophageal sphincter** relaxes, then closes behind it.\n3. **Oesophageal phase (involuntary, under 10 s)**: **peristalsis** carries the bolus down the oesophagus in a few seconds; the **lower oesophageal sphincter** opens to admit it to the stomach, then closes again so that acid does not flow back. A weak sphincter gives acid reflux and heartburn.',
      'A **swallowing centre** in the medulla and pons receives signals from the mouth and pharynx and sends commands through cranial nerves **V, IX, X and XII** (and some upper cervical nerves). ==Damage to the brainstem, for example a stroke, can make swallowing difficult and let food enter the lungs.==',
    ],
    4: [
      'The stomach has three jobs: **store** a meal, break it into a thick liquid called **chyme**, and empty it into the duodenum no faster than the intestine can digest it. Two regions share the work:\n- **Proximal stomach** (cardia, fundus, upper body) is the **store**. Thin muscle, weak sustained contractions. It relaxes in advance when we swallow (**receptive relaxation**) and further as food arrives (**adaptive relaxation**), holding a big meal with little rise in pressure.\n- **Distal stomach** (lower body, antrum, pylorus) is the **pump**. Thick, powerful phasic muscle. Waves start mid-stomach and strengthen towards the pylorus. The pylorus closes as each wave arrives, so most contents are squirted back and ground into chyme, and only a small amount of liquid chyme passes through each time.',
      '==The stomach empties when peristaltic pressure exceeds the closing pressure of the pylorus.== Emptying is controlled by the duodenum: acid, fat and concentrated solutions there slow it by nerve reflexes and hormones. That is why a fatty meal stays longer and keeps you full.',
    ],
    5: [
      '**Pacemaker cells** lie along the greater curvature of the fundus and set the rhythm. Slow waves do not spread into the proximal fundus, which therefore shows no rhythmic contractions: this fits its role as a store.',
      '**Upper stomach (fundus)**: controlled mainly by the **vagus**.\n- Relaxation on swallowing and arrival of food is caused by **NANC** (non-adrenergic, non-cholinergic) nerves releasing **NO, VIP, PACAP and ATP**, triggered by vagovagal reflexes, and by sympathetic noradrenaline.\n- Many hormones relax it (GRP, gastrin, CCK, secretin, VIP, somatostatin, glucagon, bombesin); **motilin and TRH** contract it.\n- Nutrients, acid, protein and fat in the duodenum lower fundic tone further, holding food back.',
      '**Lower stomach (antrum)**:\n- **Between meals**: the **migrating motor complex (MMC)** sweeps through every **1.5–2 hours**, clearing indigestible residue. It is linked to **motilin** and is behind the rumbling of an empty stomach. Duodenal acid abolishes it.\n- **After a meal**: slow waves give strong contractions only when **ACh** is released by cephalic and gastric reflexes. CCK, substance P, bombesin and opiates increase contractions; secretin, somatostatin, GRP, glucagon, TRH, sympathetic and NANC nerves, and a duodenum full of fat, protein or acid decrease them.',
      '==The result: the stomach empties at a rate matched to what the duodenum can handle.==',
    ],
  },
  'gastrointestinal-physiology-8': {
    0: [
      'In the small intestine, as in the stomach, the **interstitial cells of Cajal** set slow waves that travel down the gut. Their frequency is highest in the **duodenum** and falls along the intestine to the **ileum**. Muscle can contract only at a slow-wave peak, so the upper intestine contracts more often than the lower, which helps move contents the right way.',
      'Two patterns, depending on whether you have eaten:\n- **After a meal**: **segmentation** mixes chyme with juices and brings it to the lining. **Peristaltic waves** also move it on: faster and farther-spreading in the upper intestine, shorter and slower lower down, giving more time for absorption.\n- **Between meals**: the **migrating motor complex (MMC)** takes over, bursts of strong contractions starting in the stomach and sweeping slowly along the intestine, clearing debris and bacteria like a housekeeper.',
      '==The ENS generates the MMC and motilin triggers it; eating abolishes it at once, through vagovagal reflexes and gastrin, secretin and CCK, and segmentation returns.==',
    ],
    1: [
      '==By the time chyme reaches the large intestine, digestion and nearly all nutrient absorption are complete.== The large intestine:\n- **reabsorbs** most remaining water and electrolytes, turning chyme into solid faeces;\n- **absorbs vitamins** made by its bacteria;\n- **stores** faeces until they can be eliminated.\n\nApart from bacterial fermentation, no digestion happens there.',
      'It consists of the **caecum** (with the appendix), the **colon** (ascending, transverse, descending, sigmoid), the **rectum** and the **anal canal**.',
      'Its muscle is distinctive. The longitudinal layer is gathered into three ribbon-like bands, the **taeniae coli**. These bands are shorter than the colon itself, so they pucker it into a series of pouches, the **haustra**, which give the colon its wrinkled look. Fat-filled tags, the **epiploic appendages**, hang from the surface.',
    ],
    2: [
      'The colon moves its contents slowly, giving time to absorb water. It has **three movement patterns**:\n1. **Haustral contractions** (most common): a pouch fills and stretches, then its wall contracts and pushes the contents on. About every **30 minutes**, lasting about 1 minute. This is slow segmentation that churns contents against the lining and helps water absorption.\n2. **Peristalsis and antiperistalsis**: slow forward movement; reverse movement towards the ileum slows passage and allows more absorption.\n3. **Mass movements**: a powerful wave that sweeps a long length of colon, from the middle of the transverse colon into the rectum. It happens about **three or four times a day**, often during or after a meal, and is found **nowhere but the large intestine**.',
      'Mass movements are often triggered by eating: food in the stomach and duodenum causes the **gastrocolic** and **duodenocolic reflexes**, which raise colonic activity through nerves (rapid) and gastrin and CCK (slower). ==That is why many people feel the urge to open their bowels soon after a meal, especially breakfast.==',
    ],
    3: [
      'Three structures control **continence** and **defecation**:\n- **Internal anal sphincter**: smooth muscle, automatic.\n- **External anal sphincter**: skeletal muscle, voluntary, by the **pudendal nerve**.\n- **Puborectalis**: a sling pulling the rectum forward into a sharp bend (acute anorectal angle), which helps hold faeces back.',
      'The sequence:\n1. A **mass movement** pushes faeces into the rectum.\n2. Rectal stretch triggers the **defecation reflex**: rectum and sigmoid contract, the internal sphincter relaxes and the external sphincter contracts. This gives the **urge**, not yet defecation.\n3. **If inconvenient**: the external sphincter stays closed, the rectum relaxes, reverse peristalsis pushes faeces back and the urge passes. If repeated often, faeces stay in the colon, more water is absorbed and they harden: **constipation**.\n4. **When the time is right**: external sphincter and puborectalis relax, straightening the passage; rectum and sigmoid contract to expel the faeces. The **Valsalva manoeuvre** (breath in, glottis closed, abdominal muscles contract) helps.',
      '==The reflex in the gut wall is weak; a parasympathetic reflex through the sacral cord and pelvic nerves strengthens it==, which is why injury to the lower spinal cord disturbs bowel control.',
    ],
    4: [
      '**Vomiting** is the forceful expulsion of stomach (and sometimes upper intestinal) contents through the mouth, a protective reflex. When severe or prolonged it causes loss of fluid, acid and electrolytes (dehydration, alkalosis), malnutrition and, if vomit is inhaled, **aspiration pneumonia**.',
      'Three stages:\n1. **Nausea**: unpleasant feeling with sweating, pallor and salivation; the stomach relaxes, the duodenum contracts and contents flow back into the stomach.\n2. **Retching**: attempts to breathe against a closed glottis; the antrum contracts and the fundus and cardia relax.\n3. **Emesis**: a deep breath, glottis closed (protecting the airway), soft palate raised to seal the nose, larynx raised to open the upper sphincter. The diaphragm and abdominal muscles contract strongly and, with the pylorus closed, the contents are forced out. ==The stomach is fairly passive; most of the force comes from the abdominal muscles.==',
      'Vomiting is coordinated by the **vomiting centre** in the brainstem. Its inputs:\n- the **gut** (vagus);\n- **higher centres** (unpleasant sights and smells, fear);\n- the **balance organs** (motion sickness);\n- the **chemoreceptor trigger zone (CTZ)** in the area postrema, where the blood–brain barrier is weak, so it detects toxins, drugs and waste products in blood.\n\nAnti-sickness drugs work by blocking these pathways.',
    ],
  },
  'gastrointestinal-physiology-9': {
    0: [
      'The liver is the largest internal organ, with an extraordinary range of jobs. For digestion its key role is making **bile**. With the **gallbladder** (stores bile) and the **bile ducts** (carry it) it forms the **biliary system**.',
      'The liver is built from thousands of hexagonal **lobules**:\n- Plates of liver cells (**hepatocytes**) radiate from a **central vein** like spokes.\n- At each corner a **portal area** (portal triad) carries a branch of the **hepatic artery**, a branch of the **portal vein** and a small **bile duct**.',
      'Blood flows inwards. Oxygen-rich hepatic artery blood and nutrient-rich portal vein blood mix and flow through wide leaky capillaries, the **sinusoids**, between the plates and drain into the central vein. Hepatocytes take up nutrients and toxins and release their products; **Kupffer cells** (macrophages) line the sinusoids and remove gut bacteria and old red cells.',
      'Bile flows the *opposite* way, outwards:\n1. Hepatocytes secrete it into **bile canaliculi**.\n2. These drain to the **bile ducts** at the lobule corners.\n3. Ducts join to the **hepatic duct**.\n4. The hepatic duct joins the **cystic duct** from the gallbladder to form the **common bile duct**, which empties into the duodenum.',
      '==Remember the two directions: blood flows in to the central vein, while bile flows out to the bile duct.==',
    ],
    1: [
      '==**Bile** is a greenish-yellow, alkaline liquid; the liver makes up to about **1 L/day** (0.25–1 L).== It has two main roles: it helps **digest and absorb fat**, and it is a route for getting rid of unwanted substances.',
      'Bile is mostly water. Its components:\n- **Bile acids**, the most important: the liver makes **cholic acid** and **chenodeoxycholic acid** from cholesterol and attaches them to **glycine or taurine** to form **bile salts**. This makes them more soluble and effective detergents (one side mixes with fat, the other with water), able to coat fat droplets and form micelles.\n- **Cholesterol and phospholipids.**\n- **Bile pigments** (bilirubin, biliverdin), which give bile its colour.\n- **Electrolytes and HCO₃⁻**, plus drugs, toxins and other substances the liver is eliminating.',
      'Bile is made in stages:\n1. **Hepatocytes** secrete the first bile, rich in bile acids and organic substances.\n2. **Bile duct cells** add a watery, bicarbonate-rich fluid.\n3. Between meals much bile is diverted to the **gallbladder**, which stores and concentrates it.',
    ],
    2: [
      'Between meals the gallbladder stores bile and concentrates it about **five-fold**, so a large dose is ready for a fatty meal. It does this by absorbing water (actively by Na⁺/H⁺ exchange and passively through aquaporins) and Cl⁻ and HCO₃⁻, while keeping the bile salts, cholesterol and pigments. By secreting H⁺ and absorbing HCO₃⁻ it turns basic hepatic bile into **acidic gallbladder bile**.',
      'Concentrating has a downside, because substances can precipitate and form **stones**:\n- **Pigment stones**: calcium is absorbed less efficiently than sodium and water, so it concentrates; bilirubin is not actively absorbed and may concentrate up to **ten-fold**. Together they precipitate as **calcium bilirubinate**.\n- **Cholesterol stones** (the commonest): too much cholesterol for the bile salts to keep dissolved, so crystals form.',
      '==Stones can block the bile ducts, causing pain, jaundice or inflammation of the pancreas (pancreatitis).==',
    ],
    3: [
      'What bile does:\n- **Emulsifies fat**: bile salts form micelles, making fat digestion and absorption possible.\n- **Excretes** substances the kidney cannot (they do not dissolve in urine): **bilirubin**, many drugs and toxins, and excess **cholesterol** (directly or as bile acids).\n- **Protects** against enteric infection (IgA, cytokines, innate immunity), and carries hormones out of the body.',
      '**Enterohepatic circulation**: bile salts are recycled. After helping absorb fat, most are reabsorbed in the **terminal ileum**, carried to the liver in the portal blood and secreted again, so the same salts are used several times in one meal. ==The amount of bile salts returning to the liver is the most important regulator of new bile acid production: high return, lower synthesis.==',
      'Release of bile is timed by hormones and nerves:\n- **CCK** (fat in the duodenum): contracts the gallbladder and relaxes the **sphincter of Oddi**, so bile flows when needed.\n- **Secretin** (acid in the duodenum): duct cells add **HCO₃⁻** to bile.\n- **Vagus**: increases bile secretion.\n- **Sympathetic (splanchnic)**: vasoconstriction and less hepatic blood flow, so less bile.',
    ],
    4: [
      '**Jaundice** is a yellow colour of the skin, the whites of the eyes and the mucous membranes, caused by too much **bilirubin** in the blood; it shows at about **2.5–3 mg/dL**. It is a **sign, not a disease**, and its causes make sense once you follow how bilirubin is normally handled.',
      'How bilirubin is handled:\n1. It comes mostly from **haem** of broken-down red cells. This **unconjugated** form is insoluble in water, so it travels bound to albumin and cannot be excreted in urine.\n2. The **liver conjugates** it (adds sugar groups, making it water-soluble) and secretes it in bile.\n3. In the gut, bacteria convert it to other pigments; most leave in the faeces (brown colour) and a little is absorbed and excreted in urine.',
      'Jaundice can arise at three points:\n- **Pre-hepatic**: too many red cells broken down (malaria, sickle cell disease, thalassaemia, G6PD deficiency); the liver cannot keep up, so **unconjugated** bilirubin builds up.\n- **Hepatic**: the liver is damaged or faulty (hepatitis, cirrhosis, Gilbert’s, Crigler–Najjar); **either or both** forms rise.\n- **Post-hepatic (obstructive)**: ducts are blocked (gallstone, pancreatic cancer); **conjugated** bilirubin backs up into the blood.',
      '==In obstructive jaundice conjugated bilirubin is water-soluble, so it appears in the urine (dark) while little reaches the gut (pale stools).== These clues help doctors tell the types apart.',
    ],
  },
};
