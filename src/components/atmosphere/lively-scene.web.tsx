import { usePathname } from 'expo-router';
import { type CSSProperties, useInsertionEffect } from 'react';
import { View } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';

import { useSilentFilm } from '@/components/atmosphere/use-silent-film';
import { useLayoutWidth, useRailRoom } from '@/components/side-panel-store';
import { isDesktopWidth } from '@/constants/theme';
import { type LivelyDrift, type LivelyScene, isReadingPage, livelyArt, livelyFeedPlace } from '@/data/lively-themes';

// What a lively theme draws (data/lively-themes.ts):
//
//   LivelyPage       behind every page: a faint, still drawing of the scene, at the top and the foot
//   LivelyFeedScene  at the top of the Feed: the scene itself, moving
//
// The moving scene is a short silent
// film, the same scene as a still picture around it on laptops, and small things drifting over it
// (sand, petals, rain). The drift is CSS animation of transform and opacity only, which the browser
// runs without JavaScript. With reduced motion, or to save data, only the still picture shows.

// ── The drift, drawn once as small tiles ─────────────────────────────────────
const TILE = { width: 390, height: 290 } as const;

/** The same scatter every time. */
function scatter(seed: number) {
  let state = seed;
  return (from: number, to: number) => {
    state = (state * 48271) % 2147483647;
    return Math.round((from + ((to - from) * state) / 2147483647) * 10) / 10;
  };
}
const times = (count: number, draw: () => string) => Array.from({ length: count }, draw).join('');
const tile = (shapes: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${TILE.width}" height="${TILE.height}" viewBox="0 0 ${TILE.width} ${TILE.height}">${shapes}</svg>`)}")`;

type Layer = { way: 'down' | 'up' | 'across' | 'twinkle'; seconds: number; image: string };

const petals = (seed: number, count: number, small: number, large: number) => {
  const r = scatter(seed);
  return tile(times(count, () => `<path d="M0 0C5-6 11-4 13 2 9 7 3 6 0 0Z" transform="translate(${r(12, 372)} ${r(12, 274)}) rotate(${r(0, 360)}) scale(${r(small, large)})" fill="${['#FFD9E8', '#FFB3D0', '#FFF0F6'][Math.floor(r(0, 2.99))]}" opacity=".92"/>`));
};
const dots = (seed: number, count: number, color: string) => {
  const r = scatter(seed);
  return tile(times(count, () => `<circle cx="${r(4, 386)}" cy="${r(4, 286)}" r="${r(0.7, 1.9)}" fill="${color}" opacity="${r(0.4, 1)}"/>`));
};
const rain = (seed: number, count: number, length: number) => {
  const r = scatter(seed);
  return tile(times(count, () => `<path d="M${r(6, 386)} ${r(2, 286 - length)}l${-length / 6} ${length}" stroke="#DDF1FF" stroke-width="1" opacity="${r(0.2, 0.55)}"/>`));
};
const sand = (seed: number) => {
  const r = scatter(seed);
  return tile(times(26, () => `<path d="M${r(4, 300)} ${r(124, 282)}q${r(14, 30)} ${r(-5, 0)} ${r(34, 70)} ${r(-3, 3)}" fill="none" stroke="#FFF1D0" stroke-width="${r(0.6, 1.7)}" stroke-linecap="round" opacity="${r(0.2, 0.5)}"/>`));
};
const hearts = (seed: number) => {
  const r = scatter(seed);
  return tile(times(9, () => `<path d="M0 3C-6-5-14 2 0 13 14 2 6-5 0 3Z" transform="translate(${r(16, 372)} ${r(8, 268)}) scale(${r(0.3, 0.7)})" fill="${['#FFFFFF', '#FF9DBD', '#FF5C8F'][Math.floor(r(0, 2.99))]}" opacity="${r(0.45, 0.85)}"/>`));
};
const glints = (seed: number) => {
  const r = scatter(seed);
  return tile(times(6, () => `<path d="M0-5L1-1 5 0 1 1 0 5-1 1-5 0-1-1Z" transform="translate(${r(12, 378)} ${r(14, 104)}) scale(${r(0.6, 1.3)})" fill="#FFFFFF"/>`));
};

const DRIFT: Record<LivelyDrift, () => Layer[]> = {
  sand: () => [{ way: 'across', seconds: 3.4, image: sand(11) }, { way: 'across', seconds: 5.2, image: sand(29) }],
  petals: () => [{ way: 'down', seconds: 13, image: petals(7, 9, 0.7, 1.15) }, { way: 'down', seconds: 21, image: petals(19, 11, 0.4, 0.65) }],
  sparks: () => [{ way: 'up', seconds: 7, image: dots(5, 22, '#FFC46B') }, { way: 'up', seconds: 11, image: dots(31, 24, '#FF9A3D') }],
  pollen: () => [{ way: 'up', seconds: 22, image: dots(13, 26, '#FFF2C2') }],
  rain: () => [{ way: 'down', seconds: 0.8, image: rain(3, 46, 20) }, { way: 'down', seconds: 1.15, image: rain(17, 40, 13) }],
  drizzle: () => [{ way: 'down', seconds: 1.1, image: rain(23, 30, 11) }],
  hearts: () => [{ way: 'up', seconds: 17, image: hearts(9) }],
  twinkle: () => [{ way: 'twinkle', seconds: 1.9, image: glints(41) }, { way: 'twinkle', seconds: 2.7, image: glints(67) }],
};
const drawn = new Map<LivelyDrift, Layer[]>();
const driftLayers = (kind: LivelyDrift) => {
  const layers = drawn.get(kind) ?? DRIFT[kind]();
  drawn.set(kind, layers);
  return layers;
};

const CSS = `
[data-lively-scene]{position:absolute;top:0;left:50%;overflow:hidden;pointer-events:none}
[data-lively-scene] img,[data-lively-scene] video{position:absolute;left:50%;height:100%;max-width:none;display:block}
[data-lively-scene] video{transition:opacity 500ms ease}
[data-lively-drift]{position:absolute;inset:0;background-repeat:repeat;will-change:transform}
[data-lively-drift="down"]{top:calc(-1 * var(--tile-h));animation:gaLivelyDown linear infinite}
[data-lively-drift="up"]{bottom:calc(-1 * var(--tile-h));animation:gaLivelyUp linear infinite}
[data-lively-drift="across"]{left:calc(-1 * var(--tile-w));animation:gaLivelyAcross linear infinite}
[data-lively-drift="twinkle"]{will-change:opacity;animation:gaLivelyTwinkle ease-in-out infinite alternate}
[data-lively-page]{position:absolute;inset:0;overflow:hidden;pointer-events:none}
[data-lively-page][data-glass]{opacity:.55}
[data-lively-page="reading"]{opacity:.6}
[data-lively-page="reading"][data-glass]{opacity:.35}
[data-lively-page]>div{position:absolute;left:0;right:0;background-image:var(--page);background-repeat:no-repeat}
[data-lively-page]>[data-at="top"]{top:0;height:74.4vw;background-size:100% auto;background-position:50% 0;-webkit-mask-image:linear-gradient(#000 30%,rgba(0,0,0,.55) 65%,transparent);mask-image:linear-gradient(#000 30%,rgba(0,0,0,.55) 65%,transparent)}
[data-lively-page]>[data-at="foot"]{bottom:0;height:42vw;background-size:100% auto;background-position:50% 100%;-webkit-mask-image:linear-gradient(transparent,#000 60%);mask-image:linear-gradient(transparent,#000 60%)}
@media (min-width:781px){
  [data-lively-page]>div{background-image:var(--page-wide)}
  [data-lively-page]>[data-at="top"]{height:max(300px,27.9vw);background-size:max(100%,1076px) auto}
  [data-lively-page]>[data-at="foot"]{height:max(170px,15.5vw);background-size:max(100%,1076px) auto}
}
@keyframes gaLivelyDown{to{transform:translate3d(0,var(--tile-h),0)}}
@keyframes gaLivelyUp{to{transform:translate3d(0,calc(-1 * var(--tile-h)),0)}}
@keyframes gaLivelyAcross{to{transform:translate3d(var(--tile-w),0,0)}}
@keyframes gaLivelyTwinkle{from{opacity:.9}to{opacity:.08}}
@media (prefers-reduced-motion: reduce){[data-lively-drift]{display:none}}
`;

let cssAdded = false;
function useLivelyCss() {
  // Before the first frame, so the scene never shows unstyled.
  useInsertionEffect(() => {
    if (cssAdded) return;
    cssAdded = true;
    const tag = document.createElement('style');
    tag.setAttribute('data-grateapex', 'lively');
    tag.textContent = CSS;
    document.head.appendChild(tag);
  }, []);
}

const mask = (image: string): CSSProperties => ({ maskImage: image, WebkitMaskImage: image });
// The scene's foot melts into the page. On laptops the film's sides melt into the still picture around it.
const MELT = 'linear-gradient(#000 76%, rgba(0,0,0,.86) 81%, rgba(0,0,0,.6) 87%, rgba(0,0,0,.3) 93%, rgba(0,0,0,.1) 97%, transparent)';
const SIDES = 'linear-gradient(90deg, transparent, #000 9%, #000 91%, transparent)';
const middle = (width: number): CSSProperties => ({ width, marginLeft: -width / 2 });

/**
 * Behind every page while a lively theme is on (Atmosphere, LegacyBackground). Still, and faint enough
 * to read over: it was softened until every text colour of the theme reads well (tests/lively-themes.test.mjs).
 * `glass`: the page's cards are see-through (Legacy), so it is fainter still.
 * The Feed has the scene itself at the top, so there only the foot shows.
 */
export function LivelyPage({ scene, glass = false }: { scene: LivelyScene; glass?: boolean }) {
  useLivelyCss();
  const pathname = usePathname();
  const art = livelyArt(scene);
  return (
    <div aria-hidden data-lively-page={isReadingPage(pathname) ? 'reading' : ''} data-glass={glass ? '' : undefined} style={{ '--page': `url(${art.page})`, '--page-wide': `url(${art.pageWide})` } as CSSProperties}>
      {pathname === '/' ? null : <div data-at="top" />}
      <div data-at="foot" />
    </div>
  );
}

/** Behind the Feed's header. It scrolls away with the page, and the film stops once out of sight. */
export function LivelyFeedScene({ scene }: { scene: LivelyScene }) {
  useLivelyCss();
  // Behind the slim menu too: centred on the window, not on the room beside the menu.
  const railRoom = useRailRoom();
  const pageWidth = useLayoutWidth();
  const place = livelyFeedPlace(pageWidth, scene.spareSky);
  const art = livelyArt(scene);
  const reducedMotion = useReducedMotion();
  const film = useSilentFilm(reducedMotion);
  const still = reducedMotion || film.refused;
  const wideFilm = scene.wideFilm === true;
  const ends = place.softEnds ? mask(SIDES) : null;
  const picture = { ...middle(place.pictureWidth), ...ends };
  const tiles = { '--tile-w': `${Math.round(TILE.width * place.scale)}px`, '--tile-h': `${Math.round(TILE.height * place.scale)}px` } as CSSProperties;
  return (
    <div aria-hidden data-lively-scene={scene.art} style={{ ...middle(pageWidth), marginLeft: -(pageWidth + railRoom) / 2, height: place.height }}>
      <div style={{ position: 'absolute', top: -place.above, left: 0, right: 0, height: place.pictureHeight, ...mask(MELT) }}>
        <img src={place.wide ? art.wide : art.phone} alt="" style={picture} />
        {still ? null : (
          <video
            {...film.props}
            src={art.film}
            style={{
              // A wide film fills the laptop picture; on a phone its middle is seen.
              ...(wideFilm ? { width: Math.round(1040 * place.scale), marginLeft: -Math.round(520 * place.scale), ...ends } : { ...middle(place.filmWidth), ...(place.wide ? mask(SIDES) : null) }),
              opacity: film.moving ? 1 : 0,
            }}
          />
        )}
        {scene.drift && !still ? (
          <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', ...tiles }}>
            {driftLayers(scene.drift).map((layer, index) => (
              <div
                key={index}
                data-lively-drift={layer.way}
                style={{ backgroundImage: layer.image, backgroundSize: 'var(--tile-w) var(--tile-h)', animationDuration: `${layer.seconds}s`, animationDelay: layer.way === 'twinkle' ? `${-1.9 * index}s` : undefined }}
              />
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}

// The header above the content: the page's own top margin (24, or 36 on laptops), 40 of buttons, 18 below.
const headerHeight = (pageWidth: number) => (isDesktopWidth(pageWidth) ? 36 : 24) + 40 + 18;

/** The room under the Feed's header that keeps the scene in view. */
export function LivelyFeedSpace({ scene }: { scene: LivelyScene }) {
  const pageWidth = useLayoutWidth();
  return <View style={{ height: livelyFeedPlace(pageWidth, scene.spareSky).contentTop - headerHeight(pageWidth) }} />;
}
