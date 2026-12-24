// Where our own Biochemistry diagrams (biochem-drawn.ts) sit in the lessons, and which of their
// parts are asked as "what is the marked part?" questions.
import { figures } from '@/data/figures/biochem-drawn';
import type { PicturePlacement } from '@/data/topics/build';

const place = (id: string, lessonId: string, chunk: number, conceptId: string, quiz: string[]): PicturePlacement => ({
  figure: figures.find((figure) => figure.id === id)!,
  lessonId,
  chunk,
  conceptId,
  quiz,
});

export const freeRadicalPictures = [
  place('free-radicals-and-oxygen-toxicity:ros-chain', 'free-radicals-and-oxygen-toxicity-2', 4, 'fenton-haber-weiss', ['superoxide', 'peroxide', 'hydroxyl', 'fenton', 'haber-weiss', 'sod', 'peroxynitrite']),
];
export const aminoAcidPictures = [
  place('amino-acid-metabolism:urea-cycle', 'amino-acid-metabolism-5', 0, 'urea-cycle-steps', ['cps1', 'nag', 'otc', 'ass', 'asl', 'arginase', 'citrulline', 'aspartate', 'ornithine']),
];
export const nucleicAcidPictures = [
  place('nucleic-acids:nucleotide', 'nucleic-acids-1', 1, 'nucleotide-parts', ['base', 'glycosidic', 'sugar', 'two-prime', 'three-prime', 'five-prime', 'phosphate']),
];
export const immunologyPictures = [
  place('immunology:antibody', 'immunology-7', 0, 'ig-structure', ['paratope', 'variable', 'fab', 'fc', 'heavy-chain', 'light-chain', 'hinge', 'disulfide']),
];
/** The same drawing in two lessons: the cycle first, then the signal. */
export const visionPictures = [
  place('vitamin-a-and-vision:visual-cycle', 'vitamin-a-and-vision-2', 2, 'l2-photolysis-bleaching-and-regeneration-of', ['rhodopsin', 'metarhodopsin', 'all-trans', 'isomerase', 'cis']),
  place('vitamin-a-and-vision:visual-cycle', 'vitamin-a-and-vision-3', 1, 'l3-transducin-and-phosphodiesterase', ['transducin', 'pde', 'cgmp', 'channels', 'switch-off']),
];
