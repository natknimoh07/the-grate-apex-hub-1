import { router, useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';

import { PersonAvatar } from '@/components/social/profile-card';
import { VerifiedBadge } from '@/components/ui/verified-badge';
import { LeagueGem } from '@/components/league-gem';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Card, Interactive } from '@/components/ui/interactive';
import { SectionHeader } from '@/components/ui/screen';
import { Text } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import { useNow } from '@/data/learning/use-learning';
import { LEAGUE_TIERS, type LeagueRow, type LeagueView, leagueNotice, loadLeague, mergeTableRows, myXpInWeek, outcomeFor, watchLeagueTable } from '@/data/leagues';
import { useProgress } from '@/data/progress';
import { useAuth } from '@/hooks/use-auth';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { routes } from '@/lib/routes';

// Connect → League: this week's league with everyone in your tier (friends
// and strangers), ranked by XP earned this week. Top 20% move up a tier, the
// bottom 20% move down, when the week ends (Monday 00:00).
//
// Live (2026-11-14): while the card is on screen it listens to the tier's shared table
// document (leagueTables/{week}_{tier}, one read per change), so every device shows the
// same table at the same moment; my own row comes straight from the account's XP ledger.
export function LeagueCard() {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const now = useNow();
  const [view, setView] = useState<LeagueView | null>(null);
  const [liveRows, setLiveRows] = useState<LeagueRow[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const ledger = useProgress().xpLedger;

  const [busy, setBusy] = useState(false);
  const refresh = useCallback(async (fresh = false) => {
    setBusy(true);
    try {
      setView(await loadLeague({ fresh }));
      setError(null);
    } catch (problem) {
      // A calm note, never a server message; the card keeps the league saved on the account.
      setError(leagueNotice(problem));
    } finally {
      setBusy(false);
    }
  }, []);
  useFocusEffect(useCallback(() => { void refresh(); }, [refresh]));
  // A league that could not load tries again by itself (a few times, then the Refresh button).
  const [retries, setRetries] = useState(0);
  useEffect(() => {
    if (!error || retries >= 4) return;
    const timer = setTimeout(() => { setRetries((count) => count + 1); void refresh(true); }, 20_000);
    return () => clearTimeout(timer);
  }, [error, retries, refresh]);
  useEffect(() => { if (!error) setRetries(0); }, [error]);

  // The shared table, only while this card is on screen and the week is running.
  const liveWeek = view && !view.settling ? view.week : null;
  const liveTier = view?.tier ?? 0;
  const [focused, setFocused] = useState(false);
  useFocusEffect(useCallback(() => { setFocused(true); return () => setFocused(false); }, []));
  useEffect(() => {
    if (!focused || !liveWeek) { setLiveRows(null); return; }
    const stop = watchLeagueTable(liveWeek, liveTier, setLiveRows, () => setLiveRows(null));
    return () => { stop(); };
  }, [focused, liveWeek, liveTier]);

  const rows = useMemo(() => {
    if (!view) return [];
    const merged = liveRows ? mergeTableRows(view.rows, liveRows) : view.rows;
    const me = merged.find((row) => row.isMe);
    if (view.settling || !me) return merged;
    // My row: the account's ledger, the moment it changes.
    return mergeTableRows(merged, [{ ...me, weeklyXp: Math.max(myXpInWeek(view.week, ledger), me.weeklyXp) }]);
  }, [view, liveRows, ledger]);

  // Until the table loads (or when it cannot be, e.g. the database's free daily limit is used up),
  // show the league saved on the learner's own account, never Bronze (owner, 2026-11-05: everyone
  // saw "Bronze League" on every device while the league could not be read).
  const savedEntry = useAuth().user?.profile?.league as { tier?: unknown } | undefined;
  const savedTier = typeof savedEntry?.tier === 'number' ? LEAGUE_TIERS[Math.max(0, Math.min(LEAGUE_TIERS.length - 1, Math.round(savedEntry.tier)))] : null;
  const tier = view ? LEAGUE_TIERS[view.tier] : savedTier;
  const tierIndex = tier ? (LEAGUE_TIERS as readonly { name: string }[]).indexOf(tier) : null;
  const msLeft = view ? Math.max(0, view.endsAt - now) : 0;
  const days = Math.floor(msLeft / 86_400_000);
  const hours = Math.floor((msLeft % 86_400_000) / 3_600_000);
  const size = rows.length;
  const prevTier = view?.prev ? LEAGUE_TIERS[view.prev.tier] : null;

  return (
    <Card style={styles.card}>
      <View style={styles.head}>
        <View style={[styles.badge, { backgroundColor: tier ? `${tier.color}26` : colors.surfaceMuted, borderColor: tier ? `${tier.color}80` : 'transparent' }]}>
          {tierIndex !== null ? <LeagueGem tier={tierIndex} size={36} /> : null}
        </View>
        <View style={styles.flex}>
          <SectionHeader title={tier ? `${tier.name} League` : 'Your league'} subtitle={view ? (view.settling ? `Last week's final table · ${size} learner${size === 1 ? '' : 's'}` : `${size} learner${size === 1 ? '' : 's'} · ends in ${days}d ${hours}h`) : error ? 'Updating your table…' : 'Loading…'} style={styles.noMargin} />
        </View>
        {error ? null : <Button label="Refresh" variant="ghost" size="sm" onPress={() => void refresh(true)} />}
      </View>
      {view?.prev && prevTier ? (
        <View style={[styles.prev, view.prev.outcome === 'promoted' ? styles.prevUp : view.prev.outcome === 'relegated' ? styles.prevDown : null]}>
          <Text style={styles.prevText}>
            Last week: #{view.prev.position} of {view.prev.size} in {prevTier.name} with {view.prev.weeklyXp} XP —{' '}
            {view.prev.outcome === 'promoted' ? `promoted to ${tier?.name}! 🎉` : view.prev.outcome === 'relegated' ? `moved down to ${tier?.name}.` : `stayed in ${tier?.name}.`}
          </Text>
        </View>
      ) : null}
      {error ? (
        <View style={styles.notice} accessibilityLiveRegion="polite">
          <Icon name="info" size={18} color={colors.textSecondary} />
          <Text style={styles.noticeText}>{error}</Text>
          <Button label="Try again" variant="secondary" size="sm" loading={busy} onPress={() => void refresh(true)} />
        </View>
      ) : null}
      {view?.settling ? <Text style={styles.rules}>{`Last week's results are being finalised for everyone (by 10:00 at the latest). You will then move to the league your place earned. This week started on Monday at 00:00: your ${(view.thisWeekXp ?? 0).toLocaleString()} XP since then counts for this week.`}</Text> : null}
      <Text style={styles.rules}>Top 20% move up a league, the bottom 20% move down. Earn XP this week to climb.</Text>
      {/* Everyone in the league, in a list that scrolls by itself so a big league never makes the card endless. */}
      <ScrollView style={styles.listScroll} contentContainerStyle={styles.list} nestedScrollEnabled showsVerticalScrollIndicator>
        {rows.map((row, index) => {
          const position = index + 1;
          const zone = outcomeFor(position, size, row.weeklyXp);
          return (
            <Interactive
              key={row.userId}
              onPress={() => router.push(row.isMe ? ('/profile' as never) : routes.profile(row.userId))}
              accessibilityRole="link"
              accessibilityLabel={`${position}. ${row.isMe ? 'You' : row.username ?? 'learner'}, ${row.weeklyXp} XP this week`}
              style={[styles.row, row.isMe && styles.rowMe]}
            >
              <Text style={styles.place}>{position}</Text>
              <PersonAvatar uid={row.userId} name={row.username ?? '?'} size={30} />
              <Text style={[styles.name, row.isMe && styles.nameMe]} numberOfLines={1}>{row.isMe ? 'You' : row.username ? `@${row.username}` : 'Learner'}</Text>
              <VerifiedBadge username={row.username} uid={row.userId} size={13} />
              {zone === 'promoted' ? <Icon name="chevronUp" size={14} color={colors.success} strokeWidth={2.6} /> : zone === 'relegated' ? <Icon name="chevronDown" size={14} color={colors.error} strokeWidth={2.6} /> : null}
              <Text style={styles.xp}>{row.weeklyXp.toLocaleString()} XP</Text>
            </Interactive>
          );
        })}
      </ScrollView>
    </Card>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    card: { gap: 12 },
    flex: { flex: 1, minWidth: 0 },
    noMargin: { marginBottom: 0 },
    head: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    badge: { width: 46, height: 46, borderRadius: 14, alignItems: 'center', justifyContent: 'center', borderWidth: 1 },
    prev: { padding: 12, borderRadius: 12, backgroundColor: colors.surfaceMuted },
    prevUp: { backgroundColor: colors.successSubtle },
    prevDown: { backgroundColor: colors.errorSubtle },
    prevText: { fontSize: 13, lineHeight: 19, color: colors.text },
    rules: { fontSize: 12.5, color: colors.textTertiary },
    // Calm, not red: nothing is lost and it tries again by itself (owner, 2026-12-23).
    notice: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 10, padding: 12, borderRadius: 10, backgroundColor: colors.surfaceMuted },
    noticeText: { flex: 1, minWidth: 180, fontSize: 13, lineHeight: 19, color: colors.textSecondary },
    listScroll: { maxHeight: 480 },
    list: { gap: 4 },
    row: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 8, paddingHorizontal: 10, borderRadius: 12 },
    rowMe: { backgroundColor: colors.primarySubtle },
    place: { width: 22, fontSize: 13, fontWeight: '800', color: colors.textSecondary, textAlign: 'center' },
    name: { flex: 1, fontSize: 14, fontWeight: '700', color: colors.text },
    nameMe: { color: colors.primaryText },
    xp: { ...Type.numeral, fontSize: 13, color: colors.textSecondary },
  });
}
