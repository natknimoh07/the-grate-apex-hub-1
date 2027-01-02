import Tabs from 'expo-router/js-tabs';
import { Freeze } from 'react-freeze';
import { CrashBoundary } from '@/components/crash-boundary';
import { type ReactNode, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { type Href, router, useGlobalSearchParams, useIsFocused, useSegments } from 'expo-router';
import { StyleSheet, useWindowDimensions, View } from 'react-native';

import { Atmosphere } from '@/components/atmosphere/atmosphere';
import { OnlinePresenceSync } from '@/components/online-presence-sync';
import { useAtmosphereMood } from '@/components/atmosphere/config';
import { COLLAPSED_WIDTH, DesktopSidebar } from '@/components/desktop-sidebar';
import { LegacyBackground } from '@/components/experience/legacy-background';
import { LEGACY_DESKTOP_MIN, LegacyFloatingBar, LegacySidebar, useOriginalAutoHide } from '@/components/experience/legacy-navigation';
import { FloatingTabBar } from '@/components/floating-tab-bar';
import { hidesBottomBar, isSetupRoute, NAV_ITEMS } from '@/components/nav-items';
import { PageTitle } from '@/components/page-title';
import { webStyle } from '@/components/ui/web';
import { CSS_EASE, cssTransition, MOTION } from '@/constants/motion';
import { DESKTOP_BREAKPOINT } from '@/constants/theme';
import { SidePanelHost } from '@/components/side-panel';
import { SidebarResizeHandle, useSidebarWidth } from '@/components/sidebar-resize';
import { useTabBarLocked } from '@/components/tab-bar-visibility';
import { MenuLogoCard } from '@/components/menu-logo-card';
import { setRailRoom, setSideMenuRoom } from '@/components/side-panel-store';
import { useTabBarMode, useSidebarOpen } from '@/data/navigation-settings';
import { useExperience } from '@/hooks/use-experience';
import { pageHistoryRouter } from '@/lib/page-history';

/**
 * Web navigation shell.
 *
 *   atmosphere (page light) → rail or floating bar → screens → signature
 *
 * Desktop: the five destinations live in a left rail (docked, or floating
 * with auto-hide). Narrow windows: the floating bottom bar, like the phone
 * app. Destinations, order and hidden routes are identical to the native
 * shell, so the five-tab identity is preserved on every platform.
 */
const NAV_PATHS = Object.fromEntries(NAV_ITEMS.map((item) => [item.route, item.path]));

/**
 * Every page is a tab screen and visited ones stay mounted, so after a study session dozens of
 * hidden pages kept re-rendering on every XP / history / progress update and the whole app slowed
 * down (owner, 2026-12-05). A page that is not the focused one is frozen: it keeps its state but
 * does not render until it is shown again. Focus comes from the navigator itself, so an odd URL can
 * never leave the visible page frozen. (react-native-screens does not freeze on the web.)
 */
function FreezeWhenBlurred({ children }: { children: ReactNode }) {
  const focused = useIsFocused();
  const page = useRef<View>(null);
  // Not at once: a popup that closes and opens another page in the same tap ("Send challenge") needs
  // its closing moment first. Frozen before that, it stayed on top of the new page.
  const [left, setLeft] = useState(!focused);
  useEffect(() => {
    if (focused) return;
    const timer = setTimeout(() => setLeft(true), FREEZE_AFTER_MS);
    return () => {
      clearTimeout(timer);
      setLeft(false);
    };
  }, [focused]);
  // A page that comes on screen slides up a little: one short browser animation of transform only
  // (no JavaScript per frame, no re-render), and none with reduced motion. It never fades in: pages
  // have no background of their own, so a see-through page showed the one before it, or a blank frame.
  // A layout effect, so it starts with the page's first frame.
  useLayoutEffect(() => {
    if (!focused || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return;
    (page.current as unknown as HTMLElement | null)?.animate?.(PAGE_ENTER, { duration: MOTION.standard, easing: CSS_EASE.standard });
  }, [focused]);
  return (
    <View ref={page} style={[styles.page, !focused && styles.left]}>
      <Freeze freeze={!focused && left}>
        <CrashBoundary>{children}</CrashBoundary>
      </Freeze>
    </View>
  );
}

/** Longer than a popup takes to close (components/ui/sheet.tsx). */
const FREEZE_AFTER_MS = MOTION.standard + 250;
const PAGE_ENTER = [{ transform: 'translateY(6px)' }, { transform: 'none' }];

export default function AppTabs() {
  const segments = useSegments();
  const { width } = useWindowDimensions();
  const mode = useTabBarMode();
  const mood = useAtmosphereMood();
  const experience = useExperience();
  const originals = experience === 'originals';
  const originalAutoHide = useOriginalAutoHide();
  const barLocked = useTabBarLocked(); // the atlas in full screen: no bottom bar over it

  // Unauthenticated screens must not show the authenticated navigation.
  const isAuthRoute = ['login', 'onboarding', 'privacy', 'terms', 'watch'].includes(segments[0] as string);
  const params = useGlobalSearchParams<{ friend?: string; group?: string }>();
  const inChat = segments.join('/') === 'social/message' && Boolean(params.friend || params.group);
  const isWidgetRoute = segments[0] === 'widget';
  const isMockSession = segments.join('/') === 'learn/mock-session';
  // The Originals keeps the original app's desktop width for its sidebar.
  const isDesktop = width >= (originals ? LEGACY_DESKTOP_MIN : DESKTOP_BREAKPOINT);
  // First-run setup pages show no navigation at all; quizzes keep the desktop rail
  // (it sits beside the page) but drop the bottom bar that would cover the answers.
  const useRail = !isAuthRoute && !isWidgetRoute && !isMockSession && !isSetupRoute(segments) && isDesktop;
  const noBottomBar = hidesBottomBar(segments);
  // A game fills the page with its own frame, so the pointer never reaches the page's left
  // edge and an auto-hiding sidebar could never come back: while a game is open it stays docked.
  const onGame = segments[0] === 'games' && Boolean((segments as string[])[1]); // a game, not the Games list
  const docked = useRail && (mode === 'alwaysVisible' || onGame) && !originals;
  // "Always visible" has a button that keeps the full menu open beside the page, or slim until the
  // pointer is on it. OrigiNate starts slim and Legacy full, as they were.
  const canStayOpen = mode === 'alwaysVisible';
  const sidebarOpen = useSidebarOpen(originals);
  const menuWidth = useSidebarWidth();
  const menuRoom = docked && canStayOpen && sidebarOpen ? menuWidth : docked ? COLLAPSED_WIDTH : 0;
  const extraRoom = Math.max(0, menuRoom - COLLAPSED_WIDTH);
  useLayoutEffect(() => { setSideMenuRoom(extraRoom); }, [extraRoom]);
  // Only the slim menu is see-through; a menu kept open has a surface of its own.
  const railRoom = useRail && !originals && menuRoom === COLLAPSED_WIDTH ? COLLAPSED_WIDTH : 0;
  useLayoutEffect(() => { setRailRoom(railRoom); }, [railRoom]);

  return (
    <View style={styles.shell}>
      <OnlinePresenceSync />
      {/* Keeps the document title correct on every route. */}
      <PageTitle />
      {/* Originate: the atmosphere. The Originals and Hybrid: the original
          app's gradient background (see experience/legacy-background). */}
      {experience === 'originate' ? <Atmosphere mood={mood} /> : <LegacyBackground lively={mood === 'lively' || mood === 'expressive'} />}

      {useRail && !originals ? <DesktopSidebar docked={docked} canStayOpen={canStayOpen} /> : null}

      <View style={[styles.content, originals && styles.row, { paddingLeft: menuRoom }]}>
        {/* The original app's sidebar takes its own space beside the page. */}
        {useRail && originals ? <LegacySidebar onNavigate={(route) => router.navigate(NAV_PATHS[route] as Href)} /> : null}
        {useRail && originals && !originalAutoHide && sidebarOpen ? <SidebarResizeHandle fallback={250} /> : null}
        <View style={[styles.tabs, styles.row]}>
        <View style={styles.tabs}>
        {/* Only where the logo really does it: a laptop or tablet with the menu always visible. */}
        {useRail && canStayOpen && (originals ? !originalAutoHide : docked) ? <MenuLogoCard /> : null}
        {/* The navigator clips its pages, so it starts at the window's left edge, behind the slim
            menu, and each page is given the same room back (scene's paddingLeft). */}
        <View style={[styles.tabs, { marginLeft: -railRoom }]}>
        <Tabs
          // One entry per visit, in step with the browser's Back (lib/page-history.ts).
          backBehavior="fullHistory"
          UNSTABLE_router={pageHistoryRouter}
          // Each page has its own crash screen (components/crash-boundary.tsx); the navigation stays.
          screenLayout={({ children }) => <FreezeWhenBlurred>{children}</FreezeWhenBlurred>}
          tabBar={({ navigation }) =>
            useRail || isAuthRoute || isWidgetRoute || inChat || barLocked || noBottomBar ? null : originals ? (
              <LegacyFloatingBar onNavigate={(route) => navigation.navigate(route as never)} />
            ) : (
              <FloatingTabBar onNavigate={(route) => navigation.navigate(route as never)} />
            )
          }
          screenOptions={{
            headerShown: false,
            lazy: true,
            freezeOnBlur: true,
            // Screens are transparent so the atmosphere shows through.
            sceneStyle: [styles.scene, { paddingLeft: railRoom }],
            // Web tab transitions are JavaScript-driven; skip the fade so it
            // cannot compete with page rendering or delay a tap response.
            animation: 'none',
          }}
        >
          {NAV_ITEMS.map((item) => (
            <Tabs.Screen key={item.route} name={item.route} options={{ title: item.label, tabBarAccessibilityLabel: item.accessibilityLabel }} />
          ))}

          {/* Hidden routes used for navigation */}
          <Tabs.Screen name="progress" options={{ href: null }} />
          <Tabs.Screen name="settings" options={{ href: null }} />
          <Tabs.Screen name="login" options={{ href: null }} />
          <Tabs.Screen name="onboarding" options={{ href: null }} />
          <Tabs.Screen name="choose-username" options={{ href: null }} />
          <Tabs.Screen name="achievements" options={{ href: null }} />
          <Tabs.Screen name="wrapped" options={{ href: null }} />
          <Tabs.Screen name="choose-experience" options={{ href: null }} />
          <Tabs.Screen name="privacy" options={{ href: null }} />
          <Tabs.Screen name="terms" options={{ href: null }} />
          <Tabs.Screen name="watch" options={{ href: null }} />
          <Tabs.Screen name="widget" options={{ href: null }} />
          <Tabs.Screen name="social/friends" options={{ href: null }} />
          <Tabs.Screen name="social/person" options={{ href: null }} />
          <Tabs.Screen name="suggested" options={{ href: null }} />
          <Tabs.Screen name="social/battle" options={{ href: null }} />
          <Tabs.Screen name="social/new-battle" options={{ href: null }} />
          <Tabs.Screen name="learn/high-yield" options={{ href: null }} />
          <Tabs.Screen name="learn/hb-course" options={{ href: null }} />
          <Tabs.Screen name="learn/sign-language" options={{ href: null }} />
          <Tabs.Screen name="learn/sign-lesson" options={{ href: null }} />
          <Tabs.Screen name="learn/lesson-videos" options={{ href: null }} />
          <Tabs.Screen name="learn/hb-lesson" options={{ href: null }} />
          <Tabs.Screen name="learn/hb-practice" options={{ href: null }} />
          <Tabs.Screen name="explore/discovery" options={{ href: null }} />
          <Tabs.Screen name="explore/videos" options={{ href: null }} />
          <Tabs.Screen name="explore/watch" options={{ href: null }} />
          <Tabs.Screen name="games/index" options={{ href: null }} />
          <Tabs.Screen name="games/med-term-scramble" options={{ href: null }} />
          <Tabs.Screen name="games/golden-hour" options={{ href: null }} />
          <Tabs.Screen name="games/pathway-lab" options={{ href: null }} />
          <Tabs.Screen name="learn/anatomy" options={{ href: null }} />
          <Tabs.Screen name="learn/biochemistry" options={{ href: null }} />
          <Tabs.Screen name="learn/physiology" options={{ href: null }} />
          <Tabs.Screen name="learn/readiness" options={{ href: null }} />
          <Tabs.Screen name="learn/question-stats" options={{ href: null }} />
          <Tabs.Screen name="learn/ai-challenges" options={{ href: null }} />
          <Tabs.Screen name="learn/course" options={{ href: null }} />
          <Tabs.Screen name="learn/fatty-acid-biosynthesis" options={{ href: null }} />
          <Tabs.Screen name="learn/lesson" options={{ href: null }} />
          <Tabs.Screen name="learn/quiz" options={{ href: null }} />
          <Tabs.Screen name="learn/results" options={{ href: null }} />
          <Tabs.Screen name="learn/topic" options={{ href: null }} />
          <Tabs.Screen name="learn/review" options={{ href: null }} />
          <Tabs.Screen name="learn/apex" options={{ href: null }} />
          <Tabs.Screen name="learn/flashcards" options={{ href: null }} />
          <Tabs.Screen name="learn/tutor" options={{ href: null }} />
          <Tabs.Screen name="learn/chat" options={{ href: null }} />
          <Tabs.Screen name="learn/notes" options={{ href: null }} />
          <Tabs.Screen name="learn/written" options={{ href: null }} />
        </Tabs>
        </View>
        </View>
        {/* Ask AI (and any other docked panel) on the right, like Ask Gemini in Chrome. */}
        {isAuthRoute || isWidgetRoute ? null : <SidePanelHost />}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  shell: { flex: 1, overflow: 'hidden' },
  page: { flex: 1, minWidth: 0 },
  // Out of sight the moment it is left, though it freezes a little later (FREEZE_AFTER_MS). Popups are
  // drawn outside the page, so they still close properly. See-through as well: a part that sets its own
  // visibility (floating-back.tsx) would still show in a page that is only hidden.
  left: { opacity: 0, ...webStyle({ visibility: 'hidden' }) },
  content: { flex: 1, zIndex: 1, ...webStyle(cssTransition('padding-left', MOTION.standard)) },
  scene: { backgroundColor: 'transparent' },
  row: { flexDirection: 'row' },
  // minWidth 0: the page shrinks to make room for a docked side panel (Ask AI) instead of being pushed over.
  tabs: { flex: 1, minWidth: 0 },
});
