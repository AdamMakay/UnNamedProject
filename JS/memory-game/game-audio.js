// Sounds for the memory game. Uses the same digit notes as the Pi Explorer,
// so every digit always sounds the same and the player can remember by ear too.

const DIGIT_FREQUENCIES = [220, 246.94, 261.63, 293.66, 329.63, 349.23, 392, 440, 493.88, 523.25];

let audioContext = null;
let muted = false;

const getContext = () => {
  if (!audioContext) audioContext = new (window.AudioContext || window.webkitAudioContext)();
  audioContext.resume();
  return audioContext;
};

const playTone = (frequency, duration, type = "sine", volume = 0.08, delay = 0) => {
  if (muted) return;
  const context = getContext();
  const startTime = context.currentTime + delay;
  const oscillator = context.createOscillator();
  const gain = context.createGain();
  oscillator.type = type;
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(volume, startTime);
  gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
  oscillator.connect(gain);
  gain.connect(context.destination);
  oscillator.start(startTime);
  oscillator.stop(startTime + duration + 0.02);
};

export const playDigit = (digit, duration = 0.3) => playTone(DIGIT_FREQUENCIES[Number(digit)], duration);

// Short rising melody when a level is completed.
export const playLevelComplete = () => {
  [523.25, 659.25, 783.99].forEach((frequency, index) => playTone(frequency, 0.18, "triangle", 0.07, index * 0.1));
};

// Low buzz for a mistake or when time runs out.
export const playError = () => {
  playTone(130.81, 0.45, "sawtooth", 0.05);
};

export const setMuted = (value) => { muted = value; };
export const isMuted = () => muted;
