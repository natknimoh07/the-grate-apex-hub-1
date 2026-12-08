import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from 'react-native-reanimated';

import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Pill } from '@/components/ui/pill';
import { Sheet } from '@/components/ui/sheet';
import { Text } from '@/components/ui/text';
import { MOTION } from '@/constants/motion';
import { Radius, Type, type ThemeColors } from '@/constants/theme';
import { activeTimetable, dayLabel, isExamClass, papersWithStatus, timeLabel, timetableVisible, type PaperStatus } from '@/data/exam-timetable-rules';
import type { ExamClass } from '@/data/exam-timetables';
import { setPushNotificationsPreference, usePushNotificationsPreference } from '@/data/settings';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { enableDeviceNotifications } from '@/lib/device-notifications';

// "Mid-Sem Timetable" on the Study page (owner, 2026-12-08): the learner's own
// class's papers (HB1 or HB2 only), each marked written, in progress, today or
// next. Hidden for other classes, and gone 2 hours after the class's last paper
// (fading out if it ends while on screen). The papers are in data/exam-timetables.ts.
export function ExamTimetableButton({ classId, now, autoOpen = false }: { classId: unknown; now: number; autoOpen?: boolean }) {
  const colors = useTheme();
  const timetable = activeTimetable();
  const visible = timetableVisible(timetable, classId, now);
  const [open, setOpen] = useState(false);
  // Still on screen while fading out after the last paper.
  const [shown, setShown] = useState(visible);
  const opacity = useSharedValue(visible ? 1 : 0);
  const reduceMotion = useReducedMotion();
  const fade = useAnimatedStyle(() => ({ opacity: opacity.value }));

  // Opened from an exam reminder (/learn?open=timetable).
  useEffect(() => {
    if (autoOpen && visible) queueMicrotask(() => setOpen(true));
  }, [autoOpen, visible]);

  useEffect(() => {
    const duration = reduceMotion ? 0 : MOTION.standard;
    if (visible) {
      // Shown (also when the class arrives after the page).
      queueMicrotask(() => setShown(true));
      opacity.value = withTiming(1, { duration });
      return;
    }
    // The last paper ended while the page was open: close and fade out.
    queueMicrotask(() => setOpen(false));
    opacity.value = withTiming(0, { duration });
    const timer = setTimeout(() => setShown(false), duration);
    return () => clearTimeout(timer);
  }, [visible, opacity, reduceMotion]);

  if (!timetable || !isExamClass(classId) || !(visible || shown)) return null;

  return (
    <Animated.View style={fade}>
      <Button
        label="Mid-Sem Timetable"
        variant="secondary"
        size="sm"
        icon={<Icon name="calendar" size={16} color={colors.text} />}
        onPress={() => setOpen(true)}
        accessibilityLabel={`${timetable.title} timetable`}
      />
      {visible ? <TimetableSheet visible={open} onClose={() => setOpen(false)} classId={classId} now={now} /> : null}
    </Animated.View>
  );
}

const BADGES: Record<Exclude<PaperStatus, 'upcoming'>, { label: string; tone: 'primary' | 'success' }> = {
  written: { label: 'Written', tone: 'success' },
  now: { label: 'In progress', tone: 'primary' },
  today: { label: 'Today', tone: 'primary' },
  next: { label: 'Next', tone: 'primary' },
};

function TimetableSheet({ visible, onClose, classId, now }: { visible: boolean; onClose: () => void; classId: ExamClass; now: number }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const timetable = activeTimetable()!;
  const papers = papersWithStatus(timetable, classId, now);
  const days = [...new Set(papers.map((item) => item.paper.date))];
  const written = papers.filter((item) => item.status === 'written').length;

  return (
    <Sheet visible={visible} onClose={onClose} title={timetable.title} subtitle={`${classId} · ${timetable.period} · ${written} of ${papers.length} written`} width={560}>
      <View style={styles.body}>
        <Reminders />
        {days.map((date) => (
          <View key={date} style={styles.day}>
            <Text style={styles.dayLabel}>{dayLabel(date)}</Text>
            {papers.filter((item) => item.paper.date === date).map(({ paper, status }) => {
              const badge = status === 'upcoming' ? null : BADGES[status];
              const done = status === 'written';
              const highlight = status === 'now' || status === 'today' || status === 'next';
              return (
                <View key={paper.id} style={[styles.paper, highlight && styles.paperHighlight, done && styles.paperDone]}>
                  <View style={styles.paperHead}>
                    <Text style={[styles.course, done && styles.muted]} numberOfLines={2}>
                      {paper.course} <Text style={styles.code}>{paper.code}</Text>
                    </Text>
                    {badge ? (
                      <View style={styles.badge}>
                        {done ? <Icon name="check" size={14} color={colors.successText} /> : null}
                        <Pill label={badge.label} tone={badge.tone} />
                      </View>
                    ) : null}
                  </View>
                  <View style={styles.meta}>
                    <Icon name="clock" size={14} color={colors.textTertiary} />
                    <Text style={styles.metaText}>{timeLabel(paper)}</Text>
                  </View>
                  <View style={styles.meta}>
                    <Icon name="explore" size={14} color={colors.textTertiary} />
                    <Text style={styles.metaText}>{paper.venue}</Text>
                  </View>
                  {paper.note ? <Text style={styles.note}>{paper.note}</Text> : null}
                </View>
              );
            })}
          </View>
        ))}
        <View style={styles.notes}>
          <Text style={styles.dayLabel}>Before you go</Text>
          {timetable.notes.map((note) => (
            <Text key={note} style={styles.noteLine}>{`•  ${note}`}</Text>
          ))}
        </View>
      </View>
    </Sheet>
  );
}

/** Exam reminders use the app's device alerts (Settings → Notifications). */
function Reminders() {
  const styles = useThemedStyles(createStyles);
  const enabled = usePushNotificationsPreference();
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  if (enabled) return <Text style={styles.reminderOn}>Reminders are on: the morning of each exam day and an hour before each paper.</Text>;
  return (
    <View style={styles.reminder}>
      <Text style={styles.reminderText}>Get a reminder on each exam morning and an hour before each paper.</Text>
      <Button
        label="Turn on reminders"
        size="sm"
        variant="secondary"
        loading={busy}
        onPress={async () => {
          setBusy(true);
          setMessage(null);
          const result = await enableDeviceNotifications();
          await setPushNotificationsPreference(result.granted);
          if (!result.granted) setMessage(result.message ?? 'Reminders could not be turned on.');
          setBusy(false);
        }}
      />
      {message ? <Text style={styles.note}>{message}</Text> : null}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    body: { gap: 16, paddingBottom: 8 },
    day: { gap: 8 },
    dayLabel: { ...Type.caption, fontWeight: '600', color: colors.textSecondary, textTransform: 'uppercase', letterSpacing: 0.4 },
    paper: { gap: 4, padding: 12, borderRadius: Radius.sm, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    paperHighlight: { borderColor: colors.primary, backgroundColor: colors.primarySubtle },
    paperDone: { opacity: 0.6, backgroundColor: colors.surfaceMuted },
    paperHead: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 8 },
    course: { ...Type.headline, color: colors.text, flex: 1 },
    code: { ...Type.callout, fontWeight: '400', color: colors.textSecondary },
    muted: { color: colors.textSecondary },
    badge: { flexDirection: 'row', alignItems: 'center', gap: 4 },
    meta: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    metaText: { ...Type.callout, color: colors.textSecondary, flex: 1 },
    note: { ...Type.caption, color: colors.warningText },
    notes: { gap: 6, paddingTop: 4 },
    noteLine: { ...Type.caption, color: colors.textSecondary },
    reminder: { gap: 8, padding: 12, borderRadius: Radius.sm, backgroundColor: colors.surfaceMuted, alignItems: 'flex-start' },
    reminderText: { ...Type.callout, color: colors.text },
    reminderOn: { ...Type.caption, color: colors.textSecondary },
  });
}
