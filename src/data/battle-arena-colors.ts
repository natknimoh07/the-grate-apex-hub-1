// The battle arena's own colours, the same in every theme (owner, 2026-12-30: "the whole ash stuff"). Light
// Legacy themes used to lend the arena their see-through white cards, which came out grey under its dark edge.
import { Colors, type ThemeColors } from '@/constants/theme';

export const BLUE = '#4EA8FF';
export const RED = '#FF5D54';
export const GOLD = '#FFC63D';
/** A panel over the arena picture: dark enough for white text whatever is behind it. */
export const PANEL = 'rgba(9, 14, 34, 0.86)';
export const PANEL_SOLID = '#0D1430';
export const PANEL_LINE = 'rgba(148, 176, 255, 0.2)';

export const ARENA_COLORS: ThemeColors = {
  ...Colors.dark,
  background: '#04060F',
  surface: PANEL_SOLID,
  surfaceElevated: '#141D42',
  surfaceMuted: '#111A3C',
  surfaceSunken: '#080D20',
  track: '#222C55',
  border: '#2A3769',
  borderStrong: '#3D4E8C',
  divider: '#1B2550',
  text: '#FFFFFF',
  textSecondary: '#C5D2F7',
  textTertiary: '#9FB0E0',
  primary: BLUE,
  primarySubtle: '#12305E',
  primaryBorder: BLUE,
  accent: GOLD,
  accentText: GOLD,
  success: '#3DDC84',
  successText: '#6CEBA5',
  error: '#FF7A73',
  apexBackground: '#080D20',
  apexSurface: PANEL_SOLID,
  apexText: '#FFFFFF',
  apexMuted: '#B4C4F4',
  apexGlow: GOLD,
};
