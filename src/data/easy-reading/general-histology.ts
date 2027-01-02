// The easy-reading text of this topic (Settings → Easy reading, data/easy-reading/index.ts): lesson id → section index → paragraphs.
// The notes everyone else reads are in data/teaching/. Line syntax: data/lesson-marks.ts. Written with scripts/reading/apply.mjs.
import type { Teaching } from '@/data/teaching/types';

export const teaching: Teaching = {
  "histology-1": {
    "0": [
      "==Epithelial tissue covers the surfaces of the body, lines its cavities and ducts, and forms glands.==",
      "### 1. What makes it epithelium\n- **Cells:** They are tightly packed, with little material between them.\n- **Polarity:** Each cell has a free **apical** surface at the top, a **lateral** surface joined to its neighbours and a **basal** surface at the bottom.\n- **Base:** The basal surface rests on a **basement membrane**.\n- **Blood:** ==It has *no* blood vessels of its own.== It is fed by diffusion from the connective tissue below.\n- **Nerves:** It is richly supplied with nerves.\n- **Renewal:** It is exposed to wear, so it renews itself all the time.",
      "### 2. How epithelia are named\n==The name comes from two things: the number of cell layers, and the shape of the surface cells.==\n| Epithelium | What it looks like | Where it is found |\n| **Simple squamous** | One layer of flat cells | Alveoli, blood vessels (endothelium) and body cavities (mesothelium) |\n| **Simple cuboidal** | One layer of cube-shaped cells | Many ducts and the thyroid follicles |\n| **Simple columnar** | One layer of tall cells | The gut |\n| **Pseudostratified** | It looks layered, but every cell touches the basement membrane | The respiratory tract |\n| **Stratified squamous, keratinised** | Two or more layers, with keratin | The skin |\n| **Stratified squamous, non-keratinised** | Two or more layers, no keratin | The oesophagus and vagina |\n| **Transitional (urothelium)** | Layers that can stretch | The urinary passages |",
      "!! **Why does pseudostratified epithelium look layered?** The nuclei lie at different levels.",
      "### 3. What stands on the apical surface\n:: Microvilli | Small finger-like projections. | They increase the absorbing surface. | On the cells of the small intestine they form the **striated** or **brush border**.\n:: Cilia | Longer projections that move. | They contain microtubules. | They sweep mucus along the airways.\n!! **Common trap:** Cilia do *not* form the brush border. Microvilli do."
    ],
    "1": [
      "==Epithelial cells are held together by a set of **junctions**, which lie in a fixed order from the apex downwards.==",
      "### 1. The junctional complex, from top to bottom\n>> Zonula occludens (tight junction) :: A continuous belt of fused membrane proteins\n>> (below it) Zonula adherens :: A belt of cadherin and actin filaments\n>> (below it) Macula adherens (desmosome) :: A spot-like button linked to keratin filaments",
      "### 2. What each junction does\n| Junction | Its job |\n| **Tight junction** | It seals the space between cells, so substances must pass *through* the cells. It also keeps the apical and basolateral membrane proteins apart. |\n| **Zonula adherens** | It holds the cells together. |\n| **Desmosome** | It resists shearing forces. Its keratin filaments are intermediate filaments. |\n| **Gap junction** | It is a cluster of channels called **connexons** that join the cytoplasm of two cells. Ions and small molecules can pass. |\n| **Hemidesmosome** | It looks like half a desmosome. It joins the *base* of a cell to the basement membrane. |",
      "### 3. Why gap junctions matter\n==They let cells work together at the same time, as in cardiac and smooth muscle.==",
      "!! **Common trap:** A hemidesmosome is *not* found between two neighbouring cells. Tight junctions, adherens junctions, desmosomes and gap junctions are."
    ],
    "2": [
      "==Glands form from epithelium that sinks into the connective tissue below.==",
      "### 1. Exocrine and endocrine glands\n:: Exocrine gland | It keeps its **duct**. | Its secretion reaches a surface or a cavity.\n:: Endocrine gland | It loses its duct. | It releases **hormones** into the blood.\n!! **In a slide:** Clusters of epithelial cells buried in connective tissue, with no ducts, mean an *endocrine* gland.\nA single cell can also be a gland. The **goblet cells** of the airways and gut make mucus.",
      "### 2. Three ways to secrete\n| Type | What happens to the cell | Example |\n| **Merocrine** | The product leaves by exocytosis through the apical membrane. The cell is unharmed. This is the most common way. | Salivary glands and pancreas |\n| **Apocrine** | A part of the apical cytoplasm is pinched off with the product. | Lipid of the mammary gland |\n| **Holocrine** | The whole cell fills with product, dies and is released. | Sebaceous glands of the skin |",
      "### 3. What the gland makes\n:: Serous cells | Rounded, with basal nuclei. | They make a watery secretion rich in enzymes.\n:: Mucous cells | Pale, foamy cytoplasm with flattened basal nuclei. | They make mucus.\n:: Mixed glands | They have both kinds of cell. | The serous cells often sit in caps, called **demilunes**, round the mucous acini.",
      "### 4. The path of saliva\nThe duct system starts with the intercalated ducts.\n>> Acinus :: **Myoepithelial cells** around it squeeze the secretion out\n>> Intercalated duct\n>> (joins) Striated duct :: It modifies the saliva\nThe striped base of a striated duct comes from its infolded membrane and its mitochondria.",
      "!! **How to spot the pancreas:** It is purely serous, has *no* striated ducts, and has long intercalated ducts and centroacinar cells."
    ]
  },
  "histology-2": {
    "0": [
      "==Connective tissue is made of **cells** scattered in an **extracellular matrix**.== The matrix is made of two things: fibres and ground substance.",
      "### 1. Fibroblasts\nThe **fibroblast** is the resident cell of connective tissue.\n- **Main job:** ==It makes the fibres and the ground substance.==\n- **Ground substance:** It makes the glycosaminoglycans, also called acid mucopolysaccharides.\n- **In injury:** It is important in **wound healing**.\n- **Less active form:** The **fibrocyte**.",
      "### 2. Which cell makes which matrix?\n| Tissue | Cell that makes its fibres and glycosaminoglycans |\n| Connective tissue | **Fibroblast** |\n| Cartilage | **Chondroblast** |\n| Bone | **Osteoblast** |\n!! **Common trap:** Macrophages and plasma cells do *not* make fibres or glycosaminoglycans. They are synthesised only by the cells in the table.",
      "### 3. Macrophages\n==The **macrophage** is the main phagocyte of connective tissue.==\n>> Blood monocyte\n>> (enters the tissue and becomes) Macrophage\n>> (it does four things) Engulfs :: Bacteria, dead cells and debris || Presents :: Antigens to lymphocytes || Secretes :: Cytokines that help inflammation and repair || Fuses :: With others into giant cells",
      "### 4. The other cells\n:: Mast cell | Its granules hold **histamine** and **heparin**. | It causes the early reactions in allergy.\n:: Plasma cell | It secretes **antibodies**. | It comes from the B lymphocyte.\n:: Neutrophil and eosinophil | They are white blood cells. | They migrate into the tissue in inflammation.\n:: Adipocyte | It stores **fat**.",
      "### In short\n@@ Fibroblast | Makes fibres and ground substance\n@@ Macrophage | Engulfs, and comes from monocytes\n@@ Mast cell | Early allergy\n@@ Plasma cell | Antibodies\n@@ Adipocyte | Fat"
    ],
    "1": [
      "==**Collagen** is the commonest protein of the body, and it has many types.==",
      "### 1. The types of collagen\n| Type | What it forms | Where it is found |\n| **Type I** | Thick bundles. It is the most abundant type. | Bone, tendon, ligament, dermis and fibrocartilage |\n| **Type II** | Thin fibrils | Hyaline and elastic cartilage |\n| **Type III** | A fine meshwork of **reticular** fibres that supports the soft organs | Lymph nodes, spleen, liver, bone marrow and the early scar |\n| **Type IV** | A mesh, *not* fibres | The basal lamina under epithelia |",
      "### 2. Elastic fibres\n==Elastic fibres can **stretch and recoil**.==\n- **Made of:** **Elastin** on a scaffold of **fibrillin**.\n- **Organs:** They are abundant in the walls of the large arteries, the lung and the skin.\n- **Ligaments:** They form elastic connective tissue in the ligamenta flava and the vocal ligaments.",
      "### 3. Test yourself\n?? A technician finds type III collagen. What is the tissue?\n=> Reticular tissue.\n?? Which collagen is in cartilage?\n=> Type II.\n?? Is elastic connective tissue found only in fetuses?\n=> No, that is false. It is present in the adult too."
    ],
    "2": [
      "==Connective tissue proper is classified by the proportion of its fibres and how they are arranged.==",
      "### 1. The three main types\n| Type | Fibres | Where it is found |\n| **Loose (areolar)** | Few, loosely woven fibres and many cells | Between organs, under epithelia and around vessels |\n| **Dense regular** | Parallel bundles of type I collagen | Tendons, ligaments and aponeuroses |\n| **Dense irregular** | Bundles running in all directions | The dermis of the skin and the capsules of organs |",
      "### 2. Why the arrangement matters\n- **Loose:** It fills spaces and supports.\n- **Dense regular:** ==It gives great strength in *one* direction.== Rows of fibroblasts called **tendinocytes** lie between the bundles.\n- **Dense irregular:** ==It resists forces from *any* direction.==",
      "### 3. What is an aponeurosis?\nAn aponeurosis is a **flat fibrous sheet** that joins a muscle to its insertion. The anterior abdominal wall has them.",
      "### 4. Specialised forms\n:: Reticular tissue | The framework of the lymphoid organs and liver.\n:: Adipose tissue | Fat.\n:: Elastic connective tissue | It stretches and recoils.\n:: Blood and lymph | Sometimes counted as *fluid* connective tissues. | They arise from mesenchyme, and their matrix is the plasma."
    ],
    "3": [
      "==White fat stores energy, and brown fat makes heat.== Both are kinds of **adipose** tissue.",
      "### 1. White fat and brown fat\n| Feature | White fat | Brown fat |\n| **Other name** | Unilocular | Multilocular |\n| **Lipid droplets** | One large droplet | Many small droplets |\n| **Nucleus** | Pushed to the edge, like a **signet ring** | In the centre |\n| **Mitochondria** | Few | A very large number, which give it its colour |\n| **Main job** | Stores energy as triglycerides | Produces heat |\n| **Who has it** | It is the commonest fat | Mostly newborns and hibernating animals |\n| **Supply** | Moderate | Rich in blood vessels and sympathetic nerves |\n!! **Under the microscope:** White fat looks like a meshwork of irregular polygonal profiles, because the fat was dissolved out during processing.",
      "### 2. How white fat is released\n>> Noradrenaline from sympathetic nerves || Adrenaline and glucagon\n>> (activate) Hormone-sensitive lipase\n>> (releases) Fatty acids into the blood\n>> (carried on) Albumin",
      "### 3. How brown fat makes heat\n>> The baby is cold\n>> (stimulates) The nervous system\n>> (acts on) Mitochondria with **thermogenin** :: An uncoupling protein\n>> (oxidation of fat gives) Heat, *not* ATP",
      "### 4. Facts that come up in questions\n@@ Body weight | Fat is about **20%** or more of an adult\n@@ Tissue | It is made of *cells*, with few fibres\n@@ Phagocytic? | No\n@@ Jobs | Energy store, heat insulator and shock absorber, which cushions the sole of the foot",
      "### 5. Hormones and fat\n| Fat breakdown and storage respond to | They do *not* respond to |\n| Insulin | Calcitonin |\n| Growth hormone | Erythropoietin |\n| Thyroxine | |\n| Testosterone | |\n| Glucocorticoids | |\n| Noradrenaline | |"
    ]
  },
  "histology-3": {
    "0": [
      "==Cartilage is a firm, flexible connective tissue made of chondrocytes lying in small spaces called lacunae.==",
      "### 1. What it is like\n- **Matrix:** It is rich in glycosaminoglycans and water, and collagen reinforces it.\n- **Supply:** ==It has *no* blood vessels, nerves or lymphatics.==\n- **Food:** It is nourished by diffusion through the matrix. This is why it heals slowly.\n- **Cover:** A **perichondrium** covers it, except on joint surfaces. It has a fibrous outer layer and an inner **chondrogenic** layer.",
      "### 2. The three types of **cartilage**\n| Type | What is in it | Where it is found |\n| **Hyaline** (the commonest) | Fine type II collagen fibrils that are not seen in routine sections | Articular ends of long bones, costal cartilages, nose, larynx, trachea and epiphyseal plates |\n| **Elastic** | Elastic fibres as well. It is more flexible and keeps its shape. | External ear, auditory tube and epiglottis |\n| **Fibrocartilage** | Thick type I collagen bundles between rows of chondrocytes, and *no* perichondrium | Intervertebral discs, pubic symphysis and menisci |\n!! Fibrocartilage resists both compression and tension. Hyaline cartilage is also the model of most bones in the embryo.",
      "### 3. What cartilage does\n- It gives rigidity to soft tissues that need support, as in the airways and nose.\n- It forms the embryonic model prior to the development of long bone.\n- It provides a smooth, low-friction surface in joints.\n- It allows bones to grow in length at the epiphyseal plate."
    ],
    "1": [
      "==Cartilage can grow in two ways: on its surface, or from inside.==",
      "### 1. Appositional growth (on the surface)\n>> Chondrogenic layer of the perichondrium\n>> (its cells differentiate into) Chondroblasts\n>> (they lay down) New cells and new matrix on the existing **cartilage**",
      "### 2. Interstitial growth (from inside)\n>> Chondrocytes inside the cartilage divide in their lacunae\n>> (they form small clusters) Isogenous groups, or cell nests\n>> (each cell secretes its own) Matrix, which pushes the daughter cells apart\n==The matrix immediately around each nest is called the **territorial matrix**.==",
      "### 3. Compare them\n| | Appositional | Interstitial |\n| **Where** | The surface | Inside |\n| **From** | The perichondrium | Dividing chondrocytes |\n| **When** | Mainly in the adult | Young cartilage and the epiphyseal plate |\n!! Interstitial growth needs a *soft* matrix. In the adult the matrix has stiffened, so growth is mainly appositional."
    ],
    "2": [
      "==Bone is a mineralised connective tissue.==",
      "### 1. The two parts of the matrix\n:: Organic matrix | Mostly type I collagen, with a little ground substance. | It gives **tensile strength**.\n:: Inorganic matrix | Calcium phosphate, as **hydroxyapatite** crystals. | It gives **hardness** and is the main store of calcium.",
      "### 2. The bone cells\n>> Osteoprogenitor cell :: On the bone surfaces\n>> (differentiates into) Osteoblast :: Lays down matrix\n>> (when surrounded by matrix becomes) Osteocyte :: Sits in a lacuna and keeps the bone alive\n- **Osteoblasts** also secrete the hormone **osteocalcin**, which helps to regulate bone formation.\n- **Osteoclasts** are large and multinucleate. ==They come from **monocytes**, and they resorb bone.==",
      "### 3. Compact bone: the **osteon**\nEach osteon is a cylinder.\n- **Centre:** The central (**Haversian**) canal carries blood vessels and nerves.\n- **Around it:** Concentric **lamellae** of matrix.\n- **Between the lamellae:** Lacunae, each with an osteocyte.\n- **Canaliculi:** Thin channels that carry the osteocyte processes. The processes touch through gap junctions and pass nutrients from the canal to the farthest cells.\n- **Volkmann’s canals:** They run at right angles. They link the central canals to each other and to the periosteum.",
      "### 4. Compact and spongy bone\n| | Compact bone | Spongy (cancellous) bone |\n| **Lamellae** | Yes | Yes |\n| **Osteons** | Yes | No |\n| **Form** | Cylinders packed together | A lattice of **trabeculae** filled with marrow |"
    ],
    "3": [
      "==A tooth is built of three hard tissues around a soft pulp.==",
      "### 1. The parts of a tooth\n| Part | What it is | Who makes it |\n| **Enamel** | The hardest tissue of the body, made of calcium hydroxyapatite crystals | **Ameloblasts**, which are epithelial cells |\n| **Dentine** | The bulk of the tooth. It is like bone, but without osteocytes. | **Odontoblasts** |\n| **Cementum** | It covers the root. The periodontal ligament attaches it to the bone. | |\n| **Pulp** | Loose connective tissue in the centre. Its blood vessels and nerves enter through the apical foramen. | |\nOdontoblasts lie at the edge of the pulp. They send long processes into canals in the dentine.",
      "### 2. Can it be replaced?\n?? Can enamel be replaced?\n=> No. The ameloblasts are lost when the tooth erupts, so worn or damaged enamel stays lost.\n?? Can dentine be replaced?\n=> Yes, throughout the life of the tooth. The odontoblasts stay alive.\n?? What if old odontoblasts are lost?\n=> New ones differentiate from pulp cells.",
      "### 3. Dentine after the tooth has formed\n- **Secondary dentine** is laid down slowly.\n- **Tertiary dentine** is made in response to injury."
    ],
    "4": [
      "==Bone forms in two ways: straight from embryonic connective tissue, or by replacing a cartilage model.==",
      "### 1. Intramembranous **ossification**\n>> Mesenchymal cells in a sheet of embryonic connective tissue\n>> (condense and become) Osteoblasts\n>> (secrete) Matrix\n>> (forms) Trabeculae, which fuse\n- **Where:** The flat bones of the skull, most of the mandible and the clavicle.\n- **Link:** It explains the fontanelles of the fetal skull.",
      "### 2. Endochondral ossification\n>> Hyaline cartilage model of the bone\n>> A bone collar forms round the shaft\n>> The cartilage inside calcifies and degenerates\n>> Blood vessels bring osteoblasts\n>> Primary centre :: In the diaphysis\n>> (after birth) Secondary centres :: In the epiphyses",
      "### 3. The epiphyseal plate\nThis plate of cartilage persists between the diaphysis and the epiphysis. ==The bone grows in length here.== Its zones, from the epiphysis towards the shaft:\n1. **Reserve** zone.\n2. **Proliferation** zone, with chondrocytes in stacks.\n3. **Hypertrophy** zone.\n4. **Calcification** zone.\n5. **Ossification** zone, where bone is laid down on the calcified cartilage.",
      "### 4. Later in life\n- **After puberty:** Growth stops. The plate ossifies and fuses, and leaves the epiphyseal line.\n- **All through life:** Osteoclasts and osteoblasts remodel bone.\n- **After the menopause:** Older women lose oestrogen. Resorption increases, and so does the risk of fractures."
    ]
  },
  "histology-4": {
    "0": [
      "==The three types of muscle are told apart in section by the shape of the cell, its nuclei and its striations.==",
      "### 1. Compare the three\n| Feature | **Skeletal** | **Cardiac** | **Smooth** |\n| **Shape** | Very long, unbranched cylinders | Shorter, and they branch | Spindle-shaped |\n| **Nuclei** | Many, flattened, at the periphery | One or two, in the centre | One, in the centre |\n| **Striations** | Yes | Yes | No |\n| **Intercalated discs** | No | Yes | No |\n| **Control** | Voluntary | Involuntary | Involuntary |\n| **Direction** | Fibres run parallel | Fibres run in a branching pattern | |",
      "### 2. Why they look this way\n- **Skeletal:** Many cells fuse to form one fibre, so it is **multinucleated**. The nuclei lie just under the plasma membrane.\n- **Striations:** ==They come from the regular arrangement of actin and myosin.==\n- **Smooth:** It has no striations because its filaments are *not* arranged in sarcomeres. Its cells are joined by gap junctions.",
      "### 3. The intercalated disc\nCardiac fibres join their neighbours end to end here.\n:: Desmosomes and adherens junctions | They hold the cells together.\n:: Gap junctions | They let the impulse spread, so the heart works as a unit.",
      "### 4. Common traps\n?? Are skeletal fibres binucleated?\n=> No. They are multinucleated.\n?? Do cardiac fibres have peripheral nuclei?\n=> No. Their nuclei are in the centre.\n?? Does smooth muscle have intercalated discs?\n=> No.\n?? Must muscle fibres be straight?\n=> No. Cardiac fibres branch."
    ],
    "1": [
      "==Nervous tissue is made of neurons, which carry the impulses, and neuroglia, which support them.==",
      "### 1. The neuron\n>> Dendrites :: Several, and they receive signals\n>> Cell body (soma) :: Large pale nucleus and a prominent nucleolus\n>> Axon :: Single, and it carries signals away\n- **Nissl substance** in the cell body is rough endoplasmic reticulum.\n- Cell bodies grouped *inside* the central nervous system are called **nuclei**.\n- Cell bodies grouped *outside* it are called **ganglia**.",
      "### 2. Myelin\nMyelin is a lipid-rich sheath wrapped around many axons. ==It speeds conduction.==\n| | Peripheral nervous system | Central nervous system |\n| **Made by** | **Schwann cell** | **Oligodendrocyte** |\n| **How much it wraps** | One segment of *one* axon | Segments of *several* axons |\n==The gaps between segments are the **nodes of Ranvier**.==",
      "### 3. The glial cells of the CNS\n:: Astrocytes | They support and keep the ion balance. | With the endothelium of the capillaries they form the **blood–brain barrier**.\n:: Oligodendrocytes | They make myelin.\n:: Microglia | They are the phagocytes.\n:: Ependymal cells | They line the ventricles and the central canal.",
      "### 4. Where they come from\n| Cell | Origin |\n| Astrocytes, oligodendrocytes and ependymal cells | **Neuroepithelium** of the neural tube |\n| Microglia | **Monocyte** lineage (mesoderm, bone marrow) |\n| Schwann cells and satellite cells | **Neural crest** |\n!! Microglia enter the nervous system from the blood line. This is why they act as its macrophages."
    ]
  },
  "histology-5": {
    "0": [
      "==The skin has two layers: the **epidermis**, a keratinised stratified squamous epithelium, and the dermis of connective tissue below it.==",
      "### 1. The life of a keratinocyte, from the bottom up\n>> Stratum basale :: The basal layer, where stem cells divide and renew the epidermis\n>> Stratum spinosum :: Cells joined by desmosomes, the “prickles”\n>> Stratum granulosum :: Keratohyalin granules\n>> Stratum lucidum :: Clear, and only in the thick skin of the palms and soles\n>> Stratum corneum :: Flat dead cells filled with keratin\n!! The stratum corneum gives the **waterproof barrier**.",
      "### 2. The three other cells\n| Cell | What it does |\n| **Melanocyte** | It lies in the basal layer. It makes melanin and passes it to keratinocytes, to protect their nuclei from ultraviolet light. |\n| **Langerhans cell** | Also called the epidermal dendritic cell. It is a skin macrophage that captures antigen and helps to activate the immune system. |\n| **Merkel cell** | It lies in the basal layer with sensory nerve endings. It detects touch. |"
    ],
    "1": [
      "==The skin is a large **sensory** organ.==",
      "### 1. Which receptor feels what?\n| Receptor | Where it lies | What it detects |\n| **Free nerve endings** | Epidermis and upper dermis | Pain and temperature |\n| **Merkel cells** | Base of the epidermis | Sustained light touch |\n| **Meissner corpuscles** | Dermal papillae of thick, hairless skin | Light touch |\n| **Pacinian corpuscles** | Deep in the dermis, mostly its reticular layer, and the hypodermis | Pressure and vibration |",
      "### 2. How to recognise a Pacinian corpuscle\nIt is also called a lamellated corpuscle. It is large and oval.\n>> Connective tissue capsule :: On the outside\n>> Many concentric layers :: Flattened supporting cells and collagen\n>> Pale central axon :: In the middle\n!! **In a slide of skin:** A structure that looks like the cut surface of an **onion** is the Pacinian corpuscle."
    ],
    "2": [
      "==The **dermis** lies under the epidermis and gives the skin its strength.==",
      "### 1. From the surface down\n| Layer | What it is | What it does |\n| **Papillary layer** | Loose connective tissue | Its dermal papillae interlock with the epidermis. They carry capillaries and touch receptors. |\n| **Reticular layer** | Dense irregular connective tissue | It gives the skin its strength. |\n| **Hypodermis** | It contains fat | It is *not* part of the skin proper. |",
      "### 2. Hair\nThe skin also contains **appendages**, which are its hairs and glands.\nA hair grows from a **follicle**. A smooth muscle called the **arrector pili** is attached to it and raises the hair.",
      "### 3. The glands of the skin\n| Gland | Opens into | How it secretes | Notes |\n| **Sebaceous** | The follicle | Holocrine | It makes sebum |\n| **Eccrine sweat** | Its own duct | Merocrine | It has a coiled secretory part, and it cools the body |\n| **Apocrine sweat** | The follicle | | It is in the axilla and groin, and starts to work at puberty |\n!! Sweat glands are supplied by *cholinergic* sympathetic nerves."
    ],
    "3": [
      "==The **thymus** is a primary lymphoid organ in the mediastinum, where T lymphocytes mature.==",
      "### 1. Inside a lobule\nConnective tissue septa divide the thymus into lobules.\n:: Cortex (outer) | Dark. | Packed with immature T cells. | It has the **blood–thymus barrier**.\n:: Medulla (inner) | Paler. | Fewer lymphocytes and more epithelial cells. | It has **Hassall’s corpuscles**.",
      "### 2. The framework\n- It is *not* made of reticular fibres.\n- ==It is made of **epithelial reticular cells**, which come from endoderm.==\n- In the cortex these cells form the barrier.\n- In the medulla they are arranged in concentric whorls. These are the thymic (Hassall’s) corpuscles, the hallmark of the thymus.",
      "### 3. Thymus or lymph node?\n| | Thymus | Lymph node |\n| **B-cell nodules with germinal centres** | No | Yes |\n| **Afferent lymphatics** | No | Yes |",
      "### 4. Through life\n>> Childhood :: Largest\n>> (after puberty) It shrinks, or **involutes**\n>> Adult :: Replaced by fat\n!! **Exam clue:** A gland that shrinks in the adult, and whose hormones function in the maturation of lymphocytes, is the thymus."
    ],
    "4": [
      "==The **lymphatic** system returns tissue fluid to the blood, absorbs fat and helps to defend the body.==",
      "### 1. Its three jobs\n- **Fluid:** Lymphatic capillaries collect tissue fluid and return it to the blood.\n- **Fat:** The **lacteals** absorb fat from the gut.\n- **Defence:** Lymph passes through the lymph nodes.\n!! **Common trap:** It does *not* clot blood, and it does *not* make red blood cells in the adult. That is the role of the bone marrow.\nEvery lymphoid organ produces lymphocytes and takes part in defence, though their structure differs.",
      "### 2. The path of lymph through a node\n>> Afferent vessels :: Lymph enters\n>> Sinuses :: Macrophages remove foreign matter\n>> Efferent vessel :: Lymph leaves",
      "### 3. The parts of a lymph node\nIt is a bean-shaped organ.\n@@ Capsule | The cover\n@@ Cortex | Lymphoid nodules\n@@ Paracortex | Rich in **T cells**\n@@ Medulla | Cords and sinuses",
      "### 4. The spleen\n:: White pulp | Lymphoid tissue around the arterioles.\n:: Red pulp | Sinusoids and cords. | It filters the blood and removes old red cells.\n==The framework of both the lymph node and the spleen is a mesh of **reticular fibres**.=="
    ]
  },
  "histology-6": {
    "0": [
      "==The thyroid is an endocrine gland that stores its product *outside* its cells.==",
      "### 1. The follicle\nThe units of the thyroid are **follicles**.\n- **Shape:** A closed sphere.\n- **Wall:** A single layer of cuboidal **follicular cells**.\n- **Inside:** **Colloid**, a gel rich in **thyroglobulin**. ==This is the stored form of thyroid hormone.==\n- **Around it:** A very rich supply of fenestrated capillaries.",
      "### 2. How the hormone is released\n>> TSH\n>> (stimulates) Follicular cells take up colloid\n>> (release into the blood) Thyroxine || Triiodothyronine\n!! The more active the gland is, the *taller* its cells and the *less* colloid there is.",
      "### 3. The two endocrine cells\n| | Follicular cell | Parafollicular (C) cell |\n| **Makes** | Thyroxine and triiodothyronine | **Calcitonin**, which lowers the blood calcium |\n| **Where** | It lines the follicle | In the follicular epithelium, or in the connective tissue between follicles |\n| **Reaches the colloid?** | Yes | No |\n| **Looks** | Cuboidal | Pale |"
    ],
    "1": [
      "==The **adrenal** gland has two parts of different origin.== The cortex comes from mesoderm, and the medulla comes from the neural crest.",
      "### 1. The three zones of the cortex, from the surface inward\n| Zone | How the cells look | What it makes |\n| **Zona glomerulosa** | Rounded clusters | The mineralocorticoid **aldosterone** |\n| **Zona fasciculata** | Columns of pale, lipid-filled cells | The glucocorticoid **cortisol** |\n| **Zona reticularis** | An irregular network | **Androgens** |\n!! **Mnemonic:** Salt, sugar, sex.",
      "### 2. The medulla\nIt lies in the centre. ==Its cells are the **chromaffin cells**.==\n- They are modified postganglionic sympathetic neurons that have lost their axons.\n- Chromium salts stain them **brown**.\n- Their chromaffin granules contain mainly **epinephrine**, with some norepinephrine.",
      "### 3. How the medulla releases its hormones\n>> Preganglionic sympathetic fibres\n>> (excite) Chromaffin cells\n>> (release into the blood) Epinephrine || Norepinephrine"
    ],
    "2": [
      "==The anterior pituitary is a gland of cords of cells separated by capillaries.== It is also called the adenohypophysis, and its main part is the **pars distalis**.",
      "### 1. The cells of the pars distalis\n| Group | Stain | Cells |\n| **Acidophils** | Red, with the acid dye | Somatotrophs (growth hormone) and lactotrophs (prolactin) |\n| **Basophils** | Blue | Gonadotrophs, thyrotrophs and corticotrophs |\n| **Chromophobes** | Poor | Resting or degranulated cells with little hormone stored |\n!! **Common trap:** Somatotrophs are *not* chromophobes. They are acidophils.",
      "### 2. The posterior lobe\nThe **pars nervosa** is *not* a gland of epithelial cells.\n- It contains the unmyelinated axons of hypothalamic neurons.\n- ==They store **oxytocin** and **ADH** in swellings called **Herring bodies**.==\n- Its supporting cells are called **pituicytes**.",
      "### 3. The **parathyroid** glands\nThey lie on the back of the thyroid.\n| | Chief (principal) cells | Oxyphil cells |\n| **Number** | Most of the cells | The minority. They appear from puberty and increase with age. |\n| **Size** | Small | Larger |\n| **Cytoplasm** | Pale | Strongly eosinophilic, packed with mitochondria |\n| **Makes** | Parathyroid hormone | |",
      "### 4. The pineal gland\n@@ Where | A small outgrowth of the roof of the diencephalon\n@@ Cells | Pinealocytes\n@@ Hormone | **Melatonin**\n@@ Exam clue | Calcified concretions called **brain sand** (corpora arenacea)"
    ],
    "3": [
      "==The kidney has a cortex, which looks granular, and a medulla, which looks striped.==",
      "### 1. What lies where?\n| Cortex | Medulla |\n| Renal corpuscles | 8 to 12 pyramids |\n| Proximal and distal convoluted tubules | Straight parts of the tubules |\n| Macula densa | Thin and thick limbs of the loops of Henle |\n| Cortical collecting ducts | Collecting ducts, which open at the papillae |\n| Medullary rays (straight tubules and collecting tubules, no corpuscles) | Vasa recta |\n- The **renal columns** are cortical tissue lying between the pyramids.\n- Podocytes, filtration slits and the macula densa are *not* found in the medulla.",
      "### 2. The path of the filtrate\n>> Renal corpuscle\n>> Proximal tubule\n>> Loop of Henle\n>> Distal tubule\n!! These four make the **nephron**. The collecting tubule is *not* part of it.",
      "### 3. The filtration barrier\nIn the corpuscle, **Bowman’s capsule** encloses the glomerulus.\n>> Blood in the glomerulus\n>> Fenestrated endothelium of the capillary\n>> Basement membrane\n>> Filtration slits between the foot processes of **podocytes** :: The visceral layer of Bowman’s capsule",
      "### 4. The macula densa\n- It is a dense group of cells of the *distal* tubule, with closely packed nuclei.\n- It touches the **vascular pole** of the glomerulus.\n- It senses the sodium chloride in the tubular fluid.\n- ==It signals the **juxtaglomerular cells** to release **renin**.==\n- It does *not* make red blood cells or erythropoietin.",
      "### 5. Other facts\n==The kidney is also an **endocrine** organ.==\n@@ Erythropoietin | Made by the interstitial cells of the peritubular capillary bed of the cortex, in response to low oxygen in the blood\n@@ Blood supply | Very rich, about a **fifth** of the cardiac output\n@@ Connective tissue | Little: a delicate interstitium and a capsule"
    ]
  },
  "histology-7": {
    "0": [
      "==The testis makes sperm in its seminiferous tubules, and the Leydig cells between the tubules make testosterone.==",
      "### 1. The testis\n- **Capsule:** Thick, and called the **tunica albuginea**.\n- **Lobules:** They contain the seminiferous tubules.\n- **Leydig cells:** These interstitial cells lie between the tubules and make **testosterone**.",
      "### 2. The path of sperm\n>> Seminiferous tubules :: Spermatogenesis\n>> Rete testis\n>> Efferent ductules\n>> Epididymis :: Storage and maturation\n>> Vas deferens :: A thick wall with three layers of smooth muscle\n>> Ejaculatory duct",
      "### 3. Why the testis must be cool\n==Spermatogenesis is only possible at a temperature a few degrees below that of the body.==\n- The **scrotum** holds the testes outside the body.\n- The **pampiniform plexus** of veins carries cooler blood back. It cools the arterial blood before it enters the testis. This is a *countercurrent* arrangement.\n- ==Anything that warms the testis lowers the sperm count.== Examples are frequent hot baths and tight, close-fitting trousers.\n- In **cryptorchidism** the testis stays in the abdomen. Spermatogenesis is impossible, and the germ cells are slowly lost.\n- Dividing germ cells are also very sensitive to radiation.\n!! The testis does *not* stop with age. Men in their eighties and nineties may still have a normal sperm range and father children.",
      "### 4. The **epididymis**\n@@ Shape | A long, coiled duct surrounded by smooth muscle\n@@ Lining | Pseudostratified columnar epithelium with long **stereocilia**, which are non-motile microvilli\n@@ Jobs | Stores and matures spermatozoa, absorbs fluid, and removes residual material and degenerated sperm by phagocytosis\n@@ Secretes | Glycerophosphocholine, sialic acid and glycoproteins\n@@ Tail | The main reservoir of mature sperm. It has few peristaltic contractions, because sperm are held there until ejaculation.",
      "### 5. The seminal vesicles\nThese are paired glands.\n- **In section:** Many thin, branching folds of mucosa give a **honeycomb** look.\n- **Lining:** Pseudostratified columnar epithelium.\n- **Secretion:** About **60%** of the volume of the semen.\n- **It contains:** **Fructose**, the fuel of the sperm, and prostaglandins.",
      "### 6. After a vasectomy\n?? What is cut?\n=> The vasa.\n?? Are erection and ejaculation still possible?\n=> Yes. The seminal vesicles, prostate and glands keep working.\n?? Do the testes still produce spermatozoa?\n=> Yes, even to old age. The sperm cannot get out, so they are reabsorbed."
    ],
    "1": [
      "==The penis is built of three cylinders of **erectile** tissue, whose spaces fill with blood during erection.==",
      "### 1. The three cylinders\n| | Corpora cavernosa | Corpus spongiosum |\n| **Number** | Two (paired) | One |\n| **Side** | Upper | Underside |\n| **Key point** | The main erectile bodies, each with a thick tunica albuginea | It contains the **urethra** |\nAt the tip, the corpus spongiosum expands as the **glans penis**. The glans projects backwards and laterally, like a cap over the distal ends of the corpora cavernosa.",
      "### 2. How erection happens\n>> Parasympathetic stimulation\n>> (relaxes) Smooth muscle of the arteries and trabeculae\n>> The sinuses fill with blood\n>> (they compress) The veins that drain them\n!! Erection is a *vascular* event.",
      "### 3. Compare with the female\nThe **clitoris** is made of erectile tissue like the corpora cavernosa. ==The urethra passes through the penis, but it does *not* pass through the clitoris.=="
    ],
    "2": [
      "==The ovary has an outer cortex full of **follicles** and a central medulla of blood vessels.==",
      "### 1. From the outside in\n>> Germinal epithelium :: A layer of cuboidal cells\n>> Tunica albuginea :: The capsule\n>> Cortex :: A cellular stroma with follicles at all stages of development\n>> Medulla :: Large blood vessels and loose connective tissue",
      "### 2. The life of a follicle\n>> Primordial follicle :: A single flat layer. Numerous in a young woman.\n>> Primary follicle :: Growing\n>> Secondary follicle :: Growing\n>> Mature follicle :: Seen occasionally\n>> (after ovulation) Corpus luteum\n>> (then) Corpus albicans\nThe corpus luteum and the corpus albicans are what remains of the follicle after ovulation.",
      "### 3. Guess the age from the slide\n==The number of follicles falls steadily through life.==\n| What you see | The woman |\n| Many primordial and growing follicles | Young |\n| Few follicles and many corpora albicantia | Older |\n| A small ovary, a fibrous cortex and no follicles | After the menopause |\n!! **Atretic** follicles, which degenerate, are found at *all* ages."
    ],
    "3": [
      "==The wall of the **uterus** has three layers.==",
      "### 1. The three layers\n| Layer | What it is | Remember |\n| **Endometrium** | The mucosa: a surface epithelium and tubular glands in a cellular stroma | It changes each cycle |\n| **Myometrium** | A thick coat of smooth muscle in three indistinctly defined layers | About **12 to 15 mm** thick. It enlarges greatly in pregnancy. |\n| **Perimetrium** | The serosa | The outer cover |",
      "### 2. The endometrium in each cycle\n:: Functional layer | It is built up each cycle. | It is shed at menstruation.\n:: Basal layer | It stays. | It regenerates the functional layer.\n==Under the influence of **progesterone**, the glands become coiled and secretory.==",
      "### 3. The cervix\nThe cervix is the lower part of the uterus.\n| Part | Lining |\n| **Canal** | Columnar mucous-secreting cells that form glands in the wall |\n| **Ectocervix**, which projects into the vagina | Non-keratinised stratified squamous epithelium |\n- A blocked gland opening gives a retention cyst, called a **Nabothian cyst**.\n!! The two linings meet at the **transition zone**. It is the commonest site of cervical cancer.",
      "### 4. The vulva\nThe vulva is the external genitalia of the female.\n@@ Labia minora | Two elongated, hairless folds. They enclose the vestibule, where the urethra and vagina open.\n@@ Labia majora | Fatty folds covered with hair\n@@ Clitoris | Erectile tissue. The urethra does *not* traverse it."
    ]
  }
};
