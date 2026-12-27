import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { flame, LastFive } from '@/components/social/battle-form';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import type { ThemeColors } from '@/constants/theme';
import { tierName } from '@/data/battle-race-rules';
import { type BattleForm, battleFormOf } from '@/data/battle-rooms';
import { type BattlePerson, startBattle } from '@/data/battle-start';
import { useThemedStyles } from '@/hooks/use-theme';

/** On a profile (owner, 2026-12-27): their battle tier, last 5 battles and this week's score between the two of us. */
export function BattleFormLine({ uid, name, align = 'center' }: { uid: string; name: string | null; align?: 'center' | 'left' }) {
  const styles = useThemedStyles(createStyles);
  const [found, setFound] = useState<{ uid: string; form: BattleForm } | null>(null);
  useEffect(() => {
    let live = true;
    // Extra: a profile never waits for it or shows an error about it.
    void battleFormOf(uid).then((form) => { if (live) setFound({ uid, form }); }).catch(() => undefined);
    return () => { live = false; };
  }, [uid]);
  const form = found?.uid === uid ? found.form : null;
  if (!form?.played) return null;
  return (
    <View style={[styles.wrap, align === 'left' && styles.left]}>
      <Text style={styles.tier}>{form.crown ? '👑 ' : ''}Battles: {tierName(form.tier)} tier{flame(form.streak)}</Text>
      <LastFive last={form.last} />
      {form.week ? <Text style={styles.week}>This week: You {form.week.wins}, {name ? `@${name}` : 'them'} {form.week.losses}</Text> : null}
    </View>
  );
}

/** Challenges this person: the picker opens with them already chosen. */
export function BattleButton({ person, onPress }: { person: BattlePerson; onPress?: () => void }) {
  return <Button label="Battle" variant="apex" size="sm" accessibilityHint={`Challenges ${person.name} to an XP battle`} onPress={() => { onPress?.(); startBattle({ person }); }} />;
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    wrap: { alignItems: 'center', gap: 6 },
    left: { alignItems: 'flex-start', marginTop: 4 },
    tier: { fontSize: 13.5, fontWeight: '800', color: colors.text },
    week: { fontSize: 13, fontWeight: '700', color: colors.textSecondary },
  });
}
