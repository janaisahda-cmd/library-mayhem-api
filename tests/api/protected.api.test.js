'use strict';

const request = require('supertest');
const app = require('../../src/app');

describe('protected routes without token', () => {
  test('GET /users is 401', async () => {
    const res = await request(app).get('/api/v1/users');
    expect([401, 403]).toContain(res.status);
  });

  test('GET /question-sets is 401', async () => {
    const res = await request(app).get('/api/v1/question-sets');
    expect([401, 403]).toContain(res.status);
  });

  test('POST /sessions is 401', async () => {
    const res = await request(app)
      .post('/api/v1/sessions')
      .send({ question_set_id: 1 });
    expect([401, 403]).toContain(res.status);
  });
});
