'use strict';

const { sequelize, Answer, Player } = require('../models');

function findOne(playerId, questionId) {
  return Answer.findOne({ where: { player_id: playerId, question_id: questionId } });
}

function countByPlayer(playerId) {
  return Answer.count({ where: { player_id: playerId } });
}

// The answer and the new score are saved together or not at all.
// completed = true also stamps finished_at, which is what /results reads.
function record(player, data, points, completed) {
  return sequelize.transaction(async (t) => {
    await Answer.create({ ...data, player_id: player.player_id }, { transaction: t });
    await Player.increment('score', {
      by: points,
      where: { player_id: player.player_id },
      transaction: t,
    });
    if (completed) {
      await Player.update(
        { finished_at: new Date() },
        { where: { player_id: player.player_id }, transaction: t }
      );
    }
    return Player.findByPk(player.player_id, { transaction: t });
  });
}

module.exports = {
  findOne,
  countByPlayer,
  record,
};