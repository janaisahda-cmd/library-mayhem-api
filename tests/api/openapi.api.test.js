'use strict';

const request = require('supertest');
const app = require('../../src/app');

describe('docs routes', () => {
  test('openapi.json is 200', async () => {
    const res = await request(app).get('/api/v1/openapi.json');
    expect(res.status).toBe(200);
    expect(res.body.openapi || res.body.swagger).toBeTruthy();
  });
});