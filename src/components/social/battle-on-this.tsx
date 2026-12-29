import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import { Type, type ThemeColors } from '@/constants/theme';
import { battleOnFor, type BattlePlace, battleTitleFor, startBattle } from '@/data/battle-start';
import { personName, type SocialPerson, useSocial } from '@/data/social';
import { useThemedStyles } from '@/hooks/use-theme';
import { friendlyError } from '@/lib/errors';

// "Battle a friend on this" (owner, 2026-12-27): after a lesson or a quiz. The topic is already
// chosen, so the learner only taps someone; friends who are online come first.
const SHOWN = 4;

export function BattleOnThis({ topicId, lessonId, courseId }: BattlePlace) {
  const styles = useThemedStyles(createStyles);
  const { people } = useSocial();
  const [title, setTitle] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let live = true;
    // Offline, or no battle questions here: nothing is offered.
    void battleTitleFor({ topicId, lessonId, courseId }).then((found) => { if (live) setTitle(found); }).catch(() => undefined);
    return () => { live = false; };
  }, [topicId, lessonId, courseId]);

  const friends = useMemo(
    () => people.filter((person) => person.relationship === 'friends').sort((a, b) => Number(b.isOnline) - Number(a.isOnline)).slice(0, SHOWN),
    [people]
  );

  async function go(person: SocialPerson | null) {
    if (busy) return;
    setBusy(true);
    setError(null);
    try {
      const on = await battleOnFor({ topicId, lessonId, courseId });
      if (!on) throw new Error('This lesson does not have enough battle questions yet.');
      startBattle({ on, person: person && { userId: person.userId, name: personName(person), avatarUrl: person.avatarUrl } });
    } catch (problem) {
      setError(friendlyError(problem, 'The battle could not be set up. Try again.'));
    } finally {
      setBusy(false);
    }
  }

  if (!title) return null;
  return (
    <View style={styles.card}>
      <Text style={styles.kicker}>THINK YOU KNOW IT?</Text>
      <Text style={styles.title}>Battle a friend on {title}</Text>
      <Text style={styles.text}>{friends.length ? 'The topic is already chosen. Tap someone.' : 'The topic is already chosen. Pick who to challenge.'}</Text>
      {friends.length ? (
        <View style={styles.people}>
          {friends.map((person) => (
            <Interactive key={person.userId} onPress={() => void go(person)} disabled={busy} accessibilityRole="button" accessibilityLabel={`Battle ${personName(person)}${person.isOnline ? ', online now' : ''}`} style={styles.person}>
              <View>
                <Avatar uri={person.avatarUrl} name={personName(person)} size={52} ring={person.isOnline ? 'gold' : 'none'} />
                {person.isOnline ? <View style={styles.online} /> : null}
              </View>
              <Text style={styles.name} numberOfLines={1}>{person.username ? `@${person.username}` : personName(person)}</Text>
            </Interactive>
          ))}
        </View>
      ) : null}
      <Button label={friends.length ? 'Someone else' : 'Choose who to battle'} variant={friends.length ? 'secondary' : 'primary'} size="sm" loading={busy} onPress={() => void go(null)} />
      {error ? <Text style={styles.text}>{error}</Text> : null}
    </View>
  );
}

// The learner's own theme colours (owner, 2026-12-29). The arena colours washed out on the light Legacy
// themes: pale and accent words straight on the page's orange or sand.
function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    card: { alignItems: 'center', gap: 10, padding: 20, borderRadius: 22, backgroundColor: colors.surfaceElevated, borderWidth: 1, borderColor: colors.primaryBorder, alignSelf: 'stretch' },
    kicker: { ...Type.overline, letterSpacing: 1.2, color: colors.accentText },
    title: { ...Type.title3, color: colors.text, textAlign: 'center' },
    text: { fontSize: 13.5, lineHeight: 20, color: colors.textSecondary, textAlign: 'center' },
    people: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 4, marginVertical: 4 },
    person: { alignItems: 'center', gap: 6, width: 62, borderRadius: 14, paddingVertical: 4 },
    online: { position: 'absolute', right: 0, bottom: 0, width: 14, height: 14, borderRadius: 7, backgroundColor: '#22C55E', borderWidth: 2, borderColor: colors.surfaceElevated },
    name: { fontSize: 12.5, fontWeight: '700', color: colors.text, maxWidth: 62 },
  });
}
