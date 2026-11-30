'use strict';

const { pointsFor, rankPlayers } = require('../../src/services/scoring');

describe('pointsFor', () => {
  const question = { time_limit_seconds: 20 };

  test('correct and immediate gets 5 stars', () => {
    expect(pointsFor(question, true, 0)).toBe(5);
  });

  test('wrong answer gets 0 stars', () => {
    expect(pointsFor(question, false, 0)).toBe(0);
  });

  test('correct but after time limit gets 0', () => {
    expect(pointsFor(question, true, 25_000)).toBe(0);
  });
});

describe('rankPlayers', () => {
  test('higher score ranks first; ties share logic is consistent', () => {
    const ranked = rankPlayers([
      { nickname: 'A', score: 10 },
      { nickname: 'B', score: 20 },
      { nickname: 'C', score: 20 },
    ]);
    expect(ranked[0].nickname).toBe('B');
    expect(ranked[0].rank).toBe(1);
  });
});