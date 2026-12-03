// On-screen number keypad for the memory game.
// The colors match the default digit colors of the Pi Explorer.

export const DIGIT_COLORS = ["#4d96ff", "#ff5b5b", "#49c878", "#ffd34d", "#b57bff", "#ff9b43", "#45d5e8", "#ff78c4", "#d8d8d8", "#888888"];

const KEY_ORDER = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];

export const createKeypad = (container, onDigit) => {
  container.innerHTML = KEY_ORDER.map((digit) =>
    `<button type="button" class="mg-key" data-digit="${digit}" style="--key-color:${DIGIT_COLORS[Number(digit)]}">${digit}</button>`
  ).join("");

  container.addEventListener("click", (event) => {
    const key = event.target.closest(".mg-key");
    if (key && !key.disabled) onDigit(key.dataset.digit);
  });

  const keys = [...container.querySelectorAll(".mg-key")];

  return {
    setEnabled(enabled) {
      keys.forEach((key) => { key.disabled = !enabled; });
    },
    // Briefly lights up a key, e.g. while the sequence is shown or when it is pressed.
    flash(digit, className = "mg-key-active", duration = 250) {
      const key = keys.find((button) => button.dataset.digit === digit);
      if (!key) return;
      key.classList.add(className);
      setTimeout(() => key.classList.remove(className), duration);
    },
  };
};
