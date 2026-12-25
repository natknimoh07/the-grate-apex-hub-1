// Moving special days (data/holidays.ts) for the seasonal theme achievements.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

const { easterSunday, EASTER_DAYS, EID_AL_FITR_DAYS, EID_AL_ADHA_DAYS, SPECIAL_DAYS, studiedOnSpecialDay } = await import('@/data/holidays');
const { THEME_CATALOG, themeLock, themeLockText } = await import('@/data/theme-catalog');

describe('special days', () => {
  it('finds Easter Sunday', () => {
    assert.equal(easterSunday(2024), '2024-03-31');
    assert.equal(easterSunday(2025), '2025-04-20');
    assert.equal(easterSunday(2026), '2026-04-05');
    assert.equal(easterSunday(2027), '2027-03-28');
    assert.ok(EASTER_DAYS.has('2026-04-05'));
  });
  it('accepts the day either side of each Eid (moon sighting)', () => {
    for (const day of ['2026-03-19', '2026-03-20', '2026-03-21']) assert.ok(EID_AL_FITR_DAYS.has(day), day);
    for (const day of ['2026-05-26', '2026-05-27', '2026-05-28']) assert.ok(EID_AL_ADHA_DAYS.has(day), day);
    assert.ok(!EID_AL_FITR_DAYS.has('2026-03-23'));
  });
});

describe('special-day themes are kept once unlocked (owner, 2026-12-25)', () => {
  const at = (y, m, d, h = 9) => new Date(y, m - 1, d, h).getTime();
  const themes = THEME_CATALOG.filter((entry) => SPECIAL_DAYS[entry.ach]);
  const DAYS = { xmas: at(2026, 12, 25), val: at(2027, 2, 14), ny: at(2027, 1, 1), gh: at(2027, 3, 6), easter: at(2027, 3, 28), eidfitr: at(2027, 3, 10), eidadha: at(2027, 5, 16) };
  const lockWith = (entry, times, levels = {}) => themeLock(entry, { xp: 0, achievementLevels: levels, isAdmin: false, studiedOn: (id) => studiedOnSpecialDay(id, times) });

  it('covers all seven', () => {
    assert.deepEqual(themes.map((entry) => entry.ach).sort(), Object.keys(DAYS).sort());
  });
  it('one study on the day opens the theme, whenever that was', () => {
    for (const entry of themes) {
      assert.equal(lockWith(entry, [at(2026, 8, 3), DAYS[entry.ach]]).unlocked, true, entry.name);
      assert.equal(lockWith(entry, [at(2026, 8, 3)]).unlocked, false, entry.name);
    }
    assert.equal(studiedOnSpecialDay('xmas', [at(2024, 12, 25, 23)]), true);
    assert.equal(studiedOnSpecialDay('xmas', [at(2026, 12, 24), at(2026, 12, 26), 0]), false);
  });
  it('the achievement saved on the account is enough on its own', () => {
    for (const entry of themes) assert.equal(lockWith(entry, [], { [entry.ach]: 1 }).unlocked, true, entry.name);
  });
  it('says what to do', () => {
    const lock = lockWith(themes.find((entry) => entry.id === 'eidfitr'), []);
    assert.equal(themeLockText(lock), 'Study on Eid al-Fitr to unlock it and keep it.');
  });
});
