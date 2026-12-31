// Stand-in for src/lib/firebase.ts: signed in as `state.uid` (null = signed out), never online.
export const state = { uid: null };
const listeners = new Set();
const tell = (listener) => listener(auth.currentUser);
export const auth = {
  get currentUser() {
    if (!state.uid) return null;
    return {
      uid: state.uid,
      getIdToken: async () => { throw new Error('offline'); },
      getIdTokenResult: async () => ({ token: 'token', authTime: new Date().toISOString() }), // signed in a moment ago
    };
  },
  authStateReady: async () => undefined,
  signOut: async () => signInAs(null),
  onAuthStateChanged: (listener) => { listeners.add(listener); return () => listeners.delete(listener); },
};
/** Changes who is signed in, as Firebase does it: the account first, then everyone who listens. */
export const signInAs = (uid) => { state.uid = uid; listeners.forEach(tell); };
export const db = {};
export const app = {};
