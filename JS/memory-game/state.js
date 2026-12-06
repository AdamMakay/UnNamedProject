// Pure game logic for the Pi Memory Challenge.
// This file does not touch the page, so the rules can be tested on their own.

export const GAME_STATUS = {
  IDLE: "idle",
  SHOWING: "showing",
  INPUT: "input",
  LEVEL_COMPLETE: "levelComplete",
  OVER: "over",
};

// Each difficulty changes how many digits you start with, how fast they are shown,
// how much time you get per digit and how much your points are worth.
export const DIFFICULTIES = {
  easy: { label: "Easy", startLength: 3, showSpeed: 900, timePerDigit: 2500, multiplier: 1 },
  normal: { label: "Normal", startLength: 4, showSpeed: 650, timePerDigit: 1800, multiplier: 1.5 },
  hard: { label: "Hard", startLength: 5, showSpeed: 420, timePerDigit: 1200, multiplier: 2 },
};

export const createGame = (difficulty = "normal") => ({
  difficulty,
  settings: DIFFICULTIES[difficulty] ?? DIFFICULTIES.normal,
  status: GAME_STATUS.IDLE,
  level: 0,
  sequence: "",
  position: 1,
  inputIndex: 0,
  typed: "",
  score: 0,
  lastPoints: 0,
});

// How many digits the player has to remember on a given level.
export const getSequenceLength = (game, level) => game.settings.startLength + level - 1;

export const startLevel = (game, sequence, position) => {
  game.level++;
  game.sequence = sequence;
  game.position = position;
  game.inputIndex = 0;
  game.typed = "";
  game.status = GAME_STATUS.SHOWING;
  return game;
};

export const startInput = (game) => {
  game.status = GAME_STATUS.INPUT;
  return game;
};

// Checks one digit typed by the player.
// Returns "ignored", "correct", "wrong" or "levelComplete".
export const checkDigit = (game, digit) => {
  if (game.status !== GAME_STATUS.INPUT) return "ignored";

  game.typed += digit;
  if (game.sequence[game.inputIndex] !== digit) {
    game.status = GAME_STATUS.OVER;
    return "wrong";
  }

  game.inputIndex++;
  if (game.inputIndex === game.sequence.length) {
    game.status = GAME_STATUS.LEVEL_COMPLETE;
    return "levelComplete";
  }
  return "correct";
};

// Points for a completed level: 10 per digit, plus a bonus for the time left.
// timeLeftRatio is a number between 0 (no time left) and 1 (instant answer).
export const calculateLevelPoints = (length, timeLeftRatio, multiplier = 1) => {
  const basePoints = length * 10;
  const timeBonus = length * 5 * timeLeftRatio;
  return Math.round((basePoints + timeBonus) * multiplier);
};

export const addLevelPoints = (game, timeLeftRatio) => {
  game.lastPoints = calculateLevelPoints(game.sequence.length, timeLeftRatio, game.settings.multiplier);
  game.score += game.lastPoints;
  return game.lastPoints;
};

export const endGame = (game) => {
  game.status = GAME_STATUS.OVER;
  return game;
};
