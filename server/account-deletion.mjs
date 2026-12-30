// Full account deletion — runs on a TRUSTED SERVER with the Firebase admin key
// (the deployed Firestore rules don't let the app delete users/{uid},
// scores/{uid} or usernames/{name}). Live as api/delete-account.mjs (owner,
// 2026-10-25), with the service account in Vercel's FIREBASE_SERVICE_ACCOUNT.
//
// What it removes for the requesting learner (and nothing of anyone else's):
//   users/{uid} with every subcollection · usernames/* owned by them ·
//   scores/{uid} · progress/{uid} with attempts and completions · pushDevices/{uid} · their follows
//   (both directions) · their posts (with likes/replies) · their likes and
//   replies on other posts (counters kept right) · their group memberships
//   (groups they own are deleted) · messages they sent in groups and chats ·
//   finally the Auth account itself.
// The other Firebase projects (tidy-up, 2026-12-16): learning, leagues, battles, mocks and Live
// Quiz each live in their own project now (grate-apex-live, grate-apex-3, grate-apex-4,
// grate-apex-2), and older copies can still sit in the project a learner used before. So every
// project in `deps.otherProjects` is cleared of the learner's own records first:
//   xpLedgers/{uid} with every subcollection · learningMoves/{uid} · leagueEntries/{uid} and their
//   row in that week's and last week's leagueTables · battleStats/{uid} · battleProfiles/{uid} · battleBoards rows ·
//   scheduledMockAttempts/{mock}/learners/{uid} · their Live Quiz participant and answer documents.
// Not removed there: battle rooms and Live Quiz sessions, which belong to the other players too.
// Order: data first, login last — if anything fails, the request can simply be
// sent again (every step is safe to repeat).
// Not removed: files on Cloudinary (the unsigned preset can't delete; the
// Cloudinary admin API would need its API secret) and the anonymous Question
// of the Day tallies.
//
// Likes and replies on other people's posts are found with collection-group
// queries, which need two single-field indexes (likes.username and
// replies.authorUid, collection group scope). Until they exist those two steps
// are skipped (the Vercel log has Firestore's link to create each one) and the
// rest of the account is still deleted.

const RECENT_SIGN_IN_SECONDS = 5 * 60;

/** Verifies the request and deletes the account. Returns { status, body } for any HTTP framework. */
export async function handleAccountDeletion(authorization, deps, now = Date.now()) {
  const token = typeof authorization === 'string' && authorization.startsWith('Bearer ') ? authorization.slice(7) : '';
  if (!token) return { status: 401, body: { error: 'Sign in again, then try deleting your account.' } };
  let decoded;
  try {
    decoded = await deps.auth.verifyIdToken(token, true); // also refuses revoked tokens
  } catch {
    return { status: 401, body: { error: 'Sign in again, then try deleting your account.' } };
  }
  if (now / 1000 - Number(decoded.auth_time || 0) > RECENT_SIGN_IN_SECONDS) {
    return { status: 401, body: { error: 'For your security, sign in again and delete your account within a few minutes.', code: 'recent-login' } };
  }
  try {
    const removed = await deleteAccount(deps, decoded.uid);
    return { status: 200, body: { deleted: true, removed } };
  } catch (error) {
    console.error('Account deletion failed part-way (safe to retry):', error);
    return { status: 500, body: { error: 'Your account could not be fully deleted. Please try again.' } };
  }
}

/** Deletes everything belonging to `uid`, then the Auth account. Safe to repeat. */
export async function deleteAccount({ auth, db, FieldValue, otherProjects = [], scheduledMockIds = [] }, uid) {
  const removed = { documents: 0 };
  // The other projects first: a failure there leaves the login in place, so the learner can try again.
  // The feed's likes are found by the learner's username (grate-apex-7 keeps them under the post).
  const earlyProfile = otherProjects.some((project) => project.name === 'grate-apex-7') ? (await db.doc(`users/${uid}`).get()).data() ?? {} : {};
  for (const project of otherProjects) {
    removed[project.name] = await deleteFromProject({ ...project, username: typeof earlyProfile.username === 'string' ? earlyProfile.username : null }, uid, scheduledMockIds);
  }
  const del = async (ref) => {
    await db.recursiveDelete(ref);
    removed.documents += 1;
  };
  const profile = (await db.doc(`users/${uid}`).get()).data() ?? {};
  const username = typeof profile.username === 'string' ? profile.username : null;

  // Others' posts: my likes and replies, with their counters kept right.
  const needsIndex = (step) => (error) => {
    if (error?.code !== 9 && !/FAILED_PRECONDITION|index/i.test(String(error?.message))) throw error;
    console.warn(`Account deletion: skipped ${step} until its index exists:`, String(error?.message ?? error));
  };
  if (username) await removeLikes().catch(needsIndex('likes on other posts'));
  await removeReplies().catch(needsIndex('replies on other posts'));
  async function removeLikes() {
    for (const like of (await db.collectionGroup('likes').where('username', '==', username).get()).docs) {
      if (like.id !== uid) continue;
      const parent = like.ref.parent.parent;
      await like.ref.delete();
      removed.documents += 1;
      if (parent?.parent?.id === 'posts') await parent.update({ likeCount: FieldValue.increment(-1) }).catch(() => undefined);
    }
  }
  async function removeReplies() {
    for (const reply of (await db.collectionGroup('replies').where('authorUid', '==', uid).get()).docs) {
      const post = reply.ref.parent.parent;
      await reply.ref.delete();
      removed.documents += 1;
      if (post) await post.update({ replyCount: FieldValue.increment(-1) }).catch(() => undefined);
    }
  }

  // My posts (with their likes and replies).
  for (const post of (await db.collection('posts').where('authorUid', '==', uid).get()).docs) await del(post.ref);

  // Groups: leave the ones I'm in; delete the ones I own.
  for (const group of (await db.collection('groups').where('memberUids', 'array-contains', uid).get()).docs) {
    if (group.data().ownerUid === uid) await del(group.ref);
    else {
      await group.ref.update({ memberUids: FieldValue.arrayRemove(uid), [`members.${uid}`]: FieldValue.delete() });
      for (const message of (await group.ref.collection('messages').where('authorUid', '==', uid).get()).docs) {
        await message.ref.delete();
        removed.documents += 1;
      }
    }
  }

  // Chats: remove the messages I sent; the other person's messages stay theirs.
  for (const chat of (await db.collection('chats').where('members', 'array-contains', uid).get()).docs) {
    for (const message of (await chat.ref.collection('messages').where('from', '==', uid).get()).docs) {
      await message.ref.delete();
      removed.documents += 1;
    }
  }

  // Follows in both directions.
  for (const field of ['follower', 'followee']) {
    for (const follow of (await db.collection('follows').where(field, '==', uid).get()).docs) {
      await follow.ref.delete();
      removed.documents += 1;
    }
  }

  // Username registry entries I own.
  for (const entry of (await db.collection('usernames').where('uid', '==', uid).get()).docs) {
    await entry.ref.delete();
    removed.documents += 1;
  }

  // My own documents (with every subcollection), then the login.
  for (const path of [`scores/${uid}`, `progress/${uid}`, `pushDevices/${uid}`, `widgetTokens/${uid}`, `coinDays/${uid}`, `users/${uid}`]) await del(db.doc(path));
  await auth.deleteUser(uid).catch((error) => {
    if (error?.code !== 'auth/user-not-found') throw error; // already gone on a retry
  });
  return removed;
}

/**
 * Removes the learner's own records from one of the other Firebase projects (tidy-up, 2026-12-16).
 * `project` is `{ name, db, FieldValue }`. Every step is safe to repeat; returns how many documents went.
 */
export async function deleteFromProject({ db, FieldValue, name, username }, uid, scheduledMockIds = []) {
  let documents = 0;
  const gone = async (ref) => {
    if ((await ref.get()).exists) {
      await ref.delete();
      documents += 1;
    }
  };

  // League: take the learner's row out of the tables their entry points to, then the entry.
  const entryRef = db.doc(`leagueEntries/${uid}`);
  const league = (await entryRef.get()).data?.()?.league;
  for (const place of [league, league?.prev]) {
    if (!place || typeof place.week !== 'string' || !Number.isFinite(Number(place.tier))) continue;
    const table = db.doc(`leagueTables/${place.week}_${Math.round(Number(place.tier))}`);
    const rows = (await table.get()).data?.()?.rows;
    if (rows && Object.hasOwn(rows, uid)) {
      await table.update({ [`rows.${uid}`]: FieldValue.delete() });
      documents += 1;
    }
  }
  await gone(entryRef);

  // Learning (with every subcollection) and the move marker.
  const ledger = db.doc(`xpLedgers/${uid}`);
  await db.recursiveDelete(ledger);
  documents += 1;
  await gone(db.doc(`learningMoves/${uid}`));

  // Their row on this week's and last week's battle boards.
  const monday = Date.now() - ((new Date().getUTCDay() + 6) % 7) * 86_400_000;
  for (const at of [monday, monday - 7 * 86_400_000]) {
    const board = db.doc(`battleBoards/${new Date(at).toISOString().slice(0, 10)}`);
    if (Object.hasOwn((await board.get()).data?.()?.rows ?? {}, uid)) {
      await board.update({ [`rows.${uid}`]: FieldValue.delete() });
      documents += 1;
    }
  }

  // Battles and mocks: the learner's own documents. Rooms stay, as the opponent shares them.
  for (const path of [`battleStats/${uid}`, `battleProfiles/${uid}`]) await gone(db.doc(path));
  for (const mockId of scheduledMockIds) await gone(db.doc(`scheduledMockAttempts/${mockId}/learners/${uid}`));

  // Likes on the team's short videos (server/reel-likes.mjs).
  if (name === 'grate-apex-4') {
    for (const like of (await db.collection('reelLikes').where('uid', '==', uid).get()).docs) {
      await like.ref.delete();
      documents += 1;
    }
  }

  // Chats and groups (grate-apex-6): the same as in the main project, plus the copy marker.
  if (name === 'grate-apex-6') {
    for (const group of (await db.collection('groups').where('memberUids', 'array-contains', uid).get()).docs) {
      if (group.data().ownerUid === uid) {
        await db.recursiveDelete(group.ref);
        documents += 1;
      } else {
        await group.ref.update({ memberUids: FieldValue.arrayRemove(uid), [`members.${uid}`]: FieldValue.delete() });
        for (const message of (await group.ref.collection('messages').where('authorUid', '==', uid).get()).docs) {
          await message.ref.delete();
          documents += 1;
        }
      }
    }
    for (const chat of (await db.collection('chats').where('members', 'array-contains', uid).get()).docs) {
      for (const message of (await chat.ref.collection('messages').where('from', '==', uid).get()).docs) {
        await message.ref.delete();
        documents += 1;
      }
    }
    await gone(db.doc(`chatMoves/${uid}`));
  }

  // The feed (grate-apex-7): my posts (with their comments, likes and views), my block list, my name
  // record and the copy marker; then my comments and likes on other people's posts. The last two need
  // collection-group indexes in that project; until they exist they are skipped (the log says so).
  if (name === 'grate-apex-7') {
    for (const post of (await db.collection('posts').where('authorUid', '==', uid).get()).docs) {
      await db.recursiveDelete(post.ref);
      documents += 1;
    }
    for (const block of (await db.collection('blocks').where('blocker', '==', uid).get()).docs) {
      await block.ref.delete();
      documents += 1;
    }
    await gone(db.doc(`feedUsers/${uid}`));
    await gone(db.doc(`feedMoves/${uid}`));
    const skip = (step) => (error) => {
      if (error?.code !== 9 && !/FAILED_PRECONDITION|index/i.test(String(error?.message))) throw error;
      console.warn(`Account deletion: skipped ${step} on grate-apex-7 until its index exists:`, String(error?.message ?? error));
    };
    await (async () => {
      for (const reply of (await db.collectionGroup('replies').where('authorUid', '==', uid).get()).docs) {
        const post = reply.ref.parent.parent;
        await reply.ref.delete();
        documents += 1;
        if (post) await post.update({ replyCount: FieldValue.increment(-1) }).catch(() => undefined);
      }
    })().catch(skip('comments on other posts'));
    if (username) {
      await (async () => {
        for (const like of (await db.collectionGroup('likes').where('username', '==', username).get()).docs) {
          if (like.id !== uid) continue;
          const post = like.ref.parent.parent;
          await like.ref.delete();
          documents += 1;
          if (post) await post.update({ likeCount: FieldValue.increment(-1) }).catch(() => undefined);
        }
      })().catch(skip('likes on other posts'));
    }
  }

  // Bell notifications and question reports (grate-apex-8): my bell, my admin mark and my own reports.
  // The public "being checked" counters have no names and stay.
  if (name === 'grate-apex-8') {
    await db.recursiveDelete(db.doc(`users/${uid}`));
    documents += 1;
    await gone(db.doc(`admins/${uid}`));
    // The weekly quest with a friend: the friend's own pointer then leads nowhere, which shows as no quest.
    await gone(db.doc(`friendQuests/${uid}`));
    for (const pair of (await db.collection('friendQuestPairs').where('players', 'array-contains', uid).get()).docs) await gone(pair.ref);
    await gone(db.doc(`reminderCopies/${uid}`)); // devices and switches the reminders use when the main project is out of reads
    await gone(db.doc(`postAlerts/${uid}`));
    // The list new posts are announced to (api/_post-alerts.mjs) may hold their devices: dropped whole, and made again by the next reminder run.
    await db.doc('systemStatus/postAudience').get().then(async (head) => {
      if (!head.exists) return;
      for (let part = 0; part < (Number(head.data().parts) || 0); part += 1) await db.doc(`systemStatus/postAudience_${part}`).delete();
      await db.doc('systemStatus/postAudience').delete();
    });
    await db.recursiveDelete(db.doc(`learningOverflow/${uid}`)); // answers saved here while grate-apex-live was out of writes
    for (const report of (await db.collection('questionReports').where('uid', '==', uid).get()).docs) {
      await report.ref.delete();
      documents += 1;
    }
  }

  // Online status (grate-apex-5).
  await gone(db.doc(`presence/${uid}`));

  // Live Quiz: the learner's place in each quiz and their answers.
  for (const collection of ['liveQuizParticipants', 'liveQuizAnswers']) {
    for (const found of (await db.collection(collection).where('uid', '==', uid).get()).docs) {
      await found.ref.delete();
      documents += 1;
    }
  }
  return documents;
}
