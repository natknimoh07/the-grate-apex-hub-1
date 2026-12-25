import { ChristmasAtmosphere } from '@/components/atmosphere/christmas-atmosphere';

// The Christmas theme outside the browser: its colours over the quiet seasonal drawing.
// The website, and so the Android app, draws the full scene (christmas-scene.web.tsx).

export function ChristmasPage(_props: { glass?: boolean }) {
  return <ChristmasAtmosphere />;
}

export function ChristmasFeedScene() {
  return null;
}

export function ChristmasFeedSpace() {
  return null;
}
