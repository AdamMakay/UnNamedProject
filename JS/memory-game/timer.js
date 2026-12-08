// Countdown bar for the answer phase of each level.

export const createTimer = (barElement, onTimeout) => {
  let frameId = null;
  let startTime = 0;
  let duration = 0;

  const remaining = () => Math.max(0, duration - (performance.now() - startTime));

  const draw = () => {
    const ratio = duration > 0 ? remaining() / duration : 0;
    barElement.style.width = `${ratio * 100}%`;
    barElement.classList.toggle("mg-timer-low", ratio < 0.25);
  };

  const tick = () => {
    draw();
    if (remaining() <= 0) {
      frameId = null;
      onTimeout();
      return;
    }
    frameId = requestAnimationFrame(tick);
  };

  return {
    start(milliseconds) {
      this.stop();
      duration = milliseconds;
      startTime = performance.now();
      frameId = requestAnimationFrame(tick);
    },
    // Stops the timer and returns how much time was left (0–1).
    stop() {
      if (frameId !== null) cancelAnimationFrame(frameId);
      frameId = null;
      return duration > 0 ? remaining() / duration : 0;
    },
    reset() {
      this.stop();
      duration = 0;
      barElement.style.width = "100%";
      barElement.classList.remove("mg-timer-low");
    },
  };
};
