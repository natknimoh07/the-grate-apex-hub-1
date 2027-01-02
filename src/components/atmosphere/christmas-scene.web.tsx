import { usePathname } from 'expo-router';
import { type CSSProperties, useEffect, useInsertionEffect, useRef, useState } from 'react';
import { View } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';

import { useLayoutWidth, useRailRoom } from '@/components/side-panel-store';
import { isDesktopWidth } from '@/constants/theme';
import { CHRISTMAS_ART as ART, christmasFeedScene } from '@/data/christmas-theme';

// The Christmas theme's scenery (owner, 2026-12-25), drawn by the app and rendered to pictures and
// one short silent film: no real place, no one else's artwork.
//
//   ChristmasPage       behind every page: a dim red and green sky, and lit firs at the foot
//   ChristmasFeedScene  at the top of the Feed: Santa rides past the peak
//
// Only the Feed moves. Everywhere else the scenery keeps still and dim, so lessons and questions are
// easy to read. Snow and lights are CSS animations of transform and opacity only, which the browser
// runs without JavaScript. With reduced motion nothing moves, and Santa waves from a still picture.

const SNOW_TILE = { width: 430, height: 422 };

// On laptops the firs are fainter in the middle, behind the words, than at both ends.
const CLEARING = 'linear-gradient(90deg,#000,rgba(0,0,0,.3) 24%,rgba(0,0,0,.3) 76%,#000)';

const CSS = `
[data-xmas]{position:absolute;left:0;right:0;pointer-events:none}
[data-xmas="page"],[data-xmas="snow"]{top:0;bottom:0;overflow:hidden}
[data-xmas="sky"]{top:0;height:210px;background:url(${ART.sky.phone}) 50% 0/100% 100% no-repeat}
[data-xmas="foot"],[data-xmas="lights"]{bottom:0;height:52.3vw;background:url(${ART.foot.phone}) 50% 100%/100% 100% no-repeat}
[data-xmas="foot"]{opacity:.85}
[data-xmas="page"]:not([data-lively]) [data-xmas="foot"]{opacity:.6}
[data-xmas="page"]>[data-xmas="snow"]{opacity:.6}
[data-xmas="page"][data-faint] [data-xmas="foot"],[data-xmas="page"][data-faint]>[data-xmas="snow"]{opacity:.4}
[data-xmas="lights"]{background-image:url(${ART.lights.phone});animation:gaXmasGlow 1900ms ease-in-out infinite alternate}
@media (min-width:600px){
  [data-xmas="sky"]{height:max(294px,14.6vw);background-image:url(${ART.sky.wide});background-size:max(100%,2016px) 100%}
  [data-xmas="foot"],[data-xmas="lights"]{height:max(222px,11.6vw);background-image:url(${ART.foot.wide});background-size:max(100%,1920px) auto;-webkit-mask-image:${'${CLEARING}'};mask-image:${'${CLEARING}'}}
  [data-xmas="lights"]{background-image:url(${ART.lights.wide})}
}
[data-xmas="drift"]{top:-${SNOW_TILE.height}px;bottom:0;left:-12px;right:-12px;animation:gaXmasDrift 7s ease-in-out infinite alternate}
[data-xmas="drift"]+[data-xmas="drift"]{animation-duration:5200ms}
[data-xmas="far"],[data-xmas="near"]{top:0;bottom:0;background:url(${ART.snow.far}) 0 0/${SNOW_TILE.width}px ${SNOW_TILE.height}px;animation:gaXmasFall 17s linear infinite}
[data-xmas="near"]{background-image:url(${ART.snow.near});animation-duration:10500ms}
[data-xmas="scene"]{top:0;right:auto;left:50%;overflow:hidden}
[data-xmas="scene"] img,[data-xmas="scene"] video{position:absolute;left:50%;height:100%;max-width:none;display:block}
[data-xmas="scene"] video{transition:opacity 500ms ease}
@keyframes gaXmasFall{to{transform:translate3d(0,${SNOW_TILE.height}px,0)}}
@keyframes gaXmasDrift{from{transform:translate3d(-9px,0,0)}to{transform:translate3d(9px,0,0)}}
@keyframes gaXmasGlow{from{opacity:0}to{opacity:1}}
@media (prefers-reduced-motion: reduce){[data-xmas="snow"],[data-xmas="lights"]{display:none}}
`;

let cssAdded = false;
function useChristmasCss() {
  // Before the first frame, so the scenery never shows unstyled.
  useInsertionEffect(() => {
    if (cssAdded) return;
    cssAdded = true;
    const tag = document.createElement('style');
    tag.setAttribute('data-grateapex', 'christmas');
    tag.textContent = CSS;
    document.head.appendChild(tag);
  }, []);
}

function Snow() {
  return (
    <div data-xmas="snow">
      <div data-xmas="drift"><div data-xmas="far" /></div>
      <div data-xmas="drift"><div data-xmas="near" /></div>
    </div>
  );
}

/**
 * Behind every page while the theme is on (Atmosphere, LegacyBackground).
 * `glass`: the page's cards are see-through (Legacy), so what is behind their words is fainter.
 */
export function ChristmasPage({ glass = false }: { glass?: boolean }) {
  useChristmasCss();
  const lively = usePathname() === '/';
  return (
    <div aria-hidden data-xmas="page" data-lively={lively ? '' : undefined} data-faint={glass ? '' : undefined}>
      <div data-xmas="sky" />
      <div data-xmas="foot" />
      {lively && !glass ? <div data-xmas="lights" /> : null}
      {lively ? <Snow /> : null}
    </div>
  );
}

const mask = (image: string): CSSProperties => ({ maskImage: image, WebkitMaskImage: image });

// The snow at the bottom of the scene melts into the page. On laptops the film's sides melt into the
// wider picture around it (the same valley, so no edge shows).
const MELT = 'linear-gradient(#000 85%, rgba(0,0,0,.92) 88%, rgba(0,0,0,.72) 91%, rgba(0,0,0,.42) 94%, rgba(0,0,0,.16) 97%, transparent)';
const SIDES = 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)';
// On laptops the logo and the header's buttons sit over the forest: a little night behind them, at both
// ends only, keeps them clear without dimming the star.
const HEADER_SHADE: CSSProperties = {
  position: 'absolute', top: 0, left: 0, right: 0, height: 110,
  background: 'linear-gradient(rgba(4,12,52,.62), rgba(4,12,52,.4) 50%, transparent)',
  ...mask('linear-gradient(90deg, #000 32%, transparent 44%, transparent 56%, #000 68%)'),
};
const middle = (width: number): CSSProperties => ({ width, marginLeft: -width / 2 });

/** The device asks for less data, so the film stays on the server. */
const savingData = () => typeof navigator !== 'undefined' && (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData === true;

/** Santa's ride, behind the Feed's header. It scrolls away with the page and stops once out of sight. */
export function ChristmasFeedScene() {
  useChristmasCss();
  // Behind the slim menu too: centred on the window, not on the room beside the menu.
  const railRoom = useRailRoom();
  const pageWidth = useLayoutWidth();
  const scene = christmasFeedScene(pageWidth);
  const reducedMotion = useReducedMotion();
  // Some phones refuse films that start by themselves (iPhone's Low Power Mode).
  const [refused, setRefused] = useState(savingData);
  const [moving, setMoving] = useState(false);
  const film = useRef<HTMLVideoElement>(null);
  const still = reducedMotion || refused;

  useEffect(() => {
    const node = film.current;
    if (!node || typeof IntersectionObserver === 'undefined') return;
    node.muted = true; // React leaves the attribute out, and only silent films may start by themselves
    let onScreen = false;
    const follow = () => {
      if (!onScreen || document.hidden) {
        node.pause();
        return;
      }
      node.play().catch((reason: { name?: string } | undefined) => {
        if (reason?.name === 'NotAllowedError') setRefused(true);
      });
    };
    // Also fires when the Feed itself is hidden behind another page, and when it comes back.
    const watcher = new IntersectionObserver((entries) => {
      onScreen = entries[entries.length - 1].isIntersecting;
      follow();
    });
    watcher.observe(node);
    document.addEventListener('visibilitychange', follow);
    return () => {
      watcher.disconnect();
      document.removeEventListener('visibilitychange', follow);
    };
  }, [still]);

  const sides = scene.wide ? mask(SIDES) : null;
  return (
    <div aria-hidden data-xmas="scene" style={{ ...middle(pageWidth), marginLeft: -(pageWidth + railRoom) / 2, height: scene.height }}>
      <div style={{ position: 'absolute', top: -scene.above, left: 0, right: 0, height: scene.pictureHeight, ...mask(MELT) }}>
        {scene.wide || !still ? <img src={scene.wide ? ART.valley.wide : ART.valley.phone} alt="" style={{ ...middle(scene.valleyWidth), ...(scene.softEnds ? mask(SIDES) : null) }} /> : null}
        {still ? (
          <img src={ART.waving} alt="" style={{ ...middle(scene.filmWidth), ...sides }} />
        ) : (
          <video
            ref={film}
            src={ART.ride}
            muted
            loop
            playsInline
            disablePictureInPicture
            preload="auto"
            tabIndex={-1}
            onPlaying={() => setMoving(true)}
            onError={() => setRefused(true)}
            style={{ ...middle(scene.filmWidth), ...sides, opacity: moving ? 1 : 0 }}
          />
        )}
        <Snow />
      </div>
      {scene.wide ? <div style={HEADER_SHADE} /> : null}
    </div>
  );
}

// The header above the content: the page's own top margin (24, or 36 on laptops), 40 of buttons, 18 below.
const headerHeight = (pageWidth: number) => (isDesktopWidth(pageWidth) ? 36 : 24) + 40 + 18;

/** The room under the Feed's header that keeps Santa in view. */
export function ChristmasFeedSpace() {
  const pageWidth = useLayoutWidth();
  return <View style={{ height: christmasFeedScene(pageWidth).contentTop - headerHeight(pageWidth) }} />;
}
