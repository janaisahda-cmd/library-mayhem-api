'use strict';

jest.mock('../../src/config/env', () => ({
  JWT_SECRET: 'unit-test-secret-key',
  JWT_EXPIRES_IN: '1h',
}));

const token = require('../../src/security/token');

describe('token', () => {
  test('sign and verify roundtrip', () => {
    const signed = token.sign({ user_id: 7, role: 'PLAYER' });
    const jwtString = typeof signed === 'string' ? signed : signed.token;
    expect(typeof jwtString).toBe('string');
    const payload = token.verify(jwtString);
    expect(payload.user_id).toBe(7);
  });

  test('verify rejects garbage', () => {
    expect(() => token.verify('not-a-jwt')).toThrow();
  });
});