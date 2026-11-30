'use strict';

jest.mock('../../src/config/env', () => ({
  CORS_ORIGINS: 'http://localhost:5173',
  JWT_SECRET: 'test-secret',
  JWT_EXPIRES_IN: '1h',
  hubApiKey: 'dev-hub-key',
  port: 3001,
  nodeEnv: 'test',
  db: {},
}));

const env = require('../../src/config/env');

describe('env mock', () => {
  test('mocked CORS_ORIGINS', () => {
    expect(env.CORS_ORIGINS).toBe('http://localhost:5173');
  });

  test('mocked JWT_SECRET', () => {
    expect(env.JWT_SECRET).toBe('test-secret');
  });
});