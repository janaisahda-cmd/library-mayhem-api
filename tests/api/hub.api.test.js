'use strict';

const request = require('supertest');
const app = require('../../src/app');

describe('hub open endpoints', () => {
  test('GET /api/v1/game-info is 200', async () => {
    const res = await request(app).get('/api/v1/game-info');
    expect(res.status).toBe(200);
    expect(res.body).toBeDefined();
  });

  test('GET /api/v1/results without key is 401', async () => {
    const res = await request(app).get('/api/v1/results');
    expect(res.status).toBe(401);
  });

  test('GET /api/v1/docs is 200', async () => {
    const res = await request(app).get('/api/v1/docs/');
    expect([200, 301, 302]).toContain(res.status);
  });

  test('GET /api/v1/openapi.json has openapi field', async () => {
    const res = await request(app).get('/api/v1/openapi.json');
    expect(res.status).toBe(200);
    expect(res.body.openapi || res.body.info).toBeTruthy();
  });
});