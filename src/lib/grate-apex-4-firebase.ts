// grate-apex-4 holds XP battles and scheduled mocks (owner, 2026-12-12). The app signs in here
// with a custom token from the battle server (api/battle.mjs, action grate-apex-4-client-token)
// and only reads: its battle rooms and its own battle record. The server writes everything.
import { getApps, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

import { app as grateApexApp, auth as grateApexAuth, db as grateApexDb } from '@/lib/firebase';

const grateApex4Config = {
  apiKey: process.env.EXPO_PUBLIC_GRATE_APEX_4_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_GRATE_APEX_4_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_GRATE_APEX_4_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_GRATE_APEX_4_FIREBASE_STORAGE_BUCKET,
  appId: process.env.EXPO_PUBLIC_GRATE_APEX_4_FIREBASE_APP_ID,
  messagingSenderId: process.env.EXPO_PUBLIC_GRATE_APEX_4_FIREBASE_MESSAGING_SENDER_ID,
};

export const grateApex4FirebaseConfigured = Boolean(
  grateApex4Config.apiKey
    && grateApex4Config.authDomain
    && grateApex4Config.projectId
    && grateApex4Config.appId,
);

const grateApex4App = grateApex4FirebaseConfigured
  ? getApps().find((candidate) => candidate.name === 'grateapex-battles')
    ?? initializeApp(grateApex4Config, 'grateapex-battles')
  : grateApexApp;

export const grateApex4Auth = grateApex4FirebaseConfigured ? getAuth(grateApex4App) : grateApexAuth;
export const grateApex4Db = grateApex4FirebaseConfigured ? getFirestore(grateApex4App) : grateApexDb;
