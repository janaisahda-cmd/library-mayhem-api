'use strict';

jest.mock('../../src/repositories/question.repository', () => ({
  findOne: jest.fn(),
  findPage: jest.fn(),
  createWithChoices: jest.fn(),
  update: jest.fn(),
  removeAndRenumber: jest.fn(),
}));
jest.mock('../../src/repositories/question-set.repository', () => ({
  findById: jest.fn(),
  isUsedByGame: jest.fn(),
}));
jest.mock('../../src/services/question-set.service', () => ({
  get: jest.fn(),
}));

const questionRepo = require('../../src/repositories/question.repository');
const setRepo = require('../../src/repositories/question-set.repository');
const setService = require('../../src/services/question-set.service');
const questionService = require('../../src/services/question.service');

describe('question.service', () => {
  beforeEach(() => jest.clearAllMocks());

  test('list checks ownership via set service', async () => {
    setService.get.mockResolvedValue({ set_id: 1, host_id: 1 });
    questionRepo.findPage.mockResolvedValue({ rows: [], count: 0 });
    const out = await questionService.list(1, { page: 1, limit: 10 }, { user_id: 1, role: 'HOST' });
    expect(setService.get).toHaveBeenCalled();
    expect(out).toBeTruthy();
  });

  test('create rejects when not exactly one correct choice', async () => {
    setService.get.mockResolvedValue({ set_id: 1, host_id: 1 });
    setRepo.isUsedByGame.mockResolvedValue(false);
    await expect(
      questionService.create(
        1,
        {
          question_text: 'Q?',
          choices: [
            { text: 'A', is_correct: true },
            { text: 'B', is_correct: true },
          ],
        },
        { user_id: 1, role: 'HOST' }
      )
    ).rejects.toMatchObject({ status: 400 });
  });

  test('create rejects when set in use', async () => {
    setService.get.mockResolvedValue({ set_id: 1, host_id: 1 });
    setRepo.isUsedByGame.mockResolvedValue(true);
    await expect(
      questionService.create(
        1,
        {
          question_text: 'Q?',
          choices: [
            { text: 'A', is_correct: true },
            { text: 'B' },
          ],
        },
        { user_id: 1, role: 'HOST' }
      )
    ).rejects.toMatchObject({ status: 409 });
  });
});