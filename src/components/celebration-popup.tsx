import { type Href, router, usePathname } from 'expo-router';
import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/button';
import { Enter } from '@/components/ui/enter';
import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import { ORadius } from '@/constants/originate';
import { elevation, Radius, type ThemeColors, Type } from '@/constants/theme';
import { markAccountNotificationsRead, useAccountNotifications } from '@/data/account-notifications';
import { QUIET } from '@/data/battle-invite-rules';
import { clearCelebrations, closeCelebration, waitingCelebrations, watchCelebrations } from '@/data/celebration-queue';
import { cheersToShow } from '@/data/celebration-rules';
import { useNotificationPreferences } from '@/data/settings';
import { useAuth } from '@/hooks/use-auth';
import { useExperience } from '@/hooks/use-experience';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { freshLink } from '@/lib/routes';

// Congratulations and milestones slide down by themselves, one at a time (data/celebration-rules.ts).
// They wait during quizzes, mocks, games and battles. No extra listener: the bell is already live.
export function CelebrationPopup() {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const insets = useSafeAreaInsets();
  const originate = useExperience() === 'originate';
  const uid = useAuth().user?.uid ?? '';
  const pathname = usePathname();
  const cheersWanted = useNotificationPreferences().socialEngagement !== false;
  const notes = useAccountNotifications();
  const milestones = useSyncExternalStore(watchCelebrations, waitingCelebrations, waitingCelebrations);
  const [closed, setClosed] = useState<ReadonlySet<string>>(() => new Set());
  const [now] = useState(() => Date.now());

  // Another learner signing in on this browser must not see the last one's milestones.
  const owner = useRef(uid);
  useEffect(() => {
    if (owner.current && owner.current !== uid) clearCelebrations();
    owner.current = uid;
  }, [uid]);

  const all = uid ? [...milestones, ...(cheersWanted ? cheersToShow(notes, closed, now) : [])] : [];
  const current = QUIET.test(pathname) ? undefined : all[0];
  if (!current) return null;

  const close = () => {
    setClosed((old) => new Set(old).add(current.id));
    closeCelebration(current.id);
    // Seen here, so the bell does not count it as unread.
    void markAccountNotificationsRead([current.id]);
  };

  return (
    <View style={[styles.layer, { top: insets.top + 12 }]} pointerEvents="box-none">
      <Enter key={current.id} style={styles.width}>
        <View style={[styles.card, elevation(colors, 3), originate && styles.originateCard]} accessibilityRole="alert" accessibilityLiveRegion="polite">
          <View style={styles.row}>
            <View style={styles.mark}><Icon name="achievement" size={22} color={colors.accentText} /></View>
            <View style={styles.flex}>
              <Text style={styles.title}>{current.title}</Text>
              <Text style={styles.text}>{current.body}</Text>
              {all.length > 1 ? <Text style={styles.more}>{all.length - 1} more to see</Text> : null}
            </View>
            <Interactive onPress={close} accessibilityRole="button" accessibilityLabel="Close" style={styles.x}><Icon name="close" size={16} color={colors.textSecondary} /></Interactive>
          </View>
          <View style={styles.row}>
            <Button label={current.action} onPress={() => { close(); router.push(freshLink(current.href) as Href); }} style={styles.flex} />
            <Button label="Close" variant="secondary" onPress={close} style={styles.flex} />
          </View>
        </View>
      </Enter>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    // Under the battle challenge (zIndex 80), which has a clock running.
    layer: { position: 'absolute', left: 0, right: 0, zIndex: 70, alignItems: 'center', paddingHorizontal: 12 },
    width: { width: '100%', maxWidth: 420 },
    // The same surface, border and corners as the app's other pop-ups (ui/sheet.tsx), so it wears the learner's theme and interface.
    card: { gap: 12, padding: 16, borderRadius: Radius.xl, borderWidth: 1, borderColor: colors.hairline, backgroundColor: colors.surfaceElevated },
    originateCard: { borderRadius: ORadius.overlay, borderColor: colors.border },
    row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    flex: { flex: 1, minWidth: 0, gap: 3 },
    mark: { width: 44, height: 44, borderRadius: Radius.lg, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.accentSubtle },
    title: { ...Type.headline, color: colors.text },
    text: { fontSize: 13.5, lineHeight: 19, color: colors.textSecondary },
    more: { fontSize: 12.5, color: colors.textSecondary },
    x: { alignSelf: 'flex-start', padding: 6, borderRadius: 999 },
  });
}
