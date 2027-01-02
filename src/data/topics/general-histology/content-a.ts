// Anatomy → General Histology (HB2), lessons 1–3: epithelia and glands, connective tissue, cartilage and bone.
// Written from standard histology (Junqueira, Ross and the course’s own HB1 anatomy lessons) with Gray’s
// Anatomy for Students for the pages it covers; the folder holds no HB2 histology deck (owner, 2026-12-20:
// "build them from the textbooks in the folder"). Turned into lessons by compact.ts.
import type { CLesson } from '@/data/topics/compact';

const GR = 'grays-anatomy-students-4e';

export const lessonsA: CLesson[] = [
  // ───────────────────────── Lesson 1 ─────────────────────────
  {
    title: 'Epithelium, Cell Junctions and Glands',
    description: 'What makes an epithelium, how epithelia are classified, the junctions between epithelial cells, and how glands are classified and secrete.',
    objectives: [
      'List the characteristics of epithelial tissue and classify epithelia',
      'Name the cell junctions and say what each does and where it lies',
      'Distinguish merocrine, apocrine and holocrine secretion',
      'Describe serous, mucous and mixed glands and their ducts',
    ],
    highYield: [
      'Epithelia: closely packed cells, polarity, basement membrane, no blood vessels, rapid renewal.',
      'Junctions from the apex: tight (occluding), adherens, desmosome; gap junctions allow communication; hemidesmosomes anchor cell to basement membrane.',
      'Merocrine = exocytosis; apocrine = apical part lost; holocrine = whole cell lost (sebaceous gland).',
      'Brush border = microvilli, not cilia.',
    ],
    confusions: [{ confusion: 'Hemidesmosomes join two epithelial cells.', clarification: 'They anchor a cell to the basement membrane; the junctions between neighbours are tight, adherens, desmosomal and gap junctions.' }],
    recall: ['List the cell junctions of an epithelium in order from the apical surface and say what each does.', ['Tight junction (zonula occludens): seals the gap and stops leakage between cells.', 'Adherens junction (zonula adherens) and desmosome (macula adherens): mechanical attachment, linked to actin and keratin filaments.', 'Gap junction: channels for ions and small molecules; hemidesmosome: anchors the cell base to the basement membrane.']],
    sections: [
      {
        title: 'Characteristics and classification of epithelia',
        kind: 'classification',
        facts: [
          'Cells are tightly packed, polarised, rest on a basement membrane and are avascular but innervated.',
          'Classified by layers (simple, stratified, pseudostratified) and by the shape of the surface cells.',
          'Cilia move mucus; the brush border of the small intestine is made of microvilli.',
        ],
        teach: [
          'Epithelial tissue covers the surfaces of the body and lines its cavities and ducts, and it forms glands. Its cells are tightly packed with little intercellular material and are polarised, with a free apical surface, a lateral surface joined to neighbours and a basal surface that rests on a basement membrane. An epithelium has no blood vessels of its own: it is nourished by diffusion from the connective tissue below, yet it is richly supplied with nerves, and because it is exposed to wear it renews itself continually.',
          'Epithelia are named by the number of cell layers and the shape of the surface cells. A simple epithelium has one layer: simple squamous (flat) cells line the alveoli, blood vessels (endothelium) and body cavities (mesothelium); simple cuboidal cells line many ducts and the thyroid follicles; simple columnar cells line the gut. A pseudostratified epithelium appears layered because the nuclei lie at different levels, but every cell touches the basement membrane, as in the respiratory tract. A stratified epithelium has two or more layers: stratified squamous epithelium is keratinised in the skin and non-keratinised in the oesophagus and vagina, and transitional epithelium (urothelium) lines the urinary passages and can stretch.',
          'The apical surface may carry modifications. Microvilli are small finger-like projections that increase the absorbing surface; on the cells of the small intestine they form the striated or brush border. Cilia are longer, motile projections with microtubules that sweep mucus along the airways. It is therefore wrong to say that cilia form the brush border.',
        ],
        terms: [['Basement membrane', 'The thin layer under an epithelium that anchors it to connective tissue.'], ['Microvilli', 'Small finger-like projections that increase the absorbing surface.'], ['Pseudostratified', 'Looks layered, but every cell reaches the basement membrane.']],
        pages: [[GR, [23]]],
        note: 'Gray’s Anatomy for Students gives a brief overview of the tissues in its introduction: it classifies epithelia by layers and shape and mentions where each type is found, for example the lining of vessels and the surface of the skin. It stresses the supporting role of the connective tissue under an epithelium.',
        questions: [
          ['Which feature is characteristic of epithelial tissue?', 'It has no blood vessels of its own', ['It has abundant extracellular matrix', 'It has a rich blood supply within it', 'It has no nerve supply'], 'It is nourished by diffusion.'],
          ['The characteristic brush border of the small intestine is formed by', 'Microvilli', ['Cilia', 'Stereocilia', 'Flagella'], 'Cilia move mucus; microvilli absorb.'],
          ['A tissue whose nuclei lie at several levels but whose cells all touch the basement membrane is', 'Pseudostratified columnar epithelium', ['Stratified squamous epithelium with layers', 'Simple cuboidal epithelium of ducts', 'Transitional epithelium of the bladder'], 'As in the airways.'],
          ['The lining of the blood vessels is', 'Simple squamous epithelium (endothelium)', ['Simple columnar epithelium with cilia', 'Stratified squamous epithelium, keratinised', 'Transitional epithelium (urothelium)'], 'A single flat layer.'],
        ],
      },
      {
        title: 'Cell junctions',
        kind: 'structure',
        facts: [
          'Tight (occluding) junctions seal the intercellular space near the apex.',
          'Adherens junctions and desmosomes hold cells together mechanically.',
          'Hemidesmosomes attach the basal surface to the basement membrane; gap junctions let small molecules pass between cells.',
        ],
        teach: [
          'Epithelial cells are bound together by a set of junctions, and the junctional complex at the border between two cells lies in a typical order from the apex downwards. The zonula occludens (tight junction) is a continuous belt of fused membrane proteins that seals the intercellular space, so that substances must pass through the cells instead of between them; it also keeps the apical and basolateral membrane proteins apart. Beneath it, the zonula adherens is a belt of cadherin and actin filaments that holds the cells together, and the macula adherens (desmosome) is a spot-like button linked to keratin intermediate filaments that resists shearing forces.',
          'Gap junctions are clusters of channels (connexons) that join the cytoplasm of two cells, so that ions and small molecules can pass, which makes it possible to coordinate the activity of cells, as in cardiac and smooth muscle. A hemidesmosome looks like half a desmosome but joins the base of a cell to the basement membrane, not to a neighbouring cell. Therefore on the border separating two epithelial cells from each other the junctions found are tight junctions, adherens junctions, desmosomes and gap junctions, but not hemidesmosomes.',
        ],
        table: {
          columns: ['Junction', 'Function'],
          rows: [
            ['Tight (zonula occludens)', 'Seals the space; barrier; keeps membrane domains apart'],
            ['Adherens (zonula adherens)', 'Belt attached to actin; holds cells together'],
            ['Desmosome (macula adherens)', 'Spot attached to keratin filaments; resists stress'],
            ['Gap junction', 'Channels for ions and small molecules; communication'],
            ['Hemidesmosome', 'Anchors the cell base to the basement membrane'],
          ],
        },
        pages: [[GR, [23]]],
        note: 'Gray’s Anatomy for Students mentions in passing that cells in a tissue are held together by junctions, and links gap junctions with the spread of excitation in cardiac and smooth muscle, which shows why they matter outside epithelia too.',
        questions: [
          ['Which junction seals the space between adjacent epithelial cells near the apex?', 'Tight junction (zonula occludens)', ['Desmosome (macula adherens) of the cell', 'Hemidesmosome of the basal surface', 'Gap junction between the neighbours'], 'It forms the barrier.'],
          ['Which junction anchors the base of a cell to the basement membrane?', 'Hemidesmosome', ['Desmosome', 'Zonula adherens', 'Tight junction'], 'Half a desmosome.'],
          ['Cell junctions that bind cells into a community and allow communication include all of these EXCEPT', 'Peroxisomes', ['Gap junctions', 'Desmosomes', 'Adherens junctions'], 'Peroxisomes are organelles.'],
          ['Which junction allows ions to pass directly from one cell to the next?', 'Gap junction', ['Tight junction', 'Desmosome', 'Hemidesmosome'], 'Channels called connexons.'],
        ],
      },
      {
        title: 'Glands and modes of secretion',
        kind: 'classification',
        facts: [
          'Exocrine glands have ducts; endocrine glands have none and secrete into the blood.',
          'Merocrine secretion: exocytosis through the apical membrane; apocrine: part of the apical cytoplasm lost; holocrine: the whole cell dies and is secreted.',
          'Serous glands make a watery secretion with enzymes; mucous glands make mucus.',
        ],
        teach: [
          'Glands form from epithelium that sinks into the connective tissue below. Exocrine glands keep a duct through which the secretion reaches the surface or a cavity, whereas endocrine glands lose the duct and release their hormones into the blood, so a specimen with clusters of epithelial cells embedded completely in connective tissue, without ducts, is an endocrine gland. Single cells may act as glands: the goblet cells of the airways and gut make mucus.',
          'Exocrine secretion is of three types. In merocrine secretion the product is released by exocytosis through the apical membrane and the cell is unharmed, which is the most common mode, as in the salivary glands and pancreas. In apocrine secretion a part of the apical cytoplasm is pinched off with the product, as in the lipid of the mammary gland. In holocrine secretion the whole cell fills with product, dies and is released, as in the sebaceous glands of the skin.',
          'Glands are also classified by what they make. Serous cells are rounded with basal nuclei and make a watery, enzyme-rich secretion; mucous cells have pale, foamy cytoplasm and flattened basal nuclei and make mucus; mixed glands have both, often with serous cells in caps (demilunes) round mucous acini. The duct system starts with the intercalated ducts, which join striated ducts, with a striped base from the infolded membrane and mitochondria, which modify the saliva. A purely serous gland with no striated ducts, but with long intercalated ducts and centroacinar cells, is the pancreas. Myoepithelial cells around the acini squeeze the secretion out.',
        ],
        table: {
          columns: ['Mode', 'What is lost', 'Example'],
          rows: [
            ['Merocrine', 'Nothing (exocytosis)', 'Salivary glands, pancreas'],
            ['Apocrine', 'Apical part of the cell', 'Mammary gland lipids'],
            ['Holocrine', 'The whole cell', 'Sebaceous gland'],
          ],
        },
        questions: [
          ['Merocrine secretion involves', 'Exocytosis through the apical membrane without damage to the cell', ['Loss of the apical cytoplasm together with the secretory product', 'Death and release of the whole secretory cell and its content', 'Diffusion of the product across the basement membrane of the gland'], 'The commonest mode.'],
          ['Holocrine secretion is characteristic of the', 'Sebaceous glands', ['Parotid salivary gland', 'Exocrine pancreas', 'Goblet cells'], 'The whole cell is secreted.'],
          ['A purely serous gland with long intercalated ducts, no striated ducts and centroacinar cells is the', 'Pancreas', ['Parotid gland', 'Sublingual gland', 'Submandibular gland'], 'The exocrine pancreas.'],
          ['A specimen with clusters of epithelial cells completely surrounded by connective tissue and no ducts is most likely', 'An endocrine gland', ['An exocrine gland', 'A stratified epithelium', 'A sweat gland'], 'The secretion goes into blood.'],
        ],
      },
    ],
  },

  // ───────────────────────── Lesson 2 ─────────────────────────
  {
    title: 'Connective Tissue: Cells, Fibres and Fat',
    description: 'The cells and fibres of connective tissue, the types of collagen and where each occurs, elastic and dense connective tissue, and white and brown adipose tissue.',
    objectives: [
      'Name the cells of connective tissue and the functions of the macrophage',
      'Distinguish the main types of collagen and where they are found',
      'Distinguish loose, dense regular and dense irregular connective tissue',
      'Compare white and brown fat',
    ],
    highYield: [
      'Fibroblasts make the fibres and the ground substance (glycosaminoglycans). Macrophages come from monocytes and phagocytose.',
      'Collagen I is in bone, tendon and skin.', 'Collagen II is in hyaline and elastic cartilage.', 'Collagen III makes reticular fibres.', 'Collagen IV is in the basal lamina.',
      'Aponeuroses and tendons are dense regular connective tissue. Elastic tissue is not only fetal.',
      'White fat: one large droplet (unilocular).', 'Brown fat: many droplets, many mitochondria, rich nerve supply.',
    ],
    confusions: [{ confusion: 'Macrophages and fibroblasts both make collagen.', clarification: 'Fibroblasts make the fibres and the ground substance; macrophages engulf debris and present antigens.' }],
    recall: ['Compare white and brown adipose tissue.', ['White: unilocular cells with one big lipid droplet, energy store, insulation; mobilised by sympathetic nerves and hormones.', 'Brown: multilocular cells with many mitochondria containing thermogenin (UCP1), heat production, rich blood supply and nerves.', 'Brown fat is abundant in newborns and scarce in adults.']],
    sections: [
      {
        title: 'The cells of connective tissue',
        kind: 'classification',
        facts: [
          'Fibroblasts synthesise collagen, elastic and reticular fibres and the glycosaminoglycans of the ground substance.',
          'Macrophages are derived from blood monocytes.', 'They phagocytose, present antigen and secrete cytokines.',
          'Mast cells release histamine.', 'Plasma cells make antibodies.', 'Adipocytes store fat.',
        ],
        teach: [
          'Connective tissue consists of cells scattered in an extracellular matrix of fibres and ground substance. The resident cell is the fibroblast, which makes the fibres and the ground substance: connective tissue fibres and glycosaminoglycans (the acid mucopolysaccharides) are synthesised by fibroblasts (and, in cartilage and bone, by chondroblasts and osteoblasts), not by macrophages or plasma cells. Fibroblasts are important in wound healing and their less active form is the fibrocyte.',
          'The macrophage derives from the blood monocyte and is the main phagocyte of the connective tissue. It engulfs bacteria, dead cells and debris, presents antigens to lymphocytes, secretes cytokines and other substances which help in inflammation and repair, and can fuse to form giant cells. It is not a producer of fibres. Mast cells have granules of histamine and heparin and cause the early reactions in allergy, plasma cells (derived from B lymphocytes) secrete antibodies, and white blood cells such as neutrophils and eosinophils migrate into the tissue in inflammation. Adipocytes store fat.',
        ],
        terms: [['Fibroblast', 'The cell that makes the fibres and ground substance.'], ['Macrophage', 'A phagocyte derived from blood monocytes.']],
        pages: [[GR, [12, 13]]],
        note: 'Gray’s Anatomy for Students names the connective tissue cells and fibres in its tissue overview and points out that the properties of the tissue depend on the amount and arrangement of fibres, which sets the stage for the differences between a tendon and the dermis.',
        questions: [
          ['Connective tissue fibres and glycosaminoglycans are synthesised by', 'Fibroblasts', ['Macrophages', 'Plasma cells', 'Mast cells'], 'In cartilage and bone, by chondroblasts and osteoblasts.'],
          ['Macrophages are derived from', 'Blood monocytes', ['Fibroblasts of the matrix', 'B lymphocytes in lymph nodes', 'Mast cells in the tissue'], 'And they phagocytose.'],
          ['Which cell secretes antibodies in connective tissue?', 'Plasma cell', ['Mast cell of the tissue', 'Macrophage in the tissue', 'Fibroblast in the tissue'], 'A derivative of the B cell.'],
        ],
      },
      {
        title: 'Collagen, reticular and elastic fibres',
        kind: 'classification',
        facts: [
          'Type I: bone, tendon, skin and dentine.', 'Type II: hyaline and elastic cartilage.', 'Type III: reticular fibres.', 'Type IV: basal lamina.',
          'Reticular fibres (type III) form the framework of lymphoid organs, the liver and bone marrow.',
          'Elastic fibres (elastin and fibrillin) recoil. Elastic connective tissue is present in adults, for example in the vocal ligaments and arteries.',
        ],
        teach: [
          'Collagen is the commonest protein of the body and has many types. Type I, the most abundant, forms thick bundles in bone, tendon, ligament, dermis and fibrocartilage. Type II forms the thin fibrils of hyaline and elastic cartilage. Type III, the reticular fibre, forms a fine meshwork that supports the soft organs: lymph nodes, spleen, liver and bone marrow, and also forms the early scar. Type IV does not form fibres but a mesh in the basal lamina under epithelia. A technician who identifies type III collagen is therefore looking at reticular tissue, and the cartilage collagen is type II.',
          'Elastic fibres are made of elastin on a scaffold of fibrillin and can stretch and recoil. They are abundant in the walls of the large arteries, the lung, the skin and in certain ligaments such as the ligamenta flava and vocal ligaments, where they form elastic connective tissue. It is therefore false that elastic connective tissue is present only in fetuses: it is present in the adult.',
        ],
        table: {
          columns: ['Type', 'Where', 'Form'],
          rows: [
            ['I', 'Bone, tendon, dermis, fibrocartilage', 'Thick fibres, bundles'],
            ['II', 'Hyaline and elastic cartilage', 'Thin fibrils'],
            ['III', 'Reticular tissue: spleen, lymph node, liver, marrow', 'Fine network'],
            ['IV', 'Basal lamina', 'Sheet-like network'],
          ],
        },
        pages: [[GR, [12, 13]]],
        note: 'Gray’s Anatomy for Students states the main kinds of collagen in a short table and connects the proportion of collagen and elastin with the behaviour of the tissue, such as the toughness of a tendon against the stretch of an arterial wall.',
        questions: [
          ['Type II collagen is characteristic of', 'Hyaline cartilage', ['Tendon and ligament', 'Reticular tissue of organs', 'The basal lamina'], 'Also elastic cartilage.'],
          ['Reticular fibres are made of', 'Type III collagen', ['Type I collagen of tendon', 'Type II collagen of cartilage', 'Elastin with fibrillin'], 'They form the framework of lymphoid organs.'],
          ['Which collagen type is the most abundant in the body?', 'Type I', ['Type II', 'Type III', 'Type IV'], 'Bone, tendon, skin.'],
          { tf: 'Elastic connective tissue is present only in fetuses.', a: false, e: 'It is present in adult arteries and ligaments.' },
        ],
      },
      {
        title: 'Types of connective tissue proper',
        kind: 'comparison',
        facts: [
          'Loose connective tissue fills spaces and supports epithelia.', 'Dense regular connective tissue forms tendons, ligaments and aponeuroses.',
          'Dense irregular connective tissue forms the dermis and organ capsules.',
          'An aponeurosis is a flat sheet of dense regular connective tissue, as in the anterior abdominal wall.',
        ],
        teach: [
          'Connective tissue proper is classified by the proportion and the arrangement of the fibres. Loose (areolar) connective tissue has many cells and few, loosely woven fibres: it fills the spaces between organs and supports epithelia and vessels. Dense regular connective tissue has parallel bundles of type I collagen with rows of fibroblasts (tendinocytes) between them, which gives great strength in one direction: tendons and ligaments are made from it, and so are aponeuroses, which are flat fibrous sheets that join muscles to their insertions, such as those of the anterior abdominal wall. Dense irregular tissue has bundles running in all directions, resisting forces from any direction: it forms the dermis of the skin and the capsules of organs.',
          'Specialised forms include reticular tissue, which forms the framework of the lymphoid organs and liver; adipose tissue; and elastic connective tissue. Lymph and blood are sometimes counted as fluid connective tissues, since they too arise from mesenchyme and have a matrix, the plasma.',
        ],
        pages: [[GR, [13]]],
        note: 'Gray’s Anatomy for Students lists tendons, ligaments and aponeuroses together as fibrous connective tissue structures and distinguishes them from the muscle they serve, which explains why the sheets of the abdominal wall are aponeuroses rather than muscles.',
        questions: [
          ['Fibrous sheets of tissue in the anterior abdominal wall are', 'Aponeuroses, made of dense regular connective tissue', ['Fasciae, made of loose connective tissue with fat cells', 'Cartilages, made of type II collagen and matrix', 'Muscles, made of striated multinucleated fibres'], 'Parallel collagen bundles.'],
          ['The dermis of the skin is made of', 'Dense irregular connective tissue', ['Dense regular connective tissue', 'Loose connective tissue only', 'Reticular tissue only'], 'Fibres run in all directions.'],
          ['Tendons are made of', 'Dense regular connective tissue', ['Dense irregular connective tissue', 'Elastic cartilage', 'Adipose tissue'], 'Parallel type I collagen.'],
        ],
      },
      {
        title: 'White and brown adipose tissue',
        kind: 'comparison',
        facts: [
          'White fat: unilocular cells (signet-ring appearance) with one large droplet. It stores energy, insulates and cushions.',
          'Brown fat: multilocular cells with many mitochondria. It produces heat through uncoupling (thermogenin).',
          'Both are mobilised through sympathetic stimulation. Brown fat has a rich nerve and blood supply.',
        ],
        teach: [
          'White (unilocular) adipose tissue is the commonest fat. Each cell has one large lipid droplet that pushes the nucleus to the edge, giving the signet-ring appearance, and in sections the tissue looks like a meshwork of irregular polygonal profiles because the fat has been dissolved out during processing. It stores energy as triglycerides, insulates and cushions. Fat is mobilised when noradrenaline from sympathetic nerves and hormones such as adrenaline and glucagon activate hormone-sensitive lipase, which releases fatty acids into the blood, where they are carried on albumin.',
          'Brown (multilocular) adipose tissue is mostly found in newborns and hibernating animals. Its cells contain many small lipid droplets around a central nucleus and a very large number of mitochondria, which give the tissue its colour. The mitochondria contain the uncoupling protein thermogenin, so oxidation of fat produces heat instead of ATP. Brown fat is richly supplied with blood vessels and sympathetic nerves, and it is stimulated by the nervous system, in particular when the baby is cold. So brown fat cells contain several small droplets, not a single large one, have more mitochondria than white fat cells, and are under nervous control.',
          "A few facts to settle the usual options. Fat makes up about 20% or more of the body weight of an adult; it is a tissue of *cells*, with few fibres, and it is not phagocytic. It serves as an energy store, a heat insulator and a shock absorber, as in the sole of the foot. Fat breakdown and storage respond to insulin, growth hormone, thyroxine, testosterone, glucocorticoids and noradrenaline, but not to calcitonin or erythropoietin.",
        ],
        table: {
          columns: ['', 'White fat', 'Brown fat'],
          rows: [
            ['Droplets', 'One large (unilocular)', 'Many small (multilocular)'],
            ['Mitochondria', 'Few', 'Very many; thermogenin'],
            ['Function', 'Energy store, insulation', 'Heat production'],
            ['Nerve and blood supply', 'Moderate', 'Rich; nervous control'],
          ],
        },
        pages: [[GR, [12]]],
        note: 'Gray’s Anatomy for Students mentions the fat of the body in connection with its distribution and its role as an energy store and insulator, and points out the large amount of subcutaneous fat in the female, which shows why adipose tissue is regarded as a tissue with a metabolic role and not just a padding.',
        questions: [
          ['Brown fat cells', 'Contain many mitochondria and several small lipid droplets', ['Contain a single large lipid droplet and few mitochondria', 'Contain few mitochondria and are not under nervous control', 'Are found mostly in the adult abdomen and make no heat'], 'They produce heat.'],
          ['A specimen showing a meshwork of irregular polygonal profiles of cells with the nucleus pushed to the edge is', 'White (unilocular) fat', ['Brown (multilocular) fat', 'Hyaline cartilage tissue', 'Smooth muscle tissue'], 'The signet-ring cell.'],
          ['Mobilisation of fat from white adipose tissue is stimulated by', 'Noradrenaline from sympathetic nerves', ['Insulin from the pancreas', 'Acetylcholine from nerve endings', 'Aldosterone from the adrenal'], 'It activates hormone-sensitive lipase.'],
        ],
      },
    ],
  },

  // ───────────────────────── Lesson 3 ─────────────────────────
  {
    title: 'Cartilage and Bone',
    description: 'The types of cartilage and how it grows, the structure of bone tissue and the osteon, and how bone forms by intramembranous and endochondral ossification.',
    objectives: [
      'Name the types of cartilage and give an example of each',
      'Distinguish appositional from interstitial growth',
      'Describe the cells, matrix and osteon of bone',
      'Describe intramembranous and endochondral ossification',
    ],
    highYield: [
      'Hyaline cartilage (type II): articular, costal, nasal, tracheal; elastic: ear and epiglottis; fibrocartilage (type I): discs, menisci, symphysis.',
      'Appositional growth: from the perichondrium (adds matrix and cells at the surface); interstitial growth: chondrocytes divide within the matrix.',
      'Osteon: central canal, concentric lamellae, lacunae with osteocytes, canaliculi.',
      'Bone matrix: type I collagen plus calcium hydroxyapatite.',
    ],
    confusions: [{ confusion: 'Cartilage has blood vessels like bone.', clarification: 'Cartilage is avascular and is nourished by diffusion from the perichondrium or the synovial fluid.' }],
    recall: ['Describe the structure of an osteon.', ['A central (Haversian) canal with blood vessels and nerves.', 'Concentric lamellae of mineralised matrix around it, with osteocytes in lacunae between the lamellae.', 'Canaliculi carry the osteocyte processes and link the cells to each other and to the canal; Volkmann’s canals join the osteons.']],
    sections: [
      {
        title: 'The types of cartilage and what cartilage does',
        kind: 'classification',
        facts: [
          'Hyaline cartilage (type II collagen): articular surfaces, costal cartilages, nose, trachea, epiphyseal plates.',
          'Elastic cartilage: external ear, epiglottis; fibrocartilage (type I collagen): intervertebral discs, menisci, pubic symphysis.',
          'Cartilage is avascular; it gives support, an embryonic model for bone and smooth joint surfaces.',
        ],
        teach: [
          'Cartilage is a firm, flexible connective tissue made of chondrocytes lying in lacunae in a matrix rich in glycosaminoglycans and water, reinforced by collagen. It has no blood vessels, nerves or lymphatics, and its cells are nourished by diffusion through the matrix, which is why it heals slowly. It is covered by a perichondrium, except on joint surfaces, which has a fibrous outer layer and an inner chondrogenic layer.',
          'There are three types. Hyaline cartilage, the commonest, has fine type II collagen fibrils that are not seen in routine sections; it forms the articular cartilage of the ends of long bones, the costal cartilages, the cartilages of the nose, larynx and trachea, and the epiphyseal plates, and the model of most bones in the embryo. Elastic cartilage has elastic fibres as well, and is found in the external ear, the auditory tube and the epiglottis; it is more flexible and keeps its shape. Fibrocartilage has thick type I collagen bundles between rows of chondrocytes and no perichondrium: it resists compression and tension in the intervertebral discs, the pubic symphysis and the menisci.',
          'Cartilage does several things: it gives rigidity to soft tissues that need support, as in the airways and nose; it gives an embryonic model prior to the development of long bone; it provides a smooth, low-friction surface in joints, and it allows growth of bones in length at the epiphyseal plate.',
        ],
        table: {
          columns: ['Type', 'Collagen', 'Perichondrium', 'Examples'],
          rows: [
            ['Hyaline', 'II', 'Yes (not on articular surfaces)', 'Articular, costal, nasal, tracheal, epiphyseal plate'],
            ['Elastic', 'II + elastic fibres', 'Yes', 'Ear, epiglottis'],
            ['Fibrocartilage', 'I', 'No', 'Intervertebral disc, menisci, pubic symphysis'],
          ],
        },
        pages: [[GR, [12, 18]]],
        note: 'Gray’s Anatomy for Students describes the three types of cartilage briefly, with hyaline cartilage covering the articular surfaces and fibrocartilage forming the discs and menisci, and notes that cartilage has no blood supply and is nourished from the synovial fluid and surrounding tissue, which explains the poor healing of joint injuries.',
        questions: [
          ['Articular cartilages are made of', 'Hyaline cartilage', ['Elastic cartilage', 'Fibrocartilage', 'Bone'], 'Located at the ends of long bones.'],
          ['Cartilage that has no perichondrium and is rich in type I collagen is', 'Fibrocartilage', ['Hyaline cartilage', 'Elastic cartilage', 'Articular bone'], 'Discs and menisci.'],
          ['Elastic cartilage is found in the', 'Epiglottis and external ear', ['Intervertebral disc', 'Costal cartilage', 'Articular surface of the knee'], 'It contains elastic fibres.'],
          ['Which of these is a function of cartilage?', 'Provision of an embryonic model before the development of long bones', ['Storage of calcium and phosphate for the whole body', 'Production of blood cells within a central marrow cavity', 'Conduction of nerve impulses along very long axons'], 'Bone stores calcium.'],
        ],
      },
      {
        title: 'Growth of cartilage',
        kind: 'mechanism',
        facts: [
          'Appositional growth: chondroblasts of the perichondrium’s chondrogenic layer add new cartilage on the surface.',
          'Interstitial growth: chondrocytes divide in their lacunae, forming isogenous groups, and make matrix from within.',
          'Interstitial growth is limited to young, flexible cartilage and the epiphyseal plate.',
        ],
        teach: [
          'Cartilage can grow in two ways. In appositional growth, cells of the chondrogenic layer of the perichondrium differentiate into chondroblasts that lay down new matrix on the surface of the existing cartilage. Appositional growth therefore adds both new cells and new matrix to the surface: it produces matrix and cells in apposition to what is already there, and it occurs from the chondrogenic layer of the perichondrium.',
          'In interstitial growth, the chondrocytes inside the cartilage, still capable of dividing, divide within their lacunae and form small clusters called isogenous groups (cell nests). Each cell secretes its own matrix, which pushes the daughter cells apart, and the matrix immediately around each nest is called the territorial matrix. Interstitial growth is only possible while the matrix is still soft, so it is found in young cartilage and in the epiphyseal plate; in the adult, once the matrix has stiffened, growth is mainly appositional.',
        ],
        pages: [[GR, [18]]],
        note: 'Gray’s Anatomy for Students refers to the growth of long bones at the epiphyseal plate, which is a plate of hyaline cartilage, and so shows the importance of interstitial growth in lengthening, while the thickening is a result of apposition at the surface.',
        questions: [
          ['Appositional growth of cartilage occurs from', 'The chondrogenic layer of the perichondrium', ['The chondrocytes in the centre of the cartilage', 'The epiphyseal plate only', 'The synovial membrane'], 'Chondroblasts add matrix at the surface.'],
          ['Interstitial growth of cartilage involves', 'Division of chondrocytes within lacunae to form isogenous groups', ['Addition of new cells at the surface by the perichondrium', 'Calcification of the matrix around each of the cells', 'Invasion of the cartilage matrix by blood vessels from outside'], 'Cell nests.'],
          ['Appositional growth adds', 'Matrix and cells to the surface of the cartilage', ['Matrix but not cells, to the surface of the cartilage', 'Cells but not matrix, to the surface of the cartilage', 'Neither matrix nor cells, since the cartilage cannot grow'], 'From chondroblasts.'],
        ],
      },
      {
        title: 'Bone tissue and the osteon',
        kind: 'structure',
        facts: [
          'Cells: osteoprogenitor cells, osteoblasts (make matrix), osteocytes (maintain it) and osteoclasts (resorb it).',
          'Matrix: organic (type I collagen, proteoglycans) and inorganic (calcium hydroxyapatite).',
          'The osteon (Haversian system) is the unit of compact bone.',
        ],
        teach: [
          'Bone is a mineralised connective tissue. Its organic matrix, mostly type I collagen with a little ground substance, gives it tensile strength, and its inorganic matrix, calcium phosphate in the form of hydroxyapatite crystals, gives it hardness and makes it the main store of calcium. Osteoprogenitor cells on the surfaces differentiate into osteoblasts, which lay down the matrix and are the cells which also secrete the hormone osteocalcin that helps to regulate bone formation. When surrounded by matrix they become osteocytes, which sit in lacunae and keep the bone alive; the large, multinucleate osteoclasts, derived from monocytes, resorb bone.',
          'Compact bone is built of osteons. Each osteon is a cylinder with a central (Haversian) canal that carries blood vessels and nerves, surrounded by concentric lamellae of matrix; between the lamellae lie lacunae, each with an osteocyte, and thin canaliculi carry the osteocyte processes, which touch each other through gap junctions and so pass nutrients from the canal to the cells farthest from it. Volkmann’s canals run at right angles and link the central canals to each other and to the periosteum. Spongy (cancellous) bone has the same lamellae but forms a lattice of trabeculae filled with marrow and has no osteons.',
        ],
        terms: [['Osteon', 'The Haversian system: a central canal with concentric lamellae of bone around it.'], ['Canaliculus', 'A thin channel in the matrix that carries an osteocyte process.']],
        pages: [[GR, [13]]],
        note: 'Gray’s Anatomy for Students distinguishes compact bone from spongy bone and describes the periosteum and the arrangement of the bone into osteons, with the blood supply entering through nutrient foramina. It also gives the clinical importance of bone as a store of calcium and the fracture risk of bone in the elderly, especially after the menopause.',
        questions: [
          ['The osteon exhibits all of these EXCEPT', 'Cartilage lacunae with chondrocytes in the lamellae', ['A central canal carrying blood vessels and nerves', 'Concentric lamellae arranged around the central canal', 'Osteocytes in lacunae joined by fine canaliculi'], 'Bone has osteocytes.'],
          ['Which cell resorbs bone?', 'Osteoclast', ['Osteoblast', 'Osteocyte', 'Osteoprogenitor cell'], 'A multinucleate cell.'],
          ['The inorganic part of the bone matrix is mainly', 'Calcium hydroxyapatite', ['Type I collagen fibres', 'Chondroitin sulphate', 'Elastin and fibrillin'], 'The organic part is collagen.'],
          ['Which hormone produced by bone tissue helps regulate bone formation?', 'Osteocalcin', ['Calcitonin', 'Parathyroid hormone', 'Calcitriol'], 'Made by osteoblasts.'],
        ],
      },
      {
        title: 'Teeth, dentine and enamel',
        kind: 'structure',
        facts: [
          'Enamel is made by ameloblasts, which are lost when the tooth erupts; dentine is made by odontoblasts, which survive.',
          'Odontoblasts keep making dentine throughout life, so dentine is replaceable.',
          'The pulp holds the vessels and nerves of the tooth.',
        ],
        teach: [
          'A tooth is built of three hard tissues around a soft pulp. Enamel, the hardest tissue of the body, is made of calcium hydroxyapatite crystals laid down by ameloblasts, epithelial cells that are lost when the tooth erupts, so enamel cannot be replaced once it is worn or damaged. Dentine forms the bulk of the tooth and is like bone, but without osteocytes: the odontoblasts that make it lie at the edge of the pulp and send long processes into canals in the dentine.',
          'Because the odontoblasts stay alive, dentine can be replaced throughout the life of the tooth: new odontoblasts differentiate from pulp cells when the old ones are lost, and the cells go on laying down secondary dentine slowly and make tertiary dentine in response to injury. The pulp in the centre is loose connective tissue with blood vessels and nerves, which enter through the apical foramen; the cementum covers the root and is attached to the bone by the periodontal ligament.',
        ],
        terms: [['Odontoblast', 'The cell that makes dentine and lines the pulp cavity.'], ['Ameloblast', 'The enamel-forming cell, lost at eruption.']],
        questions: [
          ['Dentine can be replaced throughout the life of the tooth because', 'New odontoblasts differentiate from pulp cells', ['Ameloblasts keep making it after eruption', 'Osteoblasts migrate into it from the jaw', 'Enamel turns into dentine with time'], 'The odontoblasts remain alive.'],
          ['Enamel is made by', 'Ameloblasts', ['Odontoblasts', 'Cementoblasts', 'Osteoblasts'], 'They are lost at eruption.'],
          ['The soft tissue in the centre of a tooth is the', 'Pulp', ['Cementum', 'Periodontal ligament', 'Enamel organ'], 'With vessels and nerves.'],
        ],
      },
      {
        title: 'Ossification and bone growth',
        kind: 'pathway',
        facts: [
          'Intramembranous ossification forms the flat bones of the skull, the mandible and the clavicle.',
          'Endochondral ossification forms long bones from a hyaline cartilage model.',
          'The epiphyseal plate has zones: reserve, proliferation, hypertrophy, calcification and ossification.',
        ],
        teach: [
          'Bone forms in two ways. In intramembranous ossification, bone develops directly in a sheet of embryonic connective tissue: mesenchymal cells condense and become osteoblasts that secrete matrix, forming trabeculae which fuse. This forms the flat bones of the skull, most of the mandible and the clavicle, and it explains the fontanelles of the fetal skull. In endochondral ossification, a hyaline cartilage model of the bone is first formed and then replaced by bone: a bone collar forms round the shaft of the model, the cartilage inside calcifies and degenerates, blood vessels bring osteoblasts, and a primary centre appears in the diaphysis, followed by secondary centres in the epiphyses after birth.',
          'Between the diaphysis and the epiphysis, a plate of cartilage persists as the epiphyseal plate, where the bone grows in length. Its zones from the epiphysis towards the shaft are the reserve zone, the zone of proliferation (chondrocytes in stacks), the zone of hypertrophy, the zone of calcification and the zone of ossification, where bone is laid down on the calcified cartilage. When growth stops after puberty, the plate ossifies and fuses (the epiphyseal line). Throughout life bone is remodelled by osteoclasts and osteoblasts, and in older women, after the menopause, the loss of oestrogen increases resorption and the risk of fractures.',
        ],
        pages: [[GR, [18, 22]]],
        note: 'Gray’s Anatomy for Students gives the order of events in the ossification of the long bones, with the primary centre in the shaft and the secondary centres in the ends, and relates the fusion of the epiphyses to age, which is how bone age is used in estimating the age of a growing child.',
        questions: [
          ['The flat bones of the skull form by', 'Intramembranous ossification', ['Endochondral ossification', 'Interstitial growth', 'Appositional growth of cartilage'], 'No cartilage model.'],
          ['Long bones lengthen at the', 'Epiphyseal plate', ['Periosteum', 'Endosteum', 'Diaphyseal cortex'], 'By interstitial growth of cartilage.'],
          ['In endochondral ossification, the first model of the bone is made of', 'Hyaline cartilage', ['Fibrocartilage', 'Dense connective tissue', 'Woven bone'], 'It is replaced by bone.'],
          ['After the epiphyseal plate closes, it leaves the', 'Epiphyseal line', ['Periosteal collar', 'Haversian canal', 'Primary centre'], 'Growth in length stops.'],
        ],
      },
    ],
  },
];
