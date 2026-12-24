// Study games built outside the app (Godot) and published as web builds in
// public/game-builds/<id>/. Add a game here and it appears on the Games page
// (/games, opened from the Games button in Explore and Connect).

import type { CourseCover } from '@/data/course-covers';

export type StudyGame = {
  id: string;
  title: string;
  tagline: string;
  description: string;
  /** In-app page that plays the game. */
  href: string;
  /** Godot games only: path of the web build's page (inside public/). A game without one is a page of the app. */
  buildPath?: string;
  tags: readonly string[];
  /** The game page's own background (shown while it loads), so the frame never flashes another colour. */
  loadingColor: string;
  /** Short line for the Connect page; only games you can play with classmates are listed there. */
  connectText?: string;
  /** Games page: the kind of game, shown on its cover (e.g. "Word game"). */
  genre: string;
  /** Games page: the cover's highlight colour (readable on loadingColor). */
  accent: string;
  /** Games page: the picture at the top of the game's card, filling its frame (public/images/games/). */
  cover: CourseCover;
  /** Games page: "Play this when…", for the quick guide under the games. */
  bestFor: string;
  /** Games page: three short "how it works" steps. */
  steps: readonly [string, string, string];
};

export const STUDY_GAMES: readonly StudyGame[] = [
  {
    id: 'med-term-builder',
    title: 'Med Term Builder',
    tagline: 'Build medical terms from their parts, then use them on a patient.',
    description:
      'The new Med Term Scramble. Learn what each part means, put the parts together, read terms you have never met, then name what the patient has. Every term comes from your lessons, missed ones come back, and you can race a friend.',
    href: '/games/med-term-builder',
    tags: ['226 terms', '12 packs', 'Earns XP', 'Race a friend'],
    loadingColor: '#14101e',
    connectText: 'Learn medical terms from their parts, then race a friend on them.',
    genre: 'Word game',
    cover: { src: '/images/games/med-term-scramble-v1.jpg', width: 736, height: 981, alt: 'A Scrabble board full of words beside a score sheet' },
    accent: '#FDC00A',
    bestFor: 'Long medical words look like a foreign language to you.',
    steps: ['Meet the parts: hypo, glyc, aemia', 'Build terms, then read new ones', 'Name what the patient has'],
  },
  {
    id: 'golden-hour',
    title: 'Golden Hour',
    tagline: 'A night shift on a short-staffed ward. Can you keep every patient safe?',
    description:
      'Six nursing shifts in a 3D ward: vital signs, comfort rounds, cannulas and injections, medicines, triage and handover. Learn each skill, drill it against the clock, then prove it at the bedside while Sister Rebecca watches your safety and dignity scores.',
    href: '/games/golden-hour',
    buildPath: '/game-builds/golden-hour/play.html',
    tags: ['6 shifts', '3D ward', 'Nursing skills', 'Single player'],
    loadingColor: '#1144C3',
    genre: 'Ward simulation',
    cover: { src: '/images/games/golden-hour-v1.jpg', width: 735, height: 490, alt: 'Nurses hurrying a patient bed down a hospital corridor' },
    accent: '#FFD95C',
    bestFor: 'You want to practise bedside clinical and nursing skills in order.',
    steps: ['Learn the skill', 'Drill it against the clock', 'Prove it at the bedside on a night shift'],
  },
  {
    id: 'run-the-cell',
    title: 'Run the Cell',
    tagline: 'Build a pathway, run it, then find what broke.',
    description:
      'The new Pathway Lab. Put every enzyme in its place on a map that really turns, count the ATP, open and close the valves for a meal or a fast, then find the broken step from the patient. Steps you miss come back on later days.',
    href: '/games/run-the-cell',
    tags: ['15 full pathways', '56 more maps', 'Earns XP', 'Single player'],
    loadingColor: '#0d1215',
    genre: 'Puzzle',
    cover: { src: '/images/games/pathway-lab-v1.jpg', width: 736, height: 735, alt: 'Handwritten notes on pyruvate oxidation, oxidative phosphorylation and carbohydrate metabolism' },
    accent: '#5FCB7E',
    bestFor: 'You are learning a pathway and want to understand it, not only name it.',
    steps: ['Build the pathway, card by card', 'Run it: energy, meals and fasting', 'Fix it: find the broken step from the patient'],
  },
];

/** The first Med Term Scramble (Godot). It stays playable from Med Term Builder until the owner retires it. */
export const OLD_MED_TERM_SCRAMBLE: StudyGame = {
  id: 'med-term-scramble',
  title: 'Med Term Scramble',
  tagline: 'Unscramble medical terms against the clock.',
  description:
    'Solve scrambled medical terms from a clinical clue before time runs out. Build streaks, try Medical Rush and Case Mode, and challenge classmates in live multiplayer rooms.',
  href: '/games/med-term-scramble',
  buildPath: '/game-builds/med-term-scramble/play.html',
  tags: ['112 terms', '14 subjects', 'Single player', 'Multiplayer'],
  loadingColor: '#14101e',
  connectText: 'Race your classmates to unscramble medical terms in a live room, or play solo.',
  genre: 'Word game',
  cover: { src: '/images/games/med-term-scramble-v1.jpg', width: 736, height: 981, alt: 'A Scrabble board full of words beside a score sheet' },
  accent: '#FDC00A',
  bestFor: 'You want to drill medical terminology, alone or against classmates.',
  steps: ['Read the clinical clue', 'Unscramble the term before time runs out', 'Keep your streak going or race friends live'],
};

/** The first Pathway Lab (Godot). It stays playable from Run the Cell until the owner retires it. */
export const OLD_PATHWAY_LAB: StudyGame = {
  id: 'pathway-lab',
  title: 'Pathway Lab',
  tagline: 'Put the pathways back together, one enzyme at a time.',
  description:
    '70 pathways from biochemistry, physiology, anatomy and immunology. Learn a pathway step by step, then drag the missing enzymes and molecules into place or put the shuffled steps back in order. Combos, stars, a daily pathway and practice on the steps you miss.',
  href: '/games/pathway-lab',
  buildPath: '/game-builds/pathway-lab/play.html',
  tags: ['70 pathways', '634 steps', 'Learn mode', 'Single player'],
  loadingColor: '#0d1215',
  genre: 'Puzzle',
  cover: { src: '/images/games/pathway-lab-v1.jpg', width: 736, height: 735, alt: 'Handwritten notes on pyruvate oxidation, oxidative phosphorylation and carbohydrate metabolism' },
  accent: '#5FCB7E',
  bestFor: 'You are learning a pathway and want to know every enzyme and step.',
  steps: ['Learn a pathway step by step', 'Drag the missing enzymes and molecules into place', 'Earn stars and replay the steps you miss'],
};

/** The live site, used when the native app opens a web game in the browser. */
export { LIVE_SITE } from '@/lib/live-site';

export function getStudyGame(id: string) {
  return STUDY_GAMES.find((game) => game.id === id);
}
