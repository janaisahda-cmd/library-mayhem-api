'use strict';

describe('validators load', () => {
  test('auth validator', () => {
    expect(require('../../src/validators/auth.validator')).toBeTruthy();
  });
  test('session validator', () => {
    expect(require('../../src/validators/session.validator')).toBeTruthy();
  });
  test('question validator', () => {
    expect(require('../../src/validators/question.validator')).toBeTruthy();
  });
  test('question-set validator', () => {
    expect(require('../../src/validators/question-set.validator')).toBeTruthy();
  });
  test('user validator', () => {
    expect(require('../../src/validators/user.validator')).toBeTruthy();
  });
});