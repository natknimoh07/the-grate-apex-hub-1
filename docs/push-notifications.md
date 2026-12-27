# Push notifications (phone and computer alerts, even when the app is closed)

Two functions send them. Both use the same push keys (`VAPID_PUBLIC_KEY`, `VAPID_PRIVATE_KEY`) and
honour each learner's switches in Settings → Notifications.

| Push | Who sends it | When | Switch |
| --- | --- | --- | --- |
| New message, group message | `api/push.mjs` (the sender's app asks for it) | right after sending | Messages |
| Follow, like, comment | `api/push.mjs` | right after the action | Friend requests / Social engagement |
| **New post** ("@x shared a new post") | `api/push.mjs`, `kind: 'post'` (`api/_post-alerts.mjs`) | right after posting: every active learner, or only friends for a friends-only post; at most one per author every 10 minutes, none in quiet hours. Needs `grate-apex-8` and one reminder run first (it leaves the list of devices) | New posts |
| **Battle challenge** ("@x challenged you") | `api/push.mjs`, `kind: 'battle'` | when the challenge is sent | Battles |
| **Battle result** (won / lost / drawn / declined / "played your battle") | `api/push.mjs`, `kind: 'battle-result'` | when the other player finishes or declines | Battles |
| **Daily 10** ("Have you done your Daily 10?") | `api/reminders.mjs?job=slots` (Vercel at each slot, GitHub Actions as catch-up) | 08:30 the learner's time, if not done today | Learning reminders |
| **Spaced review** ("7 topics are due for review") | same | 13:00, if 3 or more topics are due and the review is not done today | Learning reminders |
| **Your weakest 20** | same | 17:00, if not done today and there are weak questions | Learning reminders |
| **Streak at risk** ("Your 5-day streak is at risk") or **Stamp a friend** | same | 20:00 (or the learner's own reminder hour): the streak first, otherwise the stamp, unless stamped today | Streak / Learning reminders |
| **League standing** (promotion zone / close to dropping / XP to promotion) | `api/reminders.mjs` (Vercel Cron) | Sundays, same run | League |
| **Weekly summary** ("1,240 XP · 86 questions answered · 5-day streak") | `api/reminders.mjs` (Vercel Cron) | Sundays: once a week, in the learner's own Sunday 15:00–21:00, only if they studied that week | Weekly summary |

`api/push.mjs` acts for a signed-in learner and checks everything with that learner's own token.
Streaks and leagues cannot work that way (the app is closed when they are due), so `api/reminders.mjs`
runs on a schedule and reads every learner's data with a Firebase **service account**.

**Where it reads the study records** (2026-12-24): last study day, streak, XP, review schedule and quiz attempts come from
`grate-apex-live` (`xpLedgers/{uid}`), where each learner's records moved from 2026-12-13, with the main project's
`progress/{uid}` only for learners who have not moved; the newer study day wins (`api/_learning-home.mjs`). It needs
`LIVE_QUIZ_FIREBASE_SERVICE_ACCOUNT` in Vercel (already set). Quest ticks, devices and switches stay in the main project.

**When the main project is out of free reads** (2026-12-24: most afternoons) the day's reminders still go out. What was sent
is written to `systemStatus/pushSlots` in `grate-apex-8`, next to a copy of each active learner's devices and switches
(`reminderCopies/{uid}`; only the server can open it, deleting an account removes it). Every run that can read the main project renews the copy; a run
that gets a 429 or 5xx there uses it if it is at most two days old, and its log line says `"mainOut":true`. On such a run the
quest ticks are not known, so a learner may be asked about something already done, and a switch changed since the last copy
counts from the next one. The Sunday league nudge and weekly summary still need the main project.

## One-time setup for streak and league reminders

1. Firebase console → Project settings → Service accounts → **Generate new private key** (a JSON file).
2. Vercel → Settings → Environment Variables, add (then redeploy):
   * `FIREBASE_SERVICE_ACCOUNT` = the whole JSON file (or that JSON in base64)
   * `CRON_SECRET` = any long random text (Vercel sends it to the cron itself)
3. **The day's reminders** run from Vercel at each of the four slots in Ghana time (`vercel.json`: one cron
   per slot, because the free plan runs a cron once a day, some time within its hour) and from GitHub
   Actions (`.github/workflows/reminders.yml`), which serves other time zones and catches up a missed slot.
   GitHub does not keep to its schedule, so a slot can still be sent up to 3 hours late; what was sent is
   written to `systemStatus/pushSlots` first, so nothing goes out twice. GitHub needs the repo secret
   **`CRON_SECRET`** (GitHub → the repo → Settings → Secrets and variables → Actions; the same text as
   `CRON_SECRET` in Vercel). Test it from the Actions tab (Reminders → Run workflow) or with
   `curl -H "Authorization: Bearer <CRON_SECRET>" "https://grateapex.vercel.app/api/reminders?job=slots&dry=1"`.
   Each run's answer says how many learners and devices it reached (`learners`, `pushes`); Vercel also runs
   `/api/reminders` daily at 18:00 UTC (league nudge and weekly summary on Sundays, and the list of
   learners' time zones).

Keep the service account private: it can read and write the whole database. Never put it in the app.

### Trying it without alerting anyone

```
curl -H "Authorization: Bearer <CRON_SECRET>" "https://grateapex.vercel.app/api/reminders?job=streak&dry=1"
curl -H "Authorization: Bearer <CRON_SECRET>" "https://grateapex.vercel.app/api/reminders?job=league&dry=1"
curl -H "Authorization: Bearer <CRON_SECRET>" "https://grateapex.vercel.app/api/reminders?job=weekly&dry=1"
```

`dry=1` only counts who would be alerted. Leave it out to really send. Leave `job` out to run what
the cron runs (streak daily, league on Sundays).

## Rules the server copies from the app

`api/_push-logic.mjs` copies a few rules (who wins a battle, the top/bottom 20% of a league, what
counts as "streak at risk", league names). `tests/push-logic.test.mjs` compares them with the app
(`ranks.ts`, `progression.ts`, `leagues.ts`, `battles.ts`) and fails if the app changes and the copy
does not. If it fails, update `api/_push-logic.mjs` to match.

## What the weekly summary says

* **Questions answered**: the sum of the sizes of the learner's quiz attempts since their Monday
  (`progress/{uid}/attempts`, `completedAt` and `total`).
* **XP**: lifetime XP minus the start-of-week point in their league entry, so it is only known once the
  learner has opened the League this week. When it is unknown the XP is left out, never guessed.
* **Streak**: the current streak, only while it is alive (studied today or yesterday).
* Parts that are zero or unknown are left out, and a learner with nothing to report gets no message.
* Sent once per learner per week (`users/{uid}.weeklyPushWeek` remembers the Monday it was sent for).
  It is checked per learner against their own time zone, so the daily cron can run it safely.

## Known limits

* A learner's time zone is saved with their device when they turn alerts on (older devices are
  updated the next time the app opens). Unknown time zone counts as UTC.
* The league job uses the Monday-to-Sunday week in UTC; for learners far from UTC the week can
  differ by a few hours around the weekend.
* Scores and battle results are written by each player's own app (as before), so the push says
  what the stored results say; it does not make them tamper-proof.

## The learner's own limits, and the sound (2026-12-22)

* Settings → Notifications → **Quiet hours** (default 22:00–07:00; equal hours mean none) and **Reminders a day** (1–4, default 4) are saved in the account's notification preferences (`quietFrom`, `quietTo`, `maxPerDay`). A run skips a slot inside the quiet hours (`inQuietHours`) and keeps only the most useful slots for a smaller number (`slotAllowedByLimit`: 3 drops the weakest 20, 2 keeps Daily 10 and the evening one, 1 keeps the Daily 10). Each reminder also has its own switch.
* **Sound:** a web app cannot choose the phone's alert sound. Alerts that arrive with the app closed carry GrAte Apex's own buzz (`APEX_VIBRATION` in `public/sw.js`); while the app is open a new alert plays GrAte Apex's own chime (`apexChime` in `src/lib/feedback.ts`, follows Settings → Sounds). A real custom sound outside the app, and a home-screen widget, need a new native Android build (the Trusted Web Activity project in `GRATEAPEX-signing\\package\\source`).
