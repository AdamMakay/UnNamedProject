import { getNumbersFromInput } from "./input.js";
import { getStatistics, analyzeSequence, getNextNumOfSequence } from "./Math Stuffs/analysis.js";
import { classifyNumbers, convertNumbers, transformNumbers } from "./Math Stuffs/math-tools.js";
import { showList, formatNumber } from "./Math Stuffs/utils.js";
import { getPiSegment, analyzePiDigits, findPiPattern } from "./Math Stuffs/pi-tools.js";
import { playPiDigits, stopPiAudio } from "./audio.js";


// NUMBER LAB QUERRIES
const numberInput = document.querySelector("#number-input");
const analyzeButton = document.querySelector("#analyze-button");
const clearButton = document.querySelector("#clear-button");
const inputMessage = document.querySelector("#input-message");
const statisticsOutput = document.querySelector("#statistics-output");
const sequenceOutput = document.querySelector("#sequence-output");
const sequencePredictionOutput = document.querySelector("#sequence-prediction-output");
const classificationOutput = document.querySelector("#classification-output");
const conversionOutput = document.querySelector("#conversion-output");
const transformationSelect = document.querySelector("#transformation-select");
const transformButton = document.querySelector("#transform-button");
const transformationOutput = document.querySelector("#transformation-output");


let currentNumbers = [];

const analyzeInput = () => {
  const numbers = getNumbersFromInput(numberInput.value);
  if (numbers === null) {
    inputMessage.textContent = "Please enter valid numbers separated by commas, spaces or semicolons.";
    currentNumbers = [];
    return;
  }
  currentNumbers = numbers;
  inputMessage.textContent = "Input accepted.";

  const stats = getStatistics(numbers);
  statisticsOutput.innerHTML = `
    <p>Sum: ${formatNumber(stats.sum)}</p><p>Average: ${formatNumber(stats.average)}</p>
    <p>Median: ${formatNumber(stats.median)}</p><p>Smallest: ${formatNumber(stats.smallest)}</p>
    <p>Largest: ${formatNumber(stats.largest)}</p><p>Range: ${formatNumber(stats.range)}</p>`;

  const sequence = analyzeSequence(numbers);
  sequenceOutput.innerHTML = `<p>Pattern: ${sequence.type}</p>
    <p>First differences: ${sequence.differences.join(", ") || "No differences yet."}</p>
    <p>Second differences: ${sequence.secondDifferences.join(", ") || "No second differences yet."}</p>`;

  const prediction = getNextNumOfSequence(numbers, sequence);
  sequencePredictionOutput.innerHTML = `<p>Possible next number: ${prediction.value === null ? "No prediction" : formatNumber(prediction.value)}</p>
    <p>Detected rule: ${prediction.pattern}</p><p>${prediction.explanation}</p>`;
  classificationOutput.innerHTML = showList(classifyNumbers(numbers));
  conversionOutput.innerHTML = showList(convertNumbers(numbers));
  transformationOutput.textContent = "Choose a transformation and press Transform.";
};


analyzeButton.addEventListener("click", analyzeInput);
transformButton.addEventListener("click", () => {
  if (currentNumbers.length === 0) {
    transformationOutput.textContent = "Analyze a sequence first.";
    return;
  }
  const transformed = transformNumbers(currentNumbers, transformationSelect.value);
  transformationOutput.textContent = transformed.join(", ");
});
clearButton.addEventListener("click", () => {
  numberInput.value = "";
  inputMessage.textContent = "";
  currentNumbers = [];
  statisticsOutput.textContent = "Enter numbers to see statistics.";
  sequenceOutput.textContent = "Your sequence will be analyzed here.";
  sequencePredictionOutput.textContent = "Prediction will appear here.";
  classificationOutput.textContent = "";
  conversionOutput.textContent = "";
  transformationOutput.textContent = "";
});


// PI EXPLORER QUERRIES
const piStartInput = document.querySelector("#pi-start");
const piEndInput = document.querySelector("#pi-end");
const piSelectButton = document.querySelector("#pi-select-button");
const piRandomButton = document.querySelector("#pi-random-button");
const piMessage = document.querySelector("#pi-message");
const piSegmentOutput = document.querySelector("#pi-segment-output");
const piAnalysisOutput = document.querySelector("#pi-analysis-output");
const piPatternInput = document.querySelector("#pi-pattern-input");
const piSearchButton = document.querySelector("#pi-search-button");
const piSearchOutput = document.querySelector("#pi-search-output");
const piCopyButton = document.querySelector("#pi-copy-button");
const digitColorControls = document.querySelector("#digit-color-controls");
const piSpeedInput = document.querySelector("#pi-speed");
const piPlayButton = document.querySelector("#pi-play-button");
const piStopButton = document.querySelector("#pi-stop-button");
const piAudioMessage = document.querySelector("#pi-audio-message");
let piDigits = "";
let selectedPiDigits = "";
const digitColors = ["#4d96ff", "#ff5b5b", "#49c878", "#ffd34d", "#b57bff", "#ff9b43", "#45d5e8", "#ff78c4", "#d8d8d8", "#888888"];

const createColorControls = () => {
  digitColorControls.innerHTML = digitColors.map((color, digit) =>
    `<label>Digit ${digit} <input type="color" data-digit="${digit}" value="${color}"></label>`
  ).join("");
};
createColorControls();


const showColoredPiSegment = () => {
  piSegmentOutput.innerHTML = [...selectedPiDigits].map((digit) =>
    `<span style="color:${digitColors[Number(digit)]}">${digit}</span>`
  ).join("");
};


const showPiSegment = (start, end) => {
  if (!piDigits) {
    piMessage.textContent = "The digit file hasn't loaded yet. Please wait or refresh.";
    return;
  }
  if (!Number.isInteger(start) || !Number.isInteger(end) || start < 1 || end < start || end > piDigits.length) {
    piMessage.textContent = `Enter positions between 1 and ${piDigits.length}, with the ending position after the start.`;
    return;
  }
  selectedPiDigits = getPiSegment(piDigits, start, end);
  piMessage.textContent = `Showing positions ${start}–${end} (${selectedPiDigits.length} digits).`;
  showColoredPiSegment();
  const analysis = analyzePiDigits(selectedPiDigits);
  piAnalysisOutput.innerHTML = `<p>Digit count: ${analysis.total}</p><p>Digit sum: ${analysis.digitSum}</p>
    <p>Even digits: ${analysis.evenCount}</p><p>Odd digits: ${analysis.oddCount}</p>
    <p>Prime digits (2, 3, 5, 7): ${analysis.primeDigitCount}</p><p>Most frequent digit(s): ${analysis.mostFrequent.join(", ")}</p>
    <p>Counts 0–9: ${analysis.counts.join(", ")}</p>`;
};


fetch("data/pi-first-million-digits.txt")
  .then((response) => {
    if (!response.ok) throw new Error("Digit file could not be loaded.");
    return response.text();
  })
  .then((text) => {
    piDigits = text.replace(/\s/g, "");
    piMessage.textContent = `Loaded ${piDigits.length.toLocaleString()} digits of π.`;
    showPiSegment(1, 100);
  })
  .catch((error) => {
    piMessage.textContent = `${error.message} Run the project using Live Server or a local server.`;
  });

piSelectButton.addEventListener("click", () => showPiSegment(Number(piStartInput.value), Number(piEndInput.value)));
piRandomButton.addEventListener("click", () => {
  if (!piDigits) return;
  const segmentLength = Math.min(100, piDigits.length);
  const start = Math.floor(Math.random() * (piDigits.length - segmentLength + 1)) + 1;
  piStartInput.value = start;
  piEndInput.value = start + segmentLength - 1;
  showPiSegment(Number(piStartInput.value), Number(piEndInput.value));
});

digitColorControls.addEventListener("input", (event) => {
  const colorInput = event.target;
  if (colorInput.matches("input[type='color']")) {
    const digit = Number(colorInput.dataset.digit);
    digitColors[digit] = colorInput.value;
    showColoredPiSegment();
  }
});

piSearchButton.addEventListener("click", () => {
  const pattern = piPatternInput.value.trim();
  if (!piDigits) {
    piSearchOutput.textContent = "The digit file is still loading.";
eturn;
  }
  if (!/^\d+$/.test(pattern)) {
    piSearchOutput.textContent = "Enter a pattern containing digits only.";
    return;
  }
  const positions = findPiPattern(piDigits, pattern);
  piSearchOutput.textContent = positions.length === 0 ? "Pattern not found in the loaded digits." :
    `Found ${positions.length} time(s). First positions: ${positions.slice(0, 20).join(", ")}${positions.length > 20 ? " ..." : ""}`;
});
piCopyButton.addEventListener("click", async () => {
  if (!selectedPiDigits) {
    piMessage.textContent = "Select a segment first.";
eturn;
  }
  try {
    await navigator.clipboard.writeText(selectedPiDigits);
    piMessage.textContent = "Selected digits copied to clipboard.";
  } catch {
    piMessage.textContent = "Clipboard access was blocked by the browser.";
  }
});
piPlayButton.addEventListener("click", () => {
  if (!selectedPiDigits) {
    piAudioMessage.textContent = "Select a digit segment first.";
eturn;
  }
  const speed = Math.max(80, Math.min(1000, Number(piSpeedInput.value) || 180));
  piAudioMessage.textContent = "Playing digits as tones...";
  playPiDigits(selectedPiDigits, speed, () => { piAudioMessage.textContent = "Playback finished."; });
});
piStopButton.addEventListener("click", () => {
  stopPiAudio();
  piAudioMessage.textContent = "Playback stopped.";
});
