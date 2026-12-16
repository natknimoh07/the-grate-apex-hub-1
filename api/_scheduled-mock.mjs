const schedules = {
  'genetics-preview-2026-12-09': { opensAt: Date.UTC(2026, 11, 9, 15, 30), closesAt: Date.UTC(2026, 11, 9, 23, 59), seconds: 7 * 60 },
  'algebra-2026-12-09': { opensAt: Date.UTC(2026, 11, 9, 17), closesAt: Date.UTC(2026, 11, 9, 23, 59), seconds: 60 * 60 },
  'commskills-2026-12-09': { opensAt: Date.UTC(2026, 11, 9, 18, 29), closesAt: Date.UTC(2026, 11, 9, 23, 59), seconds: 60 * 60 },
};

/** Every scheduled mock's id, so account deletion can remove a learner's attempts (tidy-up, 2026-12-16). */
export const SCHEDULED_MOCK_IDS = Object.keys(schedules);

const validStatuses = new Set(['started', 'submitted']);

function validAttempt(attempt, mockId) {
  return attempt && attempt.key === `scheduled-mock:${mockId}`
    && attempt.mode === 'submit'
    && Array.isArray(attempt.itemIds) && attempt.itemIds.length > 0 && attempt.itemIds.length <= 100
    && attempt.answers && typeof attempt.answers === 'object' && !Array.isArray(attempt.answers)
    && Number.isInteger(attempt.index) && attempt.index >= 0 && attempt.index < attempt.itemIds.length
    && attempt.mockEvent && validStatuses.has(attempt.mockEvent.status);
}

export async function handleScheduledMock({ admin, uid, body }) {
  const { mockAction, mockId } = body;
  const schedule = schedules[mockId];
  if (!admin) return { status: 503, body: { error: 'The GrAte Apex 4 mock database is not connected on the server.', code: 'mock-project-not-configured' } };
  if (!schedule || !['get', 'claim', 'save', 'submit'].includes(mockAction)) {
    return { status: 400, body: { error: 'This scheduled mock request is not valid.' } };
  }
  const ref = admin.db.doc(`scheduledMockAttempts/${mockId}/learners/${uid}`);
  try {
    if (mockAction === 'get') {
      const snapshot = await ref.get();
      return { status: 200, body: { attempt: snapshot.exists ? snapshot.data() : null } };
    }

    const incoming = body.attempt;
    if (!validAttempt(incoming, mockId)) return { status: 400, body: { error: 'The saved mock progress is not valid.' } };
    const encoded = JSON.stringify(incoming);
    if (encoded.length > 300_000) return { status: 413, body: { error: 'The saved mock progress is too large.' } };
    const now = Date.now();

    if (mockAction === 'claim') {
      if (now < schedule.opensAt || now >= schedule.closesAt) return { status: 409, body: { error: 'This mock is not open.', code: 'mock-not-open' } };
      const startedAt = now;
      const attempt = { ...incoming, index: 0, answers: {}, checked: [], skipped: [], recorded: [], timedOut: [], elapsed: 0, savedAt: now, mockEvent: { status: 'started', startedAt } };
      try {
        await ref.set(attempt, { exists: false });
        return { status: 200, body: { claimed: true, attempt } };
      } catch (error) {
        if (error?.code === 9) return { status: 200, body: { claimed: false } };
        throw error;
      }
    }

    const existing = await ref.get();
    if (!existing.exists) {
      return { status: 409, body: { error: 'This attempt has already been submitted or is no longer available.', code: 'mock-attempt-closed' } };
    }
    const current = existing.data();
    if (mockAction === 'submit' && current.mockEvent?.status === 'submitted') {
      return { status: 200, body: { saved: true, attempt: current } };
    }
    if (current.mockEvent?.status !== 'started') {
      return { status: 409, body: { error: 'This attempt has already been submitted or is no longer available.', code: 'mock-attempt-closed' } };
    }
    const startedAt = Number(current.mockEvent.startedAt);
    if (JSON.stringify(current.itemIds) !== JSON.stringify(incoming.itemIds)) {
      return { status: 409, body: { error: 'The questions in this attempt cannot be changed.', code: 'mock-content-changed' } };
    }
    if (!Number.isFinite(startedAt) || startedAt > now || (mockAction === 'save' && now - startedAt > (schedule.seconds + 120) * 1000)) {
      return { status: 409, body: { error: 'The mock timer has ended. Submit the saved answers to finish.', code: 'mock-time-ended' } };
    }
    const attempt = {
      ...current,
      index: incoming.index,
      answers: incoming.answers,
      checked: incoming.checked ?? [],
      skipped: incoming.skipped ?? [],
      recorded: incoming.recorded ?? [],
      timedOut: incoming.timedOut ?? [],
      confidence: incoming.confidence ?? {},
      elapsed: Math.min(schedule.seconds, Math.max(0, Math.floor((now - startedAt) / 1000))),
      savedAt: now,
    };
    if (mockAction === 'submit') attempt.mockEvent = { status: 'submitted', startedAt, ...(incoming.mockEvent.attemptId ? { attemptId: incoming.mockEvent.attemptId } : {}), ...(Number.isFinite(incoming.mockEvent.score) ? { score: incoming.mockEvent.score } : {}) };
    await ref.set(attempt, { updateTime: existing.updateTime });
    return { status: 200, body: { saved: true, attempt } };
  } catch (error) {
    if (error?.code === 9) return { status: 409, body: { error: 'Your attempt changed on another request. Please retry.', code: 'mock-write-conflict' } };
    console.error('Scheduled mock storage failed:', error);
    return { status: 503, body: { error: 'The scheduled-mock database could not save your attempt.' } };
  }
}
