'use strict';

jest.mock('../../src/repositories/session.repository', () => ({
  findByCode: jest.fn(),
  findPlayer: jest.fn(),
  update: jest.fn(),
}));
jest.mock('../../src/repositories/question.repository', () => ({
  findByPosition: jest.fn(),
  countBySet: jest.fn(),
}));
jest.mock('../../src/repositories/answer.repository', () => ({
  record: jest.fn(),
  countForPlayer: jest.fn(),
}));
jest.mock('../../src/services/session.service', () => ({
  findOrFail: jest.fn(),
}));
jest.mock('../../src/services/scoring', () => ({
  pointsFor: jest.fn(() => 5),
  rankPlayers: jest.fn((p) => p),
}));

const sessionService = require('../../src/services/session.service');
const sessionRepo = require('../../src/repositories/session.repository');
const questionRepo = require('../../src/repositories/question.repository');
const gameService = require('../../src/services/game.service');

describe('game.service', () => {
  beforeEach(() => jest.clearAllMocks());

  test('currentQuestion rejects when not ACTIVE', async () => {
    sessionService.findOrFail.mockResolvedValue({ status: 'LOBBY', set_id: 1 });
    await expect(
      gameService.currentQuestion('123456', { user_id: 1, role: 'PLAYER' })
    ).rejects.toMatchObject({ status: 409 });
  });

  test('currentQuestion rejects when not seated', async () => {
    sessionService.findOrFail.mockResolvedValue({
      status: 'ACTIVE',
      set_id: 1,
      session_id: 9,
      host_id: 99,
      current_position: 1,
    });
    sessionRepo.findPlayer.mockResolvedValue(null);
    await expect(
      gameService.currentQuestion('123456', { user_id: 1, role: 'PLAYER' })
    ).rejects.toMatchObject({ status: 403 });
  });

  test('currentQuestion returns question for seated player', async () => {
    sessionService.findOrFail.mockResolvedValue({
      status: 'ACTIVE',
      set_id: 1,
      session_id: 9,
      host_id: 99,
      current_position: 1,
      question_started_at: new Date(),
    });
    sessionRepo.findPlayer.mockResolvedValue({ player_id: 3, user_id: 1 });
    questionRepo.findByPosition.mockResolvedValue({
      question_id: 10,
      question_text: 'Q?',
      time_limit_seconds: 20,
      choices: [{ choice_id: 1, choice_label: 'A', choice_text: 'Yes' }],
    });
    questionRepo.countBySet.mockResolvedValue(1);
    const out = await gameService.currentQuestion('123456', { user_id: 1, role: 'PLAYER' });
    expect(out.question.question_id).toBe(10);
    expect(out.total).toBe(1);
  });
});