// Anatomy drills (2026-10-28): learning where things are without reading
// lists. "Stack the layers", "What gets hit?" and "Find it" run in the quiz engine
// (/learn/quiz?exam=drill…) with 3D models and lecture diagrams (drill-stage.tsx); "Why is it there?" are flip cards here, each
// with "Ask AI more". Content: src/data/anatomy-drills/.
import { router } from 'expo-router';
import { lazy, Suspense, useMemo, useState, useSyncExternalStore } from 'react';
import { StyleSheet, View } from 'react-native';

import { AiQuestionButton } from '@/components/learning/ai-study';
import { CourseCoverImage } from '@/components/learning/course-cover';
import { Button } from '@/components/ui/button';
import { Icon, type IconName } from '@/components/ui/icon';
import { Card, Interactive } from '@/components/ui/interactive';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { lessonToText } from '@/data/ai-study';
import { ANATOMY_DRILLS_COVER } from '@/data/course-covers';
import { type DrillKind, drillQuestions, EMBRYOLOGY, type TopicDrills, type WhyCard } from '@/data/anatomy-drills';
import { findLesson } from '@/data/curriculum';
import { DRILL_SIZES, drillLength, drillTitle, type MicroDrill } from '@/data/exam-practice-rules';
import { MICRO_DRILLS, micrographQuestions, microSetsFor } from '@/data/micrographs';
import { drillSize, setDrillSize, subscribeDrillSize } from '@/data/drill-size';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { routes } from '@/lib/routes';

// The picture behind a reason (3D model or lecture diagram): only downloaded when a card is turned over.
const WhyPicture = lazy(() => import('@/components/learning/drill-stage').then((module) => ({ default: module.WhyPicture })));
const DrillPhoto = lazy(() => import('@/components/learning/drill-after').then((module) => ({ default: module.DrillPhoto })));

/** What the flip cards are called: Embryology asks about time, the rest about place. */
export const whyTitle = (topicId: string) => (topicId === EMBRYOLOGY ? 'Why does it happen?' : 'Why is it there?');

/** The four ways in, for one topic (drills page and topic page). */
export function DrillLaunchers({ drills, compact, hideWhy }: { drills: TopicDrills; compact?: boolean; hideWhy?: boolean }) {
  const styles = useThemedStyles(createStyles);
  const size = useSyncExternalStore(subscribeDrillSize, drillSize, drillSize);
  const topicId = drills.topicId;
  const time = topicId === EMBRYOLOGY;
  const quiz: { icon: IconName; drill: DrillKind; detail: string }[] = time
    ? [
        { icon: 'grid', drill: 'layers', detail: 'Put the steps of development in the order they happen.' },
        { icon: 'clock', drill: 'when', detail: 'An event is given: pick when it happens, then see it on a timeline of the pregnancy.' },
        { icon: 'warning', drill: 'cases', detail: 'One step fails: work out what the baby, or the pregnancy, is left with.' },
      ]
    : [
        { icon: 'grid', drill: 'layers', detail: 'Put structures in order — front to back, outside in, along a route.' },
        { icon: 'warning', drill: 'cases', detail: 'An injury, a needle, a blockage: work out what it reaches or what follows.' },
        { icon: 'search', drill: 'find', detail: 'A name is given: tap the part on a 3D model or a lecture diagram, as in a practical exam.' },
      ];
  const items: { icon: IconName; title: string; detail: string; count: number; why?: boolean; onPress: () => void }[] = [
    ...quiz.map(({ icon, drill, detail }) => ({ icon, title: drillTitle(topicId, drill), detail, count: drillQuestions(topicId, drill).length, onPress: () => router.push(routes.exam({ kind: 'drill', topic: topicId, drill, size })) })),
    {
      icon: 'info',
      title: whyTitle(topicId),
      detail: time ? 'The reason behind a step. Reasons stick far better than lists.' : 'The reason behind a position. Reasons stick far better than lists.',
      count: drills.why.length,
      why: true,
      onPress: () => router.push(routes.anatomyDrills(topicId)),
    },
  ];
  return (
    <View style={[styles.launchers, compact && styles.launchersCompact]}>
      <DrillSizePicker />
      {items.filter((item) => !(hideWhy && item.why)).map((item) => (
        <LaunchRow key={item.title} icon={item.icon} title={item.title} detail={item.detail} count={item.count} asks={item.why ? undefined : drillLength(size, item.count)} onPress={item.onPress} compact={compact} />
      ))}
    </View>
  );
}

/** How many questions a drill asks (the learner's last choice, shared by every drill). */
function DrillSizePicker() {
  const styles = useThemedStyles(createStyles);
  const size = useSyncExternalStore(subscribeDrillSize, drillSize, drillSize);
  return (
    <View style={styles.size}>
      <Text style={styles.sizeLabel}>How many questions?</Text>
      <SegmentedControl label="How many questions?" options={DRILL_SIZES.map((value) => ({ value: String(value), label: value ? String(value) : 'All' }))} value={String(size)} onChange={(value) => setDrillSize(Number(value))} />
    </View>
  );
}

const MICRO_ICON: Record<MicroDrill, IconName> = { name: 'image', work: 'search', same: 'grid', tap: 'pin' };

/** The micrograph drills (2026-12-23; data/micrographs). `scope`: a set, a Microanatomy topic or 'all'. */
export function MicrographLaunchers({ scope, scopes, onScope, compact }: { scope: string; scopes: readonly { id: string; title: string }[]; onScope: (id: string) => void; compact?: boolean }) {
  const styles = useThemedStyles(createStyles);
  const size = useSyncExternalStore(subscribeDrillSize, drillSize, drillSize);
  return (
    <View style={[styles.launchers, compact && styles.launchersCompact]}>
      {scopes.length > 1 ? (
        <View style={styles.scopes} accessibilityRole="tablist">
          {scopes.map((item) => {
            const on = item.id === scope;
            return (
              <Interactive key={item.id} onPress={() => onScope(item.id)} accessibilityRole="tab" accessibilityState={{ selected: on }} style={({ hovered }) => [styles.scope, on && styles.scopeOn, hovered && !on && styles.scopeHover]}>
                <Text style={[styles.scopeText, on && styles.scopeTextOn]}>{item.title}</Text>
              </Interactive>
            );
          })}
        </View>
      ) : null}
      <DrillSizePicker />
      {MICRO_DRILLS.map((drill) => {
        const count = micrographQuestions(scope, drill.id).length;
        return <LaunchRow key={drill.id} icon={MICRO_ICON[drill.id]} title={drill.title} detail={drill.detail} count={count} asks={drillLength(size, count)} picture={false} onPress={() => router.push(routes.exam({ kind: 'micro', scope, drill: drill.id, size }))} compact={compact} />;
      })}
    </View>
  );
}

/** The micrograph drills of one Microanatomy topic (its page): each of its sets, or all of them mixed. */
export function TopicMicrographs({ topicId }: { topicId: string }) {
  const sets = microSetsFor(topicId);
  const [scope, setScope] = useState(topicId);
  return <MicrographLaunchers compact scope={scope} scopes={sets.length > 1 ? [{ id: topicId, title: 'All mixed' }, ...sets] : []} onScope={setScope} />;
}

function LaunchRow({ icon, title, detail, count, asks, onPress, compact, picture = true }: { picture?: boolean; icon: IconName; title: string; detail: string; count: number; asks?: number; onPress: () => void; compact?: boolean }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  return (
    <Interactive
      onPress={onPress}
      disabled={count === 0}
      accessibilityLabel={asks === undefined ? `${title}: ${count}` : `${title}: ${asks} of ${count} questions`}
      style={({ hovered }) => [styles.launch, hovered && styles.launchHover]}
    >
      {/* The woodcut anatomy figure on every drill button (owner, 2026-12-22), shown whole. */}
      {picture ? <CourseCoverImage cover={ANATOMY_DRILLS_COVER} style={styles.launchPicture} /> : <View style={styles.launchIcon}><Icon name={icon} size={18} color={colors.primaryText} /></View>}
      <View style={styles.flex}>
        <Text style={styles.launchTitle}>{title}</Text>
        {!compact ? <Text style={styles.muted}>{detail}</Text> : null}
      </View>
      <Text style={styles.count}>{asks === undefined || asks === count ? count : `${asks} of ${count}`}</Text>
      <Icon name="chevronRight" size={16} color={colors.textTertiary} />
    </Interactive>
  );
}

/** "Why is it there?": one card at a time — think of the reason, then reveal it. */
export function WhyCards({ cards, topicId }: { cards: readonly WhyCard[]; topicId: string }) {
  const styles = useThemedStyles(createStyles);
  const [index, setIndex] = useState(0);
  const [shown, setShown] = useState(false);
  const [knew, setKnew] = useState<Record<string, boolean>>({});
  const card = cards[Math.min(index, cards.length - 1)];
  const lesson = card ? findLesson(card.lessonId)?.lesson : undefined;
  const aiLesson = useMemo(() => (lesson ? { id: lesson.id, title: lesson.title, text: lessonToText(lesson) } : null), [lesson]);
  if (!card) return null;
  const rated = Object.keys(knew).length;
  const known = Object.values(knew).filter(Boolean).length;

  function go(next: number) {
    setIndex((next + cards.length) % cards.length);
    setShown(false);
  }

  function rate(value: boolean) {
    setKnew((previous) => ({ ...previous, [card.id]: value }));
    go(index + 1);
  }

  return (
    <Card style={styles.why}>
      <View style={styles.whyHead}>
        <Text style={styles.kicker}>
          {whyTitle(topicId).toUpperCase()} · {index + 1} OF {cards.length}
        </Text>
        {rated > 0 ? <Text style={styles.muted}>{known} of {rated} known</Text> : null}
      </View>
      <Text style={styles.whyQuestion}>{card.question}</Text>
      {lesson ? <Text style={styles.muted}>From {lesson.title}</Text> : null}
      {shown ? (
        <>
          <View style={styles.answer}>
            <Text style={styles.answerText}>{card.answer}</Text>
          </View>
          <Suspense fallback={null}>
            {card.picture ? <DrillPhoto key={card.id} topicId={topicId} kind="why" id={card.id} /> : <WhyPicture key={card.id} topicId={topicId} id={card.id} />}
          </Suspense>
          <View style={styles.row}>
            <Button label="I knew it" size="sm" onPress={() => rate(true)} />
            <Button label="Not yet" size="sm" variant="secondary" onPress={() => rate(false)} />
            {aiLesson ? (
              <AiQuestionButton
                lesson={aiLesson}
                focus={card.question}
                question={`${card.question} Explain the reason from the lecture in a few simple steps, then give me one way to remember it.`}
                label="Ask AI more"
                title={whyTitle(topicId)}
                hint="Ask AI explains the reason using this lesson"
              />
            ) : null}
          </View>
        </>
      ) : (
        <View style={styles.row}>
          <Button label="Show the reason" size="sm" onPress={() => setShown(true)} />
          <Text style={styles.muted}>Say your reason out loud first.</Text>
        </View>
      )}
      <View style={styles.row}>
        <Button label="Previous" size="sm" variant="ghost" onPress={() => go(index - 1)} />
        <Button label="Next" size="sm" variant="ghost" onPress={() => go(index + 1)} />
      </View>
    </Card>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    flex: { flex: 1, minWidth: 0 },
    launchers: { gap: 8 },
    scopes: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 6 },
    scope: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 999, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    scopeOn: { backgroundColor: colors.primary, borderColor: colors.primary },
    scopeHover: { borderColor: colors.primaryBorder },
    scopeText: { fontSize: 13, fontWeight: '600', color: colors.text },
    scopeTextOn: { color: colors.onPrimary },
    launchIcon: { width: 38, height: 38, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primarySubtle },
    size: { gap: 6, marginBottom: 4 },
    sizeLabel: { fontSize: 13, fontWeight: '600', color: colors.text },
    launchersCompact: { gap: 4 },
    launch: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 10, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    launchHover: { borderColor: colors.primaryBorder },
    // The woodcut figure on each drill button, shown whole (aspect ratio of the file: 464 x 720).
    launchPicture: { width: 38, height: 59, borderRadius: 8 },
    launchTitle: { fontSize: 15, fontWeight: '700', color: colors.text },
    count: { fontSize: 13, fontWeight: '700', color: colors.textSecondary },
    muted: { fontSize: 12.5, lineHeight: 18, color: colors.textSecondary },
    kicker: { fontSize: 11, fontWeight: '800', letterSpacing: 1.1, color: colors.textTertiary },
    why: { gap: 10 },
    whyHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
    whyQuestion: { fontSize: 17, lineHeight: 24, fontWeight: '700', color: colors.text },
    answer: { padding: 12, borderRadius: 8, backgroundColor: colors.surfaceMuted },
    answerText: { fontSize: 15, lineHeight: 22, color: colors.text },
    row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
  });
}
