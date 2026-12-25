// A sideways row of "Suggested for you" cards between the posts in the Feed
// (owner, 2026-12-25): picture, name, why, Follow, and × to hide someone.
import { router, type Href } from 'expo-router';
import { useEffect, useRef } from 'react';
import { Platform, ScrollView, StyleSheet, View } from 'react-native';

import { PersonAvatar } from '@/components/social/profile-card';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import { VerifiedBadge } from '@/components/ui/verified-badge';
import { Radius, Type, type ThemeColors } from '@/constants/theme';
import { rotateForSlot } from '@/data/feed-suggestion-rules';
import type { FeedSuggestions } from '@/data/feed-suggestions';
import { personName } from '@/data/social';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { routes } from '@/lib/routes';

export function FeedSuggestionsRow({ slot, suggestions }: { slot: number; suggestions: FeedSuggestions }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const ref = useRef<View>(null);
  const { want, followed } = suggestions;

  // On the web, wait until the row is nearly on screen before loading anyone.
  useEffect(() => {
    const node = ref.current as unknown as Element | null;
    if (Platform.OS !== 'web' || !node || typeof IntersectionObserver === 'undefined') { want(); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) { want(); observer.disconnect(); }
    }, { rootMargin: '400px' });
    observer.observe(node);
    return () => observer.disconnect();
  }, [want]);

  const people = rotateForSlot(suggestions.people, slot);

  return (
    <View ref={ref} collapsable={false} style={styles.wrap}>
      {people.length ? (
        <>
          <View style={styles.headRow}>
            <Text style={styles.heading}>Suggested for you</Text>
            <Interactive onPress={() => router.push('/social/friends' as Href)} accessibilityRole="link" style={styles.seeAllButton}>
              <Text style={styles.seeAll}>See all</Text>
            </Interactive>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.cards}>
            {people.map((person) => {
              const done = followed.includes(person.userId);
              const name = personName(person);
              return (
                <View key={person.userId} style={styles.card}>
                  <Interactive onPress={() => suggestions.dismiss(person.userId)} accessibilityRole="button" accessibilityLabel={`Hide ${name}`} style={styles.hide}>
                    <Icon name="close" size={16} color={colors.textSecondary} />
                  </Interactive>
                  <PersonAvatar uid={person.userId} uri={person.avatarUrl} name={name} size={104} />
                  <Interactive onPress={() => router.push(routes.profile(person.userId))} accessibilityRole="link" accessibilityLabel={`View ${name}'s profile`} style={styles.who}>
                    <View style={styles.nameRow}>
                      <Text style={styles.name} numberOfLines={1}>{name}</Text>
                      <VerifiedBadge username={person.username} uid={person.userId} size={13} />
                    </View>
                    <Text style={styles.reason} numberOfLines={1}>{person.reason ?? 'Suggested for you'}</Text>
                  </Interactive>
                  <Button
                    label={done ? 'Following' : person.relationship === 'incoming' ? 'Follow back' : 'Follow'}
                    size="sm"
                    fullWidth
                    variant={done ? 'secondary' : 'primary'}
                    disabled={done}
                    onPress={() => void suggestions.follow(person.userId)}
                    accessibilityLabel={done ? `Following ${name}` : `Follow ${name}`}
                  />
                </View>
              );
            })}
          </ScrollView>
        </>
      ) : null}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    // A hair of height even when empty, so the screen observer can see it.
    wrap: { minHeight: 1, gap: 10 },
    headRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
    heading: { ...Type.headline, color: colors.text },
    seeAllButton: { paddingVertical: 6, paddingHorizontal: 4 },
    seeAll: { ...Type.callout, fontWeight: '600', color: colors.primaryText },
    cards: { gap: 10, paddingBottom: 2 },
    card: { width: 172, alignItems: 'center', gap: 8, padding: 12, paddingTop: 16, borderRadius: Radius.lg, borderWidth: 1, borderColor: colors.border, backgroundColor: colors.surface },
    hide: { position: 'absolute', top: 4, right: 4, zIndex: 1, width: 32, height: 32, alignItems: 'center', justifyContent: 'center' },
    who: { alignSelf: 'stretch', alignItems: 'center', gap: 2 },
    nameRow: { flexDirection: 'row', alignItems: 'center', gap: 4, maxWidth: '100%' },
    name: { ...Type.headline, fontSize: 14, color: colors.text, flexShrink: 1 },
    reason: { ...Type.caption, color: colors.textSecondary },
  });
}
