// High scores for the memory game, saved in the browser with localStorage.
// Every mode + difficulty combination has its own top 5 list.

const STORAGE_KEY = "piMemoryHighScores";
const MAX_SCORES = 5;

const readAll = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? {};
  } catch {
    return {};
  }
};

const writeAll = (allScores) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allScores));
  } catch {
    // Storage can be full or blocked (e.g. private browsing); the game still works without it.
  }
};

const getKey = (mode, difficulty) => `${mode}-${difficulty}`;

export const getHighScores = (mode, difficulty) => readAll()[getKey(mode, difficulty)] ?? [];

// Saves a finished game and returns its place in the list (1–5), or null if it did not make the list.
export const saveScore = (mode, difficulty, score, level) => {
  if (score <= 0) return null;
  const allScores = readAll();
  const key = getKey(mode, difficulty);
  const entry = { score, level, date: new Date().toISOString().slice(0, 10) };
  const list = [...(allScores[key] ?? []), entry]
    .sort((a, b) => b.score - a.score)
    .slice(0, MAX_SCORES);
  allScores[key] = list;
  writeAll(allScores);
  const place = list.indexOf(entry);
  return place === -1 ? null : place + 1;
};

export const clearHighScores = () => writeAll({});
