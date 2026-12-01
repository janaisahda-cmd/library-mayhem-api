'use strict';

jest.mock('../../src/repositories/question-set.repository', () => ({
  findById: jest.fn(),
  findPage: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  remove: jest.fn(),
  isUsedByGame: jest.fn(),
}));

const repo = require('../../src/repositories/question-set.repository');
const service = require('../../src/services/question-set.service');

describe('question-set.service', () => {
  beforeEach(() => jest.clearAllMocks());

  test('get 404 when missing', async () => {
    repo.findById.mockResolvedValue(null);
    await expect(service.get(999, { user_id: 1, role: 'HOST' })).rejects.toMatchObject({
      status: 404,
    });
  });

  test('get 403 when not owner', async () => {
    repo.findById.mockResolvedValue({ set_id: 1, host_id: 9, title: 'X' });
    await expect(service.get(1, { user_id: 1, role: 'HOST' })).rejects.toMatchObject({
      status: 403,
    });
  });

  test('get ok for owner', async () => {
    repo.findById.mockResolvedValue({ set_id: 1, host_id: 1, title: 'X' });
    const out = await service.get(1, { user_id: 1, role: 'HOST' });
    expect(out.set_id).toBe(1);
  });

  test('get ok for admin', async () => {
    repo.findById.mockResolvedValue({ set_id: 1, host_id: 9, title: 'X' });
    const out = await service.get(1, { user_id: 1, role: 'ADMIN' });
    expect(out.set_id).toBe(1);
  });
});