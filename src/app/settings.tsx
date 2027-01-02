import { ANDROID_APK_SIZE, ANDROID_APK_URL, connectAndroidWidget, inAndroidApp } from '@/lib/android-app';
import { LIVE_SITE, LIVE_SITE_LABEL } from '@/lib/live-site';
import { Href, router, useLocalSearchParams } from 'expo-router';

import { EXPERIENCE_INFO, EXPERIENCES_ENABLED, isExperience } from '@/data/experience';
import { createContext, type ReactNode, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { Linking, Platform, Share, StyleSheet, Switch, useWindowDimensions, View } from 'react-native';
import { Text, TextInput } from '@/components/ui/text';

import { ATMOSPHERE } from '@/components/atmosphere/config';
import { useOriginalAutoHide } from '@/components/experience/legacy-navigation';
import { useIsAdmin, useThemeLocks } from '@/components/experience/experience-sync';
import { BackLink } from '@/components/learning/nav-bits';
import { AppUpdatesRow } from '@/components/app-update-watcher';
import { OfflineStudyCard } from '@/components/offline-study-card';
import { BlockedPeople } from '@/components/social/blocked-people';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { Sheet } from '@/components/ui/sheet';
import { PageHeader, Screen } from '@/components/ui/screen';
import { webStyle } from '@/components/ui/web';
import { cssTransition, MOTION } from '@/constants/motion';
import { isDesktopWidth, Radius, Type, type ThemeColors } from '@/constants/theme';
import { setTabBarMode, type TabBarMode, useTabBarMode } from '@/data/navigation-settings';
import {
  type AppearancePreference,
  type FontSizePreference,
  setPageZoomPreference,
  chooseLegacyTheme,
  chooseNewerTheme,
  setLivelyThemesPreference,
  useLivelyThemesPreference,
  useLegacyThemePreference,
  setPushNotificationsPreference,
  setAnswerBouncePreference,
  setNotificationPreference,
  usePageZoomPreference,
  useAppearancePreference,
  usePushNotificationsPreference,
  useStreakReminderHour,
  useReminderLimits,
  setReminderLimits,
  setStreakReminderHour,
  useAnswerBouncePreference,
  useNotificationPreferences,
  setFontSizePreference,
  useFontSizePreference,
  usePrivacyPreferences,
  setPrivacyPreference,
  syncSettingsFromAccount,
  type NotificationCategory,
  setEasyReading,
  useEasyReading,
} from '@/data/settings';
import { keepEasyReading } from '@/data/easy-reading';
import { SETTINGS_GROUPS, SETTINGS_SECTIONS } from '@/data/settings-sections';
import { setCardsOff, useCardsOff } from '@/data/feature-cards';
import { normalise } from '@/data/find-rules';
import { usePagePart } from '@/hooks/use-page-part';
import { setDisplayName, useDisplayName } from '@/data/user';
import { ABOUT_US } from '@/data/about';
import { CHRISTMAS_ART, CHRISTMAS_THEME } from '@/data/christmas-theme';
import { livelyArt, livelyScene } from '@/data/lively-themes';
import { EXPLORE_TEAM } from '@/data/explore';
import { grantPowerup } from '@/data/learning/powerups';
import { dayKey } from '@/data/learning/time';
import { resetAllLearningProgress, useProgress } from '@/data/progress';
import { legacyLevel, legacyThemeById } from '@/data/legacy-theme-colors';
import { THEME_CATALOG, themeLockText } from '@/data/theme-catalog';
import { legacyColorsOf } from '@/data/legacy-themes';
import { useAuth } from '@/hooks/use-auth';
import { useExperience } from '@/hooks/use-experience';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { themeColorsFor, useTheme, useThemedStyles, useThemeFamily } from '@/hooks/use-theme';
import { legacyAtmosphere, paletteGradient } from '@/data/theme-portrayal';
import { deleteConfirmationFor, deleteMyAccount, FULL_ACCOUNT_DELETION } from '@/lib/account';
import { updateCurrentProfile } from '@/lib/profiles';
import { routes } from '@/lib/routes';
import { signOut } from 'firebase/auth';
import { isInstalledPwa, signInWithGoogle } from '@/lib/google-auth';
import { auth } from '@/lib/firebase';
import { enableDeviceNotifications } from '@/lib/device-notifications';
import { registerWebPush, sendTestPush, unregisterWebPush } from '@/lib/web-push';
import { friendlyError } from '@/lib/errors';
import { setFeedbackPref, useFeedbackPrefs } from '@/lib/feedback';

const HOME_HREF = '/' as Href;
const formatHour = (hour: number) => `${hour % 12 === 0 ? 12 : hour % 12}:00 ${hour < 12 ? 'AM' : 'PM'}`;
type ThemeSwatchScheme = Exclude<AppearancePreference, 'system'>;

const navigationOptions: { value: TabBarMode; label: string; description: string }[] = [
  {
    value: 'autoHide',
    label: 'Auto-hide',
    description: 'Hides while you scroll down. On laptops it waits at the left edge.',
  },
  {
    value: 'alwaysVisible',
    label: 'Always visible',
    description: 'Keep the menu on screen. On laptops, tap the logo to keep it fully open or slim.',
  },
];

const MAX_NAME_LENGTH = 30;
const notificationOptions: { key: NotificationCategory; label: string; description: string }[] = [
  { key: 'friendActivity', label: 'Friend activity', description: 'Learning milestones from friends.' },
  { key: 'friendRequests', label: 'Friend requests', description: 'Requests to connect with classmates.' },
  { key: 'messages', label: 'Messages', description: 'New direct messages.' },
  { key: 'groupActivity', label: 'Group activity', description: 'Invitations and study group discussions.' },
  { key: 'studyReminders', label: 'Study reminders', description: 'Reminders for your planned study time.' },
  { key: 'learningReminders', label: 'Learning reminders', description: 'Lessons and reviews you planned to complete.' },
  { key: 'dailyTenReminders', label: 'Daily 10 reminder', description: 'Morning: have you done your Daily 10? Skipped once it is done.' },
  { key: 'reviewReminders', label: 'Spaced review reminder', description: 'Midday: when topics are due for review. Skipped once you have reviewed.' },
  { key: 'weakestReminders', label: 'Weakest 20 reminder', description: 'Afternoons: the questions you miss most.' },
  { key: 'stampReminders', label: 'Stamp a friend reminder', description: 'Evening: stamp a friend to keep your stamp streak and earn XP.' },
  { key: 'goalReminders', label: 'Goal reminders', description: 'Progress toward your personal goals.' },
  { key: 'streakReminders', label: 'Streak reminders', description: 'A reminder in the evening when your learning streak is at risk.' },
  { key: 'announcements', label: 'Announcements', description: 'Platform news and feature updates.' },
  { key: 'newPosts', label: 'New posts', description: 'When a friend, or anyone posting for everyone, shares something on the feed.' },
  { key: 'socialEngagement', label: 'Social engagement', description: 'Reactions and replies to your posts.' },
  { key: 'battles', label: 'Battles', description: 'Challenges from friends and how your battles ended.' },
  { key: 'league', label: 'League', description: 'Your weekly league standing and promotions.' },
  { key: 'weeklySummary', label: 'Weekly summary', description: 'A Sunday message with your week’s XP, questions answered and streak.' },
];

// Settings are grouped into collapsible sections and opened from the gear
// on Home, the rail and Profile.
const SECTION_IDS = ['', ...SETTINGS_SECTIONS.map((section) => section.id)];

export default function SettingsScreen() {
  // One section is open at a time; /settings?section=<id> opens one directly.
  const [openId, setOpenId] = usePagePart('section', SECTION_IDS, '');
  const [filter, setFilter] = useState('');
  const cardsOff = useCardsOff();
  const view = useMemo<SettingsViewState>(() => {
    const typed = normalise(filter).split(' ').filter(Boolean);
    const matches = SETTINGS_SECTIONS.filter((section) => {
      const text = ` ${normalise(`${section.title} ${section.detail} ${section.words}`)}`;
      return (section.id !== 'interface' || EXPERIENCES_ENABLED) && typed.every((word) => text.includes(` ${word}`));
    });
    return { openId, toggle: (id) => setOpenId(id === openId ? '' : id), shown: new Set(matches.map((section) => section.id)) };
  }, [filter, openId, setOpenId]);
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const { width } = useWindowDimensions();
  const desktop = isDesktopWidth(width);
  const experience = useExperience();
  const originalAutoHide = useOriginalAutoHide();
  const pageZoom = usePageZoomPreference();
  const fontSize = useFontSizePreference();
  const privacy = usePrivacyPreferences();
  const pushNotificationsEnabled = usePushNotificationsPreference();
  const streakReminderHour = useStreakReminderHour();
  const reminderLimits = useReminderLimits();
  const answerBounceEnabled = useAnswerBouncePreference();
  const easyReading = useEasyReading();
  const feedbackPrefs = useFeedbackPrefs();
  const notificationPreferences = useNotificationPreferences();
  const tabBarMode = useTabBarMode();
  const systemScheme = useColorScheme();

  // Display name.
  const savedName = useDisplayName();
  const [nameDraft, setNameDraft] = useState(savedName ?? '');
  const [nameSaved, setNameSaved] = useState(false);
  // "Edit name" (You, Home): the cursor is already in the box.
  const nameInput = useRef<{ focus: () => void } | null>(null);
  const { edit, t: editStamp } = useLocalSearchParams<{ edit?: string; t?: string }>();
  useEffect(() => {
    if (edit !== 'name') return;
    const timer = setTimeout(() => nameInput.current?.focus(), 250);
    return () => clearTimeout(timer);
  }, [edit, editStamp]);

  // Authentication session.
  const { user } = useAuth();
  const { isAdmin } = useIsAdmin();
  const [preferenceSyncError, setPreferenceSyncError] = useState(false);
  const [pushNotificationNotice, setPushNotificationNotice] = useState<string | null>(null);
  const [signingOut, setSigningOut] = useState(false);
  const [switching, setSwitching] = useState(false);
  const [switchError, setSwitchError] = useState<string | null>(null);
  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [deletePassword, setDeletePassword] = useState('');
  const deleteConfirmation = deleteConfirmationFor();
  const [resetProgressOpen, setResetProgressOpen] = useState(false);
  const [resettingProgress, setResettingProgress] = useState(false);
  const [resetProgressError, setResetProgressError] = useState<string | null>(null);
  const [resetProgressDone, setResetProgressDone] = useState(false);
  const [sharingApp, setSharingApp] = useState(false);
  // Read once: inside the Android app there is nothing to download.
  const [androidApp] = useState(inAndroidApp);
  const [shareNotice, setShareNotice] = useState<string | null>(null);
  const [widgetNotice, setWidgetNotice] = useState<string | null>(null);

  useEffect(() => {
    if (!user?.id) return;
    let active = true;
    syncSettingsFromAccount(user.id).then(() => {
      if (active) setPreferenceSyncError(false);
    }).catch(() => {
      if (active) setPreferenceSyncError(true);
    });
    return () => { active = false; };
  }, [user?.id]);

  // Refill the box whenever the saved name changes (e.g. after it loads).
  const [lastSavedName, setLastSavedName] = useState(savedName);
  if (savedName !== lastSavedName) {
    setLastSavedName(savedName);
    setNameDraft(savedName ?? '');
  }

  const nameChanged = nameDraft.trim() !== (savedName ?? '');

  async function saveName() {
    await setDisplayName(nameDraft);
    setNameSaved(true);
  }

  // Straight to Google's list of accounts: no signing out first (owner, 2027-01-02).
  async function handleSwitchAccount() {
    if (switching || signingOut) return;
    setSwitching(true);
    setSwitchError(null);
    try {
      // The installed app leaves for Google and comes back to the sign-in page, which finishes it.
      if (isInstalledPwa()) await signOut(auth);
      const result = await signInWithGoogle();
      if (result.status === 'error') setSwitchError(result.message);
      // Start afresh, so nothing of the last account stays on screen or in memory.
      else if (result.status === 'signed-in') window.location.replace('/');
    } catch (err) {
      setSwitchError(friendlyError(err, 'Could not switch accounts. Please try again.'));
    } finally {
      setSwitching(false);
    }
  }

  async function handleSignOut() {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await signOut(auth);
    } catch (err) {
      console.warn('Unexpected error signing out:', err);
    } finally {
      setSigningOut(false);
      router.replace('/login');
    }
  }

  async function handleDeleteAccount() {
    if (deleting) return;
    setDeleting(true);
    setDeleteError(null);
    const { error } = await deleteMyAccount({ password: deletePassword });
    setDeleting(false);
    if (error) {
      setDeleteError(error);
      return;
    }
    setDeletePassword('');
    router.replace('/login');
  }

  function closeDelete() {
    setDeleteOpen(false);
    setDeleteError(null);
    setDeletePassword('');
  }

  async function handleResetProgress() {
    if (resettingProgress) return;
    setResettingProgress(true);
    setResetProgressError(null);
    setResetProgressDone(false);
    try {
      await resetAllLearningProgress();
      setResetProgressOpen(false);
      setResetProgressDone(true);
    } catch (error) {
      setResetProgressError(friendlyError(error, 'Could not reset progress. Please try again.'));
    } finally {
      setResettingProgress(false);
    }
  }

  async function changeStreakHour(hour: number | null) {
    await setStreakReminderHour(hour);
    void registerWebPush(); // saves the new hour with this device so the server can use it
  }

  async function updatePushNotifications(enabled: boolean) {
    setPushNotificationNotice(null);
    if (!enabled) {
      await setPushNotificationsPreference(false);
      void unregisterWebPush();
      return;
    }
    const result = await enableDeviceNotifications();
    await setPushNotificationsPreference(result.granted);
    if (!result.granted) setPushNotificationNotice(result.message ?? 'Notifications could not be enabled.');
  }

  async function shareApp() {
    if (sharingApp) return;
    setSharingApp(true);
    setShareNotice(null);
    try {
      let shared = false;
      let copiedLink = false;
      if (Platform.OS === 'web' && typeof navigator !== 'undefined') {
        const browserNavigator = navigator as Navigator & { share?: (data: ShareData) => Promise<void> };
        if (browserNavigator.share) {
          await browserNavigator.share({ title: 'GrAte Apex Hub', text: 'Study, practise and connect with GrAte Apex Hub.', url: `${LIVE_SITE}/` });
          shared = true;
        } else if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(`${LIVE_SITE}/`);
          shared = true;
          copiedLink = true;
        }
      } else {
        const result = await Share.share({ title: 'GrAte Apex Hub', message: `Study, practise and connect with GrAte Apex Hub: ${LIVE_SITE}/` });
        shared = result.action === Share.sharedAction;
      }
      if (!shared) {
        setShareNotice('Sharing was cancelled or is not available in this browser.');
        return;
      }
      const awarded = await grantPowerup('share', dayKey(Date.now()), 1.5);
      setShareNotice(awarded
        ? `${copiedLink ? 'Link copied.' : 'Thanks for sharing GrAte Apex Hub.'} A 1.5× XP power-up is ready for your next lesson or quiz.`
        : `${copiedLink ? 'Link copied.' : 'Thanks for sharing GrAte Apex Hub.'} You have already earned today’s share power-up.`);
    } catch (error) {
      const aborted = error instanceof Error && error.name === 'AbortError';
      setShareNotice(aborted ? 'Sharing was cancelled.' : 'Could not share the app. Please try again.');
    } finally {
      setSharingApp(false);
    }
  }

  return (
    <Screen width="prose">
      <BackLink fallback={HOME_HREF} />
      <PageHeader title="Settings" subtitle="Your account, how the app looks, and how you study." style={styles.header} />

      <View style={styles.filterRow}>
        <Icon name="search" size={18} color={colors.textTertiary} />
        <TextInput
          style={styles.filterInput}
          value={filter}
          onChangeText={setFilter}
          placeholder="Search settings"
          placeholderTextColor={colors.textTertiary}
          autoCorrect={false}
          autoCapitalize="none"
          maxLength={60}
          accessibilityLabel="Search settings"
        />
        {filter ? (
          <Interactive onPress={() => setFilter('')} accessibilityRole="button" accessibilityLabel="Clear the search" style={styles.filterClear}>
            <Icon name="close" size={16} color={colors.textSecondary} />
          </Interactive>
        ) : null}
      </View>

      <SettingsView.Provider value={view}>
      <SettingsGroup title="You">
      <SettingsSection id="profile">
        <Text style={styles.optionLabel}>Display name</Text>
        <Text style={styles.optionDescription}>{nameSaved && !nameChanged ? 'Saved.' : 'Shown on Feed as "Doc. <name>".'}</Text>
        <View style={styles.nameInputRow}>
          <TextInput
            ref={nameInput as never}
            style={styles.nameInput}
            value={nameDraft}
            onChangeText={(text) => {
              setNameDraft(text);
              setNameSaved(false);
            }}
            onSubmitEditing={() => nameChanged && saveName()}
            placeholder="Your name"
            placeholderTextColor={colors.textTertiary}
            maxLength={MAX_NAME_LENGTH}
            autoCapitalize="words"
            autoCorrect={false}
            returnKeyType="done"
            accessibilityLabel="Display name"
          />
          <Button label="Save" onPress={() => void saveName()} disabled={!nameChanged} />
        </View>
      </SettingsSection>

      <SettingsSection id="privacy">
        <PrivacySwitch label="Show my activity to friends" value={privacy.activityVisible} onChange={(value) => void setPrivacyPreference('activityVisible', value)} />
        <PrivacySwitch label="Show when I’m online and last seen" value={privacy.shareOnlineStatus} onChange={(value) => void setPrivacyPreference('shareOnlineStatus', value)} />
        <Text style={styles.optionDescription}>People you message see when you are online. When off, you can’t see theirs. It turns off when you sign out.</Text>
        <PrivacySwitch label="Read receipts" value={privacy.readReceipts} onChange={(value) => void setPrivacyPreference('readReceipts', value)} />
        <Text style={styles.optionDescription}>Blue ticks show a message was read. When off, neither side sees them.</Text>
        <PrivacySwitch label="Let students find me" value={privacy.discoverable} onChange={(value) => void setPrivacyPreference('discoverable', value)} />
        <Text style={styles.optionDescription}>When off, only friends can find you in search.</Text>
        <BlockedPeople />
        {/* Profile visibility, who may message you and who may send requests were saved but never
            applied (security audit, 2026-11-10), so they are shown as coming soon (data honesty). */}
        <Text style={[styles.optionLabel, { marginTop: 12 }]}>Coming soon</Text>
        <Text style={styles.optionDescription}>Choosing who can see your profile, who can message you and who can send you friend requests is coming soon. Until then: any signed-in student can see your profile (name, picture, class and points), only friends can message you or add you to a group, and friends-only posts are seen only by your friends.</Text>
      </SettingsSection>

      <SettingsSection id="notifications">
        {preferenceSyncError ? <Text style={styles.optionDescription}>Your choices are saved on this device. Account sync is unavailable until the preferences database migration is applied.</Text> : null}
        <View style={styles.optionRow}>
          <Icon name="sparkle" size={18} color={colors.primaryText} />
          <View style={styles.flex}>
            <Text style={styles.optionLabel}>Feature suggestions</Text>
            <Text style={styles.optionDescription}>A small card about a feature you have not tried. Saved on this device.</Text>
          </View>
          <Switch
            value={!cardsOff}
            onValueChange={(on) => setCardsOff(!on)}
            trackColor={{ false: colors.track, true: colors.primary }}
            thumbColor={colors.surface}
            accessibilityLabel="Feature suggestions"
          />
        </View>
        <Text style={styles.optionDescription}>Choose which updates you want.</Text>
        <View style={styles.optionRow}>
          <Icon name="bell" size={18} color={colors.primaryText} />
          <View style={styles.flex}>
            <Text style={styles.optionLabel}>Push notification preference</Text>
            <Text style={styles.optionDescription}>Get alerts when the app is in the background.</Text>
          </View>
          <Switch
            value={pushNotificationsEnabled}
            onValueChange={(enabled) => void updatePushNotifications(enabled)}
            trackColor={{ false: colors.track, true: colors.primary }}
            thumbColor={colors.surface}
            accessibilityLabel="Push notification preference"
          />
        </View>
        {pushNotificationNotice ? <Text style={styles.optionDescription}>{pushNotificationNotice}</Text> : null}
        {pushNotificationsEnabled && Platform.OS === 'web' ? <Button label="Send a test notification" variant="secondary" size="sm" onPress={() => { setPushNotificationNotice('Sending…'); void sendTestPush().then(setPushNotificationNotice); }} /> : null}
        {notificationOptions.map((option) => (
          <View key={option.key} style={styles.optionRow}>
            <View style={styles.flex}>
              <Text style={styles.optionLabel}>{option.label}</Text>
              <Text style={styles.optionDescription}>{option.description}</Text>
            </View>
            <Switch
              value={notificationPreferences[option.key]}
              onValueChange={(enabled) => void setNotificationPreference(option.key, enabled)}
              trackColor={{ false: colors.track, true: colors.primary }}
              thumbColor={colors.surface}
              accessibilityLabel={`${option.label} notification preference`}
            />
          </View>
        ))}
        <View style={styles.optionRow}>
          <View style={styles.flex}>
            <Text style={styles.optionLabel}>Streak reminder time</Text>
            <Text style={styles.optionDescription}>
              {streakReminderHour === null ? 'Default: in the evening (3 PM to 9 PM).' : `Around ${formatHour(streakReminderHour)} on days your streak is at risk.`}
            </Text>
          </View>
          <Button label="−" variant="secondary" size="sm" onPress={() => void changeStreakHour(((streakReminderHour ?? 18) + 23) % 24)} />
          <Button label="+" variant="secondary" size="sm" onPress={() => void changeStreakHour(((streakReminderHour ?? 17) + 1) % 24)} />
          {streakReminderHour !== null ? <Button label="Default" variant="ghost" size="sm" onPress={() => void changeStreakHour(null)} /> : null}
        </View>
        <View style={styles.optionRow}>
          <View style={styles.flex}>
            <Text style={styles.optionLabel}>Quiet hours</Text>
            <Text style={styles.optionDescription}>
              {reminderLimits.quietFrom === reminderLimits.quietTo ? 'Off: reminders can arrive at any of their times.' : `No reminders from ${formatHour(reminderLimits.quietFrom)} to ${formatHour(reminderLimits.quietTo)}.`}
            </Text>
          </View>
          <Button label="Start −" variant="secondary" size="sm" onPress={() => void setReminderLimits({ quietFrom: (reminderLimits.quietFrom + 23) % 24 })} />
          <Button label="Start +" variant="secondary" size="sm" onPress={() => void setReminderLimits({ quietFrom: (reminderLimits.quietFrom + 1) % 24 })} />
        </View>
        <View style={styles.optionRow}>
          <View style={styles.flex}>
            <Text style={styles.optionLabel}>Quiet hours end</Text>
            <Text style={styles.optionDescription}>The hour from which reminders may arrive again.</Text>
          </View>
          <Button label="End −" variant="secondary" size="sm" onPress={() => void setReminderLimits({ quietTo: (reminderLimits.quietTo + 23) % 24 })} />
          <Button label="End +" variant="secondary" size="sm" onPress={() => void setReminderLimits({ quietTo: (reminderLimits.quietTo + 1) % 24 })} />
        </View>
        <View style={styles.optionRow}>
          <View style={styles.flex}>
            <Text style={styles.optionLabel}>Reminders a day</Text>
            <Text style={styles.optionDescription}>
              {`At most ${reminderLimits.perDay} a day (Daily 10, review, weakest 20, streak or stamp). ${reminderLimits.perDay < 4 ? 'The most useful ones are kept.' : ''}`}
            </Text>
          </View>
          <Button label="−" variant="secondary" size="sm" onPress={() => void setReminderLimits({ perDay: Math.max(1, reminderLimits.perDay - 1) })} />
          <Button label="+" variant="secondary" size="sm" onPress={() => void setReminderLimits({ perDay: Math.min(4, reminderLimits.perDay + 1) })} />
        </View>
      </SettingsSection>
      </SettingsGroup>

      <SettingsGroup title="Look and layout">
      {EXPERIENCES_ENABLED ? (
        <SettingsSection id="interface">
          <Text style={styles.optionLabel}>{isExperience(user?.profile?.experience) ? EXPERIENCE_INFO[user.profile.experience].name : 'Not chosen yet'}</Text>
          <Text style={styles.optionDescription}>Changes only how the app looks. Your account and progress stay the same.</Text>
          <Button label="Change interface" variant="secondary" size="sm" onPress={() => router.push('/choose-experience?from=settings' as Href)} />
        </SettingsSection>
      ) : null}

      <SettingsSection id="themes">
        <ThemeGrid desktop={desktop} systemScheme={systemScheme === 'dark' ? 'dark' : 'light'} />
      </SettingsSection>

      <SettingsSection id="text-size">
        <Text style={styles.optionDescription}>Font size changes only text. Zoom changes the whole app.</Text>
        <Text style={styles.optionLabel}>Font size</Text>
        <View style={styles.zoomOptions}>
          {([{ value: 'small', label: 'Small' }, { value: 'default', label: 'Default' }, { value: 'large', label: 'Large' }, { value: 'extra_large', label: 'Extra Large' }] as const).map((option) => (
            <Interactive key={option.value} onPress={() => void setFontSizePreference(option.value as FontSizePreference)} accessibilityRole="radio" accessibilityState={{ checked: fontSize === option.value }} style={[styles.zoomOption, fontSize === option.value && styles.zoomOptionSelected]}>
              <Text style={[styles.zoomText, fontSize === option.value && styles.zoomTextSelected]}>{option.label}</Text>
            </Interactive>
          ))}
        </View>
        {Platform.OS === 'web' ? (
          <View style={styles.zoomOptions}>
            {([80, 90, 100, 110, 125] as const).map((value) => (
              <Interactive
                key={value}
                onPress={() => void setPageZoomPreference(value)}
                accessibilityRole="radio"
                accessibilityState={{ checked: pageZoom === value }}
                accessibilityLabel={`${value}% app zoom`}
                style={[styles.zoomOption, pageZoom === value && styles.zoomOptionSelected]}
              >
                <Text style={[styles.zoomText, pageZoom === value && styles.zoomTextSelected]}>{value}%</Text>
              </Interactive>
            ))}
          </View>
        ) : null}
        {Platform.OS !== 'web' ? <Text style={styles.optionDescription}>Zoom works on the web. Phone apps follow your device settings.</Text> : null}
      </SettingsSection>

      <SettingsSection id="navigation">
        {/* The Originals uses the original app's own setting (autoHideNav on the account). */}
        {navigationOptions.map((option, index) => {
          const selected = experience === 'originals' ? (option.value === 'autoHide') === originalAutoHide : tabBarMode === option.value;
          return (
            <Interactive
              key={option.value}
              onPress={() => {
                if (experience === 'originals') void updateCurrentProfile({ autoHideNav: option.value === 'autoHide' });
                // Also this device's own mode (tablets follow it, and other looks use it).
                void setTabBarMode(option.value);
              }}
              accessibilityRole="radio"
              accessibilityState={{ checked: selected }}
              accessibilityLabel={`${option.label}. ${option.description}`}
              style={({ hovered }) => [styles.optionRow, index > 0 && styles.rowDivider, hovered && styles.rowHover]}
            >
              <View style={styles.flex}>
                <Text style={[styles.optionLabel, selected && styles.optionLabelSelected]}>{option.label}</Text>
                <Text style={styles.optionDescription}>{option.description}</Text>
              </View>
              <View style={[styles.radio, selected && styles.radioSelected]}>{selected ? <View style={styles.radioDot} /> : null}</View>
            </Interactive>
          );
        })}
      </SettingsSection>
      </SettingsGroup>

      <SettingsGroup title="Studying">
      <SettingsSection id="easy-reading">
        <View style={styles.optionRow}>
          <View style={styles.flex}>
            <Text style={styles.optionLabel}>Easy reading</Text>
            <Text style={styles.optionDescription}>Shows lesson notes in simpler words, with headings, tables, flow charts and highlights. It works for HB1, HB2 and HB3 lessons. Turn it off to go back to the usual notes.</Text>
          </View>
          <Switch
            value={easyReading}
            onValueChange={(on) => {
              void setEasyReading(on);
              if (on) void keepEasyReading();
            }}
            trackColor={{ false: colors.track, true: colors.primary }}
            thumbColor={colors.surface}
            accessibilityLabel="Easy reading"
          />
        </View>
      </SettingsSection>

      <SettingsSection id="quiz">
        <View style={styles.optionRow}>
          <View style={styles.flex}>
            <Text style={styles.optionLabel}>Bounce after an answer</Text>
            <Text style={styles.optionDescription}>Show the short feedback bounce when a quiz answer is revealed.</Text>
          </View>
          <Switch
            value={answerBounceEnabled}
            onValueChange={(enabled) => void setAnswerBouncePreference(enabled)}
            trackColor={{ false: colors.track, true: colors.primary }}
            thumbColor={colors.surface}
            accessibilityLabel="Bounce after a quiz answer"
          />
        </View>
      </SettingsSection>

      <SettingsSection id="sounds">
        <View style={styles.optionRow}>
          <View style={styles.flex}>
            <Text style={styles.optionLabel}>Sound effects</Text>
            <Text style={styles.optionDescription}>A quiet note when you check an answer. Saved on this device.</Text>
          </View>
          <Switch
            value={feedbackPrefs.sound}
            onValueChange={(on) => setFeedbackPref('sound', on)}
            trackColor={{ false: colors.track, true: colors.primary }}
            thumbColor={colors.surface}
            accessibilityLabel="Sound effects"
          />
        </View>
        <View style={styles.optionRow}>
          <View style={styles.flex}>
            <Text style={styles.optionLabel}>Vibration</Text>
            <Text style={styles.optionDescription}>A small buzz when you tap and answer. Not available on iPhones.</Text>
          </View>
          <Switch
            value={feedbackPrefs.vibration}
            onValueChange={(on) => setFeedbackPref('vibration', on)}
            trackColor={{ false: colors.track, true: colors.primary }}
            thumbColor={colors.surface}
            accessibilityLabel="Vibration"
          />
        </View>
      </SettingsSection>

      <SettingsSection id="offline">
        <OfflineStudyCard />
      </SettingsSection>
      </SettingsGroup>

      <SettingsGroup title="Help and about">
      <SettingsSection id="help">
        <AppUpdatesRow />
        <Interactive
          onPress={() => router.push(routes.onboarding({ replay: true }))}
          accessibilityLabel="Replay the introduction"
          style={({ hovered }) => [styles.optionRow, styles.rowDivider, hovered && styles.rowHover]}
        >
          <Icon name="play" size={18} color={colors.primaryText} />
          <View style={styles.flex}>
            <Text style={styles.optionLabel}>Replay the introduction</Text>
            <Text style={styles.optionDescription}>See how the app works. It does not change your progress.</Text>
          </View>
          <Icon name="chevronRight" size={18} color={colors.textTertiary} />
        </Interactive>
        {isAdmin ? (
          <Interactive
            onPress={() => router.push('/learn/question-reports' as Href)}
            accessibilityLabel="Reported questions"
            style={({ hovered }) => [styles.optionRow, styles.rowDivider, hovered && styles.rowHover]}
          >
            <Icon name="flag" size={18} color={colors.primaryText} />
            <View style={styles.flex}>
              <Text style={styles.optionLabel}>Reported questions</Text>
              <Text style={styles.optionDescription}>Admins only: questions learners reported as wrong, unclear or with typos.</Text>
            </View>
            <Icon name="chevronRight" size={18} color={colors.textTertiary} />
          </Interactive>
        ) : null}
        {isAdmin ? (
          <Interactive
            onPress={() => router.push('/learn/learner-reports' as Href)}
            accessibilityLabel="Reports from learners"
            style={({ hovered }) => [styles.optionRow, styles.rowDivider, hovered && styles.rowHover]}
          >
            <Icon name="warning" size={18} color={colors.primaryText} />
            <View style={styles.flex}>
              <Text style={styles.optionLabel}>Reports from learners</Text>
              <Text style={styles.optionDescription}>Admins only: posts, comments and people learners reported, and Help messages. Remove, reply or close.</Text>
            </View>
            <Icon name="chevronRight" size={18} color={colors.textTertiary} />
          </Interactive>
        ) : null}
        {isAdmin ? (
          <Interactive
            onPress={() => router.push('/learn/question-stats' as Href)}
            accessibilityLabel="Hardest questions"
            style={({ hovered }) => [styles.optionRow, styles.rowDivider, hovered && styles.rowHover]}
          >
            <Icon name="trend" size={18} color={colors.primaryText} />
            <View style={styles.flex}>
              <Text style={styles.optionLabel}>Hardest questions</Text>
              <Text style={styles.optionDescription}>Admins only: questions most learners miss on their first try. Check these answer keys first.</Text>
            </View>
            <Icon name="chevronRight" size={18} color={colors.textTertiary} />
          </Interactive>
        ) : null}
        {isAdmin ? (
          <Interactive
            onPress={() => router.push('/learn/ai-challenges' as Href)}
            accessibilityLabel="AI challenges"
            style={({ hovered }) => [styles.optionRow, styles.rowDivider, hovered && styles.rowHover]}
          >
            <Icon name="flag" size={18} color={colors.primaryText} />
            <View style={styles.flex}>
              <Text style={styles.optionLabel}>AI challenges</Text>
              <Text style={styles.optionDescription}>Admins only: answers learners said were wrong that could not be confirmed, and the corrections the AI uses.</Text>
            </View>
            <Icon name="chevronRight" size={18} color={colors.textTertiary} />
          </Interactive>
        ) : null}
        {isAdmin ? (
          <Interactive
            onPress={() => router.push('/learn/admin-health' as Href)}
            accessibilityLabel="Project health"
            style={({ hovered }) => [styles.optionRow, styles.rowDivider, hovered && styles.rowHover]}
          >
            <Icon name="chart" size={18} color={colors.primaryText} />
            <View style={styles.flex}>
              <Text style={styles.optionLabel}>Project health</Text>
              <Text style={styles.optionDescription}>Admins only: which Firebase projects answer, and which switches are on.</Text>
            </View>
            <Icon name="chevronRight" size={18} color={colors.textTertiary} />
          </Interactive>
        ) : null}
      </SettingsSection>

      <SettingsSection id="install">
        <Text style={styles.optionDescription}>Install it and open it once online. Lessons then work offline and sync when you reconnect.</Text>
        <View style={styles.optionRow}>
          <View style={styles.flex}>
            <Text style={styles.optionLabel}>iPhone and iPad</Text>
            <Text style={styles.optionDescription}>Open this site in Safari, tap Share, then choose Add to Home Screen.</Text>
          </View>
        </View>
        <View style={[styles.optionRow, styles.rowDivider]}>
          <View style={styles.flex}>
            <Text style={styles.optionLabel}>Android phones and tablets</Text>
            <Text style={styles.optionDescription}>Download the Android app below, or open this site in Chrome, tap ⋮, then choose Install app or Add to Home screen.</Text>
          </View>
        </View>
        {Platform.OS === 'web' && !androidApp ? (
          <Interactive onPress={() => void Linking.openURL(ANDROID_APK_URL)} accessibilityRole="link" accessibilityLabel={`Download the Android app, ${ANDROID_APK_SIZE}`} style={styles.optionRow}>
            <Icon name="download" size={18} color={colors.primaryText} />
            <View style={styles.flex}>
              <Text style={styles.optionLabel}>Download the Android app</Text>
              <Text style={styles.optionDescription}>APK, {ANDROID_APK_SIZE}. Open the file on your phone and allow installing it when Android asks. It updates itself with every new feature.</Text>
            </View>
            <Icon name="chevronRight" size={18} color={colors.textTertiary} />
          </Interactive>
        ) : null}
        {Platform.OS === 'web' && androidApp && isAdmin ? (
          <Interactive onPress={() => { setWidgetNotice('Connecting…'); void connectAndroidWidget().then(setWidgetNotice); }} accessibilityRole="button" accessibilityLabel="Add the home-screen widget" style={styles.optionRow}>
            <Icon name="download" size={18} color={colors.primaryText} />
            <View style={styles.flex}>
              <Text style={styles.optionLabel}>Add the home-screen widget</Text>
              <Text style={styles.optionDescription}>{widgetNotice ?? 'Shows your streak and today\'s quests on your phone\'s home screen. Needs the latest version of the Android app.'}</Text>
            </View>
            <Icon name="chevronRight" size={18} color={colors.textTertiary} />
          </Interactive>
        ) : null}
        <View style={[styles.optionRow, styles.rowDivider]}>
          <View style={styles.flex}>
            <Text style={styles.optionLabel}>Windows, Mac, Linux and Chromebook</Text>
            <Text style={styles.optionDescription}>In Chrome or Edge, use the install icon in the address bar or choose Install GrAte Apex Hub from the browser menu. On Mac Safari, choose File → Add to Dock.</Text>
          </View>
        </View>
        <Interactive onPress={() => void Linking.openURL(`${LIVE_SITE}/`)} accessibilityRole="link" style={styles.optionRow}>
          <Icon name="share" size={18} color={colors.primaryText} />
          <View style={styles.flex}><Text style={styles.optionLabel}>Open GrAte Apex Hub</Text><Text style={styles.optionDescription}>{LIVE_SITE_LABEL}</Text></View>
          <Icon name="chevronRight" size={18} color={colors.textTertiary} />
        </Interactive>
      </SettingsSection>

      <SettingsSection id="share">
        <Text style={styles.optionDescription}>Share with a classmate to earn a 1.5× XP boost, once a day.</Text>
        <Button label={sharingApp ? 'Sharing…' : 'Share GrAte Apex Hub'} variant="secondary" icon={<Icon name="share" size={17} color={colors.text} />} onPress={() => void shareApp()} disabled={sharingApp} />
        {shareNotice ? <Text style={styles.optionDescription} accessibilityLiveRegion="polite">{shareNotice}</Text> : null}
      </SettingsSection>

      <SettingsSection id="about">
        <Text style={styles.optionDescription}>{ABOUT_US}</Text>
        <Text style={[styles.optionLabel, { marginTop: 16 }]}>Meet the team</Text>
        <View>
          {EXPLORE_TEAM.map((member, index) => (
            <View key={member.name} style={[styles.optionRow, index > 0 && styles.rowDivider]}>
              <Icon name={member.icon} size={18} color={colors.primaryText} />
              <View style={styles.flex}>
                <Text style={styles.optionLabel}>{member.name}</Text>
                <Text style={styles.optionDescription}>{member.role}</Text>
              </View>
            </View>
          ))}
        </View>
      </SettingsSection>

      <SettingsSection id="legal">
        <Interactive onPress={() => router.push('/terms' as Href)} accessibilityRole="link" style={styles.optionRow}>
          <View style={styles.flex}><Text style={styles.optionLabel}>Terms & Conditions</Text><Text style={styles.optionDescription}>Read the terms that apply to your account.</Text></View>
          <Icon name="chevronRight" size={18} color={colors.textTertiary} />
        </Interactive>
        <Interactive onPress={() => router.push('/privacy' as Href)} accessibilityRole="link" style={[styles.optionRow, styles.rowDivider]}>
          <View style={styles.flex}><Text style={styles.optionLabel}>Privacy Policy</Text><Text style={styles.optionDescription}>Review how account and learning data are handled.</Text></View>
          <Icon name="chevronRight" size={18} color={colors.textTertiary} />
        </Interactive>
      </SettingsSection>
      </SettingsGroup>

      <SettingsGroup title="Account">
      <SettingsSection id="account">
        {user ? (
          <>
            <View style={styles.optionRow}>
              <Icon name="mail" size={18} color={colors.textTertiary} />
              <View style={styles.flex}>
                <Text style={styles.optionLabel}>Signed in as</Text>
                <Text style={styles.optionDescription}>{user.email}</Text>
              </View>
            </View>
            {Platform.OS === 'web' ? (
              <Interactive
                onPress={() => void handleSwitchAccount()}
                disabled={switching || signingOut}
                accessibilityLabel="Switch account"
                style={({ hovered }) => [styles.optionRow, styles.rowDivider, hovered && styles.rowHover]}
              >
                <Icon name="repost" size={18} color={colors.primaryText} />
                <View style={styles.flex}>
                  <Text style={styles.optionLabel}>{switching ? 'Opening Google…' : 'Switch account'}</Text>
                  <Text style={styles.optionDescription}>Choose another Google account. For an email and password account, sign out first.</Text>
                  {switchError ? <Text style={styles.signOutText} accessibilityRole="alert">{switchError}</Text> : null}
                </View>
              </Interactive>
            ) : null}
            <Interactive
              onPress={() => void handleSignOut()}
              disabled={signingOut}
              accessibilityLabel="Sign out"
              style={({ hovered }) => [styles.optionRow, styles.rowDivider, hovered && styles.rowHover]}
            >
              <Icon name="logout" size={18} color={colors.error} />
              <View style={styles.flex}>
                <Text style={[styles.optionLabel, styles.signOutText]}>{signingOut ? 'Signing out…' : 'Sign out'}</Text>
                <Text style={styles.optionDescription}>Sign out of your account on this device.</Text>
              </View>
            </Interactive>
            <Interactive
              onPress={() => setDeleteOpen(true)}
              accessibilityLabel="Delete account"
              style={({ hovered }) => [styles.optionRow, styles.rowDivider, hovered && styles.rowHover]}
            >
              <Icon name="warning" size={18} color={colors.error} />
              <View style={styles.flex}>
                <Text style={[styles.optionLabel, styles.signOutText]}>Delete account</Text>
                <Text style={styles.optionDescription}>Permanently erase your account and all your data.</Text>
              </View>
            </Interactive>
          </>
        ) : (
          <Interactive onPress={() => router.push('/login')} accessibilityLabel="Sign in" style={({ hovered }) => [styles.optionRow, hovered && styles.rowHover]}>
            <Icon name="profile" size={18} color={colors.primaryText} />
            <View style={styles.flex}>
              <Text style={[styles.optionLabel, styles.signInText]}>Sign in</Text>
              <Text style={styles.optionDescription}>Sign in to sync your profile across devices.</Text>
            </View>
          </Interactive>
        )}
        <View style={styles.accountDivider} />
        <Text style={styles.optionLabel}>Learning progress</Text>
        <Text style={styles.optionDescription}>Clear your XP, streak, completed lessons, quiz and question history, review schedule, and learning activity from this device and your account.</Text>
        {resetProgressDone ? <Text style={styles.resetSuccess}>All learning progress has been reset.</Text> : null}
        <View style={styles.resetAction}>
          <Button label="Reset all progress" variant="danger" icon={<Icon name="trash" size={16} color="#FFFFFF" />} onPress={() => { setResetProgressError(null); setResetProgressOpen(true); }} />
        </View>
      </SettingsSection>
      </SettingsGroup>
      </SettingsView.Provider>
      {view.shown.size === 0 ? <Text style={styles.optionDescription}>No setting matches “{filter.trim()}”.</Text> : null}

      <Sheet visible={deleteOpen} onClose={() => { if (!deleting) closeDelete(); }} title="Delete your account?" subtitle="This action cannot be undone." footer={<View style={styles.confirmActions}><Button label="Cancel" variant="secondary" onPress={closeDelete} disabled={deleting} /><Button label={deleteConfirmation === 'google' ? 'Confirm with Google and delete' : 'Delete account'} variant="danger" onPress={() => void handleDeleteAccount()} loading={deleting} disabled={deleteConfirmation === 'password' && !deletePassword} /> </View>}>
        <Text style={styles.optionDescription}>{FULL_ACCOUNT_DELETION ? 'Your profile, learning progress, XP, quiz and review history, friends, posts, messages and notifications will be permanently erased.' : 'Your sign-in and your private learning progress will be deleted now. Your public profile, username, leaderboard entry and what you shared stay until the GrAte Apex Hub team removes them — email theapexhub921@gmail.com first to ask for that.'}</Text>
        {deleteConfirmation === 'password' ? (
          <TextInput
            style={[styles.nameInput, styles.deletePassword]}
            value={deletePassword}
            onChangeText={(text) => { setDeletePassword(text); setDeleteError(null); }}
            onSubmitEditing={() => { if (deletePassword) void handleDeleteAccount(); }}
            placeholder="Your password, to confirm"
            placeholderTextColor={colors.textTertiary}
            secureTextEntry
            autoCapitalize="none"
            autoCorrect={false}
            autoComplete="current-password"
            returnKeyType="done"
            editable={!deleting}
            accessibilityLabel="Your password, to confirm deleting your account"
          />
        ) : deleteConfirmation === 'google' ? (
          <Text style={styles.optionDescription}>To confirm it is you, a Google window opens when you press delete.</Text>
        ) : (
          <Text style={styles.optionDescription}>To confirm it is you: if you signed in more than a few minutes ago, sign out, sign in again, and then delete your account straight away.</Text>
        )}
        {deleteError ? <Text style={styles.signOutText}>{deleteError}</Text> : null}
      </Sheet>

      <Sheet visible={resetProgressOpen} onClose={() => { if (!resettingProgress) { setResetProgressOpen(false); setResetProgressError(null); } }} title="Reset all progress?" subtitle="This action cannot be undone." footer={<View style={styles.confirmActions}><Button label="Cancel" variant="secondary" onPress={() => { setResetProgressOpen(false); setResetProgressError(null); }} disabled={resettingProgress} /><Button label="Reset progress" variant="danger" onPress={() => void handleResetProgress()} loading={resettingProgress} /> </View>}>
        <Text style={styles.optionDescription}>Your learning history, XP, level, streaks, lesson completions, quiz and question attempts, review schedule, and saved learning activity will be cleared from your account and this device.</Text>
        {resetProgressError ? <Text style={styles.signOutText}>{resetProgressError}</Text> : null}
      </Sheet>

    </Screen>
  );
}

function PrivacySwitch({ label, value, onChange }: { label: string; value: boolean; onChange: (value: boolean) => void }) {
  const colors = useTheme();
  const styles = useThemedStyles(createStyles);
  return <View style={styles.optionRow}><Text style={[styles.optionLabel, styles.flex]}>{label}</Text><Switch value={value} onValueChange={onChange} trackColor={{ false: colors.track, true: colors.primary }} thumbColor={colors.surface} accessibilityLabel={label} /></View>;
}

// A miniature of the theme: its page light, a card and its accent.
// A theme's preview in the current experience's style: its page background
// (Originate: the atmosphere light; The Originals and Hybrid: the original
// gradient), a card, two text lines and the button colour. A theme that wears a
// scene (Christmas, and every lively theme) shows it, with a smaller card so it is seen.
function ThemeSwatch({ scheme, split, legacyId, lively = false }: { scheme?: ThemeSwatchScheme; split?: boolean; legacyId?: string; lively?: boolean }) {
  const styles = useThemedStyles(createStyles);
  const experience = useExperience();
  const render = (name: ThemeSwatchScheme | null) => {
    const family = name ? 'newer' : 'legacy';
    const palette = themeColorsFor(experience, name ?? 'dark', legacyId ?? 'dark', family);
    let background: string;
    let image: string;
    if (experience === 'originate') {
      const field = name ? ATMOSPHERE[name] : legacyAtmosphere(legacyThemeById(legacyId));
      background = field.base;
      image = `radial-gradient(120% 90% at 0% 0%, ${field.fieldA[0]}88, transparent 60%)`;
    } else {
      const wash = name ? paletteGradient(name) : (() => { const c = legacyColorsOf(legacyThemeById(legacyId)); return { colors: c.gradient, bg: c.bg }; })();
      background = wash.bg;
      image = `linear-gradient(160deg, ${wash.colors.join(', ')})`;
    }
    const moving = lively && !split ? livelyScene(family, name ?? legacyId ?? '') : null;
    const picture = !name && legacyId === CHRISTMAS_THEME.id ? CHRISTMAS_ART.preview : moving ? livelyArt(moving).preview : null;
    const scene = picture !== null;
    if (scene) image = `url(${picture})`;
    return (
      <View key={name ?? 'legacy'} style={[styles.swatchHalf, { backgroundColor: background }, webStyle({ backgroundImage: image }), scene && styles.swatchScene]}>
        <View style={[styles.swatchCard, scene && styles.swatchCardSmall, { backgroundColor: palette.surface, borderColor: palette.hairline }]}>
          <View style={[styles.swatchLine, { backgroundColor: palette.text, opacity: 0.85 }]} />
          <View style={[styles.swatchLine, styles.swatchLineShort, { backgroundColor: palette.textTertiary }]} />
          <View style={[styles.swatchPill, { backgroundColor: palette.primary }]} />
        </View>
      </View>
    );
  };
  return <View style={styles.swatch}>{legacyId ? render(null) : split ? [render('light'), render('dark')] : render(scheme ?? 'dark')}</View>;
}

// Plain or Lively (owner, 2026-12-25): one choice for every theme that has a moving scene.
const THEME_STYLES = [
  { lively: false, label: 'Plain', description: 'Each theme’s colours only. Nothing moves.' },
  { lively: true, label: 'Lively', description: 'A moving scene at the top of your Feed, and a faint touch of it on other pages. Lessons and questions stay still.' },
] as const;

function ThemeStyleChoice({ lively }: { lively: boolean }) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.themeStyle}>
      <Text style={styles.optionLabel}>Theme style</Text>
      <View style={styles.themeStyleRow} accessibilityRole="radiogroup" accessibilityLabel="Theme style">
        {THEME_STYLES.map((option) => {
          const selected = option.lively === lively;
          return (
            <Interactive
              key={option.label}
              onPress={() => void setLivelyThemesPreference(option.lively)}
              accessibilityRole="radio"
              accessibilityState={{ checked: selected }}
              accessibilityLabel={`${option.label}. ${option.description}`}
              style={[styles.zoomOption, styles.themeStyleOption, selected && styles.zoomOptionSelected]}
            >
              <Text style={[styles.zoomText, styles.themeStyleText, selected && styles.zoomTextSelected]}>{option.label}</Text>
            </Interactive>
          );
        })}
      </View>
      <Text style={styles.optionDescription}>{THEME_STYLES[lively ? 1 : 0].description}</Text>
    </View>
  );
}

// Every theme in one grid (data/theme-catalog.ts): four are free, the rest
// unlock with XP. Each preview is drawn the way the current experience draws it.
function ThemeGrid({ desktop, systemScheme }: { desktop: boolean; systemScheme: 'light' | 'dark' }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const appearance = useAppearancePreference();
  const legacyTheme = useLegacyThemePreference();
  const family = useThemeFamily();
  const { isAdmin } = useIsAdmin();
  const lockOf = useThemeLocks();
  const level = legacyLevel(useProgress().xp);
  const lively = useLivelyThemesPreference();
  return (
    <>
      <ThemeStyleChoice lively={lively} />
      <Text style={[styles.optionDescription, styles.legacyLevel]}>You&apos;re Level {level}. Earn XP to unlock more themes — every theme works in every experience.</Text>
      <View style={[styles.themeGrid, desktop && styles.themeGridDesktop]}>
        {THEME_CATALOG.filter((entry) => !entry.adminOnly || isAdmin).map((entry) => {
          const lock = lockOf(entry);
          const selected = entry.family === family && (entry.family === 'newer' ? appearance === entry.id : legacyTheme === entry.id);
          const detail = !lock.unlocked ? themeLockText(lock) : (lively && livelyScene(entry.family, entry.id)?.about) || entry.description;
          return (
            <Interactive
              key={entry.key}
              disabled={!lock.unlocked}
              onPress={() => void (entry.family === 'newer' ? chooseNewerTheme(entry.id as AppearancePreference) : chooseLegacyTheme(entry.id))}
              accessibilityRole="radio"
              accessibilityState={{ checked: selected, disabled: !lock.unlocked }}
              accessibilityLabel={`${entry.name} theme. ${detail}`}
              style={({ hovered, pressed }) => [
                styles.themeCard,
                desktop ? styles.themeCardDesktop : styles.themeCardMobile,
                hovered && styles.themeCardHover,
                selected && styles.themeCardSelected,
                pressed && styles.pressed,
              ]}
            >
              {entry.family === 'newer' ? (
                <ThemeSwatch scheme={entry.id === 'system' ? systemScheme : (entry.id as ThemeSwatchScheme)} split={entry.id === 'system'} lively={lively} />
              ) : (
                <ThemeSwatch legacyId={entry.id} lively={lively && entry.key !== 'legacy:msa'} />
              )}
              <View style={styles.themeText}>
                <View style={styles.themeTitleRow}>
                  <Text style={[styles.themeLabel, selected && styles.themeLabelSelected]}>{entry.name}</Text>
                  {selected ? (
                    <View style={styles.check}>
                      <Icon name="check" size={11} color={colors.onPrimary} strokeWidth={3} />
                    </View>
                  ) : !lock.unlocked ? (
                    <Icon name="lock" size={13} color={colors.textTertiary} />
                  ) : null}
                </View>
                <Text style={styles.themeDescription}>{detail}</Text>
              </View>
            </Interactive>
          );
        })}
      </View>
    </>
  );
}

// Which sections are open and which match the search (data/settings-sections.ts has their names).
type SettingsViewState = { openId: string; toggle: (id: string) => void; shown: ReadonlySet<string> };
const SettingsView = createContext<SettingsViewState>({ openId: '', toggle: () => undefined, shown: new Set() });

/** A heading and its sections in one box; gone while none of them matches the search. */
function SettingsGroup({ title, children }: { title: string; children: ReactNode }) {
  const { shown } = useContext(SettingsView);
  const styles = useThemedStyles(createStyles);
  const sections = SETTINGS_GROUPS.find((group) => group.title === title)?.sections ?? [];
  if (!sections.some((section) => shown.has(section.id))) return null;
  return (
    <View style={styles.group}>
      <Text style={styles.groupTitle} accessibilityRole="header">{title}</Text>
      <View style={styles.groupCard}><View style={styles.groupRows}>{children}</View></View>
    </View>
  );
}

/** One section: a row with its icon, name and what it holds; tapping it opens it in place. */
function SettingsSection({ id, children }: { id: string; children: ReactNode }) {
  const { openId, toggle, shown } = useContext(SettingsView);
  const colors = useTheme();
  const styles = useThemedStyles(createStyles);
  const info = SETTINGS_SECTIONS.find((section) => section.id === id);
  // Opened by a link (Find anything, Feed's Help): bring it into view.
  const box = useRef<View>(null);
  const params = useLocalSearchParams<{ section?: string; t?: string }>();
  const linked = params.section === id;
  useEffect(() => {
    if (!linked || Platform.OS !== 'web') return;
    const timer = setTimeout(() => (box.current as unknown as HTMLElement | null)?.scrollIntoView?.({ block: 'start' }), 80);
    return () => clearTimeout(timer);
  }, [linked, params.t]);
  if (!info || !shown.has(id)) return null;
  const open = openId === id;
  return (
    <View ref={box} style={styles.section}>
      <Interactive
        onPress={() => toggle(id)}
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        accessibilityLabel={`${info.title}. ${info.detail}`}
        style={({ hovered }) => [styles.sectionToggle, hovered && styles.rowHover]}
      >
        <Icon name={info.icon} size={20} color={open ? colors.primaryText : colors.textSecondary} />
        <View style={styles.flex}>
          <Text style={styles.sectionTitle}>{info.title}</Text>
          <Text style={styles.sectionDetail}>{info.detail}</Text>
        </View>
        <Icon name={open ? 'chevronUp' : 'chevronDown'} size={18} color={colors.textTertiary} />
      </Interactive>
      {open ? <View style={styles.sectionBody}>{children}</View> : null}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    flex: { flex: 1, minWidth: 0 },
    header: { marginTop: 14 },
    pressed: { transform: [{ scale: 0.98 }] },
    filterRow: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 46, paddingLeft: 14, paddingRight: 6, marginBottom: 22, borderRadius: 12, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    filterInput: { flex: 1, minWidth: 0, minHeight: 42, fontSize: 15, color: colors.text, ...(webStyle({ outlineStyle: 'none' }) as object) },
    filterClear: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center' },
    group: { marginBottom: 24 },
    groupTitle: { fontSize: 13, lineHeight: 18, fontWeight: '700', color: colors.textSecondary, marginBottom: 8, marginLeft: 4 },
    groupCard: { borderRadius: Radius.lg, borderWidth: 1, borderColor: colors.hairline, backgroundColor: colors.surface, overflow: 'hidden' },
    // Every section draws a line above itself; the first one's is hidden under the box's own edge.
    groupRows: { marginTop: -1 },
    section: { borderTopWidth: 1, borderTopColor: colors.divider },
    sectionToggle: { flexDirection: 'row', alignItems: 'center', gap: 14, minHeight: 62, paddingVertical: 10, paddingHorizontal: 16 },
    sectionTitle: { ...Type.headline, color: colors.text },
    sectionDetail: { fontSize: 13, lineHeight: 18, color: colors.textSecondary, marginTop: 1 },
    sectionBody: { paddingHorizontal: 16, paddingTop: 4, paddingBottom: 18 },
    profileRow: { flexDirection: 'row', alignItems: 'center', gap: 16 },
    editBadge: {
      position: 'absolute',
      right: -2,
      bottom: -2,
      width: 24,
      height: 24,
      borderRadius: 12,
      backgroundColor: colors.accent,
      alignItems: 'center',
      justifyContent: 'center',
      borderWidth: 2,
      borderColor: colors.surface,
    },
    inlineButton: { alignSelf: 'flex-start', marginTop: 8 },
    divider: { height: 1, backgroundColor: colors.divider, marginVertical: 16 },
    accountDivider: { height: 1, backgroundColor: colors.divider, marginVertical: 16 },
    optionRow: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12, paddingHorizontal: 4, borderRadius: 12 },
    rowDivider: { borderTopWidth: 1, borderTopColor: colors.divider, borderRadius: 0 },
    rowHover: { backgroundColor: colors.surfaceMuted },
    optionLabel: { ...Type.headline, fontSize: 15, color: colors.text },
    optionLabelSelected: { color: colors.primaryText },
    optionDescription: { fontSize: 13, lineHeight: 18, color: colors.textSecondary, marginTop: 2 },
    nameInputRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginTop: 10 },
    deletePassword: { flex: 0, marginTop: 12 },
    nameInput: {
      flex: 1,
      minHeight: 46,
      borderWidth: 1,
      borderColor: colors.border,
      borderRadius: 14,
      paddingHorizontal: 14,
      fontSize: 15,
      color: colors.text,
      backgroundColor: colors.surfaceSunken,
    },
    themeStyle: { gap: 8, marginBottom: 18 },
    themeStyleRow: { flexDirection: 'row', gap: 8 },
    themeStyleOption: { flex: 1, minHeight: 46 },
    themeStyleText: { fontSize: 15 },
    themeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
    themeFamily: { ...Type.overline, color: colors.textTertiary, marginTop: 14, marginBottom: 8 },
    legacyLevel: { marginTop: -4, marginBottom: 10 },
    themeGridDesktop: { flexWrap: 'wrap' },
    zoomOptions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginTop: 8 },
    zoomOption: { minWidth: 54, minHeight: 40, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 10, borderRadius: 12, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    zoomOptionSelected: { borderColor: colors.primary, backgroundColor: colors.primarySubtle },
    zoomText: { fontSize: 13, fontWeight: '700', color: colors.textSecondary },
    zoomTextSelected: { color: colors.primaryText },
    themeCard: {
      borderRadius: 16,
      borderWidth: 2,
      borderColor: colors.hairline,
      backgroundColor: colors.surfaceMuted,
      padding: 8,
      gap: 10,
      ...webStyle(cssTransition('border-color, transform', MOTION.micro)),
    },
    themeCardMobile: { width: '48%', flexGrow: 1 },
    themeCardDesktop: { width: '31%', flexGrow: 1, minWidth: 180 },
    themeCardHover: { borderColor: colors.primaryBorder },
    themeCardSelected: { borderColor: colors.primary },
    themeText: { paddingHorizontal: 4, paddingBottom: 4 },
    themeTitleRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    themeLabel: { fontSize: 14, fontWeight: '800', color: colors.text },
    themeLabelSelected: { color: colors.primaryText },
    themeDescription: { fontSize: 11.5, lineHeight: 16, color: colors.textSecondary, marginTop: 2 },
    check: { width: 18, height: 18, borderRadius: 9, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
    swatch: { height: 74, borderRadius: 11, overflow: 'hidden', flexDirection: 'row' },
    swatchHalf: { flex: 1, padding: 10, justifyContent: 'flex-end' },
    swatchScene: webStyle({ backgroundSize: 'cover', backgroundPosition: 'center' }),
    swatchCard: { borderRadius: 7, padding: 7, gap: 4, borderWidth: 1 },
    swatchCardSmall: { width: '44%' },
    swatchLine: { height: 4, borderRadius: 2, width: '70%' },
    swatchLineShort: { width: '45%' },
    swatchPill: { height: 8, width: 26, borderRadius: 4, marginTop: 2 },
    radio: {
      width: 22,
      height: 22,
      borderRadius: 11,
      borderWidth: 2,
      borderColor: colors.borderStrong,
      alignItems: 'center',
      justifyContent: 'center',
    },
    radioSelected: { borderColor: colors.primary },
    radioDot: { width: 11, height: 11, borderRadius: 6, backgroundColor: colors.primary },
    signOutText: { color: colors.error },
    resetSuccess: { ...Type.callout, color: colors.primaryText, marginTop: 10 },
    resetAction: { alignItems: 'flex-start', marginTop: 14 },
    confirmActions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 10 },
    signInText: { color: colors.primaryText },
  });
}
