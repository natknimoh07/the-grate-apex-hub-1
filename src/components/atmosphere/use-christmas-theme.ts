import { CHRISTMAS_THEME } from '@/data/christmas-theme';
import { useLegacyThemePreference } from '@/data/settings';
import { useThemeFamily } from '@/hooks/use-theme';

/** True while the learner is wearing the Christmas theme. */
export function useChristmasTheme() {
  const legacyTheme = useLegacyThemePreference();
  return useThemeFamily() === 'legacy' && legacyTheme === CHRISTMAS_THEME.id;
}
