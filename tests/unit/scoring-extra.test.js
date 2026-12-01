'use strict';

const { pointsFor, rankPlayers } = require('../../src/services/scoring');

describe('scoring extra coverage', () => {
  test('several elapsed buckets', () => {
    const q = { time_limit_seconds: 20 };
    for (const ms of [0, 1000, 4000, 8000, 12000, 16000, 19999]) {
      const p = pointsFor(q, true, ms);
      expect(p).toBeGreaterThanOrEqual(1);
      expect(p).toBeLessThanOrEqual(5);
    }
  });

  test('rank order by score then nickname', () => {
    const r = rankPlayers([
      { nickname: 'Zed', score: 1 },
      { nickname: 'Ann', score: 1 },
      { nickname: 'Max', score: 9 },
    ]);
    expect(r[0].nickname).toBe('Max');
  });
});