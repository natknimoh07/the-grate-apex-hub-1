import { router, useSegments } from 'expo-router';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { hidesBottomBar } from '@/components/nav-items';
import { setFindOpen, useFindOpen } from '@/components/quick-find-store';
import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { Sheet } from '@/components/ui/sheet';
import { Text, TextInput } from '@/components/ui/text';
import { webStyle } from '@/components/ui/web';
import { ORadius } from '@/constants/originate';
import { Type, type ThemeColors } from '@/constants/theme';
import { readClassSelection } from '@/data/class-curriculum';
import { FIXED_ITEMS, findItems, type FindItem, KIND_LABEL, SUGGESTED_IDS } from '@/data/find-rules';
import { useAuth } from '@/hooks/use-auth';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { freshLink } from '@/lib/routes';
import { countMissedSearch } from '@/data/usage';

const SUGGESTED = SUGGESTED_IDS.map((id) => FIXED_ITEMS.find((item) => item.id === id)).filter((item): item is FindItem => Boolean(item));
const CLOSED_ON = ['login', 'onboarding', 'privacy', 'terms', 'watch', 'widget', 'games'];

/**
 * "Find anything": one search for the learner's courses, topics and lessons, the study tools, the
 * pages and the settings. Opened from the search box on Study and Explore, the search button on Feed
 * and You, or Ctrl K (Command K on a Mac). Not during a quiz, an exam or the first-run steps.
 */
export function QuickFind() {
  const { session, user } = useAuth();
  const segments = useSegments() as string[];
  const open = useFindOpen();
  const allowed = Boolean(session) && !hidesBottomBar(segments) && !CLOSED_ON.includes(segments[0]);
  const selection = readClassSelection(user?.user_metadata);

  useEffect(() => {
    if (!allowed) setFindOpen(false);
  }, [allowed]);

  useEffect(() => {
    if (Platform.OS !== 'web' || !allowed) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && !event.altKey && !event.shiftKey && event.key?.toLowerCase() === 'k') {
        event.preventDefault();
        setFindOpen(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [allowed]);

  return (
    <Sheet visible={open && allowed} onClose={() => setFindOpen(false)} title="Find anything" width={600}>
      <FindBody key={`${selection?.classId}-${selection?.semester}`} classId={selection?.classId} semester={selection?.semester} />
    </Sheet>
  );
}

function FindBody({ classId, semester }: { classId?: string; semester?: number }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const [query, setQuery] = useState('');
  const [chosen, setChosen] = useState(0);
  const [lessons, setLessons] = useState<{ items: FindItem[]; status: 'loading' | 'ready' | 'failed' }>({ items: [], status: 'loading' });
  const input = useRef<TextInput>(null);

  useEffect(() => {
    let live = true;
    import('@/data/find-index')
      .then(({ loadStudyItems }) => loadStudyItems(classId && semester ? ({ classId, semester } as Parameters<typeof loadStudyItems>[0]) : null))
      .then((items) => { if (live) setLessons({ items, status: 'ready' }); })
      .catch(() => { if (live) setLessons({ items: [], status: 'failed' }); });
    // After the sheet has opened; focusing earlier makes phones jump.
    const timer = setTimeout(() => input.current?.focus(), 120);
    return () => { live = false; clearTimeout(timer); };
  }, [classId, semester]);

  const typed = query.trim() !== '';
  const results = useMemo(
    () => (typed ? findItems([...lessons.items, ...FIXED_ITEMS], query) : [...lessons.items.filter((item) => item.kind === 'course'), ...SUGGESTED]),
    [lessons.items, query, typed],
  );

  // Nothing found, and the learner has stopped typing: counted for the team (data/usage.ts), so a
  // topic many people look for can be added.
  const missed = typed && results.length === 0 && lessons.status === 'ready' ? query : null;
  useEffect(() => {
    if (!missed) return;
    const timer = setTimeout(() => void countMissedSearch(missed), 2000);
    return () => clearTimeout(timer);
  }, [missed]);

  const current = Math.min(chosen, results.length - 1);

  const openItem = (item: FindItem) => {
    setFindOpen(false);
    router.push(freshLink(item.href));
  };

  return (
    <View style={styles.body}>
      <View style={styles.inputRow}>
        <Icon name="search" size={18} color={colors.textTertiary} />
        <TextInput
          ref={input}
          style={styles.input}
          value={query}
          onChangeText={(text) => { setQuery(text); setChosen(0); }}
          onKeyPress={(event) => {
            const key = event.nativeEvent.key;
            if (key !== 'ArrowDown' && key !== 'ArrowUp') return;
            event.preventDefault();
            setChosen(Math.max(0, Math.min(results.length - 1, current + (key === 'ArrowDown' ? 1 : -1))));
          }}
          onSubmitEditing={() => { if (results[current]) openItem(results[current]); }}
          placeholder="Type a topic, lesson, tool or setting"
          placeholderTextColor={colors.textTertiary}
          autoCorrect={false}
          autoCapitalize="none"
          returnKeyType="go"
          maxLength={80}
          accessibilityLabel="Find anything"
        />
        {typed ? (
          <Interactive onPress={() => { setQuery(''); setChosen(0); input.current?.focus(); }} accessibilityRole="button" accessibilityLabel="Clear the search" style={styles.clear}>
            <Icon name="close" size={16} color={colors.textSecondary} />
          </Interactive>
        ) : null}
      </View>

      {typed ? null : <Text style={styles.heading}>Go to</Text>}
      <View accessibilityLiveRegion="polite">
        {results.map((item, index) => (
          <Interactive
            key={item.id}
            onPress={() => openItem(item)}
            accessibilityRole="link"
            accessibilityLabel={`${item.title}. ${KIND_LABEL[item.kind]}. ${item.detail}`}
            style={({ hovered }) => [styles.row, (hovered || (typed && index === current)) && styles.rowOn]}
          >
            <Icon name={item.icon} size={18} color={colors.primaryText} />
            <View style={styles.flex}>
              <Text style={styles.title} numberOfLines={1}>{item.title}</Text>
              <Text style={styles.detail} numberOfLines={1}>{item.detail}</Text>
            </View>
            <Text style={styles.kind}>{KIND_LABEL[item.kind]}</Text>
          </Interactive>
        ))}
      </View>
      {typed && results.length === 0 && lessons.status !== 'loading' ? (
        <Text style={styles.note}>Nothing matches “{query.trim()}”. Try one word, such as the topic’s name.</Text>
      ) : null}
      {lessons.status === 'loading' ? <Text style={styles.note}>Loading your lessons…</Text> : null}
      {lessons.status === 'failed' ? <Text style={styles.note}>Your lessons could not be loaded, so only tools, pages and settings are searched.</Text> : null}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    body: { gap: 10, minHeight: 360 },
    inputRow: { flexDirection: 'row', alignItems: 'center', gap: 10, minHeight: 48, paddingLeft: 14, paddingRight: 6, borderRadius: ORadius.control, borderWidth: 1.5, borderColor: colors.primary, backgroundColor: colors.surface },
    input: { flex: 1, minWidth: 0, minHeight: 44, fontSize: 16, color: colors.text, ...(webStyle({ outlineStyle: 'none' }) as object) },
    clear: { width: 36, height: 36, alignItems: 'center', justifyContent: 'center', borderRadius: ORadius.control },
    heading: { fontSize: 13, fontWeight: '600', color: colors.textSecondary, marginTop: 4 },
    row: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 54, paddingVertical: 8, paddingHorizontal: 10, borderRadius: ORadius.control },
    rowOn: { backgroundColor: colors.surfaceMuted },
    flex: { flex: 1, minWidth: 0, gap: 1 },
    title: { ...Type.headline, fontSize: 15, fontWeight: '600', color: colors.text },
    detail: { fontSize: 13, lineHeight: 18, color: colors.textSecondary },
    kind: { fontSize: 12, color: colors.textTertiary },
    note: { fontSize: 13.5, lineHeight: 19, color: colors.textSecondary, paddingHorizontal: 10 },
  });
}
