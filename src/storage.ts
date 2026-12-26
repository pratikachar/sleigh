import { loadState, saveState, registerAutoSave } from '@pillowfort/web-kit/platform';

const HIGH_SCORE_KEY = 'sleigh_dash_high_score';

let cachedHighScore = 0;

export async function initHighScore(): Promise<number> {
  try {
    const raw = await loadState<number>(HIGH_SCORE_KEY, 0);
    cachedHighScore = Number.isFinite(raw) && raw > 0 ? Math.floor(raw) : 0;
  } catch {
    cachedHighScore = 0;
  }
  return cachedHighScore;
}

export function getCachedHighScore(): number {
  return cachedHighScore;
}

export async function persistHighScore(score: number): Promise<boolean> {
  const clean = Number.isFinite(score) ? Math.max(0, Math.floor(score)) : 0;
  if (clean > cachedHighScore) {
    cachedHighScore = clean;
    try {
      await saveState(HIGH_SCORE_KEY, cachedHighScore);
    } catch {
      // ignore storage errors in restricted environments
    }
    return true;
  }
  return false;
}

export function setupAutoSave(getScore: () => number): () => void {
  return registerAutoSave(
    () => {
      const current = Math.max(cachedHighScore, Math.floor(getScore()));
      cachedHighScore = current;
      return { [HIGH_SCORE_KEY]: current };
    },
    { intervalMs: 12000 },
  );
}
