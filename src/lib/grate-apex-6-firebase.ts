// grate-apex-6: chats and groups (owner, 2026-12-17: "grateapex-6 for chats and groups"). Set up and
// empty: nothing in the app uses it yet (chats and groups still live in the main project). When they
// move, the app signs in here with a custom token from the server, like grate-apex-5 (online status).
// Until the EXPO_PUBLIC_GRATE_APEX_6_FIREBASE_* values are set, these exports fall back to the main
// project, so importing this file never breaks anything.
import { getApps, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

import { app as grateApexApp, auth as grateApexAuth, db as grateApexDb } from '@/lib/firebase';
import { firestoreWithBrowserCopy } from '@/lib/firestore-browser-copy';

const grateApex6Config = {
  apiKey: process.env.EXPO_PUBLIC_GRATE_APEX_6_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_GRATE_APEX_6_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_GRATE_APEX_6_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_GRATE_APEX_6_FIREBASE_STORAGE_BUCKET,
  appId: process.env.EXPO_PUBLIC_GRATE_APEX_6_FIREBASE_APP_ID,
  messagingSenderId: process.env.EXPO_PUBLIC_GRATE_APEX_6_FIREBASE_MESSAGING_SENDER_ID,
};

export const grateApex6FirebaseConfigured = Boolean(
  grateApex6Config.apiKey
    && grateApex6Config.authDomain
    && grateApex6Config.projectId
    && grateApex6Config.appId,
);

const grateApex6App = grateApex6FirebaseConfigured
  ? getApps().find((candidate) => candidate.name === 'grateapex-6')
    ?? initializeApp(grateApex6Config, 'grateapex-6')
  : grateApexApp;

export const grateApex6Auth = grateApex6FirebaseConfigured ? getAuth(grateApex6App) : grateApexAuth;
// Chats read are kept in the browser too, so they still open when the project's free reads are used up.
export const grateApex6Db = grateApex6FirebaseConfigured ? firestoreWithBrowserCopy(grateApex6App, 'grateapex_chats_memory_until') : grateApexDb;
