import Phaser from 'phaser';
import { GameScene, gameEvents } from './scenes/GameScene';
import { festiveAudio } from './audio';
import { initHighScore, getCachedHighScore } from './storage';
import { setupPwa } from './pwa';
import type { GameOverStats, GameScreen } from './types';

const LOADER_TIPS = [
  'Wrapping gifts for the village…',
  'Hitching up the reindeer…',
  'Polishing the sleigh runners…',
  'Lighting the village chimneys…',
  'Charging the reindeer turbo boost…',
];

const LOADER_STAGES: Array<{ min: number; label: string }> = [
  { min: 0, label: 'Loading the winter village…' },
  { min: 0.08, label: 'Wrapping the gifts…' },
  { min: 0.3, label: 'Hitching up the reindeer…' },
  { min: 0.58, label: 'Lighting village chimneys…' },
  { min: 0.84, label: 'Charging the turbo boost…' },
  { min: 1, label: 'Ready for takeoff!' },
];

function enableTileSpriteHardwareRepeat(game: Phaser.Game): void {
  const nodes = (game.renderer as unknown as { renderNodes?: { getNode?: (k: string) => any } })?.renderNodes;
  const submitter = nodes?.getNode?.('SubmitterTileSprite');
  const texturer = nodes?.getNode?.('TexturerTileSprite');
  if (!submitter || !texturer || texturer._hwRepeatPatched) return;
  texturer._hwRepeatPatched = true;
  const origRun = texturer.run;
  texturer.run = function (this: any, ctx: any, go: any, el: any) {
    origRun.call(this, ctx, go, el);
    const f = this.frame;
    const glTex = f?.source?.glTexture;
    const hwRepeat =
      !go.isCropped &&
      glTex?.wrapS === Phaser.Textures.WrapMode.REPEAT &&
      glTex?.wrapT === Phaser.Textures.WrapMode.REPEAT &&
      f.u0 === 0 &&
      f.v0 === 1 &&
      f.u1 === 1 &&
      f.v1 === 0;
    submitter._renderOptions.wrapFrame = !hwRepeat;
    if (hwRepeat) {
      const q = this.uvMatrix.quad;
      q[1] = 1 - q[1];
      q[3] = 1 - q[3];
      q[5] = 1 - q[5];
      q[7] = 1 - q[7];
    }
  };
}

async function boot(): Promise<void> {
  setupPwa();

  // Festive loading overlay shown until fonts, sprites & audio are ready
  const loaderEl = document.getElementById('loader-screen');
  const loaderTrack = document.getElementById('loader-track');
  const loaderLabel = document.getElementById('loader-label');
  const loaderPercent = document.getElementById('loader-percent');
  const loaderTip = document.getElementById('loader-tip');

  const BOOT_PROGRESS = 0.08;
  let assetProgress = 0;
  let audioReady = false;
  let sceneReady = false;
  let loaderFinished = false;
  let loaderTipIndex = 0;
  let tipTimer: number | null = null;
  let tipSwapTimer: number | null = null;

  const computeLoaderProgress = (): number => {
    if (sceneReady && audioReady && assetProgress >= 1) return 1;
    const raw = BOOT_PROGRESS + assetProgress * 0.72 + (audioReady ? 0.09 : 0) + (sceneReady ? 0.11 : 0);
    return Math.min(0.99, raw);
  };

  const paintLoader = (): void => {
    const p = computeLoaderProgress();
    const pct = Math.round(p * 100);
    loaderEl?.classList.add('has-progress');
    loaderTrack?.classList.add('has-progress');
    loaderTrack?.style.setProperty('--load', p.toFixed(4));
    loaderTrack?.setAttribute('aria-valuenow', String(pct));
    if (loaderPercent) loaderPercent.textContent = `${pct}%`;
    if (loaderLabel) {
      let label = LOADER_STAGES[0].label;
      for (const stage of LOADER_STAGES) {
        if (p >= stage.min) label = stage.label;
      }
      loaderLabel.textContent = label;
    }
    if (p >= 1 && !loaderFinished) {
      loaderFinished = true;
      if (tipTimer !== null) window.clearInterval(tipTimer);
      if (tipSwapTimer !== null) window.clearTimeout(tipSwapTimer);
      if (loaderTip) {
        loaderTip.textContent = 'All aboard — merry dashing!';
        loaderTip.style.opacity = '1';
      }
      window.setTimeout(() => {
        loaderEl?.classList.add('done');
        loaderEl?.setAttribute('aria-hidden', 'true');
        window.setTimeout(() => loaderEl?.remove(), 700);
      }, 420);
    }
  };

  if (loaderTip) {
    tipTimer = window.setInterval(() => {
      if (loaderFinished) return;
      loaderTipIndex = (loaderTipIndex + 1) % LOADER_TIPS.length;
      loaderTip.style.opacity = '0';
      tipSwapTimer = window.setTimeout(() => {
        if (loaderFinished) return;
        loaderTip.textContent = LOADER_TIPS[loaderTipIndex];
        loaderTip.style.opacity = '1';
      }, 220);
    }, 2300);
  }

  gameEvents.on('load:progress', (value: number) => {
    if (typeof value !== 'number' || !Number.isFinite(value)) return;
    assetProgress = Math.max(assetProgress, Math.max(0, Math.min(1, value)));
    paintLoader();
  });

  // Wait for bundled OFL fonts before creating canvas text
  try {
    await document.fonts.ready;
  } catch {
    // continue with fallback
  }

  const initialBest = await initHighScore();
  paintLoader();

  const markAudioReady = () => {
    if (audioReady) return;
    audioReady = true;
    paintLoader();
  };
  void festiveAudio.preload().then(markAudioReady, markAudioReady);
  window.setTimeout(markAudioReady, 5000);

  // DOM elements
  const titlePanel = document.getElementById('title-panel') as HTMLElement;
  const gameoverPanel = document.getElementById('gameover-panel') as HTMLElement;
  const playBtn = document.getElementById('play-btn') as HTMLButtonElement;
  const replayBtn = document.getElementById('replay-btn') as HTMLButtonElement;
  const muteBtn = document.getElementById('mute-btn') as HTMLButtonElement;
  const iconOn = document.getElementById('icon-sound-on') as HTMLElement;
  const iconOff = document.getElementById('icon-sound-off') as HTMLElement;
  const touchDropBtn = document.getElementById('touch-drop-btn') as HTMLButtonElement;
  const turboBtn = document.getElementById('turbo-btn') as HTMLButtonElement;
  const turboBtnFill = document.getElementById('turbo-btn-fill') as HTMLElement;
  const turboBtnLabel = document.getElementById('turbo-btn-label') as HTMLElement;
  const turboBtnSub = document.getElementById('turbo-btn-sub') as HTMLElement;
  const titleBest = document.getElementById('title-best') as HTMLElement;
  const hintSteer = document.getElementById('hint-steer') as HTMLElement;
  const hintDrop = document.getElementById('hint-drop') as HTMLElement;
  const hintTurbo = document.getElementById('hint-turbo') as HTMLElement;

  const goScore = document.getElementById('go-score') as HTMLElement;
  const goBest = document.getElementById('go-best') as HTMLElement;
  const goGifts = document.getElementById('go-gifts') as HTMLElement;
  const goCombo = document.getElementById('go-combo') as HTMLElement;
  const newBestBanner = document.getElementById('new-best-banner') as HTMLElement;

  titleBest.textContent = `Best Score: ${initialBest.toLocaleString()}`;

  // Device-aware control hints
  let isCoarse = window.matchMedia?.('(pointer: coarse)').matches || 'ontouchstart' in window;
  const updateControlCopy = () => {
    turboBtn.classList.toggle('touch-mode', isCoarse);
    if (isCoarse) {
      hintSteer.textContent = 'Drag Up / Down';
      hintDrop.textContent = 'Tap DROP Button';
      hintTurbo.textContent = 'Tap TURBO Button';
    } else {
      hintSteer.textContent = 'W / S or ↑ / ↓';
      hintDrop.textContent = 'SPACE or Click';
      hintTurbo.textContent = 'SHIFT / R-Click';
    }
  };
  updateControlCopy();

  window.addEventListener(
    'touchstart',
    () => {
      if (!isCoarse) {
        isCoarse = true;
        updateControlCopy();
      }
    },
    { passive: true },
  );

  const syncMuteIcon = () => {
    const muted = festiveAudio.isMuted();
    iconOn.style.display = muted ? 'none' : 'block';
    iconOff.style.display = muted ? 'block' : 'none';
  };
  syncMuteIcon();

  muteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    festiveAudio.toggleMute();
    syncMuteIcon();
  });

  // Boot Phaser 4 Game
  const sceneInstance = new GameScene();
  const game = new Phaser.Game({
    type: Phaser.AUTO,
    parent: 'game-root',
    width: window.innerWidth,
    height: window.innerHeight,
    backgroundColor: '#0b1630',
    scale: {
      mode: Phaser.Scale.RESIZE,
      width: '100%',
      height: '100%',
    },
    render: {
      antialias: true,
      mipmapFilter: 'LINEAR_MIPMAP_LINEAR',
      powerPreference: 'high-performance',
    },
    callbacks: {
      postBoot: enableTileSpriteHardwareRepeat,
    },
    scene: [sceneInstance],
  });

  // Handle WebGL context loss gracefully & suppress canvas right-click menu for Turbo Boost
  game.canvas?.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
  });
  game.canvas?.addEventListener('contextmenu', (e) => {
    e.preventDefault();
  });

  gameEvents.on('scene:ready', () => {
    sceneReady = true;
    playBtn.disabled = false;
    titleBest.textContent = `Best Score: ${getCachedHighScore().toLocaleString()}`;
    paintLoader();
  });

  gameEvents.on('screen:change', (screen: GameScreen) => {
    titlePanel.classList.toggle('active', screen === 'title');
    gameoverPanel.classList.toggle('active', screen === 'gameover');
    touchDropBtn.classList.toggle('visible', screen === 'playing' && isCoarse);
    turboBtn.classList.toggle('visible', screen === 'playing');
  });

  gameEvents.on(
    'turbo:hud',
    (info: { charge: number; active: boolean; remaining: number; maxDuration: number }) => {
      const pct = info.active
        ? Math.max(0, Math.min(100, (info.remaining / info.maxDuration) * 100))
        : Math.max(0, Math.min(100, info.charge));
      const ready = !info.active && info.charge >= 100;
      turboBtn.classList.toggle('ready', ready);
      turboBtn.classList.toggle('active', info.active);
      turboBtnFill.style.width = `${pct.toFixed(0)}%`;

      if (info.active) {
        turboBtnLabel.textContent = 'BOOST!';
        turboBtnSub.textContent = `${info.remaining.toFixed(1)}s`;
      } else if (ready) {
        turboBtnLabel.textContent = 'TURBO';
        turboBtnSub.textContent = isCoarse ? 'READY!' : 'SHIFT';
      } else {
        turboBtnLabel.textContent = 'TURBO';
        turboBtnSub.textContent = `${Math.floor(info.charge)}%`;
      }
    },
  );

  gameEvents.on('game:over', (stats: GameOverStats) => {
    goScore.textContent = stats.score.toLocaleString();
    goBest.textContent = stats.highScore.toLocaleString();
    goGifts.textContent = stats.giftsDelivered.toLocaleString();
    goCombo.textContent = `x${stats.maxCombo}`;
    newBestBanner.classList.toggle('visible', stats.isNewBest);
  });

  const handleStart = () => {
    if (!sceneReady) return;
    sceneInstance.startNewRun();
  };

  playBtn.addEventListener('click', handleStart);
  replayBtn.addEventListener('click', handleStart);

  // Enter on title or gameover starts immediately
  window.addEventListener('keydown', (e) => {
    if (e.code === 'Enter' && sceneReady) {
      const state = sceneInstance.getStateSnapshot();
      if (state.screen === 'title' || state.screen === 'gameover') {
        e.preventDefault();
        sceneInstance.startNewRun();
      }
    }
  });

  // Dedicated mobile Drop Gift button
  touchDropBtn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    sceneInstance.dropGift();
  });

  // Dedicated Reindeer Turbo Boost button (touch & mouse)
  turboBtn.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    sceneInstance.activateTurbo();
  });

  // Expose deterministic window.game debug/state handle for automated playtests
  window.game = {
    get state() {
      return sceneInstance.getStateSnapshot();
    },
    sim(seconds: number) {
      const steps = Math.max(1, Math.round(seconds / (1 / 60)));
      const stepDt = seconds / steps;
      for (let i = 0; i < steps; i++) {
        sceneInstance.stepSimulation(stepDt);
      }
    },
    pause() {
      game.scene.pause('GameScene');
    },
    resume() {
      game.scene.resume('GameScene');
    },
    startGame() {
      if (sceneReady) sceneInstance.startNewRun();
    },
    restartGame() {
      if (sceneReady) sceneInstance.startNewRun();
    },
    dropGift() {
      sceneInstance.dropGift();
    },
    activateTurbo() {
      return sceneInstance.activateTurbo();
    },
  };
}

void boot();
