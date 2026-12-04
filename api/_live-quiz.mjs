import { readFileSync } from 'node:fs';

import { leaderboard, LiveQuizError, scoreLiveAnswer } from '../server/live-quiz-referee.mjs';

const codeAlphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const codePattern = /^[A-Z2-9]{6}$/;
const LEADERBOARD_DISPLAY_MS = 10_000;
const bankDirectory = new URL('../server/live-quiz-bank/', import.meta.url);
let cachedCourses = null;
const cachedCourseBanks = new Map();
let backupRouteCache = { checkedAt: 0, active: false };
const BACKUP_ROUTE_DOC = 'systemStatus/liveQuizRoute';
const BACKUP_ROUTE_CACHE_MS = 5_000;

function quotaError(error) {
  return /RESOURCE_EXHAUSTED|quota exceeded|\b429\b/i.test(`${error?.code ?? ''} ${error?.message ?? error ?? ''}`);
}

async function projectCall(project, operation) {
  try {
    return await operation();
  } catch (error) {
    if (error && typeof error === 'object') error.liveQuizProject = project;
    throw error;
  }
}

/** Reads stay on the primary; successful session writes are copied to standby. */
function mirroredQuizAdmin(primary, backup) {
  const mirrorDoc = (path) => {
    const primaryRef = primary.db.doc(path);
    const backupRef = backup.db.doc(path);
    const ref = {
      id: primaryRef.id,
      path,
      async get() {
        const snapshot = await projectCall('primary', () => primaryRef.get());
        return { ...snapshot, ref };
      },
      async set(data, precondition) {
        await projectCall('backup', () => backupRef.set(data, precondition));
        await projectCall('primary', () => primaryRef.set(data, precondition));
      },
      async update(changes) {
        await projectCall('backup', () => backupRef.update(changes));
        await projectCall('primary', () => primaryRef.update(changes));
      },
    };
    return ref;
  };
  return {
    auth: primary.auth,
    db: {
      doc: mirrorDoc,
      collection(path) {
        return {
          where(field, operator, value) {
            const query = primary.db.collection(path).where(field, operator, value);
            return { get: () => projectCall('primary', () => query.get()) };
          },
        };
      },
    },
  };
}

async function backupRouteActive(backup) {
  if (backupRouteCache.active) return true;
  if (Date.now() - backupRouteCache.checkedAt < BACKUP_ROUTE_CACHE_MS) return false;
  const status = await projectCall('backup', () => backup.db.doc(BACKUP_ROUTE_DOC).get());
  backupRouteCache = {
    checkedAt: Date.now(),
    active: status.data?.()?.project === 'backup',
  };
  return backupRouteCache.active;
}

async function activateQuizBackup(backup, reason) {
  try {
    await backup.db.doc(BACKUP_ROUTE_DOC).set({
      project: 'backup',
      reason: String(reason ?? 'firestore-quota-exceeded').slice(0, 100),
      activatedAt: Date.now(),
    });
  } catch (error) {
    throw new LiveQuizError(503, 'The standby Live Quiz database could not be activated. Ask the host to try again.');
  }
  backupRouteCache = { checkedAt: Date.now(), active: true };
}

function catalog() {
  if (cachedCourses) return cachedCourses;
  try {
    const data = JSON.parse(readFileSync(new URL('index.json', bankDirectory), 'utf8'));
    cachedCourses = Array.isArray(data.courses) ? data.courses : [];
    return cachedCourses;
  } catch {
    throw new LiveQuizError(503, 'The Live Quiz question bank is being prepared. Try again in a moment.');
  }
}

function courseBank(course) {
  const found = cachedCourseBanks.get(course);
  if (found) return found;
  if (!catalog().some((item) => item.id === course)) throw new LiveQuizError(400, 'Choose a course.');
  try {
    const data = JSON.parse(readFileSync(new URL(`${encodeURIComponent(course)}.json`, bankDirectory), 'utf8'));
    const questions = Array.isArray(data.questions) ? data.questions : [];
    const bank = { questions, byKey: new Map(questions.map((question) => [question.key, question])) };
    cachedCourseBanks.set(course, bank);
    return bank;
  } catch {
    throw new LiveQuizError(503, 'The Live Quiz question bank is being prepared. Try again in a moment.');
  }
}

function text(value, max) {
  return typeof value === 'string' ? value.replace(/\s+/g, ' ').trim().slice(0, max) : '';
}

function codeOf(value) {
  const code = text(value, 6).toUpperCase();
  if (!codePattern.test(code)) throw new LiveQuizError(400, 'Enter the six-character live quiz code.');
  return code;
}

function questionFor(key) {
  const separator = key.indexOf('/');
  const course = separator < 0 ? '' : key.slice(0, separator);
  const question = course ? courseBank(course).byKey.get(key) : null;
  if (!question) throw new LiveQuizError(404, 'One selected question is no longer available. Choose it again.');
  return question;
}

function publicQuestion(question, position) {
  return { position, key: question.key, prompt: question.prompt, options: question.options };
}

function shuffleQuestionOptions(question) {
  const order = question.options.map((_, index) => index);
  for (let index = order.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1));
    [order[index], order[other]] = [order[other], order[index]];
  }
  return {
    ...question,
    options: order.map((index) => question.options[index]),
    answer: order.indexOf(question.answer),
  };
}

async function signedIn(admin, req) {
  const token = text(String(req.headers.authorization ?? '').replace(/^Bearer\s+/i, ''), 5000);
  if (!token) throw new LiveQuizError(401, 'Please sign in again.');
  try {
    return await admin.auth.verifyIdToken(token);
  } catch {
    throw new LiveQuizError(401, 'Please sign in again.');
  }
}

async function session(admin, code) {
  const found = await admin.db.doc(`liveQuizSessions/${code}`).get();
  if (!found.exists) throw new LiveQuizError(404, 'That live quiz could not be found.');
  return found.data();
}

async function hostSession(admin, uid, code) {
  const found = await session(admin, code);
  if (found.hostUid !== uid) throw new LiveQuizError(403, 'This live quiz belongs to another host.');
  return found;
}

async function participantRows(admin, code) {
  const result = await admin.db.collection('liveQuizParticipants').where('sessionCode', '==', code).get();
  return result.docs.map((item) => item.data());
}

async function writeLeaderboard(admin, current) {
  const rows = await participantRows(admin, current.code);
  const entries = leaderboard(rows.map((row) => ({
    displayName: row.displayName,
    score: Number(row.score ?? 0),
    joinedAt: Number(row.joinedAt ?? 0),
  }))).slice(0, 50);
  await admin.db.doc(`liveQuizSessions/${current.code}`).update({ leaderboard: entries, updatedAt: Date.now() });
  return entries;
}

function publicHostQuestions(privateQuestions) {
  return privateQuestions.map((question, position) => publicQuestion(question, position));
}

async function newCode(admin) {
  for (let attempt = 0; attempt < 12; attempt += 1) {
    let code = '';
    for (let index = 0; index < 6; index += 1) {
      code += codeAlphabet[Math.floor(Math.random() * codeAlphabet.length)];
    }
    if (!(await admin.db.doc(`liveQuizSessions/${code}`).get()).exists) return code;
  }
  throw new LiveQuizError(503, 'Could not make a new session code. Please try again.');
}

async function actionCatalog() {
  return { courses: catalog() };
}

async function actionQuestions(body) {
  const course = text(body.course, 80);
  const topic = text(body.topic, 100);
  const search = text(body.search, 100).toLowerCase();
  const questions = courseBank(course).questions
    .filter((item) => !topic || item.topic === topic)
    .filter((item) => !search || `${item.prompt} ${item.topic}`.toLowerCase().includes(search))
    .slice(0, 200)
    .map((item) => ({ key: item.key, course: item.course, topic: item.topic, level: item.level, prompt: item.prompt }));
  return { questions };
}

async function actionCreate(admin, uid, body) {
  const title = text(body.title, 80);
  const durationSeconds = Number(body.durationSeconds);
  const refs = Array.isArray(body.questionKeys) ? [...new Set(body.questionKeys.map((item) => text(item, 220)).filter(Boolean))] : [];
  if (!title) throw new LiveQuizError(400, 'Give the live quiz a title.');
  if (!Number.isInteger(durationSeconds) || durationSeconds < 5 || durationSeconds > 180) {
    throw new LiveQuizError(400, 'Set an answer time between 5 and 180 seconds.');
  }
  if (refs.length < 1 || refs.length > 30) throw new LiveQuizError(400, 'Select between 1 and 30 questions.');
  // Save one shuffled order for the whole session so every player sees the same choices
  // and the private answer key still points to the correct option.
  const questions = refs.map(questionFor).map(shuffleQuestionOptions);
  const code = await newCode(admin);
  const now = Date.now();
  await admin.db.doc(`liveQuizKeys/${code}`).set({
    code,
    questions: questions.map((question) => ({ ...publicQuestion(question, 0), answer: question.answer })),
    createdAt: now,
  }, { exists: false });
  await admin.db.doc(`liveQuizSessions/${code}`).set({
    code,
    title,
    hostUid: uid,
    status: 'lobby',
    phase: 'lobby',
    currentIndex: 0,
    questionCount: questions.length,
    durationSeconds,
    questionRefs: questions.map((question) => question.key),
    currentQuestion: null,
    questionStartedAt: 0,
    leaderboard: [],
    createdAt: now,
    updatedAt: now,
  }, { exists: false });
  return { code };
}

async function actionHostSession(admin, uid, body) {
  const current = await hostSession(admin, uid, codeOf(body.code));
  const keys = await admin.db.doc(`liveQuizKeys/${current.code}`).get();
  if (!keys.exists) throw new LiveQuizError(500, 'The private answer key is missing for this session.');
  return { session: current, questions: publicHostQuestions(keys.data().questions ?? []) };
}

async function actionHistory(admin, uid) {
  const result = await admin.db.collection('liveQuizSessions').where('hostUid', '==', uid).get();
  const quizzes = result.docs
    .map((item) => item.data())
    .filter((item) => item.status === 'ended')
    .sort((first, second) => Number(second.endedAt ?? second.createdAt ?? 0) - Number(first.endedAt ?? first.createdAt ?? 0))
    .slice(0, 50)
    .map((item) => ({
      code: item.code,
      title: item.title,
      questionCount: Number(item.questionCount ?? 0),
      createdAt: Number(item.createdAt ?? 0),
      endedAt: Number(item.endedAt ?? item.updatedAt ?? 0),
    }));
  return { quizzes };
}

async function actionHistoryDetail(admin, uid, body) {
  const current = await hostSession(admin, uid, codeOf(body.code));
  if (current.status !== 'ended') throw new LiveQuizError(409, 'This quiz is still in progress. Its history will be available when it ends.');
  const keys = await admin.db.doc(`liveQuizKeys/${current.code}`).get();
  if (!keys.exists) throw new LiveQuizError(404, 'The saved questions for this quiz could not be found.');
  const questions = Array.isArray(keys.data()?.questions) ? keys.data().questions : [];
  return {
    quiz: {
      code: current.code,
      title: current.title,
      questionCount: Number(current.questionCount ?? questions.length),
      createdAt: Number(current.createdAt ?? 0),
      endedAt: Number(current.endedAt ?? current.updatedAt ?? 0),
    },
    questions: questions.map((question, position) => ({
      position,
      key: question.key,
      course: question.course,
      topic: question.topic,
      prompt: question.prompt,
      options: Array.isArray(question.options) ? question.options : [],
      answerIndex: Number(question.answer),
    })),
  };
}

async function actionActivateDataFallback(admin, identityAdmin, uid, body) {
  try {
    await identityAdmin.db.doc(`progress/${uid}`).get();
    throw new LiveQuizError(409, 'The original Firestore project has not reported a quota limit.');
  } catch (error) {
    if (error instanceof LiveQuizError) throw error;
    if (!/429|RESOURCE_EXHAUSTED|quota exceeded/i.test(String(error?.message ?? error))) {
      throw new LiveQuizError(503, 'The original database could not be checked for a quota limit.');
    }
  }
  const reason = text(body.reason, 80) || 'firestore-quota-exceeded';
  await admin.db.doc('systemStatus/database').set({ failover: true, reason, activatedAt: Date.now(), activatedBy: uid });
  return { failover: true };
}

async function actionSaveLeagueFallbackRow(admin, uid, body) {
  const week = text(body.week, 10);
  const tier = Number(body.tier);
  const username = text(body.username, 20).toLowerCase();
  const weeklyXp = Number(body.weeklyXp);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(week) || !Number.isInteger(tier) || tier < 0 || tier > 9) {
    throw new LiveQuizError(400, 'The live league row is not valid.');
  }
  if (!/^[a-z0-9_]{3,20}$/.test(username) || !Number.isFinite(weeklyXp) || weeklyXp < 0 || weeklyXp > 1_000_000) {
    throw new LiveQuizError(400, 'The live league row is not valid.');
  }
  const ref = admin.db.doc(`leagueTables/${week}_${tier}`);
  if (!(await ref.get()).exists) await ref.set({ week, tier, rows: {} });
  await ref.update({ [`rows.${uid}`]: { username, weeklyXp: Math.round(weeklyXp), at: Date.now() } });
  const entry = body.league && typeof body.league === 'object' ? body.league : null;
  if (entry) {
    const entryWeek = text(entry.week, 10);
    const entryTier = Number(entry.tier);
    const startXp = Number(entry.startXp);
    if (/^\d{4}-\d{2}-\d{2}$/.test(entryWeek) && Number.isInteger(entryTier) && entryTier >= 0 && entryTier <= 9 && Number.isFinite(startXp)) {
      const saved = {
        week: entryWeek,
        tier: entryTier,
        startXp: Math.max(0, Math.min(1_000_000, Math.round(startXp))),
        ...(Number.isFinite(Number(entry.weeklyXp)) ? { weeklyXp: Math.max(0, Math.min(1_000_000, Math.round(Number(entry.weeklyXp)))) } : {}),
        ...(typeof entry.xpWeek === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(entry.xpWeek) ? { xpWeek: entry.xpWeek } : {}),
        ...(typeof entry.nextWeek === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(entry.nextWeek) ? { nextWeek: entry.nextWeek } : {}),
        ...(Number.isFinite(Number(entry.nextXp)) ? { nextXp: Math.max(0, Math.min(1_000_000, Math.round(Number(entry.nextXp)))) } : {}),
        ...(entry.prev && typeof entry.prev === 'object' ? { prev: entry.prev } : {}),
      };
      await admin.db.doc(`leagueEntries/${uid}`).set({ username, league: saved, updatedAt: Date.now() });
    }
  }
  return { saved: true };
}

async function actionJoin(admin, uid, body) {
  const code = codeOf(body.code);
  const current = await session(admin, code);
  if (current.status === 'ended') throw new LiveQuizError(409, 'This live quiz has ended.');
  const displayName = text(body.displayName, 32);
  if (!displayName) throw new LiveQuizError(400, 'Enter the name you want to use in the quiz.');
  const ref = admin.db.doc(`liveQuizParticipants/${code}_${uid}`);
  const found = await ref.get();
  const now = Date.now();
  await ref.set({
    sessionCode: code,
    uid,
    displayName,
    score: Number(found.data?.()?.score ?? 0),
    joinedAt: Number(found.data?.()?.joinedAt ?? now),
    updatedAt: now,
  });
  return { code };
}

async function actionStart(admin, uid, body) {
  const current = await hostSession(admin, uid, codeOf(body.code));
  if (current.status === 'ended') throw new LiveQuizError(409, 'This live quiz has ended.');
  if (current.currentIndex >= current.questionCount) throw new LiveQuizError(409, 'There are no questions left.');
  const keys = await admin.db.doc(`liveQuizKeys/${current.code}`).get();
  const question = keys.data?.()?.questions?.[current.currentIndex];
  if (!question) throw new LiveQuizError(500, 'This question is unavailable.');
  const now = Date.now();
  await admin.db.doc(`liveQuizSessions/${current.code}`).update({
    status: 'live',
    phase: 'question',
    currentQuestion: publicQuestion(question, current.currentIndex),
    questionStartedAt: now,
    updatedAt: now,
  });
  return { now };
}

async function actionAnswer(admin, uid, body) {
  const code = codeOf(body.code);
  const choiceIndex = Number(body.choiceIndex);
  const current = await session(admin, code);
  if (current.status !== 'live' || current.phase !== 'question' || !current.currentQuestion) {
    throw new LiveQuizError(409, 'Answers are not open right now.');
  }
  if (Date.now() >= Number(current.questionStartedAt) + Number(current.durationSeconds) * 1000) {
    throw new LiveQuizError(409, 'Time is up. Wait for the next question.');
  }
  if (!Number.isInteger(choiceIndex) || choiceIndex < 0 || choiceIndex >= current.currentQuestion.options.length) {
    throw new LiveQuizError(400, 'Choose one of the available answers.');
  }
  const participant = await admin.db.doc(`liveQuizParticipants/${code}_${uid}`).get();
  if (!participant.exists) throw new LiveQuizError(403, 'Join this live quiz before answering.');
  const answerRef = admin.db.doc(`liveQuizAnswers/${code}_${current.currentIndex}_${uid}`);
  const existingAnswer = await answerRef.get();
  if (existingAnswer.exists) {
    const saved = existingAnswer.data();
    if (Number(saved.choiceIndex) !== choiceIndex) throw new LiveQuizError(409, 'Your answer is already locked in.');
    // A quota can land between saving the answer and updating the score. Replaying
    // the same answer completes that second write without awarding points twice.
    if (Number.isFinite(Number(saved.scoreAfter))) {
      await participant.ref.update({ score: Number(saved.scoreAfter), updatedAt: Number(saved.answeredAt ?? Date.now()) });
    }
    return { accepted: true, now: Number(saved.answeredAt ?? Date.now()) };
  }
  const keys = await admin.db.doc(`liveQuizKeys/${code}`).get();
  const question = keys.data?.()?.questions?.[current.currentIndex];
  if (!question) throw new LiveQuizError(500, 'This question is unavailable.');
  const now = Date.now();
  const correct = choiceIndex === question.answer;
  const points = scoreLiveAnswer({ correct, answeredAt: now, startedAt: current.questionStartedAt, durationSeconds: current.durationSeconds });
  const priorScore = Number(participant.data().score ?? 0);
  const scoreAfter = priorScore + points;
  await answerRef.set({ code, uid, position: current.currentIndex, choiceIndex, correct, points, scoreAfter, answeredAt: now }, { exists: false });
  await participant.ref.update({ score: scoreAfter, updatedAt: now });
  return { accepted: true, now };
}

async function actionMyResult(admin, uid, body) {
  const code = codeOf(body.code);
  const current = await session(admin, code);
  if (!['reveal', 'leaderboard', 'ended'].includes(current.phase)) {
    throw new LiveQuizError(409, 'Your result will appear when the question time is up.');
  }
  const participant = await admin.db.doc(`liveQuizParticipants/${code}_${uid}`).get();
  if (!participant.exists) throw new LiveQuizError(403, 'Join this live quiz to view your result.');
  const answer = await admin.db.doc(`liveQuizAnswers/${code}_${current.currentIndex}_${uid}`).get();
  const data = answer.data?.();
  return data
    ? { answered: true, correct: data.correct === true, points: Number(data.points ?? 0) }
    : { answered: false, correct: false, points: 0 };
}

async function actionReveal(admin, uid, body) {
  const current = await hostSession(admin, uid, codeOf(body.code));
  if (current.status === 'ended') throw new LiveQuizError(409, 'This live quiz has ended.');
  if (current.phase === 'reveal' || current.phase === 'leaderboard') return { entries: current.leaderboard ?? [] };
  if (current.phase !== 'question') throw new LiveQuizError(409, 'There is no question to reveal right now.');
  const entries = await writeLeaderboard(admin, current);
  const now = Date.now();
  await admin.db.doc(`liveQuizSessions/${current.code}`).update({ phase: 'reveal', leaderboard: entries, revealAt: now, leaderboardAt: 0, updatedAt: now });
  return { entries };
}

async function actionLeaderboard(admin, uid, body) {
  const current = await hostSession(admin, uid, codeOf(body.code));
  if (current.status === 'ended') throw new LiveQuizError(409, 'This live quiz has ended.');
  if (current.phase === 'leaderboard') return { entries: current.leaderboard ?? [] };
  if (current.phase !== 'reveal') throw new LiveQuizError(409, 'Show the round results before opening the leaderboard.');
  const entries = current.leaderboard?.length ? current.leaderboard : await writeLeaderboard(admin, current);
  const now = Date.now();
  await admin.db.doc(`liveQuizSessions/${current.code}`).update({ phase: 'leaderboard', leaderboard: entries, leaderboardAt: now, updatedAt: now });
  return { entries };
}

async function actionAutoAdvance(admin, uid, body) {
  const current = await hostSession(admin, uid, codeOf(body.code));
  if (current.status === 'ended' || current.phase !== 'leaderboard') return { advanced: false };
  const leaderboardAt = Number(current.leaderboardAt ?? current.updatedAt ?? Date.now());
  if (Date.now() - leaderboardAt < LEADERBOARD_DISPLAY_MS) return { advanced: false };

  const next = current.currentIndex + 1;
  const now = Date.now();
  if (next >= current.questionCount) {
    await admin.db.doc(`liveQuizSessions/${current.code}`).update({ status: 'ended', phase: 'ended', currentQuestion: null, questionStartedAt: 0, updatedAt: now });
    return { advanced: true, ended: true };
  }

  const keys = await admin.db.doc(`liveQuizKeys/${current.code}`).get();
  if (!keys.exists) throw new LiveQuizError(500, 'The private answer key is missing for this session.');
  const question = keys.data()?.questions?.[next];
  if (!question) throw new LiveQuizError(500, 'This question is unavailable.');
  await admin.db.doc(`liveQuizSessions/${current.code}`).update({
    status: 'live',
    phase: 'question',
    currentIndex: next,
    currentQuestion: publicQuestion(question, next),
    questionStartedAt: now,
    leaderboardAt: 0,
    updatedAt: now,
  });
  return { advanced: true, ended: false };
}

async function actionNext(admin, uid, body) {
  const current = await hostSession(admin, uid, codeOf(body.code));
  if (current.status === 'ended') throw new LiveQuizError(409, 'This live quiz has ended.');
  const next = current.currentIndex + 1;
  if (next >= current.questionCount) {
    const entries = await writeLeaderboard(admin, current);
    await admin.db.doc(`liveQuizSessions/${current.code}`).update({ status: 'ended', phase: 'ended', leaderboard: entries, endedAt: Date.now(), updatedAt: Date.now() });
  } else {
    await admin.db.doc(`liveQuizSessions/${current.code}`).update({ currentIndex: next, phase: 'lobby', currentQuestion: null, questionStartedAt: 0, updatedAt: Date.now() });
  }
}

async function actionEnd(admin, uid, body) {
  const current = await hostSession(admin, uid, codeOf(body.code));
  const entries = await writeLeaderboard(admin, current);
  await admin.db.doc(`liveQuizSessions/${current.code}`).update({ status: 'ended', phase: 'ended', leaderboard: entries, endedAt: Date.now(), updatedAt: Date.now() });
}

async function runQuizAction(action, quizAdmin, uid, body, identityAdmin) {
  if (action === 'create') return actionCreate(quizAdmin, uid, body);
  if (action === 'host-session') return actionHostSession(quizAdmin, uid, body);
  if (action === 'history') return actionHistory(quizAdmin, uid);
  if (action === 'history-detail') return actionHistoryDetail(quizAdmin, uid, body);
  if (action === 'join') return actionJoin(quizAdmin, uid, body);
  if (action === 'start') return actionStart(quizAdmin, uid, body);
  if (action === 'answer') return actionAnswer(quizAdmin, uid, body);
  if (action === 'my-result') return actionMyResult(quizAdmin, uid, body);
  if (action === 'reveal') return actionReveal(quizAdmin, uid, body);
  if (action === 'leaderboard') return actionLeaderboard(quizAdmin, uid, body);
  if (action === 'next') return actionNext(quizAdmin, uid, body);
  if (action === 'auto-advance') return actionAutoAdvance(quizAdmin, uid, body);
  if (action === 'end') return actionEnd(quizAdmin, uid, body);
  if (action === 'activate-data-fallback') return actionActivateDataFallback(quizAdmin, identityAdmin, uid, body);
  if (action === 'save-league-fallback-row') return actionSaveLeagueFallbackRow(quizAdmin, uid, body);
  throw new LiveQuizError(400, 'Unknown Live Quiz action.');
}

export async function handleLiveQuiz({ req, res, admin, liveQuizAdmin, liveQuizBackupAdmin, body }) {
  try {
    const token = await signedIn(admin, req);
    const action = text(body.liveAction, 40);
    const primaryAdmin = liveQuizAdmin ?? admin;

    if (action === 'client-token') {
      if (!liveQuizAdmin) return res.status(503).json({ error: 'The separate Live Quiz Firebase project is not connected yet.', code: 'live-quiz-not-configured' });
      const tokens = { customToken: await liveQuizAdmin.auth.createCustomToken(token.uid) };
      if (liveQuizBackupAdmin) tokens.backupCustomToken = await liveQuizBackupAdmin.auth.createCustomToken(token.uid);
      return res.status(200).json(tokens);
    }
    if (action === 'catalog') return res.status(200).json(await actionCatalog());
    if (action === 'questions') return res.status(200).json(await actionQuestions(body));

    if (action === 'storage-route') {
      if (!liveQuizBackupAdmin) return res.status(200).json({ dataProject: 'primary' });
      if (await backupRouteActive(liveQuizBackupAdmin)) return res.status(200).json({ dataProject: 'backup' });
      const code = text(body.code, 6).toUpperCase();
      if (code) {
        try {
          await session(primaryAdmin, code);
        } catch (error) {
          if (!quotaError(error)) throw error;
          await activateQuizBackup(liveQuizBackupAdmin, error.message);
          return res.status(200).json({ dataProject: 'backup' });
        }
      }
      return res.status(200).json({ dataProject: 'primary' });
    }

    // The learning/league fallback is separate from the Live Quiz event route.
    if (action === 'activate-data-fallback' || action === 'save-league-fallback-row') {
      const result = await runQuizAction(action, primaryAdmin, token.uid, body, admin);
      return res.status(200).json(result);
    }

    const backupAvailable = Boolean(liveQuizAdmin && liveQuizBackupAdmin);
    if (backupAvailable && await backupRouteActive(liveQuizBackupAdmin)) {
      const result = await runQuizAction(action, liveQuizBackupAdmin, token.uid, body, admin);
      return res.status(200).json({ ...result, dataProject: 'backup' });
    }

    if (!backupAvailable) {
      const result = await runQuizAction(action, primaryAdmin, token.uid, body, admin);
      return res.status(200).json({ ...result, dataProject: 'primary' });
    }

    try {
      const result = await runQuizAction(action, mirroredQuizAdmin(liveQuizAdmin, liveQuizBackupAdmin), token.uid, body, admin);
      return res.status(200).json({ ...result, dataProject: 'primary' });
    } catch (error) {
      if (!quotaError(error) || error.liveQuizProject === 'backup') throw error;
      await activateQuizBackup(liveQuizBackupAdmin, error.message);
      const result = await runQuizAction(action, liveQuizBackupAdmin, token.uid, body, admin);
      return res.status(200).json({ ...result, dataProject: 'backup' });
    }
  } catch (error) {
    if (error instanceof LiveQuizError) return res.status(error.status).json({ error: error.message });
    if (error?.liveQuizProject === 'backup') {
      console.error('Live Quiz standby database failed:', error);
      return res.status(503).json({ error: 'The standby Live Quiz database is not ready. Ask the host to check its Firebase setup.' });
    }
    console.error('Live Quiz failed:', error);
    return res.status(500).json({ error: 'The Live Quiz server had a problem. Try again.' });
  }
}
