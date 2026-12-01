'use strict';

jest.mock('../../src/services/session.service', () => ({
  findOrFail: jest.fn(),
}));
jest.mock('../../src/repositories/session.repository', () => ({
  findPlayer: jest.fn(),
  countPlayers: jest.fn(),
  createPlayer: jest.fn(),
}));

const sessionService = require('../../src/services/session.service');
const sessionRepo = require('../../src/repositories/session.repository');
const playerService = require('../../src/services/player.service');

describe('player.service join', () => {
  beforeEach(() => jest.clearAllMocks());

  test('rejoin returns existing seat', async () => {
    sessionService.findOrFail.mockResolvedValue({ session_id: 1, status: 'LOBBY' });
    sessionRepo.findPlayer.mockResolvedValue({ player_id: 7, nickname: 'Sam' });
    const out = await playerService.join('123456', 'Sam', { user_id: 2 });
    expect(out.created).toBe(false);
    expect(out.player.player_id).toBe(7);
  });

  test('cannot join CLOSED', async () => {
    sessionService.findOrFail.mockResolvedValue({ session_id: 1, status: 'CLOSED' });
    sessionRepo.findPlayer.mockResolvedValue(null);
    await expect(
      playerService.join('123456', 'Sam', { user_id: 2 })
    ).rejects.toMatchObject({ status: 409 });
  });
});