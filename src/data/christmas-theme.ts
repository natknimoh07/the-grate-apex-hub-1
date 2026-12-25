// The Christmas theme, redrawn (owner, 2026-12-25: "make it more lively … a small animation of moving
// santa in the background", "realistic", "a little green and red to the background"). The original
// app's pine-green version stays word for word in legacy-themes.ts; this one takes its place in the
// app (LEGACY_STYLE_THEMES), with the same id and the same unlock (Study on 25 December).
// Drawn by components/atmosphere/christmas-scene.web.tsx. Pure, for tests.
import type { LegacyThemeDef } from '@/data/legacy-themes';

export const CHRISTMAS_THEME: LegacyThemeDef = {
  id: 'christmas', icon: '🎄', name: 'Christmas', desc: 'Santa rides past a snowy peak, under red, green and gold lights.', unlock: 0, light: false, ach: 'xmas',
  bg1: '#1245c4', bg2: '#0e3596', bg3: '#0b2c86', ink: '#ffffff', silver: '#d3dffb', dim: '#a9bdf0',
  panel: 'rgba(255,255,255,0.07)', panelBrd: 'rgba(255,214,120,0.32)', accent: '#fdc00a', gold: '#ffd34d', highlight: '#214cb0',
};

// Browsers keep these pictures for a year (vercel.json), so a changed picture needs a new name (-v2).
const art = (file: string) => `/images/christmas/${file}`;

export const CHRISTMAS_ART = {
  /** Santa's ride: a silent 13-second film that starts and ends on the same empty valley. */
  ride: art('santa-ride-v1.mp4'),
  /** The film's first frame, shown while it loads; on laptops the same valley, wider, stays around the film. */
  valley: { phone: art('valley-v1.webp'), wide: art('valley-wide-v1.webp') },
  /** Santa waving, for learners whose device asks for less motion or less data. */
  waving: art('santa-waving-v1.webp'),
  /** The top and the foot of every page: dim enough to read words over. */
  sky: { phone: art('sky-phone-v1.webp'), wide: art('sky-wide-v1.webp') },
  foot: { phone: art('foot-phone-v1.webp'), wide: art('foot-wide-v1.webp') },
  /** The fairy lights at their brightest, faded in and out over the foot. */
  lights: { phone: art('lights-phone-v1.webp'), wide: art('lights-wide-v1.webp') },
  snow: { far: art('snow-far-v1.webp'), near: art('snow-near-v1.webp') },
  /** The small picture in Settings. */
  preview: art('preview-v1.webp'),
} as const;

// The Feed's scene was drawn for a phone 390 wide: 290 tall, with the page's own content from 276 down
// (Santa's sledge ends at 262). On laptops the picture behind the film is 1040 wide at the same scale.
// Larger scenes lose some empty sky, so posts still start on the first screen.
const FILM = { width: 390, height: 290, content: 276, spareSky: 56 } as const;
const WIDE = { above: 780, width: 1040, minScale: 1.3, maxScale: 2.4 } as const;
const between = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

/** Where the Feed's scene goes on a page this wide, and where the content under it starts. */
export function christmasFeedScene(pageWidth: number) {
  const wide = pageWidth > WIDE.above;
  const scale = wide ? between(pageWidth / WIDE.width, WIDE.minScale, WIDE.maxScale) : Math.max(pageWidth, 280) / FILM.width;
  const hiddenSky = FILM.spareSky * between((scale - 1) / 0.8, 0, 1);
  const valleyWidth = Math.round((wide ? WIDE.width : FILM.width) * scale);
  return {
    wide,
    /** The picture and, in its middle, the film: both this tall, with this much of the top out of sight. */
    pictureHeight: Math.round(FILM.height * scale),
    above: Math.round(hiddenSky * scale),
    valleyWidth,
    filmWidth: Math.round(FILM.width * scale),
    /** What is seen of it. */
    height: Math.round((FILM.height - hiddenSky) * scale),
    /** From the top of the page to the content. */
    contentTop: Math.round((FILM.content - hiddenSky) * scale),
    /** A window even wider than the picture: its ends melt into the page's sky. */
    softEnds: pageWidth > valleyWidth,
  };
}
