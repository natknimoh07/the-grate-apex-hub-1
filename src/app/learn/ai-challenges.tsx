import { useCallback, useEffect, useState } from 'react';
import { Linking, StyleSheet, View } from 'react-native';

import { useIsAdmin } from '@/components/experience/experience-sync';
import { BackLink } from '@/components/learning/nav-bits';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/interactive';
import { PageHeader, Screen, SectionHeader } from '@/components/ui/screen';
import { EmptyState, InlineNotice, LoadingState } from '@/components/ui/state-views';
import { Text, TextInput } from '@/components/ui/text';
import { Radius, Type, type ThemeColors } from '@/constants/theme';
import { type AiChallengeReport, type AiLink, decideAiChallenge, loadAiChallenges } from '@/data/admin-tools';
import { friendlyError } from '@/lib/errors';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

// /learn/ai-challenges (admins): answers learners said were wrong that the server could not confirm
// with both a textbook and a trusted online source, and the corrections the AI is using now.
// An admin can close a challenge, turn one into a correction in their own words (marked "admin"),
// or take a correction out. See api/_ai-corrections.mjs.
export default function AiChallengesScreen() {
  const styles = useThemedStyles(createStyles);
  const isAdmin = useIsAdmin();
  const [report, setReport] = useState<AiChallengeReport | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const load = useCallback(() => {
    loadAiChallenges()
      .then((data) => {
        setReport(data);
        setError(null);
      })
      .catch((problem) => setError(friendlyError(problem, 'The challenges could not be loaded.')));
  }, []);

  useEffect(() => {
    if (isAdmin) load();
  }, [isAdmin, load]);

  return (
    <Screen width="learning">
      <BackLink fallback={'/settings' as never} />
      <PageHeader title="AI challenges" subtitle="Answers learners said were wrong. Nothing changes unless a textbook and a trusted online source agree, or you decide." />
      {notice ? <InlineNotice tone="success" message={notice} /> : null}
      {!isAdmin ? (
        <EmptyState icon="flag" title="Admins only" message="This page is for the app’s admins." />
      ) : error ? (
        <EmptyState icon="warning" title="Could not load" message={error} />
      ) : !report ? (
        <LoadingState label="Loading…" />
      ) : !report.configured ? (
        <EmptyState icon="info" title="Not set up" message="The server has no account for grate-apex-8, so challenges are not being saved." />
      ) : (
        <>
          <SectionHeader title={`Could not confirm (${report.pending.length})`} />
          {report.pending.length === 0 ? <Text style={styles.note}>Nothing waiting.</Text> : null}
          {report.pending.map((item) => (
            <Pending key={item.key} item={item} onDone={(message) => { setNotice(message); load(); }} />
          ))}
          <SectionHeader title={`Corrections in use (${report.corrections.length})`} />
          {report.corrections.length === 0 ? <Text style={styles.note}>No corrections yet.</Text> : null}
          {report.corrections.map((item) => (
            <InUse key={`${item.lessonId}:${item.key}`} item={item} onDone={(message) => { setNotice(message); load(); }} />
          ))}
        </>
      )}
    </Screen>
  );
}

function Links({ title, links }: { title: string; links: AiLink[] }) {
  const styles = useThemedStyles(createStyles);
  if (!links.length) return null;
  return (
    <View style={styles.links}>
      {links.map((link) => (
        <Text key={link.url} style={styles.link} onPress={() => void Linking.openURL(link.url)} accessibilityRole="link">{title}: {link.title}</Text>
      ))}
    </View>
  );
}

function Pending({ item, onDone }: { item: AiChallengeReport['pending'][number]; onDone: (message: string) => void }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const [fact, setFact] = useState('');
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function run(op: 'dismiss' | 'accept') {
    setBusy(true);
    setError(null);
    try {
      await decideAiChallenge(op, item.key, item.lessonId, op === 'accept' ? fact.trim() : undefined);
      onDone(op === 'accept' ? 'Saved. The AI will use it from now on.' : 'Closed.');
    } catch (problem) {
      setError(friendlyError(problem, 'That could not be saved.'));
      setBusy(false);
    }
  }

  return (
    <Card style={styles.card}>
      <Text style={styles.claim}>{item.claim}</Text>
      <Text style={styles.note}>Lesson {item.lessonId} · asked {item.count} time{item.count === 1 ? '' : 's'} · {new Date(item.at).toLocaleDateString()}</Text>
      {open ? (
        <>
          <Text style={styles.note}>Write the correct fact as a full sentence, after checking it yourself in a textbook. It is shown to the AI as a verified correction.</Text>
          <TextInput value={fact} onChangeText={setFact} multiline maxLength={300} placeholder="The correct fact" placeholderTextColor={colors.textTertiary} accessibilityLabel="The correct fact" style={styles.input} />
        </>
      ) : null}
      {error ? <InlineNotice tone="error" message={error} /> : null}
      <View style={styles.row}>
        {open ? (
          <Button label="Save correction" size="sm" onPress={() => void run('accept')} loading={busy} disabled={busy || fact.trim().length < 12} />
        ) : (
          <Button label="The learner is right" size="sm" variant="secondary" onPress={() => setOpen(true)} disabled={busy} />
        )}
        <Button label="Close it" size="sm" variant="ghost" onPress={() => void run('dismiss')} disabled={busy} />
      </View>
    </Card>
  );
}

function InUse({ item, onDone }: { item: AiChallengeReport['corrections'][number]; onDone: (message: string) => void }) {
  const styles = useThemedStyles(createStyles);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function remove() {
    setBusy(true);
    setError(null);
    try {
      await decideAiChallenge('remove', item.key, item.lessonId);
      onDone('Removed. The AI will stop using it.');
    } catch (problem) {
      setError(friendlyError(problem, 'That could not be removed.'));
      setBusy(false);
    }
  }

  return (
    <Card style={styles.card}>
      <Text style={styles.claim}>{item.correction}</Text>
      <Text style={styles.note}>Lesson {item.lessonId} · {item.by === 'admin' ? 'written by an admin' : 'checked against two sources'}</Text>
      <Links title="Textbook" links={item.textbook} />
      <Links title="Online" links={item.online} />
      {error ? <InlineNotice tone="error" message={error} /> : null}
      <Button label="Remove" size="sm" variant="secondary" onPress={() => void remove()} loading={busy} disabled={busy} style={styles.remove} />
    </Card>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    card: { gap: 8, marginBottom: 12 },
    claim: { ...Type.callout, color: colors.text },
    note: { ...Type.caption, color: colors.textSecondary },
    links: { gap: 2 },
    link: { ...Type.caption, color: colors.primaryText, textDecorationLine: 'underline' },
    input: { minHeight: 56, borderWidth: 1, borderColor: colors.borderStrong, borderRadius: Radius.md, backgroundColor: colors.surfaceSunken, padding: 10, color: colors.text, fontSize: 14, textAlignVertical: 'top' },
    row: { flexDirection: 'row', gap: 8 },
    remove: { alignSelf: 'flex-start' },
  });
