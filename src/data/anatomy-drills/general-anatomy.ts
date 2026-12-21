// General Anatomy: drills written from the lessons' own text.
import type { TopicDrills } from './types';

const L = (n: number) => `general-anatomy-${n}`;

export const drills: TopicDrills = {
  topicId: 'general-anatomy',
  layers: [
    {
      id: 'vertebral-regions',
      lessonId: L(3),
      prompt: 'The regions of the vertebral column, from the top down.',
      items: ['Cervical', 'Thoracic', 'Lumbar', 'Sacral', 'Coccygeal'],
      explanation: 'The vertebral column has 33 vertebrae: 7 cervical, 12 thoracic, 5 lumbar, 5 sacral that fuse into the sacrum, and 4 coccygeal that fuse into the coccyx.',
    },
    {
      id: 'long-bone-parts',
      lessonId: L(2),
      prompt: 'The parts of a growing long bone, from the end towards the shaft.',
      items: ['Epiphyses', 'Metaphysis', 'Diaphysis'],
      explanation: 'A typical long bone has a shaft, the diaphysis, and two expanded ends, the epiphyses; in a growing bone the metaphysis between them contains the epiphyseal plate.',
    },
    {
      id: 'sternum-parts',
      lessonId: L(3),
      prompt: 'The parts of the sternum, from the top down.',
      items: ['Manubrium', 'Body', 'Xiphoid process'],
      explanation: 'The sternum has three parts: the manubrium at the top, the body, and the xiphoid process at the bottom.',
    },
    {
      id: 'lower-limb-bones',
      lessonId: L(4),
      prompt: 'The skeleton of the lower limb below the thigh bone, from the knee towards the toes.',
      items: ['Tibia', 'Tarsus', 'Metatarsus', 'Phalanges'],
      explanation: 'The tibia is the weight-bearing bone of the leg; the tarsus forms the posterior half of the foot, the metatarsus has five bones and the toes have the phalanges.',
    },
    {
      id: 'abdominal-middle-row',
      lessonId: L(1),
      prompt: 'The abdominopelvic regions in the middle row, from right to left.',
      items: ['Right lumbar', 'Umbilical', 'Left lumbar'],
      explanation: 'The abdomen is divided into nine regions: the right lumbar, umbilical and left lumbar regions in the middle.',
    },
  ],
  cases: [
    {
      id: 'soft-spot',
      lessonId: L(3),
      scenario: 'A three-month-old baby has a soft spot on the top of the head. Which gap in the skull is it?',
      answer: 'The anterior fontanelle',
      wrong: ['The posterior fontanelle', 'The sagittal suture', 'The lambdoid suture'],
      explanation: 'The anterior fontanelle, between the frontal and parietal bones, is the soft spot that can be felt on top of a baby’s head and closes at about 18 months.',
    },
    {
      id: 'swayback',
      lessonId: L(3),
      scenario: 'A man has an exaggerated inward curvature of the lumbar region of the spine, just above the sacrum. What is this called?',
      answer: 'Lordosis',
      wrong: ['Kyphosis', 'Scoliosis', 'Spondylosis'],
      explanation: 'Lordosis is an exaggerated inward (anterior) curvature of the lumbar region, just above the sacrum, also known as “swayback”.',
    },
    {
      id: 'ankle-knob',
      lessonId: L(4),
      scenario: 'A twisting fall breaks the bony knob on the inner side of the ankle. Which bone does the knob belong to?',
      answer: 'The tibia',
      wrong: ['The fibula', 'The talus', 'The calcaneus'],
      explanation: 'The tibia has a downward medial projection at its distal end, the medial malleolus; the fibula forms the lateral malleolus, and the two malleoli are the prominent bony knobs on each side of the ankle.',
    },
    {
      id: 'old-woman-hip',
      lessonId: L(2),
      scenario: 'A 75-year-old woman stumbles slightly and then feels a terrible pain in the hip. Which bone is most likely fractured?',
      answer: 'The neck of the femur',
      wrong: ['The shaft of the tibia', 'The clavicle', 'The neck of the humerus'],
      explanation: 'A 75-year-old woman who stumbles slightly and then feels a terrible pain in the hip is likely to have fractured the neck of the femur, a classic osteoporotic fracture, which can occur with trivial injury.',
    },
    {
      id: 'big-toe-urate',
      lessonId: L(5),
      scenario: 'A joint is swollen and painful because urate crystals have been deposited in it, often at the big toe. What is the condition?',
      answer: 'Gout',
      wrong: ['Colitis', 'Bursitis', 'Osteoporosis'],
      explanation: 'Gout is a joint inflammation caused by deposition of urate (uric acid) crystals in the synovial fluid and joint, often at the big toe.',
    },
  ],
  why: [
    {
      id: 'secondary-curves',
      lessonId: L(3),
      question: 'Why does an adult spine have cervical and lumbar curves when a newborn has only one?',
      answer: 'The cervical and lumbar curves are secondary curves that develop when the infant holds up the head and starts to sit and walk.',
    },
    {
      id: 'sesamoid-tendon',
      lessonId: L(2),
      question: 'Why are sesamoid bones found inside tendons?',
      answer: 'Sesamoid bones are small bones that develop within tendons where they are under pressure, the patella being the largest.',
    },
    {
      id: 'female-pelvis',
      lessonId: L(4),
      question: 'Why is the female pelvis wider and shallower than the male one?',
      answer: 'The female pelvis is generally wider and shallower and the bones are lighter and smoother, which suits childbirth.',
    },
    {
      id: 'synovial-fluid',
      lessonId: L(5),
      question: 'Why does a synovial joint need synovial fluid?',
      answer: 'The synovial membrane secretes synovial fluid into the joint cavity, a viscous fluid that lubricates the surfaces and nourishes the avascular cartilage.',
    },
    {
      id: 'diaphragm-cavities',
      lessonId: L(1),
      question: 'Why does the diaphragm matter to the body cavities?',
      answer: 'The ventral cavity is divided by the diaphragm into the thoracic cavity above and the abdominopelvic cavity below.',
    },
  ],
};
