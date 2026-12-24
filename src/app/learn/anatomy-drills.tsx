import { router, useLocalSearchParams } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { DrillLaunchers, MicrographLaunchers, whyTitle, WhyCards } from '@/components/learning/anatomy-drills';
import { ComputerTip } from '@/components/learning/computer-tip';
import { BackLink } from '@/components/learning/nav-bits';
import { Interactive } from '@/components/ui/interactive';
import { PageHeader, Screen, SectionHeader } from '@/components/ui/screen';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { drillsFor, EMBRYOLOGY, grossDrills } from '@/data/anatomy-drills';
import { getTopic } from '@/data/curriculum';
import { MICRO_SETS, microSet, microSetsFor, scopeTitle } from '@/data/micrographs';
import { useThemedStyles } from '@/hooks/use-theme';
import { param, routes } from '@/lib/routes';

// /learn/anatomy-drills[?topic=<topic id>] or [?part=micro&set=<set or topic id>] — learning where things are without
// reading lists (owner, 2026-10-28): "Stack the layers", "What gets hit?"
// and "Find it" (run as quizzes, so answers count for memory and Review) and "Why is it
// there?" flip cards. Embryology (2026-12-24) has its own part: order, time, what goes wrong and why. Everything is written from the topic's own lessons.
export default function AnatomyDrillsScreen() {
  const styles = useThemedStyles(createStyles);
  const params = useLocalSearchParams<{ topic?: string | string[]; part?: string | string[]; set?: string | string[]; view?: string | string[] }>();
  const drills = drillsFor(param(params.topic)) ?? grossDrills[0];
  const topic = getTopic(drills.topicId);
  const micro = param(params.part) === 'micro';
  const embryo = !micro && drills.topicId === EMBRYOLOGY;
  const asked = param(params.set) ?? '';
  // A topic page opens this on its topic: with one set that is the set; with several, on everything of that topic.
  const inTopic = microSetsFor(asked);
  const scope = inTopic.length === 1 ? inTopic[0].id : inTopic.length || microSet(asked) ? asked : 'all';
  const scopes = [{ id: 'all', title: 'All mixed' }, ...(inTopic.length > 1 ? [{ id: asked, title: `All of ${scopeTitle(asked)}` }] : []), ...MICRO_SETS];

  // "Why is it there?" is a page of its own: only the cards (owner, 2026-12-24).
  if (param(params.view) === 'why') {
    return (
      <Screen width="learning">
        <BackLink fallback={routes.anatomyDrills(drills.topicId)} />
        <PageHeader eyebrow={topic?.title ?? 'Anatomy drills'} title={whyTitle(drills.topicId)} subtitle="Think of the reason first, then reveal it." />
        <WhyCards key={drills.topicId} cards={drills.why} topicId={drills.topicId} />
      </Screen>
    );
  }

  return (
    <Screen width="learning">
      <BackLink fallback={'/learn' as never} />
      <PageHeader
        eyebrow={micro ? 'Microanatomy' : embryo ? 'Embryology' : 'Gross anatomy'}
        title="Anatomy drills"
        subtitle={micro ? 'Learn the tissue, not the picture. Count the layers, look at the shape and the nuclei, and find what the cells surround: then you can name a slide you have never seen.' : embryo ? 'Embryology is a story told in days and weeks. Here you put the steps in order, learn when each one happens, work out what goes wrong when a step fails, and learn the reason behind it.' : 'Reading where things lie is the slow way to learn it. Here you build the order yourself, reason out what an injury would hit, find each part on 3D models and lecture diagrams, and learn the reason behind each position.'}
      />
      <SegmentedControl
        label="Which anatomy?"
        options={[{ value: 'gross', label: 'Gross anatomy' }, { value: 'micro', label: 'Microanatomy' }, { value: 'embryo', label: 'Embryology' }]}
        value={micro ? 'micro' : embryo ? 'embryo' : 'gross'}
        onChange={(value) => router.setParams({ part: value === 'micro' ? 'micro' : undefined, topic: value === 'embryo' ? EMBRYOLOGY : undefined })}
        style={styles.part}
      />
      {micro ? (
        <>
          <MicrographLaunchers scope={scope} scopes={scopes} onScope={(id) => router.setParams({ set: id })} />
          <Text style={styles.source}>The micrographs are from your lecture slides and practicals. If one looks wrongly named, use “Report a problem with this question” under it.</Text>
        </>
      ) : (
        <>
      {embryo ? null : <View style={styles.topics} accessibilityRole="tablist">
        {grossDrills.map((item) => {
          const on = item.topicId === drills.topicId;
          return (
            <Interactive
              key={item.topicId}
              onPress={() => router.setParams({ topic: item.topicId })}
              accessibilityRole="tab"
              accessibilityState={{ selected: on }}
              style={({ hovered }) => [styles.chip, on && styles.chipOn, hovered && !on && styles.chipHover]}
            >
              <Text style={[styles.chipText, on && styles.chipTextOn]}>{getTopic(item.topicId)?.title ?? item.topicId}</Text>
            </Interactive>
          );
        })}
      </View>}
      <SectionHeader title={topic?.title ?? 'Drills'} subtitle="Answers count towards your memory of each idea, like any quiz." right={topic ? <Text style={styles.link} onPress={() => router.push(routes.topic(topic.id))}>Open topic</Text> : undefined} />
      {embryo ? null : <ComputerTip id="drills" />}
      <DrillLaunchers drills={drills} />
        </>
      )}
    </Screen>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    part: { marginBottom: 14 },
    source: { fontSize: 12.5, lineHeight: 18, color: colors.textSecondary, marginTop: 14 },
    topics: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginBottom: 12 },
    chip: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: 999, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    chipOn: { backgroundColor: colors.primary, borderColor: colors.primary },
    chipHover: { borderColor: colors.primaryBorder },
    chipText: { fontSize: 13, fontWeight: '600', color: colors.text },
    chipTextOn: { color: colors.onPrimary },
    link: { fontSize: 13, fontWeight: '700', color: colors.primaryText },
  });
}
