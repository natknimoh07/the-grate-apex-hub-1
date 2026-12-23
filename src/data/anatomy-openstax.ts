// More OpenStax pictures for the anatomy lessons (owner, 2026-12-22: "use OpenStax images").
// The General Anatomy lessons (planes, bones, skull, vertebrae, limb bones, joints) had no
// pictures at all. All are figures from OpenStax "Anatomy and Physiology" (1st edition,
// CC BY 4.0) that are already in public/images/openstax/ but were not shown anywhere.
// Captions and "what to notice" notes are our own words, written after looking at each
// picture. lesson id → reading-section title → pictures; merged into illustrationsFor
// (data/illustrations.ts) after the other OpenStax pictures.
import type { Illustration } from '@/data/illustrations';

const CREDIT = 'OpenStax, Anatomy and Physiology · CC BY 4.0';
const SOURCE = 'https://openstax.org/details/books/anatomy-and-physiology';

const pic = (file: string, width: number, height: number, caption: string, note: string): Illustration => ({
  src: `/images/openstax/${file}`,
  width,
  height,
  caption,
  credit: CREDIT,
  sourceUrl: SOURCE,
  note,
});

export const ANATOMY_OPENSTAX: Record<string, Record<string, Illustration[]>> = {
  'cardiovascular-system-gross-2': {
    'Fibrous and Serous Pericardium': [
      pic('112-serous-membrane-new.jpg', 883, 433,
        'The heart inside its pericardial sac (left), and a fist pushed into a balloon as a model (right).',
        'A serous membrane is a double bag. The visceral pericardium sticks to the heart itself and the parietal pericardium is the outer layer of the sac; the pericardial cavity between them is only a thin film of fluid, not an open space. The fist and balloon show the idea: the fist is the heart, the layer of balloon against the fist is the visceral layer, the outer wall of the balloon is the parietal layer, and the air inside is the cavity. The heart is wrapped by the sac without being inside the cavity.'),
    ],
  },
  'histology-1': {
    'Cell junctions': [
      pic('402-types-of-cell-junctions-new.jpg', 857, 1000,
        'The junctions between epithelial cells: tight, gap and anchoring junctions.',
        'Group them by what they do. A tight junction (top left) seals the gap between cells with strands of transmembrane proteins, so fluid cannot leak between them. A gap junction (top right) is a channel made of connexons that lets small molecules and ions pass from one cell to the next. The anchoring junctions hold cells together: desmosomes (rivets that link the keratin filaments of two cells), adherens junctions (a band linked to actin filaments) and hemidesmosomes (which tie the base of a cell to the basal lamina below, using integrins).'),
    ],
    'Glands and modes of secretion': [
      pic('405-modes-of-secretion-by-glands-updated.jpg', 983, 1000,
        'The three ways a gland cell releases its secretion.',
        'In merocrine secretion (top) the product is packaged in secretory vesicles made by the Golgi complex and released by exocytosis, and the cell is left whole: salivary and sweat glands. In apocrine secretion (middle) a pinched-off portion of the cell becomes the secretion. In holocrine secretion (bottom) the cell fills with product, dies and becomes the secretion: sebaceous glands. The difference is how much of the cell is lost.'),
      pic('406-types-of-glands.jpg', 923, 1000,
        'Gland shapes: simple and compound, tubular and alveolar (acinar).',
        'Two questions classify a gland. Is the duct unbranched (simple) or branched (compound)? Is the secretory part a tube (tubular) or a rounded sac (alveolar or acinar)? Each cell in the figure carries an example: intestinal glands are simple tubular, sweat glands are simple coiled tubular, sebaceous glands are simple branched alveolar, salivary glands are compound tubuloalveolar and mammary glands are compound alveolar.'),
    ],
  },
  'histology-3': {
    'Bone tissue and the osteon': [
      pic('606-spongy-bone.jpg', 1000, 664,
        'Spongy bone: the trabeculae, and one trabecula enlarged to show its cells.',
        'Spongy bone is a network of thin plates, the trabeculae, with spaces between them for marrow; compact bone (the top left) is the solid layer outside it. In the enlargement on the right a trabecula is built of lamellae (layers of matrix). Osteocytes sit in small spaces called lacunae, and tiny channels called canaliculi connect them to each other and to the surface. Osteoblasts line the surface where new bone is laid down, and osteoclasts are the large cells that remove it. A trabecula is thin, so its cells are fed from the marrow spaces and it has no central canal; the central canals belong to the osteons of compact bone.'),
      pic('607-periosteum-and-endosteum.jpg', 1000, 500,
        'The periosteum on the outside of a bone (left) and the endosteum on the inside (right).',
        'Two membranes cover bone. The periosteum covers the outer surface: its outer fibrous layer is dense connective tissue, and its inner cellular layer lies against the bone matrix. The endosteum lines the inner surfaces, including the medullary cavity and the trabeculae. Look at the cells labelled at the endosteum: osteogenic cells, osteoblasts, osteocytes and osteoclasts. They are the cells that build, maintain and remove bone, so both membranes take part in repair.'),
    ],
    'Ossification and bone growth': [
      pic('608-endochrondal-ossification.jpg', 749, 1000,
        'Endochondral ossification, from a cartilage model to a long bone (a to f).',
        'Read it as a sequence. A hyaline cartilage model forms the shape of the future bone; the middle of the shaft calcifies and a bone collar forms round it. Blood vessels invade and a primary ossification center begins in the shaft. Later, secondary ossification centers appear in the ends (epiphyses). At the end, the only cartilage left is the articular cartilage and the epiphyseal plate, which makes the bone grow longer.'),
      pic('611-intramembraneous-ossification.jpg', 1000, 698,
        'Intramembranous ossification, from mesenchyme to flat bone (a to d).',
        'This is the way flat bones of the skull form, straight from mesenchyme without a cartilage model. (a) Mesenchymal cells gather at an ossification center and become osteoblasts, which make the soft osteoid. (b) The osteoid calcifies and traps osteoblasts, which become osteocytes. (c) Trabeculae of woven bone form and vessels grow among them, and the mesenchyme on the surface forms the periosteum. (d) The surface is filled in as compact bone and the middle stays as spongy bone.'),
      pic('622-longitudinal-bone-growth.jpg', 642, 1000,
        'The zones of the epiphyseal (growth) plate, from the epiphysis down to the shaft.',
        'Growth in length happens in the plate, in a fixed order of zones. The reserve zone holds resting chondrocytes. The proliferative zone is where the cells divide and line up in columns. In the zone of maturation and hypertrophy they enlarge. In the zone of calcified matrix the cells die and the matrix calcifies, and in the zone of ossification the vessels and osteoblasts replace the cartilage with bone. The bone grows longer because new cartilage is made at the top as fast as it is replaced at the bottom.'),
      pic('623-epiphyseal-plate-line.jpg', 790, 625,
        'A growing femur (a) with its epiphyseal plate, and a mature femur (b) with the epiphyseal line.',
        'In a child the plate (marked in pink) is still hyaline cartilage between the epiphysis and the metaphysis. When growth stops, the plate ossifies completely and what remains is the epiphyseal line, a thin scar of bone. The two bones show the same regions: epiphysis, metaphysis and diaphysis.'),
    ],
  },
  'histology-4': {
    'Neurons, myelin and neuroglia': [
      pic('1206-the-neuron.jpg', 825, 552,
        'A neuron and its parts.',
        'Information flows through a neuron in one direction. The dendrites receive signals and the cell body (soma) with its nucleus integrates them. The axon carries the signal away. Its insulating myelin sheath is made in the central nervous system by an oligodendrocyte, and the gaps between the segments are the nodes of Ranvier, where the signal jumps. At the end, the axon terminals form synapses with the next cell.'),
      pic('1207-neuron-shape-classification.jpg', 893, 566,
        'The three structural types of neuron.',
        'Count the processes that leave the cell body. A multipolar neuron has many dendrites and one axon and is the most common kind, especially in the brain. A bipolar neuron has one dendrite and one axon, one on each side of the cell body, and is found in the retina and the olfactory epithelium. A unipolar neuron has a single process that splits in two (a sensory neuron of a dorsal root ganglion).'),
      pic('1209-glial-cells-of-the-cns-02.jpg', 825, 637,
        'The glial cells of the central nervous system.',
        'Four kinds support the neurons of the brain and the spinal cord. Astrocytes are star-shaped, hold neurons in place, supply nutrients and help form the blood-brain barrier. Oligodendrocytes wrap their processes round axons to make myelin. Microglia are the small immune cells that remove debris. Ependymal cells line the fluid-filled cavities and help circulate the cerebrospinal fluid.'),
      pic('1210-glial-cells-of-the-pns.jpg', 790, 494,
        'The glial cells of the peripheral nervous system.',
        'There are two kinds. Satellite cells surround the cell bodies of neurons in a ganglion and support them. Schwann cells wrap round the axons of peripheral nerves to make myelin, and one Schwann cell myelinates a single stretch of one axon, unlike an oligodendrocyte, which serves several axons.'),
    ],
    'Skeletal, cardiac and smooth muscle': [
      pic('1022-muscle-fibers-small.jpg', 801, 642,
        'A skeletal muscle fibre cut across (top) and one myofibril with its sarcomere (bottom).',
        'A muscle fibre is a single long cell with many nuclei at its edge, filled with myofibrils. Each myofibril is a chain of sarcomeres, the contracting units, from one Z disc to the next. Thin (actin) filaments are attached to the Z discs and thick (myosin) filaments sit in the middle; the dark A band is the length of the thick filaments, and the lighter I band lies on either side of the Z disc. These alternating bands are what give skeletal muscle its striped (striated) look.'),
      pic('1020-cardiac-muscle.jpg', 1000, 468,
        'Cardiac muscle: branching fibres joined by intercalated discs (enlarged on the right).',
        'Cardiac muscle is also striated, but its cells are shorter, branched, and have one central nucleus. They are joined end to end by intercalated discs. In the enlargement, desmosomes hold the cells together against the force of beating, and gap junctions let the electrical signal pass straight from one cell to the next, so the heart muscle works as one unit.'),
      pic('1028-smooth-muscle-contraction.jpg', 1000, 207,
        'A relaxed smooth muscle cell (left) and a contracted one (right).',
        'Smooth muscle cells are spindle-shaped with one central nucleus and no striations, because they have no sarcomeres. Their contractile filaments are anchored to dense bodies and linked by a network of intermediate filaments. When the cell contracts, the whole cell shortens and bunches up, as in the right-hand cell.'),
    ],
  },
  'neuroanatomy-1': {
    'Divisions of the Nervous System': [
      pic('1205-somatic-autonomic-enteric-structuresn.jpg', 993, 546,
        'The nervous system divided by where its parts lie, and by what they do.',
        'There are two ways to divide it, and the picture shows both. By position, the central nervous system (CNS) is the brain and the spinal cord, and the peripheral nervous system (PNS) is everything outside them: the nerves and the ganglia, which hold the cell bodies of sensory neurons and relay the autonomic motor signals. By function, the somatic part handles voluntary movement and sensation from the skin and muscles, and the autonomic part runs involuntary functions. The enteric nervous system in the wall of the digestive tract can work on its own, independently of the brain and cord.'),
    ],
  },
  'upper-limb-1': {
    'Endochondral Ossification and Growth Plate Biology': [
      pic('623-epiphyseal-plate-line.jpg', 790, 625,
        'The femur of a growing child (a) and of an adult (b), showing the growth plate and its remnant.',
        'This is the bone-growth idea in one picture, and the same plan holds for the long bones of the arm and forearm. In (a) the epiphyseal plate (pink) is still active: cartilage is made on the epiphyseal side and turned into bone on the shaft side, so the bone lengthens. In (b) growth has ended, the plate has turned to bone and only a faint epiphyseal line is left. A fracture through the plate in a child can stop growth in that bone.'),
    ],
  },
  'upper-limb-2': {
    'Articulations of the Pectoral Girdle': [
      pic('802-pectoral-girdle.jpg', 725, 1000,
        'The pectoral girdle from the front and from behind, and the clavicle from above and below.',
        'Three joints connect the girdle: the sternoclavicular joint joins the clavicle to the sternum (the only bony link between the arm and the trunk), the acromioclavicular joint joins the clavicle to the acromion of the scapula, and the glenohumeral joint is the shoulder joint proper. The coracoclavicular ligament holds the clavicle and the coracoid process together and keeps the acromioclavicular joint stable.'),
    ],
    'The Glenohumeral Joint and Stability': [
      pic('914-shoulder-joint.jpg', 1000, 731,
        'A section through the shoulder joint, with its ligaments, bursa and tendons.',
        'The head of the humerus is much larger than the shallow glenoid cavity, and the glenoid labrum (a rim of fibrocartilage) deepens the socket a little. That gives a very free joint with little bony stability, so the stability comes from the structures around it: the articular capsule, the tendon of the supraspinatus (one of the rotator cuff tendons) over the top, and the long head of biceps passing through the joint. The coracoacromial ligament and the acromion form a roof, with the subacromial bursa beneath it to reduce friction.'),
    ],
    'The Elbow Joint, Collateral Ligaments and Carrying Angle': [
      pic('915-elbow-joint.jpg', 1000, 809,
        'The elbow joint in a section from the side (a), and its ligaments from the side (b) and from the inside (c).',
        'The humerus meets the ulna at the trochlea (the hinge that allows bending) and the radius at the capitulum. The capsule is strengthened at the sides by two collateral ligaments: the radial collateral ligament on the lateral side, and the ulnar collateral ligament on the medial side. The annular ligament is a ring that holds the head of the radius against the ulna while it turns. In the section, notice the olecranon bursa and the fat pads.'),
    ],
    'Radioulnar Joints, the TFCC and the Radiocarpal Joint': [
      pic('806-hand-and-wrist.jpg', 1000, 805,
        'The bones of the wrist and hand, seen from the front.',
        'Look at the proximal row of carpal bones. The radiocarpal joint is the joint between the lower end of the radius and the scaphoid and lunate, which is why a fall on the outstretched hand most often injures the scaphoid and the radius. The ulna does not reach the carpus directly: the articular disc of the triangular fibrocartilage complex lies between the ulna and the carpal bones. Find the bones you would feel when you press on the wrist, and keep their positions in mind for the snuffbox.'),
    ],
  },
  'head-and-neck-3': {
    'Bony Orbit and its Openings': [
      pic('704-skull-01.jpg', 1000, 846,
        'The skull from the front, with the orbit and its openings named.',
        'Each orbit is a pyramid made by seven bones: the frontal, maxilla, zygomatic, sphenoid, ethmoid, lacrimal and palatine. Its openings carry the structures that serve the eye. The optic canal passes the optic nerve and the ophthalmic artery, the superior orbital fissure passes the nerves to the eye muscles, and the inferior orbital fissure lies below it. The supraorbital foramen (above the orbit) and the infraorbital foramen (below it) pass the nerves of the forehead and the cheek.'),
    ],
    'Lacrimal Apparatus and the Eye': [
      pic('1413-structure-of-the-eye.jpg', 1000, 571,
        'The eye in section: cornea, lens, chambers, retina and optic nerve.',
        'Tears are made by the lacrimal gland and spread across the front of this eye, then drained by the lacrimal puncta at the medial corner. The picture shows the structure those tears protect: the transparent cornea at the front, the lens behind the pupil, the fluid-filled chambers, and the retina at the back, which sends signals to the brain along the optic nerve. The orbit and its muscles hold and move this eyeball.'),
    ],
  },
  'head-and-neck-5': {
    'Walls and Openings of the Nasal Cavity': [
      pic('724-paranasal-sinuses.jpg', 827, 558,
        'The paranasal sinuses from the front (left) and from the side (right).',
        'The four paranasal sinuses are air-filled spaces in the skull bones around the nasal cavity, each named for its bone: the frontal sinus above, the sphenoid sinus behind, the ethmoid air cells between the eyes and the maxillary sinus in the cheek, the largest of them. All of them drain into the nasal cavity, which is why an infection in the nose can spread into them, and why they lighten the skull and give the voice resonance.'),
    ],
  },
  'respiratory-system-gross-4': {
    'Components and Structure of the Thoracic Wall': [
      pic('721-rib-cage.jpg', 1000, 592,
        'The sternum (left) and the thoracic cage seen from the front (right).',
        'The thoracic wall is the bony cage of 12 pairs of ribs, the sternum in front and the thoracic vertebrae behind, held together by costal cartilages and the intercostal muscles in the gaps. Count the ribs from the top: the numbers on the picture show how the costal cartilages of ribs 1 to 7 reach the sternum. The jugular notch and the sternal angle are landmarks you can feel, and the intercostal spaces are named for the rib above them.'),
    ],
  },
  'general-anatomy-1': {
    'The anatomical position and the planes': [
      pic('109-planes-of-body.jpg', 827, 847,
        'The three standard planes drawn through a body in the anatomical position.',
        'Each plane is a flat cut. The sagittal plane runs front to back and splits the body into right and left parts; the one exactly down the midline is the midsagittal (median) plane. The frontal (coronal) plane is also vertical but runs side to side, giving a front part and a back part. The transverse plane is horizontal and gives a top part and a bottom part. Check that you can say which two halves each plane makes.'),
      pic('107-regions-of-human-body.jpg', 1000, 876,
        'The named regions of the body, from the front (a) and from the back (b).',
        'Every region has a common word and a Latin-based word in brackets: the arm is the brachium (brachial), the front of the knee is the patella (patellar), the back of the knee is the popliteus (popliteal). Learn them in pairs, because clinical notes use the second one. Notice that the trunk, the upper limb and the lower limb are the three big groupings at the sides of the picture.'),
    ],
    'Directional terms and the body cavities': [
      pic('108-directional-terms.jpg', 985, 1000,
        'The directional terms, shown on a standing body seen from the side and from the front.',
        'Directional terms always describe one structure compared with another, with the body in the anatomical position. Superior and inferior (cranial and caudal) are up and down; anterior and posterior (ventral and dorsal) are front and back; medial is toward the midline and lateral is away from it. Proximal and distal apply to limbs: proximal is nearer the trunk, distal is farther from it. The elbow is proximal to the wrist, and the wrist is distal to the elbow.'),
      pic('110-dorsal-ventral-body-cavities.jpg', 1000, 579,
        'The dorsal and ventral body cavities and what each one holds, in a side view and a front view.',
        'The dorsal cavity is at the back and holds the central nervous system: the cranial cavity (brain) and the vertebral cavity (spinal cord). The ventral cavity is at the front and is split by the diaphragm into the thoracic cavity above (the lungs in two pleural cavities and the heart in the pericardial cavity, with the mediastinum between them) and the abdominopelvic cavity below (the abdominal cavity running into the pelvic cavity). Notice how the diaphragm is the only floor between the chest and the abdomen.'),
    ],
  },
  'general-anatomy-2': {
    'Functions of the skeleton and the types of bone': [
      pic('601-bone-classification.jpg', 863, 1000,
        'The five shapes of bone, each with an example.',
        'Bones are classified by shape, not by size. Long bones are longer than wide (the femur). Short bones are roughly cube-shaped (the tarsal bones such as the cuneiforms). Flat bones are thin plates (the sternum). Irregular bones have complex shapes (a vertebra). Sesamoid bones develop inside a tendon (the patella). A quick test: if the question names a bone, say which of the five shapes it is before you recall anything else.'),
      pic('701-axial-skeleton-01.jpg', 983, 1000,
        'The axial skeleton (tan) seen from the front and the back.',
        'The axial skeleton is the skull, the vertebral column and the thoracic cage of ribs and sternum: it forms the long axis of the body. The key is the colour: everything tan is axial, and the limbs and girdles you will meet in the next picture are the appendicular skeleton. Count the parts of the vertebral column here and notice how the sternum and ribs close the chest in front.'),
    ],
    'The parts of a long bone and bone composition': [
      pic('603-anatomy-of-a-long-bone.jpg', 592, 1000,
        'A long bone (the femur) in section, with its parts named.',
        'Read it from the top: the epiphysis (the end, covered by articular cartilage and filled with spongy bone and red marrow), the metaphysis (where the end meets the shaft; the epiphyseal line is the scar of the growth plate), and the diaphysis (the shaft, a tube of compact bone around the medullary cavity, which holds yellow marrow in an adult). The periosteum covers the outside and the endosteum lines the cavity. A nutrient artery enters through the shaft.'),
      pic('604-bone-cells.jpg', 807, 567,
        'The four cells of bone.',
        'Match each cell to its job. The osteogenic cell is the stem cell that gives rise to the others. The osteoblast builds new bone matrix. The osteocyte is a former osteoblast trapped in the matrix, and it maintains the tissue. The osteoclast is a large cell that breaks bone down (resorbs it). Bone stays healthy through the balance between building (osteoblasts) and removing (osteoclasts).'),
      pic('602-bone-markings.jpg', 931, 1000,
        'Bone markings: processes, elevations, depressions and openings.',
        'Markings tell you what a bone does. Processes where tendons and ligaments attach (tubercle, tuberosity, crest) stick out of the surface. Processes that form joints (head, condyle, facet) are smooth. Depressions (fossa, sulcus) and openings (foramen, canal, fissure, sinus) usually let vessels and nerves pass. Look at the femur and humerus on the left, the pelvis at the top right and the skull at the bottom right to see one example of each kind.'),
      pic('621-anatomy-of-a-flat-bone.jpg', 812, 411,
        'A flat bone of the skull cut across.',
        'A flat bone is a sandwich: two thin layers of compact bone with a layer of spongy bone, the diploe, between them, and periosteum over the outside. This structure is light yet strong, and it is why a skull fracture can spare one layer. It has no marrow cavity like a long bone does.'),
    ],
  },
  'general-anatomy-3': {
    'The skull, sutures and fontanelles': [
      pic('704-skull-01.jpg', 1000, 846,
        'The skull from the front, with each bone coloured.',
        'Use the colours to separate the bones: frontal (pink) forms the forehead, the maxillae and zygomatic bones form the upper face and cheeks, the nasal bones form the bridge of the nose, and the mandible is the lower jaw. The orbit is made by seven bones, so trace its rim and floor. The vomer and the perpendicular plate of the ethmoid form the nasal septum.'),
      pic('705-lateral-view-of-skull-01.jpg', 1000, 686,
        'The skull from the side, with each bone coloured.',
        'The four bones that meet at the side of the skull are the frontal, parietal, temporal and sphenoid. The place where they meet is the pterion, a weak spot circled here, with a major artery beneath it. The sutures are named for the bones they join: the coronal suture is between frontal and parietal, the squamous suture is between parietal and temporal, and the lambdoid suture is at the back. Find the zygomatic arch, the mastoid process and the styloid process too.'),
      pic('730-posterior-view-skull.jpg', 810, 631,
        'The skull from behind.',
        'The two parietal bones meet at the sagittal suture and join the occipital bone at the lambdoid suture. On the occipital bone, find the external occipital protuberance, the superior nuchal line where neck muscles attach, the occipital condyles that sit on the atlas, and the foramen magnum through which the spinal cord leaves the skull.'),
      pic('702-newborn-skull-01.jpg', 1000, 337,
        'A newborn skull from above (left) and from the side (right), with the fontanelles named.',
        'In a baby the skull bones are not yet fused, and the gaps between them are the fontanelles, soft spots covered by membrane. The anterior fontanelle (diamond-shaped, where the frontal and parietal bones meet) is the largest and closes at about 18 to 24 months. The posterior fontanelle (triangular, between the parietals and the occipital) closes by about 2 to 3 months. The sphenoidal and mastoid fontanelles are at the sides. They let the head change shape during birth and allow the brain to grow.'),
      pic('712-hyoid-bone.jpg', 639, 1000,
        'The hyoid bone: its position in the neck (top) and its shape from the front and the side.',
        'The hyoid is the only bone that does not join any other bone. It hangs below the mandible, above the larynx, and is held there by muscles and ligaments. It has a body and two pairs of horns, the greater and the lesser horns. It anchors the tongue and the larynx and moves when you swallow.'),
    ],
    'The vertebral column and its curvatures': [
      pic('715-vertebral-column-408a.jpg', 1000, 954,
        'The vertebral column from the back and the side, with its four curves.',
        'Count the vertebrae by region: 7 cervical, 12 thoracic, 5 lumbar, then the fused sacrum and coccyx. From the side the column makes an S-shape: the cervical and lumbar curves bend forward (lordoses) and the thoracic and sacrococcygeal curves bend backward (kyphoses). The thoracic and sacral curves are the primary curves present at birth; the cervical and lumbar curves develop later, as a baby holds up the head and learns to stand.'),
      pic('717-abnormal-curves-of-vertebral-column.jpg', 1000, 384,
        'Three abnormal curves: scoliosis, kyphosis and lordosis.',
        'Scoliosis is a sideways curve, seen on an X-ray from behind. Kyphosis is an exaggerated backward curve of the thoracic spine (a hunchback). Lordosis is an exaggerated inward curve of the lumbar spine, as the silhouette of a pregnant woman shows. Ask which direction the spine bends and in which region, and the name follows.'),
    ],
    'The types of vertebrae': [
      pic('718-vertebra.jpg', 1000, 435,
        'A typical vertebra from above (left) and several vertebrae joined together (right).',
        'Every typical vertebra has a body at the front that bears weight and a vertebral arch behind it made of two pedicles and two laminae. The body and the arch enclose the vertebral foramen, which together form the vertebral canal for the spinal cord. A spinous process points back, and a transverse process sticks out on each side. Between the bodies is an intervertebral disc, and spinal nerves leave through the intervertebral foramina.'),
      pic('723-cervical-vertebrae.jpg', 873, 1000,
        'The cervical vertebrae: a typical one, then the atlas (C1) and the axis (C2).',
        'Three signs identify a cervical vertebra: a small body, a bifid (split) spinous process, and a transverse foramen in each transverse process, through which the vertebral artery passes. The atlas (C1) has no body and carries the skull. The axis (C2) has the dens (odontoid process) that projects up through the atlas and acts as a pivot, so you can turn your head.'),
      pic('719-thoracic-vertebra.jpg', 843, 633,
        'Thoracic vertebrae seen from the side.',
        'The thoracic vertebrae are the ones that carry ribs, so look for the costal facets: the superior and inferior costal facets on the body and a facet for the tubercle of the rib on the transverse process. The spinous process is long and slopes downward. These articular facets let the ribs rotate slightly during breathing.'),
      pic('725-lumbar-vertebrae.jpg', 638, 588,
        'Lumbar vertebrae seen from the side.',
        'The lumbar vertebrae carry the most weight, so their bodies are the largest and thickest. They have short, blunt, hatchet-shaped spinous processes that stick straight back, and no costal facets and no transverse foramina. These features separate them from thoracic and cervical vertebrae.'),
      pic('720-sacrum-and-coccyx.jpg', 1000, 447,
        'The sacrum and the coccyx from the front and the back.',
        'The sacrum is five fused vertebrae forming a triangle between the two hip bones. The front is smooth and concave, with four pairs of anterior sacral foramina where the sacral nerves leave; the top edge is the sacral promontory. The back is rough, with the median sacral crest, the sacral hiatus at the bottom and the auricular surface on each side, where it joins the ilium. The coccyx is the small tail of fused vertebrae below it.'),
    ],
    'Ribs and the sternum': [
      pic('721-rib-cage.jpg', 1000, 592,
        'The sternum (left) and the rib cage (right) seen from the front.',
        'The sternum has three parts from top to bottom: the manubrium, the body and the xiphoid process. The jugular notch is at the top of the manubrium, and the sternal angle is the ridge where manubrium and body meet, level with the second rib. Ribs 1 to 7 are true ribs that reach the sternum through their own costal cartilage; ribs 8 to 10 join through a shared cartilage; ribs 11 and 12 float free. The gaps between ribs are the intercostal spaces.'),
    ],
  },
  'general-anatomy-4': {
    'The hip bone and the pelvis': [
      pic('808-hip-bone.jpg', 974, 700,
        'The right hip bone from the outside (left) and the inside (right), with its three parts coloured.',
        'The hip bone is three bones fused: the ilium (green), the ischium (orange) and the pubis (purple). They meet in the acetabulum, the socket for the head of the femur. On the ilium find the iliac crest and the anterior superior iliac spine, a landmark you can feel. The ischial tuberosity is the part you sit on, and the obturator foramen is the large hole between ischium and pubis.'),
      pic('809-male-female-pelvic-girdle.jpg', 956, 448,
        'The female (left) and male (right) pelvis, with the pelvic brim outlined in red.',
        'The red ring is the pelvic brim, the opening of the true pelvis. In the female pelvis the brim is wide and round and the subpubic angle underneath is wide, which suits childbirth. In the male pelvis the brim is narrower and heart-shaped and the subpubic angle is narrow. These differences are the standard way to tell a male from a female pelvis.'),
    ],
    'The femur, patella, tibia and fibula': [
      pic('810-femur-and-patella.jpg', 639, 1000,
        'The femur, with the patella, from the front (left) and the back (right).',
        'At the top, the head of the femur fits the acetabulum and the neck joins it to the shaft; the greater and lesser trochanters are the large processes for muscle attachment. On the back of the shaft is the linea aspera. At the lower end the medial and lateral condyles meet the tibia, and the patella sits in front of the knee.'),
      pic('811-tibia-and-fibula.jpg', 809, 1000,
        'The tibia and fibula of the right leg from the front (left) and the back (right).',
        'The tibia is the thick medial weight-bearing bone: find the medial and lateral condyles at the top, the tibial tuberosity where the patellar ligament attaches, and the medial malleolus at the ankle. The fibula is the thin lateral bone, which carries almost no weight; its head is at the top and its lateral malleolus forms the outer side of the ankle. The two are joined by an interosseous membrane.'),
    ],
    'The shoulder girdle and the bones of the upper limb': [
      pic('802-pectoral-girdle.jpg', 725, 1000,
        'The pectoral (shoulder) girdle: the clavicle and the scapula, with their joints.',
        'The girdle is two bones, the clavicle in front and the scapula behind, and it is the only attachment of the upper limb to the axial skeleton, at the sternoclavicular joint. The acromioclavicular joint joins the clavicle to the scapula, and the glenohumeral joint is where the humerus meets the scapula. The clavicle is S-shaped, and its two ends are the sternal end and the acromial end.'),
      pic('803-the-scapula.jpg', 972, 641,
        'The right scapula from the front (left) and the back (right).',
        'The back of the scapula has a spine that ends in the acromion; above and below the spine are the supraspinous fossa and the infraspinous fossa. The front surface is the shallow subscapular fossa. At the top of the lateral side is the glenoid cavity, a shallow socket for the humerus, and the coracoid process points forward. The three borders (superior, medial and lateral) meet at the superior and inferior angles.'),
      pic('804-humerus-and-elbow.jpg', 676, 853,
        'The humerus from the front (left) and the back (right).',
        'The head fits the glenoid cavity, the anatomical neck is just below the head and the surgical neck is lower, where fractures are common. The greater and lesser tubercles are separated by the intertubercular groove. The deltoid tuberosity marks the deltoid insertion on the shaft. At the lower end the capitulum meets the radius and the trochlea meets the ulna; the olecranon fossa at the back receives the ulna when the elbow extends.'),
      pic('805-ulna-and-radius.jpg', 739, 1000,
        'The radius and ulna of the right forearm from the front (left) and the back (right).',
        'In the anatomical position the radius is on the lateral (thumb) side and the ulna is on the medial side. The ulna is wide at the top, with the olecranon and the trochlear notch that grips the humerus, and narrow at the wrist. The radius is the opposite: narrow at the elbow, with a head that rotates, and wide at the wrist. They are linked by the interosseous membrane and by the proximal and distal radioulnar joints.'),
    ],
    'The carpus, tarsus, thumb and great toe': [
      pic('806-hand-and-wrist.jpg', 1000, 805,
        'The bones of the left hand from the front (left) and the back (right).',
        'The hand has three groups of bones: 8 carpals in two rows, 5 metacarpals numbered 1 to 5 from the thumb, and the phalanges. The thumb has 2 phalanges (proximal and distal); each finger has 3 (proximal, middle, distal). Proximal row of carpals, from the thumb side: scaphoid, lunate, triquetrum, pisiform. Distal row: trapezium, trapezoid, capitate, hamate.'),
      pic('812-bones-of-the-foot.jpg', 1000, 735,
        'The bones of the right foot from above, from the inside and from the outside.',
        'The foot has 7 tarsal bones, 5 metatarsals and 14 phalanges (two in the great toe, three in each other toe). The talus sits on the calcaneus (the heel bone) and takes the weight of the body from the tibia. In front of them are the navicular, the cuboid and the three cuneiforms (medial, intermediate, lateral). Notice how the longitudinal arch rises from the calcaneus up to the heads of the metatarsals.'),
    ],
  },
  'general-anatomy-5': {
    'Classification of joints': [
      pic('904-fibrous-joints.jpg', 1000, 440,
        'The three kinds of fibrous joint.',
        'In a fibrous joint the bones are held together by dense fibrous tissue and hardly move. (a) A suture is between skull bones. (b) A syndesmosis is a longer band of fibrous tissue, like the interosseous membrane between the radius and ulna. (c) A gomphosis is the peg-in-socket attachment of a tooth, held by the periodontal ligament.'),
      pic('906-cartilaginous-joints.jpg', 1000, 474,
        'Cartilaginous joints: the epiphyseal plate and the pubic symphysis.',
        'In a cartilaginous joint the bones are joined by cartilage. (a) The epiphyseal plate of a growing bone is a primary cartilaginous joint: it is hyaline cartilage and it is temporary, since it ossifies when growth stops. (b) The pubic symphysis is a secondary cartilaginous joint: a pad of fibrocartilage joins the two pubic bones and allows a little movement. The intervertebral discs are also fibrocartilage.'),
      pic('909-types-of-synovial-joints.jpg', 839, 1000,
        'The six kinds of synovial joint, each with an example on the skeleton.',
        'Synovial joints are classed by the shape of the surfaces and the movement they give. Pivot (atlas and axis) turns. Hinge (elbow) bends in one plane. Saddle (the thumb) moves in two planes. Plane (between the tarsal bones) glides. Condyloid (the wrist) bends and moves side to side. Ball-and-socket (hip, shoulder) moves in every direction.'),
    ],
    'The muscular system and inflammations': [
      pic('1007-muscle-fibes-large.jpg', 1000, 1033,
        'A skeletal muscle taken apart: the whole muscle, a fascicle, a muscle fibre and a myofibril.',
        'Read it from the top down, like zooming in. The whole skeletal muscle is wrapped in epimysium; inside it, bundles called fascicles are each wrapped in perimysium; inside a fascicle, each muscle fibre (one long cell with its membrane, the sarcolemma) is wrapped in endomysium; inside the fibre, the myofibrils do the contracting. The wrappings join at the ends to form the tendon that pulls on the bone, which is why a muscle moves a joint. Look for: the three connective-tissue wrappings; the small satellite cell beside a fibre; the myofibrils in the cut end of the fibre.'),
    ],
    'The synovial joint': [
      pic('907-synovial-joints.jpg', 884, 1000,
        'The parts of a typical synovial joint in section.',
        'Every synovial joint has the same plan. The ends of the two bones are covered by articular cartilage. Around the joint is the articular capsule, which has an outer fibrous membrane and an inner synovial membrane. The synovial membrane makes the synovial fluid that fills the joint cavity, lubricates the surfaces and feeds the cartilage.'),
      pic('908-bursa.jpg', 1000, 802,
        'A knee joint in section, with its bursae and ligaments.',
        'Bursae are small flattened sacs of synovial fluid that reduce friction where a tendon, a ligament or the skin moves over bone. In the knee find the suprapatellar bursa above the patella, the prepatellar bursa in front of it and the infrapatellar bursa below it. Inside the joint are the anterior and posterior cruciate ligaments, and the infrapatellar fat pad fills space behind the patellar ligament.'),
      pic('911-body-movements-page1.jpg', 844, 1000,
        'The common movements at synovial joints.',
        'Flexion decreases the angle at a joint and extension increases it; the head and neck, the shoulder, the vertebral column and the knee all show them. Abduction moves a limb away from the midline, adduction brings it back, and circumduction draws a circle. Rotation turns a part around its long axis, and can be medial or lateral. Name the joint, then the movement.'),
    ],
  },
  // Embryology lessons 8–15, 17 and 18 (owner, 2026-12-22: "finish 100%"): no lecture deck for these, so the
  // OpenStax figures already on disk are used, each placed where the section's own idea is drawn. Where a picture
  // shows the adult result of a development (heart valves, colon, lungs), the note says so.
  'embryology-8': {
    'The seminiferous tubule, Sertoli cells and Leydig cells': [
      pic('figure-28-01-03.jpg', 743, 686,
        'A testis cut open: its lobules of coiled seminiferous tubules and the ducts that drain them.',
        'Follow the sperm\u2019s route out. The testis is divided into lobules by septa that run in from the tough tunica albuginea, and each lobule is packed with seminiferous tubules, the coiled tubes where sperm are made. The tubules join the straight tubules, then the rete testis, then the efferent ductules, and reach the head of the epididymis, which wraps around the testis and carries on as the ductus deferens. The Leydig cells sit between the tubules, so they do not appear as separate structures here.'),
    ],
    'Spermiogenesis and the control of spermatogenesis': [
      pic('figure-28-01-05.jpg', 727, 198,
        'A finished spermatozoon: head, mid-piece, tail and end piece.',
        'Spermiogenesis is the reshaping you see here. The head holds the nucleus (the haploid DNA) with the acrosome, the cap of enzymes, over its front. The mid-piece is packed with mitochondria, the energy supply, and the long tail is a flagellum built around an axial filament that drives the swimming. Nearly all the cytoplasm has been shed, which is why the cell is so light and streamlined.'),
      pic('figure-28-01-07.jpg', 1000, 672,
        'The hypothalamus\u2013pituitary\u2013testis loop that controls testosterone and sperm production.',
        'Read the numbers in order. GnRH from the hypothalamus makes the pituitary release LH and FSH. LH acts on the Leydig cells, which release testosterone; FSH acts on the Sertoli cells, which release androgen-binding protein (keeping testosterone high inside the tubule) and inhibin. The two negative-feedback arrows are the point: inhibin switches off FSH, and testosterone switches off GnRH and LH, so the system holds itself steady.'),
    ],
  },
  'embryology-9': {
    'Oogenesis before birth': [
      pic('figure-28-02-03.jpg', 690, 578,
        'Oogenesis: the three arrests and the polar bodies.',
        'The horizontal lines divide time. Before birth the oogonium divides by mitosis and the primary oocyte begins meiosis I, then stops in prophase I. After puberty one oocyte a cycle resumes meiosis I and stops again at metaphase II as a secondary oocyte; the first polar body is cast off. Only if a sperm enters does meiosis II finish, giving the mature ovum and a second polar body. The three small cells are polar bodies: they carry chromosomes but almost no cytoplasm, which is how the ovum keeps its size.'),
    ],
    'Follicle development': [
      pic('figure-28-02-07.jpg', 585, 1000,
        'Follicle stages, the ovarian and uterine cycles and the hormone levels across 28 days.',
        'Start at the top: primordial, primary, secondary and tertiary follicles, with many lost to atresia and one selected each cycle. Under it the ovarian cycle runs left to right, follicular phase to ovulation at day 14, and the uterine cycle sits beneath it so you can line the two up. The bottom graphs show the cause: a rise in oestrogen from the growing follicle, then a surge of LH (and FSH) that triggers ovulation.'),
    ],
    'The corpus luteum': [
      pic('figure-28-02-07.jpg', 585, 1000,
        'The luteal phase: corpus luteum, corpus albicans and the progesterone peak.',
        'Now read only the right half, after day 14. The ruptured follicle becomes the corpus luteum, which grows until about day 21 and then shrinks to the corpus albicans, a scar, if no pregnancy follows. The hormone graph shows why: progesterone peaks with the corpus luteum, and oestrogen rises again a little. The thick, glandular secretory phase of the uterus is built under that progesterone, which is the tissue the embryo will need if it implants.'),
    ],
  },
  'embryology-10': {
    'Implantation and the decidual reaction': [
      pic('2905-implantation.jpg', 799, 1000,
        'Implantation in three steps, and the usual site on the uterine wall.',
        'Step 1: the blastocyst attaches to the uterine lining and digests its way in. Step 2: the endometrium grows over it and shuts the surface behind it, so the embryo ends up buried in the wall. Step 3 shows the embryo growing inside the endometrium. The box at the bottom right marks the commonest site, the posterior wall of the body of the uterus (purple), in front and side views; a site low in the uterus or in the tube is where problems start.'),
    ],
    'hCG and progesterone': [
      pic('2919-hormones-initiating-labor-02.jpg', 1000, 561,
        'Hormone levels through the 40 weeks of pregnancy.',
        'Find hCG first: it rises very steeply from about week 4, peaks near week 10 and then falls to a low plateau. That early peak is what keeps the corpus luteum making progesterone until the placenta can take over. The progesterone and oestrogen curves start low and climb for the whole pregnancy, which shows the placenta becoming the main hormone factory.'),
    ],
    'Oestrogens, hCS and relaxin': [
      pic('2917-size-of-uterus-throughout-pregnancy-02.jpg', 750, 1000,
        'How far the uterus reaches at the end of each trimester.',
        'The three shaded areas show the uterus growing up out of the pelvis: it is still a pelvic organ at the end of the first trimester, reaches about the navel by the end of the second and fills the upper abdomen at term. Oestrogens drive this growth of the muscle wall, and the same rising oestrogen is also behind the enlargement of the breasts and the other changes of pregnancy.'),
    ],
    'Birth and the delivery of the placenta': [
      pic('2920-stages-of-childbirth-02.jpg', 703, 1100,
        'The three stages of labour: dilation, delivery of the baby, delivery of the placenta.',
        'Stage 1 is the cervix opening from closed to more than 10 cm across. Stage 2 is the delivery itself, in the four steps shown: the head, rotation and the anterior shoulder, the posterior shoulder, then the body and cord. Stage 3, bottom row, is the placenta separating from the wall and being expelled with the membranes. The picture is a good way to remember the order, because a question may ask which stage each event belongs to.'),
    ],
  },
  'embryology-11': {
    'Semen analysis: the terms': [
      pic('figure-28-01-05.jpg', 727, 198,
        'A normal spermatozoon, the shape a semen analysis compares each sperm with.',
        'Morphology means shape, and this is the reference shape: an oval head with the acrosome cap, a short mid-piece full of mitochondria and one long straight tail. A sperm with a double head, a bent tail or a missing mid-piece would be counted as abnormal. Count and motility are judged on the same sample: how many sperm there are and what fraction swim well, which depends on the tail and the mitochondria shown here.'),
    ],
  },
  'embryology-12': {
    'Septation of the atria and ventricles': [
      pic('2011-heart-valves.jpg', 1000, 798,
        'The four heart valves seen from above: the finished result of septation.',
        'This is the adult heart with the atria removed, so the four valves can be seen in one plane. The two atrioventricular valves (tricuspid on the right, bicuspid or mitral on the left) are the openings that were the common atrioventricular canal before the endocardial cushions divided it. The aortic and pulmonary valves sit in front, where the single outflow tract was divided into two vessels. A fault in any of these partitions is a congenital septal or valve defect.'),
    ],
  },
  'embryology-13': {
    'The primitive gut and its rotation': [
      pic('2420-large-intestine.jpg', 633, 427,
        'The large intestine in its final position, framing the small intestine.',
        'Use this as the answer to the question \u201cwhere did the gut end up?\u201d. The caecum with the appendix is low on the right, the ascending colon runs up the right side, the transverse colon crosses the top and the descending colon runs down the left. That arrangement exists because the midgut loop turned anticlockwise, seen from the front, so the caecum finished on the right. If the turn is incomplete or goes the wrong way the colon and caecum sit in the wrong place, which is malrotation.'),
    ],
    'The pancreas, liver and gallbladder': [
      pic('2425-gallbladder.jpg', 787, 641,
        'The liver, gallbladder and the bile ducts that join them to the duodenum.',
        'The bile ducts all grow from the foregut diverticulum, the liver bud, and keep their connection to the gut. The right and left hepatic ducts drain the liver and join as the common hepatic duct. The cystic duct runs to the gallbladder, a side-branch that stores bile, and where it meets the common hepatic duct the common bile duct begins and carries bile down to the duodenum. The gallbladder and cystic duct start as a small bud from the bile duct, and that is why the cystic duct joins it from the side.'),
    ],
  },
  'embryology-14': {
    'The pharyngeal arches and the tongue and thyroid': [
      pic('2306-the-larynx.jpg', 1000, 922,
        'The larynx and hyoid, with the cartilages made from the pharyngeal arches.',
        'The skeleton of the neck here comes from the pharyngeal arches. The hyoid bone at the top is built from the second and third arches. The thyroid and cricoid cartilages below it come from the fourth to sixth arches, which is why the nerves of those arches, the branches of the vagus, supply the larynx. The tongue and thyroid gland both start in the floor of the pharynx and move down the neck, and the thyroid gland ends in front of the larynx, below the hyoid, with a thin thyroglossal track behind it that normally disappears.'),
    ],
    'Lung development and surfactant': [
      pic('2312-gross-anatomy-of-the-lungs.jpg', 1000, 688,
        'The two lungs with the trachea and the branching bronchi.',
        'The bronchial tree here is the product of the lung bud branching again and again: the bud gives the trachea and two primary bronchi, the primary bronchi divide into three lobar bronchi on the right and two on the left, and those give the segmental bronchi. The count of lobes (three and two) follows the count of branches at that level. What the picture cannot show is the air sacs at the ends of the tree, which mature last and need surfactant before a baby born early can breathe.'),
    ],
  },
  'embryology-15': {
    'The kidney and the bladder': [
      pic('2608-kidney-position-in-abdomen.jpg', 1000, 739,
        'The adult kidneys beside the vertebral column, with the ureters running down to the pelvis.',
        'The kidneys here lie high, at about T12 to L3, but they started their development in the pelvis. They moved up (ascended) as the body grew, taking their blood supply from higher arteries as they went, and the ureters grew longer. A kidney that stops on the way is a pelvic kidney, and kidneys that are joined across the midline at the lower poles, caught under the inferior mesenteric artery, make a horseshoe kidney. Check both against the position shown.'),
    ],
    'Descent of the testis': [
      pic('figure-28-01-03.jpg', 743, 686,
        'The testis in its scrotum with the spermatic cord running up into the inguinal canal.',
        'The testis does not begin here. It forms inside the abdomen and travels down through the inguinal canal to the scrotum, pulling its vessels and the ductus deferens behind it, and these make the spermatic cord at the top of the picture. A sleeve of peritoneum goes with it and becomes the tunica vaginalis around the testis. If that connection stays open, or the testis stops on the way, you get an inguinal hernia or an undescended testis.'),
    ],
  },
  'embryology-17': {
    'Making sperm: the lecture\u2019s details': [
      pic('figure-28-01-03.jpg', 743, 686,
        'Where spermatogenesis happens: inside the coiled seminiferous tubules of each lobule.',
        'Every step of this lecture section takes place inside one of the coiled tubules drawn in the lobules here. The stem cells and the cells in meiosis lie in the wall of the tubule, and the finished sperm move into the centre and are swept on toward the rete testis. Only after the epididymis, shown wrapped around the testis, are they stored, still not able to fertilize until capacitation in the female tract.'),
    ],
    'Making eggs: two arrests and the age effect': [
      pic('figure-28-02-03.jpg', 690, 578,
        'The two arrests of the oocyte, shown with red, amber and green lights.',
        'The traffic lights mark where the oocyte is stopped. Red: prophase I, from before birth until ovulation, which can be decades. Red again: metaphase II, until a sperm enters. Green: meiosis completes immediately after the sperm penetrates the oocyte. The first long arrest is why age matters: an oocyte that has waited for years has had much longer to collect errors in chromosome separation.'),
    ],
    'The fertilization checkpoints': [
      pic('2901-sperm-fertilization.jpg', 1000, 690,
        'Sperm reach the oocyte through the corona radiata and then the zona pellucida.',
        'Count the barriers the sperm must pass in order: first the layer of corona radiata cells, then the zona pellucida, then the oocyte\u2019s own membrane. Each is a checkpoint, and an unexplained-infertility case may fail at any of them even when the sperm have arrived. The acrosome enzymes released at the zona are what let the sperm through; if the acrosome is missing or does not react, the sperm stays outside.'),
    ],
  },
  'embryology-18': {
    'Week 1: from zygote to blastocyst': [
      pic('2903-preembryonic-cleavages-02.jpg', 1000, 877,
        'The first week: the zygote divides into smaller and smaller cells, then forms a blastocyst.',
        'Read the stages as a sequence in time: zygote, two cells, four cells, the solid ball called the morula and then the blastocyst, a hollow ball with a cluster of cells at one side. The cells get smaller at every division, because there is no growth between cleavages and the whole mass stays about the size of the zygote. In the blastocyst the inner cell mass will become the embryo and the outer layer will form the placenta.'),
    ],
    'A receptive endometrium and the three stages of implantation': [
      pic('2905-implantation.jpg', 799, 1000,
        'Attachment, burial and growth of the embryo in the endometrium.',
        'The lecture\u2019s three stages of implantation are apposition, adhesion and invasion, and they map onto the first two panels here: the blastocyst settles on the lining, attaches, and then digests its way in as the endometrium closes over it. The need for a receptive endometrium is why the timing matters, since the lining is ready only for a few days in the cycle. The posterior wall of the uterus, shown at the bottom right, is where this usually occurs.'),
    ],
    'The week of twos': [
      pic('2907-embroyonic-disc-amniotic-cavity-yolk-sac-02.jpg', 1000, 690,
        'The bilaminar disc with the amniotic cavity above it and the yolk sac below.',
        'The \u201cweek of twos\u201d is the second week, when everything comes in pairs. The disc has two layers (epiblast and hypoblast), there are two cavities (the amniotic cavity next to the epiblast and the yolk sac next to the hypoblast), and the trophoblast is also in two layers. Name each pair as you look at the picture, and then place the embryo between the two cavities.'),
    ],
    'Clinical notes: hCG, out-of-phase development and superfecundation': [
      pic('2919-hormones-initiating-labor-02.jpg', 1000, 561,
        'hCG rising ahead of the other pregnancy hormones.',
        'The clinical point is the timing of hCG. It is made by the trophoblast and is the first hormone to rise steeply, from about week 4 of this graph, long before oestrogen and progesterone. That is why pregnancy tests detect it, and why a level that rises more slowly than it should is a clue that the pregnancy is not developing normally.'),
    ],
  },
  'cardiovascular-system-micro-4': {
    'Venules and small veins': [
      pic('2108-capillary-exchangen.jpg', 1000, 466,
        'A capillary from its arterial end to its venous end, with the direction of fluid movement.',
        'Venules begin where this picture ends. Fluid leaves the capillary at the arterial end, where pressure pushes it out, and most of it is drawn back at the venous end. The postcapillary venule that follows has the loosest junctions between its endothelial cells of the whole microvasculature, so this is where white cells leave the blood during inflammation, and where leaking fluid collects as oedema. That is why a swelling forms around an inflamed area.'),
    ],
    'Atypical blood vessels': [
      pic('2014ab-coronary-blood-vessels.jpg', 1000, 918,
        'The coronary arteries and cardiac veins on the surface of the heart, in front and behind.',
        'These are the first of the atypical vessels in the lecture: medium-sized muscular arteries that arise from the proximal ascending aorta and run on the surface of the heart. The right coronary, the left coronary with its anterior interventricular and circumflex branches, and the marginal and posterior interventricular arteries are all visible. Their walls are thicker than those of comparable limb arteries, and a narrowing here by atherosclerosis starves the heart muscle of oxygen. The veins in blue drain to the coronary sinus on the back of the heart.'),
      pic('1315-brain-sinuses.jpg', 1000, 758,
        'The dural venous sinuses of the cranial cavity, in a side view of the head.',
        'The dural venous sinuses are the lecture\u2019s second atypical example: broad channels between the layers of dura mater, lined with endothelium and with no smooth muscle in their walls. In the picture the superior and inferior sagittal sinuses run along the top and the straight sinus joins them at the confluence of sinuses. The blood then moves through the transverse and sigmoid sinuses to the jugular vein. The arrows show the direction of flow.'),
    ],
  },
  'head-and-neck-6': {
    'The External Ear': [
      pic('1404-the-structures-of-the-ear.jpg', 1000, 639,
        'The three parts of the ear in section, with the external ear on the left.',
        'The external ear is the left third of the picture: the auricle collects sound and the external ear canal carries it to the tympanic membrane (eardrum), which is where the external ear ends. The brackets under the picture mark the three parts, and the sound has to cross all of them in order. Everything to the right of the eardrum is in the temporal bone, which is why an infection of the middle ear can spread to the structures around it.'),
    ],
    'The Middle Ear': [
      pic('1404-the-structures-of-the-ear.jpg', 1000, 639,
        'The tympanic cavity with the three ear bones, the oval and round windows and the Eustachian tube.',
        'Follow the vibration across the middle bracket: the tympanic membrane moves the malleus, which moves the incus, which moves the stapes, and the stapes pushes on the oval window of the inner ear. The round window below it lets the fluid of the cochlea move. The Eustachian tube (the auditory tube) runs from the cavity down to the nasopharynx, and it is the route by which a throat infection reaches the middle ear.'),
    ],
    'The Inner Ear and Development of the Ear': [
      pic('1406-cochlea.jpg', 1000, 483,
        'A section across the cochlea, with the organ of Corti and the spiral ganglion.',
        'The cochlea is a tube coiled like a snail, and this is a slice through one turn. It has three channels: the scala vestibuli above, the scala tympani below and the cochlear duct between them. The organ of Corti sits on the basilar membrane inside the cochlear duct, under the tectorial membrane, and its hair cells turn vibration into nerve signals. Those travel through the spiral ganglion into the cochlear branch of cranial nerve VIII.'),
    ],
  },
  'head-and-neck-8': {
    'Oculomotor, Trochlear and Abducent Nerves': [
      pic('1412-extraocular-muscles.jpg', 1000, 385,
        'The six muscles that move the eye, in side and front views, with the trochlea.',
        'These three nerves supply the muscles drawn here. The abducent nerve (VI) supplies only the lateral rectus. The trochlear nerve (IV) supplies only the superior oblique, whose tendon turns through the trochlea at the top inner corner. The oculomotor nerve (III) supplies the rest: superior, inferior and medial rectus and the inferior oblique, as well as the muscle that lifts the eyelid. The red arrows in the right-hand picture show how each muscle pulls the eye.'),
    ],
  },
  'head-and-neck-9': {
    'Vestibulocochlear and Glossopharyngeal Nerves': [
      pic('1404-the-structures-of-the-ear.jpg', 1000, 639,
        'The vestibular and cochlear nerves leaving the inner ear.',
        'The vestibulocochlear nerve is shown on the right of the picture in yellow, as two bundles. The cochlear nerve comes from the cochlea and carries hearing. The vestibular nerve comes from the vestibule and the semicircular canals and carries balance. The two join into one nerve that crosses the internal acoustic meatus on its way to the brainstem. Damage to this nerve therefore gives deafness, tinnitus and vertigo together.'),
    ],
  },
  'head-and-neck-10': {
    'Functions and Cartilages': [
      pic('2306-the-larynx.jpg', 1000, 922,
        'The cartilages of the larynx from the front (top) and from the right (below).',
        'Find the three large single cartilages first: the epiglottis at the top, the thyroid cartilage with its laryngeal prominence (the Adam\u2019s apple) and the ring-shaped cricoid cartilage at the bottom, which sits on the first tracheal ring. The smaller paired arytenoid, corniculate and cuneiform cartilages are visible only in the side view. The arytenoids matter most: the vocal folds attach to them, and the muscles that rotate them open and close the glottis.'),
    ],
  },
  'neuroanatomy-5': {
    'The Basal Nuclei': [
      pic('1308-frontal-section-basal-nuclei.jpg', 684, 535,
        'A frontal section through the brain showing the basal nuclei.',
        'Locate the nuclei next to the lateral ventricles. The caudate nucleus lies against the wall of the ventricle, the putamen is outside it, and the globus pallidus is medial to the putamen. The caudate and putamen together make the striatum; the putamen and globus pallidus together make the lentiform nucleus. The white band between them, the internal capsule, carries the fibres that go to and from the cortex, which is why a stroke there is so damaging.'),
    ],
  },
  'neuroanatomy-8': {
    'Arachnoid and Pia Mater': [
      pic('1316-meningeal-layersn.jpg', 949, 515,
        'The meninges in a frontal section through the top of the head.',
        'Read the layers from outside to inside: bone, dura mater (the two layers with the superior sagittal sinus between them), a thin subdural space, the arachnoid mater, the subarachnoid space crossed by arachnoid trabeculae, and the pia mater, which follows the surface of the brain into every sulcus. The arachnoid granulation (villus) pushes into the sagittal sinus; that is where cerebrospinal fluid returns to the blood.'),
    ],
    'Meningeal Spaces and Cisterns': [
      pic('1317-cfs-circulation.jpg', 1000, 651,
        'The path of cerebrospinal fluid from the choroid plexus to the venous sinus.',
        'The subarachnoid space is the blue space around the brain, and the fluid in it is made in the ventricles. Follow the arrows: choroid plexus in the lateral ventricle, through the interventricular foramen to the third ventricle, down the cerebral aqueduct to the fourth ventricle, out through the median and lateral apertures into the subarachnoid space, around the brain and the cord, and back into the superior sagittal sinus through the arachnoid granulations. Where the space is wide at the base of the brain it forms the cisterns.'),
    ],
  },
};
