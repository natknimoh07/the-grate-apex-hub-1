// Timed boosts wait for the learner (owner, 2026-12-30: they used to start the moment they were
// earned, 2026-10-24, so many ran out unseen). One runs at a time, never stacked or extended.
import assert from 'node:assert/strict';
import { test } from 'node:test';

const timed = (powerups) => powerups.powerupInventory().filter((item) => item.kind === 'timed');

test('a timed boost waits until it is started, and so does the next one', async (t) => {
  t.mock.timers.enable({ apis: ['Date', 'setTimeout'], now: Date.parse('2026-12-30T12:00:00Z') });
  const powerups = await import('@/data/learning/powerups');
  await powerups.resetPowerups();

  assert.equal(await powerups.grantPowerup('gift', 'first', 2, 600), true);
  await powerups.grantPowerup('gift', 'second', 1.5, 900);
  assert.equal(powerups.activeBoostNow(), null, 'nothing runs before the learner starts it');
  assert.equal(timed(powerups).length, 2, 'both wait');

  const first = timed(powerups).find((item) => item.multiplier === 2);
  await powerups.activatePowerup(first.id);
  assert.equal(powerups.activeBoostNow().multiplier, 2);
  assert.equal(timed(powerups).length, 1);
  await assert.rejects(powerups.activatePowerup(timed(powerups)[0].id), 'one at a time');

  t.mock.timers.tick(600 * 1000 + 300);
  await new Promise((resolve) => setImmediate(resolve));
  assert.equal(powerups.activeBoostNow(), null, 'it ends, and the next one does not start by itself');
  assert.equal(timed(powerups).length, 1, 'the next one still waits');
});

test('a waiting timed boost is not spent by a lesson; a running one counts', async (t) => {
  t.mock.timers.enable({ apis: ['Date', 'setTimeout'], now: Date.parse('2026-12-30T12:00:00Z') });
  const powerups = await import('@/data/learning/powerups');
  await powerups.resetPowerups();
  await powerups.grantPowerup('achievement', 'level', 3, 900);
  assert.equal(await powerups.consumePowerup(), null);
  await powerups.activatePowerup(timed(powerups)[0].id);
  assert.equal((await powerups.consumePowerup()).multiplier, 3);
});

// Gifting (owner, 2026-10-31): the boost that is running can be given too.
test('the running boost can be taken to gift; the time left travels, and it waits again if the gift fails', async (t) => {
  t.mock.timers.enable({ apis: ['Date', 'setTimeout'], now: Date.parse('2026-10-31T12:00:00Z') });
  const powerups = await import('@/data/learning/powerups');
  await powerups.resetPowerups();

  await powerups.grantPowerup('achievement', 'level-a', 3, 900);
  await powerups.activatePowerup(timed(powerups)[0].id);
  t.mock.timers.tick(300 * 1000);
  const taken = await powerups.takeRunningBoost();
  assert.equal(taken.kind, 'timed');
  assert.equal(taken.multiplier, 3);
  assert.equal(taken.durationSeconds, 600, 'only the time left is given');
  assert.equal(powerups.activeBoostNow(), null, 'it stops for the sender');

  await powerups.returnPowerup(taken);
  assert.equal(timed(powerups)[0].durationSeconds, 600, 'a gift that could not be sent is not lost');
  await powerups.activatePowerup(timed(powerups)[0].id);
  t.mock.timers.tick((600 - 30) * 1000);
  assert.equal(await powerups.takeRunningBoost(), null, 'under a minute left is not worth gifting');
});
