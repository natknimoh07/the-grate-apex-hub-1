// Today's quest (2026-10-28, five separate quests since 2026-12-22): every day shows five of Daily 10,
// Spaced review, Your weakest 20, Label a diagram, Finish a lesson, Finish a quiz, 2-minute sprint and
// Stamp a friend. Each one is its own quest and pays Apex Coins when it is done; finishing all five
// also pays XP once a day (practice:daily-quest:<day>). Ticks sync through the learner's account
// (data/daily-quest.ts), and the reminders ask about what is still undone.
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { CoinsExplainerSheet, useCoinsExplained } from '@/components/learning/coins-explainer';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Card, Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { doneQuests, ensureQuestSet, markQuest, noteWeakestLeft, questAwardId, useQuestMarks } from '@/data/daily-quest';
import { DAILY_QUEST_XP, QUEST_COINS, type QuestId, questRows, stampDayXp } from '@/data/learning/daily-practice';
import { useWeakestDoneToday } from '@/data/exam-practice';
import { questsFromRecords } from '@/data/learning/quest-rules';
import { awardXp, useProgress } from '@/data/progress';
import { useQuizHistory } from '@/data/quiz-history';
import { useStampStreak } from '@/data/stamp-streak';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

export function DailyQuestCard({
  onStep,
  canDo,
  ready,
  weakestLeft,
  reviewDone,
}: {
  onStep: (step: QuestId) => void;
  /** Whether a quest can be done now (e.g. something is due for review). Used once, to pick the day's five. */
  canDo: (id: QuestId) => boolean;
  /** True once the learner's history is loaded, so `canDo` is not answering from an empty memory. */
  ready: boolean;
  weakestLeft: number;
  /** Enough of what was due was answered today, wherever it was asked. */
  reviewDone: boolean;
}) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const marks = useQuestMarks();
  const progress = useProgress();
  const stamp = useStampStreak();
  const { seen, markSeen } = useCoinsExplained();
  const [claiming, setClaiming] = useState(false);
  const [explaining, setExplaining] = useState(false);
  const quizzes = useQuizHistory();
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
    if (ready) void ensureQuestSet(canDo).catch(() => undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- worked out once per day, when the history is ready
  }, [ready, marks.day]);

  const quest = questRows(marks.set ?? [], doneQuests(marks));
  const claimed = progress.awardedKeys.includes(`practice:${questAwardId(marks.day)}`);

  async function claim() {
    if (claiming || claimed || !quest.complete) return;
    setClaiming(true);
    try {
      await awardXp({ sourceType: 'practice', sourceId: questAwardId(marks.day), amount: DAILY_QUEST_XP, label: 'Daily quest' });
    } finally {
      setClaiming(false);
    }
  }
  function openExplainer() {
    markSeen();
    setExplaining(true);
  }

  return (
    <Card style={styles.card}>
      <View style={styles.head}>
        <View style={styles.flex}>
          <Text style={styles.kicker}>TODAY&apos;S QUEST</Text>
          <Text style={styles.title}>
            {!marks.set ? 'Getting today’s quests ready…' : claimed ? 'All five done. See you tomorrow.' : quest.complete ? 'All done: claim your reward' : `${quest.doneCount} of ${quest.rows.length} done`}
          </Text>
        </View>
        {quest.complete && !claimed ? (
          <Button label={`Claim +${DAILY_QUEST_XP} XP`} size="sm" variant="gold" onPress={() => void claim()} loading={claiming} />
        ) : (
          <Text style={styles.reward}>{claimed ? `+${DAILY_QUEST_XP} XP earned` : `All five: +${DAILY_QUEST_XP} XP`}</Text>
        )}
      </View>
      <View style={styles.steps}>
        {quest.rows.map((step) => (
          <Interactive
            key={step.id}
            onPress={step.done ? undefined : () => onStep(step.id)}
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
    head: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    flex: { flex: 1 },
    kicker: { fontSize: 11, fontWeight: '800', letterSpacing: 1.1, color: colors.textTertiary },
    title: { fontSize: 16, fontWeight: '700', color: colors.text, marginTop: 2 },
    reward: { fontSize: 13, fontWeight: '700', color: colors.textSecondary },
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
