'use strict';

const {
  AppError,
  badRequest,
  notFound,
  conflict,
  forbidden,
  unauthorized,
} = require('../../src/errors/app-error');

describe('app-error helpers', () => {
  test('badRequest is 400', () => {
    const e = badRequest('CODE', 'msg');
    expect(e).toBeInstanceOf(AppError);
    expect(e.status).toBe(400);
    expect(e.code).toBe('CODE');
  });

  test('notFound is 404', () => {
    expect(notFound('X', 'y').status).toBe(404);
  });

  test('conflict is 409', () => {
    expect(conflict('X', 'y').status).toBe(409);
  });

  test('forbidden is 403', () => {
    expect(forbidden('no').status).toBe(403);
  });

  test('unauthorized is 401', () => {
    expect(unauthorized('no', 'AUTH').status).toBe(401);
  });
});
