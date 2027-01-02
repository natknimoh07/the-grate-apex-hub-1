import { LIVE_SITE } from '@/lib/live-site';
import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { Fragment, useCallback, useEffect, useRef, useState } from 'react';
import { Alert, Platform, Share, StyleSheet, TextInput, useWindowDimensions, View } from 'react-native';
import { Text } from '@/components/ui/text';

import { Avatar } from '@/components/ui/avatar';
import { PersonAvatar } from '@/components/social/profile-card';
import { VerifiedBadge } from '@/components/ui/verified-badge';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Card, Interactive } from '@/components/ui/interactive';
import { Pill } from '@/components/ui/pill';
import { type LoadOlder, QuestionReel } from '@/components/social/question-reel';
import { withNewestPage, withOlderPage } from '@/data/question-reel-rules';
import { feedAfter, onFeedChange } from '@/data/feed-changes';
import type { StumpAnswer } from '@/data/stumps';
import { routes } from '@/lib/routes';
import { ReportSheet, type ReportTarget } from '@/components/social/report-sheet';
import { useIsAdmin } from '@/components/experience/experience-sync';
import { removeCommentAsAdmin, removePostAsAdmin } from '@/data/admin-tools';
import { FeedSuggestionsRow } from '@/components/social/feed-suggestions';
import { suggestionSlot } from '@/data/feed-suggestion-rules';
import { useFeedSuggestions } from '@/data/feed-suggestions';
import { RepostIcon, type RepostState } from '@/components/social/repost-icon';
import { ResharedPost } from '@/components/social/reshared-post';
import { StumpCard, useStumpQuestion } from '@/components/social/stump-card';
import { PollComposer, PostPoll } from '@/components/social/poll-card';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Sheet } from '@/components/ui/sheet';
import { addPostComment, deletePostComment, createCommunityPost, createPollPost, createVoicePost, deleteCommunityPost, displayBody, type FeedCursor, feedPage, listPostsBy, listPostComments, postExists, postLiked, recordPostView, setPostLike, type CommunityMedia, type CommunityPost } from '@/data/community';
import { loadMyReposts, type MyReposts, saveMyReposts } from '@/data/my-reposts';
import { changed, myRepostsOf, originalId } from '@/data/repost-rules';
import { personName, type SocialPerson, useSocial } from '@/data/social';
import { useDisplayName } from '@/data/user';
import { useAuth } from '@/hooks/use-auth';
import { auth } from '@/lib/firebase';
import { API_BASE } from '@/lib/live-site';
import { Radius, Type, type ThemeColors } from '@/constants/theme';
import { MentionInput } from '@/components/social/mention-input';
import { PostDetail, type PostComment } from '@/components/social/post-detail';
import { MediaCarousel, postMedia } from '@/components/social/media-carousel';
import { discardVoiceClip, VoiceClipRecorder, type VoiceClip } from '@/components/social/voice-clip';
import { VoiceNotePlayer } from '@/components/social/voice-note';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { latestWins } from '@/lib/latest-wins';
import { useOpenLink } from '@/hooks/use-open-link';


// Posts this learner chose "Not interested" for (this device only).
const HIDDEN_KEY = 'grateapex_hidden_posts';

const UNDO_REPOST = 'Remove your reshare? The original post stays.';

/** Everyone's posts (Feed), or one learner's posts (their profile, with authorId). */
export function CommunityPostsFeed({ authorId, showComposer = true }: { authorId?: string; showComposer?: boolean } = {}) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const social = useSocial();
  const suggestions = useFeedSuggestions();
  const { user } = useAuth();
  const displayName = useDisplayName();
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [composeOpen, setComposeOpen] = useState(false);
  useOpenLink('post', () => { if (showComposer) setComposeOpen(true); });
  const [draft, setDraft] = useState('');
  const [media, setMedia] = useState<CommunityMedia[]>([]);
  const [busy, setBusy] = useState(false);
  const [visibility, setVisibility] = useState<'everyone' | 'friends'>('everyone');
  // Polls (data/polls.ts): written in their own sheet, posted to the feed.
  const [pollOpen, setPollOpen] = useState(false);
  const [questionOpen, setQuestionOpen] = useState(false);
  const [questionDraft, setQuestionDraft] = useState('');
  const [questionOptions, setQuestionOptions] = useState(['', '', '', '']);
  const [selectedPost, setSelectedPost] = useState<CommunityPost | null>(null);
  const [comments, setComments] = useState<PostComment[]>([]);
  const [commentDraft, setCommentDraft] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  // A voice note recorded for a new post, and one recorded for a reply.
  const [voice, setVoice] = useState<VoiceClip | null>(null);
  const [replyVoice, setReplyVoice] = useState<VoiceClip | null>(null);
  // The top-level comment a reply is filed under (set together with replyingTo).
  const [replyParent, setReplyParent] = useState<string | null>(null);
  const [notice, setNotice] = useState('');
  const [reportTarget, setReportTarget] = useState<ReportTarget | null>(null);
  const { isAdmin } = useIsAdmin();
  const [hiddenIds, setHiddenIds] = useState<readonly string[]>([]);
  useEffect(() => {
    void AsyncStorage.getItem(HIDDEN_KEY).then((saved) => { if (saved) setHiddenIds(JSON.parse(saved)); }).catch(() => {});
  }, []);
  const hidePost = (target: ReportTarget) => {
    const next = [...new Set([...hiddenIds, target.id])].slice(-500);
    setHiddenIds(next);
    setSelectedPost((current) => (current?.id === target.id ? null : current));
    void AsyncStorage.setItem(HIDDEN_KEY, JSON.stringify(next)).catch(() => {});
  };
  // Only the newest load is shown: one started before a post was made would take it off again.
  const loads = useRef(0);

  // Older posts are loaded a page at a time, when the bottom of the feed is reached.
  const shownPosts = useRef<CommunityPost[]>([]);
  useEffect(() => { shownPosts.current = posts; }, [posts]);
  const cursor = useRef<FeedCursor>(null);
  const loadingOlder = useRef<ReturnType<LoadOlder> | null>(null);
  const [more, setMore] = useState(false);
  const [olderBusy, setOlderBusy] = useState(false);
  const [olderFailed, setOlderFailed] = useState(false);
  // Changes with each page, so the bottom of the feed looks again whether it is in view.
  const [pagesLoaded, setPagesLoaded] = useState(0);
  const [reelPost, setReelPost] = useState<string | null>(null);
  const [answeredInReel, setAnsweredInReel] = useState<Record<string, StumpAnswer>>({});
  const phone = useWindowDimensions().width < 700;

  const refresh = useCallback(async () => {
    setError(null);
    const load = ++loads.current;
    try {
      let nextPosts: CommunityPost[];
      if (authorId) nextPosts = await listPostsBy(authorId);
      else {
        await loadingOlder.current?.catch(() => undefined);
        const newest = await feedPage(null);
        if (load !== loads.current) return;
        const merged = withNewestPage(shownPosts.current, newest.posts);
        nextPosts = merged.posts;
        if (!merged.kept) { cursor.current = newest.next; setMore(Boolean(newest.next)); }
      }
      if (load !== loads.current) return;
      setPosts(nextPosts);
      setSelectedPost((current) => current ? nextPosts.find((post) => post.id === current.id) ?? current : current);
    }
    catch (caught) { setError(getErrorMessage(caught, 'Could not load posts.')); }
    finally { setLoading(false); }
  }, [authorId]);

  useEffect(() => { queueMicrotask(() => { void refresh(); }); }, [refresh]);

  const isPostVisible = useCallback(
    (post: CommunityPost) => {
      if (post.visibility !== 'friends') return true;
      const myId = user?.id ?? social.userId;
      if (post.author_id && myId && post.author_id === myId) return true;
      return social.people.some((person) => person.userId === post.author_id && person.relationship === 'friends');
    },
    [user?.id, social.userId, social.people]
  );

  const visible = (post: CommunityPost) => !hiddenIds.includes(post.id) && isPostVisible(post);
  const visibleNow = useRef(visible);
  useEffect(() => { visibleNow.current = visible; });
  /** The next older page: added to the feed, and given to the full-screen questions. */
  const loadOlder = useCallback<LoadOlder>(() => {
    loadingOlder.current ??= (async () => {
      const after = cursor.current;
      if (!after) return { posts: [], more: false };
      setOlderBusy(true);
      setOlderFailed(false);
      try {
        const page = await feedPage(after);
        cursor.current = page.next;
        setPosts((all) => withOlderPage(all, page.posts));
        setMore(Boolean(page.next));
        setPagesLoaded((count) => count + 1);
        return { posts: page.posts.filter((post) => visibleNow.current(post)), more: Boolean(page.next) };
      } catch (caught) {
        setOlderFailed(true);
        throw caught;
      } finally {
        setOlderBusy(false);
        loadingOlder.current = null;
      }
    })();
    return loadingOlder.current;
  }, []);
  const noteReelAnswer = useCallback((postId: string, answer: StumpAnswer) => setAnsweredInReel((all) => ({ ...all, [postId]: answer })), []);

  // A post made or removed anywhere shows here at once, then the newest page is read again.
  useEffect(() => onFeedChange((change) => {
    setPosts((all) => feedAfter(all, change, authorId));
    if (change.kind === 'made') void refresh();
  }), [authorId, refresh]);

  async function chooseMedia() {
    const permission = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!permission.granted) { setError('Allow photo library access to attach media.'); return; }
    // Up to 3 photos or videos per post (the shared rules' limit), shown as a carousel.
    const room = 3 - media.length;
    if (room <= 0) { setError('A post can have up to 3 photos or videos.'); return; }
    const result = await ImagePicker.launchImageLibraryAsync({ mediaTypes: ['images', 'videos'], quality: 0.85, videoMaxDuration: 60, allowsMultipleSelection: true, selectionLimit: room });
    if (result.canceled || !result.assets.length) return;
    const picked = result.assets.slice(0, room).map((asset, at): CommunityMedia => {
      const type = asset.type === 'video' ? 'video' : 'image';
      return { uri: asset.uri, type, mimeType: asset.mimeType ?? (type === 'video' ? 'video/mp4' : 'image/jpeg'), filename: asset.fileName ?? `grateapex-${Date.now()}-${at}.${type === 'video' ? 'mp4' : 'jpg'}`, size: asset.fileSize };
    });
    setMedia((list) => [...list, ...picked].slice(0, 3));
    setError(null);
  }

  async function publish(resharedPostId?: string) {
    if ((!draft.trim() && !media.length && !voice && !resharedPostId) || busy) return;
    setBusy(true);
    setError(null);
    try {
      if (voice) await createVoicePost(draft, voice, visibility);
      else await createCommunityPost(draft, resharedPostId ? undefined : media, resharedPostId, undefined, visibility);
      if (voice) { discardVoiceClip(voice); setVoice(null); }
      setDraft('');
      setMedia([]);
      setVisibility('everyone');
      setComposeOpen(false);
      setNotice(resharedPostId ? 'Reposted to your feed.' : visibility === 'friends' ? 'Your post is live for your friends.' : 'Your post is live for everyone.');
    } catch (caught) { setError(getErrorMessage(caught, 'Could not publish this post.')); }
    finally { setBusy(false); }
  }

  async function submitPastQuestion() {
    if (busy) return;
    const prompt = questionDraft.trim();
    const options = questionOptions.map((option) => option.trim());
    if (!prompt || options.some((option) => !option)) { setError('Enter the question and all four options.'); return; }
    const token = await auth.currentUser?.getIdToken();
    if (!token) { setError('Sign in to contribute a past question.'); return; }
    setBusy(true);
    setError(null);
    try {
      const response = await fetch(`${API_BASE}/api/question-report`, {
        method: 'POST',
        headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
        body: JSON.stringify({ kind: 'past-question', prompt, options }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result.error || 'Could not send your contribution.');
      setQuestionOpen(false);
      setQuestionDraft('');
      setQuestionOptions(['', '', '', '']);
      setNotice('Thanks for contributing a past question!');
    } catch (caught) { setError(getErrorMessage(caught, 'Could not send your contribution.')); }
    finally { setBusy(false); }
  }

  // Posts I have reshared: the repost button shows a tick on them (data/my-reposts.ts).
  const ownId = user?.id ?? social.userId;
  const [reposts, setReposts] = useState<MyReposts>({});
  const [reposting, setReposting] = useState<string | null>(null);
  useEffect(() => {
    if (!ownId) return;
    let live = true;
    void loadMyReposts(ownId).then((saved) => { if (live) setReposts((here) => ({ ...saved, ...here })); });
    return () => { live = false; };
  }, [ownId]);
  const repostState = (post: CommunityPost): RepostState => (reposting === originalId(post) ? 'sending' : myRepostsOf(originalId(post), posts, ownId, reposts).length ? 'done' : 'idle');

  // Repost: shares the original post (a repost of a repost shares its original), once. Tapped again, it offers to take it down.
  async function repost(post: CommunityPost) {
    if (reposting || !ownId) return;
    const id = originalId(post);
    if (myRepostsOf(id, posts, ownId, reposts).length) { confirmUndoRepost(id); return; }
    setReposting(id);
    setError(null);
    try {
      const made = await createCommunityPost('', undefined, id);
      setReposts((all) => {
        const next = { ...all, [id]: made.id };
        saveMyReposts(ownId, next);
        return next;
      });
    } catch (caught) { setError(getErrorMessage(caught, 'Could not repost this post.')); }
    finally { setReposting(null); }
  }

  /** Takes my reshares off the feed here; the original can then be reshared again. */
  function forgetReposts(ids: readonly string[]) {
    setPosts((all) => all.filter((item) => !ids.includes(item.id)));
    setSelectedPost((current) => (current && ids.includes(current.id) ? null : current));
    if (!ownId) return;
    const next = Object.fromEntries(Object.entries(reposts).filter(([, mine]) => !ids.includes(mine)));
    setReposts(next);
    saveMyReposts(ownId, next);
  }

  /** Takes down my reshares of a post (the tick), or `only` one of them (Delete on it). */
  async function undoRepost(original: string, only?: string) {
    if (reposting) return;
    const ids = only ? [only] : myRepostsOf(original, posts, ownId, reposts);
    setReposting(original);
    setError(null);
    try {
      // One deleted on another device is already gone.
      for (const id of ids) if (await postExists(id)) await deleteCommunityPost(id);
      forgetReposts(ids);
    } catch (caught) { setError(getErrorMessage(caught, 'Could not remove your reshare.')); }
    finally { setReposting(null); }
  }

  function confirmUndoRepost(original: string, only?: string) {
    if (Platform.OS === 'web') {
      if (globalThis.confirm(UNDO_REPOST)) void undoRepost(original, only);
      return;
    }
    Alert.alert('Remove your reshare?', 'The original post stays.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => { void undoRepost(original, only); } },
    ]);
  }

  // The heart answers the tap at once and is saved behind it (owner, 2026-12-24); it goes back if the save fails.
  const showLike = useCallback((id: string, on: boolean) => {
    const apply = changed<CommunityPost>(id, (item) => (Boolean(item.my_reaction) === on ? item
      : { ...item, my_reaction: on ? 'like' : null, reactions: Math.max(0, item.reactions + (on ? 1 : -1)) }));
    setPosts((all) => all.map(apply));
    setSelectedPost((item) => (item ? apply(item) : item));
  }, []);
  const [saveLike] = useState(() => latestWins(setPostLike, (id, saved, caught) => {
    showLike(id, saved);
    setError(getErrorMessage(caught, 'Could not update this reaction.'));
  }));
  function like(post: CommunityPost) {
    const on = !post.my_reaction;
    showLike(post.id, on);
    void saveLike(post.id, on);
  }

  async function sharePost(post: CommunityPost) {
    const appUrl = `${LIVE_SITE}/`;
    const message = `${post.body.trim() || 'A post from my GrAte Apex Hub community'}\n\n${appUrl}`;
    try {
      if (Platform.OS === 'web') {
        const browserNavigator = globalThis.navigator as Navigator & { share?: (data: ShareData) => Promise<void> };
        if (typeof browserNavigator.share === 'function') {
          await browserNavigator.share({ title: 'GrAte Apex Hub', text: post.body.trim(), url: appUrl });
        } else if (browserNavigator.clipboard?.writeText) {
          await browserNavigator.clipboard.writeText(message);
          setNotice('Post text and app link copied.');
        } else {
          setNotice(message);
        }
        return;
      }
      const result = await Share.share({ message, title: 'GrAte Apex Hub' });
      if (result.action === Share.sharedAction) setNotice('Post shared.');
    } catch (caught) {
      if (caught instanceof Error && caught.name === 'AbortError') return;
      setError(getErrorMessage(caught, 'Could not share this post.'));
    }
  }

  // Counts my view once (not for my own posts) and shows it straight away.
  function markSeen(post: CommunityPost) {
    void recordPostView(post.id, post.author_id).then((counted) => {
      if (!counted) return;
      const bump = changed<CommunityPost>(post.id, (item) => ({ ...item, views: (item.views ?? 0) + 1 }));
      setPosts((all) => all.map(bump));
      setSelectedPost((current) => (current ? bump(current) : current));
    });
  }

  async function openPost(post: CommunityPost) {
    if (!isPostVisible(post)) return;
    markSeen(post);
    setSelectedPost(post);
    setComments([]);
    setCommentDraft('');
    setReplyingTo(null);
    setReplyParent(null);
    setReplyVoice(null);
    // The original of a repost comes without my like.
    if (!posts.some((item) => item.id === post.id)) {
      void postLiked(post.id).then((on) => {
        const apply = changed<CommunityPost>(post.id, (item) => ({ ...item, my_reaction: on ? 'like' : null }));
        setPosts((all) => all.map(apply));
        setSelectedPost((current) => (current ? apply(current) : current));
      }).catch(() => undefined);
    }
    try { setComments(await listPostComments(post.id) as PostComment[]); }
    catch (caught) { setError(getErrorMessage(caught, 'Could not load comments.')); }
  }

  async function sendComment() {
    if (!selectedPost || (!commentDraft.trim() && !replyVoice)) return;
    setBusy(true);
    try {
      await addPostComment(selectedPost.id, commentDraft, replyParent ? { parentId: replyParent, replyTo: replyingTo } : undefined, replyVoice ? { blob: replyVoice.blob, seconds: replyVoice.seconds } : undefined);
      if (replyVoice) { discardVoiceClip(replyVoice); setReplyVoice(null); }
      setCommentDraft('');
      setReplyingTo(null);
      setReplyParent(null);
      setComments(await listPostComments(selectedPost.id) as PostComment[]);
      setPosts((all) => all.map(changed(selectedPost.id, (post) => ({ ...post, comments: post.comments + 1 }))));
      setSelectedPost((post) => post?.id === selectedPost.id ? { ...post, comments: post.comments + 1 } : post);
    } catch (caught) { setError(getErrorMessage(caught, 'Could not add your comment.')); }
    finally { setBusy(false); }
  }

  // Report: opens the reasons sheet (components/social/report-sheet.tsx).
  async function removeComment(comment: PostComment) {
    if (!selectedPost) return;
    const postId = selectedPost.id;
    try {
      await deletePostComment(postId, comment.id);
      setComments((list) => list.filter((item) => item.id !== comment.id));
      setPosts((all) => all.map(changed(postId, (post) => ({ ...post, comments: Math.max(0, post.comments - 1) }))));
      setSelectedPost((post) => post?.id === postId ? { ...post, comments: Math.max(0, post.comments - 1) } : post);
      setNotice('Comment deleted.');
    } catch (caught) { setError(getErrorMessage(caught, 'Could not delete the comment.')); }
  }

  // Reply to a comment the Instagram way: the reply sits under the top-level comment and starts with their @username.
  function replyTo(comment: PostComment) {
    const handle = comment.author_name?.trim();
    if (!handle) return;
    setReplyingTo(handle);
    setReplyParent(comment.parent_id ?? comment.id);
    setCommentDraft((draft) => (draft.startsWith(`@${handle} `) ? draft : `@${handle} ${draft.replace(/^@\S+\s/, '')}`));
  }

  function report(targetType: 'post' | 'comment' | 'user', id: string, label: string = targetType) {
    setReportTarget({ type: targetType, id, label });
  }

  // Admins remove someone else's post or comment through the server (it checks the admin list again).
  async function adminRemovePost(post: CommunityPost) {
    const ok = Platform.OS === 'web' ? globalThis.confirm('Remove this post for everyone? It cannot be undone.') : true;
    if (!ok) return;
    try {
      await removePostAsAdmin(post.id);
      setPosts((all) => all.filter((item) => item.id !== post.id));
      setSelectedPost((current) => current?.id === post.id ? null : current);
      setNotice('Post removed.');
      setError(null);
    } catch (caught) {
      setError(getErrorMessage(caught, 'Could not remove this post.'));
    }
  }

  async function adminRemoveComment(comment: PostComment) {
    if (!selectedPost) return;
    const postId = selectedPost.id;
    try {
      await removeCommentAsAdmin(postId, comment.id);
      setComments((list) => list.filter((item) => item.id !== comment.id));
      setPosts((all) => all.map(changed(postId, (post) => ({ ...post, comments: Math.max(0, post.comments - 1) }))));
      setSelectedPost((post) => post?.id === postId ? { ...post, comments: Math.max(0, post.comments - 1) } : post);
      setNotice('Comment removed.');
    } catch (caught) { setError(getErrorMessage(caught, 'Could not remove the comment.')); }
  }

  async function deletePost(post: CommunityPost) {
    try {
      await deleteCommunityPost(post.id);
      setPosts((all) => all.filter((item) => item.id !== post.id));
      setSelectedPost((current) => current?.id === post.id ? null : current);
      setNotice('Post and its attached upload were deleted.');
      setError(null);
    } catch (caught) {
      setError(getErrorMessage(caught, 'Could not delete this post.'));
    }
  }

  function confirmDeletePost(post: CommunityPost) {
    if (post.reshared_post_id) { confirmUndoRepost(post.reshared_post_id, post.id); return; }
    if (Platform.OS === 'web') {
      if (globalThis.confirm('Delete this post and its attached photo or video?')) void deletePost(post);
      return;
    }
    Alert.alert('Delete this post?', 'This removes the post and its attached photo or video from your feed.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => { void deletePost(post); } },
    ]);
  }

  return (
    <View style={styles.feed}>
      {showComposer ? <Card style={styles.composerCard}>
        <View style={styles.composerHeader}>
          <Avatar name={displayName || 'You'} size={40} ring="subtle" />
          <Text style={styles.composerPrompt}>Share what’s on your mind</Text>
        </View>
        <View style={styles.actions}>
          <Button label="Write a post" variant="secondary" size="sm" onPress={() => setComposeOpen(true)} />
          <Button label="Add photos or video" variant="ghost" size="sm" icon={<Icon name="image" size={16} color={colors.primaryText} />} onPress={() => { setComposeOpen(true); void chooseMedia(); }} />
          <Button label="Create a poll" variant="ghost" size="sm" icon={<Icon name="chart" size={16} color={colors.primaryText} />} onPress={() => setPollOpen(true)} />
          <Button label="Contribute a past question" variant="ghost" size="sm" onPress={() => setQuestionOpen(true)} />
        </View>
      </Card> : null}
      <PollComposer
        visible={pollOpen}
        onClose={() => setPollOpen(false)}
        where="the feed (everyone)"
        onSend={async (poll) => {
          await createPollPost(poll, 'everyone');
          setNotice('Your poll is live on the feed.');
          await refresh();
        }}
      />
      {notice ? <Text accessibilityRole="text" style={styles.notice}>{notice}</Text> : null}
      {error ? <Card style={styles.errorCard}><Text style={styles.errorTitle}>Community feed issue</Text><Text style={styles.muted}>{error}</Text><Button label="Try again" size="sm" variant="secondary" onPress={() => void refresh()} /></Card> : null}
      {loading ? <Text style={styles.muted}>Loading posts…</Text> : null}
      {!loading && !posts.length && !error ? <Card style={styles.empty}><Icon name="social" size={22} color={colors.primaryText} /><Text style={styles.emptyTitle}>Your feed is ready for your circle</Text><Text style={styles.muted}>Posts from people across GrAte Apex Hub will appear here.</Text></Card> : null}
      {posts.filter(visible).map((post, index) => {
        // The main Feed only (not one person's posts): people to follow after the first two posts, then every three or four.
        const slot = authorId ? null : suggestionSlot(index);
        return (
        <Fragment key={post.id}>
        <PostCard post={post} socialPeople={social.people} ownId={user?.id ?? social.userId} ownName={displayName || 'You'} onOpen={() => void openPost(post)} onLike={() => void like(post)} onComment={() => void openPost(post)} onReshare={() => void repost(post)} repostState={repostState(post)} onOpenOriginal={(original) => void openPost(original)} onAnswered={noteReelAnswer} onShare={() => void sharePost(post)} onReport={() => report('post', post.id, `post by ${post.author_name ? `@${post.author_name}` : 'a learner'}`)} onDelete={() => confirmDeletePost(post)} onSeen={() => markSeen(post)} answered={answeredInReel[originalId(post)]} onAnswerFull={!authorId && phone && post.author_id !== (user?.id ?? social.userId) ? () => { markSeen(post); setReelPost(post.id); } : undefined} />
        {slot === null ? null : <FeedSuggestionsRow slot={slot} suggestions={suggestions} />}
        </Fragment>
        );
      })}
      {!authorId && more ? <OlderPosts key={pagesLoaded} auto={!olderFailed && !reelPost} busy={olderBusy} failed={olderFailed} onLoad={() => void loadOlder().catch(() => undefined)} /> : null}
      {reelPost ? (
        <QuestionReel
          tappedId={reelPost}
          posts={posts.filter(visible)}
          ownId={user?.id ?? social.userId}
          people={social.people}
          suggestions={suggestions}
          loadOlder={loadOlder}
          onLike={like}
          onComments={(post) => void openPost(post)}
          onAnswered={noteReelAnswer}
          onClose={() => setReelPost(null)}
          waiting={Boolean(selectedPost)}
        />
      ) : null}
      <ReportSheet target={reportTarget} reporter={displayName || 'a learner'} onClose={() => setReportTarget(null)} onHide={hidePost} onDone={(message) => { setReportTarget(null); setNotice(message); }} />
      <Sheet visible={composeOpen} onClose={() => { setComposeOpen(false); setVisibility('everyone'); }} title="Create a post" subtitle="Share something with the GrAte Apex Hub community.">
        <View style={styles.composeSheet}>
        <Text style={styles.muted}>Share anything with your friends.</Text>
        <View style={styles.audienceSelector}>
          <Text style={styles.audienceLabel}>Who can see this?</Text>
          <View style={styles.audiencePills}>
            <Interactive
              onPress={() => setVisibility('everyone')}
              style={[styles.audiencePill, visibility === 'everyone' && styles.audiencePillActive]}
              accessibilityRole="radio"
              accessibilityState={{ checked: visibility === 'everyone' }}
              accessibilityLabel="Share with everyone"
            >
              <Icon name="sparkle" size={14} color={visibility === 'everyone' ? colors.primaryText : colors.textTertiary} />
              <Text style={[styles.audiencePillText, visibility === 'everyone' && styles.audiencePillTextActive]}>Everyone</Text>
            </Interactive>
            <Interactive
              onPress={() => setVisibility('friends')}
              style={[styles.audiencePill, visibility === 'friends' && styles.audiencePillActive]}
              accessibilityRole="radio"
              accessibilityState={{ checked: visibility === 'friends' }}
              accessibilityLabel="Share with friends only"
            >
              <Icon name="profile" size={14} color={visibility === 'friends' ? colors.primaryText : colors.textTertiary} />
              <Text style={[styles.audiencePillText, visibility === 'friends' && styles.audiencePillTextActive]}>Friends only</Text>
            </Interactive>
          </View>
          <Text style={styles.audienceHelper}>
            {visibility === 'everyone'
              ? 'Everyone with access to the app can see this post.'
              : 'Only your friends (learners you follow who follow you back) can see this post.'}
          </Text>
        </View>
        <MentionInput people={social.people} value={draft} onChangeText={setDraft} multiline maxLength={5000} placeholder="What’s on your mind today?" placeholderTextColor={colors.textTertiary} accessibilityLabel="Write a post" style={styles.postInput} />
          {media.length ? null : <VoiceClipRecorder clip={voice} onClip={setVoice} />}
          {media.map((item, at) => <View key={`${item.uri}-${at}`} style={styles.mediaSelected}><Icon name={item.type === 'video' ? 'play' : 'image'} size={16} color={colors.primaryText} /><Text style={[styles.muted, styles.flex]} numberOfLines={1}>{item.filename}</Text><Button label="Remove" size="sm" variant="ghost" onPress={() => setMedia((list) => list.filter((_, index) => index !== at))} /></View>)}
          <View style={styles.actions}>
            <Button label={media.length ? `Add more (${media.length}/3)` : 'Choose photos or video'} variant="secondary" size="sm" onPress={() => void chooseMedia()} />
            <Button label="Publish" size="sm" onPress={() => void publish()} loading={busy} disabled={(!draft.trim() && !media.length && !voice) || busy} />
          </View>
        </View>
      </Sheet>
      <Sheet visible={questionOpen} onClose={() => setQuestionOpen(false)} title="Contribute a past question" subtitle="Help build GRATEAPEX’s question bank for future learners.">
        <View style={styles.composeSheet}>
          <TextInput value={questionDraft} onChangeText={setQuestionDraft} multiline maxLength={1200} placeholder="Type the question" placeholderTextColor={colors.textTertiary} style={[styles.postInput, styles.questionInput]} accessibilityLabel="Past question" />
          {questionOptions.map((option, index) => <TextInput key={index} value={option} onChangeText={(value) => setQuestionOptions((all) => all.map((item, at) => at === index ? value : item))} maxLength={500} placeholder={`Option ${String.fromCharCode(65 + index)}`} placeholderTextColor={colors.textTertiary} style={[styles.postInput, styles.questionOption]} accessibilityLabel={`Option ${String.fromCharCode(65 + index)}`} />)}
          <View style={styles.actions}><Button label="Send contribution" size="sm" onPress={() => void submitPastQuestion()} loading={busy} disabled={busy || !questionDraft.trim() || questionOptions.some((option) => !option.trim())} /></View>
        </View>
      </Sheet>
      <PostDetail
        key={selectedPost?.id ?? 'none'}
        post={selectedPost}
        comments={comments}
        people={social.people}
        ownId={user?.id ?? social.userId}
        ownName={displayName || 'You'}
        draft={commentDraft}
        onDraft={setCommentDraft}
        replyingTo={replyingTo}
        onReply={replyTo}
        onCancelReply={() => { const handle = replyingTo; setReplyingTo(null); setReplyParent(null); if (handle) setCommentDraft((text) => text.replace(`@${handle} `, '')); }}
        onSend={() => void sendComment()}
        voice={replyVoice}
        onVoice={setReplyVoice}
        busy={busy}
        onClose={() => setSelectedPost(null)}
        onLike={() => { if (selectedPost) void like(selectedPost); }}
        onReshare={() => { if (selectedPost) void repost(selectedPost); }}
        repostState={selectedPost ? repostState(selectedPost) : 'idle'}
        onOpenOriginal={(original) => void openPost(original)}
        answered={selectedPost ? answeredInReel[originalId(selectedPost)] : undefined}
        onAnswered={noteReelAnswer}
        onShare={() => { if (selectedPost) void sharePost(selectedPost); }}
        onReport={() => { if (selectedPost) report('post', selectedPost.id, `post by ${selectedPost.author_name ? `@${selectedPost.author_name}` : 'a learner'}`); }}
        onReportComment={(comment) => report('comment', selectedPost ? `${selectedPost.id}/${comment.id}` : comment.id, `comment by ${comment.author_name ? `@${comment.author_name}` : 'a learner'}`)}
        onDeleteComment={(comment) => void removeComment(comment)}
        isAdmin={isAdmin}
        onAdminRemovePost={() => { if (selectedPost) void adminRemovePost(selectedPost); }}
        onAdminRemoveComment={(comment) => void adminRemoveComment(comment)}
        onDelete={() => { if (selectedPost) confirmDeletePost(selectedPost); }}
      />
    </View>
  );
}

function getErrorMessage(caught: unknown, fallback: string) {
  if (typeof caught === 'string' && caught.trim()) return caught;
  if (caught instanceof Error && caught.message) return caught.message;
  if (caught && typeof caught === 'object' && 'message' in caught && typeof caught.message === 'string' && caught.message.trim()) {
    const code = 'code' in caught && typeof caught.code === 'string' ? ` (${caught.code})` : '';
    return `${caught.message}${code}`;
  }
  return fallback;
}

// "Seen" = at least 60% of the post on screen for a second (web). Elsewhere a
// view is counted when the post is opened.
function useSeenOnScreen(onSeen?: () => void) {
  const ref = useRef<View>(null);
  const callback = useRef(onSeen);
  useEffect(() => { callback.current = onSeen; }, [onSeen]);
  useEffect(() => {
    const node = ref.current as unknown as Element | null;
    if (Platform.OS !== 'web' || !node || typeof IntersectionObserver === 'undefined') return;
    let timer: ReturnType<typeof setTimeout> | null = null;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        timer ??= setTimeout(() => { callback.current?.(); observer.disconnect(); }, 1000);
      } else if (timer) {
        clearTimeout(timer);
        timer = null;
      }
    }, { threshold: 0.6 });
    observer.observe(node);
    return () => { if (timer) clearTimeout(timer); observer.disconnect(); };
  }, []);
  return ref;
}

const viewsLabel = (views: number) => `${views.toLocaleString()} ${views === 1 ? 'view' : 'views'}`;

/** The bottom of the feed: brings the next page as it comes near (web), with a button for when it does not. */
function OlderPosts({ auto, busy, failed, onLoad }: { auto: boolean; busy: boolean; failed: boolean; onLoad: () => void }) {
  const styles = useThemedStyles(createStyles);
  const ref = useRef<View>(null);
  const load = useRef(onLoad);
  useEffect(() => { load.current = onLoad; }, [onLoad]);
  useEffect(() => {
    const node = ref.current as unknown as Element | null;
    if (!auto || Platform.OS !== 'web' || !node || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) { observer.disconnect(); load.current(); }
    }, { rootMargin: '400px 0px' });
    observer.observe(node);
    return () => observer.disconnect();
  }, [auto]);
  return (
    <View ref={ref} collapsable={false} style={styles.older}>
      {failed ? <Text style={styles.muted}>Older posts did not load. Check your connection.</Text> : null}
      <Button label={busy ? 'Loading older posts…' : failed ? 'Try again' : 'Show older posts'} size="sm" variant="secondary" disabled={busy} onPress={onLoad} />
    </View>
  );
}

function PostCard({ post, socialPeople, ownId, ownName, onOpen, onLike, onComment, onReshare, onShare, onReport, onDelete, onSeen, answered, onAnswered, onAnswerFull, repostState, onOpenOriginal, verticalActions = false }: {
  post: CommunityPost; socialPeople: readonly SocialPerson[]; ownId: string | null; ownName: string;
  onOpen: () => void; onSeen?: () => void; verticalActions?: boolean; answered?: StumpAnswer; onAnswerFull?: () => void;
  repostState: RepostState; onOpenOriginal: (original: CommunityPost) => void; onAnswered: (postId: string, answer: StumpAnswer) => void;
  onLike: () => void; onComment: () => void; onReshare: () => void; onShare: () => void; onReport: () => void; onDelete: () => void;
}) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const friend = socialPeople.find((person) => person.userId === post.author_id);
  const name = friend ? personName(friend) : post.author_id === ownId ? ownName : post.author_name ? `@${post.author_name}` : 'Username pending';
  // A Stump a friend post shows its question card (the plain text is for the original app).
  // (A past-paper question loads its paper first; until then the post text shows.)
  const stumped = useStumpQuestion(post.stump?.qid);
  const seenRef = useSeenOnScreen(onSeen);
  const views = typeof post.views === 'number' ? ` · ${viewsLabel(post.views)}` : '';
  return (
    <View ref={seenRef} collapsable={false}>
    <Card style={[styles.postCard, verticalActions && styles.postDetailCard]}>
      <View style={verticalActions ? styles.postDetailLayout : undefined}>
      <View style={verticalActions ? styles.postDetailContent : styles.postContent}>
      <View style={styles.postHead}><View style={styles.postAuthor}><PersonAvatar uid={post.author_id} uri={friend?.avatarUrl ?? null} name={name} size={42} ring="subtle" /><Interactive onPress={() => router.push(post.author_id && post.author_id !== ownId ? routes.profile(post.author_id) : ('/profile' as never))} accessibilityRole="link" accessibilityLabel={`View ${name}'s profile`} style={styles.flex}><View style={styles.nameRow}><Text style={styles.author}>{name}</Text><VerifiedBadge username={post.author_name} uid={post.author_id} /></View><Text style={styles.muted}>{new Date(post.created_at).toLocaleString()}</Text></Interactive></View>{post.visibility === 'friends' ? <Pill label="Friends only" /> : null}{post.reshared_post_id ? <Pill label="Reposted" /> : null}{post.author_id === ownId ? <Button label="Delete" size="sm" variant="ghost" icon={<Icon name="trash" size={16} color={colors.error} />} onPress={onDelete} accessibilityLabel="Delete post" /> : null}</View>
      {post.poll ? <PostPoll postId={post.id} poll={post.poll} nameOf={(uid) => (uid === ownId ? 'You' : (() => { const person = socialPeople.find((item) => item.userId === uid); return person ? personName(person) : null; })())} /> : post.stump && stumped ? <StumpCard postId={post.id} question={stumped} stump={post.stump} authorId={post.author_id} ownId={ownId} answered={answered} onAnswered={(answer) => onAnswered(post.id, answer)} onOpen={onAnswerFull} /> : displayBody(post) ? <Interactive onPress={onOpen} accessibilityRole="button" accessibilityLabel="Open post" style={styles.postBodyOpen}><Text style={styles.body}>{displayBody(post)}</Text></Interactive> : null}
      {post.reshared_post_id ? <ResharedPost post={post} people={socialPeople} ownId={ownId} ownName={ownName} answered={answered} onAnswered={onAnswered} onOpen={onOpenOriginal} /> : null}
      {postMedia(post).some((item) => item.type !== 'audio') ? <MediaCarousel items={postMedia(post).filter((item) => item.type !== 'audio')} height={560} minHeight={260} adaptive fit="contain" onPress={onOpen} /> : null}
      {postMedia(post).filter((item) => item.type === 'audio').map((item) => (
        <VoiceNotePlayer key={item.url} url={item.url} seconds={item.seconds ?? 0} color={colors.primaryText} trackColor={colors.border} />
      ))}
      {!verticalActions ? <Text style={styles.counts}>{post.reactions} likes · {post.comments} comments{views}</Text> : <Text style={styles.counts}>{post.reactions} likes{views}</Text>}
      {!verticalActions ? <View style={styles.postActions}>
        <Interactive onPress={onLike} accessibilityRole="button" accessibilityLabel={post.my_reaction ? 'Unlike post' : 'Like post'} style={styles.action}><Icon name="heart" size={20} color={post.my_reaction ? colors.primaryText : colors.textSecondary} filled={Boolean(post.my_reaction)} /></Interactive>
        <Interactive onPress={onComment} accessibilityRole="button" accessibilityLabel={`Comment on post, ${post.comments} comments`} style={styles.action}><Icon name="comment" size={20} color={colors.textSecondary} /></Interactive>
        <Interactive onPress={onReshare} accessibilityRole="button" accessibilityLabel={repostState === 'done' ? 'Reposted. Tap to remove your reshare' : 'Repost'} style={styles.action}><RepostIcon state={repostState} size={22} color={colors.textSecondary} doneColor={colors.successText} /></Interactive>
        <Interactive onPress={onShare} accessibilityRole="button" accessibilityLabel="Share post" style={styles.action}><Icon name="share" size={20} color={colors.textSecondary} /></Interactive>
        <Interactive onPress={onReport} accessibilityRole="button" accessibilityLabel="Report post" style={styles.action}><Icon name="warning" size={20} color={colors.textSecondary} /></Interactive>
      </View> : null}
      </View>
      {verticalActions ? <View style={styles.postActionsVertical}>
        <Interactive onPress={onLike} accessibilityRole="button" accessibilityLabel={`${post.my_reaction ? 'Unlike' : 'Like'} post, ${post.reactions} likes`} style={styles.railAction}><Icon name="heart" size={21} color={post.my_reaction ? colors.primaryText : colors.textSecondary} filled={Boolean(post.my_reaction)} /></Interactive>
        <Interactive onPress={onComment} accessibilityRole="button" accessibilityLabel={`Comment, ${post.comments} comments`} style={styles.railAction}><Icon name="comment" size={21} color={colors.textSecondary} /></Interactive>
        <Interactive onPress={onReshare} accessibilityRole="button" accessibilityLabel={repostState === 'done' ? 'Reposted. Tap to remove your reshare' : 'Repost'} style={styles.railAction}><RepostIcon state={repostState} size={22} color={colors.textSecondary} doneColor={colors.successText} /></Interactive>
        <Interactive onPress={onShare} accessibilityRole="button" accessibilityLabel="Share post" style={styles.railAction}><Icon name="share" size={21} color={colors.textSecondary} /></Interactive>
        <Interactive onPress={onReport} accessibilityRole="button" accessibilityLabel="Report post" style={styles.railAction}><Icon name="warning" size={19} color={colors.textSecondary} /></Interactive>
      </View> : null}
      </View>
    </Card>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    nameRow: { flexDirection: 'row', alignItems: 'center', gap: 5 },
    feed: { gap: 12, marginBottom: 16 },
    older: { alignItems: 'center', gap: 6, paddingVertical: 8 },
    notice: { ...Type.caption, color: colors.successText },
    composerCard: { gap: 12 },
    composerHeader: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    composerPrompt: { ...Type.callout, color: colors.textSecondary },
    actions: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    postCard: { gap: 11 },
    postDetailCard: { padding: 0, borderWidth: 0, backgroundColor: 'transparent', elevation: 0 },
    postDetailLayout: { flexDirection: 'row', alignItems: 'stretch', gap: 12 },
    postDetailContent: { flex: 1, minWidth: 0, gap: 11 },
    postContent: { gap: 11 },
    postBodyOpen: { alignSelf: 'stretch' },
    postHead: { flexDirection: 'row', alignItems: 'center', gap: 10 },
    postAuthor: { flex: 1, minWidth: 0, flexDirection: 'row', alignItems: 'center', gap: 10 },
    flex: { flex: 1, minWidth: 0 },
    author: { ...Type.headline, color: colors.text },
    body: { ...Type.callout, color: colors.text, lineHeight: 21 },
    muted: { ...Type.caption, color: colors.textTertiary },
    counts: { ...Type.caption, color: colors.textTertiary },
    image: { width: '100%', height: 320, borderRadius: 14, backgroundColor: colors.surfaceMuted },
    video: { minHeight: 180, borderRadius: 14, backgroundColor: colors.secondary, alignItems: 'center', justifyContent: 'center', gap: 8 },
    videoText: { ...Type.caption, color: colors.onSecondary },
    postActions: { flexDirection: 'row', borderTopWidth: 1, borderTopColor: colors.divider, paddingTop: 8, gap: 8 },
    postActionsVertical: { width: 62, alignItems: 'center', gap: 14, borderLeftWidth: 1, borderLeftColor: colors.divider, paddingLeft: 8, paddingTop: 8 },
    railAction: { minWidth: 48, minHeight: 44, alignItems: 'center', justifyContent: 'center', paddingVertical: 3 },
    action: { flex: 1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', minHeight: 42, paddingVertical: 8 },
    composeSheet: { gap: 12 },
    questionInput: { minHeight: 96, textAlignVertical: 'top' },
    questionOption: { minHeight: 44 },
    audienceSelector: { gap: 6, paddingVertical: 2 },
    audienceLabel: { ...Type.caption, color: colors.textSecondary, fontWeight: '600' },
    audiencePills: { flexDirection: 'row', gap: 8 },
    audiencePill: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 6,
      paddingHorizontal: 12,
      paddingVertical: 7,
      borderRadius: Radius.pill,
      backgroundColor: colors.surfaceSunken,
      borderWidth: 1,
      borderColor: colors.border,
    },
    audiencePillActive: {
      backgroundColor: colors.accentSubtle,
      borderColor: colors.accent,
    },
    audiencePillText: { ...Type.caption, color: colors.textSecondary, fontWeight: '500' },
    audiencePillTextActive: { color: colors.primaryText, fontWeight: '700' },
    audienceHelper: { ...Type.caption, color: colors.textTertiary, fontSize: 12 },
    postInput: { minHeight: 140, textAlignVertical: 'top', padding: 13, borderWidth: 1, borderColor: colors.borderStrong, borderRadius: 14, backgroundColor: colors.surfaceSunken, color: colors.text, fontSize: 15 },
    mediaSelected: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    input: { minHeight: 42, borderWidth: 1, borderColor: colors.borderStrong, borderRadius: Radius.md, backgroundColor: colors.surfaceSunken, paddingHorizontal: 12, color: colors.text, fontSize: 14 },
    empty: { gap: 9, alignItems: 'center', padding: 20 },
    emptyTitle: { ...Type.title3, color: colors.text, textAlign: 'center' },
    errorCard: { gap: 8 },
    errorTitle: { ...Type.headline, color: colors.error },
  });
}
