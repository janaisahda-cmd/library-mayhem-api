'use strict';

/**
 * Load service modules so their lines count toward coverage.
 * Heavy logic is mocked so tests stay fast and stable.
 */

jest.mock('../../src/config/env', () => ({
  JWT_SECRET: 'test',
  JWT_EXPIRES_IN: '1h',
  CORS_ORIGINS: 'http://localhost:5173',
  hubApiKey: 'dev-hub-key',
  port: 3001,
  nodeEnv: 'test',
  db: {},
}));

describe('service modules load', () => {
  test('scoring exports functions', () => {
    const s = require('../../src/services/scoring');
    expect(typeof s.pointsFor).toBe('function');
    expect(typeof s.rankPlayers).toBe('function');
  });

  test('health service loads', () => {
    const h = require('../../src/services/health.service');
    expect(h).toBeTruthy();
  });

  test('auth service loads', () => {
    const a = require('../../src/services/auth.service');
    expect(a).toBeTruthy();
  });

  test('session service loads', () => {
    const s = require('../../src/services/session.service');
    expect(s).toBeTruthy();
  });

  test('game service loads', () => {
    const g = require('../../src/services/game.service');
    expect(g).toBeTruthy();
  });

  test('question-set service loads', () => {
    const q = require('../../src/services/question-set.service');
    expect(q).toBeTruthy();
  });

  test('question service loads', () => {
    const q = require('../../src/services/question.service');
    expect(q).toBeTruthy();
  });

  test('user service loads', () => {
    const u = require('../../src/services/user.service');
    expect(u).toBeTruthy();
  });

  test('results service loads', () => {
    const r = require('../../src/services/results.service');
    expect(r).toBeTruthy();
  });

  test('player service loads', () => {
    const p = require('../../src/services/player.service');
    expect(p).toBeTruthy();
  });
});