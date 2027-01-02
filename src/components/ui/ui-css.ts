// The few CSS rules React Native styles cannot express: blur with a solid fallback, entrances and the
// loading shimmer. The browser runs them off the main thread (transform, opacity and backdrop-filter
// only), so they cost no JavaScript while a page scrolls or loads. Added once, from app/_layout.tsx.
import { Platform } from 'react-native';

import { CSS_EASE, MOTION } from '@/constants/motion';
import { Glass } from '@/constants/theme';
import { GLASS_STEPS } from '@/data/glass-rules';

const BLUR = `blur(${Glass.blur}px) saturate(${Glass.saturate}%)`;

export const UI_CSS = `
@supports ((-webkit-backdrop-filter: blur(1px)) or (backdrop-filter: blur(1px))) {
  [data-glass]{-webkit-backdrop-filter:${BLUR};backdrop-filter:${BLUR}}
  ${GLASS_STEPS.map((step) => `[data-glass-tint="${step}"]{opacity:${step / 100}}`).join('\n  ')}
}
@media (prefers-reduced-transparency: reduce) {
  [data-glass]{-webkit-backdrop-filter:none;backdrop-filter:none}
  [data-glass-tint]{opacity:1!important}
}
@keyframes gaEnter{from{opacity:0;transform:translateY(8px)}}
@keyframes gaPop{from{opacity:0;transform:scale(.6)}}
@keyframes gaWipe{from{transform:translateX(-100%)}}
@keyframes gaWipeIn{from{transform:translateX(100%)}}
@keyframes gaShimmer{from{opacity:.5}to{opacity:1}}
[data-enter="rise"]{animation:gaEnter ${MOTION.standard}ms ${CSS_EASE.standard} backwards}
[data-enter="pop"]{animation:gaPop ${MOTION.standard}ms ${CSS_EASE.emphasized} backwards}
[data-enter="wipe"]{animation:gaWipe ${MOTION.special}ms linear backwards}
[data-enter="wipe-in"]{animation:gaWipeIn ${MOTION.special}ms linear backwards}
[data-shimmer]{animation:gaShimmer ${MOTION.special}ms ease-in-out infinite alternate}
@media (prefers-reduced-motion: reduce) {
  [data-enter],[data-shimmer]{animation:none}
}
`;

const ENTRANCES = ['gaEnter', 'gaPop', 'gaWipe', 'gaWipeIn'];

let added = false;
export function installUiCss() {
  if (added || Platform.OS !== 'web' || typeof document === 'undefined') return;
  added = true;
  const tag = document.createElement('style');
  tag.setAttribute('data-grateapex', 'ui');
  tag.textContent = UI_CSS;
  document.head.appendChild(tag);
  // An entrance plays once. Browsers start an animation again whenever something hidden is shown, so
  // going back to a page faded all its content in again from blank (owner, 2026-12-24).
  document.addEventListener('animationend', (event) => {
    if (ENTRANCES.includes(event.animationName) && event.target instanceof HTMLElement) event.target.style.animationName = 'none';
  });
}
