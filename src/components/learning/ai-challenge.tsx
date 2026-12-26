import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { InlineNotice } from '@/components/ui/state-views';
import { Text, TextInput } from '@/components/ui/text';
import { Radius, type ThemeColors } from '@/constants/theme';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { AiError, challengeAiAnswer } from '@/lib/ai-study-api';

// "I think this is wrong" under an AI answer. The server checks the claim against a textbook and a
// trusted online source (api/_ai-corrections.mjs); nothing changes unless both back the learner.
// No answer is ever changed on the learner's word alone.
export function AiChallenge({ lesson, answer, question }: {
  lesson: { id: string; title: string } | null;
  /** The AI answer being challenged. */ answer: string;
  /** What the learner asked, when there was one. */ question?: string;
}) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const [open, setOpen] = useState(false);
  const [claim, setClaim] = useState('');
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ tone: 'success' | 'info'; message: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  // A correction belongs to a lesson, so answers with no lesson cannot be challenged.
  if (!lesson?.id) return null;

  async function send() {
    if (busy || claim.trim().length < 8) return;
    setBusy(true);
    setError(null);
    try {
      const outcome = await challengeAiAnswer({ id: lesson!.id, title: lesson!.title }, claim.trim(), answer, question);
      setResult({ tone: outcome.status === 'verified' ? 'success' : 'info', message: outcome.message });
      setOpen(false);
    } catch (problem) {
      setError(problem instanceof AiError ? problem.message : 'That could not be checked right now. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  if (result) return <InlineNotice tone={result.tone} message={result.message} />;
  if (!open) {
    return <Button label="I think this is wrong" variant="ghost" size="sm" icon={<Icon name="flag" size={14} color={colors.textSecondary} />} onPress={() => setOpen(true)} style={styles.open} />;
  }
  return (
    <View style={styles.box}>
      <Text style={styles.help}>What looks wrong? It is checked against a textbook and a trusted online source before anything changes.</Text>
      <TextInput
        value={claim}
        onChangeText={setClaim}
        placeholder="For example: the enzyme is X, not Y"
        placeholderTextColor={colors.textTertiary}
        accessibilityLabel="What is wrong with this answer"
        multiline
        maxLength={600}
        style={styles.input}
      />
      {error ? <InlineNotice tone="error" message={error} /> : null}
      <View style={styles.row}>
        <Button label="Check it" size="sm" onPress={() => void send()} loading={busy} disabled={busy || claim.trim().length < 8} />
        <Button label="Cancel" size="sm" variant="ghost" onPress={() => setOpen(false)} disabled={busy} />
      </View>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    open: { alignSelf: 'flex-start' },
    box: { gap: 8 },
    help: { fontSize: 12.5, lineHeight: 18, color: colors.textSecondary },
    input: { minHeight: 52, borderWidth: 1, borderColor: colors.borderStrong, borderRadius: Radius.md, backgroundColor: colors.surfaceSunken, padding: 10, color: colors.text, fontSize: 14, textAlignVertical: 'top' },
    row: { flexDirection: 'row', gap: 8 },
  });
}
