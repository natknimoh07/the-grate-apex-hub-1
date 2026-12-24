// The "liquid glass" used on floating layers (components/ui/glass.tsx): how much of the theme's own
// colour the glass keeps, so its text always reads. Pure; tests/glass-and-fab.test.mjs checks every theme.
import type { ThemeColors } from '@/constants/theme';
import { composite, contrastRatio } from '@/data/contrast';
import { withAlpha } from '@/data/experience-style';

/** Percent of solid colour, clearest first. 100 is a solid surface. Each has a rule in components/ui/ui-css.ts. */
export const GLASS_STEPS = [68, 76, 84, 90, 95, 100] as const;
export type GlassStep = (typeof GLASS_STEPS)[number];
export type GlassTint = { color: string; step: GlassStep };

// The worst a page can put behind the glass: a white lecture figure, or black.
const BEHIND = ['#ffffff', '#000000'] as const;
const TEXT_CONTRAST = 4.5; // WCAG AA

/** The colour actually seen when `color` at `step` percent lies over `behind`. */
export const throughGlass = (color: string, step: number, behind: string) => composite(withAlpha(color, step / 100), behind);

/** The clearest glass on which every one of `inks` still reads at WCAG AA, whatever is behind it. */
export function glassTint(colors: Pick<ThemeColors, 'surfaceElevated' | 'background'>, inks: readonly string[]): GlassTint {
  const color = composite(colors.surfaceElevated, colors.background);
  const step = GLASS_STEPS.find((candidate) =>
    BEHIND.every((behind) => inks.every((ink) => contrastRatio(ink, throughGlass(color, candidate, behind)) >= TEXT_CONTRAST))
  );
  return { color, step: step ?? 100 };
}
