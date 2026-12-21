const STORAGE_KEY = 'verbos_madre_get_v1';

export function defaultProgress() {
  return {
    huntedIds: [],
    mySentence: '',
    mySentenceChunkId: 'get-home',
    starEarned: false,
    soundEnabled: true,
    darkEnabled: null,
    sentences: [],
    youtubeIdOverride: '',
    activeStoryId: 'get-story-1',
    storyProgress: {},
  };
}

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultProgress();
    const parsed = JSON.parse(raw);
    return {
      ...defaultProgress(),
      ...parsed,
      huntedIds: Array.isArray(parsed.huntedIds) ? parsed.huntedIds : [],
      sentences: Array.isArray(parsed.sentences) ? parsed.sentences : [],
      storyProgress: parsed.storyProgress && typeof parsed.storyProgress === 'object' ? parsed.storyProgress : {},
    };
  } catch {
    return defaultProgress();
  }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Silencioso si el navegador bloquea storage en modo privado estricto
  }
}

export function clearProgress() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // noop
  }
  return defaultProgress();
}
