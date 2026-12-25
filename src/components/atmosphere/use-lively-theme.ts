import { type LivelyScene, livelyScene } from '@/data/lively-themes';
import { useAppearancePreference, useLegacyThemePreference, useLivelyThemesPreference } from '@/data/settings';
import { useThemeFamily } from '@/hooks/use-theme';

/** The moving scene of the theme in use, or null: Plain is chosen, or the theme has no scene. */
export function useLivelyTheme(): LivelyScene | null {
  const lively = useLivelyThemesPreference();
  const family = useThemeFamily();
  const appearance = useAppearancePreference();
  const legacyTheme = useLegacyThemePreference();
  return lively ? livelyScene(family, family === 'newer' ? appearance : legacyTheme) : null;
}
