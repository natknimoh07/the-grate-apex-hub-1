// The original inside a repost, used from where it is (owner, 2027-01-02): a question is answered and a
// poll voted on here, and Reply opens the original's comments. Everything is saved on the original, so
// there is one answer per learner and one set of results however many times it is reshared.
import { StyleSheet, View } from 'react-native';

import { MediaCarousel, postMedia } from '@/components/social/media-carousel';
import { PostPoll } from '@/components/social/poll-card';
import { StumpById } from '@/components/social/stump-card';
import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import { Radius, Type, type ThemeColors } from '@/constants/theme';
import { type CommunityPost, displayBody } from '@/data/community';
import { personName, type SocialPerson } from '@/data/social';
import type { StumpAnswer } from '@/data/stumps';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

export function ResharedPost({ post, people, ownId, ownName, answered, onAnswered, onOpen }: {
  post: CommunityPost; people: readonly SocialPerson[]; ownId: string | null; ownName: string;
  /** My answer to the original, when it was just given on another card. */
  answered?: StumpAnswer;
  onAnswered?: (postId: string, answer: StumpAnswer) => void;
  onOpen: (original: CommunityPost) => void;
}) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const original = post.reshared_post;
  if (!original) return <View style={styles.box}><Text style={styles.muted}>The original post can’t be shown.</Text></View>;

  const nameOf = (uid: string) => {
    if (uid === ownId) return 'You';
    const person = people.find((item) => item.userId === uid);
    return person ? personName(person) : null;
  };
  const author = original.author_id === ownId ? ownName : nameOf(original.author_id) ?? (original.author_name ? `@${original.author_name}` : 'a learner');
  const words = displayBody(original);
  const media = postMedia(original).filter((item) => item.type !== 'audio');
  const body = words ? (
    <Interactive onPress={() => onOpen(original)} accessibilityRole="button" accessibilityLabel="Open the original post"><Text style={styles.body}>{words}</Text></Interactive>
  ) : null;

  return (
    <View style={styles.box}>
      <Text style={styles.muted}>Original post by {author}</Text>
      {original.poll ? (
        <PostPoll postId={original.id} poll={original.poll} nameOf={nameOf} />
      ) : original.stump ? (
        <StumpById postId={original.id} stump={original.stump} authorId={original.author_id} ownId={ownId} answered={answered} onAnswered={(answer) => onAnswered?.(original.id, answer)} fallback={body} />
      ) : body}
      {/* Shaped like the original: a fixed box cut and blew up the picture (owner, 2027-01-02). */}
      {media.length ? <MediaCarousel items={media} height={560} minHeight={200} adaptive fit="contain" onPress={() => onOpen(original)} /> : null}
      <Interactive onPress={() => onOpen(original)} accessibilityRole="button" accessibilityLabel={`Reply to ${author}, ${original.comments} comments`} style={styles.reply}>
        <Icon name="comment" size={16} color={colors.primaryText} />
        <Text style={styles.replyText}>Reply to {author}{original.comments ? ` · ${original.comments}` : ''}</Text>
      </Interactive>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    box: { gap: 9, borderWidth: 1, borderColor: colors.border, borderRadius: Radius.md, padding: 12, backgroundColor: colors.surfaceMuted },
    body: { ...Type.callout, color: colors.text, lineHeight: 21 },
    muted: { ...Type.caption, color: colors.textTertiary },
    reply: { flexDirection: 'row', alignItems: 'center', gap: 7, alignSelf: 'flex-start', minHeight: 40 },
    replyText: { fontSize: 13.5, fontWeight: '700', color: colors.primaryText },
  });
}
