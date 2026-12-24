import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { Pill } from '@/components/ui/pill';
import { Sheet } from '@/components/ui/sheet';
import { Text } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import { CHEER_XP, CHEERS, cheerText, type ActivityKind, type CheerId } from '@/data/activity-rules';
import { hasCheered, isCheerWaiting, sendCheer, useCheersVersion } from '@/data/cheers';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

// "Congratulate" under a friend's major milestone on Connect's Friend activity card
// (owner, 2026-12-23): pick one of four messages; the friend gets it in their bell, and you get
// 5 XP as a thank-you. Nothing is sent to a chat.
export function CheerButton({ friendId, friendName, kind, title, milestoneKey }: { friendId: string; friendName: string; kind: ActivityKind; title: string; milestoneKey: string }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  useCheersVersion();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState<CheerId | null>(null);
  const [result, setResult] = useState<{ ok: boolean; text: string } | null>(null);
  const done = hasCheered(friendId, milestoneKey);
  const item = { k: kind, t: title };

  async function send(cheer: CheerId) {
    if (busy) return;
    setBusy(cheer);
    const outcome = await sendCheer(friendId, { ...item, m: milestoneKey }, cheer);
    setBusy(null);
    if (outcome.ok) {
      setResult({ ok: true, text: outcome.waiting ? 'Saved. It can’t be delivered right now, so the app will send it for you later.' : outcome.xp > 0 ? `Sent! +${outcome.xp} XP for cheering a friend on.` : 'Sent! Your friend will see it in their bell.' });
      setTimeout(() => { setOpen(false); setResult(null); }, outcome.waiting ? 3500 : 1600);
    } else {
      setResult({ ok: false, text: outcome.reason === 'already' ? 'You already congratulated them on this.' : 'Could not send it just now. Try again in a moment.' });
    }
  }

  if (done && !open) return <Pill label="Congratulated" tone="success" />;
  if (isCheerWaiting(friendId, milestoneKey) && !open) return <Pill label="Sends later" />;
  return (
    <>
      <Button label="Congratulate" size="sm" variant="secondary" icon={<Icon name="heart" size={14} color={colors.error} />} onPress={() => { setResult(null); setOpen(true); }} />
      <Sheet visible={open} onClose={() => { setOpen(false); setResult(null); }} title={`Congratulate ${friendName}`} subtitle={`Earn ${CHEER_XP} XP for cheering a friend on.`} width={440}>
        <View style={styles.list}>
          {CHEERS.map((cheer) => (
            <Interactive key={cheer.id} onPress={() => void send(cheer.id)} accessibilityLabel={cheer.label} style={styles.option}>
              <Text style={styles.emoji}>{cheer.emoji}</Text>
              <View style={styles.flex}>
                <Text style={styles.label}>{cheer.label}</Text>
                <Text style={styles.preview} numberOfLines={2}>{cheerText(cheer.id, item)}</Text>
              </View>
              {busy === cheer.id ? <Text style={styles.preview}>Sending…</Text> : null}
            </Interactive>
          ))}
          {result ? <Text style={[styles.result, result.ok ? styles.ok : styles.bad]}>{result.text}</Text> : null}
        </View>
      </Sheet>
    </>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    list: { gap: 10 },
    flex: { flex: 1, minWidth: 0 },
    option: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: 12, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    emoji: { fontSize: 26 },
    label: { ...Type.headline, color: colors.text },
    preview: { fontSize: 13, lineHeight: 18, color: colors.textSecondary },
    result: { fontSize: 14, fontWeight: '700', textAlign: 'center', paddingTop: 4 },
    ok: { color: colors.success },
    bad: { color: colors.error },
  });
}
