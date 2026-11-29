'use strict';

const { body, param, query } = require('express-validator');

const codeParam = param('code')
  .matches(/^[1-9][0-9]{5}$/)
  .withMessage('the join code must be six digits');

const createRules = [
  body('question_set_id')
    .exists()
    .withMessage('question_set_id is required')
    .bail()
    .isInt({ min: 1 })
    .withMessage('question_set_id must be a positive whole number')
    .toInt(),
];

// Send exactly one of: status (start or close the game) or current_position (next question).
const statusRules = [
  codeParam,
  body('status')
    .optional()
    .isIn(['ACTIVE', 'CLOSED'])
    .withMessage('status must be ACTIVE or CLOSED'),
  body('current_position')
    .optional()
    .isInt({ min: 1 })
    .withMessage('current_position must be a positive whole number')
    .toInt(),
  body().custom((value) => {
    const sent = ['status', 'current_position'].filter((key) => value && value[key] !== undefined);
    if (sent.length !== 1) {
      throw new Error('send exactly one of: status, current_position');
    }
    return true;
  }),
];

const joinRules = [
  codeParam,
  body('nickname')
    .exists()
    .withMessage('nickname is required')
    .bail()
    .isString()
    .withMessage('nickname must be text')
    .bail()
    .trim()
    .isLength({ min: 2, max: 24 })
    .withMessage('nickname must be 2 to 24 characters long'),
];

// The answer carries only the ids. Time and points are decided by the server.
const answerRules = [
  codeParam,
  body('question_id')
    .exists()
    .withMessage('question_id is required')
    .bail()
    .isInt({ min: 1 })
    .withMessage('question_id must be a positive whole number')
    .toInt(),
  body('choice_id')
    .exists()
    .withMessage('choice_id is required')
    .bail()
    .isInt({ min: 1 })
    .withMessage('choice_id must be a positive whole number')
    .toInt(),
];

const leaderboardRules = [
  codeParam,
  query('limit')
    .optional()
    .isInt({ min: 1, max: 50 })
    .withMessage('limit must be a whole number from 1 to 50')
    .toInt(),
];

module.exports = {
  codeParam,
  createRules,
  statusRules,
  joinRules,
  answerRules,
  leaderboardRules,
};