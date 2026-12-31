// The arena's movement and lettering, as plain CSS: the browser runs it off the main thread (transform and
// opacity only), so it costs no JavaScript while a race is on, and reduced motion stops all of it.
import { Platform } from 'react-native';

/** The arena's lettering: public/fonts/arena-display-v1.woff2 (its licence is beside it). */
export const ARENA_FONT = Platform.OS === 'web' ? '"Arena Display", "Arial Black", Impact, sans-serif' : undefined;

const RULES = `
@font-face{font-family:"Arena Display";src:url(/fonts/arena-display-v1.woff2) format("woff2");font-display:swap}
@keyframes arBeamL{from{transform:rotate(-20deg)}to{transform:rotate(13deg)}}
@keyframes arBeamR{from{transform:rotate(20deg)}to{transform:rotate(-13deg)}}
@keyframes arEmber{0%{transform:translate3d(0,0,0) scale(1);opacity:0}12%{opacity:.95}70%{opacity:.6}100%{transform:translate3d(var(--dx),-78vh,0) scale(.35);opacity:0}}
@keyframes arLeft{from{transform:translateX(-70vw) skewX(12deg);opacity:0}70%{transform:translateX(10px) skewX(-3deg);opacity:1}}
@keyframes arRight{from{transform:translateX(70vw) skewX(-12deg);opacity:0}70%{transform:translateX(-10px) skewX(3deg);opacity:1}}
@keyframes arSlam{0%{transform:scale(3.4) rotate(-9deg);opacity:0}55%{transform:scale(.9) rotate(1.5deg);opacity:1}75%{transform:scale(1.07)}100%{transform:scale(1)}}
@keyframes arBreathe{from{transform:scale(1)}to{transform:scale(1.055)}}
@keyframes arGlow{from{opacity:.45;transform:scale(.94)}to{opacity:1;transform:scale(1.06)}}
@keyframes arHeat{from{opacity:.45}to{opacity:1}}
@keyframes arShake{0%,100%{transform:none}15%{transform:translateX(-9px)}35%{transform:translateX(8px)}55%{transform:translateX(-6px)}75%{transform:translateX(4px)}}
@keyframes arFlash{0%{opacity:0}18%{opacity:1}100%{opacity:0}}
@keyframes arRise{0%{transform:translateY(14px) scale(.6);opacity:0}25%{transform:translateY(0) scale(1.15);opacity:1}70%{opacity:1}100%{transform:translateY(-46px) scale(1);opacity:0}}
@keyframes arCall{0%{transform:scale(2.4) rotate(-5deg);opacity:0}22%{transform:scale(.95) rotate(-3deg);opacity:1}32%{transform:scale(1.04) rotate(-3deg)}78%{transform:scale(1) rotate(-3deg);opacity:1}100%{transform:scale(1.15) rotate(-3deg);opacity:0}}
@keyframes arCount{0%{transform:scale(2.8);opacity:0}22%{transform:scale(1);opacity:1}72%{transform:scale(.96);opacity:1}100%{transform:scale(.7);opacity:0}}
@keyframes arRing{from{transform:scale(.55);opacity:.9}to{transform:scale(1.9);opacity:0}}
@keyframes arRays{to{transform:rotate(360deg)}}
@keyframes arQuestion{from{transform:translateX(34px);opacity:0}}
@keyframes arUp{from{transform:translateY(18px);opacity:0}}
@keyframes arShine{0%,62%{transform:translateX(-130%) skewX(-18deg)}100%{transform:translateX(330%) skewX(-18deg)}}
[data-arena="beam-l"]{transform-origin:50% 0;animation:arBeamL 7s ease-in-out infinite alternate}
[data-arena="beam-r"]{transform-origin:50% 0;animation:arBeamR 8.5s ease-in-out infinite alternate}
[data-arena="ember"]{opacity:0;animation:arEmber var(--t) linear var(--d) infinite}
[data-arena="from-left"]{animation:arLeft .62s cubic-bezier(.2,.8,.2,1) backwards}
[data-arena="from-right"]{animation:arRight .62s cubic-bezier(.2,.8,.2,1) backwards}
[data-arena="slam"]{animation:arSlam .6s cubic-bezier(.2,.9,.3,1) .34s backwards}
[data-arena="breathe"]{animation:arBreathe 1.8s ease-in-out infinite alternate}
[data-arena="glow"]{animation:arGlow 1.6s ease-in-out infinite alternate}
[data-arena="heat"]{animation:arHeat 1.1s ease-in-out infinite alternate}
[data-arena="shake"]{animation:arShake .42s linear}
[data-arena="flash"]{opacity:0;animation:arFlash .7s ease-out}
[data-arena="rise"]{opacity:0;animation:arRise .95s ease-out}
[data-arena="call"]{opacity:0;animation:arCall 1.25s ease-out}
[data-arena="count"]{animation:arCount 1s ease-out both}
[data-arena="ring"]{animation:arRing 1s ease-out both}
[data-arena="rays"]{animation:arRays 38s linear infinite}
[data-arena="question"]{animation:arQuestion .26s cubic-bezier(.2,.8,.2,1) backwards}
[data-arena="up"]{animation:arUp .36s cubic-bezier(.2,.8,.2,1) var(--d,0s) backwards}
[data-arena="shine"]{animation:arShine 3.6s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){
  [data-arena]{animation:none!important}
  [data-arena="call"],[data-arena="flash"]{opacity:1}
  [data-arena="shine"]{display:none}
}
`;

let added = false;
export function installArenaCss() {
  if (added || Platform.OS !== 'web' || typeof document === 'undefined') return;
  added = true;
  const tag = document.createElement('style');
  tag.setAttribute('data-grateapex', 'arena');
  tag.textContent = RULES;
  document.head.appendChild(tag);
}
