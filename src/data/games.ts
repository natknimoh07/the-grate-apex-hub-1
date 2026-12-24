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
  /** Path of the web build's page (inside public/). */
  buildPath: string;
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
    id: 'med-term-scramble',
    title: 'Med Term Scramble',
    tagline: 'Unscramble medical terms, or build them from their parts.',
    description:
      'Solve scrambled terms from a clinical clue before time runs out, with Medical Rush, Case Mode and live rooms. Now with Word Parts: learn what each part means, build terms from the parts, read new ones, then name what the patient has. Terms you miss come back.',
    href: '/games/med-term-scramble',
    buildPath: '/game-builds/med-term-scramble/play.html',
    tags: ['309 terms', '12 word-part packs', 'Earns XP', 'Single player', 'Multiplayer'],
    loadingColor: '#14101e',
    connectText: 'Race your classmates to unscramble medical terms in a live room, or play solo.',
    genre: 'Word game',
    cover: { src: '/images/games/med-term-scramble-v1.jpg', width: 736, height: 981, alt: 'A Scrabble board full of words beside a score sheet' },
    accent: '#FDC00A',
    bestFor: 'You want to drill medical terminology, alone or against classmates.',
    steps: ['Learn the word parts: hypo, glyc, aemia', 'Build terms, or unscramble them against the clock', 'Climb the ranks or race friends live'],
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
    id: 'pathway-lab',
    title: 'Pathway Lab',
    tagline: 'Build a pathway, run it, then find what broke.',
    description:
      '73 pathways from biochemistry, physiology, anatomy and immunology. Learn one step by step, fill in what is missing or put the steps back in order. On 15 of them, also run the pathway to count its energy, and find the broken enzyme from the patient. Steps you miss come back.',
    href: '/games/pathway-lab',
    buildPath: '/game-builds/pathway-lab/play.html',
    tags: ['73 pathways', 'Run it and Fix it', 'Earns XP', 'Single player'],
    loadingColor: '#0d1215',
    genre: 'Puzzle',
    cover: { src: '/images/games/pathway-lab-v1.jpg', width: 736, height: 735, alt: 'Handwritten notes on pyruvate oxidation, oxidative phosphorylation and carbohydrate metabolism' },
    accent: '#5FCB7E',
    bestFor: 'You are learning a pathway and want to understand it, not only name it.',
    steps: ['Learn a pathway, then fill in what is missing', 'Run it: energy, meals and fasting', 'Fix it: find the broken step from the patient'],
  },
];

/** The live site, used when the native app opens a web game in the browser. */
export { LIVE_SITE } from '@/lib/live-site';

export function getStudyGame(id: string) {
  return STUDY_GAMES.find((game) => game.id === id);
}
