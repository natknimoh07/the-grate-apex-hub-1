// Bold words in dark themes (owner, 2027-01-01): light text on a dark page makes a heavier
// weight hard to tell apart, so a bold word also gets the theme's highlight colour there.
// Light themes keep bold as it was. Pure, for tests.
import type { ThemeColors } from '@/constants/theme';
import { luminance, parseColor } from '@/data/contrast';

const apart = (a: string, b: string) => {
  const x = parseColor(a);
  const y = parseColor(b);
  return x && y ? Math.hypot(x.r - y.r, x.g - y.g, x.b - y.b) : 0;
};

/** The colour for a bold word, or undefined to leave it the colour of its sentence. */
export function emphasisColor(colors: Pick<ThemeColors, 'text' | 'textSecondary' | 'primaryText' | 'accentText'>): string | undefined {
  if (luminance(colors.text) < 0.4) return undefined; // a light theme
  const clear = (c: string) => Math.min(apart(c, colors.text), apart(c, colors.textSecondary));
  // A theme whose highlight is too close to its text (Obsidian, Gold) borrows a warm gold or a sky blue.
  return [colors.primaryText, colors.accentText, '#FFC857', '#7CC4FF'].find((c) => clear(c) >= 60);
}

/** Lesson text in the Read part (owner, 2027-01-02): dark themes use the same main text colour as feed posts and settings. Light themes keep their softer one. */
export function readingColor(colors: Pick<ThemeColors, 'text' | 'textSecondary'>): string {
  return luminance(colors.text) < 0.4 ? colors.textSecondary : colors.text;
}
