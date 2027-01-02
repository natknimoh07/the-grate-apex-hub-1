// Apex Legacy, redrawn (owner, 2027-01-01: "reduce the blueness … reading lighter on the eyes").
// Same id, name and unlock as the original "dark"; legacy-themes.ts stays word for word.
import type { LegacyThemeDef } from '@/data/legacy-themes';

export const APEX_LEGACY_THEME: LegacyThemeDef = {
  id: 'dark', icon: '🌙', name: 'Dark', desc: 'The classic look, in a calmer navy.', unlock: 0, light: false,
  bg1: '#2446b6', bg2: '#102175', bg3: '#060945', ink: '#f7f8fb', silver: '#c6cceb', dim: '#95a1ce',
  panel: 'rgba(255,255,255,0.055)', panelBrd: 'rgba(255,255,255,0.11)', accent: '#96b5f7', gold: '#fad054',
};
