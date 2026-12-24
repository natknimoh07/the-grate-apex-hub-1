import { doc, getDoc, updateDoc } from 'firebase/firestore';

import { addMilestoneKey, addRecent, isMajor, type ActivityKind } from '@/data/activity-rules';
import { auth, db } from '@/lib/firebase';

// Records a milestone on the learner's own profile so friends can see it on Connect
// (rules in data/activity-rules.ts). Best effort: a failure never affects the lesson or quiz.
// One write at a time, so two milestones close together both end up in the list.
// Nothing is recorded when the learner has switched "Share my activity" off.
// A major milestone (`m` = its key) is recorded once: its key is also added to the profile's
// `milestoneKeys`, which is what lets a friend's congratulation through the database rules.

let queue: Promise<void> = Promise.resolve();

type Item = { k: ActivityKind; t: string; at?: number; m?: string };

export function shareActivity(item: Item): Promise<void> {
  queue = queue.then(() => record(item)).catch(() => undefined);
  return queue;
}

async function record(item: Item) {
  const uid = auth.currentUser?.uid;
  if (!uid) return;
  const ref = doc(db, 'users', uid);
  const profile = (await getDoc(ref)).data();
  if (!profile || profile.share_activity === false) return;
  const entry = { k: item.k, t: item.t, at: item.at ?? Date.now(), ...(item.m ? { m: item.m } : {}) };
  const major = isMajor(entry);
  // A major milestone is written once, however often the app notices it.
  if (major && Array.isArray(profile.milestoneKeys) && profile.milestoneKeys.includes(item.m)) return;
  await updateDoc(ref, {
    recentActivity: addRecent(profile.recentActivity, entry),
    ...(major ? { milestoneKeys: addMilestoneKey(profile.milestoneKeys, item.m as string) } : {}),
  });
}
