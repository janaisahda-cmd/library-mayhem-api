'use strict';

const path = require('path');
let envelope;
try {
  ({ envelope } = require('../../src/utils/paginate'));
} catch (e) {
  ({ envelope } = require('../../src/utils/envelope'));
}

describe('envelope', () => {
  test('builds data and meta', () => {
    const out = envelope([{ id: 1 }], 10, { page: 1, limit: 5 });
    expect(out.data).toHaveLength(1);
    expect(out.meta).toMatchObject({ page: 1, limit: 5, total: 10 });
    expect(out.meta.pages).toBe(2);
  });

  test('empty list still has meta', () => {
    const out = envelope([], 0, { page: 1, limit: 10 });
    expect(out.data).toEqual([]);
    expect(out.meta.total).toBe(0);
  });
});