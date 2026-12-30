// Today's quests (five separate ones since 2026-12-22) and the doctor's bag they fill (owner,
// 2026-12-30). Every quest pays Apex Coins when it is done; the bag opens at three and at all five, and
// says beforehand what is inside. Ticks sync through the learner's account (data/daily-quest.ts), and
// the reminders ask about what is still undone.
import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { RewardArt } from '@/components/reward-art';
import { CoinsExplainerSheet, useCoinsExplained } from '@/components/learning/coins-explainer';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Card, Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { answerQuestProgress, tickAnswerQuests, todaysGoals } from '@/data/answer-quests';
import { doneQuests, ensureQuestSet, markQuest, noteWeakestLeft, openBag, useQuestMarks } from '@/data/daily-quest';
import { QUEST_COINS, type QuestId, questRows, stampDayXp } from '@/data/learning/daily-practice';
import { useWeakestDoneToday } from '@/data/exam-practice';
import { BAG_STEPS, bagContents, bagState, QUEST_COUNT, type QuestGoals, questsFromRecords } from '@/data/learning/quest-rules';
import { useProgress } from '@/data/progress';
import { useQuestionHistory } from '@/data/question-history';
import { useQuizHistory } from '@/data/quiz-history';
import { openReward } from '@/data/reward-moments';
import { useStampStreak } from '@/data/stamp-streak';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

export function DailyQuestCard({
  onStep,
  canDo,
  ready,
  weakestLeft,
  reviewDone,
  courses,
}: {
  onStep: (step: QuestId, goals: QuestGoals | null) => void;
  /** Whether a quest can be done now (e.g. something is due for review). Used once, to pick the day's five. */
  canDo: (id: QuestId) => boolean;
  /** True once the learner's history is loaded, so `canDo` is not answering from an empty memory. */
  ready: boolean;
  weakestLeft: number;
  /** Enough of what was due was answered today, wherever it was asked. */
  reviewDone: boolean;
  /** The learner's own courses, for "past questions in …". */
  courses: readonly string[];
}) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const marks = useQuestMarks();
  const progress = useProgress();
  const stamp = useStampStreak();
  const { seen, markSeen } = useCoinsExplained();
  const [explaining, setExplaining] = useState(false);
  const quizzes = useQuizHistory();
  const answers = useQuestionHistory();
  const weakestDone = useWeakestDoneToday();

  // Work done anywhere else (a Study tile, a reminder, another device) ticks its quest too.
  useEffect(() => {
    if (!ready) return;
    const done = questsFromRecords({
      todayStart: new Date().setHours(0, 0, 0, 0),
      quizzes,
      lessonTimes: Object.values(progress.lessonCompletedAt),
      stampedToday: stamp.stampedToday,
      weakestDone,
      reviewDone,
    });
    for (const id of done) if (!marks[id]) void markQuest(id).catch(() => undefined);
  }, [ready, marks, quizzes, progress, stamp.stampedToday, weakestDone, reviewDone]);

  useEffect(() => {
    if (ready) noteWeakestLeft(weakestLeft);
  }, [ready, weakestLeft]);
  // Today's five are fixed by the first screen that can say what is possible; the account's copy wins.
  useEffect(() => {
    if (!ready || marks.set) return;
    const goals = todaysGoals(marks.day, courses);
    const possible = (id: QuestId) => (id === 'fix' ? Boolean(goals.fix) : id === 'past' ? Boolean(goals.past) : canDo(id));
    void ensureQuestSet(possible, goals).catch(() => undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- worked out once per day, when the history is ready
  }, [ready, marks.day]);

  // eslint-disable-next-line react-hooks/exhaustive-deps -- worked out again when answers come in
  const answerProgress = useMemo(() => answerQuestProgress(marks), [marks, answers]);
  useEffect(() => {
    if (ready && marks.set) void tickAnswerQuests().catch(() => undefined);
  }, [ready, marks.set, answers]);

  const quest = questRows(marks.set ?? [], doneQuests(marks), marks.goals);
  const bag = bagState(quest.doneCount, marks.bag);
  const allOpened = BAG_STEPS.every((step) => marks.bag.includes(step));

  async function open() {
    if (!bag.ready) return;
    const got = await openBag(bag.ready);
    if (got) openReward({ kind: 'bag', id: 'bag:open', step: bag.ready, got });
  }
  function openExplainer() {
    markSeen();
    setExplaining(true);
  }

  return (
    <Card style={styles.card}>
      <View style={styles.head}>
        <RewardArt name={bag.ready || allOpened ? 'bag-open' : 'bag'} size={76} />
        <View style={styles.headWords}>
          <Text style={styles.kicker}>TODAY&apos;S QUESTS</Text>
          <Text style={styles.title}>
            {!marks.set ? 'Getting today’s quests ready…' : allOpened ? 'All done. See you tomorrow.' : bag.ready ? 'Your doctor’s bag is ready' : `${quest.doneCount} of ${quest.rows.length} done`}
          </Text>
          <View style={styles.bar} accessibilityRole="progressbar" accessibilityLabel={`${quest.doneCount} of ${QUEST_COUNT} quests done`}>
            {Array.from({ length: QUEST_COUNT }, (_, i) => <View key={i} style={[styles.part, i < quest.doneCount && styles.partOn]} />)}
          </View>
          {bag.ready ? (
            <Text style={styles.reward}>Inside: {bagContents(bag.ready)}.</Text>
          ) : bag.next && marks.set ? (
            <Text style={styles.reward}>{bag.left} more {bag.left === 1 ? 'opens' : 'open'} {marks.bag.length ? 'it again' : 'your doctor’s bag'}: {bagContents(bag.next)}.</Text>
          ) : null}
        </View>
      </View>
      {bag.ready ? <Button label="Open the bag" variant="gold" onPress={() => void open()} fullWidth /> : null}
      <View style={styles.steps}>
        {quest.rows.map((step) => (
          <Interactive
            key={step.id}
            onPress={step.done ? undefined : () => onStep(step.id, marks.goals)}
            disabled={step.done}
            dimDisabled={false}
            accessibilityLabel={`${step.label}${step.done ? ', done' : `, ${QUEST_COINS} Apex Coins`}`}
            style={({ hovered }) => [styles.step, hovered && !step.done && styles.stepHover]}
          >
            <View style={[styles.tick, step.done && styles.tickOn]}>
              {step.done ? <Icon name="check" size={13} color="#FFFFFF" /> : null}
            </View>
            <View style={styles.flex}>
              <Text style={[styles.stepText, step.done && styles.stepDone]}>{step.label}</Text>
              {!step.done && answerProgress[step.id]?.done ? <Text style={styles.stepNote}>{step.id === 'row' ? 'Best today' : 'So far'}: {answerProgress[step.id]!.done} of {answerProgress[step.id]!.of}</Text> : null}
              {step.id === 'stamp' && !step.done ? (
                <Text style={styles.stepNote}>
                  {stamp.count > 0 ? `Stamp streak: ${stamp.count} ${stamp.count === 1 ? 'day' : 'days'}. Today's stamp earns +${stampDayXp(stamp.stampedToday ? stamp.count : stamp.count + 1)} XP.` : 'Send a question to a friend. Stamp each day for more XP.'}
                </Text>
              ) : null}
            </View>
            <Text style={[styles.coins, step.done && styles.coinsDone]}>{step.done ? `+${QUEST_COINS} earned` : `+${QUEST_COINS} coins`}</Text>
            {!step.done ? <Icon name="chevronRight" size={16} color={colors.textTertiary} /> : null}
          </Interactive>
        ))}
      </View>
      <Interactive onPress={openExplainer} accessibilityLabel="What are Apex Coins?" style={styles.explain}>
        <Text style={[styles.explainText, seen === false && styles.explainNew]}>
          {seen === false ? `New here? Every quest pays ${QUEST_COINS} Apex Coins. Tap to see what coins are for.` : 'What are Apex Coins?'}
        </Text>
      </Interactive>
      <CoinsExplainerSheet visible={explaining} onClose={() => setExplaining(false)} />
    </Card>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    card: { gap: 10 },
    head: { flexDirection: 'row', alignItems: 'center', gap: 14 },
    headWords: { flex: 1, minWidth: 0, gap: 4 },
    bar: { flexDirection: 'row', gap: 4, marginVertical: 2 },
    part: { flex: 1, height: 8, borderRadius: 4, backgroundColor: colors.track },
    partOn: { backgroundColor: colors.accent },
    flex: { flex: 1 },
    kicker: { fontSize: 11, fontWeight: '800', letterSpacing: 1.1, color: colors.textTertiary },
    title: { fontSize: 17, fontWeight: '700', color: colors.text },
    reward: { fontSize: 13, lineHeight: 18, color: colors.textSecondary },
    steps: { gap: 4 },
    step: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 8, paddingHorizontal: 6, borderRadius: 8 },
    stepHover: { backgroundColor: colors.surfaceMuted },
    tick: {
      width: 20,
      height: 20,
      borderRadius: 10,
      borderWidth: 1.5,
      borderColor: colors.border,
      alignItems: 'center',
      justifyContent: 'center',
    },
    tickOn: { backgroundColor: colors.success, borderColor: colors.success },
    stepText: { fontSize: 14, color: colors.text },
    stepDone: { color: colors.textSecondary, textDecorationLine: 'line-through' },
    stepNote: { fontSize: 12, color: colors.textSecondary, marginTop: 2 },
    coins: { fontSize: 12, fontWeight: '700', color: colors.textSecondary },
    coinsDone: { color: colors.success },
    explain: { paddingVertical: 4, paddingHorizontal: 6, borderRadius: 8 },
    explainText: { fontSize: 13, color: colors.textSecondary, textDecorationLine: 'underline' },
    explainNew: { color: colors.text, fontWeight: '600', textDecorationLine: 'none' },
  });
}
