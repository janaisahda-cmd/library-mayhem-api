'use strict';

describe('middleware modules load', () => {
  test('current-user loads', () => {
    expect(require('../../src/middlewares/current-user')).toBeTruthy();
  });
  test('require-user loads', () => {
    expect(require('../../src/middlewares/require-user')).toBeTruthy();
  });
  test('validate loads', () => {
    expect(require('../../src/middlewares/validate')).toBeTruthy();
  });
  test('error-handler loads', () => {
    expect(require('../../src/middlewares/error-handler')).toBeTruthy();
  });
  test('not-found loads', () => {
    expect(require('../../src/middlewares/not-found')).toBeTruthy();
  });
});