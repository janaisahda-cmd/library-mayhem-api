'use strict';

const password = require('../../src/security/password');

describe('password', () => {
  test('hash and matches', async () => {
    const hash = await password.hash('DemoPass123');
    expect(hash).toMatch(/^\$2[aby]?\$/);
    expect(await password.matches('DemoPass123', hash)).toBe(true);
    expect(await password.matches('wrong', hash)).toBe(false);
  });
});