// Gastrointestinal Physiology → the lecture's own pictures, shown in the lessons (owner,
// 2026-12-07: "add the images you keep explaining. Instead of saying image 1.2 on slide 9
// shows this and this, bring the image in the app and explain").
//
// Each picture is an image embedded in the "Digestive System" deck (217 slides), resized (at
// most 1000 px) into public/figures/gastrointestinal-physiology/s<slide>.jpg, for study within
// the course, like the other lecture pictures (data/slide-pictures.ts). Pictures pasted in
// from AI-chat screenshots (slides 49, 133) and the hormone table (slide 98, already a table
// in lesson 6) are left out. The caption says what the picture is; the "What to notice" note
// teaches how to read it, in our own words. Merged into SLIDE_PICTURES, so they appear after
// the section's first paragraph on the Read tab and on the HB2 lesson page, and are credited
// to the lecture (lesson-references.ts).
import type { Illustration } from '@/data/illustrations';

const lesson = (n: number) => `gastrointestinal-physiology-${n}`;

const pic = (file: string, slide: number, width: number, height: number, caption: string, note: string): Illustration => ({
  src: `/figures/gastrointestinal-physiology/${file}.jpg`,
  width,
  height,
  caption,
  credit: `Lecture slide ${slide}, Digestive System (Physiology)`,
  sourceUrl: '',
  note,
  slide,
});

/** lesson id → reading-section title → its pictures. */
export const GI_SLIDE_PICTURES: Record<string, Record<string, Illustration[]>> = {
  [lesson(1)]: {
    'Tract and accessory organs': [
      pic('s5', 5, 960, 720, 'The gastrointestinal tract from mouth to anus, with the accessory organs that pour their juices into it.',
        'Follow the food: mouth, pharynx, oesophagus, stomach, small intestine (duodenum, jejunum, ileum), large intestine, anus. The salivary glands, liver, gallbladder and pancreas are not part of the tube itself: they sit beside it and send secretions in through ducts.'),
    ],
    'The gut wall': [
      pic('s11', 11, 638, 479, 'A cross-section of the gut wall, from the outer covering to the lumen.',
        'Read from the outside in: serosa, outer longitudinal muscle, inner circular muscle (together the muscularis externa), submucosa, then the mucosa (muscularis mucosae, lamina propria and the lining). Two nerve networks run in the wall: the myenteric plexus between the two muscle layers and the submucosal plexus under the mucosa.'),
    ],
  },
  [lesson(2)]: {
    'Carbohydrate: digestion': [
      pic('s19', 19, 638, 479, 'The route of carbohydrate digestion, from starch to three simple sugars.',
        'Follow the arrows down. Salivary and pancreatic α-amylase cut polysaccharides into dextrins and maltose; the brush-border enzymes maltase, sucrase and lactase (red boxes) finish the job. Everything ends as glucose, fructose or galactose, the only forms that can be absorbed into the blood.'),
      pic('s20', 20, 636, 476, 'Where carbohydrate digestion is finished: on the brush border of the small intestine.',
        'Amylase works in the lumen, but the last enzymes (lactase, sucrase-isomaltase, maltase-glucoamylase, trehalase) are fixed to the brush border, so sugars are freed right where they can be absorbed. The three monosaccharides leave into the portal blood at the bottom.'),
    ],
    'Carbohydrate: absorption': [
      pic('s22', 22, 850, 593, 'How one gut-lining cell absorbs glucose, galactose and fructose.',
        'Glucose and galactose enter together with Na⁺ on the sodium-glucose linked transporter (SGLT); the sodium gradient, kept low by the Na⁺ pump, supplies the energy. Fructose enters on GLUT5 and needs no sodium. All three leave on the blood side through GLUT2 and reach the capillary.'),
    ],
    'Protein: digestion': [
      pic('s26', 26, 678, 700, 'How proteins are broken down, from the stomach to the inside of the cell.',
        'Pepsin (with acid) starts the job in the stomach; pancreatic trypsin, chymotrypsin, carboxypeptidases and elastase make short oligopeptides; peptidases on the brush border make amino acids, dipeptides and tripeptides. Di- and tripeptides enter on a peptide transporter and are split inside the cell, so amino acids are what reach the blood.'),
    ],
    'Protein: absorption': [
      pic('s29', 29, 432, 358, 'Absorption of amino acids and small peptides by a gut-lining cell.',
        'Single amino acids enter together with Na⁺ (the same sodium-driven idea as glucose); small peptides enter with H⁺. Inside the cell, peptides are split into amino acids, which leave on the blood side to the capillary. The picture also shows a few large peptides crossing in vesicles.'),
    ],
    'Lipid: absorption': [
      pic('s35', 35, 692, 301, 'The five steps of fat digestion and absorption.',
        'Follow the numbers. 1: bile salts break big fat droplets into small ones (emulsion). 2: pancreatic lipase and colipase make monoglycerides and fatty acids, held in micelles. 3: these diffuse into the cell (and cholesterol is taken in). 4: inside, they are rebuilt and packed with cholesterol and protein into chylomicrons. 5: chylomicrons leave into the lacteal, so fat travels in the lymph, not the blood.'),
    ],
  },
  [lesson(3)]: {
    Water: [
      pic('s39', 39, 467, 700, 'The daily water budget of the gut.',
        'Add up the arrows (mL per day): about 2 L are drunk, and saliva 1500, gastric juice 2500, bile 500, pancreatic juice 1500 and intestinal secretions 1000 are added. The small intestine absorbs about 7000 mL and the colon about 1900 mL, so very little water is left to be excreted. This is why diarrhoea can drain the body so quickly.'),
      pic('s40', 40, 638, 479, 'How sodium and water cross the gut lining together.',
        'Sodium in the gut contents (142 mEq/L) diffuses into the cell, where it is much lower (50 mEq/L), then is pumped out actively at the sides. Water follows the sodium by osmosis, through the cells and between them. The sodium pump is the engine; the water simply follows the salt.'),
    ],
    'Sodium, chloride and bicarbonate': [
      pic('s44', 44, 515, 700, 'The ways a small-intestine cell takes in sodium, and where it sends it.',
        'On the lumen side, Na⁺ enters with glucose (SGLT1) or amino acids, or in exchange for H⁺ (NHE-3), the latter working with a Cl⁻/HCO₃⁻ exchanger (labelled with “?” where the exact carrier is uncertain). On the blood side the Na⁺-K⁺ pump sends Na⁺ out, GLUT2 sends glucose out, and KCC1 lets K⁺ and Cl⁻ out.'),
      pic('s46', 46, 943, 1000, 'A lining cell handling Na⁺, Cl⁻, HCO₃⁻ and H⁺ with carbonic anhydrase.',
        'On the lumen side, Cl⁻ and HCO₃⁻ are swapped (Slc26), and Na⁺ comes in with HCO₃⁻ (NBCn2) or for H⁺ (NHE2/3). Carbonic anhydrase (CA) turns CO₂ and water into H⁺ and HCO₃⁻ and back. On the blood side the Na-K pump (3 Na⁺ out, 2 K⁺ in) keeps Na⁺ low inside, and K⁺ and Cl⁻ leave through channels (Kir7.1, ClC-2).'),
    ],
    Calcium: [
      pic('s50', 50, 1000, 612, 'Calcium absorption through the cell, helped by vitamin D, and between the cells.',
        'Ca²⁺ enters through the TRPV6 channel (about 1 mM outside, about 100 nM inside), is carried across by calbindin-D, which keeps free calcium inside the cell very low, and is pumped out by PMCA1b and the Na⁺/Ca²⁺ exchanger NCX1. Active vitamin D (1,25-dihydroxyvitamin D₃) switches on the genes for these proteins. A second route runs between the cells (paracellular).'),
    ],
    Iron: [
      pic('s54', 54, 638, 479, 'How an intestinal cell absorbs iron and hands it to the blood.',
        'Haem iron enters on the haem transporter. Non-haem Fe³⁺ is first changed to Fe²⁺ by duodenal cytochrome B, then enters through DMT1. Inside, iron is stored as ferritin (and lost when the cell is shed) or leaves through ferroportin; hephaestin turns it back into Fe³⁺ so transferrin can carry it. The liver hormone hepcidin blocks ferroportin when the body has enough.'),
    ],
  },
  [lesson(4)]: {
    'Secretion overall': [
      pic('s57', 57, 467, 700, 'How much fluid each source adds to the gut every day.',
        'Read the blue arrows in mL per day: saliva 1500, gastric secretions 2500, bile 500, pancreatic juice 1500, intestinal secretions 1000. With the 2 L drunk, about 9 L passes through the gut daily, and almost all of it is absorbed again before the stool is formed.'),
    ],
    'Salivary glands': [
      pic('s60a', 60, 460, 300, 'Where the three major pairs of salivary glands lie.',
        'The parotid gland lies in front of the ear, the submandibular gland under the jaw and the sublingual gland under the tongue. Each empties into the mouth through its own duct.'),
      pic('s60b', 60, 520, 341, 'The inside of a salivary gland: acini feeding a duct system.',
        'Serous cells (watery, enzyme-rich) form half-moon caps called demilunes around mucous cells (slippery, mucin-rich). The acinus drains into a small intercalated duct, then a larger secretory salivary duct, all resting on a basement membrane.'),
    ],
    'Making saliva': [
      pic('s64', 64, 904, 465, 'The two stages of saliva formation.',
        'Stage 1, in the acinus: the Na⁺-K⁺-2Cl⁻ carrier (NKCC1) loads the cell with Cl⁻, which leaves through Cl⁻ channels (TMEM16A) on the lumen side, and water follows through aquaporin-5. Stage 2, in the duct: Na⁺ and Cl⁻ are taken back (ENaC, CFTR) while K⁺ and HCO₃⁻ are added, so the final saliva is more dilute than plasma.'),
    ],
    'Control of salivation': [
      pic('s120', 120, 1000, 445, 'The salivary reflex: what starts it and which nerves carry the command to each gland.',
        'Left (afferent): thought, sight, smell and taste feed the brainstem, taste through the facial (VII) and glossopharyngeal (IX) nerves. Right (efferent): the answer goes by the submandibular ganglion to the submandibular and sublingual glands, by the otic ganglion to the parotid, and by the cervical sympathetic ganglion for the sympathetic supply.'),
    ],
    'Gastric mucus': [
      pic('s68', 68, 960, 720, 'A gastric gland and the cells that line it.',
        'From the surface down: mucous cells make alkaline protective mucus; parietal cells make hydrochloric acid and intrinsic factor; chief cells make pepsinogen (and rennin and gastric lipase in babies); G cells at the base are enteroendocrine cells that release gastrin.'),
    ],
    'How the parietal cell makes acid': [
      pic('s73', 73, 793, 465, 'How a parietal cell makes hydrochloric acid.',
        'Water splits into H⁺ and OH⁻ inside the cell. Carbonic anhydrase (CA) turns OH⁻ + CO₂ into HCO₃⁻, which leaves to the blood in exchange for Cl⁻. The Cl⁻ goes on into the lumen through a channel, and the H⁺/K⁺-ATPase (proton pump) pushes H⁺ out in exchange for K⁺. H⁺ and Cl⁻ meet in the lumen as HCl.'),
    ],
  },
  [lesson(5)]: {
    'The exocrine pancreas': [
      pic('s79', 79, 550, 556, 'The exocrine pancreas: acini, ducts and an islet.',
        'Each acinus is a cluster of secreting cells; the enlarged cell on the right shows rough ER and Golgi (making protein) and zymogen granules (storing enzyme). The acinus empties through centroacinar cells into the intercalated duct, then the intralobular duct. The islet of Langerhans, with its own capillary, is the endocrine part and has no duct.'),
    ],
    Bicarbonate: [
      pic('s86', 86, 458, 331, 'How a pancreatic duct cell secretes bicarbonate.',
        'Secretin (through cAMP) and acetylcholine (through Ca²⁺) open the Cl⁻ channels (CFTR), so Cl⁻ reaches the lumen. A Cl⁻/HCO₃⁻ exchanger then swaps that Cl⁻ for bicarbonate. The cell makes HCO₃⁻ from CO₂ and water with carbonic anhydrase and clears the extra H⁺ at the blood side.'),
    ],
    'Three phases of pancreatic secretion': [
      pic('s127', 127, 918, 607, 'The three signals that control pancreatic secretion.',
        '1 (red): the vagus nerve makes the pancreas release enzyme-rich juice. 2 (purple): secretin, released from the duodenum by acid, makes the ducts add watery, bicarbonate-rich juice. 3 (pink): cholecystokinin, released from the duodenum by fats and peptides, makes the acinar cells release enzymes.'),
    ],
    'Small intestinal secretion': [
      pic('s91', 91, 1000, 562, 'Three signals that drive chloride, and so fluid, secretion in the small intestine.',
        'All three end by opening CFTR and the Na⁺-K⁺-2Cl⁻ carrier so Cl⁻ is pushed into the lumen and water follows. Acetylcholine works through Ca²⁺, VIP through cAMP, and guanylin (or the E. coli toxin STa) through cGMP. Cholera toxin raises cAMP and keeps the system switched on, which explains the profuse watery diarrhoea.'),
    ],
  },
  [lesson(6)]: {
    'Long and short reflexes': [
      pic('s101', 101, 728, 546, 'Reflex control of the gut: a local loop and a loop through the brain.',
        'The short loop stays inside the gut wall: receptors send local afferents to the myenteric and submucosal plexuses, whose local efferents reach muscle, endocrine cells, secretory cells and blood vessels. The long loop goes up to the CNS in splanchnic and vagal afferents and returns in parasympathetic and sympathetic efferents.'),
      pic('s102', 102, 1000, 423, 'A flow chart of the long and short reflex pathways.',
        'Start at the stimulus in the lumen (left). Receptors pass the message down the short pathway (straight to the enteric nervous system) or the long pathway (through the autonomic and central nervous systems, which also take in emotion and the sight, taste and smell of food). Either way the effector cells change secretion or motility, directly or through a hormone in the blood.'),
    ],
    'The enteric nervous system': [
      pic('s106', 106, 848, 560, 'Where the nerve plexuses lie in the gut wall.',
        'Outside nerves (paravascular, perivascular, subserous) enter the wall through the mesentery. Inside, the myenteric plexus lies between the two muscle layers, the deep muscular plexus inside the circular muscle, then the submucosal plexus and, nearest the lumen, the mucosal plexus. Together they make the enteric nervous system, the “brain of the gut”.'),
    ],
    'Three phases of gastric secretion': [
      pic('s116', 116, 960, 720, 'The three phases of gastric secretion side by side.',
        'Left, cephalic: thought, sight and smell act through the vagus before food arrives. Middle, gastric: food stretches the stomach and its protein products release gastrin, which with histamine drives acid and enzyme secretion. Right, intestinal: chyme in the duodenum first adds a little gastrin, then secretin, CCK and the enterogastric reflex slow the stomach down. The key under the figure shows stimulation and inhibition.'),
    ],
  },
  [lesson(7)]: {
    'Slow waves and spikes': [
      pic('s130', 130, 540, 468, 'The layers of the gut wall, with the interstitial cells of Cajal that set the rhythm.',
        'The myenteric ICC lie between the two muscle layers beside the myenteric plexus. They are the pacemakers: they make the slow waves and pass them to the muscle through gap junctions. Compare with the gut-wall picture in lesson 1: this one adds the ICC.'),
      pic('s133', 133, 972, 1000, 'Slow waves, spikes and the muscle tension they cause.',
        'Top graph: the membrane potential (about −60 mV) rises and falls gently as slow waves. Only where a wave rises above the threshold line do action potentials (spikes) fire. Bottom graph: the muscle tension rises where more spikes crowd on the wave. No spikes, no contraction: the slow wave alone is not enough.'),
    ],
    'Peristalsis and segmentation': [
      pic('s138', 138, 800, 536, 'Peristalsis and segmentation compared.',
        '(a) In peristalsis the tube squeezes behind the bolus and relaxes in front of it, so the food keeps moving in one direction. (b) In segmentation the contracting and relaxing segments alternate and trade places, so the contents are shaken back and forth (mixing), with only slow forward movement.'),
    ],
    Swallowing: [
      pic('s144', 144, 1000, 469, 'The stages of swallowing on a side view of the head.',
        'A: the bolus is held on the tongue against the hard palate (oral preparatory phase). B: the tongue pushes it back past the soft palate (velum) and the valleculae (oral transit phase). C: it passes the epiglottis, hyoid and vocal folds while the airway is closed (pharyngeal phase). D: it enters the oesophagus (oesophageal phase).'),
      pic('s147', 147, 960, 720, 'The nervous control of swallowing.',
        'Sensory input from the pharynx and oesophagus runs in the trigeminal, glossopharyngeal and vagus nerves to the swallowing centre in the medulla. The centre coordinates the motor nuclei, sends output to the pharynx and oesophagus (peristalsis), and inhibits the respiratory centre, so breathing pauses during the swallow.'),
    ],
    'The stomach': [
      pic('s149', 149, 340, 328, 'The two working parts of the stomach.',
        'Brown, the proximal gastric unit (cardia, fundus and upper body): a relaxing store for food. Blue, the distal gastric unit (lower body, antrum and pylorus): the strong muscular pump that grinds and empties. The colour change marks a functional boundary, not an anatomical one.'),
      pic('s154', 154, 334, 215, 'The regions and curvatures of the stomach.',
        'Food enters at the cardia beside the oesophagus. The fundus is the dome above and the body the large middle part. The antrum is the thick-walled lower part leading to the pylorus (the outlet valve) and then the duodenum. The lesser curvature is the short inner edge, the greater curvature the long outer edge.'),
      pic('s155', 155, 792, 274, 'How the stomach squirts chyme into the duodenum a little at a time.',
        '(a) A peristaltic wave starts at the body with the pyloric valve closed. (b) It moves towards the antrum, valve still closed. (c) The valve opens slightly: a small squirt of chyme enters the duodenum and the rest is thrown back into the body for more mixing. This is how the stomach grinds food and releases it slowly.'),
    ],
  },
  [lesson(8)]: {
    'The large intestine': [
      pic('s168', 168, 512, 386, 'The large intestine with its labelled parts.',
        'Follow the colon: ileum, ileocaecal valve, caecum (with the vermiform appendix), ascending colon, right colic (hepatic) flexure, transverse colon, left colic (splenic) flexure, descending colon, sigmoid colon, rectum, anal canal. Notice the pouches (haustra), the tenia coli (muscle bands) and the fatty epiploic appendages.'),
    ],
    Defecation: [
      pic('s176', 176, 1000, 778, 'The anal canal in section: the two sphincters.',
        'The internal sphincter (inner) is smooth muscle and works automatically. The external sphincter (outer) is skeletal muscle and is under voluntary control. Together they close the anus below the rectum.'),
      pic('s177', 177, 789, 317, 'The pelvic floor at rest and during straining.',
        'At rest the puborectalis muscle pulls the rectum forwards, keeping a sharp anorectal angle with both sphincters closed, which holds the faeces in. During straining the pelvic floor descends and the angle opens out, so the faeces can pass.'),
      pic('s178', 178, 600, 320, 'Sitting versus squatting and the anorectal angle.',
        'When sitting, the puborectalis keeps the rectum kinked (the angle stays acute), so more straining is needed. In a squat, or with the feet raised on a stool, the puborectalis relaxes and the rectum straightens, so the faeces pass more easily.'),
      pic('s183', 183, 638, 479, 'The nerve pathway of defecation.',
        '1: sensory fibres in the pelvic nerve carry the “rectum is stretched” signal to the sacral cord. 2: involuntary parasympathetic motor nerves make the sigmoid colon and rectum contract and relax the internal (smooth muscle) sphincter. 3: the voluntary pudendal nerve controls the external (skeletal muscle) sphincter, and the cerebral cortex decides when to allow it.'),
    ],
    Vomiting: [
      pic('s187', 187, 638, 479, 'The act of vomiting: what the vomiting centre commands.',
        'The vomiting centre receives input from higher centres (hypothalamus, cerebellum, labyrinth, area postrema). It closes the glottis, lifts the soft palate, stops breathing and relaxes the lower oesophageal sphincter, while somatomotor signals make the diaphragm and abdominal muscles contract. The squeeze on the stomach, with reverse waves (antiperistalsis) in the small intestine, expels the contents.'),
      pic('s192', 192, 389, 663, 'The emetic pathway and the receptors that anti-sickness drugs act on.',
        'Gut damage (for example from chemotherapy) makes enterochromaffin cells release serotonin (5-HT). Vagal afferents carry the signal to the emetic centre and to the area postrema (chemoreceptor trigger zone), and higher cortical centres feed in too. The marked receptors are 5-HT3, NK-1 (substance P) and D2 (dopamine).'),
    ],
  },
  [lesson(9)]: {
    'The liver': [
      pic('s194', 194, 800, 648, 'The bile ducts and how bile reaches the duodenum.',
        'The right and left hepatic ducts join as the common hepatic duct; with the cystic duct from the gallbladder it becomes the common bile duct (together the extrahepatic bile duct). That duct runs beside the pancreas, meets the pancreatic duct and empties into the duodenum.'),
      pic('s197', 197, 1000, 803, 'Liver lobules: the plan, the portal triad and the view under the microscope.',
        '(a) The liver is built of hexagonal lobules with a central vein in the middle. (b) Plates of hepatocytes lie between the sinusoids, which carry blood from the portal triad at each corner to the central vein. (c) In the stained section the letters mark the central vein (C), portal vein (PV), bile duct (B), hepatic artery (HA), lymphatic (L) and hepatocytes (H).'),
      pic('s198', 198, 1000, 649, 'One liver sector: blood flows one way and bile the other.',
        'Branches of the hepatic artery and portal vein feed the sinusoids, where Kupffer cells (macrophages) sit in the wall. Blood flows towards the branch of the hepatic vein (the central vein). Bile goes the opposite way: liver cells put it into the bile canaliculus, which drains towards the branch of the bile duct.'),
    ],
    'The gallbladder': [
      pic('s206', 206, 220, 229, 'How a gallbladder cell concentrates bile.',
        'Na⁺ enters in exchange for H⁺ (NHE); the H⁺ comes from CO₂ and water. Cl⁻ and HCO₃⁻ are absorbed too, and the Na⁺ pump on the base moves Na⁺ out. Water follows the salt through and between the cells into the capillary, while the bile acid anions (BA⁻) stay behind in the lumen, so the bile becomes concentrated.'),
    ],
    'What bile does and how it is released': [
      pic('s205', 205, 433, 257, 'The circulation of bile: liver, gallbladder, duodenum and back from the ileum.',
        'The liver cells put bile acids, cholesterol, water and ions into the bile; the ducts add HCO₃⁻, Na⁺ and water under secretin; the gallbladder absorbs Na⁺, Cl⁻, HCO₃⁻ and water to concentrate the bile and contracts to CCK and ACh; the bile enters the duodenum. At the ileum the bile acids are absorbed and return to the liver in the portal blood (the enterohepatic circulation).'),
      pic('s210', 210, 960, 720, 'Control of bile secretion.',
        '1: the vagus nerve stimulates the liver to make bile. 2: fatty acids and amino acids in the chyme release CCK, and acid chyme releases secretin, both from enteroendocrine cells in the small-intestine lining. 3: CCK makes the gallbladder contract. 4: secretin increases the flow of HCO₃⁻-rich bile from the liver.'),
    ],
  },
};
