// The easy-reading text of this topic (Settings → Easy reading, data/easy-reading/index.ts): lesson id → section index → paragraphs.
// The notes everyone else reads are in data/teaching/. Line syntax: data/lesson-marks.ts. Written with scripts/reading/apply.mjs.
import type { Teaching } from '@/data/teaching/types';

export const teaching: Teaching = {
  "vitamin-a-and-vision-1": {
    "0": [
      "==Vitamin A is a family of **fat-soluble** compounds.==",
      "### 1. The three forms\n| Form | What it is | What it does |\n| **Retinol** | The alcohol | It is carried and stored in the body |\n| **Retinal** | The aldehyde | It is used in **vision** |\n| **Retinoic acid** | The acid | It acts in the nucleus to control gene transcription |",
      "### 2. How one form becomes another\n>> Retinyl esters\n>> (hydrolysis) **Retinol**\n>> (alcohol dehydrogenase, *reversible*) **Retinal**\n>> (*irreversible*) **Retinoic acid**\n!! Once made, retinoic acid cannot be turned back into retinal or retinol.",
      "### 3. Where we get it\n:: Animal foods | Liver, eggs, milk and fish oils. | They give *preformed* vitamin A, as retinyl esters.\n:: Plant foods | They give **provitamins**, called carotenes. | The most important is **β-carotene**.",
      "### 4. β-Carotene\n>> β-Carotene :: A symmetrical molecule\n>> (**β-carotene dioxygenase** in the intestinal mucosa cuts it in the middle) Two molecules of **retinal**\nIn practice less than two are obtained, because the conversion is incomplete."
    ],
    "1": [
      "==Retinyl esters in food must be digested first. The liver then stores vitamin A for many months.==",
      "### 1. From food to the liver\n>> Retinyl esters in food\n>> (pancreatic enzymes hydrolyse them in the intestinal lumen) Free retinol\n>> (taken up by) Mucosal cells\n>> (joined to a fatty acid again) Retinyl esters :: By an acyl-CoA retinol acyltransferase, also called a retinol fatty-acyl coenzyme A ligase\n>> (packed into) **Chylomicrons** :: They go into the lymph and then the blood\n>> (chylomicron remnants are taken up by) **Liver**",
      "### 2. From the liver to the tissues\n>> Retinyl esters stored in **stellate (Ito) cells**\n>> (hydrolysed when the tissues need vitamin A) Retinol\n>> (carried in the blood on) **Retinol-binding protein** :: Made in the liver, and joined to **transthyretin** so it is not lost in the urine\n>> Target cells :: They convert it to retinal or retinoic acid\n!! **Common trap:** The store is in the stellate cells, *not* in the Kupffer cells. Kupffer cells are the liver’s macrophages."
    ],
    "2": [
      "==Vitamin A is needed for vision, for healthy epithelia and for growth.==",
      "### 1. What it does\n| Form | Its job |\n| **Retinal** | Joined to opsins, it forms the photopigments of the rods and cones |\n| **Retinoic acid** | It binds to nuclear receptors and switches on the genes that control the growth and differentiation of epithelial cells |\n- This is why it is needed for the integrity of the skin, the cornea and the mucous membranes.\n- It is also needed for embryonic development and for immune function.",
      "### 2. Deficiency, in order\n>> **Night blindness** (nyctalopia) :: The earliest symptom. The person cannot see in dim light.\n>> (prolonged) **Xerophthalmia** :: Dry, keratinised epithelia, with Bitot’s spots\n>> **Keratomalacia** :: The cornea softens and ulcerates\n- The retina suffers first because the rods need a steady supply of retinal.\n- ==Keratomalacia is a common cause of preventable blindness in children.==\n- Children with deficiency get more infections, such as measles.",
      "### 3. Too much is dangerous\nVitamin A is stored in the liver, so it can build up. This is acute or chronic **hypervitaminosis**.\n- Headache\n- Bone pain\n- Dry skin\n- Liver damage\n- **Birth defects**, if high doses are taken early in pregnancy"
    ]
  },
  "vitamin-a-and-vision-2": {
    "0": [
      "==The retina has two kinds of **photoreceptor**: rods and cones.==",
      "### 1. Rods and cones\n| | Rods | Cones |\n| **Light they need** | Very little. They are very sensitive. | More |\n| **Colour** | No | Yes, and the vision is sharp |\n| **Types** | One | Three, with pigments for red, green and blue light |\n!! **Common trap:** The cone is *not* the only kind of photoreceptor in the retina.",
      "### 2. The light-sensitive molecule\nIn both, it has two parts: **opsin**, a protein, and **retinal**, from vitamin A.\n==**Rhodopsin**, the pigment of the rods, is opsin with **11-cis-retinal**.==",
      "### 3. The parts of a photoreceptor\n:: Outer segment | A stack of membrane discs (**lamellae**). | The discs are packed with pigment.\n:: Inner segment | It has the nucleus and many mitochondria. | It is *very* active, not inert. | It gives energy to pump ions all the time and to renew the discs."
    ],
    "1": [
      "==**Retinal** is well suited to be the detector of light.==",
      "### 1. Why it absorbs light\n>> Retinal is a **polyene** :: Alternating single and double bonds. There are six double bonds, with the one in the ring.\n>> A long unsaturated electron network\n>> Its electrons absorb **visible** light :: A photon can excite it\nIn the opsin, its absorption falls in the visible range. This is why retinal is the **chromophore**.",
      "### 2. Two more useful properties\n- **Fast:** A photon turns 11-cis-retinal to all-trans-retinal in about a **picosecond**.\n- **Large change:** The bent *cis* molecule straightens. This forces the protein around it to change shape.",
      "### 3. How it is held\nRetinal is *not* loosely attached. Its aldehyde group is linked by a **Schiff base** (an imine) to the amino group of a **lysine** of the opsin. The pigment stays stable until light acts."
    ],
    "2": [
      "==Light changes retinal from **11-cis** to **all-trans**.==",
      "### 1. What light does to rhodopsin\n>> Rhodopsin (11-cis)\n>> (a photon is absorbed) Bathorhodopsin\n>> Lumirhodopsin\n>> Metarhodopsin I\n>> **Metarhodopsin II** :: The active form that starts the visual cascade\n>> (the Schiff base is hydrolysed) All-trans-retinal || Opsin\nThis multi-stage change in shape is called **bleaching** or **photolysis**, because the pigment loses its colour.\n!! **Common trap:** Light causes *cis to trans*, not trans to cis.",
      "### 2. The visual cycle: making rhodopsin again\n>> All-trans-retinal\n>> (reduced) All-trans-retinol\n>> (taken to the **pigment epithelium**, where retinal isomerase acts) 11-cis-retinol\n>> (oxidised) 11-cis-retinal\n>> (returns to the photoreceptor and joins opsin) Rhodopsin",
      "### 3. Why vitamin A matters here\nPart of the retinal is lost. It is replaced from the vitamin A of the blood. ==This is why a lack of vitamin A impairs vision.=="
    ],
    "3": [
      "==In a dark room we are almost blind at first, and then slowly we begin to see. This is **dark adaptation**.==",
      "### 1. Dark and light adaptation\n| | In the dark | In bright light |\n| **Pigment** | Rhodopsin is regenerated. Enzymes of the visual cycle, such as retinal isomerase, restore 11-cis-retinal. | Much of it is bleached |\n| **Intact photoreceptor molecules** | They increase | They decrease |\n| **Sensitivity** | The rods become many thousand times more sensitive over about **half an hour** | It falls. More photons are needed for the same response. |\n| **Which cells carry vision** | Mostly the rods, the most sensitive cells | The cones |",
      "### 2. Careful with “only”\n?? Do only cones work in the dark?\n=> No. This is wrong.\n?? Do only rods work in the dark, in all conditions?\n=> No. Rods dominate in the dark, but this statement is a simplification. Both rods and cones adapt."
    ]
  },
  "vitamin-a-and-vision-3": {
    "0": [
      "==A rod is unusual: it is active in the *dark*, and light switches it off.==",
      "### 1. The dark current\n>> **cGMP** (cyclic GMP) holds channels open in the outer segment\n>> Sodium and calcium ions enter :: This is the **dark current**\n>> The membrane stays depolarised :: About **−40 mV**\n>> The rod releases **glutamate** all the time\nThe Na⁺–K⁺ ATPase of the inner segment pumps the sodium out.",
      "### 2. cGMP is the messenger\nThe pigment is in the discs, but the channels are in the plasma membrane. cGMP links the two, as an internal transmitter. The evidence:\n- The cGMP level in the cytosol *falls* after light is absorbed.\n- The activity of **phosphodiesterase**, the enzyme that destroys cGMP, *increases* after light is absorbed.\n- The ion channels in the plasma membrane of the outer segment close.\n- Adding cGMP to the inside of the cell holds the channels open. They close when cGMP is used up."
    ],
    "1": [
      "==One photon starts a cascade that destroys cGMP.==",
      "### 1. The cascade\n>> Metarhodopsin II :: Activated rhodopsin acts as a receptor\n>> (activates the G protein) **Transducin** :: It sits on the disc membrane, and exchanges GDP for **GTP**\n>> (its α-subunit with GTP leaves the βγ subunits and activates) **Phosphodiesterase**\n>> (hydrolyses cGMP to) 5′-GMP :: cGMP in the cytosol falls\n!! **Common trap:** On photolysis transducin gains *GTP*. It does not gain GDP or ATP.",
      "### 2. How big is the signal?\n>> One photolysed rhodopsin\n>> Hundreds of transducin molecules\n>> Each active phosphodiesterase destroys thousands of cGMP molecules\n>> Hundreds of channels close\n==This is why a rod can respond to a single photon.=="
    ],
    "2": [
      "==With the channels shut, the rod becomes more negative. It **hyperpolarises**.==",
      "### 1. From closed channels to the optic nerve\n>> cGMP-gated channels shut\n>> Sodium no longer enters :: The Na⁺–K⁺ ATPase and the potassium channels of the inner segment go on working\n>> The inside becomes more negative :: Up to about **−70 mV**\n>> Less glutamate is released\n>> Bipolar cells\n>> Ganglion cells :: They fire the impulses in the optic nerve\nThis is the **receptor potential**. It is the opposite of most sensory cells, which depolarise.",
      "### 2. What happens to calcium?\n>> Calcium entry stops\n>> (but the exchanger keeps pumping it out) Calcium inside the cell *falls* :: The Na⁺/Ca²⁺–K⁺ exchanger\n>> This fall starts the **recovery**",
      "### 3. Common traps\n?? Is the Na⁺–K⁺ pump inactivated by light?\n=> No.\n?? Is calcium released from the lamellae?\n=> No."
    ],
    "3": [
      "==The cascade must be turned off quickly, so the rod can respond to the next change in light.==",
      "### 1. Three things turn it off\n:: 1. Transducin stops itself | Its α-subunit is a **GTPase**. | It hydrolyses GTP to GDP and inorganic phosphate, *not* GDP to GMP. | This also turns off the phosphodiesterase.\n:: 2. Rhodopsin is blocked | **Rhodopsin kinase** phosphorylates its carboxyl terminus at several serine residues. | **Arrestin** then binds. | It can no longer activate transducin.\n:: 3. cGMP is made again | The fall in calcium switches on **guanylate cyclase**, through calcium-sensing proteins. | It makes cGMP from GTP. | The channels re-open.",
      "### 2. Light and recovery side by side\nMost questions swap one for the other.\n| | In light | In recovery |\n| **Phosphodiesterase** | Active | Switched off |\n| **Guanylate cyclase** | | Active |\n| **cGMP** | Falls | Rises |\n| **Channels** | Close | Open |\n| **Calcium in the rod** | Falls | |\n| **Membrane** | More negative (hyperpolarised) | Returns to its dark level |\n!! **Calcium is the link.** Its fall in light starts guanylate cyclase, and so begins recovery. Low calcium *stimulates* the enzyme. It does not inhibit it."
    ]
  }
};
