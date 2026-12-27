'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const { dateKey, summarize } = require('../dashboard-utils.js');

test('weekly preview includes the last seven local calendar days only', () => {
  const now = new Date(2026, 11, 27, 12);
  const summary = summarize([
    { date: '2026-12-20', minutes: 90 },
    { date: '2026-12-21', minutes: 20 },
    { date: '2026-12-27', minutes: 35 },
  ], [{ done: true }, { done: false }], now);

  assert.equal(summary.weeklyMinutes, 55);
  assert.equal(summary.completedTasks, 1);
  assert.equal(summary.totalTasks, 2);
  assert.deepEqual(summary.days.map(day => day.key), [
    '2026-12-21', '2026-12-22', '2026-12-23', '2026-12-24',
    '2026-12-25', '2026-12-26', '2026-12-27',
  ]);
});

test('study streak continues from yesterday when no session is logged today', () => {
  const now = new Date(2026, 11, 27, 12);
  const summary = summarize([
    { date: '2026-12-25', minutes: 25 },
    { date: '2026-12-26', minutes: 20 },
    { date: '2026-12-20', minutes: 90 },
  ], [], now);

  assert.equal(summary.streak, 2);
  assert.equal(dateKey(new Date(2026, 11, 27, 23)), '2026-12-27');
});

test('study streak starts at zero after a missed day', () => {
  const summary = summarize([{ date: '2026-12-25', minutes: 25 }], [], new Date(2026, 11, 27, 12));
  assert.equal(summary.streak, 0);
});
