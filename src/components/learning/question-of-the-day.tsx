import { router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from '@/components/ui/text';

import { QuestionCard } from '@/components/question-card';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Card } from '@/components/ui/interactive';
import { Glow } from '@/components/ui/tile-grid';
import { useLayoutWidth } from '@/components/side-panel-store';
import { Pill } from '@/components/ui/pill';
import { Type, type ThemeColors } from '@/constants/theme';
import { findLesson } from '@/data/curriculum';
import { findQotdQuestion, pickQuestion, qotdDay, readCloudAnswer, readLocalAnswer, readTally, saveAnswer, type SaveResult, type Tally } from '@/data/qotd';
import { type Answer, isAnswerCorrect } from '@/data/questions';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { routes } from '@/lib/routes';
import { useExperience } from '@/hooks/use-experience';
import { setPendingXpReward } from '@/components/xp-toast';
import { XP_RULES } from '@/data/learning/xp-rules';
import { boostTag } from '@/data/learning/powerups';
import { awardXp } from '@/data/progress';

// Question of the Day (ported from the older Grate Apex Hub site).
// One single-answer question per day from the published question banks —
// the same question for every learner on a given (UTC) day. Practice only: it
// never affects XP, memory or review schedules. The answer is saved once per
// day on the account (shared with the original app) together with this app's
// class tally — see data/qotd.ts.
type Status = 'loading' | 'open' | 'saved' | 'elsewhere' | 'not-saved' | 'local';

/** `onReady` is told once, when today's answer has been looked up, whether the question is still open (the Study page puts an unanswered one above the courses). */
export function QuestionOfTheDay({ onReady }: { onReady?: (open: boolean) => void } = {}) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const experience = useExperience();
  // Wide pages: the question on the left, its details on the right (owner, 2026-10-31).
  const wide = useLayoutWidth() >= 900;
  // Time until tomorrow's question (a new one every UTC day).
  const [now, setNow] = useState(() => Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 60_000);
    return () => clearInterval(timer);
  }, []);
  const day = qotdDay();
  const picked = useMemo(() => pickQuestion(day), [day]);
  // Answered already on this device: always show that question, even if today's
  // pick has changed since (content was added), never a second one.
  const [answeredId, setAnsweredId] = useState<string | null>(null);
  const question = useMemo(() => (answeredId ? findQotdQuestion(answeredId) : null) ?? picked, [answeredId, picked]);
  const [answer, setAnswer] = useState<Answer | undefined>(undefined);
  const [revealed, setRevealed] = useState(false);
  const [status, setStatus] = useState<Status>('loading');
  const [tally, setTally] = useState<Tally | null>(null);
  const [earned, setEarned] = useState<number | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      const local = await readLocalAnswer(day);
      let cloud: Awaited<ReturnType<typeof readCloudAnswer>> | undefined;
      try {
        cloud = await readCloudAnswer(day);
      } catch {
        cloud = undefined; // offline: fall back to what this device knows
      }
      if (!alive) return;
      const answered = local ? findQotdQuestion(local.questionId) : null;
      onReady?.(!(local && answered) && !cloud);
      if (local && answered) {
        setAnsweredId(answered.id);
        setAnswer(local.pick);
        setRevealed(true);
        if (local.synced || cloud) setStatus('saved');
        else {
          // Saved on this device only: try again (the rules count it once at most).
          const result = await saveAnswer(day, answered.id, local.pick, isAnswerCorrect(answered, local.pick));
          if (alive) setStatus(statusFor(result));
        }
      } else if (cloud) {
        setRevealed(true);
        setStatus('elsewhere');
      } else {
        setStatus('open');
      }
      readTally(day).then((value) => { if (alive) setTally(value); }).catch(() => undefined);
    })();
    return () => {
      alive = false;
    };
  }, [day]);

  if (!question) return null;
  const entry = findLesson(question.lessonId);
  const originate = experience === 'originate';

  async function check() {
    if (answer === undefined || typeof answer !== 'number' || !question) return;
    setRevealed(true);
    const correct = isAnswerCorrect(question, answer);
    const result = await saveAnswer(day, question.id, answer, correct);
    setStatus(statusFor(result));
    // XP once a day (the award key is the day).
    const amount = correct ? XP_RULES.questionOfTheDay.correct : XP_RULES.questionOfTheDay.answered;
    const xp = await awardXp({ sourceType: 'practice', sourceId: `qotd:${day}`, amount, label: 'Question of the Day' });
    if (xp > 0) {
      setEarned(xp);
      setPendingXpReward({ amount: xp, message: `Question of the Day${correct ? ' · correct' : ''}${boostTag()}` });
    }
    readTally(day).then(setTally).catch(() => undefined);
  }

  const share = tally && tally.total > 0 ? `${Math.round((tally.correct / tally.total) * 100)}% of ${tally.total} learner${tally.total === 1 ? '' : 's'} got this right today.` : null;
  const today = new Date(now);
  const untilNext = Math.max(0, Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate() + 1) - now);
  const countdown = `New question in ${Math.floor(untilNext / 3_600_000)}h ${Math.floor((untilNext % 3_600_000) / 60_000)}m`;

  const details = (
    <View style={styles.details}>
      <View style={styles.header}>
        <Icon name="sparkle" size={18} color={colors.primaryText} />
        <Text style={[styles.title, styles.flex]}>Question of the Day</Text>
        <Pill label={`+${XP_RULES.questionOfTheDay.correct} XP`} tone="gold" />
      </View>
      {entry ? <Text style={styles.source}>{entry.topic.title} · {entry.lesson.title}</Text> : null}
      <View style={styles.metaRow}>
        <Icon name="clock" size={14} color={colors.textSecondary} />
        <Text style={styles.source}>{countdown}{tally && tally.total > 0 ? ` · ${tally.total} answered today` : ''}</Text>
      </View>
      {status === 'loading' ? <Text style={styles.source}>Checking today’s answer…</Text> : null}
    </View>
  );
  const question_ = <QuestionCard question={question} value={answer} onChange={status === 'open' ? setAnswer : () => undefined} revealed={revealed} shuffleSeed={day} compact />;

  // A gold glow pulses until today's question is answered (owner, 2026-12-20), for a minute from when it is first seen.
  const card = (
    <Card style={[styles.card, status === 'open' && !revealed && { borderColor: `${colors.accent}99` }]}>
      {wide ? null : details}
      <View style={wide ? styles.wideRow : undefined}>
        <View style={wide ? styles.wideQuestion : undefined}>{question_}</View>
        {wide ? (
          <View style={styles.wideSide}>
            {details}
            {after()}
          </View>
        ) : null}
      </View>
      {wide ? null : after()}
    </Card>
  );
  // The wrapper stays when the glow goes, so answering does not rebuild the question.
  return <Glow name="question-of-the-day" soft active={status === 'open' && !revealed} color={colors.accent} radius={originate ? 12 : 22}>{card}</Glow>;

  function after() {
    return revealed ? (
        <View style={styles.footer}>
          {status === 'elsewhere' ? (
            <Text style={styles.result}>You already answered today’s question on another device. Come back tomorrow.</Text>
          ) : (
            <Text style={styles.result}>{isAnswerCorrect(question!, answer) ? 'Correct — nice start to the day.' : 'Not this time — see why above.'}{earned ? ` +${earned} XP` : ''}</Text>
          )}
          {status === 'not-saved' ? <Text style={styles.note}>Saved on this device. It counts once you’re back online.</Text> : null}
          {status === 'local' ? <Text style={styles.note}>Sign in to add your answer to today’s class results.</Text> : null}
          {share ? <Text style={styles.note}>{share}</Text> : null}
          {entry ? (
            <View style={styles.links}>
              <Button label="Open the lesson" size="sm" variant="secondary" onPress={() => router.push(routes.legacyLesson(entry.lesson.id))} />
              <Button label="Flashcards" size="sm" variant="secondary" onPress={() => router.push(routes.legacyLesson(entry.lesson.id, undefined, 'cards'))} />
            </View>
          ) : null}
        </View>
      ) : (
        // Originate: secondary, so the page's own next step stays the one primary button.
        <Button label="Check answer" size="sm" variant={originate ? 'secondary' : 'primary'} onPress={() => void check()} disabled={answer === undefined || status !== 'open'} />
      );
  }
}

function statusFor(result: SaveResult): Status {
  if (result === 'saved') return 'saved';
  if (result === 'already-answered') return 'elsewhere';
  if (result === 'signed-out') return 'local';
  return 'not-saved';
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    card: { gap: 12 },
    header: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
    title: { ...Type.title3, color: colors.text },
    source: { fontSize: 12.5, color: colors.textSecondary },
    footer: { gap: 10 },
    links: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
    result: { fontSize: 14, fontWeight: '700', color: colors.text },
    note: { fontSize: 13, lineHeight: 18, color: colors.textSecondary },
    flex: { flex: 1, minWidth: 0 },
    details: { gap: 6 },
    metaRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    wideRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 20 },
    wideQuestion: { flex: 1, minWidth: 0 },
    wideSide: { width: 300, gap: 14 },
  });
}
