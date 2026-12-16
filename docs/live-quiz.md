# GrateApex Live Quiz

GrateApex Live is a host-led, real-time multiple-choice quiz. It uses the app's existing curriculum question sources; it does not add an editable or duplicate question bank.

## Routes

- `/live` — participants enter a six-character code and a display name.
- `/live?code=ABC123` — joins a particular session directly.
- `/live/host` — the owner-only dashboard for choosing questions and creating a session.
- `/live/host?code=ABC123` — host controls for an active session.

## Security

- Any signed-in GrateApex learner can create and host a session.
- `api/_live-quiz.mjs`, bundled into the existing `api/battle.mjs` Vercel Function, verifies every signed-in caller and checks that only the session creator can control that session.
- The correct options live only in `liveQuizKeys`, which no client can read.
- The server receives an answer once, scores it from server time, writes the result, and updates the participant score. Clients cannot write a session, answer, score, or leaderboard directly.
- `liveQuizSessions` contains only the question currently shown to participants and the published leaderboard.

## Question source

`scripts/build-live-quiz-bank.mjs` creates the ignored `server/live-quiz-bank.json` from the generated `public/battle-bank/` curriculum projection. This happens before `npm start`, `npm run web`, and the Vercel production build. The generated file is server-only and is included with the existing `api/battle.mjs` Vercel Function by `vercel.json`.

When the curriculum changes, first rebuild the normal battle bank, then the Live Quiz bank is regenerated automatically by the normal start or web build command.

## Before launch

1. Keep `LIVE_QUIZ_FIREBASE_SERVICE_ACCOUNT` on Vercel connected to the GrateApex Live Firebase project.
2. Add both Firebase Web app configs to the app environment and Vercel. The primary project uses:

   ```env
   EXPO_PUBLIC_LIVE_QUIZ_FIREBASE_API_KEY=
   EXPO_PUBLIC_LIVE_QUIZ_FIREBASE_AUTH_DOMAIN=
   EXPO_PUBLIC_LIVE_QUIZ_FIREBASE_PROJECT_ID=
   EXPO_PUBLIC_LIVE_QUIZ_FIREBASE_APP_ID=
   EXPO_PUBLIC_LIVE_QUIZ_FIREBASE_MESSAGING_SENDER_ID=
   ```

   The Live Quiz project, `grate-apex-2`, uses (the variable names still say BACKUP for history):

   ```env
   EXPO_PUBLIC_LIVE_QUIZ_BACKUP_FIREBASE_API_KEY=
   EXPO_PUBLIC_LIVE_QUIZ_BACKUP_FIREBASE_AUTH_DOMAIN=
   EXPO_PUBLIC_LIVE_QUIZ_BACKUP_FIREBASE_PROJECT_ID=
   EXPO_PUBLIC_LIVE_QUIZ_BACKUP_FIREBASE_APP_ID=
   EXPO_PUBLIC_LIVE_QUIZ_BACKUP_FIREBASE_MESSAGING_SENDER_ID=
   ```

   Add its service-account JSON as the Vercel environment variable `LIVE_QUIZ_BACKUP_FIREBASE_SERVICE_ACCOUNT`. Keep the private key out of source control. Deploy `firestore.grate-apex-live.rules` to the default Firestore database in `grate-apex-live`, and deploy `firestore.grate-apex-2.rules` to `grate-apex-2`. The `grate-apex-2` rules intentionally contain only Live Quiz session, participant, and route access; they do not include leagues, learning progress, or XP battles.
3. Deploy the web app so the public backup config is included, then redeploy Vercel with the backup service account available to `api/battle.mjs`.
4. Sign in to any GrateApex account. Open `/live/host`, select questions, create a session, and share its join address.

Every Live Quiz session, participant, answer and answer key lives only in `grate-apex-2` (owner, 2026-12-12). Nothing is copied to `grate-apex-live` or any other project. If `grate-apex-2` runs out of its daily free Firestore allowance, Live Quiz tells the host and players to try again after 08:00 GMT, when the allowance resets. `grate-apex-live` still signs players in for learning data and holds `systemStatus/database`, but it no longer holds quiz data. Sessions created before this change that were never copied to `grate-apex-2` do not show in quiz history.

The `grate-apex-3` app-data failover has its own rules file, `firestore.grate-apex-3.rules`, and setup steps in `docs/app-data-failover.md`. It is not part of Live Quiz and must not use `grate-apex-2` for league, progress, profile, or battle data.
