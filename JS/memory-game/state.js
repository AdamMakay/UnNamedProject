// Pure game logic for the Pi Memory Challenge.
// This file does not touch the page, so the rules can be tested on their own.

export const GAME_STATUS = {
  IDLE: "idle",
  SHOWING: "showing",
  INPUT: "input",
  LEVEL_COMPLETE: "levelComplete",
  OVER: "over",
};

export const START_LENGTH = 4;

export const createGame = () => ({
  status: GAME_STATUS.IDLE,
  level: 0,
  sequence: "",
  position: 1,
  inputIndex: 0,
  typed: "",
});

// How many digits the player has to remember on a given level.
export const getSequenceLength = (level) => START_LENGTH + level - 1;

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

export const endGame = (game) => {
  game.status = GAME_STATUS.OVER;
  return game;
};
