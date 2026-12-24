import { type ReactNode, useEffect, useRef } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Card } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import { webStyle } from '@/components/ui/web';
import { Type, type ThemeColors } from '@/constants/theme';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

export type Feedback = { tone: 'good' | 'bad' | 'plain'; text: string } | null;

export function Stars({ count, size = 18 }: { count: number; size?: number }) {
  const colors = useTheme();
  return (
    <View style={{ flexDirection: 'row', gap: 2 }} accessible accessibilityLabel={`${count} of 3 stars`}>
      {[1, 2, 3].map((n) => <Icon key={n} name="star" size={size} filled={n <= count} color={n <= count ? colors.stateMastered : colors.borderStrong} />)}
    </View>
  );
}

/** The panel that stays at the bottom of the window while the learner looks at the map. */
export function Tray({ children, feedback }: { children: ReactNode; feedback?: Feedback }) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={[styles.tray, webStyle({ position: 'sticky', bottom: 0 })]}>
      {feedback ? <Text accessibilityLiveRegion="polite" style={[styles.feedback, feedback.tone === 'good' && styles.good, feedback.tone === 'bad' && styles.bad]}>{feedback.text}</Text> : null}
      {children}
    </View>
  );
}

export function LevelDone({ stars, title, message, missed, next, onAgain, onMap, mapLabel = 'Back to the map' }: {
  stars: number;
  title: string;
  message: string;
  missed?: { title: string; items: string[] };
  next?: { label: string; onPress: () => void };
  onAgain: () => void;
  onMap: () => void;
  mapLabel?: string;
}) {
  const styles = useThemedStyles(createStyles);
  const ref = useRef<View>(null);
  useEffect(() => { (ref.current as unknown as HTMLElement | null)?.scrollIntoView?.({ block: 'center', behavior: 'smooth' }); }, []);
  return (
    <View ref={ref}>
      <Card style={styles.done}>
        <Stars count={stars} size={34} />
        <Text style={styles.title} accessibilityRole="header">{title}</Text>
        <Text style={styles.body}>{message}</Text>
        {missed?.items.length ? (
          <View style={styles.missed}>
            <Text style={styles.strong}>{missed.title}</Text>
            {missed.items.map((item) => <Text key={item} style={styles.body}>{item}</Text>)}
          </View>
        ) : null}
        {next ? <Button label={next.label} trailing="→" onPress={next.onPress} fullWidth /> : null}
        <View style={styles.row}>
          <Button label="Play it again" variant="secondary" onPress={onAgain} style={styles.flex} />
          <Button label={mapLabel} variant="secondary" onPress={onMap} style={styles.flex} />
        </View>
      </Card>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    flex: { flexGrow: 1, flexBasis: 140 },
    tray: { zIndex: 5, gap: 10, marginTop: 18, marginHorizontal: -4, padding: 14, borderRadius: 16, borderWidth: 1, borderColor: colors.borderStrong, backgroundColor: colors.surfaceElevated },
    feedback: { fontSize: 14, lineHeight: 20, color: colors.textSecondary },
    good: { color: colors.successText, fontWeight: '600' },
    bad: { color: colors.error, fontWeight: '600' },
    done: { gap: 12, alignItems: 'center', marginTop: 18 },
    title: { ...Type.title2, color: colors.text, textAlign: 'center' },
    body: { ...Type.body, color: colors.textSecondary },
    strong: { ...Type.body, fontWeight: '700', color: colors.text },
    missed: { alignSelf: 'stretch', gap: 4 },
    row: { alignSelf: 'stretch', flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  });
}
