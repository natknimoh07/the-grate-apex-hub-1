// Anatomy → General Histology (HB2), lessons 4–7: muscle and nervous tissue, skin and lymphoid organs,
// endocrine and urinary organs, and the reproductive organs. Written from standard histology (Junqueira,
// Ross and the course’s HB1 anatomy lessons) with Gray’s Anatomy for Students for the pages it covers.
import type { CLesson } from '@/data/topics/compact';

const GR = 'grays-anatomy-students-4e';

export const lessonsB: CLesson[] = [
  // ───────────────────────── Lesson 4 ─────────────────────────
  {
    title: 'Muscle and Nervous Tissue',
    description: 'How to tell skeletal, cardiac and smooth muscle apart under the microscope, and the cells of the nervous system: neurons, myelin and the neuroglia.',
    objectives: [
      'Distinguish skeletal, cardiac and smooth muscle by nuclei, striations and junctions',
      'Describe the intercalated disc',
      'Name the parts of a neuron and the types of neuroglia',
      'Describe myelination in the central and peripheral nervous systems',
    ],
    highYield: [
      'Skeletal: long, multinucleated, peripheral nuclei, striated, voluntary.',
      'Cardiac: branched, one or two central nuclei, striated, intercalated discs.',
      'Smooth: spindle-shaped, one central nucleus, no striations, no intercalated discs.',
      'Schwann cells myelinate peripheral axons; oligodendrocytes myelinate central axons.',
    ],
    confusions: [{ confusion: 'Cardiac muscle fibres have peripheral nuclei like skeletal fibres.', clarification: 'Cardiac fibres have one or two central nuclei; the peripheral nuclei belong to skeletal muscle.' }],
    recall: ['Compare the three types of muscle in a section.', ['Skeletal: long cylinders, many peripheral nuclei, striated, voluntary.', 'Cardiac: short branched fibres, one or two central nuclei, striated, intercalated discs, involuntary.', 'Smooth: spindle cells, single central nucleus, no striations, involuntary.']],
    sections: [
      {
        title: 'Skeletal, cardiac and smooth muscle',
        kind: 'comparison',
        facts: [
          'Skeletal fibres are voluntary, striated and multinucleated, with nuclei at the periphery.',
          'Cardiac fibres are striated, branched, with central nuclei and intercalated discs.',
          'Smooth fibres are spindle-shaped, with one central nucleus and no striations.',
        ],
        teach: [
          'The three types of muscle are told apart in section by three features: the shape of the cell, the position and number of the nuclei, and the presence of striations. Skeletal muscle fibres are very long, unbranched cylinders formed by fusion of many cells, so each fibre is multinucleated, and the many flattened nuclei lie at the periphery, just under the plasma membrane. They show cross-striations from the regular arrangement of actin and myosin and are voluntary.',
          'Cardiac muscle fibres are also striated, but they are shorter, branch and join their neighbours end to end at intercalated discs. Each cell has one or two nuclei which lie in the centre of the fibre. The intercalated discs contain desmosomes and adherens junctions that hold the cells together and gap junctions that let the impulse spread, so the heart works as a unit. Smooth muscle cells are spindle-shaped, each with a single central nucleus, and show no striations, because their filaments are not arranged in sarcomeres; they have no intercalated discs, though their cells are joined by gap junctions, and they are involuntary.',
          'So, skeletal fibres are not binucleated but multinucleated; cardiac fibres do not have peripheral nuclei; and smooth muscle has no intercalated discs. They do not have to be straight: cardiac fibres run in a branching pattern, whereas skeletal fibres run parallel to each other.',
        ],
        table: {
          columns: ['', 'Skeletal', 'Cardiac', 'Smooth'],
          rows: [
            ['Cell shape', 'Long cylinder, unbranched', 'Short, branched', 'Spindle'],
            ['Nuclei', 'Many, peripheral', '1–2, central', 'One, central'],
            ['Striations', 'Yes', 'Yes', 'No'],
            ['Special junction', 'None', 'Intercalated disc', 'Gap junctions'],
            ['Control', 'Voluntary', 'Involuntary', 'Involuntary'],
          ],
        },
        pages: [[GR, [23, 24, 25]]],
        note: 'Gray’s Anatomy for Students describes the three types of muscle in its introduction, giving their appearance and control: skeletal muscle is voluntary and striated, cardiac muscle is striated but involuntary and forms the wall of the heart, and smooth muscle is non-striated and involuntary and is found in the walls of hollow organs and vessels.',
        questions: [
          ['Which feature distinguishes cardiac muscle from skeletal muscle in microscopic sections?', 'Centrally located nuclei and intercalated discs', ['Peripheral nuclei and no striations at all', 'Multinucleated fibres that never branch or join', 'Spindle-shaped cells with a single nucleus each'], 'Skeletal fibres have peripheral nuclei.'],
          ['Smooth muscle fibres are', 'Spindle-shaped with a single central nucleus and no striations', ['Striated cells joined by intercalated discs', 'Multinucleated cells with nuclei at the periphery', 'Branched cells with central nuclei and clear striations'], 'Involuntary.'],
          { tf: 'Skeletal muscle fibres have their nuclei at the periphery of the fibre.', a: true, e: 'Cardiac nuclei are central.' },
          ['Which muscle has fibres that are branched and joined end to end?', 'Cardiac muscle', ['Skeletal muscle', 'Smooth muscle', 'Myoepithelium'], 'At intercalated discs.'],
          { tf: 'Smooth muscle cells show cross-striations because they contain sarcomeres.', a: false, e: 'Their filaments are not arranged in sarcomeres.' },
          ['Skeletal muscle fibres are', 'Voluntary, striated and multinucleated', ['Involuntary, striated and binucleated', 'Voluntary, non-striated and uninucleated', 'Involuntary, non-striated and multinucleated'], 'Nuclei at the periphery.'],
          ['Intercalated discs are found in', 'Cardiac muscle', ['Skeletal muscle', 'Smooth muscle', 'Myoepithelial cells'], 'They contain gap junctions.'],
        ],
      },
      {
        title: 'Neurons, myelin and neuroglia',
        kind: 'structure',
        facts: [
          'A neuron has a cell body, dendrites and one axon.',
          'Schwann cells myelinate one segment of one peripheral axon; oligodendrocytes myelinate several central axons.',
          'Neuroglia: astrocytes, oligodendrocytes, microglia and ependymal cells in the CNS; Schwann and satellite cells in the PNS.',
        ],
        teach: [
          'Nervous tissue is made of neurons, which carry the impulses, and neuroglia, which support them. A neuron consists of a cell body (soma) with a large pale nucleus and a prominent nucleolus, containing Nissl substance (rough endoplasmic reticulum), several dendrites that receive signals and a single axon that carries them away. The cell bodies in the central nervous system are grouped in nuclei, and outside it in ganglia.',
          'Many axons are wrapped in myelin, a lipid-rich sheath that speeds conduction. In the peripheral nervous system, one Schwann cell wraps one segment of one axon, with gaps, the nodes of Ranvier, between segments; in the central nervous system, one oligodendrocyte myelinates segments of several axons. The glial cells of the CNS are the astrocytes (support, the blood–brain barrier, ion balance), oligodendrocytes, microglia (the phagocytes) and ependymal cells, which line the ventricles and the central canal. Astrocytes form the blood–brain barrier together with the endothelium of the capillaries. Astrocytes, oligodendrocytes and ependymal cells all arise from the neuroepithelium of the neural tube, but microglia do not: they come from the monocyte (mesoderm, bone-marrow) lineage and enter the nervous system, which is why they act as its macrophages, and Schwann cells and satellite cells come from the neural crest.',
        ],
        terms: [['Schwann cell', 'The myelinating glial cell of the peripheral nerves.'], ['Astrocyte', 'The star-shaped glial cell that helps to form the blood–brain barrier.']],
        pages: [[GR, [38, 39]]],
        note: 'Gray’s Anatomy for Students describes the nervous system as made up of neurons and supporting glial cells and distinguishes ganglia, which are groups of cell bodies in the peripheral nervous system, from nuclei in the central nervous system, which helps to relate the histology to the organisation of the nervous system.',
        questions: [
          ['Which is the cell body region rich in Nissl substance?', 'The soma of the neuron', ['The axon of the neuron', 'The node of Ranvier in the axon', 'The Schwann cell sheath around the axon'], 'Nissl substance is rough endoplasmic reticulum.'],
          ['Cell bodies of neurons grouped outside the central nervous system form a', 'Ganglion', ['Nucleus', 'Tract', 'Nerve'], 'Inside the CNS: nucleus.'],
          ['Myelin in the peripheral nervous system is formed by', 'Schwann cells', ['Oligodendrocytes', 'Astrocytes', 'Microglia'], 'One Schwann cell, one internode.'],
          ['The blood–brain barrier is formed by', 'Capillary endothelium with astrocyte foot processes', ['Ependymal cells that line the brain ventricles', 'Microglia with phagocytic processes around vessels', 'Oligodendrocytes with myelin sheaths around axons'], 'Astrocytes.'],
          ['The phagocytes of the central nervous system are the', 'Microglia', ['Astrocytes', 'Oligodendrocytes', 'Schwann cells'], 'Derived from monocytes.'],
        ],
      },
    ],
  },

  // ───────────────────────── Lesson 5 ─────────────────────────
  {
    title: 'Skin and the Lymphoid Organs',
    description: 'The layers and cells of the skin, and the lymphatic system: the thymus, lymph nodes and spleen.',
    objectives: [
      'Name the layers of the epidermis and the cells of the skin',
      'Describe the dermis, hair, sebaceous and sweat glands',
      'Describe the structure of the thymus and its functions',
      'List the functions common to every lymphoid organ',
    ],
    highYield: [
      'Epidermis (keratinised stratified squamous): basale, spinosum, granulosum, lucidum (thick skin), corneum.',
      'Epidermal dendritic (Langerhans) cells are skin macrophages that help activate the immune system; melanocytes make melanin; Merkel cells are touch receptors.',
      'Thymus: lobules with a dark cortex and pale medulla; Hassall’s corpuscles are in the medulla; no germinal centres.',
      'Every lymphoid organ produces lymphocytes and helps defence.',
    ],
    confusions: [{ confusion: 'The thymus has lymphoid nodules with germinal centres.', clarification: 'Nodules with germinal centres belong to lymph nodes and the spleen; the thymus medulla has Hassall’s corpuscles.' }],
    recall: ['Describe the structure of the thymus.', ['A capsule with septa dividing it into lobules.', 'Dark cortex of densely packed T-cell precursors; pale medulla with epithelial reticular cells in whorls (Hassall’s corpuscles).', 'No B-cell nodules; it shrinks (involutes) after puberty.']],
    sections: [
      {
        title: 'The epidermis and its cells',
        kind: 'structure',
        facts: [
          'Layers from deep to superficial: basale, spinosum, granulosum, lucidum (thick skin only) and corneum.',
          'Keratinocytes are the main cells; melanocytes, epidermal dendritic (Langerhans) cells and Merkel cells are the others.',
          'Epidermal dendritic cells are skin macrophages that help activate the immune system.',
        ],
        teach: [
          'The skin has two layers: the epidermis, a keratinised stratified squamous epithelium, and the dermis of connective tissue below it. The epidermis is renewed from the basal layer (stratum basale), where the stem cells divide. The keratinocytes then move up through the stratum spinosum, where they are joined by desmosomes (the “prickles”), the stratum granulosum, with keratohyalin granules, the clear stratum lucidum found only in the thick skin of the palms and soles, and finally the stratum corneum of flat dead cells filled with keratin, which gives the waterproof barrier.',
          'Three other cell types lie in the epidermis. Melanocytes in the basal layer make melanin and pass it to keratinocytes to protect the nuclei from ultraviolet light. Epidermal dendritic cells, also called Langerhans cells, are skin macrophages that capture antigen and help to activate the immune system. Merkel cells in the basal layer are associated with sensory nerve endings and detect touch.',
        ],
        table: {
          columns: ['Layer', 'Feature'],
          rows: [
            ['Stratum basale', 'Stem cells dividing; melanocytes and Merkel cells'],
            ['Stratum spinosum', 'Desmosomes (“prickles”)'],
            ['Stratum granulosum', 'Keratohyalin granules'],
            ['Stratum lucidum', 'Clear layer, thick skin only'],
            ['Stratum corneum', 'Flat dead keratinised cells'],
          ],
        },
        terms: [['Keratinocyte', 'The main cell of the epidermis; it makes keratin.'], ['Langerhans cell', 'An epidermal dendritic cell, the skin macrophage.']],
        pages: [[GR, [23]]],
        note: 'Gray’s Anatomy for Students describes the skin in its introduction to the body systems, as the covering that protects, regulates temperature and senses the environment, and distinguishes the thin epidermis from the thicker dermis with its glands and hair follicles.',
        questions: [
          ['Skin macrophages that help to activate the immune system are the', 'Epidermal dendritic (Langerhans) cells', ['Melanocytes of the basal layer', 'Merkel cells of the basal layer', 'Keratinocytes of the spinous layer'], 'They capture antigen.'],
          ['The layer of the epidermis in which the stem cells divide is the', 'Stratum basale', ['Stratum spinosum', 'Stratum granulosum', 'Stratum corneum'], 'The deepest layer.'],
          ['Melanin is made by', 'Melanocytes', ['Keratinocytes', 'Merkel cells', 'Fibroblasts'], 'And passed to keratinocytes.'],
          ['The stratum lucidum is found in', 'Thick skin of the palms and soles', ['All skin of the body surface', 'Thin skin of the eyelid and scrotum', 'The mucous membrane of the mouth'], 'Only thick skin.'],
        ],
      },
      {
        title: 'Sensory receptors of the skin',
        kind: 'structure',
        facts: [
          'Pacinian (lamellated) corpuscles detect pressure and vibration and lie deep in the dermis and hypodermis.',
          'Meissner corpuscles in the dermal papillae detect light touch; Merkel cells detect sustained touch; free nerve endings detect pain and temperature.',
          'The Pacinian corpuscle looks like a cut onion.',
        ],
        teach: [
          'The skin is a large sensory organ. Free nerve endings in the epidermis and upper dermis respond to pain and temperature; Merkel cells at the base of the epidermis detect sustained light touch; Meissner corpuscles, which lie in the dermal papillae of thick, hairless skin, detect light touch. Deep in the dermis, mostly its reticular layer and the hypodermis, lie the Pacinian corpuscles, which detect pressure and vibration.',
          'A Pacinian (lamellated) corpuscle is large, oval and easy to recognise in a section: it has a pale central axon surrounded by many concentric layers of flattened supporting cells and collagen, with the appearance of the cut surface of an onion, enclosed in a connective tissue capsule. The structure in a histological section of skin that has this onion-like appearance is therefore the Pacinian corpuscle.',
        ],
        questions: [
          ['Which structure of the skin has an onion-like appearance in a section?', 'Pacinian (lamellated) corpuscle', ['Meissner corpuscle of the papilla', 'Merkel cell of the basal layer', 'Hair follicle with its sheath'], 'Concentric lamellae.'],
          ['Pacinian corpuscles are found mainly in the', 'Reticular layer of the dermis and the hypodermis', ['Stratum corneum of the thick epidermis', 'Stratum basale of the thin epidermis', 'Dermal papillae of the thick skin of the palms'], 'They detect pressure and vibration.'],
          ['Light touch is detected in the dermal papillae by', 'Meissner corpuscles', ['Pacinian corpuscles', 'Ruffini endings', 'Free nerve endings of the epidermis'], 'Thick skin.'],
        ],
      },
      {
        title: 'The dermis, hair and skin glands',
        kind: 'structure',
        facts: [
          'The dermis has a papillary layer of loose connective tissue and a reticular layer of dense irregular connective tissue.',
          'Sebaceous glands are holocrine and open into the hair follicle; sweat glands are merocrine (eccrine) or apocrine.',
          'Arrector pili muscle is smooth muscle.',
        ],
        teach: [
          'The dermis lies under the epidermis. Its upper papillary layer is loose connective tissue that forms dermal papillae, which interlock with the epidermis and carry capillaries and touch receptors, and its deeper reticular layer is dense irregular connective tissue, which gives the skin its strength. The hypodermis below it contains fat and is not part of the skin proper.',
          'The skin contains appendages. A hair grows from a follicle, to which is attached a smooth muscle, the arrector pili, that raises the hair. A sebaceous gland opens into the follicle and secretes sebum by the holocrine mode. Eccrine sweat glands, with a coiled secretory part and a duct, are merocrine and have a role in cooling; the apocrine sweat glands of the axilla and groin open into the follicle and start to work at puberty. Sweat glands are supplied by cholinergic sympathetic nerves.',
        ],
        pages: [[GR, [23]]],
        note: 'Gray’s Anatomy for Students mentions the skin appendages, hair, nails and glands in its introduction and the role of the sweat glands in temperature control, which helps to relate their structure to their function.',
        questions: [
          ['Sebaceous glands secrete by which mode?', 'Holocrine', ['Merocrine', 'Apocrine', 'Endocrine'], 'The cell is released.'],
          ['The arrector pili is made of', 'Smooth muscle', ['Skeletal muscle', 'Cardiac muscle', 'Myoepithelial cells'], 'It raises the hair.'],
          ['The reticular layer of the dermis is made of', 'Dense irregular connective tissue', ['Loose connective tissue with capillary loops', 'Adipose tissue with large droplets', 'Stratified squamous epithelium of the epidermis'], 'It gives strength.'],
        ],
      },
      {
        title: 'The thymus',
        kind: 'structure',
        facts: [
          'A capsule and septa divide the thymus into lobules, each with a dark cortex and a pale medulla.',
          'The medulla has epithelial reticular cells in whorls (Hassall’s corpuscles) and no lymphoid nodules with germinal centres.',
          'The thymus is large in the child and shrinks (involutes) in the adult; it is where T cells mature.',
        ],
        teach: [
          'The thymus is a primary lymphoid organ in the mediastinum, where T lymphocytes mature. It is divided into lobules by connective tissue septa, and each lobule has a dark outer cortex, packed with immature T cells, and a paler medulla, with fewer lymphocytes and more epithelial cells. The framework is not reticular fibres but epithelial reticular cells, which are of endodermal origin, and which form the blood–thymus barrier in the cortex.',
          'In the medulla, epithelial reticular cells are arranged in concentric whorls, the thymic (Hassall’s) corpuscles, which are the hallmark of the thymus. Unlike lymph nodes, the thymus has no B-cell nodules with germinal centres, and no afferent lymphatics. It is largest in childhood, shrinks (involutes) after puberty and is replaced by fat, so a gland that shrinks in size in the adult and whose hormones function in the maturation of lymphocytes is the thymus.',
        ],
        pages: [[GR, [185]]],
        note: 'Gray’s Anatomy for Students places the thymus in the superior mediastinum, large in the child, and says it shrinks after puberty, which fits its histology and shows why it is easier to see in a child than in an adult.',
        questions: [
          ['The thymic medulla contains', 'Hassall’s corpuscles formed by whorls of epithelial reticular cells', ['Lymphoid nodules with germinal centres and plasma cells', 'Sinusoids lined by reticular cells and macrophages', 'Densely packed immature B cells forming nodules'], 'Not in the cortex.'],
          ['The gland that shrinks in the adult and whose hormones help the maturation of lymphocytes is the', 'Thymus', ['Thyroid', 'Pineal', 'Adrenal cortex'], 'It involutes after puberty.'],
          ['The framework of the thymus is made of', 'Epithelial reticular cells', ['Reticular fibres of type III collagen', 'Fibrocartilage', 'Smooth muscle'], 'Unlike lymph nodes.'],
        ],
      },
      {
        title: 'Lymph nodes, spleen and the lymphatic system',
        kind: 'overview',
        facts: [
          'Functions of the lymphatic system: drainage of tissue fluid, absorption of fat, defence; it does not make red cells in the adult.',
          'Every lymphoid organ produces lymphocytes and has a reticular framework (except the thymus).',
          'Lymph nodes filter lymph; the spleen filters blood.',
        ],
        teach: [
          'The lymphatic system returns tissue fluid, collected in lymphatic capillaries, to the blood, absorbs fat from the gut in the lacteals and takes part in the defence of the body, since lymph passes through the lymph nodes. It is not the system that clots blood or that makes red blood cells in the adult; that is the role of the bone marrow. The lymphoid organs differ in structure, but every lymphoid organ produces lymphocytes, and takes part in defence.',
          'A lymph node is a bean-shaped organ with a capsule, a cortex with lymphoid nodules, a paracortex rich in T cells and a medulla with cords and sinuses; lymph enters through afferent vessels and leaves through an efferent vessel, passing through the sinuses, where macrophages remove foreign matter. The spleen has white pulp, the lymphoid tissue around the arterioles, and red pulp, with sinusoids and cords, which filters the blood and removes old red cells. The framework of both is a mesh of reticular fibres.',
        ],
        pages: [[GR, [186]]],
        note: 'Gray’s Anatomy for Students describes the lymphatic system as a drainage system that returns fluid to the blood and as part of the defences, with the lymph nodes placed along the vessels, and notes the importance of lymph node enlargement in clinical examination.',
        questions: [
          ['The following functions are performed by every lymphoid organ', 'Production of lymphocytes', ['Production of red blood cells', 'Storage of bile', 'Secretion of hormones'], 'Defence.'],
          ['Which of the following is NOT a function of the lymphatic system?', 'Production of red blood cells in the adult', ['Drainage of excess tissue fluid from the tissues', 'Absorption of fat from the lumen of the gut', 'Defence of the body against infection and tumours'], 'Done by the bone marrow.'],
          ['The spleen filters', 'Blood', ['Lymph', 'Bile', 'Cerebrospinal fluid'], 'Lymph nodes filter lymph.'],
        ],
      },
    ],
  },

  // ───────────────────────── Lesson 6 ─────────────────────────
  {
    title: 'Endocrine Glands and the Kidney',
    description: 'The microscopic structure of the thyroid and adrenal glands and of the kidney.',
    objectives: [
      'Describe the thyroid follicle and parafollicular cells',
      'Describe the zones of the adrenal cortex and the chromaffin cells of the medulla',
      'Describe the renal corpuscle and the structures of the cortex and medulla',
      'Relate the structure of the kidney to its blood supply and function',
    ],
    highYield: [
      'Thyroid: follicles with colloid, lined by follicular cells; parafollicular (C) cells make calcitonin.',
      'Adrenal cortex: glomerulosa, fasciculata, reticularis; medulla: chromaffin cells with epinephrine granules.',
      'Renal corpuscle (glomerulus with podocytes, filtration slits) lies in the cortex; the macula densa is in the distal tubule wall near the glomerulus.',
      'The kidney has a very rich blood supply and little connective tissue.',
    ],
    confusions: [{ confusion: 'Podocytes and the macula densa are found in the renal medulla.', clarification: 'They are in the cortex; the medulla holds the loops of Henle and collecting ducts.' }],
    recall: ['Describe the structure of the thyroid gland.', ['Closed spherical follicles lined by simple cuboidal follicular cells, filled with colloid containing thyroglobulin.', 'Follicular cells make thyroid hormone; parafollicular C cells in the epithelium or between follicles make calcitonin.', 'Very rich capillary network around the follicles.']],
    sections: [
      {
        title: 'The thyroid gland',
        kind: 'structure',
        facts: [
          'The thyroid is made of follicles: a ring of cuboidal follicular cells around colloid.',
          'Parafollicular (C) cells lie within the follicular epithelium or between follicles and make calcitonin.',
          'Active follicles have tall cells and little colloid; resting follicles have flat cells and much colloid.',
        ],
        teach: [
          'The thyroid is an endocrine gland that stores its product outside its cells. Its units are follicles, closed spheres lined by a single layer of cuboidal follicular cells and filled with colloid, a gel rich in thyroglobulin, the stored form of thyroid hormone. When stimulated by TSH, the follicular cells take up colloid and release thyroxine and triiodothyronine into the blood. The more active the gland is, the taller its cells and the less colloid there is.',
          'The thyroid has a second endocrine cell, the parafollicular or C cell, which lies within the follicular epithelium but does not reach the colloid, or in the connective tissue between the follicles. It is pale, and it makes calcitonin, which lowers the blood calcium. The gland has a very rich supply of fenestrated capillaries around the follicles.',
        ],
        terms: [['Colloid', 'The stored thyroid secretion, rich in thyroglobulin, inside the follicle.'], ['Parafollicular cell', 'The C cell of the thyroid, which makes calcitonin.']],
        pages: [[GR, [1001]]],
        note: 'Gray’s Anatomy for Students describes the position of the thyroid in the neck, its lobes and isthmus and its blood supply, and mentions that the gland makes thyroid hormones and calcitonin, which connects the position with the structure described by the histologist.',
        questions: [
          ['The thyroid gland has parafollicular cells that', 'Lie within the follicular epithelium or between follicles and make calcitonin', ['Line the colloid and make thyroglobulin for storage in it', 'Secrete thyroid hormone directly into the colloid of the follicle', 'Are found only in the isthmus and never between the follicles'], 'The C cells.'],
          ['The colloid of the thyroid follicle contains', 'Thyroglobulin', ['Calcitonin', 'Parathyroid hormone', 'Insulin'], 'Stored hormone.'],
          ['In an active thyroid follicle the follicular cells are', 'Tall, with little colloid', ['Flat, with much colloid', 'Absent from the follicle', 'Squamous, with calcium crystals'], 'Under TSH.'],
        ],
      },
      {
        title: 'The adrenal gland',
        kind: 'structure',
        facts: [
          'Cortex: zona glomerulosa (aldosterone), fasciculata (cortisol) and reticularis (androgens).',
          'Medulla: chromaffin cells, modified postganglionic sympathetic neurons, with granules of epinephrine (mostly) and norepinephrine.',
          'The cortex is derived from mesoderm and the medulla from neural crest.',
        ],
        teach: [
          'The adrenal gland has two parts of different origin. The cortex comes from mesoderm and has three zones from the surface inward: the zona glomerulosa, in rounded clusters, makes the mineralocorticoid aldosterone; the zona fasciculata, with columns of pale, lipid-filled cells, makes the glucocorticoid cortisol; and the zona reticularis, with an irregular network of cells, makes androgens. A mnemonic is salt, sugar, sex.',
          'The medulla lies in the centre and comes from the neural crest. Its cells, the chromaffin cells, are modified postganglionic sympathetic neurons which have lost their axons, and they are stained brown by chromium salts. Their granules, the chromaffin granules, contain mainly epinephrine, with some norepinephrine, which are released into the blood when the preganglionic sympathetic fibres excite the cells.',
        ],
        pages: [[GR, [393]]],
        note: 'Gray’s Anatomy for Students describes the adrenal glands in the posterior abdominal wall, with their cortex and medulla, and mentions that the medulla is a part of the sympathetic nervous system, directly innervated by preganglionic fibres, which fits its histology as a modified ganglion.',
        questions: [
          ['The chromaffin granules of the adrenal medulla consist mainly of', 'Epinephrine', ['Cortisol', 'Aldosterone', 'Thyroxine'], 'With some norepinephrine.'],
          ['The zona glomerulosa makes', 'Aldosterone', ['Cortisol', 'Androgens', 'Epinephrine'], 'Salt.'],
          ['The adrenal medulla is derived from', 'Neural crest', ['Mesoderm', 'Endoderm', 'Surface ectoderm'], 'The cortex is mesodermal.'],
        ],
      },
      {
        title: 'The pituitary, parathyroid and pineal glands',
        kind: 'structure',
        facts: [
          'The pars distalis of the pituitary has acidophils, basophils and chromophobes; the pars nervosa holds axons and pituicytes.',
          'The parathyroid has chief cells that make parathyroid hormone and fewer, larger eosinophilic oxyphil cells.',
          'The pineal gland makes melatonin and contains calcified “brain sand”.',
        ],
        teach: [
          'The anterior pituitary (adenohypophysis) is a gland of cords of cells separated by capillaries. Its main part, the pars distalis, contains acidophils, which stain red with the acid dye (the somatotrophs, which make growth hormone, and the lactotrophs, which make prolactin), basophils, which stain blue (the gonadotrophs, thyrotrophs and corticotrophs), and chromophobes, which stain poorly because they have little hormone stored and are resting or degranulated cells. It is therefore not correct to say that somatotrophs are chromophobes: they are acidophils. The posterior lobe, the pars nervosa, is not a gland of epithelial cells but contains the unmyelinated axons of hypothalamic neurons that store oxytocin and ADH in swellings, the Herring bodies, with supporting cells called pituicytes.',
          'The parathyroid glands lie on the back of the thyroid. Most of their cells are small chief (principal) cells, which make parathyroid hormone, with a pale cytoplasm; the minority cells, which appear from puberty and increase with age, are the oxyphil cells, larger cells with strongly eosinophilic cytoplasm packed with mitochondria. The pineal gland is a small outgrowth of the roof of the diencephalon made of pinealocytes that secrete melatonin, with calcified concretions known as brain sand (corpora arenacea).',
        ],
        terms: [['Chromophobe', 'A pituitary cell that stains poorly because it has little stored hormone.'], ['Oxyphil cell', 'The large eosinophilic cell of the parathyroid, rich in mitochondria.']],
        questions: [
          ['The pars distalis of the pituitary gland contains', 'Acidophils, basophils and chromophobes', ['Pituicytes and Herring bodies, as in the posterior lobe', 'Follicles filled with colloid, as in the thyroid', 'Chief cells and oxyphil cells, as in the parathyroid'], 'The pars nervosa has the pituicytes.'],
          ['Which statement about the cells of the pituitary is NOT correct?', 'Somatotrophs are chromophobes', ['Corticotrophs are basophils of the pars distalis', 'Lactotrophs make prolactin in the anterior lobe', 'Pituicytes are found in the posterior lobe, the pars nervosa'], 'Somatotrophs are acidophils.'],
          ['The minority cells of the parathyroid gland with eosinophilic cytoplasm are the', 'Oxyphil cells', ['Chief cells', 'Parafollicular cells', 'Pinealocytes'], 'Rich in mitochondria.'],
          ['The pineal gland secretes', 'Melatonin', ['Parathyroid hormone', 'Calcitonin', 'Oxytocin'], 'Brain sand is calcified.'],
        ],
      },
      {
        title: 'The kidney',
        kind: 'structure',
        facts: [
          'The renal corpuscle (glomerulus and Bowman’s capsule, with podocytes and filtration slits) is in the cortex.',
          'The macula densa is part of the distal tubule next to the glomerulus (juxtaglomerular apparatus).',
          'The medulla contains the loops of Henle and collecting ducts, not renal corpuscles.',
        ],
        teach: [
          'The kidney has a cortex and a medulla. The cortex contains the renal corpuscles, the proximal and distal convoluted tubules and cortical collecting ducts; in the corpuscle, a glomerulus of fenestrated capillaries is enclosed by Bowman’s capsule, whose visceral layer is made of podocytes. These have foot processes with filtration slits between them, which with the basement membrane and endothelium form the filtration barrier. The macula densa is a group of dense distal tubule cells that touches the vascular pole of the glomerulus and senses the sodium chloride in the tubular fluid.',
          'The medulla is formed of pyramids containing the straight parts of the tubules, the thin and thick limbs of the loops of Henle, and the collecting ducts, which open at the papillae. Podocytes, filtration slits and the macula densa are therefore not found in the medulla. The kidney is also an endocrine organ: erythropoietin is made by the interstitial cells of the peritubular capillary bed of the cortex, in response to a low oxygen level in the blood. The kidney is well endowed with a very rich blood supply, receiving about a fifth of the cardiac output, and has little connective tissue; the connective tissue is mostly a delicate interstitium and a capsule.',
          "Sort the parts of the kidney by where they lie, because the options are usually mixed up:\n- **Cortex**, granular: renal corpuscles, convoluted tubules, macula densa and the medullary rays (straight tubules and collecting tubules, no corpuscles).\n- **Medulla**, striped: 8 to 12 pyramids with straight tubules, loops of Henle, collecting ducts and vasa recta. The renal columns are cortical tissue lying between the pyramids.\n- **Nephron**: renal corpuscle, proximal tubule, loop of Henle and distal tubule. The collecting tubule is *not* part of it.\n- **Macula densa**: closely packed nuclei of the *distal* tubule at the vascular pole. It senses sodium chloride and signals the juxtaglomerular cells to release renin; it does not make red blood cells or erythropoietin.",
        ],
        pages: [[GR, [378, 383, 385]]],
        note: 'Gray’s Anatomy for Students describes the kidney’s cortex and medulla and the course of its arteries, and explains the connection between the nephron and the vessels, which are the basis for understanding why the renal corpuscles are in the cortex.',
        questions: [
          ['The glomerular filtration barrier includes the capillary endothelium, the basement membrane and the', 'Filtration slits between podocyte foot processes', ['The brush border of the proximal tubule cells', 'Smooth muscle of the afferent arteriole wall', 'The macula densa of the distal convoluted tubule'], 'Three layers.'],
          ['The macula densa is part of the wall of the', 'Distal tubule', ['Proximal tubule', 'Collecting duct', 'Loop of Henle descending limb'], 'It senses sodium chloride.'],
          { tf: 'Aldosterone is made in the zona glomerulosa of the adrenal cortex.', a: true, e: 'Salt, sugar, sex: glomerulosa, fasciculata, reticularis.' },
          ['The renal medulla contains', 'Loops of Henle and collecting ducts', ['Podocytes and the macula densa', 'Renal corpuscles and glomeruli', 'Proximal convoluted tubules'], 'Cortex: corpuscles.'],
          ['Podocytes form the', 'Visceral layer of Bowman’s capsule', ['Wall of the proximal convoluted tubule', 'Wall of the collecting duct', 'Macula densa of the distal tubule'], 'Filtration slits between foot processes.'],
          ['The kidneys are well endowed with', 'A very rich blood supply and little connective tissue', ['A poor blood supply and abundant connective tissue', 'Abundant cartilage and fat in the cortex', 'A rich lymph supply and no capsule'], 'About 20% of cardiac output.'],
        ],
      },
    ],
  },

  // ───────────────────────── Lesson 7 ─────────────────────────
  {
    title: 'The Male and Female Reproductive Organs',
    description: 'The microscopic structure of the testis, epididymis, seminal vesicle and penis, and of the ovary, uterus, cervix and vulva.',
    objectives: [
      'Describe the structure of the testis, epididymis and seminal vesicle',
      'Say what happens after vasectomy and in cryptorchidism',
      'Describe the structure of the ovary and the changes in the uterus',
      'Describe the cervix and the vulva',
    ],
    highYield: [
      'Epididymis: pseudostratified columnar epithelium with stereocilia; storage and maturation of sperm and absorption of fluid.',
      'After vasectomy: erection and ejaculation continue, sperm production continues, no sperm in the ejaculate.',
      'Cryptorchidism: spermatogenesis is impossible at body temperature.',
      'Uterus: endometrium (functional and basal layers), myometrium (three layers of smooth muscle), perimetrium.',
    ],
    confusions: [{ confusion: 'The clitoris is crossed by the urethra.', clarification: 'The urethra passes through the penis; it opens separately in the vestibule in the female.' }],
    recall: ['Describe the layers of the uterine wall and their changes in the cycle.', ['Endometrium: a functional layer that is shed at menstruation and a basal layer that regenerates it.', 'Myometrium: thick smooth muscle in three indistinct layers.', 'Perimetrium: serosa; the glands lengthen and secrete in the secretory phase under progesterone.']],
    sections: [
      {
        title: 'The testis, epididymis and seminal vesicle',
        kind: 'structure',
        facts: [
          'The seminiferous tubules contain Sertoli cells and the spermatogenic lineage; Leydig cells lie in the interstitium.',
          'The epididymis has a pseudostratified epithelium with stereocilia; it stores and matures sperm, absorbs fluid and phagocytoses residues.',
          'The seminal vesicle has a thick folded, honeycomb mucosa and makes fructose-rich fluid.',
        ],
        teach: [
          'The testis is covered by a thick capsule, the tunica albuginea, and its lobules contain the seminiferous tubules; between them lie the interstitial Leydig cells, which make testosterone. Spermatogenesis is only possible at a temperature a few degrees below that of the body, so it is impossible in cases of cryptorchidism, where the testis stays in the abdomen. The tubules end in the rete testis, and the efferent ductules lead to the epididymis.',
          'The testis keeps its cool for a reason. The scrotum holds the testes outside the body, and the pampiniform plexus of veins that carries cooler blood back from the testis and scrotum cools the arterial blood before it enters the testis, a countercurrent arrangement, so that the testis stays a few degrees below body temperature. Anything that warms the testis lowers the sperm count, for example frequent hot baths or tight, close-fitting trousers, and a testis that stays in the abdomen, as in cryptorchidism, slowly loses its germ cells. The dividing germ cells are also very sensitive to radiation, but the testis does not stop with age: men in their eighties and nineties may still make sperm within the normal range and father children.',
          'The epididymis is a long, coiled duct lined by a pseudostratified columnar epithelium with long stereocilia (non-motile microvilli), surrounded by smooth muscle. It is a site for the storage and maturation of spermatozoa, absorption of fluid, and phagocytosis of residual material and of degenerated sperm. Its epithelium also secretes glycerophosphocholine, sialic acid and glycoproteins. The tail of the epididymis is the main reservoir of mature sperm and has few peristaltic contractions, because the sperm are held there until ejaculation. After the epididymis, the vas deferens, with a thick wall of three layers of smooth muscle, carries sperm to the ejaculatory duct.',
          'The seminal vesicles are paired glands whose mucosa is thrown into many thin, branching folds that give a honeycomb appearance in section, lined by pseudostratified columnar epithelium. They secrete about 60% of the volume of the semen, rich in fructose, which is the fuel of the sperm, and prostaglandins. After a vasectomy, in which the vasa are cut, erection and ejaculation are still possible, since the seminal vesicles, prostate and glands keep working; the testes carry on producing spermatozoa, even to old age, but the sperm cannot get out and are reabsorbed.',
        ],
        terms: [['Epididymis', 'The coiled duct on the testis where sperm are stored and mature.'], ['Cryptorchidism', 'Failure of the testis to descend into the scrotum.']],
        pages: [[GR, [266, 464, 465]]],
        note: 'Gray’s Anatomy for Students describes the testis, epididymis and spermatic cord in the perineum and pelvis chapters, with the course of the ducts and the accessory glands, and explains why the testis sits in the scrotum, outside the abdomen.',
        questions: [
          ['The epididymis is a site for', 'Storage and maturation of spermatozoa and absorption of fluid', ['Production of testosterone by the Leydig cells and storage', 'Formation of seminal fluid rich in fructose for the sperm', 'Meiosis of the primary spermatocytes and spermiation'], 'It has stereocilia.'],
          ['The count of sperm in the ejaculate may fall after frequent', 'Hot baths and tight, close-fitting trousers', ['Cold showers and loose, light clothing', 'Long periods of walking and running', 'Meals rich in fructose and fat'], 'The testis must stay below body temperature.'],
          ['The epididymis secretes', 'Glycerophosphocholine, sialic acid and glycoproteins', ['Fructose and prostaglandins in a fluid rich in citric acid', 'Testosterone from its epithelium into the plasma', 'Prostate-specific antigen and acid phosphatase'], 'The seminal vesicle is the fructose gland.'],
          ['Following vasectomy', 'Penile erection is possible', ['Penile erection is impossible', 'Testosterone is no longer made', 'Spermatogenesis stops at once'], 'Ejaculation of fluid is also possible.'],
          ['The seminal vesicles have', 'A thick mucosa with a honeycomb appearance', ['A three-layered mucosa with simple squamous epithelium', 'A thin wall with no folds', 'Stratified squamous epithelium'], 'They secrete fructose.'],
          ['Spermatogenesis is impossible in cryptorchidism because', 'The abdominal temperature is too high', ['The testis has no Sertoli cells in the abdomen', 'The vas deferens is blocked in the groin', 'FSH is absent in boys with this condition'], 'The scrotum is cooler.'],
        ],
      },
      {
        title: 'The penis and erectile tissue',
        kind: 'structure',
        facts: [
          'The penis has two corpora cavernosa and one corpus spongiosum, which contains the urethra.',
          'The glans penis is the expanded end of the corpus spongiosum; it projects backwards and laterally to cover the ends of the corpora cavernosa.',
          'Erection is a vascular event.',
        ],
        teach: [
          'The penis is built of three cylinders of erectile tissue, in which the spaces are filled with blood during erection. The paired corpora cavernosa, on the upper side, are the main erectile bodies, each surrounded by a thick tunica albuginea. The single corpus spongiosum on the underside contains the urethra, and at the tip it expands as the glans penis. The glans projects backwards and laterally as a cap that covers the distal ends of the corpora cavernosa.',
          'Erection is a vascular event: parasympathetic stimulation relaxes the smooth muscle of the arteries and trabeculae, the sinuses fill with blood and compress the veins that drain them. The urethra passes through the penis, in the corpus spongiosum; in the female the clitoris is made of erectile tissue like the corpora cavernosa, but the urethra does not pass through it.',
        ],
        pages: [[GR, [299, 504]]],
        note: 'Gray’s Anatomy for Students describes the root and body of the penis and the three bodies of erectile tissue, and gives the nerves that control erection and ejaculation, which is useful for understanding the vascular and nervous basis of erection.',
        questions: [
          ['The erectile tissue in the male is the', 'Corpora cavernosa', ['Tunica albuginea', 'Rete testis', 'Prostatic utricle'], 'And the corpus spongiosum.'],
          ['The urethra passes through the', 'Corpus spongiosum', ['Corpora cavernosa', 'Tunica albuginea', 'Dartos muscle'], 'It ends in the glans.'],
          { tf: 'In the female the clitoris is traversed by the urethra.', a: false, e: 'The urethra opens separately in the vestibule.' },
        ],
      },
      {
        title: 'The ovary and follicles in section',
        kind: 'structure',
        facts: [
          'The ovary has a cortex with follicles at different stages and a medulla of vascular connective tissue.',
          'Primordial, primary, secondary and mature follicles; corpus luteum; corpus albicans.',
          'Atretic follicles are common; the age of a woman can be estimated roughly from the follicles present.',
        ],
        teach: [
          'The ovary is covered by a layer of cuboidal germinal epithelium over a capsule, the tunica albuginea. The cortex is a cellular stroma containing the follicles at all stages of development: primordial follicles with a single flat layer, which are numerous in a young woman; growing primary and secondary follicles; occasional mature follicles; and the corpus luteum and the corpus albicans, which are the remains of the follicle after ovulation. The medulla in the centre contains large blood vessels and loose connective tissue.',
          'Since the number of follicles falls steadily through life, the histology of the ovary gives information about the age of the woman: an ovary with many primordial and growing follicles belongs to a young woman, one with few and many corpora albicantia to an older woman, and a small ovary with a fibrous cortex and no follicles to a woman after the menopause. Atretic follicles, which degenerate, are found at all ages.',
        ],
        pages: [[GR, [524]]],
        note: 'Gray’s Anatomy for Students describes the ovary in the pelvis chapter, its position on the lateral wall, its ligaments and its blood supply, and mentions that the surface becomes scarred after repeated ovulations, which matches the histology.',
        questions: [
          ['Which part of the ovary holds the follicles?', 'The cortex', ['The medulla', 'The hilum', 'The mesovarium'], 'The medulla has the large vessels.'],
          ['The scar left after the corpus luteum degenerates is the', 'Corpus albicans', ['Corpus callosum', 'Primordial follicle', 'Graafian follicle'], 'A white scar.'],
          ['A small ovary with a fibrous cortex and no follicles belongs to a woman', 'After the menopause', ['In early puberty, with many follicles', 'In early pregnancy, with a corpus luteum', 'In her twenties, with primordial follicles'], 'Follicles are used up.'],
        ],
      },
      {
        title: 'The uterus, cervix and vulva',
        kind: 'structure',
        facts: [
          'Uterus wall: endometrium (functional and basal layers), myometrium (three indistinct layers of smooth muscle) and perimetrium.',
          'The cervix has mucous glands whose blocked openings give retention (Nabothian) cysts.',
          'The labia minora are two hairless folds that enclose the vestibule; the labia majora have hair.',
        ],
        teach: [
          'The wall of the uterus has three layers. The endometrium, the mucosa, has a surface epithelium and tubular glands in a cellular stroma, and is divided into a functional layer, which is built up each cycle and shed at menstruation, and a basal layer that regenerates it; under the influence of progesterone the glands become coiled and secretory. The myometrium is a thick coat of smooth muscle in three indistinctly defined layers, about 12 to 15 mm thick, that enlarges greatly in pregnancy. The perimetrium is the serosa.',
          'The cervix is the lower part of the uterus. Its canal is lined by columnar mucous-secreting cells that form glands in the wall; if the opening of a cervical gland is blocked, a retention (Nabothian) cyst results. The ectocervix, which projects into the vagina, is covered by non-keratinised stratified squamous epithelium, and there is a transition zone where the two meet, which is the commonest site of cervical cancer.',
          'The vulva is the external genitalia of the female. The labia minora are two elongated, hairless folds that enclose the vestibule into which the urethra and vagina open, the labia majora are fatty folds covered with hair, and the clitoris is made of erectile tissue. The urethra does not traverse the clitoris.',
        ],
        pages: [[GR, [505, 524]]],
        note: 'Gray’s Anatomy for Students describes the uterus, cervix and vagina in the pelvis chapter and the vulva in the perineum chapter, with the layers of the uterine wall and the ligaments that support it, which relates the structures seen under the microscope to those seen at dissection.',
        questions: [
          ['The labia minora are', 'Two elongated, hairless folds that enclose the vestibule', ['Two fatty folds covered with coarse pubic hair', 'Structures traversed by the urethra on the way out', 'Part of the clitoris together with its prepuce'], 'The labia majora have hair.'],
          ['Blockage of the openings of the cervical glands results in', 'Retention (Nabothian) cysts', ['Endometriosis of the pelvis', 'Fibroids of the myometrium', 'Ovarian follicular cysts'], 'Mucus collects in the glands.'],
          ['The myometrium has', 'Three indistinctly defined layers of smooth muscle', ['A single layer of skeletal muscle fibres only', 'Two layers of cardiac muscle fibres with discs', 'A layer of dense irregular connective tissue only'], 'About 12–15 mm thick.'],
          ['The layer of the endometrium shed at menstruation is the', 'Functional layer', ['Basal layer, which regenerates it', 'Myometrium, the muscle coat', 'Perimetrium, the outer serosa'], 'The basal layer regenerates it.'],
        ],
      },
    ],
  },
];
