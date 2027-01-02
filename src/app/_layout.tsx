import '@/lib/web-guards';
// Before the router: it takes the phone's Back while a pop-up is open.
import '@/lib/close-on-back';
import { rememberReturnTo, takeReturnTo } from '@/lib/return-to';
import { DarkTheme, DefaultTheme, type Href, ThemeProvider, useRouter, useSegments } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { type ReactNode, useEffect, useState } from 'react';
import { Platform, View } from 'react-native';

import { AchievementWatcher } from '@/components/achievements/achievement-watcher';
import { CelebrationPopup } from '@/components/celebration-popup';
import { AnimatedSplashOverlay } from '@/components/animated-icon';
import AppTabs from '@/components/app-tabs';
import { AppUpdateWatcher } from '@/components/app-update-watcher';
import { ProfileCardHost } from '@/components/social/profile-card';
import { LeaguePromotionWatcher } from '@/components/league-promotion';
import { LaunchCard } from '@/components/launch-card';
import { NotificationPrompt } from '@/components/notification-prompt';
import { CoinGainFloat } from '@/components/coin-gain-float';
import { CoinGiftSync } from '@/components/coin-gift-sync';
import { ExperienceSync } from '@/components/experience/experience-sync';
import { LearningSync } from '@/components/learning/learning-sync';
import { DeviceNotificationBridge } from '@/components/notifications';
import { BattleInvitePopup } from '@/components/social/battle-invite-popup';
import { PageTitle } from '@/components/page-title';
import { EXPERIENCES_ENABLED, heldExperience, isExperienceSkippedInMemory, loadExperienceSkipped, needsExperience, saveHeldExperience } from '@/data/experience';
import { needsOnboarding, saveHeldSignUpConsent, useOnboardingState } from '@/data/onboarding';
import { syncProfileWithCloud } from '@/data/user';
import { usePageZoomPreference } from '@/data/settings';
import { applyWebZoom } from '@/lib/web-zoom';
import { readClassSelection } from '@/data/class-curriculum';
import { AuthProvider, useAuth } from '@/hooks/use-auth';
import { useIsClient } from '@/hooks/use-is-client';
import { needsUsername } from '@/lib/login-identifier';
import { findMyUsername } from '@/lib/my-username';
import { auth } from '@/lib/firebase';
import { useResolvedColorScheme, useTheme } from '@/hooks/use-theme';
import { loadWebFonts } from '@/lib/web-fonts';
import { routes } from '@/lib/routes';
import { initAnalytics } from '@/lib/analytics';
import { startAppGlow } from '@/hooks/use-app-glow';
import { warmPagesSoon } from '@/lib/warm-pages';
import { installPageLoadWatch } from '@/lib/page-loads';
import { PageLoadingNotice } from '@/components/page-loading-notice';
import { installWebScrolling } from '@/lib/web-scrolling';
import { installUiCss } from '@/components/ui/ui-css';
import { installCrashReporting } from '@/lib/crash-report';
import { useHomeUnderneath } from '@/lib/home-underneath';
import { FirstTimeTips } from '@/components/first-time-tips';
import { QuickFind } from '@/components/quick-find';
import { BoostOffer } from '@/components/boost-offer';
import { RewardMoments } from '@/components/reward-moments';
import { FeatureUseWatcher } from '@/components/feature-use-watcher';

// A page script that is slow or stalls is retried and shown as "Opening…" (lib/page-loads.ts).
// Installed before any page is opened.
installPageLoadWatch();
// Glass, entrances and the loading shimmer (components/ui/ui-css.ts).
installUiCss();

SplashScreen.preventAutoHideAsync();

// Returns true if the current URL contains a password-recovery
// token (e.g. "?type=recovery" or "#type=recovery").  These params are
// set by the password-reset link and are read at
// module load time in login.tsx.  We check here so the guard never
// bounces the user away from /login while a recovery is in progress.
function isRecoveryUrl(): boolean {
  if (typeof window === 'undefined') return false;
  const combined = `${window.location.search}&${window.location.hash}`;
  const params = new URLSearchParams(combined.replace(/[?#]/g, '&'));
  return params.get('type') === 'recovery';
}

// Inner component: must be a child of AuthProvider so it can call useAuth().
// Runs the auth guard and renders nothing extra — all children pass through.
function AppGuard({ children }: { children: ReactNode }) {
  const { session, loading } = useAuth();
  const segments = useSegments();
  const router = useRouter();
  const onboarding = useOnboardingState();
  const [experienceSkipState, setExperienceSkipState] = useState<{ uid: string; skipped: boolean } | null>(null);

  useEffect(() => {
    const uid = session?.user.profileLoaded ? session.user.id : null;
    if (!uid) {
      setExperienceSkipState(null);
      return;
    }
    let live = true;
    void loadExperienceSkipped(uid).then((skipped) => {
      if (live) setExperienceSkipState({ uid, skipped });
    });
    return () => { live = false; };
  }, [session?.user.id, session?.user.profileLoaded]);

  // Once a new account has a username (and so a users document): save a Terms
  // tick given before "Continue with Google", and read the name again (the
  // first read happens as the login is created, before the profile exists).
  const accountReady = !!session && session.user.profileLoaded && !needsUsername(session.user.profile?.username);
  const accountUid = session?.user.id;
  useEffect(() => {
    if (!accountReady) return;
    void saveHeldExperience().catch(() => undefined);
    void saveHeldSignUpConsent();
    void syncProfileWithCloud();
  }, [accountReady, accountUid]);

  useEffect(() => {
    // Don't redirect until the session state is known.
    if (loading) return;

    // Determine whether the user is currently on the /login route.
    // useSegments() returns an array like ['login'] or ['index'] etc.
    const onLoginScreen = segments[0] === 'login';
    const onOnboarding = (segments[0] as string) === 'onboarding';

    // Privacy policy and terms are public (Google and visitors must be able
    // to read them without an account). So is a shared team video (/watch).
    const first = segments[0] as string;
    if (first === 'privacy' || first === 'terms' || first === 'watch') return;

    if (!session) {
      // Unauthenticated: push to /login unless already there.
      if (!onLoginScreen) {
        // A shared question or quiz link opens after signing in (lib/return-to.ts).
        rememberReturnTo();
        router.replace('/login');
      }
      return;
    }

    // Authenticated on a password-recovery link: stay to set the password.
    if (onLoginScreen && isRecoveryUrl()) return;

    // Nothing below is decided until the account itself has been read (never from
    // a half-loaded profile, or while offline).
    if (!session.user.profileLoaded) return;

    // A new learner's first steps, in this order (owner's request, 2026-10-18):
    // 1. offer the interface chooser while EXPERIENCES_ENABLED is on. A learner
    //    can skip it and use the default on this device; a selection made before
    //    the account has a username is held until the username exists.
    const onChooseExperience = first === 'choose-experience';
    if (needsExperience(session.user.profile, session.user.profileLoaded) && !heldExperience()) {
      // Let the chooser's device-only "use the default" choice stand across launches.
      // Wait for that local setting to load before redirecting, to avoid a flash back
      // to the chooser on startup.
      const skipLoaded = experienceSkipState?.uid === session.user.id;
      const skipped = (skipLoaded && experienceSkipState.skipped) || isExperienceSkippedInMemory(session.user.id);
      if (!skipLoaded && !skipped) return;
      if (!skipped) {
        if (!onChooseExperience) router.replace('/choose-experience' as Href);
        return;
      }
    }
    if (onChooseExperience && !EXPERIENCES_ENABLED) {
      router.replace('/');
      return;
    }

    // 2. a username in the shared format (new Google accounts, and early new-app
    //    accounts whose "username" was a full name). Only once the profile was
    //    actually read — never because it couldn't be loaded.
    const onChooseUsername = first === 'choose-username';
    if (session.user.profileLoaded && needsUsername(session.user.profile?.username)) {
      // A read holding only the start-up fields once sent signed-in learners here (owner,
      // 2026-11-05). Ask the database, the server and the device copy first: if any has the
      // name, use-auth.tsx shows it and the learner stays where they are.
      if (!onChooseUsername) {
        const uid = session.user.id;
        void findMyUsername(uid).then((name) => {
          if (!name && auth.currentUser?.uid === uid) router.replace('/choose-username' as Href);
        });
      }
      return;
    }
    if (onChooseUsername) {
      router.replace('/');
      return;
    }

    // 3. the introduction (below), then the class.

    // Wait for the saved introduction state (read from the device).
    if (!onboarding.ready) return;

    // A new account's first visit: the interactive introduction first.
    // (Finished or skipped, it never comes back unless replayed.)
    if (needsOnboarding(session.user, onboarding.records)) {
      if (!onOnboarding) router.replace('/onboarding' as Href);
      return;
    }

    const onClassSelection = first === 'class-selection';
    const classSelection = readClassSelection(session.user.user_metadata);
    if (!classSelection) {
      // Only once the account was actually read: a profile that failed to load
      // (offline blip) has no class in it, and must not send the learner to the
      // class page (which then sends them to Study).
      if (!session.user.profileLoaded) return;
      // Right after the introduction a new learner sees "Suggested for you" first;
      // its Continue button leads on to the class.
      if (!onClassSelection && first !== 'suggested') router.replace('/class-selection' as Href);
      return;
    }
    if (onClassSelection) {
      router.replace(routes.learnEnvironment(classSelection));
      return;
    }
    // Fully set up: open a shared link that was waiting for the sign-in.
    const waiting = takeReturnTo();
    if (waiting) {
      router.replace(waiting as Href);
      return;
    }

    // Authenticated on /login: send them to the app home.
    if (onLoginScreen) {
      router.replace('/');
    }
  }, [session, loading, segments, router, onboarding, experienceSkipState]);

  return <>{children}</>;
}

export default function TabLayout() {
  const [appShellReady, setAppShellReady] = useState(false);
  const isClient = useIsClient();
  const pageZoom = usePageZoomPreference();
  useHomeUnderneath();

  // Web: fetch the display font once the app is running (never blocks paint),
  // and start usage analytics (lib/analytics.ts).
  useEffect(() => {
    // The app is running: the start-up screen's "still loading?" note is no longer needed (+html.tsx).
    if (Platform.OS === 'web') (window as Window & { __grateapexBooted?: () => void }).__grateapexBooted?.();
    loadWebFonts();
    initAnalytics();
    // Get the most-used pages ready in idle time, so a tap opens them at once (lib/warm-pages.ts).
    warmPagesSoon();
    startAppGlow();
    installWebScrolling();
    installCrashReporting();
  }, []);

  // App zoom (web): the page is zoomed and React Native's window size matches it (lib/web-zoom.ts).
  // Font size is applied by every Text itself (components/ui/text.tsx).
  useEffect(() => {
    if (Platform.OS === 'web') applyWebZoom(pageZoom);
  }, [pageZoom]);

  useEffect(() => {
    if (!isClient) return;
    const timer = setTimeout(() => setAppShellReady(true), 0);
    return () => clearTimeout(timer);
  }, [isClient]);

  // Light / Dark from Settings ("System" follows the device).
  const scheme = useResolvedColorScheme();
  const colors = useTheme();
  const base = scheme === 'dark' || scheme === 'classicdark' ? DarkTheme : DefaultTheme;

  // Navigation background matches GRATEAPEX surfaces, so no white
  // flashes appear behind screens in dark mode.
  const navigationTheme = {
    ...base,
    colors: {
      ...base.colors,
      primary: colors.primary,
      background: colors.background,
      card: colors.surface,
      text: colors.text,
      border: colors.border,
    },
  };

  return (
    <AuthProvider>
      <ThemeProvider value={navigationTheme}>
        {/* Dark icons only on the white Light theme */}
        <StatusBar style={scheme === 'light' ? 'dark' : 'light'} />
        <AnimatedSplashOverlay appReady={appShellReady} />
        <View onLayout={() => setAppShellReady(true)} style={{ flex: 1 }}>
          {isClient ? (
            <AppGuard>
              <ExperienceSync />
              <AppTabs />
              <LearningSync />
              <CoinGiftSync />
              <CoinGainFloat />
              <AppUpdateWatcher />
              <PageLoadingNotice />
              <ProfileCardHost />
              <LeaguePromotionWatcher />
              <LaunchCard />
              <NotificationPrompt />
              <FirstTimeTips />
              <FeatureUseWatcher />
              <QuickFind />
              <AchievementWatcher />
              <DeviceNotificationBridge />
              <BattleInvitePopup />
              <CelebrationPopup />
              <RewardMoments />
              <BoostOffer />
            </AppGuard>
          ) : (
            // Pre-rendered web HTML: just the shell and the page title, so
            // the first browser render matches it exactly (see useIsClient).
            <PageTitle />
          )}
        </View>
      </ThemeProvider>
    </AuthProvider>
  );
}
