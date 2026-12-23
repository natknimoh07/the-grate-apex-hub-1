import AsyncStorage from '@react-native-async-storage/async-storage';
import { type Href, router } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { IconButton } from '@/components/ui/icon-button';
import { Card } from '@/components/ui/interactive';
import { List, ListRow } from '@/components/ui/list';
import { SectionHeader } from '@/components/ui/screen';
import { useProgress, waitForProgressSync } from '@/data/progress';
import { useSocial } from '@/data/social';
import { useAuth } from '@/hooks/use-auth';

const KEY = 'grateapex_feed_welcome_closed';

/**
 * Two first steps at the top of a brand-new learner's Feed, which is otherwise empty (owner, 2026-12-23).
 * Gone after their first lesson, or when closed. Everyone else's Feed stays posts only.
 */
export function FeedWelcome() {
  const { user } = useAuth();
  const { lessonsCompleted } = useProgress();
  const social = useSocial();
  const [show, setShow] = useState(false);
  const uid = user?.uid;

  useEffect(() => {
    if (!uid) return;
    let live = true;
    // Only once the account's progress has arrived, so an existing learner on a new phone never sees it.
    void Promise.all([AsyncStorage.getItem(`${KEY}:${uid}`).catch(() => '1'), waitForProgressSync()]).then(([closed]) => { if (live) setShow(closed !== '1'); });
    return () => { live = false; };
  }, [uid]);

  if (!show || !uid || lessonsCompleted > 0) return null;
  const friends = social.people.filter((person) => person.relationship === 'friends').length;
  return (
    <Card style={styles.card}>
      <View style={styles.head}>
        <SectionHeader title="Welcome. Start here" subtitle="Two steps, and this page fills up with your classmates." style={styles.heading} />
        <IconButton icon="close" label="Close" size={36} onPress={() => { setShow(false); void AsyncStorage.setItem(`${KEY}:${uid}`, '1').catch(() => undefined); }} />
      </View>
      <View style={styles.list}>
        <List accessibilityLabel="First steps">
          <ListRow title="Start your first lesson" detail="Your courses are in Study, in lecture order." onPress={() => router.push('/learn?part=courses' as Href)} />
          <ListRow title="Find classmates" detail={friends ? `${friends} friend${friends === 1 ? '' : 's'} so far` : 'Follow people to see their stories and posts here.'} onPress={() => router.push('/social/friends' as Href)} />
        </List>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { gap: 10, marginBottom: 18 },
  head: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  heading: { flex: 1, marginBottom: 0 },
  list: { paddingHorizontal: 12 },
});
