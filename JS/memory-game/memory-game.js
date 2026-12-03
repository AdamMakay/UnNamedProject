// Connects the Pi Memory Challenge to the page.
import { GAME_STATUS, createGame, getSequenceLength, startLevel, startInput, checkDigit, endGame } from "./state.js";
import { GAME_MODES, loadPiDigits, getGameSequence } from "./sequence.js";

const modeSelect = document.querySelector("#mg-mode");
const startButton = document.querySelector("#mg-start-button");
const statusText = document.querySelector("#mg-status");
const display = document.querySelector("#mg-display");
const answerInput = document.querySelector("#mg-answer");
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

  await showSequence();

  startInput(game);
  statusText.textContent = `Level ${game.level}: type the digits!`;
  answerInput.disabled = false;
  answerInput.focus();
};

// Every typed digit is checked immediately, so a mistake ends the level at once.
const handleDigit = (digit) => {
  const result = checkDigit(game, digit);
  if (result === "ignored") return;

  if (result === "wrong") {
    gameOver();
  } else if (result === "levelComplete") {
    resultOutput.textContent = `Correct! Level ${game.level} complete.`;
    answerInput.disabled = true;
    setTimeout(nextLevel, 700);
  }
};

// Shows the correct digits and marks the first mistake.
const showMistake = () => {
  const correctDigits = [...game.sequence]
    .map((digit, index) => {
      if (index < game.inputIndex) return `<span class="mg-digit-ok">${digit}</span>`;
      if (index === game.inputIndex) return `<span class="mg-digit-missed">${digit}</span>`;
      return `<span class="mg-digit-rest">${digit}</span>`;
    })
    .join("");
  const typedDigits = game.typed || "(nothing)";
  return `<p>Correct digits: ${correctDigits}</p>
    <p>You typed: ${typedDigits}</p>
    <p>These digits start at position ${game.position.toLocaleString()} after the decimal point.</p>`;
};

const gameOver = (reason = "Wrong digit!") => {
  endGame(game);
  const levelsCompleted = game.level - 1;
  resultOutput.innerHTML = `<p><strong>${reason}</strong> Game over on level ${game.level}
    (${levelsCompleted} ${levelsCompleted === 1 ? "level" : "levels"} completed).</p>${showMistake()}`;
  statusText.textContent = "Press Start game (or Enter) to try again.";
  answerInput.disabled = true;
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

answerInput.addEventListener("input", () => {
  const typedDigits = answerInput.value.replace(/\D/g, "");
  answerInput.value = typedDigits;
  const newDigits = typedDigits.slice(game.typed.length);
  for (const digit of newDigits) {
    handleDigit(digit);
    if (game.status !== GAME_STATUS.INPUT) break;
  }
});

document.addEventListener("keydown", (event) => {
  const gameNotRunning = game.status === GAME_STATUS.IDLE || game.status === GAME_STATUS.OVER;
  if (event.key === "Enter" && gameNotRunning && !startButton.disabled && document.activeElement?.tagName !== "TEXTAREA") {
    startGame();
  }
});
