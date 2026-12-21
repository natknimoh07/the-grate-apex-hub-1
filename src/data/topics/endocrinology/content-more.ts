// Physiology → Endocrinology (HB2), lesson 8: the thymus and the pineal gland as endocrine organs. The lecture
// decks do not cover them, so they are written from Guyton and Hall (owner, 2026-12-20: "build them from the
// textbooks in the folder"). Turned into a lesson by compact.ts.
import type { CLesson } from '@/data/topics/compact';

const G = 'guyton-hall-14e';

export const lessons: CLesson[] = [
  {
    title: 'The Thymus and the Pineal Gland',
    description: 'The thymus as a gland that shrinks in adulthood and whose hormones help T lymphocytes mature, and the pineal gland, which releases melatonin to set the body’s day and night rhythm.',
    objectives: [
      'Describe the thymus, its hormones and its change with age',
      'Describe the pineal gland and the secretion of melatonin',
      'Link melatonin to the light–dark cycle and the suprachiasmatic nucleus',
    ],
    highYield: [
      'The thymus is large in the child and shrinks in the adult; its hormones (thymosin and others) help T lymphocytes mature.',
      'The pineal body releases melatonin, more in the dark than in the light.',
      'Light on the retina reaches the pineal through the suprachiasmatic nucleus and the sympathetic nerves.',
    ],
    confusions: [{ confusion: 'The pineal gland makes growth hormone.', clarification: 'It makes melatonin; growth hormone comes from the anterior pituitary.' }],
    recall: ['Describe how light controls melatonin secretion.', ['Light falling on the retina is signalled to the suprachiasmatic nucleus of the hypothalamus.', 'In the dark the suprachiasmatic nucleus drives sympathetic nerves that release noradrenaline on the pinealocytes.', 'The pinealocytes then make and release melatonin, so levels are high at night and low in daylight.']],
    sections: [
      {
        title: 'The thymus as an endocrine gland',
        kind: 'overview',
        facts: [
          'The thymus lies behind the sternum in the mediastinum; it is large in childhood and shrinks during adult life.',
          'Its epithelial cells make hormones, such as thymosin, that function in the maturation of T lymphocytes.',
          'T cells made in the bone marrow are processed in the thymus before they leave to the lymphoid tissues.',
        ],
        teach: [
          'The thymus is a gland that lies in the front of the chest above the heart. It is relatively large in the fetus and child, grows until puberty, and then gradually shrinks (involutes) in adulthood, its tissue being replaced by fat. It is therefore the gland which shrinks in size during adulthood.',
          'The thymus is both a lymphoid organ and an endocrine gland. Its epithelial cells secrete hormones such as thymosin and thymopoietin, which act on the lymphocytes in the thymus and in the lymphoid tissues and function in their maturation. Precursor cells come from the bone marrow into the thymus, where they mature into T lymphocytes that can tell self from foreign; those that are suited then leave for the lymph nodes and spleen, and the process is most active before and soon after birth. Removing the thymus of a newborn animal leaves it with few T cells and a weak defence against infection.',
        ],
        terms: [['Thymosin', 'A hormone of the thymic epithelium that helps T lymphocytes mature.'], ['Involution', 'The shrinking of the thymus after puberty.']],
        pages: [[G, [460, 461]]],
        note: 'Guyton describes the thymus in the chapter on immunity, explaining that the T lymphocytes are processed in it before they go to the lymphoid tissues and that it has its greatest activity in the first months and years of life, which helps to explain why it shrinks later and why the pre-processing is so important to the defence of the child.',
        questions: [
          ['Which gland shrinks in size during adulthood and has hormones that function in the maturation of lymphocytes?', 'Thymus', ['Thyroid', 'Pineal gland', 'Adrenal cortex'], 'It involutes after puberty.'],
          ['T lymphocytes are processed in the', 'Thymus', ['Spleen', 'Bone marrow only', 'Lymph nodes'], 'Before going to lymphoid tissue.'],
          { tf: 'The thymus is at its largest in old age.', a: false, e: 'It is largest in childhood.' },
          { tf: 'Thymosin is produced by the epithelial cells of the thymus.', a: true, e: 'It helps T cells mature.' },
          ['The thymus lies in the', 'Mediastinum behind the sternum', ['Neck beside the trachea', 'Pelvis behind the bladder', 'Abdomen beside the kidney'], 'Above the heart.'],
          ['Thymosin acts mainly on', 'T lymphocytes', ['Red blood cells', 'Osteoblasts', 'Hepatocytes'], 'It helps their maturation.'],
        ],
      },
      {
        title: 'The pineal gland and melatonin',
        kind: 'regulation',
        facts: [
          'The pineal body is a small gland on the roof of the diencephalon.',
          'It releases melatonin, which is secreted mainly in the dark.',
          'Melatonin helps to set the circadian rhythm and the timing of sleep.',
        ],
        teach: [
          'The pineal body (gland) is a small, cone-shaped gland that hangs from the roof of the third ventricle. Its cells, the pinealocytes, make the hormone melatonin from serotonin. It is the pineal body that releases melatonin, and the rate of release depends on light: in the dark the secretion is high, and in daylight it falls to a low level.',
          'The pathway starts in the retina. Light falling on special retinal ganglion cells is passed to the suprachiasmatic nucleus of the hypothalamus, the body’s master clock, which sends signals to the spinal cord and then to the sympathetic ganglia in the neck. Their postganglionic fibres release noradrenaline on the pinealocytes at night, which makes them produce and release melatonin. Melatonin tells the body that it is night, lowers body temperature and prepares it for sleep, which is why it is used to treat jet lag, and it tells the rest of the body about the length of the night, so that in some animals it times the breeding season. A lesion of the suprachiasmatic nuclei causes loss of circadian rhythm.',
        ],
        pages: [[G, [741, 919, 1025]]],
        note: 'Guyton refers to the pineal gland as the source of melatonin and notes that its secretion depends on the light–dark cycle, and in the chapter on the hypothalamus he describes the suprachiasmatic nucleus as the centre which controls the circadian rhythms, which links the secretion with the daily pattern of activity and rest.',
        questions: [
          ['The pineal body (gland)', 'Releases melatonin', ['Releases growth hormone', 'Releases thyroxine', 'Releases oxytocin'], 'Mostly in the dark.'],
          ['Light on the retina controls melatonin secretion through the', 'Suprachiasmatic nucleus of the hypothalamus', ['Supraoptic nucleus of the hypothalamus', 'Ventromedial nucleus of the hypothalamus', 'Mammillary nucleus of the hypothalamus'], 'The master clock.'],
          ['Melatonin secretion is highest', 'In the dark', ['In bright light', 'After a meal', 'During exercise'], 'Light suppresses it.'],
          { tf: 'Melatonin secretion is highest during the day.', a: false, e: 'It is highest in the dark.' },
          ['The pineal body is attached to the roof of the', 'Third ventricle', ['Fourth ventricle', 'Lateral ventricle', 'Cerebral aqueduct'], 'Part of the diencephalon.'],
          ['The pinealocytes make melatonin from', 'Serotonin', ['Cholesterol', 'Tyrosine', 'Tryptophan directly in one step'], 'Under noradrenaline stimulation at night.'],
        ],
      },
    ],
  },
];
