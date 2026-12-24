// Interactive gross-atlas figures made from existing OpenStax A&P 1e images.
// OpenStax figures are CC BY 4.0. Label text is covered in test mode so the
// learner identifies the visible anatomy instead of reading the answer.
import type { LessonFigure } from '@/data/lesson-types';
import type { PicturePlacement } from '@/data/topics/build';

const openStaxCredit = {
  author: 'OpenStax',
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
  sourceUrl: 'https://openstax.org/details/books/anatomy-and-physiology',
};

export const heartValves: LessonFigure = {
  id: 'cardiovascular-system-gross:openstax-heart-valves',
  title: 'Heart valves viewed from above',
  src: '/images/openstax/2011-heart-valves.jpg',
  width: 1000,
  height: 798,
  caption: 'The atria are removed so the four valves can be compared in one view.',
  visualKind: 'diagram',
  sourceRefs: [],
  credit: openStaxCredit,
  masks: [
    [0.09, 0.05, 0.21, 0.13], [0.75, 0.05, 0.23, 0.13],
    [0.09, 0.79, 0.24, 0.1], [0.71, 0.8, 0.27, 0.1],
  ],
  spots: [
    { id: 'tricuspid-valve', label: 'Tricuspid valve', x: 0.34, y: 0.34 },
    { id: 'mitral-valve', label: 'Mitral (bicuspid) valve', x: 0.61, y: 0.34 },
    { id: 'aortic-valve', label: 'Aortic valve', x: 0.42, y: 0.57 },
    { id: 'pulmonary-valve', label: 'Pulmonary valve', x: 0.49, y: 0.745 },
  ],
};

export const lungTree: LessonFigure = {
  id: 'respiratory-system-gross:openstax-lung-tree',
  title: 'Lobes and bronchial tree of the lungs',
  src: '/images/openstax/2312-gross-anatomy-of-the-lungs.jpg',
  width: 1000,
  height: 688,
  caption: 'Anterior view: the patient’s right lung is on the left of the picture.',
  visualKind: 'diagram',
  sourceRefs: [],
  credit: openStaxCredit,
  masks: [
    [0.82, 0.035, 0.17, 0.05], [0.80, 0.13, 0.2, 0.055],
    [0.80, 0.27, 0.2, 0.08], [0.80, 0.4, 0.2, 0.08],
    [0.80, 0.54, 0.2, 0.09], [0.80, 0.65, 0.2, 0.055],
    [0.01, 0.37, 0.18, 0.05], [0.02, 0.66, 0.19, 0.05],
    [0.02, 0.79, 0.19, 0.05], [0.26, 0.96, 0.17, 0.04],
    [0.60, 0.96, 0.18, 0.04], [0.81, 0.79, 0.19, 0.05],
  ],
  spots: [
    { id: 'trachea', label: 'Trachea', x: 0.48, y: 0.04 },
    { id: 'right-superior-lobe', label: 'Right superior lobe', x: 0.34, y: 0.28 },
    { id: 'right-middle-lobe', label: 'Right middle lobe', x: 0.3, y: 0.68 },
    { id: 'right-inferior-lobe', label: 'Right inferior lobe', x: 0.415, y: 0.71 },
    { id: 'left-superior-lobe', label: 'Left superior lobe', x: 0.69, y: 0.28 },
    { id: 'left-inferior-lobe', label: 'Left inferior lobe', x: 0.73, y: 0.8 },
    { id: 'left-main-bronchus', label: 'Main (primary) bronchus', x: 0.57, y: 0.32 },
    { id: 'lobar-bronchus', label: 'Lobar (secondary) bronchus', x: 0.65, y: 0.43 },
    { id: 'segmental-bronchus', label: 'Segmental (tertiary) bronchus', x: 0.71, y: 0.55 },
    { id: 'cardiac-notch', label: 'Cardiac notch', x: 0.58, y: 0.7 },
  ],
};

export const digestiveOrgans: LessonFigure = {
  id: 'gastrointestinal-system-gross:openstax-digestive-organs',
  title: 'Organs of the digestive system',
  src: '/images/openstax/2401-components-of-the-digestive-system.jpg',
  width: 885,
  height: 1100,
  caption: 'The alimentary canal and accessory digestive organs in anterior view.',
  visualKind: 'diagram',
  sourceRefs: [],
  credit: openStaxCredit,
  masks: [
    [0.035, 0.17, 0.17, 0.08], [0.78, 0.16, 0.22, 0.11],
    [0.78, 0.29, 0.18, 0.04], [0.035, 0.41, 0.18, 0.04],
    [0.035, 0.52, 0.16, 0.04], [0.035, 0.58, 0.19, 0.04],
    [0.78, 0.57, 0.18, 0.04], [0.78, 0.6, 0.14, 0.04],
    [0.78, 0.63, 0.19, 0.04], [0.035, 0.67, 0.19, 0.12],
    [0.78, 0.67, 0.22, 0.06], [0.78, 0.74, 0.2, 0.04],
    [0.78, 0.81, 0.2, 0.04], [0.78, 0.85, 0.2, 0.1],
    [0.025, 0.95, 0.1, 0.04],
  ],
  spots: [
    { id: 'mouth', label: 'Mouth', x: 0.42, y: 0.18 },
    { id: 'tongue', label: 'Tongue', x: 0.41, y: 0.21 },
    { id: 'parotid-gland', label: 'Parotid gland', x: 0.52, y: 0.19 },
    { id: 'sublingual-gland', label: 'Sublingual gland', x: 0.43, y: 0.23 },
    { id: 'submandibular-gland', label: 'Submandibular gland', x: 0.47, y: 0.25 },
    { id: 'pharynx', label: 'Pharynx', x: 0.51, y: 0.3 },
    { id: 'oesophagus', label: 'Oesophagus', x: 0.5, y: 0.43 },
    { id: 'liver', label: 'Liver', x: 0.36, y: 0.56 },
    { id: 'gallbladder', label: 'Gallbladder', x: 0.43, y: 0.6 },
    { id: 'stomach', label: 'Stomach', x: 0.65, y: 0.59 },
    { id: 'spleen', label: 'Spleen', x: 0.645, y: 0.625 },
    { id: 'pancreas', label: 'Pancreas', x: 0.6, y: 0.66 },
    { id: 'duodenum', label: 'Duodenum', x: 0.5, y: 0.68 },
    { id: 'jejunum', label: 'Jejunum', x: 0.54, y: 0.76 },
    { id: 'ileum', label: 'Ileum', x: 0.54, y: 0.86 },
    { id: 'transverse-colon', label: 'Transverse colon', x: 0.54, y: 0.7 },
    { id: 'ascending-colon', label: 'Ascending colon', x: 0.36, y: 0.78 },
    { id: 'descending-colon', label: 'Descending colon', x: 0.643, y: 0.78 },
    { id: 'caecum', label: 'Caecum', x: 0.37, y: 0.86 },
    { id: 'sigmoid-colon', label: 'Sigmoid colon', x: 0.59, y: 0.895 },
    { id: 'appendix', label: 'Appendix', x: 0.4, y: 0.9 },
    { id: 'rectum', label: 'Rectum', x: 0.51, y: 0.94 },
    { id: 'anal-canal', label: 'Anal canal', x: 0.51, y: 0.97 },
    { id: 'anus', label: 'Anus', x: 0.51, y: 0.99 },
  ],
};

export const openStaxGrossFigures: LessonFigure[] = [heartValves, lungTree, digestiveOrgans];

const placements: PicturePlacement[] = [
  { figure: heartValves, lessonId: 'cardiovascular-system-gross-4', chunk: 4, conceptId: 'valves-auscultation', quiz: ['tricuspid-valve', 'mitral-valve', 'aortic-valve', 'pulmonary-valve'] },
  { figure: lungTree, lessonId: 'respiratory-system-gross-7', chunk: 3, conceptId: 'bronchopulmonary-segments', quiz: ['right-superior-lobe', 'right-middle-lobe', 'right-inferior-lobe', 'left-superior-lobe', 'left-inferior-lobe', 'left-main-bronchus', 'lobar-bronchus', 'segmental-bronchus', 'cardiac-notch', 'trachea'] },
  { figure: digestiveOrgans, lessonId: 'gastrointestinal-system-gross-5', chunk: 0, conceptId: 'gross-organ-recognition', quiz: digestiveOrgans.spots.map((spot) => spot.id) },
];

export function openStaxGrossPictures(topicId: string): PicturePlacement[] {
  return placements.filter(({ figure }) => figure.id.startsWith(`${topicId}:`));
}
