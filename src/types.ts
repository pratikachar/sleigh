export type GameScreen = 'title' | 'playing' | 'gameover';

export type PowerUpType = 'shield' | 'multi';

export type HazardType = 'spire' | 'balloon' | 'squall' | 'wind';

export type WindDirection = 'up' | 'down' | 'back';

export interface GameStateSnapshot {
  screen: GameScreen;
  score: number;
  highScore: number;
  combo: number;
  maxCombo: number;
  lives: number;
  giftsDelivered: number;
  distance: number;
  speed: number;
  shieldRemaining: number;
  multiRemaining: number;
  turboCharge: number;
  turboRemaining: number;
  turboActive: boolean;
  hazardsSmashed: number;
  milestonesReached: number;
  elfAssists: number;
  activeWind: WindDirection | null;
  player: {
    x: number;
    y: number;
    vy: number;
  };
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  restartGame(): void;
  dropGift(): void;
  activateTurbo(): boolean;
}

export interface GameOverStats {
  score: number;
  highScore: number;
  isNewBest: boolean;
  giftsDelivered: number;
  maxCombo: number;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}
