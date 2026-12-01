'use strict';

const request = require('supertest');
const app = require('../../src/app');

describe('auth validation', () => {
  test('register with weak password is 400', async () => {
    const res = await request(app)
      .post('/api/v1/auth/register')
      .send({
        school_id: '2099-9999',
        full_name: 'Test User',
        email: 'weak@example.com',
        password: 'short',
      });
    expect(res.status).toBe(400);
  });

  test('login missing fields is 400', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({});
    expect(res.status).toBe(400);
  });

  test('me without token is 401', async () => {
    const res = await request(app).get('/api/v1/auth/me');
    expect(res.status).toBe(401);
  });

  test('login unknown user is 401', async () => {
    const res = await request(app)
      .post('/api/v1/auth/login')
      .send({ school_id: '0000-0000', password: 'DemoPass123' });
    expect([401, 400]).toContain(res.status);
  });
});