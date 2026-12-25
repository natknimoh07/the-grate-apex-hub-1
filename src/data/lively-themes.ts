// Lively themes (owner, 2026-12-25): every theme can be worn two ways.
//   Plain    the theme as it always was: its colours, unchanged
//   Lively   the same colours, with a moving scene of what the theme is named after at the top of the Feed
// The learner chooses in Settings → Themes (settings.livelyThemes; Plain unless they choose).
// Only the Feed moves. Behind every page is a faint, still drawing of the same scene, at the top and
// the foot (owner, 2026-12-25: "subtle, do not overdo it"); lessons and questions get an even fainter one. Christmas always wears its own scene
// (data/christmas-theme.ts). System, Dark, Light and brat have no scene; MSA waits for its logo.
// Every scene is this app's own drawing. Shown by components/atmosphere/lively-scene.web.tsx.
// Pure, for tests.
import type { ThemeFamily } from '@/data/theme-portrayal';

/** Small things that drift over the picture, drawn by the browser (transform and opacity only). */
export type LivelyDrift = 'sand' | 'petals' | 'sparks' | 'pollen' | 'rain' | 'drizzle' | 'hearts' | 'twinkle';

export type LivelyScene = {
  /** The pictures' names: public/images/lively/<art>-… */
  art: string;
  /** What is seen, for the Settings list. */
  about: string;
  drift?: LivelyDrift;
  /** How much of the top (of 290) may go out of sight on large screens. Less where the sky holds something. */
  spareSky?: number;
  /** Legacy keeps its own page look: its words are light where OrigiNate's are dark, so one soft drawing can't suit both. */
  notOnLegacyPages?: boolean;
  /** This film is as wide as the laptop picture, so nothing beside it stands still. */
  wideFilm?: boolean;
};

export const LIVELY_SCENES: Readonly<Record<`${ThemeFamily}:${string}`, LivelyScene>> = {
  'newer:apex': { art: 'apex-summit', about: 'A snowy summit above the clouds at sunrise.' },
  'newer:black': { art: 'obsidian', about: 'Light sliding over black volcanic glass.' },
  'newer:pink': { art: 'rosewood', about: 'Rose petals on polished rosewood.', drift: 'petals' },
  'newer:violet': { art: 'violet', about: 'Violet amethyst crystals catching the light.', drift: 'twinkle' },
  'newer:emerald': { art: 'emerald', about: 'A river winding through a misty rainforest.' },
  'legacy:dark': { art: 'apex-night', about: 'A snowy peak and its lake under the stars.', drift: 'twinkle' },
  'legacy:light': { art: 'daylight', about: 'Clouds over a bright turquoise sea.' },
  'legacy:pink': { art: 'blossom', about: 'Cherry trees shedding petals along a river.', drift: 'petals' },
  'legacy:charcoal': { art: 'charcoal', about: 'Glowing coals and rising sparks.', drift: 'sparks' },
  'legacy:blackout': { art: 'blackout', about: 'The Earth at night, city lights and all.', drift: 'twinkle', spareSky: 100 },
  'legacy:matcha': { art: 'matcha', about: 'Morning mist over rows of tea.', spareSky: 80 },
  'legacy:gold': { art: 'gold', about: 'Slow waves of liquid gold.', spareSky: 70 },
  'legacy:cyberpunk': { art: 'cyberpunk', about: 'Rain on a neon street at night.', drift: 'rain' },
  'legacy:desert': { art: 'desert', about: 'Camels crossing the dunes as the sand blows.', drift: 'sand', spareSky: 70 },
  'legacy:retro': { art: 'retro', about: 'A pixel doctor running for coins.', wideFilm: true, spareSky: 60 },
  'legacy:lavender': { art: 'lavender', about: 'Lavender swaying at sunset.', drift: 'pollen' },
  'legacy:rainbow': { art: 'rainbow', about: 'A rainbow as the last rain falls.', drift: 'drizzle', spareSky: 24, notOnLegacyPages: true },
  'legacy:parchment': { art: 'parchment', about: 'An anatomy scroll by candlelight.' },
  'legacy:aurora': { art: 'aurora', about: 'Northern lights over a still lake.' },
  'legacy:valentine': { art: 'valentine', about: 'Heart balloons above pink clouds.', drift: 'hearts' },
  'legacy:newyear': { art: 'new-year', about: 'Fireworks over a city and its water.', spareSky: 20 },
  'legacy:independence': { art: 'independence', about: 'The flag of Ghana flying in the wind.' },
  'legacy:easter': { art: 'easter', about: 'Painted eggs in a spring meadow.' },
  'legacy:eidfitr': { art: 'eid-al-fitr', about: 'Lanterns and a mosque under the crescent.', drift: 'twinkle', spareSky: 20 },
  'legacy:eidadha': { art: 'eid-al-adha', about: 'Lamplit tents in the desert under the crescent.', drift: 'twinkle', spareSky: 24 },
};

export const livelyScene = (family: ThemeFamily, id: string): LivelyScene | null => LIVELY_SCENES[`${family}:${id}`] ?? null;

// Browsers keep these pictures for a year (vercel.json), so a changed picture needs a new version here.
const VERSION = 'v1';
const file = (name: string) => `/images/lively/${name}-${VERSION}`;

export function livelyArt(scene: LivelyScene) {
  return {
    /** A silent loop of a few seconds. */
    film: `${file(scene.art)}.mp4`,
    /** Shown while the film loads, and instead of it when the learner asks for less motion or less data. */
    phone: `${file(scene.art)}.webp`,
    wide: `${file(`${scene.art}-wide`)}.webp`,
    /** The small picture in Settings and on the card. */
    preview: `${file(`${scene.art}-small`)}.webp`,
    /** The faint, still drawing behind every page: the scene, softened towards the page's own colour. */
    page: `${file(`${scene.art}-page`)}.webp`,
    pageWide: `${file(`${scene.art}-page-wide`)}.webp`,
  } as const;
}

// Pages the learner reads or answers on.
const READING = /^\/(learn\/.|games\/|live|privacy|terms|social\/(battle|message))/;
export const isReadingPage = (pathname: string) => READING.test(pathname);

// The scenes are drawn for a phone 390 wide and 290 tall, with the page's own content from 268 down.
// On laptops the same scene, 1040 wide, stays around the film. Larger scenes lose some of the top, so
// posts still start on the first screen. (The same measures as the Christmas scene.)
const FILM = { width: 390, height: 290, content: 268, spareSky: 44 } as const;
const WIDE = { above: 780, width: 1040, minScale: 1.3, maxScale: 2.4 } as const;
const between = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

/** Where the scene goes on a page this wide, and where the content under it starts. */
export function livelyFeedPlace(pageWidth: number, spareSky: number = FILM.spareSky) {
  const wide = pageWidth > WIDE.above;
  const scale = wide ? between(pageWidth / WIDE.width, WIDE.minScale, WIDE.maxScale) : Math.max(pageWidth, 280) / FILM.width;
  const hidden = spareSky * between((scale - 1) / 0.8, 0, 1);
  const pictureWidth = Math.round((wide ? WIDE.width : FILM.width) * scale);
  return {
    wide,
    scale,
    pictureHeight: Math.round(FILM.height * scale),
    above: Math.round(hidden * scale),
    pictureWidth,
    filmWidth: Math.round(FILM.width * scale),
    height: Math.round((FILM.height - hidden) * scale),
    contentTop: Math.round((FILM.content - hidden) * scale),
    /** A window even wider than the picture: its ends melt into the page. */
    softEnds: pageWidth > pictureWidth,
  };
}
