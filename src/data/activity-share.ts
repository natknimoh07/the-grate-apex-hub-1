import { doc, getDoc, updateDoc } from 'firebase/firestore';

import { addRecent, type ActivityKind } from '@/data/activity-rules';
import { auth, db } from '@/lib/firebase';

// Records a milestone on the learner's own profile so friends can see it on Connect
// (rules in data/activity-rules.ts). Best effort: a failure never affects the lesson or quiz.
// One write at a time, so two milestones close together both end up in the list.
// Nothing is recorded when the learner has switched "Share my activity" off.

let queue: Promise<void> = Promise.resolve();

export function shareActivity(item: { k: ActivityKind; t: string; at?: number }): Promise<void> {
  queue = queue.then(() => record(item)).catch(() => undefined);
  return queue;
}

async function record(item: { k: ActivityKind; t: string; at?: number }) {
  const uid = auth.currentUser?.uid;
  if (!uid) return;
  const ref = doc(db, 'users', uid);
  const profile = (await getDoc(ref)).data();
  if (!profile || profile.share_activity === false) return;
  await updateDoc(ref, { recentActivity: addRecent(profile.recentActivity, { k: item.k, t: item.t, at: item.at ?? Date.now() }) });
}
