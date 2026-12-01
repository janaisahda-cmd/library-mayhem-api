'use strict';

const results = require('../../src/services/results.service');

describe('results.service rankPlayers', () => {
  test('exports listFinishedGames and rankPlayers', () => {
    expect(typeof results.listFinishedGames).toBe('function');
    expect(typeof results.rankPlayers).toBe('function');
  });

  test('rankPlayers marks incomplete with null rank', () => {
    const ranked = results.rankPlayers([
      { nickname: 'Done', score: 10, completed: true },
      { nickname: 'Quit', score: 99, completed: false },
    ]);
    const done = ranked.find((p) => p.nickname === 'Done');
    const quit = ranked.find((p) => p.nickname === 'Quit');
    expect(done.rank).toBe(1);
    expect(quit.rank).toBeNull();
  });
});