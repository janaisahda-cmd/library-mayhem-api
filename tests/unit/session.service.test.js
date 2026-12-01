'use strict';

jest.mock('../../src/repositories/session.repository', () => ({
  findByCode: jest.fn(),
  create: jest.fn(),
  update: jest.fn(),
  findPlayer: jest.fn(),
  countPlayers: jest.fn(),
  createPlayer: jest.fn(),
}));
jest.mock('../../src/repositories/question-set.repository', () => ({
  findById: jest.fn(),
  isUsedByGame: jest.fn(),
}));
jest.mock('../../src/repositories/question.repository', () => ({
  countBySet: jest.fn(),
  findByPosition: jest.fn(),
}));

const sessionRepo = require('../../src/repositories/session.repository');
const questionSetRepo = require('../../src/repositories/question-set.repository');
const questionRepo = require('../../src/repositories/question.repository');
const sessionService = require('../../src/services/session.service');

describe('session.service', () => {
  beforeEach(() => jest.clearAllMocks());

  test('get throws when code unknown', async () => {
    sessionRepo.findByCode.mockResolvedValue(null);
    await expect(sessionService.get('000000')).rejects.toMatchObject({ status: 404 });
  });

  test('get returns session', async () => {
    sessionRepo.findByCode.mockResolvedValue({ session_id: 1, session_code: '123456', status: 'LOBBY' });
    const s = await sessionService.get('123456');
    expect(s.session_code).toBe('123456');
  });

  test('create rejects missing question set', async () => {
    questionSetRepo.findById.mockResolvedValue(null);
    await expect(
      sessionService.create(99, { user_id: 1, role: 'HOST' })
    ).rejects.toMatchObject({ status: 404 });
  });

  test('create rejects when not owner', async () => {
    questionSetRepo.findById.mockResolvedValue({ set_id: 1, host_id: 9 });
    await expect(
      sessionService.create(1, { user_id: 1, role: 'HOST' })
    ).rejects.toMatchObject({ status: 403 });
  });

  test('changeStatus LOBBY to ACTIVE needs questions', async () => {
    sessionRepo.findByCode.mockResolvedValue({
      session_id: 1,
      session_code: '123456',
      status: 'LOBBY',
      host_id: 1,
      set_id: 5,
    });
    questionRepo.countBySet.mockResolvedValue(0);
    await expect(
      sessionService.changeStatus('123456', { status: 'ACTIVE' }, { user_id: 1, role: 'HOST' })
    ).rejects.toMatchObject({ status: 409 });
  });

  test('changeStatus LOBBY to ACTIVE succeeds with questions', async () => {
    const session = {
      session_id: 1,
      session_code: '123456',
      status: 'LOBBY',
      host_id: 1,
      set_id: 5,
    };
    sessionRepo.findByCode.mockResolvedValue(session);
    questionRepo.countBySet.mockResolvedValue(2);
    sessionRepo.update.mockImplementation(async (s, changes) => ({ ...s, ...changes }));
    const out = await sessionService.changeStatus(
      '123456',
      { status: 'ACTIVE' },
      { user_id: 1, role: 'HOST' }
    );
    expect(out.status).toBe('ACTIVE');
    expect(out.current_position).toBe(1);
  });
});