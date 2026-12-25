import type { LivelyScene } from '@/data/lively-themes';

// Lively themes outside the browser: the theme's colours only. The website, and so the Android app,
// draws the moving scene (lively-scene.web.tsx).

export function LivelyFeedScene(_props: { scene: LivelyScene }) {
  return null;
}

export function LivelyFeedSpace(_props: { scene: LivelyScene }) {
  return null;
}

export function LivelyPage(_props: { scene: LivelyScene; glass?: boolean }) {
  return null;
}
