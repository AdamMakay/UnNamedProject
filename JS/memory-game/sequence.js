// Loads the digits of π and picks the sequences the player has to remember.

let piDigits = "";

export const loadPiDigits = async () => {
  if (piDigits) return piDigits;
  const response = await fetch("data/pi-first-million-digits.txt");
  if (!response.ok) throw new Error("The π digit file could not be loaded.");
  piDigits = (await response.text()).replace(/\s/g, "");
  return piDigits;
};

// Game modes:
// - "classic": always starts at the first digit after the decimal point,
//   so the player slowly learns π itself (1415926535...).
// - "random": every level uses a new random part of the first million digits.
export const GAME_MODES = {
  classic: "Classic (learn π from the start)",
  random: "Random segment every level",
};

export const getGameSequence = (mode, length) => {
  if (!piDigits) throw new Error("Load the π digits first.");

  if (mode === "classic") {
    return { digits: piDigits.slice(0, length), position: 1 };
  }

  const start = Math.floor(Math.random() * (piDigits.length - length)) + 1;
  return { digits: piDigits.slice(start - 1, start - 1 + length), position: start };
};
