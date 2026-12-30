// Choosing a friend: a search box, the closest few, then more on request (owner, 2026-12-30). Used
// wherever something is sent: coins, boosts, stamps and videos. Rules: data/friend-picker-rules.ts.
import { type ReactNode, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { PersonAvatar } from '@/components/social/profile-card';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { IconButton } from '@/components/ui/icon-button';
import { Interactive } from '@/components/ui/interactive';
import { Text, TextInput } from '@/components/ui/text';
import { webStyle } from '@/components/ui/web';
import { Radius, Type, type ThemeColors } from '@/constants/theme';
import { FIRST_FRIENDS, MORE_FRIENDS, SEARCH_FROM, shownFriends } from '@/data/friend-picker-rules';
import { personName, type SocialPerson, useSocial } from '@/data/social';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

/** Your friends (each follows the other), and whether they are still being read. */
export function useFriends() {
  const social = useSocial();
  return {
    friends: social.people.filter((person) => person.relationship === 'friends'),
    loading: social.status === 'idle' || social.status === 'loading',
    error: social.status === 'error' ? social.error : null,
  };
}

/** `single`: tapping chooses one friend; otherwise friends are ticked on and off. */
export function FriendPicker({ friends, picked, onPick, single = false, loading = false, error = null, trailing }: {
  friends: readonly SocialPerson[];
  picked: readonly string[];
  onPick: (person: SocialPerson) => void;
  single?: boolean;
  loading?: boolean;
  error?: string | null;
  trailing?: (person: SocialPerson) => ReactNode;
}) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const [query, setQuery] = useState('');
  const [count, setCount] = useState(FIRST_FRIENDS);
  const [focused, setFocused] = useState(false);
  // While searching, the list keeps the height it had, so the search box does not jump under the finger.
  const [tall, setTall] = useState(0);
  const { shown, more } = shownFriends(friends, { query, count, picked });

  if (!friends.length) {
    return <Text style={styles.muted}>{loading ? 'Loading your friends…' : error ?? 'Friends who follow you back appear here. Add some in Connect.'}</Text>;
  }
  return (
    <View style={[styles.list, query ? { minHeight: tall } : null]} onLayout={query ? undefined : (event) => setTall(Math.round(event.nativeEvent.layout.height))}>
      {friends.length >= SEARCH_FROM ? (
        <View style={[styles.search, focused && styles.searchOn]}>
          <Icon name="search" size={17} color={colors.textTertiary} />
          <TextInput
            value={query}
            onChangeText={setQuery}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            placeholder={`Search your ${friends.length} friends`}
            placeholderTextColor={colors.textTertiary}
            autoCorrect={false}
            autoCapitalize="none"
            maxLength={40}
            accessibilityLabel="Search friends by name or username"
            style={styles.input}
          />
          {query ? <IconButton icon="close" label="Clear the search" size={30} onPress={() => setQuery('')} /> : null}
        </View>
      ) : null}
      {shown.map((person) => (
        <PickRow
          key={person.userId}
          label={personName(person)}
          detail={query && person.username && person.username !== personName(person) ? `@${person.username}` : undefined}
          trailing={trailing?.(person)}
          single={single}
          on={picked.includes(person.userId)}
          onPress={() => onPick(person)}
          leading={<PersonAvatar uid={person.userId} uri={person.avatarUrl} name={personName(person)} size={34} />}
        />
      ))}
      {shown.length ? null : <Text style={styles.muted}>No friend called “{query.trim()}”.</Text>}
      {more > 0 ? <Button label={`Show ${Math.min(more, MORE_FRIENDS)} more`} size="sm" variant="ghost" onPress={() => setCount(count + MORE_FRIENDS)} style={styles.more} /> : null}
    </View>
  );
}

/** A friend or group to choose. */
export function PickRow({ label, detail, on, onPress, leading, trailing, single = false }: { label: string; detail?: string; on: boolean; onPress: () => void; leading: ReactNode; trailing?: ReactNode; single?: boolean }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  return (
    <Interactive onPress={onPress} accessibilityRole={single ? 'radio' : 'checkbox'} accessibilityState={{ checked: on }} accessibilityLabel={label} style={({ hovered }) => [styles.row, hovered && styles.rowHover]}>
      {leading}
      <View style={styles.words}>
        <View style={styles.nameRow}>
          <Text style={styles.name} numberOfLines={1}>{label}</Text>
          {trailing}
        </View>
        {detail ? <Text style={styles.detail} numberOfLines={1}>{detail}</Text> : null}
      </View>
      <View style={[styles.check, on && styles.checkOn]}>{on ? <Icon name="check" size={13} color={colors.onPrimary} strokeWidth={3} /> : null}</View>
    </Interactive>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    list: { gap: 2 },
    search: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 44, paddingLeft: 12, paddingRight: 6, marginBottom: 6, borderWidth: 1, borderColor: colors.borderStrong, borderRadius: Radius.md, backgroundColor: colors.surfaceSunken },
    // 16 and up: iPhones zoom the page into a smaller box.
    searchOn: { borderColor: colors.primary },
    // The frame around it shows the focus.
    input: { flex: 1, minWidth: 0, paddingVertical: 10, color: colors.text, fontSize: 16, ...(webStyle({ outlineStyle: 'none' }) as object) },
    row: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 46, paddingVertical: 5, paddingHorizontal: 6, marginHorizontal: -6, borderRadius: Radius.md },
    rowHover: { backgroundColor: colors.surfaceMuted },
    words: { flex: 1, minWidth: 0 },
    nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
    name: { ...Type.callout, color: colors.text, flexShrink: 1 },
    detail: { ...Type.caption, color: colors.textTertiary },
    check: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: colors.borderStrong, alignItems: 'center', justifyContent: 'center' },
    checkOn: { backgroundColor: colors.primary, borderColor: colors.primary },
    more: { alignSelf: 'flex-start' },
    muted: { ...Type.caption, color: colors.textSecondary },
  });
}
