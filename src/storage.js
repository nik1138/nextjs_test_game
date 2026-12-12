// Preference-only storage. Quiz progress and rounds are never stored.
// Change the prefix when you start a new game from this template.
export const STORAGE_KEYS = {
  theme: 'nextjs-test-game-theme',
  language: 'nextjs-test-game-language',
  questionMode: 'nextjs-test-game-question-mode',
  questionTopics: 'nextjs-test-game-question-topics',
  gameMode: 'nextjs-test-game-game-mode',
  timer: 'nextjs-test-game-timer',
};

export function readStoredValue(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStoredValue(key, value) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}
