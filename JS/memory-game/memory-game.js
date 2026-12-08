// Connects the Pi Memory Challenge to the page.
import { GAME_STATUS, DIFFICULTIES, createGame, getSequenceLength, startLevel, startInput, checkDigit, addLevelPoints, endGame } from "./state.js";
import { GAME_MODES, loadPiDigits, getGameSequence } from "./sequence.js";
import { DIGIT_COLORS, createKeypad } from "./keypad.js";
import { playDigit, playLevelComplete, playError, setMuted } from "./game-audio.js";
import { createTimer } from "./timer.js";
import { getHighScores, saveScore, clearHighScores } from "./scores.js";

const modeSelect = document.querySelector("#mg-mode");
const difficultySelect = document.querySelector("#mg-difficulty");
const startButton = document.querySelector("#mg-start-button");
const statusText = document.querySelector("#mg-status");
const display = document.querySelector("#mg-display");
const answerInput = document.querySelector("#mg-answer");
const resultOutput = document.querySelector("#mg-result");
const keypadContainer = document.querySelector("#mg-keypad");
const soundCheckbox = document.querySelector("#mg-sound");
const timerBar = document.querySelector("#mg-timer-bar");
const progressOutput = document.querySelector("#mg-progress");
const levelOutput = document.querySelector("#mg-level");
const scoreOutput = document.querySelector("#mg-score");
const highScoresOutput = document.querySelector("#mg-highscores");
const clearScoresButton = document.querySelector("#mg-clear-scores");

let game = createGame();

modeSelect.innerHTML = Object.entries(GAME_MODES)
  .map(([value, label]) => `<option value="${value}">${label}</option>`)
  .join("");
difficultySelect.innerHTML = Object.entries(DIFFICULTIES)
  .map(([value, settings]) => `<option value="${value}">${settings.label}</option>`)
  .join("");
difficultySelect.value = "normal";

const wait = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds));

const showHighScores = (highlightPlace = null) => {
  const scores = getHighScores(modeSelect.value, difficultySelect.value);
  if (scores.length === 0) {
    highScoresOutput.innerHTML = "<p>No high scores yet for this mode and difficulty.</p>";
    return;
  }
  highScoresOutput.innerHTML = `<ol>${scores.map((entry, index) =>
    `<li class="${index + 1 === highlightPlace ? "mg-new-record" : ""}">${entry.score} points (level ${entry.level}) – ${entry.date}</li>`
  ).join("")}</ol>`;
};

// One dot for every digit of the level; typed digits are filled in with their color.
const updateProgress = () => {
  progressOutput.innerHTML = [...game.sequence].map((digit, index) => {
    if (index < game.inputIndex) return `<span class="mg-dot mg-dot-done" style="--dot-color:${DIGIT_COLORS[Number(digit)]}"></span>`;
    if (index === game.inputIndex && game.status === GAME_STATUS.INPUT) return `<span class="mg-dot mg-dot-current"></span>`;
    return `<span class="mg-dot"></span>`;
  }).join("");
};

const setInputEnabled = (enabled) => {
  answerInput.disabled = !enabled;
  keypad.setEnabled(enabled);
};

const showSequence = async () => {
  const speed = game.settings.showSpeed;
  for (const digit of game.sequence) {
    display.textContent = digit;
    display.style.color = DIGIT_COLORS[Number(digit)];
    // Restart the pop animation for every new digit.
    display.style.animation = "none";
    void display.offsetHeight;
    display.style.animation = "";
    keypad.flash(digit, "mg-key-active", speed * 0.75);
    playDigit(digit, (speed * 0.75) / 1000);
    await wait(speed * 0.75);
    display.textContent = "";
    await wait(speed * 0.25);
  }
};

const nextLevel = async () => {
  const length = getSequenceLength(game, game.level + 1);
  const { digits, position } = getGameSequence(modeSelect.value, length);
  startLevel(game, digits, position);

  statusText.textContent = `Level ${game.level}: remember ${digits.length} digits...`;
  levelOutput.textContent = `Level ${game.level}`;
  updateProgress();
  answerInput.value = "";
  setInputEnabled(false);

  await showSequence();

  startInput(game);
  statusText.textContent = `Level ${game.level}: type the digits!`;
  setInputEnabled(true);
  display.textContent = "?";
  display.style.color = "";
  updateProgress();
  answerInput.focus();
  timer.start(game.settings.timePerDigit * game.sequence.length);
};

// Every typed digit is checked immediately, so a mistake ends the level at once.
const handleDigit = (digit) => {
  const result = checkDigit(game, digit);
  if (result === "ignored") return;
  keypad.flash(digit, result === "wrong" ? "mg-key-wrong" : "mg-key-active");
  updateProgress();

  if (result === "wrong") {
    timer.stop();
    playError();
    gameOver();
  } else if (result === "levelComplete") {
    const timeLeftRatio = timer.stop();
    const points = addLevelPoints(game, timeLeftRatio);
    scoreOutput.textContent = `Score: ${game.score}`;
    playDigit(digit, 0.15);
    playLevelComplete();
    resultOutput.textContent = `Correct! Level ${game.level} complete: +${points} points.`;
    setInputEnabled(false);
    setTimeout(nextLevel, 700);
  } else {
    playDigit(digit, 0.2);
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
  const place = saveScore(modeSelect.value, game.difficulty, game.score, levelsCompleted);
  const recordText = place === 1 ? "<p class=\"mg-final-score\">🏆 New high score!</p>"
    : place ? `<p>You reached place ${place} on the high score list.</p>` : "";
  resultOutput.innerHTML = `<p><strong>${reason}</strong> Game over on level ${game.level}
    (${levelsCompleted} ${levelsCompleted === 1 ? "level" : "levels"} completed).</p>
    <p class="mg-final-score">Final score: ${game.score}</p>${recordText}${showMistake()}`;
  showHighScores(place);
  statusText.textContent = "Press Start game (or Enter) to try again.";
  setInputEnabled(false);
  setSettingsEnabled(true);
};

// Used by the keypad and the keyboard: adds the digit to the answer box and checks it.
const typeDigit = (digit) => {
  if (game.status !== GAME_STATUS.INPUT) return;
  answerInput.value += digit;
  handleDigit(digit);
};

const keypad = createKeypad(keypadContainer, typeDigit);
const timer = createTimer(timerBar, () => {
  if (game.status !== GAME_STATUS.INPUT) return;
  playError();
  gameOver("Time is up!");
});
keypad.setEnabled(false);

const setSettingsEnabled = (enabled) => {
  modeSelect.disabled = !enabled;
  difficultySelect.disabled = !enabled;
};

const startGame = async () => {
  startButton.disabled = true;
  setSettingsEnabled(false);
  statusText.textContent = "Loading the digits of π...";
  try {
    await loadPiDigits();
  } catch (error) {
    statusText.textContent = error.message;
    startButton.disabled = false;
    setSettingsEnabled(true);
    return;
  }
  game = createGame(difficultySelect.value);
  timer.reset();
  scoreOutput.textContent = "Score: 0";
  resultOutput.textContent = "";
  await nextLevel();
  startButton.disabled = false;
};

startButton.addEventListener("click", startGame);
modeSelect.addEventListener("change", () => showHighScores());
difficultySelect.addEventListener("change", () => showHighScores());
clearScoresButton.addEventListener("click", () => {
  clearHighScores();
  showHighScores();
});
showHighScores();
soundCheckbox.addEventListener("change", () => setMuted(!soundCheckbox.checked));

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
  // Digits typed anywhere on the page count, unless another input field is being used.
  const typingElsewhere = ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement?.tagName);
  if (/^[0-9]$/.test(event.key) && !typingElsewhere) {
    typeDigit(event.key);
    return;
  }
  const gameNotRunning = game.status === GAME_STATUS.IDLE || game.status === GAME_STATUS.OVER;
  if (event.key === "Enter" && gameNotRunning && !startButton.disabled && document.activeElement?.tagName !== "TEXTAREA") {
    startGame();
  }
});
