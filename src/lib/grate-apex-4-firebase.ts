import { getApps, initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

const mockFirebaseConfig = {
  apiKey: process.env.EXPO_PUBLIC_GRATE_APEX_4_FIREBASE_API_KEY,
  authDomain: process.env.EXPO_PUBLIC_GRATE_APEX_4_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.EXPO_PUBLIC_GRATE_APEX_4_FIREBASE_PROJECT_ID,
  storageBucket: process.env.EXPO_PUBLIC_GRATE_APEX_4_FIREBASE_STORAGE_BUCKET,
  appId: process.env.EXPO_PUBLIC_GRATE_APEX_4_FIREBASE_APP_ID,
  messagingSenderId: process.env.EXPO_PUBLIC_GRATE_APEX_4_FIREBASE_MESSAGING_SENDER_ID,
  measurementId: process.env.EXPO_PUBLIC_GRATE_APEX_4_FIREBASE_MEASUREMENT_ID,
};

export const grateApex4FirebaseConfigured = Boolean(
  mockFirebaseConfig.apiKey
    && mockFirebaseConfig.authDomain
    && mockFirebaseConfig.projectId
    && mockFirebaseConfig.appId,
);

const mockApp = grateApex4FirebaseConfigured
  ? getApps().find((candidate) => candidate.name === 'grateapex-mock')
    ?? initializeApp(mockFirebaseConfig, 'grateapex-mock')
  : null;

export const grateApex4Auth = mockApp ? getAuth(mockApp) : null;
export const grateApex4Db = mockApp ? getFirestore(mockApp) : null;
