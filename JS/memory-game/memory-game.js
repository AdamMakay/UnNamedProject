// Connects the Pi Memory Challenge to the page.
import { GAME_STATUS, createGame, getSequenceLength, startLevel, startInput, checkDigit, endGame } from "./state.js";
import { GAME_MODES, loadPiDigits, getGameSequence } from "./sequence.js";

const modeSelect = document.querySelector("#mg-mode");
const startButton = document.querySelector("#mg-start-button");
const statusText = document.querySelector("#mg-status");
const display = document.querySelector("#mg-display");
const answerInput = document.querySelector("#mg-answer");
const checkButton = document.querySelector("#mg-check-button");
const resultOutput = document.querySelector("#mg-result");

const SHOW_SPEED = 650;

let game = createGame();

modeSelect.innerHTML = Object.entries(GAME_MODES)
  .map(([value, label]) => `<option value="${value}">${label}</option>`)
  .join("");

const wait = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

const showSequence = async () => {
  for (const digit of game.sequence) {
    display.textContent = digit;
    await wait(SHOW_SPEED * 0.75);
    display.textContent = "";
    await wait(SHOW_SPEED * 0.25);
  }
};

const nextLevel = async () => {
  const length = getSequenceLength(game.level + 1);
  const { digits, position } = getGameSequence(modeSelect.value, length);
  startLevel(game, digits, position);

  statusText.textContent = `Level ${game.level}: remember ${digits.length} digits...`;
  answerInput.value = "";
  answerInput.disabled = true;
  checkButton.disabled = true;

  await showSequence();

  startInput(game);
  statusText.textContent = `Level ${game.level}: type the digits!`;
  answerInput.disabled = false;
  checkButton.disabled = false;
  answerInput.focus();
};

const checkAnswer = () => {
  let result = "ignored";
  for (const digit of answerInput.value.replace(/\D/g, "")) {
    result = checkDigit(game, digit);
    if (result === "wrong") break;
  }

  if (result === "levelComplete") {
    resultOutput.textContent = `Correct! Level ${game.level} complete.`;
    nextLevel();
  } else {
    endGame(game);
    resultOutput.textContent = `Game over on level ${game.level}. The digits were ${game.sequence}.`;
    statusText.textContent = "Press Start game to try again.";
    answerInput.disabled = true;
    checkButton.disabled = true;
  }
};

const startGame = async () => {
  startButton.disabled = true;
  statusText.textContent = "Loading the digits of π...";
  try {
    await loadPiDigits();
  } catch (error) {
    statusText.textContent = error.message;
    startButton.disabled = false;
    return;
  }
  game = createGame();
  resultOutput.textContent = "";
  await nextLevel();
  startButton.disabled = false;
};

startButton.addEventListener("click", startGame);
checkButton.addEventListener("click", () => {
  if (game.status === GAME_STATUS.INPUT) checkAnswer();
});
