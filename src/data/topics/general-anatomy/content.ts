// Anatomy → General Anatomy (HB2): anatomical terms and planes, bone as an organ, the axial skeleton, the
// limb bones and pelvis, and joints and muscle. Written from Gray’s Anatomy for Students (4th ed.), which
// the course uses, and the HB1 skeleton lessons; the folder holds no HB2 general-anatomy deck (owner,
// 2026-12-20: "build them from the textbooks in the folder"). Turned into lessons by compact.ts.
import type { CLesson } from '@/data/topics/compact';

const GR = 'grays-anatomy-students-4e';

export const lessons: CLesson[] = [
  // ───────────────────────── Lesson 1 ─────────────────────────
  {
    title: 'Anatomical Position, Planes and Terms',
    description: 'The anatomical position, the planes and directional terms, the body cavities, and the names of operations.',
    objectives: [
      'Describe the anatomical position',
      'Name the fundamental planes and the directional terms',
      'Name the body cavities',
      'Interpret the names of common operations',
    ],
    highYield: [
      'Anatomical position: standing erect, face and eyes forward, arms by the sides, palms facing forward (anterior), feet together.',
      'Planes: sagittal (midsagittal in the midline), coronal (frontal) and transverse (horizontal).',
      'Superior/inferior, anterior/posterior, medial/lateral, proximal/distal, superficial/deep.',
      '-ectomy = removal, -otomy = cutting into, -ostomy = making an opening.',
    ],
    confusions: [{ confusion: 'Oophorectomy is removal of the womb.', clarification: 'Oophorectomy is removal of an ovary; removal of the uterus is a hysterectomy.' }],
    recall: ['Describe the anatomical position and name the three fundamental planes.', ['Standing erect, looking forward, arms at the sides with the palms facing forward, feet together.', 'Sagittal plane (midsagittal if exactly in the midline) divides the body into right and left parts.', 'Coronal (frontal) plane divides front from back; transverse (horizontal) plane divides upper from lower.']],
    sections: [
      {
        title: 'The anatomical position and the planes',
        kind: 'definitions',
        facts: [
          'The anatomical position is the standard reference position: erect, facing forward, palms forward.',
          'Sagittal, coronal and transverse planes; the midsagittal plane passes through the midline.',
          'All descriptions of position assume the anatomical position, whatever position the person is really in.',
        ],
        teach: [
          'Anatomists describe the body from a standard reference position, so that every description means the same thing to everyone. In the anatomical position the body is erect, the eyes look forward, the arms hang at the sides with the palms facing anterior (forwards) and the thumbs pointing away from the body, and the feet are together with the toes pointing forward. Left and right always mean the patient’s own left and right, even if the person is lying face down.',
          'Three fundamental planes cut through the body. A sagittal plane is vertical and runs from front to back, dividing the body into right and left parts; the midsagittal (median) plane passes exactly through the midline and divides the body into equal halves. A coronal (frontal) plane is vertical and divides it into front (anterior) and back (posterior) parts. A transverse (horizontal, axial) plane is horizontal and divides it into upper (superior) and lower (inferior) parts. Computed-tomography scans are transverse sections.',
        ],
        terms: [['Anatomical position', 'The standard erect, forward-facing position with the palms facing forward.'], ['Sagittal plane', 'A vertical plane from front to back that divides the body into right and left.']],
        pages: [[GR, [3, 4]]],
        note: 'Gray’s Anatomy for Students opens with the anatomical position and the three planes and shows how the same structures look in each plane, which prepares the learner to read scans and sections. It also introduces the idea that a section through the body at a given level shows only a slice of the structures.',
        questions: [
          ['In the anatomical position the', 'Body is erect and the palms face anterior', ['Body is erect and the palms face posterior', 'Body is lying with the palms facing the thighs', 'Body is erect and the palms face each other'], 'The thumbs point away from the body.'],
          ['The midsagittal plane', 'Divides the body into equal right and left halves', ['Divides the body into front and back parts', 'Divides the body into upper and lower parts at the waist', 'Passes through the umbilicus in a horizontal direction'], 'It runs through the midline.'],
          ['A plane that divides the body into anterior and posterior parts is', 'Coronal (frontal)', ['Sagittal plane of the body', 'Transverse plane of the body', 'Midsagittal plane of the body'], 'Vertical, side to side.'],
          ['The following are fundamental planes: transverse and', 'Midsagittal', ['Oblique-sagittal', 'Diagonal', 'Peripheral'], 'Also coronal.'],
        ],
      },
      {
        title: 'Directional terms and the body cavities',
        kind: 'definitions',
        facts: [
          'Superior/inferior, anterior (ventral)/posterior (dorsal), medial/lateral, proximal/distal, superficial/deep.',
          'The dorsal cavity holds the brain and spinal cord; the ventral cavity is divided into thoracic and abdominopelvic parts by the diaphragm.',
          'The abdominopelvic cavity is divided into nine regions; the hypogastric region lies below the umbilical region.',
        ],
        teach: [
          'Directional terms describe where one structure lies in relation to another: superior is toward the head and inferior toward the feet; anterior (ventral) is toward the front and posterior (dorsal) toward the back; medial is nearer the midline and lateral farther from it; proximal is nearer the attachment of a limb to the trunk and distal farther from it; superficial is nearer the surface and deep farther from it. They are always used with the anatomical position in mind.',
          'The body has two main cavities. The dorsal cavity, within the skull and the vertebral column, holds the brain and spinal cord. The ventral cavity is divided by the diaphragm into the thoracic cavity above, which contains the heart, lungs and the mediastinum, and the abdominopelvic cavity below, which holds the digestive organs, the urinary organs and the reproductive organs. Clinically the abdomen is divided into nine regions by two vertical and two horizontal planes: the right hypochondriac, epigastric and left hypochondriac regions above; the right lumbar, umbilical and left lumbar regions in the middle; and the right iliac, hypogastric (pubic) and left iliac regions below. The hypogastric region lies directly under the umbilical region.',
        ],
        pages: [[GR, [3, 4]]],
        note: 'Gray’s Anatomy for Students explains the directional terms with examples and notes that terms like proximal and distal are mostly used for limbs, while superior and inferior apply to the trunk. It also shows the regional divisions of the abdomen and the surface landmarks used to draw them.',
        questions: [
          ['Which abdominopelvic region lies directly beneath the umbilical region?', 'Hypogastric', ['Epigastric', 'Hypochondriac', 'Lumbar'], 'The pubic region.'],
          ['The thoracic and abdominopelvic cavities are separated by the', 'Diaphragm', ['Mediastinum', 'Pericardium', 'Pleura'], 'They form the ventral cavity.'],
          ['The term nearer the attachment of a limb to the trunk is', 'Proximal', ['Distal', 'Lateral', 'Superficial'], 'Distal is farther.'],
        ],
      },
      {
        title: 'The names of operations',
        kind: 'definitions',
        facts: [
          '-ectomy: removal; -otomy: cutting into; -ostomy: creating an opening; -plasty: repair.',
          'Oophorectomy: removal of an ovary; hysterectomy: removal of the uterus.',
          'Thoracotomy: opening the chest wall; laparotomy: opening the abdomen.',
        ],
        teach: [
          'The names of operations are built from the name of an organ and a suffix: -ectomy means removal, -otomy means cutting into, -ostomy means making an opening and -plasty means repair. An oophorectomy is the removal of the ovary or ovaries, and a hysterectomy is removal of the uterus (not the hymen, which is a thin fold at the vaginal opening); an orchidectomy removes a testis; an appendicectomy removes the appendix and a cholecystectomy the gallbladder.',
          'A thoracotomy is an incision into the chest wall, as when the surgeon needs access to the heart for emergency surgery, a laparotomy opens the abdomen and a craniotomy the skull. The inflammations are named with the suffix -itis: arthritis is inflammation (or degeneration) of the joints, colitis is inflammation of the colon, and not of the cones of the eye.',
        ],
        questions: [
          ['Oophorectomy and hysterectomy refer to surgical removal of the', 'Ovaries and uterus', ['Ovaries and hymen', 'Uterus and uterine tubes only', 'Testes and prostate'], 'Oophoron = ovary.'],
          ['A doctor opens the chest wall to reach the heart in emergency surgery. This is a', 'Thoracotomy', ['Laparotomy', 'Tracheostomy', 'Craniotomy'], 'Thorax + -otomy.'],
          ['Which direction is nearer the midline of the body?', 'Medial', ['Lateral', 'Proximal', 'Superficial'], 'Lateral is farther from the midline.'],
          ['Anteriorly means', 'Towards the front of the body', ['Towards the back of the body', 'Towards the head', 'Towards the feet'], 'Also called ventral.'],
          ['Colitis is the inflammation of the', 'Colon', ['Cones of the eye', 'Collarbone', 'Cornea'], 'The suffix -itis means inflammation.'],
        ],
      },
    ],
  },

  // ───────────────────────── Lesson 2 ─────────────────────────
  {
    title: 'Bones as Organs: Types, Structure and Markings',
    description: 'The functions of the skeleton, the classification of bones, the parts of a long bone, the composition of bone and why the old break their hips.',
    objectives: [
      'List the functions of the skeleton',
      'Classify bones by shape and give examples',
      'Describe the parts of a long bone',
      'Describe the composition of bone and the effect of ageing',
    ],
    highYield: [
      'Bone functions: support, protection, movement (levers), storage of calcium and phosphate, blood cell formation in the marrow.',
      'Long, short, flat, irregular and sesamoid bones; a sesamoid bone looks like a sesame seed and lies in a tendon.',
      'Long bone: diaphysis, epiphyses, metaphyses, medullary cavity, periosteum.',
      'An adult has 206 bones; a child has more, because several fuse during growth.',
    ],
    confusions: [{ confusion: 'The femur is an irregular bone.', clarification: 'The femur is a long bone; irregular bones are vertebrae and some skull bones.' }],
    recall: ['Name the five types of bone by shape with an example of each.', ['Long: femur, humerus; short: carpals, tarsals.', 'Flat: skull bones, sternum, ribs, scapula; irregular: vertebrae.', 'Sesamoid: patella, in the tendon of the quadriceps.']],
    sections: [
      {
        title: 'Functions of the skeleton and the types of bone',
        kind: 'classification',
        facts: [
          'The skeleton supports, protects, allows movement, stores minerals and houses the bone marrow that makes blood cells.',
          'Bones are classified by shape: long, short, flat, irregular, sesamoid.',
          'The adult skeleton has 206 bones; the skeleton of an infant or child has more.',
        ],
        teach: [
          'The skeleton does five jobs. It supports the body and gives it its shape, protects soft organs (the skull protects the brain and the rib cage the heart and lungs), gives attachment to muscles that move the bones as levers, stores calcium and phosphate, and houses the red marrow that makes blood cells. Long bones are the site of the red marrow of the young and of storage of fat in the yellow marrow of the adult, and also act as the levers of the limbs.',
          'Bones are named by their shape. Long bones, such as the humerus, femur, tibia and the phalanges, are longer than they are wide; short bones, such as the carpals and tarsals, are roughly cubical; flat bones, such as the skull bones, sternum, ribs and scapula, are thin plates that protect or give a wide surface for muscles; irregular bones, such as the vertebrae, have complex shapes; and sesamoid bones are small bones that develop within tendons where they are under pressure, the patella being the largest. A sesamoid bone is shaped like a sesame seed. The femur is a long bone, not an irregular one.',
          'The number of bones depends on age. A newborn has about 300 bones, many of them in parts, and some fuse during growth, such as the sacral vertebrae, the parts of the hip bone and the epiphyses. The adult skeleton has 206 bones, so the skeleton with the highest number of bones is that of a child or an infant.',
        ],
        table: {
          columns: ['Type', 'Examples'],
          rows: [
            ['Long', 'Humerus, femur, tibia, phalanges'],
            ['Short', 'Carpals, tarsals'],
            ['Flat', 'Skull bones, sternum, ribs, scapula'],
            ['Irregular', 'Vertebrae, some facial bones'],
            ['Sesamoid', 'Patella; bones in the thumb and great toe tendons'],
          ],
        },
        pages: [[GR, [12, 13]]],
        note: 'Gray’s Anatomy for Students lists the types of bone and gives the functions of the skeleton, including the way bones act as levers and as a reservoir of calcium. It also points out that bone is living tissue with a blood supply that can heal and remodel.',
        questions: [
          ['A sesamoid bone is best described as shaped like', 'A sesame seed, and forms within a tendon', ['A flat plate, and forms in the skull sutures', 'A cube, and forms in the wrist or the ankle', 'A ring, and forms round the capsule of a joint'], 'The patella is one.'],
          ['The expanded ends of a long bone are the', 'Epiphyses', ['Diaphyses', 'Metaphyses only', 'Periosteum'], 'The shaft is the diaphysis.'],
          ['The connective tissue covering of the outer surface of a bone is the', 'Periosteum', ['Endosteum', 'Perichondrium', 'Perimysium'], 'It nourishes the bone.'],
          ['The femur is classified as a', 'Long bone', ['An irregular bone, like the vertebrae', 'A flat bone, like the bones of the skull', 'A short bone, like the tarsal bones'], 'The longest and heaviest bone.'],
          ['The skeleton with the highest number of bones belongs to', 'An infant or child', ['An adult man of athletic build', 'An elderly woman after the menopause', 'A pregnant woman in the third trimester'], 'Bones fuse during growth.'],
          ['Long bones are the site of all of these EXCEPT', 'Formation of hair follicles', ['Attachment of muscles as levers', 'Production of blood cells in the red marrow', 'Storage of fat in the yellow marrow'], 'Hair follicles are in the skin.'],
        ],
      },
      {
        title: 'The parts of a long bone and bone composition',
        kind: 'structure',
        facts: [
          'A long bone has a shaft (diaphysis), two ends (epiphyses), the growth zone (metaphysis), a medullary cavity and a periosteum.',
          'Bone is about two-thirds mineral (calcium hydroxyapatite) and one-third organic matrix (mostly type I collagen).',
          'The organic part gives tensile strength; the mineral part gives hardness.',
        ],
        teach: [
          'A typical long bone has a shaft, the diaphysis, a hollow cylinder of compact bone around a medullary cavity containing marrow, and two expanded ends, the epiphyses, of spongy bone covered by a thin compact layer and, at the joint, by articular cartilage. In a growing bone the metaphysis between them contains the epiphyseal plate. The outside is covered by the periosteum, a vascular connective tissue sheath that nourishes the bone and supplies cells for growth and repair, and the inside of the cavity is lined by the endosteum.',
          'Bone is a composite material. The organic components, mainly type I collagen with some ground substance and the cells, give it tensile strength and some flexibility; the inorganic component, calcium phosphate crystals (hydroxyapatite), makes up about two-thirds of the weight and gives hardness and compressive strength. If the mineral is lost, as in rickets or osteoporosis, bone becomes weak, and if the collagen is faulty, as in osteogenesis imperfecta, it becomes brittle.',
          'After the menopause, the loss of oestrogen speeds up bone resorption, and bone mass falls (osteoporosis). A 75-year-old woman who stumbles slightly and then feels a terrible pain in the hip is likely to have fractured the neck of the femur, a classic osteoporotic fracture, which can occur with trivial injury.',
        ],
        terms: [['Diaphysis', 'The shaft of a long bone.'], ['Periosteum', 'The connective tissue covering of the outer surface of a bone.']],
        pages: [[GR, [12, 13]]],
        note: 'Gray’s Anatomy for Students describes the structure of a long bone, with its compact bone, spongy bone and marrow, and mentions the fractures that occur in the elderly, noting that fracture of the neck of the femur is common after a fall because bone mass has fallen.',
        questions: [
          { tf: 'Bone is living tissue with its own blood supply.', a: true, e: 'It heals and remodels.' },
          ['Which mineral is stored mainly in bone?', 'Calcium', ['Iron', 'Potassium', 'Sodium'], 'As hydroxyapatite.'],
          ['The shaft of a long bone is the', 'Diaphysis', ['Epiphysis', 'Metaphysis', 'Apophysis'], 'The ends are epiphyses.'],
          ['The organic components of bone include', 'Type I collagen', ['Calcium hydroxyapatite', 'Calcium carbonate', 'Magnesium phosphate'], 'The inorganic part is the mineral.'],
          ['Which of these is NOT a component of the organic matrix of bone?', 'Calcium phosphate crystals', ['Type I collagen fibres of the matrix', 'Proteoglycans of the ground substance', 'Osteoid laid down by osteoblasts'], 'It is the mineral part.'],
          ['A 75-year-old woman who stumbles and feels terrible pain in the hip most likely has', 'A fracture of the neck of the femur from osteoporosis', ['A dislocation of the shoulder joint', 'A sprain of the ligaments of the ankle', 'A fracture of the clavicle in the neck'], 'Bone mass falls after menopause.'],
        ],
      },
    ],
  },

  // ───────────────────────── Lesson 3 ─────────────────────────
  {
    title: 'The Axial Skeleton: Skull, Vertebral Column, Ribs and Sternum',
    description: 'The bones of the skull, sutures and fontanelles, the vertebral column and its curvatures, the types of vertebrae, and the ribs and sternum.',
    objectives: [
      'Name the cranial and facial bones and describe sutures and fontanelles',
      'Describe the curvatures of the spine and their abnormalities',
      'Identify cervical, thoracic and lumbar vertebrae',
      'Describe the ribs and the sternum',
    ],
    highYield: [
      'Skull: 8 cranial and 14 facial bones; the calvaria is the frontal, parietal and occipital bones; sutures are immovable joints in the adult.',
      'Anterior fontanelle closes at about 18 months (the baby’s soft spot).',
      'Vertebral column: 7 cervical, 12 thoracic, 5 lumbar, 5 fused sacral, 4 coccygeal; lordosis, kyphosis and scoliosis.',
      'Ribs: 7 true (vertebrosternal), 3 false (vertebrochondral) and 2 floating; the sternum has a manubrium, body and xiphoid process.',
    ],
    confusions: [{ confusion: 'Lordosis is an exaggerated thoracic curve.', clarification: 'Lordosis is an exaggerated lumbar curve; an exaggerated thoracic curve is kyphosis; scoliosis is a sideways curve.' }],
    recall: ['Define lordosis, kyphosis and scoliosis.', ['Lordosis: exaggerated inward (anterior) lumbar curvature, “swayback”.', 'Kyphosis: exaggerated outward thoracic curvature, “hunchback”.', 'Scoliosis: abnormal lateral (sideways) curvature of the spine.']],
    sections: [
      {
        title: 'The skull, sutures and fontanelles',
        kind: 'structure',
        facts: [
          '8 cranial bones and 14 facial bones; the calvaria is formed by the frontal, parietal and occipital bones.',
          'Sutures between skull bones are immovable (fibrous) joints in the adult; the newborn has fontanelles.',
          'The anterior fontanelle (the “soft spot”) is at the junction of the frontal and parietal bones and closes at about 18 months.',
          'The anterior fontanelle is diamond-shaped and can be felt for about 18–30 months; the posterior fontanelle is triangular and closes within a few months. Fontanelles let the skull be compressed at birth and let the brain grow. Premature closure of sutures causes craniostenosis (craniosynostosis).',
        ],
        teach: [
          'The skull has 22 bones. Eight bones form the cranium, which encloses the brain: the frontal, two parietal, two temporal, the occipital, the sphenoid and the ethmoid. Fourteen bones form the face: two maxillae, two zygomatic, two nasal, two lacrimal, two palatine, two inferior nasal conchae, the vomer and the mandible. The calvaria, the roof of the skull, consists of the frontal, parietal and occipital bones. The sphenoid has a saddle-shaped depression, the sella turcica, that houses the pituitary gland, and the frontal bone has the smooth glabella between the eyebrows, just above the nasion.',
          'The bones of the skull are joined by sutures, which are fibrous joints that allow no movement in the adult, so immovable joints are found in the adult cranium. In the fetal and newborn skull, the bones are separated by wider sutures and the gaps at the corners are the fontanelles, membranous areas that let the head change shape during birth and the brain grow. The anterior fontanelle, between the frontal and parietal bones, is the soft spot that can be felt on top of a baby’s head and closes at about 18 months; the posterior fontanelle closes within a few months of birth.',
          'The anterior fontanelle is diamond-shaped, lies between the two frontal and two parietal bones, so a baby’s pulse can be felt in it; it can be felt for roughly 18 to 30 months and the point where it later closes is the bregma, not the lambda, which is the meeting point of the sagittal and lambdoid sutures at the back, where the triangular posterior fontanelle closed within a few months. Fontanelles have two uses: they let the bones overlap so that the skull can be compressed while the head passes through the birth canal, and they leave room for the brain to grow rapidly in infancy. If the sutures fuse too early, the condition called craniostenosis or craniosynostosis, the skull grows in an abnormal shape and the growth of the brain may be restricted, which can end in a small head (microcephaly).',
          'Each middle ear contains three small bones, the auditory ossicles: the malleus, incus and stapes. The sphenoid has the optic canal, which transmits cranial nerve II, and the foramina rotundum, ovale and spinosum.',
        ],
        terms: [['Suture', 'A fibrous joint between skull bones, immovable in the adult.'], ['Fontanelle', 'A membranous gap between the skull bones of a newborn.']],
        pages: [[GR, [165]]],
        note: 'Gray’s Anatomy for Students describes the bones of the skull and the sutures that join them, and the fontanelles of the newborn, with the anterior fontanelle closing in the second year. It also explains how the skull bones grow, which links with the intramembranous ossification of the flat bones.',
        questions: [
          ['The calvaria consists of the', 'Occipital, parietal and frontal bones', ['Occipital, palatine and frontal bones', 'Sphenoid, ethmoid and nasal bones', 'Temporal, maxilla and mandible'], 'The roof of the skull.'],
          ['Immovable joints are found in the', 'Adult cranium', ['Fetal skull', 'Spinal column of a child', 'Knee'], 'They are sutures.'],
          ['The soft spot of a three-month-old baby is the', 'Anterior fontanelle', ['Posterior fontanelle', 'Sagittal suture', 'Lambdoid suture'], 'It closes at about 18 months.'],
          ['Premature fusion of the skull sutures is called', 'Craniostenosis (craniosynostosis)', ['Hydrocephalus caused by blocked CSF flow', 'Plagiocephaly from sleeping position only', 'Macrocephaly from raised intracranial fluid'], 'The skull and brain cannot grow normally.'],
          ['A baby’s pulse can be felt in the anterior fontanelle, which later closes at the', 'Bregma', ['Lambda', 'Asterion', 'Pterion'], 'The lambda is at the back, where the sagittal and lambdoid sutures meet.'],
          ['The bones of the skull are made by', 'Intramembranous ossification', ['Endochondral ossification only', 'Appositional growth of cartilage', 'Calcification of tendons'], 'Flat bones.'],
        ],
      },
      {
        title: 'The vertebral column and its curvatures',
        kind: 'structure',
        facts: [
          '33 vertebrae: 7 cervical, 12 thoracic, 5 lumbar, 5 sacral (fused) and 4 coccygeal (fused).',
          'Primary curvatures (thoracic and sacral) are concave forwards; secondary curvatures (cervical and lumbar) are concave backwards.',
          'Lordosis: exaggerated lumbar curve; kyphosis: exaggerated thoracic curve; scoliosis: lateral curvature.',
        ],
        teach: [
          'The vertebral column has 33 vertebrae: 7 cervical, 12 thoracic, 5 lumbar, 5 sacral that fuse into the sacrum, and 4 coccygeal that fuse into the coccyx. Seen from the side it has four curves. The thoracic and sacral curves, concave forwards, are the primary curves, present at birth; the cervical and lumbar curves, concave backwards, are secondary curves that develop when the infant holds up the head and starts to sit and walk.',
          'Abnormal curvatures are named by their direction. Lordosis is an exaggerated inward (anterior) curvature of the lumbar region, just above the sacrum, also known as “swayback”. Kyphosis is an exaggerated outward curvature of the thoracic region, the “hunchback”. Scoliosis is an abnormal lateral (sideways) curvature of the spine with rotation of the vertebrae. A person may develop lordosis in pregnancy or with a heavy abdomen, kyphosis in old age with osteoporosis, and scoliosis in adolescence.',
        ],
        table: {
          columns: ['Condition', 'Curve'],
          rows: [
            ['Lordosis', 'Exaggerated lumbar (inward); “swayback”'],
            ['Kyphosis', 'Exaggerated thoracic (outward); “hunchback”'],
            ['Scoliosis', 'Sideways (lateral) curvature'],
          ],
        },
        pages: [[GR, [38, 74, 75]]],
        note: 'Gray’s Anatomy for Students describes the curvatures of the vertebral column and the clinical conditions of scoliosis, kyphosis and lordosis, with the primary and secondary curves, which helps to explain why the infant’s spine has a single curve and the adult’s four.',
        questions: [
          ['Kyphosis is', 'An exaggerated thoracic curvature, also called hunchback', ['An exaggerated lumbar curvature, called swayback or bent-back', 'A sideways curvature of the whole of the spine', 'A fusion of the sacral vertebrae into one bone'], 'Outward curve.'],
          ['Lordosis is', 'An exaggerated inward curvature of the lumbar region', ['An exaggerated thoracic curvature, called hunchback', 'A lateral curvature of the spine with rotation', 'A fracture of the body of a vertebra'], 'Also known as swayback.'],
          ['Scoliosis is an abnormal', 'Lateral curvature of the spine', ['Lumbar curvature of the spine, forwards', 'Thoracic curvature of the spine, backwards', 'Cervical curvature of the spine, forwards'], 'Sideways.'],
          ['How many vertebrae does the adult vertebral column have?', 'Thirty-three, with the sacral and coccygeal ones fused', ['Twenty-six, with none of them fused together', 'Thirty-three, with none of them fused together', 'Twenty-four, including the sacrum and the coccyx'], '7 + 12 + 5 + 5 + 4.'],
        ],
      },
      {
        title: 'The types of vertebrae',
        kind: 'comparison',
        facts: [
          'Cervical: small body, transverse foramina, bifid spinous processes (C2–C6); C7 is the vertebra prominens.',
          'Thoracic: facets for the ribs, long downward-pointing spinous process, heart-shaped body.',
          'Lumbar: massive body, thick, broad posteriorly directed spinous processes and no costal facets.',
        ],
        teach: [
          'The vertebrae differ in the different regions. A cervical vertebra has a small body, a large triangular vertebral foramen, a transverse foramen in each transverse process for the vertebral artery and, in most, a short bifid spinous process. The atlas (C1) has no body, and the axis (C2) has the dens; the seventh cervical vertebra is called the vertebra prominens because its long spinous process can be felt at the base of the neck.',
          'A thoracic vertebra has a heart-shaped body with costal facets for the ribs, a small round vertebral foramen and a long spinous process that points downwards. A lumbar vertebra is identified by its large, kidney-shaped body, its thick, broad and short spinous process that points straight backwards, and its stout transverse processes; it has no facets for ribs and no transverse foramina. The sacrum is the fused sacral vertebrae.',
        ],
        pages: [[GR, [52, 67, 76]]],
        note: 'Gray’s Anatomy for Students describes the regional characteristics of the vertebrae and gives the key features used to tell a cervical, thoracic or lumbar vertebra apart, and the relation of the body size to the weight carried, which grows from the neck down to the lumbar region.',
        questions: [
          ['Cervical vertebrae are identified by', 'Foramina in the transverse processes', ['Facets for the ribs on the sides of the body', 'A very large kidney-shaped vertebral body', 'Thick, broad spinous processes pointing backwards'], 'For the vertebral artery.'],
          ['C7 is known as the', 'Vertebra prominens', ['Atlas, which carries the skull', 'Axis, which has the dens', 'Sacral promontory, at the top of the sacrum'], 'Its spinous process is easily felt.'],
          ['Lumbar vertebrae are identified by', 'Their thick, posteriorly directed spinous processes', ['Facets for the ribs on the body', 'Foramina in the transverse processes', 'A bifid spinous process on the vertebra'], 'And their large bodies.'],
          ['Which vertebrae carry costal facets for the ribs?', 'Thoracic vertebrae', ['Cervical vertebrae', 'Lumbar vertebrae', 'Sacral vertebrae'], 'The 12 thoracic ones.'],
        ],
      },
      {
        title: 'Ribs and the sternum',
        kind: 'structure',
        facts: [
          '12 pairs of ribs: 7 true (vertebrosternal), 3 false (vertebrochondral) and 2 floating (vertebral).',
          'The sternum, or breastbone, has a manubrium, body and xiphoid process; the manubrium and body meet at the sternal angle.',
          'The intervertebral disc is not part of the sternum.',
        ],
        teach: [
          'There are twelve pairs of ribs. The first seven pairs are the true (vertebrosternal) ribs, which attach directly to the sternum by their own costal cartilages; the next three pairs, 8 to 10, are the false (vertebrochondral) ribs, which attach by the cartilage of the rib above; and the last two pairs, 11 and 12, are the floating (vertebral) ribs with free ends. It is therefore not true that the first eight pairs are true ribs.',
          'The sternum, or breastbone, lies in the midline of the front of the chest and has three parts: the manubrium at the top, the body, and the xiphoid process at the bottom. The manubrium joins the body at the sternal angle, a ridge that is easily felt and marks the level of the second costal cartilage, so it is used to count the ribs. A rib has a head, neck and tubercle that articulate with the vertebrae, and a shaft with a costal groove on the inner surface for the intercostal vessels and nerve.',
        ],
        pages: [[GR, [126, 127]]],
        note: 'Gray’s Anatomy for Students describes the ribs and sternum in its thoracic chapter and uses the sternal angle as a surface landmark for counting the ribs, which matters in clinical examination of the chest and heart.',
        questions: [
          ['The true ribs are', 'The first seven pairs, which attach directly to the sternum', ['The first eight pairs, which attach to the sternum', 'The last two pairs, which have free ends', 'Pairs eight to ten, attached by cartilage of the rib above'], 'Vertebrosternal.'],
          ['The parts of the sternum are the', 'Manubrium, body and xiphoid process', ['Manubrium, body and intervertebral disc', 'Head, neck and body', 'Atlas, axis and body'], 'The breastbone.'],
          ['Ribs 11 and 12 are called', 'Floating ribs', ['True ribs', 'False ribs with cartilage attachments', 'Cervical ribs'], 'They have free ends.'],
        ],
      },
    ],
  },

  // ───────────────────────── Lesson 4 ─────────────────────────
  {
    title: 'The Bones of the Limbs, Girdles and Pelvis',
    description: 'The pectoral and pelvic girdles, the hip bone and pelvis, and the main bones of the lower limb: femur, patella, tibia, fibula, tarsus and foot.',
    objectives: [
      'Describe the hip bone and the differences between the male and female pelvis',
      'Describe the femur, patella, tibia and fibula',
      'Name the bony landmarks of the ankle',
      'Distinguish the carpus from the tarsus and name the thumb and great toe',
    ],
    highYield: [
      'The hip bone is made of the ilium, ischium and pubis, which fuse.',
      'Female pelvis: wider, shallower and lighter, adapted for childbearing.',
      'Femur: the longest and heaviest bone; head, neck, greater and lesser trochanters, condyles.',
      'Patella: sesamoid bone with its base superior and its apex inferior; tibia: weight-bearing, medial; medial malleolus of the tibia and lateral malleolus of the fibula.',
    ],
    confusions: [{ confusion: 'The femur has a greater and lesser tubercle at its upper end.', clarification: 'The femur has a greater and a lesser trochanter; tubercles belong to the humerus.' }],
    recall: ['List the parts of the hip bone and the main differences between the male and female pelvis.', ['Ilium, ischium and pubis, fused at the acetabulum.', 'The female pelvis is generally wider, shallower and lighter, with a wider pelvic inlet and subpubic angle.', 'The male pelvis is deeper, heavier, narrower, with a heart-shaped inlet.']],
    sections: [
      {
        title: 'The hip bone and the pelvis',
        kind: 'comparison',
        facts: [
          'Each hip bone consists of three bones, the ilium, ischium and pubis, which fuse at the acetabulum.',
          'The bony pelvis is the two hip bones, the sacrum and the coccyx.',
          'The female pelvis is generally wider, shallower and lighter, adapted for childbearing.',
        ],
        teach: [
          'The hip bone (also called the os coxa or innominate bone) is a large irregular bone that is made of three bones, the ilium above, the ischium behind and below and the pubis in front, which are separate in the child and fuse at the acetabulum, the socket for the head of the femur, at about the age of puberty. The two hip bones join each other in front at the pubic symphysis and the sacrum behind at the sacroiliac joints, so that with the sacrum and coccyx they form the bony pelvis, a basin that transmits the weight of the upper body to the legs and protects the pelvic organs.',
          'The male and female pelves differ. The female pelvis is generally wider and shallower and the bones are lighter and smoother, which suits childbirth; its inlet is rounder or oval and the subpubic angle is wider. The male pelvis is deeper, heavier and narrower, with a heart-shaped inlet and a narrow subpubic angle. Obstetricians classify the shapes of the female pelvis as gynaecoid, android, anthropoid and platypelloid (the Caldwell–Moloy classification), the gynaecoid being the typical female form.',
        ],
        terms: [['Acetabulum', 'The socket of the hip bone for the head of the femur.'], ['Pelvic inlet', 'The upper opening of the true pelvis.']],
        pages: [[GR, [259, 260]]],
        note: 'Gray’s Anatomy for Students describes the pelvic girdle and the differences between the male and female pelvis, with measurements of the pelvic inlet and outlet which are important in childbirth.',
        questions: [
          ['The hip bone consists of the', 'Ilium, ischium and pubis', ['Ilium, sacrum and coccyx', 'Femur, tibia and fibula', 'Pubis, sacrum and ischium'], 'They fuse at the acetabulum.'],
          ['The female bony pelvis is generally', 'Wider, shallower and lighter, adapted for childbearing', ['Narrower, deeper and heavier than the male pelvis', 'Identical to the male pelvis in all its features', 'Wider and deeper, with a heart-shaped inlet'], 'For childbirth.'],
          ['The classification of pelvic shapes (gynaecoid, android, anthropoid, platypelloid) is the', 'Caldwell and Moloy classification', ['Bayley and Salter classification of pelves', 'Salter and Harris classification of pelves', 'Colles and Smith classification of pelves'], 'Female pelvis types.'],
        ],
      },
      {
        title: 'The femur, patella, tibia and fibula',
        kind: 'structure',
        facts: [
          'The femur is the longest and heaviest bone, a long bone; its upper end has a head, a neck, and the greater and lesser trochanters.',
          'The patella is a sesamoid bone with its base upward and its apex downward; it protects the knee anteriorly.',
          'The tibia carries the weight; its larger expanded end is proximal and its distal end bears the medial malleolus.',
        ],
        teach: [
          'The femur, the thigh bone, is the longest and heaviest bone in the body and is a long bone. At its upper end it has a head that fits into the acetabulum, a neck, which is the commonest site of fracture in the elderly, and two large projections for muscle attachment, the greater and lesser trochanters (not tubercles); at the lower end are the medial and lateral condyles, which articulate with the tibia.',
          'The patella, or kneecap, is the largest sesamoid bone, lying in the tendon of the quadriceps femoris in front of the knee, which protects the joint and increases the leverage of the quadriceps. It is triangular, with its base at the top (superior) and its apex pointing down (inferior). The tibia, the shin bone, is the medial and weight-bearing bone of the leg; its proximal end is larger and expanded, and its distal end has a downward medial projection, the medial malleolus. The fibula, lateral to the tibia, does not bear weight but its lower end forms the lateral malleolus; the two malleoli are the prominent bony knobs on each side of the ankle.',
        ],
        pages: [[GR, [368, 533, 619]]],
        note: 'Gray’s Anatomy for Students describes the bones of the lower limb, with the femoral neck and the trochanters, the patella as a sesamoid bone in the quadriceps tendon, and the malleoli of the tibia and fibula that form the ankle mortise, together with the clinical points on fractures of the femoral neck and the ankle.',
        questions: [
          ['The femur is', 'The longest and heaviest bone of the body', ['An irregular bone of the pelvis', 'A flat bone like the sternum', 'A short bone like the carpals'], 'A long bone.'],
          ['The prominent bony knobs on each side of the ankle are the', 'Medial malleolus of the tibia and lateral malleolus of the fibula', ['Styloid processes of the tibia and the fibula', 'Head of the fibula and the tibial tubercle', 'Medial and lateral epicondyles of the femur'], 'The malleoli.'],
          ['The patella', 'Protects the knee joint anteriorly', ['Has its apex pointing upward and its base downward', 'Lies behind the knee joint in the popliteal fossa', 'Is a long bone'], 'A sesamoid bone.'],
          ['The upper end of the femur consists of a head, a neck and', 'A greater and a lesser trochanter', ['A greater and a lesser tubercle', 'An olecranon and a coronoid process', 'Medial and lateral malleoli'], 'Tubercles belong to the humerus.'],
        ],
      },
      {
        title: 'The shoulder girdle and the bones of the upper limb',
        kind: 'structure',
        facts: [
          'The clavicle and scapula form the pectoral girdle; the humerus, radius and ulna are the long bones of the arm and forearm.',
          'The side of a scapula is known from its concave costal surface (facing forward), the spine behind and the glenoid cavity and acromion pointing laterally.',
          'The surgical neck of the humerus is in contact with the axillary nerve; the carpus has eight bones.',
        ],
        teach: [
          'The pectoral (shoulder) girdle is made of the clavicle in front and the scapula behind. The clavicle is an S-shaped bone that joins the sternum at the sternoclavicular joint, which is the only bony attachment of the upper limb to the axial skeleton. The scapula is a flat triangular bone lying on the back of the chest; it has a spine on its back, which ends laterally in the acromion, a coracoid process and the glenoid cavity, a shallow socket for the head of the humerus. To tell which side a scapula belongs to, hold it with the concave (costal) surface forward, the spine behind, and the glenoid cavity and acromion pointing outwards (laterally); the supraspinous fossa lies above the spine and the infraspinous fossa below it.',
          'The humerus is the bone of the arm, with a head, an anatomical neck, greater and lesser tubercles, and just below them the surgical neck, a common site of fracture that lies next to the axillary nerve, so a fall onto the shoulder can tear the nerve and break the neck of the humerus together. The radius lies on the thumb side of the forearm and the ulna on the little-finger side; the ulna has the olecranon, which forms the point of the elbow. The wrist, the carpus, has eight bones in two rows: scaphoid, lunate, triquetral and pisiform proximally, and trapezium, trapezoid, capitate and hamate distally. The cuboid is not a carpal but a tarsal bone of the foot, and the ankle is formed by the talus and other tarsal bones, not by the metatarsals.',
        ],
        terms: [['Surgical neck', 'The part of the humerus below the tubercles, near the axillary nerve.'], ['Glenoid cavity', 'The socket of the scapula for the head of the humerus.']],
        pages: [[GR, [13]]],
        note: 'Gray’s Anatomy for Students describes the bones of the pectoral girdle and arm in its upper limb chapter, with the clavicle as the strut that holds the shoulder away from the chest and the scapula as a mobile base for the arm, and points out that the axillary nerve winds round the surgical neck, so that its fracture can injure the nerve.',
        questions: [
          ['All the following are carpal bones EXCEPT the', 'Cuboid', ['Triquetral', 'Scaphoid', 'Capitate'], 'The cuboid is a tarsal bone.'],
          ['A fracture of the surgical neck of the humerus can injure the', 'Axillary nerve', ['Radial nerve in the spiral groove', 'Ulnar nerve at the elbow', 'Median nerve at the wrist'], 'It winds round the neck.'],
          ['The only bony attachment of the upper limb to the axial skeleton is at the', 'Sternoclavicular joint', ['Acromioclavicular joint', 'Glenohumeral joint', 'Costovertebral joint'], 'Through the clavicle.'],
          ['The scapula can be sided by holding it with the', 'Concave costal surface forward and the glenoid cavity pointing laterally', ['Convex surface forward and the spine in front', 'Glenoid cavity pointing medially towards the spine', 'Acromion pointing medially behind the vertebrae'], 'The spine is behind.'],
        ],
      },
      {
        title: 'The carpus, tarsus, thumb and great toe',
        kind: 'comparison',
        facts: [
          'The carpus (8 bones) of the wrist corresponds to the tarsus (7 bones), the posterior half of the foot.',
          'The thumb is the pollex and the great toe is the hallux.',
          'The calcaneus is the heel bone and the talus carries the weight of the leg.',
        ],
        teach: [
          'The hand and the foot are built on the same plan. The wrist (carpus) has eight small short bones in two rows, the metacarpus has five bones and the fingers have fourteen phalanges. In the foot, the tarsus has seven bones and forms the posterior half of the foot, including the talus, which articulates with the tibia and fibula at the ankle, and the calcaneus, the heel bone; the metatarsus has five bones and the toes have fourteen phalanges. The tarsus therefore corresponds to the carpus of the hand.',
          'The Latin names are useful. The thumb is the pollex and the great toe is the hallux, each of which has two phalanges instead of three. The genu is the knee, and the talus is a tarsal bone, not the great toe.',
        ],
        pages: [[GR, [615, 621]]],
        note: 'Gray’s Anatomy for Students describes the bones of the foot, grouped as tarsals, metatarsals and phalanges, and the arches of the foot, and compares them with the bones of the hand, which helps to see the foot as a weight-bearing version of the hand.',
        questions: [
          ['The weight-bearing bone of the leg is the', 'Tibia', ['Fibula', 'Patella', 'Femur'], 'The fibula does not bear weight.'],
          { tf: 'The talus is the heel bone.', a: false, e: 'The heel bone is the calcaneus.' },
          ['The thumb and the great toe are known as', 'Pollex and hallux', ['Genu and hallux of the limb', 'Talus and hallux of the limb', 'Pollex and genu of the limb'], 'Pollex = thumb.'],
          ['The tarsus corresponds to the', 'Carpus of the hand', ['Metacarpus of the hand', 'Phalanges of the hand', 'Radius of the forearm'], 'It forms the posterior half of the foot.'],
          ['The heel bone is the', 'Calcaneus', ['Talus', 'Navicular', 'Cuboid'], 'The largest tarsal.'],
        ],
      },
    ],
  },

  // ───────────────────────── Lesson 5 ─────────────────────────
  {
    title: 'Joints, Muscles and Their Inflammations',
    description: 'How joints are classified, the features of a synovial joint, the functions of the muscular system, and the common inflammations of joints and other organs.',
    objectives: [
      'Classify joints as fibrous, cartilaginous and synovial',
      'Describe the features of a synovial joint',
      'List the functions of the muscular system',
      'Name the common inflammations and what each affects',
    ],
    highYield: [
      'Fibrous joints (sutures: immovable), cartilaginous joints (slightly movable), synovial joints (freely movable).',
      'Synovial joint: articular cartilage, joint cavity, synovial membrane and fluid, capsule, ligaments.',
      'The muscular system moves the body, maintains posture and produces heat.',
      'Arthritis: inflammation or degeneration of joints; gout: deposition of urate crystals in joints.',
    ],
    confusions: [{ confusion: 'Immovable joints are found in the spine of a child.', clarification: 'The joints between vertebrae are slightly movable; the immovable joints are the sutures of the adult skull.' }],
    recall: ['Describe a synovial joint.', ['The bone ends are covered by articular (hyaline) cartilage and enclosed in a fibrous capsule.', 'A synovial membrane lines the cavity and secretes synovial fluid, which lubricates and nourishes the cartilage.', 'Ligaments reinforce the joint; some have menisci, bursae and tendons around them.']],
    sections: [
      {
        title: 'Classification of joints',
        kind: 'classification',
        facts: [
          'Fibrous joints: the bones are joined by fibrous tissue; sutures of the adult skull allow no movement.',
          'Cartilaginous joints: joined by cartilage; the intervertebral discs and the pubic symphysis allow slight movement.',
          'Synovial joints are freely movable.',
        ],
        teach: [
          'Joints are classified by the tissue that unites the bones. In fibrous joints the bones are held by dense connective tissue and there is little or no movement: the sutures of the skull are fibrous joints that are immovable in the adult. In cartilaginous joints the bones are united by cartilage: primary cartilaginous joints use hyaline cartilage, as at the epiphyseal plates and first rib, and secondary ones use fibrocartilage, as in the intervertebral discs and the pubic symphysis, and these are slightly movable. In synovial joints the bones are separated by a cavity, and they are freely movable.',
          'Immovable joints are therefore found in the adult cranium, but not in the fetal skull, where the bones are movable and the fontanelles are open, and not in the spinal column of children, where the vertebrae are joined by discs and move slightly.',
        ],
        terms: [['Synovial joint', 'A freely movable joint with a cavity filled with synovial fluid.'], ['Suture', 'A fibrous joint of the skull.']],
        pages: [[GR, [18, 78]]],
        note: 'Gray’s Anatomy for Students classifies joints into fibrous, cartilaginous and synovial types and gives examples of each, and describes the sutures as fibrous joints that fuse in later life, which helps to relate the structure of a joint to the amount of movement it allows.',
        questions: [
          ['Immovable joints are found in the', 'Adult cranium', ['Fetal skull', 'Spinal column of children', 'Knee joint'], 'Sutures.'],
          ['Which joint allows the greatest range of movement?', 'Ball and socket joint', ['Hinge joint of the elbow', 'Plane joint of the wrist', 'Suture of the skull'], 'The shoulder.'],
          { tf: 'The adult skull sutures are synovial joints.', a: false, e: 'They are fibrous joints.' },
          ['The intervertebral discs and pubic symphysis are', 'Cartilaginous joints', ['Fibrous joints of the sutural type', 'Synovial joints of the hinge type', 'Sutures, as in the skull of an adult'], 'Fibrocartilage; slightly movable.'],
          ['Freely movable joints are', 'Synovial joints', ['Fibrous joints', 'Cartilaginous joints', 'Syndesmoses'], 'They have a joint cavity.'],
        ],
      },
      {
        title: 'The synovial joint',
        kind: 'structure',
        facts: [
          'Articular cartilage covers the bone ends; a fibrous capsule lined by synovial membrane encloses the joint cavity.',
          'Synovial fluid lubricates and nourishes the cartilage.',
          'Ligaments, menisci and bursae stabilise the joint and reduce friction.',
        ],
        teach: [
          'A synovial joint has a characteristic set of parts. The ends of the bones are covered with articular cartilage, which is hyaline and has no perichondrium, and the joint is enclosed by a fibrous capsule that is lined by a synovial membrane. The membrane secretes synovial fluid into the joint cavity, a viscous fluid that lubricates the surfaces and nourishes the avascular cartilage. Ligaments thicken the capsule, and in some joints, such as the knee, fibrocartilage menisci improve the fit of the bones. Bursae are sacs of synovial membrane that reduce friction between tendons and bone.',
          'Synovial joints are classified by the shape of their surfaces: hinge (elbow, knee), pivot, ball and socket (shoulder, hip), saddle (the base of the thumb), plane (gliding) and condyloid joints. The range of movement is wide but the stability depends on the shape of the bones, the ligaments and the muscles round the joint.',
        ],
        pages: [[GR, [78, 79, 80]]],
        note: 'Gray’s Anatomy for Students describes the parts of a synovial joint with the types of synovial joint and their movements, and notes that the stability of a joint depends on the shape of the articular surfaces, the ligaments and the muscles, which is why the shoulder moves widely but dislocates easily.',
        questions: [
          ['Synovial fluid', 'Lubricates the joint and nourishes the articular cartilage', ['Makes the bone grow in length at the plate', 'Produces new blood cells in the cavity', 'Joins the bones together with strong fibres'], 'It is made by the synovial membrane.'],
          ['Articular cartilage is', 'Hyaline cartilage without a perichondrium', ['Elastic cartilage with a perichondrium', 'Fibrocartilage with a perichondrium', 'Bone covered with a periosteum'], 'Hence poor repair.'],
          { tf: 'Synovial fluid is made by the synovial membrane.', a: true, e: 'It lines the joint cavity.' },
          ['The shoulder and hip are examples of', 'Ball and socket joints', ['Hinge joints with one plane of movement', 'Pivot joints with a rotating peg', 'Plane joints with gliding surfaces'], 'They are the most mobile.'],
        ],
      },
      {
        title: 'The muscular system and inflammations',
        kind: 'overview',
        facts: [
          'The muscular system allows movement, maintains posture, produces heat and manipulates the environment.',
          'Arthritis is inflammation or degeneration of the joints; gout is a joint inflammation due to urate crystals.',
          'Colitis is inflammation of the colon.',
        ],
        teach: [
          'The muscular system is built of skeletal muscles that pull on the bones. It has several functions: it allows movement of the body and manipulation of the environment, it maintains posture, as the postural muscles are continuously partly contracted, it stabilises joints and it produces heat, particularly in shivering. Skeletal muscle is voluntary and striated, and each muscle is attached to bone by tendons.',
          'Inflammations are named by adding -itis to the name of the organ. Arthritis is inflammation or degeneration of a joint; gout is a joint inflammation caused by deposition of urate (uric acid) crystals in the synovial fluid and joint, often at the big toe; bursitis is inflammation of a bursa; tendinitis, of a tendon; colitis, of the colon; and hepatitis, of the liver. Colitis has nothing to do with the cones of the eye.',
        ],
        pages: [[GR, [21, 81]]],
        note: 'Gray’s Anatomy for Students describes the three types of muscle and the way skeletal muscles act on the joints, and mentions common joint diseases such as arthritis and gout, with the crystal deposition in gout which is the reason for the pain and swelling of the joint.',
        questions: [
          ['The muscular system', 'Allows manipulation of the environment and maintenance of posture', ['Stores calcium and phosphate for the whole body', 'Makes blood cells in the red marrow', 'Secretes hormones into the blood stream'], 'It also produces heat.'],
          ['Gout is a joint inflammation caused by', 'Deposition of urate salts in the synovial fluid and joint', ['Infection of the synovial membrane by bacteria', 'Wear of the articular cartilage with age', 'An autoimmune attack on the collagen of the joint'], 'Often at the big toe.'],
          ['Arthritis is', 'Inflammation or degeneration of the joints', ['Inflammation of the colon and the rectum', 'Inflammation of the cones of the eye', 'Inflammation of a bursa near the joint only'], 'Colitis is of the colon.'],
        ],
      },
    ],
  },
];
