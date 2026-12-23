import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import { setPushNotificationsPreference, usePushNotificationsPreference } from '@/data/settings';
import { setLaunchCard, useLaunchCard } from '@/data/feature-cards';
import { useCornerCard } from '@/hooks/use-corner-card';
import { useAuth } from '@/hooks/use-auth';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { enableDeviceNotifications } from '@/lib/device-notifications';

// Offers to turn on notifications on this phone or laptop, so new messages, league promotions and
// streak reminders reach the learner. components/launch-card.tsx decides when: at most once a week, on
// an opening of its own, and only after a first lesson (owner, 2026-12-23). The browser's own
// permission prompt only appears after they tap "Turn on" (browsers require a tap).

const KEY = 'grateapex_notification_prompt'; // when "Not now" was last tapped
const ASK_AGAIN_MS = 7 * 86_400_000;
/** Counts as a "Not now": used when the introduction has just asked. */
export async function snoozeNotificationPrompt() {
  await AsyncStorage.setItem(KEY, String(Date.now())).catch(() => {});
}

const permission = () => (Platform.OS === 'web' && typeof window !== 'undefined' && 'Notification' in window ? Notification.permission : null);

/** Whether to offer them on this opening: possible here, still off, a lesson finished, and not asked this week. */
export async function notificationsDue(enabled: boolean, lessonsCompleted: number): Promise<boolean> {
  if (enabled || lessonsCompleted < 1 || permission() === null) return false;
  const last = await AsyncStorage.getItem(KEY).catch(() => null);
  return !last || Date.now() - Number(last) > ASK_AGAIN_MS;
}

export function NotificationPrompt() {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const { desktop, hidden, place } = useCornerCard();
  const due = useLaunchCard()?.kind === 'notifications';
  const { user } = useAuth();
  const enabled = usePushNotificationsPreference();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  if (!due || enabled || !user || hidden) return null;

  async function turnOn() {
    setBusy(true);
    try {
      const result = await enableDeviceNotifications();
      await setPushNotificationsPreference(result.granted);
      if (result.granted) setLaunchCard(null);
      else setMessage(result.message ?? 'Notifications are off. You can allow them later in your browser settings.');
    } finally {
      setBusy(false);
    }
  }

  function notNow() {
    void AsyncStorage.setItem(KEY, String(Date.now())).catch(() => {});
    setLaunchCard(null);
  }

  return (
    <View style={[styles.card, place]} accessibilityRole="alert">
      <View style={styles.head}>
        <View style={styles.icon}><Icon name="bell" size={18} color={colors.onPrimary} /></View>
        <View style={styles.flex}>
          <Text style={styles.title}>Turn on notifications</Text>
          <Text style={styles.text}>Get alerts on this {desktop ? 'computer' : 'phone'} for new messages, league promotions and your streak.</Text>
        </View>
      </View>
      {message ? <Text style={styles.note}>{message}</Text> : null}
      <View style={styles.actions}>
        <Button label="Not now" variant="ghost" size="sm" onPress={notNow} />
        <Button label="Turn on" size="sm" loading={busy} onPress={() => void turnOn()} />
      </View>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    card: { zIndex: 65, gap: 10, padding: 14, borderRadius: 18, backgroundColor: colors.surfaceElevated, borderWidth: 1, borderColor: colors.border, boxShadow: `0px 12px 32px ${colors.shadowStrong}` },
    head: { flexDirection: 'row', gap: 12, alignItems: 'flex-start' },
    icon: { width: 36, height: 36, borderRadius: 18, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary },
    flex: { flex: 1, minWidth: 0, gap: 2 },
    title: { ...Type.headline, color: colors.text },
    text: { fontSize: 13, lineHeight: 18, color: colors.textSecondary },
    note: { fontSize: 12.5, color: colors.warningText },
    actions: { flexDirection: 'row', justifyContent: 'flex-end', gap: 8 },
  });
}
