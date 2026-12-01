'use strict';

jest.mock('../../src/repositories/user.repository', () => ({
  findPage: jest.fn(),
  findById: jest.fn(),
  update: jest.fn(),
  findAll: jest.fn(),
}));

const userRepo = require('../../src/repositories/user.repository');
const userService = require('../../src/services/user.service');

describe('user.service', () => {
  beforeEach(() => jest.clearAllMocks());

  test('list uses findPage', async () => {
    userRepo.findPage.mockResolvedValue({ rows: [{ user_id: 1 }], count: 1 });
    const out = await userService.list({ page: 1, limit: 10 });
    expect(userRepo.findPage).toHaveBeenCalled();
    expect(out).toBeTruthy();
  });

  test('changeRole blocks self', async () => {
    await expect(userService.changeRole(5, 5, 'HOST')).rejects.toMatchObject({
      status: 409,
    });
  });

  test('changeRole 404 when missing', async () => {
    userRepo.findById.mockResolvedValue(null);
    await expect(userService.changeRole(1, 9, 'HOST')).rejects.toMatchObject({
      status: 404,
    });
  });
});