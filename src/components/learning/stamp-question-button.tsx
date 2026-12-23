// The lightning button under an answered practice question (owner, 2026-12-08):
// opens "Stamp a friend" so the learner can send this question to the feed, friends or groups.
import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { StumpComposer } from '@/components/social/stump-card';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { canStump, loadStumpQuestion } from '@/data/stumps';
import { type ChoiceQuestion, needsDrillPicture, type Question } from '@/data/questions';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

/**
 * A practice question may be a true/false or typed version of a bank question (id ends `:tf` / `:type`);
 * friends can only open the bank question itself, so that is what is sent.
 */
export const stampIdOf = (questionId: string) => questionId.replace(/:(tf|type)$/, '');

/** Only questions a friend can answer: multiple choice, and its bank question must be one too. */
export const canStampQuestion = (question: Question) => question.type === 'choice' && !needsDrillPicture(question) && question.options.length >= 2;

export function StampQuestionButton({ question }: { question: Question }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const [sending, setSending] = useState<ChoiceQuestion | null>(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  async function open() {
    if (busy) return;
    setBusy(true);
    setNotice(null);
    try {
      // The question as it is in the bank (loads a past-paper bank first when this device has not).
      const found = await loadStumpQuestion(stampIdOf(question.id));
      if (found) setSending(found);
      else if (canStump(question)) setSending(question);
      else setNotice('This question cannot be stamped.');
    } catch {
      setNotice('Could not open Stamp a friend. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <View style={styles.wrap}>
      <Button
        label="Stamp a friend"
        size="sm"
        variant="ghost"
        icon={<Icon name="challenge" size={14} color={colors.primaryText} />}
        onPress={() => void open()}
        loading={busy}
        accessibilityLabel="Stamp a friend: send this question to the feed, friends or groups for them to answer"
      />
      {notice ? <Text style={styles.notice}>{notice}</Text> : null}
      <StumpComposer question={sending} onClose={() => setSending(null)} />
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    wrap: { gap: 4, alignItems: 'flex-start' },
    notice: { fontSize: 12.5, lineHeight: 18, color: colors.textSecondary },
  });
}
