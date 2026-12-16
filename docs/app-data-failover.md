# Learning-data backup projects

GrAteApex app data uses this order:

1. `grate-apex` — normal learning progress and league data.
2. `grate-apex-live` — learning/league fallback.
3. `grate-apex-3` — learning/league fallback.

XP battles live in `grate-apex-4`, beside scheduled mocks, since 2026-12-12. They no longer
follow this route. Without `GRATE_APEX_4_SERVICE_ACCOUNT` on the server and the
`EXPO_PUBLIC_GRATE_APEX_4_FIREBASE_*` web config, battles fall back to the old route (Live, then
`grate-apex-3`). Publish [`firestore.grate-apex-4.rules`](../firestore.grate-apex-4.rules) as the
Firestore rules of `grate-apex-4` so the battle pages can listen instead of asking the server.

Learning has its own home in `grate-apex-live` since 2026-12-13 and no longer follows this
route once a learner's records have moved. Each learner's records move once, the first time
their app opens (`move-learning-to-live` in `api/battle.mjs`, `moveLearningToLive` in
`api/_app-data.mjs`): notes, starred questions, quiz drafts, attempts, question attempts and
learning events are copied create-only from `grate-apex-3`, then from main; the root record
takes the furthest XP ledger, every finished lesson and the newest streak. Progress is kept in
`learningMoves/{uid}` on `grate-apex-live` (no app access), so a move stopped by a quota error
or the 6-second time limit continues next time. Nothing is deleted from the old projects. Until
the move reports done, the learner's app keeps using the route below, so nobody starts from an
empty record. After it, a quota error on `grate-apex-live` does not switch project: progress
stays on the device and saves after 08:00 GMT.

Leagues have their own home in `grate-apex-3` since 2026-12-13 and no longer follow the route
below. League entries (`leagueEntries/{uid}`) and tables (`leagueTables/{week}_{tier}`) are read,
saved and settled there only; the settlement reads XP from `grate-apex-live` and copies the
result into main's `users/{uid}.league`. A quota error on `grate-apex-3` does not switch
project: `/api/league` and `save-app-league-row` answer 503 with code `league-quota`, the league
card says the table updates again after 08:00 GMT, and the 09:00 cron run settles a week that
the midnight run could not.

What stays on purpose (tidy-up, 2026-12-16): this route, the marker `systemStatus/database` and
the old copies in the earlier projects are kept. Learners whose records haven't moved to
`grate-apex-live` still read and save through the route, and battles use it when
`grate-apex-4` isn't configured. Deleting the old copies now would lose those learners' records.
Remove them only once every active learner has moved.

Deleting an account clears the learner's own records in every project whose service account is
set, not only main (`deleteFromProject` in `server/account-deletion.mjs`).

`grate-apex-2` is intentionally absent from this route. It is only for Live Quiz.
The third project does not hold account profiles, posts, chats, or other social data.

The server records the active learning and battle routes in `systemStatus/database` in
GrAteApex 3. A quota error on the main project moves learning (for learners not moved yet) to GrAteApex
Live. If Live also reaches its Firestore quota, it moves to GrAteApex 3. Devices listen to the shared route so they follow the same project.

## Firebase setup for `grate-apex-3`

1. In Firebase Console, open the `grate-apex-3` project and confirm **Authentication**
   and the default **Cloud Firestore** database are enabled.
2. In `grate-apex-live`, publish the updated
   [`firestore.grate-apex-live.rules`](../firestore.grate-apex-live.rules) so its fallback learning data
   (progress history, review schedule, notes, starred questions, and saved quizzes) is
   accessible only to the signed-in learner who owns it. This project also keeps its
   existing Live Quiz, league, and battle rules.
3. In `grate-apex-3`, open **Firestore Database → Rules** and publish the contents of
   [`firestore.grate-apex-3.rules`](../firestore.grate-apex-3.rules) to this project only.
   These rules cover learning ledgers/history, league rows, battle rooms and stats, and
   the server-owned route marker. They deny all other collections by default.
4. In **Project settings → Service accounts**, generate a private key for this project.
   Add its full JSON to Vercel as `GRATE_APEX_3_FIREBASE_SERVICE_ACCOUNT` for Production.
   Keep the key in Vercel; do not put it in the app, source files, or chat.
5. Add the public web-app settings as Vercel Production environment variables using the
   names below. The values are the `grate-apex-3` web config already supplied by the
   project owner. The local `.env` has also been updated for development.

   ```env
   EXPO_PUBLIC_GRATE_APEX_3_FIREBASE_API_KEY
   EXPO_PUBLIC_GRATE_APEX_3_FIREBASE_AUTH_DOMAIN
   EXPO_PUBLIC_GRATE_APEX_3_FIREBASE_PROJECT_ID
   EXPO_PUBLIC_GRATE_APEX_3_FIREBASE_APP_ID
   EXPO_PUBLIC_GRATE_APEX_3_FIREBASE_MESSAGING_SENDER_ID
   ```

   These are public Firebase Web app settings. The private key belongs only in the
   server-side `GRATE_APEX_3_FIREBASE_SERVICE_ACCOUNT` variable.
6. Redeploy the Vercel app after adding the server and public settings. The client build
   reads `EXPO_PUBLIC_*` values at build time.

Nothing is copied between projects as routine any more (owner, 2026-12-12). The copies used up
the backups' free daily writes. Learning records, league tables and battle rooms and stats stay in
the project the app is using at the time. When the route moves to a backup after a quota error,
that backup holds only what it already had, so learners may see older progress there until the
main project's allowance resets. Two copies are kept on purpose: a league week settled on a backup
is also written into main's `users/{uid}.league`, and the daily 09:00 run puts each learner's
current league into the backup the app is reading now (`syncLeaguesToBackups`).

## Related files

- `src/lib/grate-apex-3-firebase.ts` — client Firebase app for the third project.
- `src/data/app-data-failover.ts` — shared learning/battle route and sign-in.
- `api/_app-data.mjs` — server-side route, league-row, and quota handling.
- `firestore.grate-apex-2.rules` — separate rules for the `grate-apex-2` Live Quiz standby.
