'use strict';

const { matchedData } = require('express-validator');
const gameService = require('../services/game.service');
const { envelope } = require('../utils/paginate');

// The choices never carry is_correct: players cannot read the answer.
async function question(req, res) {
  const { code } = matchedData(req);
  const current = await gameService.currentQuestion(code, req.user);
  res.status(200).json({
    position: current.session.current_position,
    total_questions: current.total,
    started_at: current.session.question_started_at,
    question: {
      id: current.question.question_id,
      question_text: current.question.question_text,
      time_limit_seconds: current.question.time_limit_seconds,
      choices: current.question.choices.map((choice) => ({
        id: choice.choice_id,
        label: choice.choice_label,
        text: choice.choice_text,
      })),
    },
  });
}

async function answer(req, res) {
  const { code, question_id, choice_id } = matchedData(req);
  const result = await gameService.submitAnswer(code, { question_id, choice_id }, req.user);
  res.status(201).json(result);
}

async function leaderboard(req, res) {
  const { code, limit = 10 } = matchedData(req);
  const { rows, total } = await gameService.leaderboard(code, limit);
  res.status(200).json(envelope(rows, total, { page: 1, limit }));
}

module.exports = {
  question,
  answer,
  leaderboard,
};