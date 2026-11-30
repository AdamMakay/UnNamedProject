let audioContext = null;
let playTimer = null;
let isPlaying = false;

const digitFrequencies = [220, 246.94, 261.63, 293.66, 329.63, 349.23, 392, 440, 493.88, 523.25];

export const stopPiAudio = () => {
  isPlaying = false;
  if (playTimer !== null) clearTimeout(playTimer);
  playTimer = null;
};


export const playPiDigits = (digits, speed, onFinished) => {
  stopPiAudio();
  if (!audioContext) audioContext = new (window.AudioContext || window.webkitAudioContext)();
  audioContext.resume();
  isPlaying = true;
  let index = 0;
  const playNext = () => {
    if (!isPlaying || index >= digits.length) {
      stopPiAudio();
      if (onFinished) onFinished();
      return;
    }
    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();
    oscillator.frequency.value = digitFrequencies[Number(digits[index])];
    oscillator.type = "sine";
    gain.gain.setValueAtTime(0.06, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.12);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start();
    oscillator.stop(audioContext.currentTime + 0.13);
    index++;
    playTimer = setTimeout(playNext, speed);
  };
  playNext();
};
