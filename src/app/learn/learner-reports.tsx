import { type Href, router } from 'expo-router';
import { doc, getDoc } from 'firebase/firestore';
import { useCallback, useEffect, useState } from 'react';
import { Alert, Platform, StyleSheet, View } from 'react-native';

import { useIsAdmin } from '@/components/experience/experience-sync';
import { BackLink } from '@/components/learning/nav-bits';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/interactive';
import { Pill } from '@/components/ui/pill';
import { PageHeader, Screen } from '@/components/ui/screen';
import { EmptyState, InlineNotice, LoadingState } from '@/components/ui/state-views';
import { Text, TextInput } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import { closeTicket, listOpenTickets, removeCommentAsAdmin, removePostAsAdmin, type Ticket } from '@/data/admin-tools';
import { feedDb, feedReady } from '@/data/feed-home';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

// /learn/learner-reports — admins only (Settings → Help → Reports from learners).
// What learners reported (a post, a comment, a person) and their Help messages, newest first. Remove a post
// or comment from here, reply (the learner gets "Reply from support" in their bell), or just close it.
// The team is also emailed when a report is made (api/question-report.mjs, kind content-report).

const confirmAction = (message: string): Promise<boolean> =>
  Platform.OS === 'web'
    ? Promise.resolve(globalThis.confirm(message))
    : new Promise((resolve) => Alert.alert('Are you sure?', message, [{ text: 'Cancel', style: 'cancel', onPress: () => resolve(false) }, { text: 'Remove', style: 'destructive', onPress: () => resolve(true) }]));

/** What the reported post or comment says (admins can read public posts; a friends-only post shows only its shell). */
function useExcerpt(ticket: Ticket): string | null {
  const [text, setText] = useState<string | null>(null);
  useEffect(() => {
    const target = ticket.target;
    if (!target || (target.type !== 'post' && target.type !== 'comment') || !target.postId) return;
    let live = true;
    void feedReady()
      .then(() => getDoc(target.type === 'comment' && target.commentId ? doc(feedDb, 'posts', target.postId!, 'replies', target.commentId) : doc(feedDb, 'posts', target.postId!)))
      .then((snap) => {
        if (!live) return;
        const d = snap.data();
        setText(snap.exists() ? String(d?.body || d?.title || '(no text — a photo, video or voice note)').slice(0, 300) : 'Already removed.');
      })
      .catch(() => { if (live) setText(null); });
    return () => { live = false; };
  }, [ticket]);
  return text;
}

function TicketCard({ ticket, onDone }: { ticket: Ticket; onDone: (id: string, message: string) => void }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const excerpt = useExcerpt(ticket);
  const [reply, setReply] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const target = ticket.target;

  async function finish(withReply: boolean, note: string) {
    setBusy(true);
    setError(null);
    try {
      await closeTicket(ticket, withReply ? reply : undefined);
      onDone(ticket.id, note);
    } catch {
      setError('That could not be saved. Please try again.');
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!target?.postId) return;
    if (!(await confirmAction(target.type === 'post' ? 'Remove this post for everyone? It cannot be undone.' : 'Remove this comment for everyone? It cannot be undone.'))) return;
    setBusy(true);
    setError(null);
    try {
      if (target.type === 'comment' && target.commentId) await removeCommentAsAdmin(target.postId, target.commentId);
      else await removePostAsAdmin(target.postId);
      await closeTicket(ticket);
      onDone(ticket.id, `${target.type === 'post' ? 'Post' : 'Comment'} removed and the report closed.`);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : 'That could not be removed.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card style={styles.card}>
      <View style={styles.head}>
        <Pill label={target ? `Reported ${target.type}` : ticket.category} tone={target ? 'warning' : 'neutral'} />
        <Text style={styles.who}>from @{ticket.username || 'a learner'}</Text>
        <Text style={styles.date}>{ticket.createdAt ? new Date(ticket.createdAt).toLocaleString() : ''}</Text>
      </View>
      {target ? <Text style={styles.reason}>{target.reason}</Text> : <Text style={styles.message}>{ticket.message}</Text>}
      {excerpt ? <Text style={styles.excerpt}>“{excerpt}”</Text> : null}
      {target ? <Text selectable style={styles.id}>{target.type} {target.id}</Text> : null}
      {error ? <InlineNotice tone="error" message={error} /> : null}
      <TextInput value={reply} onChangeText={setReply} placeholder="Reply to the learner (optional, up to 100 characters show in their bell)" placeholderTextColor={colors.textTertiary} multiline style={styles.input} maxLength={1000} />
      <View style={styles.actions}>
        {target && (target.type === 'post' || (target.type === 'comment' && target.commentId)) ? <Button label={target.type === 'post' ? 'Remove post' : 'Remove comment'} size="sm" variant="secondary" onPress={() => void remove()} disabled={busy} /> : null}
        {target?.type === 'user' ? <Button label="Open profile" size="sm" variant="secondary" onPress={() => router.push(`/social/person?user=${encodeURIComponent(target.id)}` as Href)} disabled={busy} /> : null}
        <Button label="Reply and close" size="sm" onPress={() => void finish(true, 'Replied and closed.')} loading={busy} disabled={busy || reply.trim().length < 2} />
        <Button label="Close" size="sm" variant="ghost" onPress={() => void finish(false, 'Closed.')} disabled={busy} />
      </View>
    </Card>
  );
}

export default function LearnerReportsScreen() {
  const styles = useThemedStyles(createStyles);
  const { isAdmin, checked } = useIsAdmin();
  const [tickets, setTickets] = useState<Ticket[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const load = useCallback(() => {
    setError(null);
    listOpenTickets()
      .then(setTickets)
      .catch(() => {
        setTickets([]);
        setError('The reports could not be loaded. Only admins can see them.');
      });
  }, []);

  useEffect(() => {
    if (isAdmin) load();
  }, [isAdmin, load]);

  return (
    <Screen width="content">
      <BackLink fallback={'/settings' as Href} />
      <PageHeader eyebrow="Admin" title="Reports from learners" subtitle="Posts, comments and people learners reported, and their Help messages." />
      {!isAdmin ? (
        !checked ? <LoadingState label="Checking access…" /> : <EmptyState icon="lock" title="Admins only" message="This page lists what learners reported." />
      ) : tickets === null ? (
        <LoadingState label="Loading reports…" />
      ) : (
        <View style={styles.list}>
          {error ? <InlineNotice tone="error" message={error} /> : null}
          {notice ? <InlineNotice tone="success" message={notice} /> : null}
          {tickets.length === 0 && !error ? <EmptyState icon="check" title="Nothing open" message="No learner reports are waiting." /> : null}
          {tickets.map((ticket) => (
            <TicketCard key={ticket.id} ticket={ticket} onDone={(id, message) => { setTickets((current) => (current ?? []).filter((item) => item.id !== id)); setNotice(message); }} />
          ))}
        </View>
      )}
    </Screen>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    list: { gap: 12 },
    card: { gap: 8 },
    head: { flexDirection: 'row', alignItems: 'center', gap: 8, flexWrap: 'wrap' },
    who: { fontSize: 13, color: colors.textSecondary },
    date: { fontSize: 12, color: colors.textTertiary },
    reason: { ...Type.headline, color: colors.text },
    message: { fontSize: 15, color: colors.text },
    excerpt: { fontSize: 14, color: colors.textSecondary, fontStyle: 'italic' },
    id: { fontSize: 12, color: colors.textTertiary },
    input: { borderWidth: 1, borderColor: colors.border, borderRadius: 10, padding: 10, minHeight: 44, color: colors.text, fontSize: 14 },
    actions: { flexDirection: 'row', gap: 8, flexWrap: 'wrap', marginTop: 4 },
  });
}
