'use strict';

const MAX_STARS = 5;

// Stars for one answer. The server decides this from the time it measured itself.
// Wrong or late: 0 stars. Correct within the time limit: 5 stars at the start,
// one star less for every fifth of the limit that has passed, never below 1.
function pointsFor(question, isCorrect, elapsedMs) {
  const limitMs = question.time_limit_seconds * 1000;
  if (!isCorrect || elapsedMs > limitMs) return 0;
  const fifthsUsed = Math.floor((Math.max(elapsedMs, 0) / limitMs) * MAX_STARS);
  return Math.max(1, MAX_STARS - fifthsUsed);
}

// Equal scores share a rank: 1, 2, 2, 4 ...
function rankPlayers(players) {
  const sorted = [...players].sort(
    (a, b) => b.score - a.score || a.nickname.localeCompare(b.nickname)
  );
  return sorted.map((player) => ({
    ...player,
    rank: 1 + sorted.filter((other) => other.score > player.score).length,
  }));
}

module.exports = { MAX_STARS, pointsFor, rankPlayers };