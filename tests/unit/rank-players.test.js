'use strict';

const { rankPlayers } = require('../../src/services/scoring');

describe('rankPlayers more cases', () => {
  test('empty list is empty', () => {
    expect(rankPlayers([])).toEqual([]);
  });

  test('single player is rank 1', () => {
    const r = rankPlayers([{ nickname: 'Solo', score: 3 }]);
    expect(r[0].rank).toBe(1);
  });

  test('lower score ranks after', () => {
    const r = rankPlayers([
      { nickname: 'Low', score: 1 },
      { nickname: 'High', score: 5 },
    ]);
    expect(r[0].nickname).toBe('High');
    expect(r[0].rank).toBe(1);
    expect(r[1].rank).toBe(2);
  });

  test('equal scores get same rank style (dense or competition)', () => {
    const r = rankPlayers([
      { nickname: 'A', score: 5 },
      { nickname: 'B', score: 5 },
      { nickname: 'C', score: 3 },
    ]);
    expect(r[0].rank).toBe(1);
    expect(r[1].rank).toBe(1);
  });
});