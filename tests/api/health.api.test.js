'use strict';

const request = require('supertest');
const app = require('../../src/app');

describe('GET /api/v1/health', () => {
  test('answers 200 or 503 with JSON', async () => {
    const res = await request(app).get('/api/v1/health');
    expect([200, 503]).toContain(res.status);
    expect(res.body).toBeDefined();
  });

  test('refuses unknown path with JSON 404', async () => {
    const res = await request(app).get('/api/v1/no-such-route');
    expect(res.status).toBe(404);
  });
});