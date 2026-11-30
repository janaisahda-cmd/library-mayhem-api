'use strict';

const { pointsFor } = require('../../src/services/scoring');

describe('pointsFor edge cases', () => {
  const q = { time_limit_seconds: 10 };

  test('correct at start of window is max stars', () => {
    expect(pointsFor(q, true, 0)).toBe(5);
  });

  test('correct near end still at least 1 star if within limit', () => {
    const p = pointsFor(q, true, 9000);
    expect(p).toBeGreaterThanOrEqual(1);
    expect(p).toBeLessThanOrEqual(5);
  });

  test('late answer is 0', () => {
    expect(pointsFor(q, true, 15_000)).toBe(0);
  });

  test('wrong always 0', () => {
    expect(pointsFor(q, false, 100)).toBe(0);
  });
});