import { type Href } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { LectureSource } from '@/components/learning/lecture-source';
import { PastBuiltIntro } from '@/components/learning/past-built-intro';
import { BackLink } from '@/components/learning/nav-bits';
import { useLayoutWidth } from '@/components/side-panel-store';
import { ClampText } from '@/components/ui/clamp-text';
import { Icon, type IconName } from '@/components/ui/icon';
import { PressableCard } from '@/components/ui/interactive';
import { Screen } from '@/components/ui/screen';
import { Text } from '@/components/ui/text';
import { TABLET_BREAKPOINT, Type, type ThemeColors } from '@/constants/theme';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

/**
 * Opening a lesson offers interactive learning, section-by-section reading, or a concise
 * summary (owner request, 2026-11-21).
 */
export function LessonStartChoice({
  kicker,
  title,
  description,
  source,
  lessonId,
  parts,
  sections,
  completed,
  learnDone = false,
  back,
  onLearn,
  onRead,
  onSummary,
  onTutor,
}: {
  kicker: string;
  title: string;
  description?: string;
  /** The lecture slides the lesson was built from (data/lesson-lecture.ts). */
  source?: string | null;
  /** The lesson's id, so a lesson built on past questions says so (data/past-built.ts). */
  lessonId?: string | null;
  parts: number;
  sections: number;
  completed: boolean;
  /** "Learn by answering" has been finished: it wears a tick. */
  learnDone?: boolean;
  back: Href;
  onLearn: () => void;
  onRead: () => void;
  onSummary: () => void;
  /** Opens the AI voice tutor, which teaches the lesson out loud. */
  onTutor?: () => void;
}) {
  const styles = useThemedStyles(createStyles);
  const wide = useLayoutWidth() >= TABLET_BREAKPOINT;
  return (
    <Screen width="content">
      <BackLink fallback={back} />
      <View style={styles.head}>
        <Text style={styles.kicker}>{kicker}</Text>
        <Text style={styles.title} accessibilityRole="header">{title}</Text>
        {description ? <ClampText style={styles.description}>{description}</ClampText> : null}
        <LectureSource text={source} lessonId={lessonId} style={styles.source} />
        <PastBuiltIntro lessonId={lessonId} />
      </View>
      <Text style={styles.question}>How do you want to study this lesson?</Text>
      <View style={styles.options}>
        {/* The best way in, first and brightest; the others are calmer. */}
        <Option
          main
          icon={learnDone ? 'check' : 'challenge'}
          title="Learn by answering"
          badge={learnDone ? '✓ Done' : completed ? undefined : 'Best the first time'}
          detail={`${parts} short part${parts === 1 ? '' : 's'}, with questions as you go.`}
          onPress={onLearn}
        />
        <View style={[styles.others, wide && styles.othersWide]}>
        <Option
          wide={wide}
          icon="book"
          title="Read section by section"
          detail={`${sections} section${sections === 1 ? '' : 's'}, one page at a time.`}
          onPress={onRead}
        />
        <Option
          wide={wide}
          icon="xp"
          title="LAMLA mode"
          detail="Last-minute revision, most-examined first."
          onPress={onSummary}
        />
        {onTutor ? (
          <Option
            wide={wide}
            icon="sparkle"
            title="AI voice tutor"
            detail="Taught out loud. Chrome, Edge and Safari."
            onPress={onTutor}
          />
        ) : null}
        </View>
      </View>
    </Screen>
  );
}

function Option({ icon, title, detail, badge, main = false, wide = false, onPress }: { icon: IconName; title: string; detail: string; badge?: string; main?: boolean; wide?: boolean; onPress: () => void }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  return (
    <PressableCard onPress={onPress} accessibilityRole="button" accessibilityLabel={[title, badge, detail].filter(Boolean).join('. ')} tone={main ? 'primary' : 'surface'} style={[styles.option, main && styles.optionMain, wide && styles.optionWide]}>
      <View style={[styles.optionIcon, main && styles.optionIconMain]}><Icon name={icon} size={main ? 26 : 22} color={main ? colors.onPrimary : colors.primaryText} filled={main} /></View>
      <View style={styles.flex}>
        {badge ? <Text style={styles.optionBadge}>{badge}</Text> : null}
        <Text style={[styles.optionTitle, main && styles.optionTitleMain]}>{title}</Text>
        <Text style={styles.optionDetail}>{detail}</Text>
      </View>
      <Icon name="chevronRight" size={20} color={main ? colors.primaryText : colors.textTertiary} />
    </PressableCard>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    flex: { flex: 1, minWidth: 0 },
    head: { gap: 6, marginTop: 8, marginBottom: 20 },
    kicker: { ...Type.overline, color: colors.primaryText },
    title: { ...Type.title1, color: colors.text },
    description: { fontSize: 15, lineHeight: 22, color: colors.textSecondary },
    source: { marginTop: 2 },
    question: { ...Type.headline, color: colors.text, marginBottom: 10 },
    options: { gap: 12 },
    others: { gap: 12 },
    othersWide: { flexDirection: 'row', flexWrap: 'wrap' },
    // Side by side only when there is room: in a column a flex basis would be a height.
    optionWide: { flexGrow: 1, flexBasis: 280 },
    option: { flexDirection: 'row', alignItems: 'center', gap: 14 },
    optionMain: { paddingVertical: 22 },
    optionIcon: { width: 44, height: 44, borderRadius: 22, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primarySubtle },
    optionIconMain: { width: 56, height: 56, borderRadius: 28, backgroundColor: colors.primary },
    optionBadge: { fontSize: 12.5, lineHeight: 17, fontWeight: '600', color: colors.primaryText, marginBottom: 2 },
    optionTitle: { ...Type.headline, fontSize: 17, color: colors.text },
    optionTitleMain: { ...Type.title2 },
    optionDetail: { fontSize: 13.5, lineHeight: 19, color: colors.textSecondary, marginTop: 2 },
  });
}
