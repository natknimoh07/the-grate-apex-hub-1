import AsyncStorage from '@react-native-async-storage/async-storage';
import { Image } from 'expo-image';
import { type ReactNode, useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { ExplainPoint } from '@/components/learning/explain-point';
import { AiExplain } from '@/components/learning/ai-explain';
import { Rich } from '@/components/learning/legacy-blocks';
import { splitAidLine, useWrongLine } from '@/components/learning/wrong-statement';
import { Button } from '@/components/ui/button';
import { Icon, type IconName } from '@/components/ui/icon';
import { Card, Interactive, PressableCard } from '@/components/ui/interactive';
import { Glow } from '@/components/ui/tile-grid';
import { Pill } from '@/components/ui/pill';
import { ProgressBar } from '@/components/ui/progress-bar';
import { RunChip, RunStrip } from '@/components/learning/run-pulse';
import { uriOf } from '@/components/learning/illustration';
import { Text, TextInput } from '@/components/ui/text';
import { webStyle } from '@/components/ui/web';
import { cssTransition } from '@/constants/motion';
import { Radius, Type, type ThemeColors } from '@/constants/theme';
import type { AiLessonText } from '@/data/ai-context';
import { CONFUSIONS } from '@/data/hb2-study';
import { cardCounts, type CardImage, type CardState, type Flashcard, nextLabel, rateCard, studyQueue } from '@/data/flashcards';
import { noteRun, useBestRun } from '@/data/best-run';
import { longestRun, recapCheer, runView } from '@/data/learning/cheers';
import { voiceOf } from '@/data/two-voices';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { saveSynced, syncedValue } from '@/data/account-sync';

// A lesson's study tools, from the original app (in this app's look): read it,
// flashcards with spaced repetition, the glossary, mnemonics, key facts and the
// lesson's step-by-step process. (The review calendar lives in Study.)

export type ToolTab = 'read' | 'cards' | 'glossary' | 'mnemonics' | 'facts' | 'steps' | 'practice' | 'ask' | 'aicards' | 'questions' | 'tutor' | 'learn' | 'lamla' | 'problems' | 'pathway' | 'kinetics' | 'identify';
export type ToolTabInfo = { id: ToolTab; label: string; icon: IconName; done?: boolean };

/** The ways to study a lesson, in one row that scrolls sideways on a phone (both lesson pages). */
export function LessonToolTabs<T extends string>({ tabs, active, onChange }: { tabs: readonly { id: T; label: string; icon: IconName; disabled?: boolean; done?: boolean }[]; active: T; onChange: (tab: T) => void }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabs} style={styles.tabsWrap}>
      {tabs.map((tab) => {
        const on = tab.id === active;
        // Ask AI and AI Tutor glow so learners notice them (owner, 2026-12-26 and 12-27).
        const lit = tab.id === 'ask' || tab.id === 'tutor';
        const button = (
          <Interactive key={tab.id} onPress={() => onChange(tab.id)} disabled={tab.disabled} accessibilityRole="tab" accessibilityState={{ selected: on }} accessibilityLabel={tab.done ? `${tab.label}, done` : tab.label} style={({ hovered, pressed }) => [styles.tab, lit && styles.tabLit, on && styles.tabOn, hovered && !on && styles.tabHover, pressed && styles.tabPressed]}>
            <Icon name={tab.icon} size={15} color={on ? colors.onPrimary : lit ? colors.accentText : colors.textSecondary} />
            <Text style={[styles.tabText, on && styles.tabTextOn]} numberOfLines={1}>{tab.label}</Text>
            {tab.done ? <View style={styles.tick}><Icon name="check" size={10} color="#FFFFFF" strokeWidth={3} /></View> : null}
          </Interactive>
        );
        return lit ? <Glow key={tab.id} name={tab.id === 'tutor' ? 'ai-tutor' : 'ask-ai'} color={colors.accentText} radius={999} active={!on}>{button}</Glow> : button;
      })}
    </ScrollView>
  );
}

// ── Glossary ─────────────────────────────────────────────────────────

export function GlossaryPanel({ glossary }: { glossary: readonly { term: string; meaning: string }[] }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const [query, setQuery] = useState('');
  const shown = glossary.filter((entry) => !query.trim() || `${entry.term} ${entry.meaning}`.toLowerCase().includes(query.trim().toLowerCase()));
  return (
    <View style={styles.panel}>
      <Text style={styles.panelTitle}>Glossary</Text>
      <Text style={styles.panelText}>Every key word in this lesson, A–Z.</Text>
      <TextInput value={query} onChangeText={setQuery} placeholder="Search the glossary" placeholderTextColor={colors.textTertiary} accessibilityLabel="Search the glossary" style={styles.search} />
      {shown.map((entry) => (
        <View key={entry.term} style={styles.glossRow}>
          <Text style={styles.glossTerm}>{entry.term}</Text>
          <Text style={styles.glossMeaning}>{entry.meaning}</Text>
        </View>
      ))}
      {shown.length === 0 ? <Text style={styles.panelText}>No key words match “{query.trim()}”.</Text> : null}
    </View>
  );
}

// ── Mnemonics and key facts ─────────────────────────────────────────

export function AidsPanel({ title, intro, groups }: { title: string; intro: string; groups: readonly { h: string; lines: readonly string[] }[] }) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.panel}>
      <Text style={styles.panelTitle}>{title}</Text>
      <Text style={styles.panelText}>{intro}</Text>
      {groups.map((group, index) => (
        <Card key={index} style={styles.aid}>
          <Rich x={group.h} style={styles.aidHead} />
          {group.lines.map((line, j) => (
            <View key={j}>
              <View style={styles.aidLineRow}>
                <View style={styles.bullet} />
                <AidText line={line} wrong={group.h === CONFUSIONS} />
              </View>
              {group.h === 'Asked in past papers' ? <ExplainPoint point={line} /> : null}
            </View>
          ))}
        </Card>
      ))}
    </View>
  );
}

/** A study-aid line. In "Common confusions" the wrong half is struck through, with what is right under it. */
function AidText({ line, wrong }: { line: string; wrong: boolean }) {
  const styles = useThemedStyles(createStyles);
  const struck = useWrongLine();
  const halves = wrong ? splitAidLine(line) : null;
  if (!halves) return <Rich x={line} style={styles.aidLine} />;
  return (
    <View style={styles.aidHalves}>
      <Rich x={halves[0]} style={[styles.aidHalf, styles.aidWrong, struck]} />
      <Rich x={halves[1]} style={styles.aidHalf} />
    </View>
  );
}

// ── Steps (the lesson's process, e.g. "How an enzyme catalyses a reaction") ─

export function StepsPanel({ steps }: { steps: { title: string; items: readonly { t: string; d: string }[] } }) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={styles.panel}>
      <Text style={styles.panelTitle}>{steps.title}</Text>
      <Text style={styles.panelText}>The process, one step at a time.</Text>
      {steps.items.map((item, index) => (
        <View key={index} style={styles.stepRow}>
          <View style={styles.stepRail}>
            <View style={styles.stepNode}><Text style={styles.stepNum}>{index + 1}</Text></View>
            {index < steps.items.length - 1 ? <View style={styles.stepLine} /> : null}
          </View>
          <View style={styles.stepBody}>
            <Rich x={item.t} style={styles.stepTitle} />
            <Rich x={item.d} style={styles.aidLine} />
          </View>
        </View>
      ))}
    </View>
  );
}

// ── Flashcards ──────────────────────────────────────────────────────

const STORE = 'grateapex_flashcards';

/** Two devices' card schedules together: for each card, the copy reviewed more often (then the later one). */
function mergeCardStates(a: Record<string, CardState>, b: Record<string, CardState>) {
  const out: Record<string, CardState> = { ...b };
  for (const [id, mine] of Object.entries(a)) {
    const theirs = out[id];
    const count = (state: CardState) => (state.reps ?? 0) + (state.lapses ?? 0);
    if (!theirs || count(mine) > count(theirs) || (count(mine) === count(theirs) && mine.due >= theirs.due)) out[id] = mine;
  }
  return out;
}
// Card text can hold the original mini-markup (<b>, <term …>): the AI gets plain words.
const plain = (value: string) => value.replace(/<[^>]+>/g, '').trim();
// Event-time helpers (kept outside the component: rendering itself stays pure).
const timeNow = () => Date.now();
const shuffled = <T,>(list: readonly T[]) => [...list].sort(() => Math.random() - 0.5);
// study: what is due, with its schedule;  quick/all: no schedule change;  missed: cards last marked wrong;
// review: a second look at the cards of the round just finished (all of them, or only the ones missed).
type Mode = 'study' | 'quick' | 'all' | 'missed' | 'review';
type Session = { mode: Mode; queue: Flashcard[]; index: number; flipped: boolean; scheduled: boolean; results: Record<string, boolean>; order: boolean[]; sitting: number };

export type FlashcardLabels = { title: string; intro: string; front: string; back: string; hint: string };
const TERM_LABELS: FlashcardLabels = {
  title: 'Flashcards',
  intro: 'Say the answer, flip, then mark it. Missed cards come back sooner.',
  front: 'QUESTION',
  back: 'ANSWER',
  hint: 'Say the answer out loud, then tap to flip.',
};

const CARD_KIND: Record<NonNullable<Flashcard['kind']>, string> = {
  term: 'KEY WORD', blank: 'FILL IN THE BLANK', key: 'KEY POINT', table: 'RECALL', fact: 'RECALL', step: 'PROCESS', picture: 'PICTURE', question: 'QUESTION',
};

function CardPicture({ image }: { image: CardImage }) {
  const styles = useThemedStyles(createStyles);
  return (
    <View style={[styles.cardPicture, { aspectRatio: image.w / image.h }]}>
      <Image source={{ uri: uriOf(image.src) }} style={StyleSheet.absoluteFill} contentFit="contain" transition={150} accessibilityIgnoresInvertColors accessibilityLabel="Picture to name" />
    </View>
  );
}

export function FlashcardsPanel({ cards, labels = TERM_LABELS, aiLesson, footer }: {
  cards: readonly Flashcard[];
  labels?: FlashcardLabels;
  /** Shows "Ask AI about this card" once a card is flipped. */ aiLesson?: AiLessonText | null;
  /** Under the choices (the lesson's "make your own cards" box). */ footer?: ReactNode;
}) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const [states, setStates] = useState<Record<string, CardState>>({});
  const [session, setSession] = useState<Session | null>(null);
  const bestRun = useBestRun();
  const [now, setNow] = useState(timeNow);

  useEffect(() => {
    let live = true;
    void (async () => {
      const local = JSON.parse((await AsyncStorage.getItem(STORE).catch(() => null)) ?? '{}') as Record<string, CardState>;
      if (live) setStates(local);
      // Cards studied on my other devices: for each card, the copy with more reviews (data/account-sync.ts).
      const remote = await syncedValue<Record<string, CardState>>('flashcards').catch(() => undefined);
      if (!remote || !live) return;
      const merged = mergeCardStates(local, remote);
      setStates(merged);
      void AsyncStorage.setItem(STORE, JSON.stringify(merged)).catch(() => {});
    })();
    return () => { live = false; };
  }, []);

  const counts = useMemo(() => cardCounts(cards, states, now), [cards, states, now]);
  const missed = useMemo(() => cards.filter((card) => states[card.id]?.last === 'again'), [cards, states]);
  const studyNow = useMemo(() => studyQueue(cards, states, now), [cards, states, now]);

  function begin(mode: Mode, queue: Flashcard[], scheduled: boolean) {
    if (queue.length) setSession({ mode, queue, index: 0, flipped: false, scheduled, results: {}, order: [], sitting: Math.floor(timeNow() / 1000) });
  }
  function start(mode: Mode) {
    const at = timeNow();
    setNow(at);
    if (mode === 'study') begin(mode, studyQueue(cards, states, at), true);
    else if (mode === 'quick') begin(mode, shuffled(cards).slice(0, 5), false);
    else if (mode === 'missed') begin(mode, missed, true);
    else begin(mode, shuffled(cards), false);
  }

  /** Right or wrong: right is "Good" on the schedule, wrong is "Again" (it comes back in minutes). */
  function answer(right: boolean) {
    if (!session) return;
    const card = session.queue[session.index];
    const at = timeNow();
    let queue = session.queue;
    if (session.scheduled) {
      const next = rateCard(states[card.id], right ? 'good' : 'again', at);
      const all = { ...states, [card.id]: next };
      setStates(all);
      void AsyncStorage.setItem(STORE, JSON.stringify(all)).catch(() => {});
      saveSynced('flashcards', all);
      // Like Anki: a card still in learning comes back later in this session.
      if (next.learning && next.due - at <= 20 * 60_000) queue = [...queue, card];
    }
    const order = [...session.order, right];
    // A run is measured against the longest one when it ends: at a miss, or with the deck.
    const view = runView(order.map((item) => ({ right: item })), bestRun, session.sitting);
    const over = view.ended || (session.index + 1 >= queue.length ? view.run : 0);
    if (over) void noteRun(over).catch(() => undefined);
    setNow(at);
    setSession({
      ...session, queue, index: session.index + 1, flipped: false, order,
      results: { ...session.results, [card.id]: right && session.results[card.id] !== false },
    });
  }

  if (!cards.length) {
    return (
      <View style={styles.panel}>
        <Text style={styles.panelTitle}>Flashcards</Text>
        <Text style={styles.panelText}>This lesson has no key words to make cards from yet.</Text>
        {footer}
      </View>
    );
  }

  // The end of a deck: how it went, then review everything or only what was missed.
  if (session && session.index >= session.queue.length) {
    const seen = [...new Map(session.queue.map((card) => [card.id, card])).values()];
    const wrong = seen.filter((card) => session.results[card.id] === false);
    const right = seen.length - wrong.length;
    const recap = recapCheer({ right, total: seen.length, longest: longestRun(session.order), voice: voiceOf(session.sitting) });
    return (
      <View style={styles.panel}>
        <Card style={styles.doneCard}>
          <Icon name="check" size={28} color={colors.successText} strokeWidth={2.6} />
          <Text style={styles.panelTitle}>{recap.title}</Text>
          <Text style={[styles.panelText, styles.centered]}>{recap.text}</Text>
          <Text style={styles.score}>{right} right · {wrong.length} missed</Text>
          <Text style={[styles.panelText, styles.centered]}>{session.scheduled ? 'Cards you missed come back soon; the ones you knew wait longer.' : 'Your schedule has not changed.'}</Text>
          <View style={styles.endActions}>
            {wrong.length > 0 ? <Button label={`Review the ${wrong.length} I missed`} onPress={() => begin('review', shuffled(wrong), false)} /> : null}
            <Button label={`Review all ${seen.length} cards`} variant={wrong.length > 0 ? 'secondary' : 'primary'} onPress={() => begin('review', shuffled(seen), false)} />
            <Button label="Done" variant="ghost" onPress={() => { setNow(timeNow()); setSession(null); }} />
          </View>
        </Card>
      </View>
    );
  }

  if (session) {
    const card = session.queue[session.index];
    const at = now;
    const run = runView(session.order.map((right) => ({ right })), bestRun, session.sitting);
    return (
      <View style={styles.panel}>
        <View style={styles.sessionHead}>
          <Text style={styles.sessionCount}>Card {session.index + 1} of {session.queue.length}{session.mode === 'review' ? ' · review' : ''}</Text>
          <Button label="End" variant="ghost" size="sm" onPress={() => { setNow(timeNow()); setSession(null); }} />
        </View>
        <ProgressBar value={session.queue.length ? session.index / session.queue.length : 0} height={5} label="Cards done" />
        <PressableCard onPress={() => setSession({ ...session, flipped: !session.flipped })} accessibilityLabel={session.flipped ? 'Card back. Tap to see the front' : 'Card front. Tap to flip'} style={styles.flashcard}>
          <Text style={styles.cardSide}>{session.flipped ? labels.back : (card.kind ? CARD_KIND[card.kind] : labels.front)}</Text>
          {card.from && !session.flipped ? <Text style={styles.cardFrom} numberOfLines={1}>{card.from}</Text> : null}
          {card.image ? <CardPicture image={card.image} /> : null}
          <Text style={session.flipped ? styles.cardBack : card.kind === 'blank' || card.kind === 'question' || (card.front.length > 90) ? styles.cardFrontLong : styles.cardFront}>{session.flipped ? card.back : card.front}</Text>
          {session.flipped && card.image?.credit ? <Text style={styles.cardHint}>Picture: {card.image.credit}</Text> : null}
          {!session.flipped ? <Text style={styles.cardHint}>{labels.hint}</Text> : null}
        </PressableCard>
        {session.flipped && aiLesson ? (
          <AiExplain key={`${card.id}:${session.index}`} item={{ kind: 'card', prompt: plain(card.front), correct: plain(card.back) }} getLesson={() => Promise.resolve(aiLesson)} />
        ) : null}
        {/* The run so far, by the buttons being tapped: what the last card did to it. */}
        {run.cheer && !session.flipped ? <RunStrip key={`run:${session.index}`} view={run} />
          : run.run > 1 ? <RunChip key={`run:${session.index}`} run={run.run} fresh={!session.flipped} />
          : run.ended && !session.flipped ? <Text style={styles.cardHint}>{run.note}</Text> : null}
        {session.flipped ? (
          <View style={styles.ratings}>
            <Interactive onPress={() => answer(false)} accessibilityRole="button" accessibilityLabel={`I missed it${session.scheduled ? `, back in ${nextLabel(states[card.id], 'again', at)}` : ''}`} style={[styles.verdict, { borderColor: colors.errorBorder }]}>
              <Icon name="close" size={20} color={colors.error} strokeWidth={2.6} />
              <Text style={styles.ratingLabel}>I missed it</Text>
              {session.scheduled ? <Text style={styles.ratingNext}>back in {nextLabel(states[card.id], 'again', at)}</Text> : null}
            </Interactive>
            <Interactive onPress={() => answer(true)} accessibilityRole="button" accessibilityLabel={`I got it right${session.scheduled ? `, next in ${nextLabel(states[card.id], 'good', at)}` : ''}`} style={[styles.verdict, { borderColor: colors.successBorder }]}>
              <Icon name="check" size={20} color={colors.successText} strokeWidth={2.6} />
              <Text style={styles.ratingLabel}>I got it right</Text>
              {session.scheduled ? <Text style={styles.ratingNext}>next in {nextLabel(states[card.id], 'good', at)}</Text> : null}
            </Interactive>
          </View>
        ) : (
          <Button label="Flip" variant="secondary" onPress={() => setSession({ ...session, flipped: true })} />
        )}
      </View>
    );
  }

  const pictures = cards.filter((card) => card.image).length;
  const options: { mode: Mode; title: string; detail: string; icon: IconName; disabled?: boolean }[] = [
    { mode: 'study', title: `Study now (${studyNow.length})`, detail: `${counts.fresh} new · ${counts.learning} learning · ${counts.due} to review`, icon: 'reinforce', disabled: studyNow.length === 0 },
    { mode: 'quick', title: 'Quick recall check', detail: '5 random cards. Doesn’t change your schedule.', icon: 'timer' },
    { mode: 'all', title: `All cards (${cards.length})`, detail: `Every card${pictures ? `, ${pictures} with pictures` : ''}. Doesn’t change your schedule.`, icon: 'grid' },
    { mode: 'missed', title: `Missed (${missed.length})`, detail: 'Cards you marked wrong last time.', icon: 'close', disabled: missed.length === 0 },
  ];
  return (
    <View style={styles.panel}>
      <Text style={styles.panelTitle}>{labels.title}</Text>
      <Text style={styles.panelText}>{labels.intro}</Text>
      {options.map((option) => (
        <PressableCard key={option.mode} onPress={() => start(option.mode)} disabled={option.disabled} accessibilityLabel={`${option.title}. ${option.detail}`} style={[styles.option, option.disabled && styles.optionOff]}>
          <View style={styles.optionIcon}><Icon name={option.icon} size={18} color={colors.primaryText} /></View>
          <View style={styles.flex}>
            <Text style={styles.optionTitle}>{option.title}</Text>
            <Text style={styles.panelText}>{option.detail}</Text>
          </View>
          <Icon name="chevronRight" size={16} color={colors.textTertiary} />
        </PressableCard>
      ))}
      {counts.due === 0 && counts.fresh === 0 && counts.learning === 0 ? <Pill label="All caught up" tone="success" /> : null}
      {footer}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    flex: { flex: 1, minWidth: 0 },
    // Room inside the row for the Ask AI glow, which a scrolling row would otherwise cut off.
    tabsWrap: { flexGrow: 0, marginTop: -10, marginBottom: 6, marginHorizontal: -8 },
    tabs: { gap: 8, paddingVertical: 12, paddingHorizontal: 8, alignItems: 'center' },
    tab: { flexDirection: 'row', alignItems: 'center', gap: 6, minHeight: 40, paddingHorizontal: 14, ...webStyle(cssTransition('transform, background-color, border-color')), borderRadius: 999, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    tabOn: { backgroundColor: colors.primary, borderColor: colors.primary },
    tabHover: { borderColor: colors.primaryBorder },
    tabLit: { borderColor: colors.accentText, borderWidth: 1.5 },
    tick: { width: 16, height: 16, borderRadius: 8, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.success },
    tabPressed: { transform: [{ scale: 0.96 }] },
    tabText: { fontSize: 13.5, fontWeight: '700', color: colors.text, maxWidth: 240 },
    tabTextOn: { color: colors.onPrimary },
    panel: { gap: 12 },
    panelTitle: { ...Type.title2, color: colors.text },
    panelText: { fontSize: 14, lineHeight: 21, color: colors.textSecondary },
    search: { borderWidth: 1, borderColor: colors.borderStrong, borderRadius: Radius.md, backgroundColor: colors.surfaceSunken, padding: 12, color: colors.text, fontSize: 14 },
    glossRow: { gap: 3, paddingVertical: 10, borderBottomWidth: 1, borderBottomColor: colors.divider },
    glossTerm: { fontSize: 15, fontWeight: '800', color: colors.primaryText },
    glossMeaning: { fontSize: 14, lineHeight: 21, color: colors.text },
    aid: { gap: 8 },
    aidHead: { fontSize: 15.5, fontWeight: '800', color: colors.text },
    aidLineRow: { flexDirection: 'row', gap: 10, alignItems: 'flex-start' },
    bullet: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.accentText, marginTop: 8 },
    aidHalves: { flex: 1, minWidth: 0 },
    aidHalf: { fontSize: 14.5, lineHeight: 22, color: colors.text },
    aidWrong: { fontWeight: '700' },
    aidLine: { flex: 1, fontSize: 14.5, lineHeight: 22, color: colors.text },
    stepRow: { flexDirection: 'row', gap: 12 },
    stepRail: { width: 30, alignItems: 'center' },
    stepNode: { width: 30, height: 30, borderRadius: 15, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primary },
    stepNum: { fontSize: 13, fontWeight: '800', color: colors.onPrimary },
    stepLine: { flex: 1, width: 2, backgroundColor: colors.border, marginVertical: 4 },
    stepBody: { flex: 1, minWidth: 0, gap: 4, paddingBottom: 16 },
    stepTitle: { fontSize: 15, fontWeight: '800', color: colors.text },
    option: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14 },
    optionOff: { opacity: 0.55 },
    optionIcon: { width: 38, height: 38, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.primarySubtle },
    optionTitle: { ...Type.headline, color: colors.text },
    sessionHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    sessionCount: { ...Type.overline, color: colors.primaryText },
    flashcard: { minHeight: 220, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24 },
    cardSide: { ...Type.overline, color: colors.textTertiary },
    cardFront: { ...Type.title1, color: colors.text, textAlign: 'center' },
    cardBack: { fontSize: 17, lineHeight: 26, color: colors.text, textAlign: 'center' },
    cardHint: { fontSize: 13, color: colors.textTertiary, textAlign: 'center' },
    cardFrom: { fontSize: 12.5, color: colors.textTertiary, textAlign: 'center' },
    cardFrontLong: { fontSize: 18, lineHeight: 27, fontWeight: '600', color: colors.text, textAlign: 'center' },
    cardPicture: { width: '100%', maxWidth: 520, maxHeight: 340, borderRadius: 10, overflow: 'hidden', backgroundColor: colors.surfaceSunken },
    verdict: { minWidth: 140, flexGrow: 1, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 8, paddingVertical: 14, paddingHorizontal: 12, borderRadius: 14, borderWidth: 1.5, backgroundColor: colors.surface },
    centered: { textAlign: 'center' },
    score: { ...Type.headline, color: colors.text },
    endActions: { alignSelf: 'stretch', gap: 8, marginTop: 6 },
    ratings: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, justifyContent: 'center' },
    rating: { minWidth: 92, flexGrow: 1, alignItems: 'center', gap: 2, paddingVertical: 12, borderRadius: 14, borderWidth: 1.5, backgroundColor: colors.surface },
    ratingLabel: { fontSize: 15, fontWeight: '800', color: colors.text },
    ratingNext: { fontSize: 12, color: colors.textSecondary },
    doneCard: { alignItems: 'center', gap: 10, padding: 24 },
  });
}
