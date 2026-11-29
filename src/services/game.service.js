'use strict';

const sessionRepository = require('../repositories/session.repository');
const questionRepository = require('../repositories/question.repository');
const answerRepository = require('../repositories/answer.repository');
const sessionService = require('./session.service');
const { pointsFor, rankPlayers } = require('./scoring');
const { AppError, badRequest, conflict } = require('../errors/app-error');
const { constraintOf } = require('../errors/db-errors');

function isHost(session, user) {
  return session.host_id === user.user_id || user.role === 'ADMIN';
}

function assertActive(session) {
  if (session.status !== 'ACTIVE') {
    throw conflict('GAME_NOT_ACTIVE', `This game is ${session.status}, not ACTIVE.`);
  }
}

function notSeated() {
  return new AppError(403, 'NOT_SEATED', 'You have no seat in this game.');
}

// The question the game is on now, with its choices.
function currentQuestionOf(session) {
  return questionRepository.findByPosition(session.set_id, session.current_position);
}

// Only the current question is ever shown: players cannot read ahead.
async function currentQuestion(code, user) {
  const session = await sessionService.findOrFail(code);
  assertActive(session);

  const seat = await sessionRepository.findPlayer(session.session_id, user.user_id);
  if (!seat && !isHost(session, user)) throw notSeated();

  const question = await currentQuestionOf(session);
  if (!question) {
    throw conflict('NO_CURRENT_QUESTION', 'The game has no question right now.');
  }
  const total = await questionRepository.countBySet(session.set_id);
  return { session, question, total };
}

// Checks run in this order: game ACTIVE (409), caller seated (403),
// the current question (409), the choice belongs to it (400), not answered yet (409).
async function submitAnswer(code, { question_id: questionId, choice_id: choiceId }, user) {
  const session = await sessionService.findOrFail(code);
  assertActive(session);

  const player = await sessionRepository.findPlayer(session.session_id, user.user_id);
  if (!player) throw notSeated();

  const question = await currentQuestionOf(session);
  if (!question || question.question_id !== questionId) {
    throw conflict('NOT_CURRENT_QUESTION', 'That is not the question the game is on.');
  }

  const choice = question.choices.find((item) => item.choice_id === choiceId);
  if (!choice) {
    throw badRequest('CHOICE_NOT_IN_QUESTION', 'That choice does not belong to the question.');
  }

  if (await answerRepository.findOne(player.player_id, question.question_id)) {
    throw conflict('ALREADY_ANSWERED', 'You already answered this question.');
  }

  // The server measures the time. The client never sends time or points.
  const startedAt = session.question_started_at ? new Date(session.question_started_at).getTime() : Date.now();
  const elapsedMs = Math.max(Date.now() - startedAt, 0);
  const isCorrect = choice.choice_id === question.correct_choice_id;
  const points = pointsFor(question, isCorrect, elapsedMs);

  // A player is completed when every question of the set has an answer.
  const total = await questionRepository.countBySet(session.set_id);
  const answered = await answerRepository.countByPlayer(player.player_id);
  const completed = answered + 1 >= total;

  try {
    const updated = await answerRepository.record(
      player,
      {
        question_id: question.question_id,
        submitted_choice_id: choice.choice_id,
        is_correct: isCorrect,
        response_time_sec: Math.min(Math.round(elapsedMs / 10) / 100, 999.99),
        stars_earned: points,
      },
      points,
      completed
    );
    return {
      is_correct: isCorrect,
      points,
      late: elapsedMs > question.time_limit_seconds * 1000,
      score: updated.score,
      completed: updated.finished_at !== null,
    };
  } catch (error) {
    if (constraintOf(error) === 'uq_one_answer_per_question') {
      throw conflict('ALREADY_ANSWERED', 'You already answered this question.');
    }
    throw error;
  }
}

async function leaderboard(code, limit = 10) {
  const session = await sessionService.findOrFail(code);
  const players = await sessionRepository.findPlayersBySession(session.session_id);
  const ranked = rankPlayers(
    players.map((player) => ({
      nickname: player.nickname,
      score: player.score,
      completed: player.finished_at !== null,
    }))
  );
  return { rows: ranked.slice(0, limit), total: ranked.length };
}

module.exports = {
  currentQuestion,
  submitAnswer,
  leaderboard,
};