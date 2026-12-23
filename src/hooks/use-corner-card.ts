import { usePathname } from 'expo-router';
import { useWindowDimensions } from 'react-native';

import { useTabBarClearance } from '@/components/floating-tab-bar';
import { isDesktopWidth } from '@/constants/theme';

const FAB_HEIGHT = 46;

// Not over the first-run steps, lessons, quizzes, games, open chats or the full-screen Wrapped.
const HIDDEN_ON = /^\/(login|onboarding|choose-experience|choose-username|suggested|class-selection|privacy|terms|widget|wrapped|live|games\/|learn\/(quiz|lesson|hb-lesson|hb-practice|review|apex|mock-session|chat|tutor|focus)|social\/(battle|message))/;

/** Where a small card at the bottom goes: always clear of the Apex AI button on Study and of the phone's tab bar. */
export function useCornerCard() {
  const pathname = usePathname();
  const desktop = isDesktopWidth(useWindowDimensions().width);
  const clearance = useTabBarClearance();
  const onStudy = pathname === '/learn';
  return {
    desktop,
    hidden: HIDDEN_ON.test(pathname),
    place: desktop
      ? ({ position: 'absolute', right: 24, bottom: onStudy ? 28 + FAB_HEIGHT + 14 : 56, width: 360 } as const)
      : ({ position: 'absolute', left: 12, right: 12, bottom: clearance + (onStudy ? 14 + FAB_HEIGHT + 12 : 14) } as const),
  };
}
