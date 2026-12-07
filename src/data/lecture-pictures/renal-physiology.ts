// Renal Physiology → the lecture's own pictures, shown in the lessons (owner, 2026-12-07).
// Each is an image embedded in "renal system.pptx", resized (at most 960 px) into
// public/figures/renal-physiology/n1-s<slide>-<image>.jpg. Slides that are only text, a photo of a
// urine sample and a table too small to read are left out.
// Merged into SLIDE_PICTURES (data/slide-pictures.ts); see data/lecture-pictures/cardiovascular-physiology.ts.
import type { Illustration } from '@/data/illustrations';

const lesson = (n: number) => `renal-physiology-${n}`;

const pic = (slide: number, image: string, width: number, height: number, caption: string, note: string): Illustration => ({
  src: `/figures/renal-physiology/n1-s${slide}-${image}.jpg`,
  width,
  height,
  caption,
  credit: `Lecture slide ${slide}, Renal System (Physiology)`,
  sourceUrl: '',
  note,
  slide,
});

/** lesson id → reading-section title → its pictures. */
export const RENAL_SLIDE_PICTURES: Record<string, Record<string, Illustration[]>> = {
  [lesson(1)]: {
    'The urinary system': [
      pic(3, 'image1', 809, 800, 'The urinary system: kidneys, ureters, bladder and urethra, with the great vessels.',
        'Follow the urine: made in the kidneys, carried down the ureters, stored in the bladder and passed out through the urethra. Each kidney has a renal artery bringing blood in and a renal vein taking it out to the inferior vena cava; the aorta lies beside them.'),
    ],
    'Gross structure': [
      pic(8, 'image2', 600, 479, 'A kidney cut open: cortex, medulla, pyramids, calyces and pelvis.',
        'Work from the outside in: the cortex, then the medulla made of renal pyramids (separated by the renal columns), then the papilla at each pyramid’s tip, which drains into a minor calyx, a major calyx and the renal pelvis, and finally the ureter. The renal artery, vein and pelvis enter and leave at the hilum.'),
    ],
    'Two kinds of nephron': [
      pic(10, 'image3', 800, 659, 'A cortical nephron and a juxtamedullary nephron in the kidney.',
        'The two kinds differ in where the glomerulus sits and how far the loop of Henle reaches. A cortical nephron has a short loop that stays mostly in the cortex; a juxtamedullary nephron lies near the medulla and has a long loop that dips deep into it, which is what lets the kidney make concentrated urine.'),
    ],
    'The vascular component': [
      pic(14, 'image4', 960, 720, 'The blood vessels of a nephron.',
        'Trace the blood: afferent arteriole → glomerulus → efferent arteriole → peritubular capillaries around the tubule. In juxtamedullary nephrons the efferent arteriole also gives off the vasa recta, long hairpin vessels that run alongside the loop of Henle. The slide notes that 85% of nephrons are cortical and 15% juxtamedullary.'),
    ],
    'The tubular component': [
      pic(19, 'image5', 960, 737, 'The parts of a nephron in order.',
        'Read it as the path of the filtrate: Bowman’s capsule around the glomerulus, the proximal tubule, the loop of Henle (down and back up), the distal tubule, then the collecting duct that is shared by many nephrons. The dotted line is the border between the cortex above and the medulla below.'),
    ],
    'The juxtaglomerular apparatus': [
      pic(22, 'image6', 689, 502, 'The juxtaglomerular apparatus beside the renal corpuscle.',
        'It forms where the distal tubule touches the arterioles of its own glomerulus. The macula densa cells of the tubule sense the fluid passing by; the granular cells of the afferent arteriole release renin; the extraglomerular mesangial cells link the two. Together they control the glomerular filtration rate and the blood pressure.'),
    ],
  },
  [lesson(2)]: {
    'The filtration barrier': [
      pic(25, 'image7', 750, 534, 'The filtration membrane: a pore, a basement membrane and a slit.',
        'Fluid has to cross three layers. 1: the pores (fenestrae) of the glomerular capillary endothelium keep back blood cells. 2: the basal lamina keeps back large proteins. 3: the slits between the foot processes of the podocytes keep back medium-sized proteins. What gets through is the filtrate in the capsular space.'),
    ],
    'Net filtration pressure': [
      pic(27, 'image8', 726, 421, 'The three pressures that decide the net filtration pressure.',
        'One pressure pushes fluid out and two push back: the glomerular blood hydrostatic pressure (55 mmHg) minus the capsular hydrostatic pressure (15 mmHg) and the blood colloid osmotic pressure (30 mmHg) leaves a net filtration pressure of 10 mmHg.'),
    ],
    'Extrinsic control': [
      pic(39, 'image9', 960, 535, 'The renin–angiotensin–aldosterone system.',
        'A fall in the blood pressure or perfusion of the kidney makes the juxtaglomerular cells release renin. Renin turns angiotensinogen (made in the liver) into angiotensin I, and the angiotensin-converting enzyme (ACE), mainly in the lungs, turns this into angiotensin II. Angiotensin II then constricts arterioles, makes the adrenal cortex release aldosterone and the pituitary release ADH, so salt and water are kept and the blood volume and pressure rise.'),
      pic(40, 'image10', 960, 868, 'How the body defends the glomerular filtration rate when the blood pressure falls.',
        'Four columns, from left to right: the myogenic mechanism (the afferent arteriole relaxes when stretch falls), the tubuloglomerular mechanism (the macula densa releases signals that dilate the afferent arteriole and release renin), the hormonal renin–angiotensin–aldosterone mechanism, and neural control through the sympathetic nerves. The first two are intrinsic, the last two extrinsic. All of them aim to restore the GFR and the systemic blood pressure.'),
    ],
  },
  [lesson(3)]: {
    'Reabsorption and its routes': [
      pic(43, 'image11', 600, 352, 'The two routes across the tubular epithelium.',
        'A substance can go through the cells (transcellular transport, through carriers and channels in the membrane on each side) or between them (paracellular transport, through the tight junctions). Which route is used depends on the substance.'),
    ],
    'Glucose, amino acids and the tubular maximum': [
      pic(50, 'image12', 670, 440, 'Transport in a proximal tubule cell.',
        'The sodium–potassium pump on the blood side (primary active transport, red) keeps the sodium inside the cell low. Sodium then enters from the lumen with glucose, amino acids and other solutes by secondary active transport (dotted red). Water, urea and chloride follow by passive routes, and everything ends in the peritubular capillary. The carriers for glucose can be saturated, which is why there is a tubular maximum.'),
    ],
    'Segment by segment': [
      pic(54, 'image13', 841, 597, 'Ion transport in the thick ascending limb of the loop of Henle.',
        'Na⁺, K⁺ and 2Cl⁻ enter the cell together on one carrier from the lumen, driven by the low sodium inside the cell that the Na⁺/K⁺ pump on the blood side maintains. Chloride and potassium then leave the cell through channels. This segment pumps salt out without letting water follow, which makes the urine dilute here and builds the gradient in the medulla.'),
      pic(56, 'image14', 960, 571, 'The functional anatomy of a nephron, segment by segment.',
        'A map of the whole nephron with a box for each part: the renal corpuscle (filtration), the proximal convoluted tubule (reabsorbs most of the filtrate), the loop of Henle, the distal convoluted tubule and the collecting duct, which fine-tunes the urine under hormonal control.'),
    ],
    'Tubular secretion': [
      pic(63, 'image16', 960, 680, 'Potassium secretion by a principal cell of the late distal tubule and collecting duct.',
        'The Na⁺/K⁺ pump on the blood (basolateral) side pushes K⁺ into the cell. K⁺ then leaves through channels on the lumen (apical) side into the tubular fluid and is lost in the urine. This is why the principal cells are the place where aldosterone and the potassium level control potassium excretion.'),
    ],
  },
  [lesson(4)]: {
    'The countercurrent multiplier': [
      pic(69, 'image17', 500, 375, 'The countercurrent multiplier in four steps.',
        'Go round the circle: (1) the ascending limb keeps pumping salt out into the medulla; (2) the more salty the surroundings, the more water leaves the descending limb by osmosis; (3) the more water leaves, the saltier the fluid that reaches the ascending limb; (4) the saltier the fluid there, the more salt the ascending limb can pump out. Each step multiplies the effect of the last.'),
      pic(70, 'image18', 960, 563, 'Osmolarity along the nephron loop: concentrated at the bend, dilute at the top.',
        'In the descending limb water moves out and the fluid becomes more concentrated, reaching its highest osmolarity at the bend (1200 mOsm in the picture). In the ascending limb Na⁺ and Cl⁻ are pumped out but water cannot follow, so the fluid that leaves the loop is dilute (100 mOsm): hypo-osmotic to the interstitial fluid.'),
      pic(71, 'image19', 960, 534, 'The medullary osmotic gradient and what each limb does.',
        'The numbers on the left show the osmolarity of the medulla rising from 300 at the border with the cortex to 1400 at the tip of the papilla. The descending limb is permeable to water but not to ions; the thick ascending limb is impermeable to water and pumps out Na⁺, K⁺ and Cl⁻.'),
    ],
    'The countercurrent exchanger': [
      pic(75, 'image20', 960, 640, 'The vasa recta preserves the gradient, and the collecting duct uses it.',
        'Left: blood flows down and up the vasa recta in opposite directions, so it picks up water and salt without washing away the medullary gradient. Right: under ADH, the collecting duct lets water leave into the concentrated medulla, so a small volume of concentrated urine is passed.'),
      pic(77, 'image22', 476, 555, 'The nephron, the vasa recta and the medullary gradient together.',
        'The whole mechanism on one picture: the loop of Henle and the vasa recta lie side by side in the same gradient, which rises from about 300 in the cortex to 1200–1400 in the inner medulla, and the collecting duct on the right runs down through it.'),
    ],
    'ADH': [
      pic(80, 'image23', 960, 720, 'The ADH feedback loop for the water content of the blood.',
        'Two sides of one loop. Left: too much salt or sweating makes the blood’s water content low, so the brain makes more ADH, the kidney reabsorbs more water and passes a low volume of concentrated urine. Right: drinking too much makes the water content high, so less ADH is made and a large volume of dilute urine is passed. Both bring the water content back to normal.'),
    ],
  },
  [lesson(5)]: {
    'Normal urine': [
      pic(97, 'image25', 400, 249, 'What the solids in urine are made of.',
        'Most of the dissolved material in urine is urea (56%), followed by chloride (14%) and sodium (8%). Creatinine, potassium, sulphate, phosphate, amino acids, uric acid and ammonia are smaller parts.'),
    ],
  },
  [lesson(6)]: {
    'The bladder': [
      pic(101, 'image26', 960, 394, 'The wall and outlet of the bladder.',
        'The ureters open into the bladder at the back; the triangle between their openings and the urethra is the trigone. The wall is lined by transitional epithelium (the mucosa), with a submucosa, the thick detrusor muscle and an outer layer. At the outlet are the internal urethral sphincter and, lower down, the external urethral sphincter.'),
      pic(102, 'image27', 550, 458, 'The bladder and urethra in a man, labelled.',
        'Find the ureter and its opening, the smooth muscle of the bladder wall, the prostate gland, and the two sphincters. The internal sphincter is smooth muscle at the neck of the bladder; the external sphincter is skeletal muscle lower down in the urethra, so only the external one is under voluntary control.'),
    ],
    'Nerve supply': [
      pic(106, 'image28', 946, 924, 'The nerves of the bladder.',
        'Three pairs of nerves: the hypogastric nerves (sympathetic, from the lower thoracic and upper lumbar cord, T10–L2), the pelvic nerves (parasympathetic, from the sacral cord S2–S4) and the pudendal nerve (somatic, from S2–S4, to the external sphincter). Afferent fibres from the stretch receptors travel back in the pelvic nerves.'),
    ],
    'Storage': [
      pic(116, 'image30', 523, 640, 'The storage reflexes.',
        'While the bladder fills, stretch receptors send signals to the sacral cord. The sympathetic efferents inhibit the detrusor and close the internal sphincter, and the somatic efferents contract the external sphincter, so the urine is kept in. The pontine storage centre supports this.'),
    ],
    'Voiding': [
      pic(115, 'image29', 960, 608, 'Storage (A) and micturition (B) compared.',
        'In A the pontine storage centre is in charge: the hypogastric nerve contracts the outlet and inhibits the detrusor, and the pudendal nerve keeps the external sphincter closed. In B the pontine micturition centre, which is under the influence of the periaqueductal grey (PAG), takes over: the pelvic nerve contracts the detrusor and the sphincters relax.'),
      pic(117, 'image31', 511, 642, 'The micturition reflex.',
        'Stretch of the bladder wall sends impulses to the sacral cord and to the pontine micturition centre. The parasympathetic efferents then stimulate the detrusor and open the internal sphincter, the sympathetic and somatic efferents are inhibited, and the external sphincter relaxes, so the bladder empties.'),
    ],
  },
  [lesson(7)]: {
    'The lungs': [
      pic(131, 'image32', 784, 403, 'Carbon dioxide leaving the tissues and carried in the blood.',
        'Carbon dioxide made by the tissue cells diffuses into the blood and a red cell. There it combines with water to form carbonic acid, which splits into H⁺ and bicarbonate; the H⁺ is buffered by haemoglobin and bicarbonate leaves in exchange for chloride (the chloride shift). It is also carried as carbaminohaemoglobin or dissolved. In the lungs these steps run backwards and the CO₂ is breathed out, which is how the lungs remove the volatile acid.'),
    ],
    'The kidneys': [
      pic(141, 'image36', 960, 649, 'Reabsorbing bicarbonate in the proximal tubule.',
        'H⁺ secreted into the filtrate combines with filtered HCO₃⁻ to form carbonic acid, which breaks down into CO₂ and water. The CO₂ diffuses into the tubule cell, where carbonic anhydrase rebuilds carbonic acid, which splits again into H⁺ (secreted) and HCO₃⁻ (returned to the blood with sodium). The filtered bicarbonate is thus recovered rather than lost.'),
      pic(145, 'image37', 960, 740, 'The type A intercalated cell secretes H⁺ and makes new bicarbonate.',
        'Here the H⁺ pumped into the lumen is buffered by phosphate (HPO₄²⁻ becomes H₂PO₄⁻) and is lost in the urine, while the new HCO₃⁻ made in the cell passes to the blood. It is a gain of base for the body: the “new” bicarbonate.'),
      pic(147, 'image38', 960, 863, 'Ammonium: a second way to excrete H⁺ and make new bicarbonate.',
        'The proximal tubule cell breaks down glutamine into NH₄⁺ and HCO₃⁻. The NH₄⁺ is secreted into the filtrate (taking the place of H⁺ on a carrier) and lost in the urine, and the HCO₃⁻ goes to the blood. The cell can make more of this in a long-lasting acidosis.'),
      pic(149, 'image39', 690, 763, 'The type B intercalated cell works the other way, in alkalosis.',
        'In alkalosis the type B cell secretes bicarbonate into the lumen to be excreted and reabsorbs H⁺ into the blood, which lowers the blood pH back towards normal: the reverse of the type A cell.'),
    ],
  },
};
