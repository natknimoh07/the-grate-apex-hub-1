import { signInWithCustomToken } from 'firebase/auth';

import { auth } from '@/lib/firebase';
import { grateApex4Auth, grateApex4FirebaseConfigured } from '@/lib/grate-apex-4-firebase';
import { API_BASE } from '@/lib/live-site';

let signInTask: Promise<void> | null = null;
let signedInUid: string | null = null;

/** Sign into the mock project with the same learner id, using a server-minted token. */
export async function ensureGrateApex4SignIn(): Promise<void> {
  if (!grateApex4FirebaseConfigured || !grateApex4Auth) {
    throw new Error('The scheduled-mock Firebase project is not configured on this device.');
  }
  await auth.authStateReady();
  const user = auth.currentUser;
  if (!user) throw new Error('Sign in to access scheduled mocks.');
  await grateApex4Auth.authStateReady();
  if (grateApex4Auth.currentUser?.uid === user.uid) {
    signedInUid = user.uid;
    return;
  }
  if (signInTask && signedInUid === user.uid) return signInTask;

  signedInUid = user.uid;
  signInTask = (async () => {
    const token = await user.getIdToken();
    const response = await fetch(`${API_BASE}/api/battle`, {
      method: 'POST',
      headers: { 'content-type': 'application/json', authorization: `Bearer ${token}` },
      body: JSON.stringify({ action: 'grate-apex-4-client-token' }),
    });
    const result = await response.json().catch(() => null) as { customToken?: string; error?: string } | null;
    if (!response.ok || !result?.customToken) {
      throw new Error(result?.error ?? 'The scheduled-mock Firebase project could not sign you in.');
    }
    if (grateApex4Auth.currentUser?.uid !== user.uid) {
      await signInWithCustomToken(grateApex4Auth, result.customToken);
    }
  })();
  try {
    await signInTask;
  } finally {
    signInTask = null;
  }
}
