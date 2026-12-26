import Phaser from 'phaser';
import EventEmitter from 'eventemitter3';
import { festiveAudio } from '../audio';
import { getCachedHighScore, persistHighScore, setupAutoSave } from '../storage';
import type {
  GameOverStats,
  GameScreen,
  GameStateSnapshot,
  HazardType,
  PowerUpType,
  WindDirection,
} from '../types';

interface CottageEntity {
  sprite: Phaser.GameObjects.Image;
  variant: 'a' | 'b';
  hasTarget: boolean;
  delivered: boolean;
  glow: Phaser.GameObjects.Image | null;
  chevron: Phaser.GameObjects.Image | null;
  smokeTimer: number;
  baseScale: number;
}

interface GiftEntity {
  sprite: Phaser.GameObjects.Image;
  vx: number;
  vy: number;
  rotSpeed: number;
  active: boolean;
  elfClaimed?: boolean;
  elfCarried?: boolean;
}

interface HazardEntity {
  sprite: Phaser.GameObjects.Image | null;
  vfx?: Phaser.GameObjects.Graphics;
  type: HazardType;
  x: number;
  y: number;
  baseY: number;
  phase: number;
  bobAmp: number;
  speedMult: number;
  hitRadiusX: number;
  hitRadiusY: number;
  offsetY: number;
  windDir?: WindDirection;
  vortexRadius?: number;
  spinDir?: number;
  buffetNotified?: boolean;
  frostTimer?: number;
}

interface SpeedLine {
  x: number;
  y: number;
  len: number;
  speed: number;
  alpha: number;
  color: number;
  thickness: number;
}

interface TurboAfterimage {
  sprite: Phaser.GameObjects.Image;
  life: number;
  maxLife: number;
  startAlpha: number;
  vx: number;
}

type HelperElfState =
  | 'formation'
  | 'fetching_powerup'
  | 'catching_gift'
  | 'delivering_gift'
  | 'returning';

interface HelperElfEntity {
  sprite: Phaser.GameObjects.Image;
  glow: Phaser.GameObjects.Image;
  textureKey: string;
  offsetX: number;
  offsetY: number;
  phase: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  state: HelperElfState;
  cooldown: number;
  trailTimer: number;
  targetGift: GiftEntity | null;
  targetPowerUp: PowerUpEntity | null;
  targetCottage: CottageEntity | null;
}

interface ShockwaveRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  life: number;
  maxLife: number;
  color: number;
}

interface PowerUpEntity {
  sprite: Phaser.GameObjects.Image;
  glow: Phaser.GameObjects.Image;
  type: PowerUpType;
  baseY: number;
  phase: number;
  elfClaimed?: boolean;
}

interface ParticleDot {
  sprite: Phaser.GameObjects.Image;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  startScale: number;
  endScale: number;
  gravity: number;
  spin: number;
  drag?: number;
  swayAmp?: number;
  swayFreq?: number;
  phase?: number;
  baseAlpha?: number;
}

interface SnowFlake {
  sprite: Phaser.GameObjects.Image;
  speedY: number;
  speedX: number;
  swayAmp: number;
  phase: number;
}

interface StarDot {
  sprite: Phaser.GameObjects.Image;
  rx: number;
  ry: number;
  phase: number;
  speed: number;
  baseAlpha: number;
}

export const gameEvents = new EventEmitter();

// Exact chimney mouth coordinates in 512x512 cottage sprites (relative to bottom-center origin 0.5, 1.0)
const CHIMNEY_OFFSETS = {
  a: { dx: 337 - 256, dy: 196 - 512 }, // +81, -316
  b: { dx: 211 - 256, dy: 222 - 512 }, // -45, -290
};

export class GameScene extends Phaser.Scene {
  private readonly TURBO_DURATION = 2.6;
  private readonly TURBO_RECHARGE_PER_SEC = 10.5;

  // Viewport & responsive metrics
  private viewW = 1280;
  private viewH = 720;
  private s = 1; // uniform world scale factor
  private groundY = 700;
  private sleighX = 220;
  private currentSleighX = 220;
  private minSleighY = 100;
  private maxSleighY = 500;

  // Game state
  private screen: GameScreen = 'title';
  private score = 0;
  private highScore = 0;
  private combo = 1;
  private maxCombo = 1;
  private lives = 3;
  private giftsDelivered = 0;
  private distance = 0;
  private baseScrollSpeed = 235;
  private scrollSpeed = 235;
  private elapsedRun = 0;

  // Player sleigh state
  private sleigh!: Phaser.GameObjects.Image;
  private sleighLanternGlow!: Phaser.GameObjects.Image;
  private turboAura!: Phaser.GameObjects.Graphics;
  private shieldBubble!: Phaser.GameObjects.Graphics;
  private speedLinesGfx!: Phaser.GameObjects.Graphics;
  private fxGfx!: Phaser.GameObjects.Graphics;
  private sleighY = 260;
  private sleighVy = 0;
  private sleighDashOffsetX = 0;
  private sleighWindOffsetX = 0;
  private invulnTimer = 0;
  private hitFlashTimer = 0;
  private dropCooldown = 0;
  private shieldRemaining = 0;
  private multiRemaining = 0;
  private turboCharge = 100;
  private turboRemaining = 0;
  private turboGraceTimer = 0;
  private hazardsSmashed = 0;
  private milestonesReached = 0;
  private elfAssists = 0;
  private activeWind: WindDirection | null = null;
  private windAudioCooldown = 0;
  private trailTimer = 0;
  private afterimageTimer = 0;

  // Input state
  private keys!: {
    up: Phaser.Input.Keyboard.Key;
    down: Phaser.Input.Keyboard.Key;
    w: Phaser.Input.Keyboard.Key;
    s: Phaser.Input.Keyboard.Key;
    space: Phaser.Input.Keyboard.Key;
    shift: Phaser.Input.Keyboard.Key;
  };
  private pointerDown = false;
  private pointerStartX = 0;
  private pointerStartY = 0;
  private pointerMoved = false;
  private pointerTargetY: number | null = null;
  private pointerIsTouch = false;
  private prevGamepadDrop = false;
  private prevGamepadTurbo = false;

  // Background layers
  private skyTile!: Phaser.GameObjects.TileSprite;
  private hillsFarTile!: Phaser.GameObjects.TileSprite;
  private hillsNearTile!: Phaser.GameObjects.TileSprite;
  private snowGround!: Phaser.GameObjects.Rectangle;
  private moon!: Phaser.GameObjects.Image;
  private stars: StarDot[] = [];
  private snowflakes: SnowFlake[] = [];

  // Entities
  private cottages: CottageEntity[] = [];
  private gifts: GiftEntity[] = [];
  private hazards: HazardEntity[] = [];
  private powerups: PowerUpEntity[] = [];
  private particles: ParticleDot[] = [];
  private speedLines: SpeedLine[] = [];
  private shockwaves: ShockwaveRing[] = [];
  private turboAfterimages: TurboAfterimage[] = [];
  private helperElves: HelperElfEntity[] = [];

  // Spawners
  private nextCottageX = 0;
  private hazardSpawnTimer = 2.0;
  private hazardSpawnCount = 0;
  private powerupSpawnTimer = 9.5;
  private lastHazardY = 250;
  private simClock = 0;

  // In-canvas HUD
  private hudContainer!: Phaser.GameObjects.Container;
  private hudPlateLeft!: Phaser.GameObjects.Graphics;
  private hudPlateCenter!: Phaser.GameObjects.Graphics;
  private heartIcons: Phaser.GameObjects.Image[] = [];
  private scoreLabel!: Phaser.GameObjects.Text;
  private bestLabel!: Phaser.GameObjects.Text;
  private comboBadge!: Phaser.GameObjects.Text;
  private powerupBarBg!: Phaser.GameObjects.Graphics;
  private powerupBarText!: Phaser.GameObjects.Text;
  private turboBarBg!: Phaser.GameObjects.Graphics;
  private turboBarText!: Phaser.GameObjects.Text;
  private turboBarX = 18;
  private turboBarY = 76;
  private turboBarW = 132;

  // Milestone celebration banner
  private milestoneBannerContainer!: Phaser.GameObjects.Container;
  private milestoneBannerBg!: Phaser.GameObjects.Graphics;
  private milestoneBannerTitle!: Phaser.GameObjects.Text;
  private milestoneBannerSub!: Phaser.GameObjects.Text;
  private milestoneTween: Phaser.Tweens.Tween | null = null;
  private milestoneHideTimer: Phaser.Time.TimerEvent | null = null;

  // Lifecycle
  private unsubscribeAutoSave: (() => void) | null = null;

  constructor() {
    super('GameScene');
  }

  public preload(): void {
    const onProgress = (value: number) => gameEvents.emit('load:progress', value);
    this.load.on(Phaser.Loader.Events.PROGRESS, onProgress);
    this.load.once(Phaser.Loader.Events.COMPLETE, () => {
      this.load.off(Phaser.Loader.Events.PROGRESS, onProgress);
      gameEvents.emit('load:progress', 1);
    });

    this.load.image('sky_night', 'assets/backgrounds/sky_night.png');
    this.load.image('hills_far', 'assets/backgrounds/hills_far.png');
    this.load.image('hills_near', 'assets/backgrounds/hills_near.png');

    this.load.image('sleigh', 'assets/sprites/sleigh.png');
    this.load.image('helper_elf_a', 'assets/sprites/helper_elf_a.png');
    this.load.image('helper_elf_b', 'assets/sprites/helper_elf_b.png');
    this.load.image('gift_red', 'assets/sprites/gift_red.png');
    this.load.image('gift_green', 'assets/sprites/gift_green.png');
    this.load.image('cottage_a', 'assets/sprites/cottage_a.png');
    this.load.image('cottage_b', 'assets/sprites/cottage_b.png');
    this.load.image('hazard_spire', 'assets/sprites/hazard_spire.png');
    this.load.image('hazard_balloon', 'assets/sprites/hazard_balloon.png');
    this.load.image('hazard_squall', 'assets/sprites/hazard_squall.png');
    this.load.image('powerup_shield', 'assets/sprites/powerup_shield.png');
    this.load.image('powerup_multi', 'assets/sprites/powerup_multi.png');
  }

  public create(): void {
    // Reset per-run containers & flags (singleton scene safeguard)
    this.cottages = [];
    this.gifts = [];
    this.hazards = [];
    this.powerups = [];
    this.particles = [];
    this.speedLines = [];
    this.shockwaves = [];
    this.turboAfterimages = [];
    this.helperElves = [];
    this.stars = [];
    this.snowflakes = [];
    this.heartIcons = [];
    this.pointerDown = false;
    this.pointerTargetY = null;
    this.score = 0;
    this.combo = 1;
    this.maxCombo = 1;
    this.lives = 3;
    this.giftsDelivered = 0;
    this.distance = 0;
    this.elapsedRun = 0;
    this.baseScrollSpeed = 235;
    this.scrollSpeed = this.baseScrollSpeed;
    this.sleighVy = 0;
    this.sleighDashOffsetX = 0;
    this.sleighWindOffsetX = 0;
    this.invulnTimer = 0;
    this.hitFlashTimer = 0;
    this.dropCooldown = 0;
    this.shieldRemaining = 0;
    this.multiRemaining = 0;
    this.turboCharge = 100;
    this.turboRemaining = 0;
    this.turboGraceTimer = 0;
    this.hazardsSmashed = 0;
    this.milestonesReached = 0;
    this.elfAssists = 0;
    this.activeWind = null;
    this.windAudioCooldown = 0;
    this.afterimageTimer = 0;
    this.hazardSpawnCount = 0;
    this.milestoneTween = null;
    this.milestoneHideTimer = null;
    this.highScore = getCachedHighScore();

    this.createProceduralTextures();
    this.createEnvironment();
    this.createPlayer();
    this.createHud();
    this.setupInput();

    this.handleResize(this.scale.gameSize);
    this.scale.on('resize', this.handleResize, this);

    // Populate initial cozy cottages for the live title backdrop
    this.seedInitialCottages();
    this.setScreen('title');

    this.unsubscribeAutoSave = setupAutoSave(() => this.score);

    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.scale.off('resize', this.handleResize, this);
      if (this.unsubscribeAutoSave) {
        this.unsubscribeAutoSave();
        this.unsubscribeAutoSave = null;
      }
    });

    gameEvents.emit('scene:ready');
  }

  private createProceduralTextures(): void {
    // 1. Golden 4-point sparkle
    if (!this.textures.exists('tex_sparkle')) {
      const g = this.make.graphics({ x: 0, y: 0 });
      g.fillStyle(0xffffff, 1);
      g.beginPath();
      g.moveTo(16, 1);
      g.lineTo(19, 13);
      g.lineTo(31, 16);
      g.lineTo(19, 19);
      g.lineTo(16, 31);
      g.lineTo(13, 19);
      g.lineTo(1, 16);
      g.lineTo(13, 13);
      g.closePath();
      g.fillPath();
      g.generateTexture('tex_sparkle', 32, 32);
      g.destroy();
    }

    // 2. Soft snowflake dot
    if (!this.textures.exists('tex_snow')) {
      const c = this.textures.createCanvas('tex_snow', 16, 16);
      if (c) {
        const ctx = c.getContext();
        const grad = ctx.createRadialGradient(8, 8, 1, 8, 8, 7.5);
        grad.addColorStop(0, 'rgba(255,255,255,1)');
        grad.addColorStop(0.55, 'rgba(235,248,255,0.8)');
        grad.addColorStop(1, 'rgba(235,248,255,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 16, 16);
        c.refresh();
      }
    }

    // 3. Chimney smoke puff
    if (!this.textures.exists('tex_smoke')) {
      const c = this.textures.createCanvas('tex_smoke', 32, 32);
      if (c) {
        const ctx = c.getContext();
        const grad = ctx.createRadialGradient(16, 16, 3, 16, 16, 15);
        grad.addColorStop(0, 'rgba(240,246,255,0.72)');
        grad.addColorStop(0.6, 'rgba(210,224,245,0.35)');
        grad.addColorStop(1, 'rgba(210,224,245,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 32, 32);
        c.refresh();
      }
    }

    // 4. Radial warm glow halo
    if (!this.textures.exists('tex_glow')) {
      const c = this.textures.createCanvas('tex_glow', 128, 128);
      if (c) {
        const ctx = c.getContext();
        const grad = ctx.createRadialGradient(64, 64, 4, 64, 64, 62);
        grad.addColorStop(0, 'rgba(255,244,190,0.95)');
        grad.addColorStop(0.35, 'rgba(255,204,88,0.55)');
        grad.addColorStop(0.7, 'rgba(255,168,42,0.16)');
        grad.addColorStop(1, 'rgba(255,168,42,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 128, 128);
        c.refresh();
      }
    }

    // 5. Crescent moon
    if (!this.textures.exists('tex_moon')) {
      const c = this.textures.createCanvas('tex_moon', 128, 128);
      if (c) {
        const ctx = c.getContext();
        // Soft outer halo
        const halo = ctx.createRadialGradient(64, 64, 24, 64, 64, 62);
        halo.addColorStop(0, 'rgba(255,246,204,0.38)');
        halo.addColorStop(1, 'rgba(255,246,204,0)');
        ctx.fillStyle = halo;
        ctx.fillRect(0, 0, 128, 128);

        // Crescent body via composite
        const tmp = document.createElement('canvas');
        tmp.width = 128;
        tmp.height = 128;
        const tctx = tmp.getContext('2d');
        if (tctx) {
          tctx.fillStyle = '#fff5cc';
          tctx.beginPath();
          tctx.arc(64, 64, 34, 0, Math.PI * 2);
          tctx.fill();
          tctx.globalCompositeOperation = 'destination-out';
          tctx.beginPath();
          tctx.arc(79, 55, 29, 0, Math.PI * 2);
          tctx.fill();
          ctx.drawImage(tmp, 0, 0);
        }
        c.refresh();
      }
    }

    // 6. Ruby hearts (full & empty)
    const drawHeart = (key: string, fill: string, stroke: string) => {
      if (this.textures.exists(key)) return;
      const c = this.textures.createCanvas(key, 36, 36);
      if (!c) return;
      const ctx = c.getContext();
      ctx.save();
      ctx.translate(18, 19);
      ctx.beginPath();
      ctx.moveTo(0, 11);
      ctx.bezierCurveTo(-15, 2, -16, -12, -7, -13);
      ctx.bezierCurveTo(-2, -13.5, 0, -9, 0, -7);
      ctx.bezierCurveTo(0, -9, 2, -13.5, 7, -13);
      ctx.bezierCurveTo(16, -12, 15, 2, 0, 11);
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.lineWidth = 2.4;
      ctx.strokeStyle = stroke;
      ctx.stroke();
      ctx.restore();
      c.refresh();
    };
    drawHeart('tex_heart_full', '#ff4757', '#ffe0a3');
    drawHeart('tex_heart_empty', 'rgba(255,255,255,0.14)', 'rgba(255,255,255,0.35)');

    // 7. Chimney target downward chevron
    if (!this.textures.exists('tex_chevron')) {
      const c = this.textures.createCanvas('tex_chevron', 36, 36);
      if (c) {
        const ctx = c.getContext();
        ctx.beginPath();
        ctx.moveTo(6, 8);
        ctx.lineTo(30, 8);
        ctx.lineTo(18, 28);
        ctx.closePath();
        ctx.fillStyle = '#ffd85e';
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#7a3e00';
        ctx.stroke();
        c.refresh();
      }
    }

    // 8. Golden motion-streak particle for Turbo Boost trail
    if (!this.textures.exists('tex_streak')) {
      const c = this.textures.createCanvas('tex_streak', 64, 16);
      if (c) {
        const ctx = c.getContext();
        const grad = ctx.createLinearGradient(0, 8, 64, 8);
        grad.addColorStop(0, 'rgba(255,190,48,0)');
        grad.addColorStop(0.35, 'rgba(255,214,96,0.75)');
        grad.addColorStop(0.75, 'rgba(255,250,224,0.98)');
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(32, 8, 30, 4.5, 0, 0, Math.PI * 2);
        ctx.fill();
        c.refresh();
      }
    }

    // 9. Soft glowing stardust orb
    if (!this.textures.exists('tex_stardust')) {
      const c = this.textures.createCanvas('tex_stardust', 24, 24);
      if (c) {
        const ctx = c.getContext();
        const grad = ctx.createRadialGradient(12, 12, 1, 12, 12, 11);
        grad.addColorStop(0, 'rgba(255,255,255,1)');
        grad.addColorStop(0.38, 'rgba(255,224,112,0.88)');
        grad.addColorStop(0.75, 'rgba(255,168,38,0.32)');
        grad.addColorStop(1, 'rgba(255,168,38,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 24, 24);
        c.refresh();
      }
    }

    // 10. Crisp festive confetti ribbon rectangle
    if (!this.textures.exists('tex_confetti')) {
      const c = this.textures.createCanvas('tex_confetti', 14, 9);
      if (c) {
        const ctx = c.getContext();
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(1, 1, 12, 7);
        c.refresh();
      }
    }
  }

  private createEnvironment(): void {
    this.skyTile = this.add.tileSprite(0, 0, 1280, 720, 'sky_night').setOrigin(0, 0).setDepth(0);

    // Twinkling stars across upper 55% of sky
    for (let i = 0; i < 42; i++) {
      const rx = Math.random();
      const ry = 0.04 + Math.random() * 0.48;
      const star = this.add
        .image(rx * this.viewW, ry * this.viewH, 'tex_sparkle')
        .setDepth(1)
        .setTint(i % 4 === 0 ? 0xffe9a6 : 0xffffff)
        .setScale(0.14 + Math.random() * 0.24);
      this.stars.push({
        sprite: star,
        rx,
        ry,
        phase: Math.random() * Math.PI * 2,
        speed: 1.5 + Math.random() * 2.5,
        baseAlpha: 0.45 + Math.random() * 0.5,
      });
    }

    // Glowing crescent moon
    this.moon = this.add.image(1080, 118, 'tex_moon').setDepth(2).setAlpha(0.95);

    // Parallax hills
    this.hillsFarTile = this.add.tileSprite(0, 0, 1280, 720, 'hills_far').setOrigin(0, 1).setDepth(3);
    this.hillsNearTile = this.add.tileSprite(0, 0, 1280, 720, 'hills_near').setOrigin(0, 1).setDepth(4);

    // Subtle snowbank base strip at very bottom
    this.snowGround = this.add
      .rectangle(0, 720, 1280, 28, 0xe8f3ff, 1)
      .setOrigin(0, 1)
      .setDepth(5);

    // Falling snowflakes
    for (let i = 0; i < 48; i++) {
      const depthScale = 0.35 + Math.random() * 0.75;
      const flake = this.add
        .image(Math.random() * 1280, Math.random() * 720, 'tex_snow')
        .setDepth(22)
        .setScale(depthScale)
        .setAlpha(0.35 + depthScale * 0.5);
      this.snowflakes.push({
        sprite: flake,
        speedY: 28 + depthScale * 54,
        speedX: 20 + depthScale * 48,
        swayAmp: 12 + Math.random() * 20,
        phase: Math.random() * Math.PI * 2,
      });
    }
  }

  private createPlayer(): void {
    this.sleighLanternGlow = this.add
      .image(this.sleighX, this.sleighY, 'tex_glow')
      .setDepth(17)
      .setBlendMode(Phaser.BlendModes.ADD)
      .setAlpha(0.62);

    this.turboAura = this.add.graphics().setDepth(17);

    this.sleigh = this.add
      .image(this.sleighX, this.sleighY, 'sleigh')
      .setOrigin(0.5, 0.5)
      .setDepth(18);

    this.createHelperElves();

    this.shieldBubble = this.add.graphics().setDepth(19);
    this.fxGfx = this.add.graphics().setDepth(20);
    this.speedLinesGfx = this.add.graphics().setDepth(21);
  }

  private createHelperElves(): void {
    const configs = [
      { key: 'helper_elf_a', offsetX: -78, offsetY: -34, phase: 0.4, cooldown: 1.8, tint: 0x9bffd6 },
      { key: 'helper_elf_b', offsetX: -98, offsetY: 26, phase: 3.1, cooldown: 4.2, tint: 0xffe48a },
    ];

    for (const cfg of configs) {
      const startX = this.sleighX + cfg.offsetX * this.s;
      const startY = this.sleighY + cfg.offsetY * this.s;

      const glow = this.add
        .image(startX, startY, 'tex_glow')
        .setDepth(16)
        .setBlendMode(Phaser.BlendModes.ADD)
        .setTint(cfg.tint)
        .setAlpha(0.42)
        .setScale(0.42 * this.s);

      const sprite = this.add
        .image(startX, startY, cfg.key)
        .setOrigin(0.5, 0.5)
        .setDepth(17)
        .setScale(0.175 * this.s);

      this.helperElves.push({
        sprite,
        glow,
        textureKey: cfg.key,
        offsetX: cfg.offsetX,
        offsetY: cfg.offsetY,
        phase: cfg.phase,
        x: startX,
        y: startY,
        vx: 0,
        vy: 0,
        state: 'formation',
        cooldown: cfg.cooldown,
        trailTimer: 0.08,
        targetGift: null,
        targetPowerUp: null,
        targetCottage: null,
      });
    }
  }

  private createHud(): void {
    this.hudContainer = this.add.container(0, 0).setDepth(30);

    this.hudPlateLeft = this.add.graphics();
    this.hudPlateCenter = this.add.graphics();
    this.hudContainer.add([this.hudPlateLeft, this.hudPlateCenter]);

    for (let i = 0; i < 3; i++) {
      const heart = this.add.image(0, 0, 'tex_heart_full').setOrigin(0.5, 0.5);
      this.heartIcons.push(heart);
      this.hudContainer.add(heart);
    }

    this.scoreLabel = this.add
      .text(0, 0, '0', {
        fontFamily: 'LilitaOne, sans-serif',
        fontSize: '28px',
        color: '#fff8e6',
        stroke: '#162544',
        strokeThickness: 4,
      })
      .setOrigin(0.5, 0.5);

    this.bestLabel = this.add
      .text(0, 0, 'BEST 0', {
        fontFamily: 'VarelaRound, sans-serif',
        fontSize: '13px',
        color: '#ffd466',
        stroke: '#0d1a33',
        strokeThickness: 3,
      })
      .setOrigin(0.5, 0.5);

    this.comboBadge = this.add
      .text(0, 0, 'COMBO x1', {
        fontFamily: 'LilitaOne, sans-serif',
        fontSize: '20px',
        color: '#ffd466',
        stroke: '#5e2300',
        strokeThickness: 4,
      })
      .setOrigin(0.5, 0.5);

    this.powerupBarBg = this.add.graphics();
    this.powerupBarText = this.add
      .text(0, 0, '', {
        fontFamily: 'LilitaOne, sans-serif',
        fontSize: '15px',
        color: '#ffffff',
        stroke: '#0b1630',
        strokeThickness: 3,
      })
      .setOrigin(0.5, 0.5);

    this.turboBarBg = this.add.graphics();
    this.turboBarText = this.add
      .text(0, 0, 'TURBO READY!', {
        fontFamily: 'LilitaOne, sans-serif',
        fontSize: '13px',
        color: '#fff8e6',
        stroke: '#0b1630',
        strokeThickness: 3,
      })
      .setOrigin(0.5, 0.5);

    this.hudContainer.add([
      this.scoreLabel,
      this.bestLabel,
      this.comboBadge,
      this.powerupBarBg,
      this.powerupBarText,
      this.turboBarBg,
      this.turboBarText,
    ]);
    this.hudContainer.setScrollFactor(0, 0, true);

    this.createMilestoneBanner();
  }

  private createMilestoneBanner(): void {
    this.milestoneBannerContainer = this.add.container(0, 0).setDepth(28);
    this.milestoneBannerBg = this.add.graphics();

    this.milestoneBannerTitle = this.add
      .text(0, -10, '10 GIFTS DELIVERED!', {
        fontFamily: 'LilitaOne, sans-serif',
        fontSize: '28px',
        color: '#fff9de',
        stroke: '#7a191c',
        strokeThickness: 6,
      })
      .setOrigin(0.5, 0.5);

    this.milestoneBannerSub = this.add
      .text(0, 18, 'HOORAY! HOLIDAY CHEER!  +250', {
        fontFamily: 'LilitaOne, sans-serif',
        fontSize: '16px',
        color: '#ffd466',
        stroke: '#162544',
        strokeThickness: 4,
      })
      .setOrigin(0.5, 0.5);

    this.milestoneBannerContainer.add([
      this.milestoneBannerBg,
      this.milestoneBannerTitle,
      this.milestoneBannerSub,
    ]);
    this.milestoneBannerContainer.setScrollFactor(0, 0, true);
    this.milestoneBannerContainer.setVisible(false).setAlpha(0);
  }

  private setupInput(): void {
    const kb = this.input.keyboard;
    if (kb) {
      this.keys = {
        up: kb.addKey(Phaser.Input.Keyboard.KeyCodes.UP),
        down: kb.addKey(Phaser.Input.Keyboard.KeyCodes.DOWN),
        w: kb.addKey(Phaser.Input.Keyboard.KeyCodes.W),
        s: kb.addKey(Phaser.Input.Keyboard.KeyCodes.S),
        space: kb.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE),
        shift: kb.addKey(Phaser.Input.Keyboard.KeyCodes.SHIFT),
      };
      kb.on('keydown-SPACE', () => {
        if (this.screen === 'playing') {
          this.dropGift();
        }
      });
      kb.on('keydown-SHIFT', () => {
        if (this.screen === 'playing') {
          this.activateTurbo();
        }
      });
      kb.on('keydown-E', () => {
        if (this.screen === 'playing') {
          this.activateTurbo();
        }
      });
      kb.on('keydown-RIGHT', () => {
        if (this.screen === 'playing') {
          this.activateTurbo();
        }
      });
    }

    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      if (this.screen !== 'playing') return;
      festiveAudio.unlockAndStartBgm();
      const mouseBtn = (pointer.event as MouseEvent | undefined)?.button;
      if (!pointer.wasTouch && (pointer.rightButtonDown() || mouseBtn === 2)) {
        this.activateTurbo();
        return;
      }

      this.pointerDown = true;
      this.pointerStartX = pointer.x;
      this.pointerStartY = pointer.y;
      this.pointerMoved = false;
      this.pointerIsTouch =
        pointer.wasTouch ||
        (pointer.event as PointerEvent | undefined)?.pointerType === 'touch';

      if (this.pointerIsTouch) {
        this.pointerTargetY = Phaser.Math.Clamp(pointer.y, this.minSleighY, this.maxSleighY);
      } else {
        // Desktop left mouse click drops a gift immediately
        this.dropGift();
      }
    });

    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (!this.pointerDown || this.screen !== 'playing') return;
      const dist = Phaser.Math.Distance.Between(
        this.pointerStartX,
        this.pointerStartY,
        pointer.x,
        pointer.y,
      );
      if (dist > 10) {
        this.pointerMoved = true;
      }
      if (this.pointerIsTouch) {
        this.pointerTargetY = Phaser.Math.Clamp(pointer.y, this.minSleighY, this.maxSleighY);
      }
    });

    this.input.on('pointerup', () => {
      if (this.pointerDown && this.pointerIsTouch && !this.pointerMoved && this.screen === 'playing') {
        // Quick tap on sky also drops a gift
        this.dropGift();
      }
      this.pointerDown = false;
      this.pointerTargetY = null;
    });
  }

  private handleResize(gameSize: Phaser.Structs.Size): void {
    const w = Math.max(320, gameSize.width);
    const h = Math.max(320, gameSize.height);
    this.viewW = w;
    this.viewH = h;
    this.cameras.main.setViewport(0, 0, w, h);

    // Responsive scale factor that works across 1280x720, 820x600, 844x390, and 390x844
    this.s = Phaser.Math.Clamp(Math.min(w / 980, h / 640), 0.5, 1.12);
    this.groundY = h - Math.round(10 * this.s);
    this.sleighX = Phaser.Math.Clamp(w * 0.21, 70 * this.s, 250);
    this.minSleighY = Math.max(82, Math.round(h * 0.145));
    this.maxSleighY = Math.max(this.minSleighY + 90, this.groundY - Math.round(168 * this.s));
    this.sleighY = Phaser.Math.Clamp(this.sleighY, this.minSleighY, this.maxSleighY);

    // Resize background TileSprites preserving aspect ratio cleanly
    const skyScale = Math.max(h / 1024, w / 2048);
    this.skyTile.setPosition(0, 0).setSize(w, h).setTileScale(skyScale, skyScale);

    const farH = Math.round(h * 0.62);
    const farScale = farH / 1024;
    this.hillsFarTile
      .setPosition(0, this.groundY + Math.round(18 * this.s))
      .setSize(w, farH)
      .setTileScale(farScale, farScale);

    const nearH = Math.round(h * 0.44);
    const nearScale = nearH / 1024;
    this.hillsNearTile
      .setPosition(0, this.groundY + Math.round(14 * this.s))
      .setSize(w, nearH)
      .setTileScale(nearScale, nearScale);

    this.snowGround.setPosition(0, h).setSize(w, Math.round(22 * this.s));

    // Reposition moon & stars
    this.moon
      .setPosition(w - Math.max(88, w * 0.14), Math.max(76, h * 0.17))
      .setScale(0.75 * this.s + 0.2);

    for (const st of this.stars) {
      st.sprite.setPosition(st.rx * w, st.ry * h);
    }

    // Resize sleigh & helper elves
    const sleighScale = 0.29 * this.s;
    this.currentSleighX = this.sleighX + this.sleighDashOffsetX + this.sleighWindOffsetX;
    this.sleigh.setPosition(this.currentSleighX, this.sleighY).setScale(sleighScale);
    this.sleighLanternGlow.setScale(0.85 * this.s);

    for (const elf of this.helperElves) {
      elf.sprite.setScale(0.175 * this.s);
      elf.glow.setScale(0.42 * this.s);
      if (elf.state === 'formation') {
        elf.x = this.currentSleighX + elf.offsetX * this.s;
        elf.y = this.sleighY + elf.offsetY * this.s;
        elf.sprite.setPosition(elf.x, elf.y);
        elf.glow.setPosition(elf.x, elf.y);
      }
    }

    // Rescale existing cottages to ground
    for (const c of this.cottages) {
      c.baseScale = 0.34 * this.s;
      c.sprite.setScale(c.baseScale).setY(this.groundY);
      this.syncCottageAccessories(c);
    }

    this.layoutHud();
  }

  private layoutHud(): void {
    const w = this.viewW;
    const compact = w < 560;
    const topY = compact ? 34 : 38;
    const plateH = compact ? 42 : 50;

    // Left plate: Hearts (clear of top-left safe margin)
    const leftX = compact ? 14 : 18;
    const leftW = compact ? 114 : 138;
    this.hudPlateLeft.clear();
    this.hudPlateLeft.fillStyle(0x0b1630, 0.8);
    this.hudPlateLeft.lineStyle(2, 0xffd466, 0.55);
    this.hudPlateLeft.fillRoundedRect(leftX, topY - plateH / 2, leftW, plateH, 14);
    this.hudPlateLeft.strokeRoundedRect(leftX, topY - plateH / 2, leftW, plateH, 14);

    const heartSpacing = compact ? 32 : 38;
    const heartStartX = leftX + leftW / 2 - heartSpacing;
    const heartScale = compact ? 0.72 : 0.86;
    for (let i = 0; i < 3; i++) {
      this.heartIcons[i].setPosition(heartStartX + i * heartSpacing, topY).setScale(heartScale);
    }

    // Turbo Boost meter sits cleanly directly beneath the left Hearts plate
    this.turboBarX = leftX;
    this.turboBarW = leftW;
    this.turboBarY = topY + plateH / 2 + (compact ? 16 : 19);
    this.turboBarText
      .setFontSize(compact ? '11.5px' : '13px')
      .setPosition(leftX + leftW / 2, this.turboBarY);

    // Center plate: Score + Best (leaving 72px on right for Mute button)
    const rightReserve = 72;
    const availCenterX = (leftX + leftW + (w - rightReserve)) * 0.5;
    const centerW = compact ? Math.min(182, w - leftW - rightReserve - 26) : 228;
    const centerX = Phaser.Math.Clamp(
      availCenterX,
      leftX + leftW + centerW / 2 + 8,
      w - rightReserve - centerW / 2 - 6,
    );

    this.hudPlateCenter.clear();
    this.hudPlateCenter.fillStyle(0x0b1630, 0.8);
    this.hudPlateCenter.lineStyle(2, 0xffd466, 0.55);
    this.hudPlateCenter.fillRoundedRect(centerX - centerW / 2, topY - plateH / 2, centerW, plateH, 14);
    this.hudPlateCenter.strokeRoundedRect(centerX - centerW / 2, topY - plateH / 2, centerW, plateH, 14);

    this.scoreLabel
      .setFontSize(compact ? '22px' : '27px')
      .setPosition(centerX, topY - (compact ? 6 : 7));
    this.bestLabel
      .setFontSize(compact ? '11px' : '12.5px')
      .setPosition(centerX, topY + (compact ? 12 : 14));

    // Combo badge sits directly below the center plate
    this.comboBadge
      .setFontSize(compact ? '17px' : '21px')
      .setPosition(centerX, topY + plateH / 2 + 16);

    // Power-up indicator bar sits below combo badge
    this.powerupBarText.setPosition(centerX, topY + plateH / 2 + 44);

    // Milestone banner positioned in upper-mid sky clear of top HUD
    if (this.milestoneBannerContainer) {
      const bannerY = Math.max(128, Math.round(this.viewH * 0.24));
      this.milestoneBannerContainer.setPosition(w * 0.5, bannerY);
    }
  }

  private refreshHud(): void {
    for (let i = 0; i < 3; i++) {
      this.heartIcons[i].setTexture(i < this.lives ? 'tex_heart_full' : 'tex_heart_empty');
    }
    this.scoreLabel.setText(this.score.toLocaleString());
    this.bestLabel.setText(`BEST ${Math.max(this.highScore, this.score).toLocaleString()}`);

    if (this.combo >= 2) {
      this.comboBadge.setVisible(true);
      this.comboBadge.setText(`COMBO x${this.combo}!`);
      this.comboBadge.setColor(this.combo >= 5 ? '#ff9f43' : '#ffd466');
    } else {
      this.comboBadge.setVisible(false);
    }

    // Reindeer Turbo Boost bar (top-left, under hearts)
    this.turboBarBg.clear();
    if (this.screen === 'playing') {
      const bx = this.turboBarX;
      const by = this.turboBarY;
      const bw = this.turboBarW;
      const bh = 22;
      const turboActive = this.turboRemaining > 0;
      const ratio = turboActive
        ? Phaser.Math.Clamp(this.turboRemaining / this.TURBO_DURATION, 0, 1)
        : Phaser.Math.Clamp(this.turboCharge / 100, 0, 1);
      const isReady = !turboActive && this.turboCharge >= 100;

      const fillCol = turboActive ? 0xff7b29 : isReady ? 0xffc83d : 0xd98a2b;
      const borderCol = turboActive ? 0x9bf6ff : isReady ? 0xffe885 : 0xffd466;
      const borderAlpha = turboActive || isReady ? 0.95 : 0.48;

      this.turboBarBg.fillStyle(0x0b1630, 0.85);
      this.turboBarBg.fillRoundedRect(bx, by - bh / 2, bw, bh, 10);
      if (ratio > 0.02) {
        const pulseAlpha = isReady ? 0.8 + Math.sin(this.simClock * 8) * 0.18 : 0.88;
        this.turboBarBg.fillStyle(fillCol, pulseAlpha);
        this.turboBarBg.fillRoundedRect(
          bx + 2,
          by - bh / 2 + 2,
          Math.max(8, (bw - 4) * ratio),
          bh - 4,
          8,
        );
      }
      this.turboBarBg.lineStyle(1.6, borderCol, borderAlpha);
      this.turboBarBg.strokeRoundedRect(bx, by - bh / 2, bw, bh, 10);

      this.turboBarText.setVisible(true);
      if (turboActive) {
        this.turboBarText.setText(`TURBO ${this.turboRemaining.toFixed(1)}s`).setColor('#ffffff');
      } else if (isReady) {
        this.turboBarText.setText('TURBO READY!').setColor('#fff8d6');
      } else {
        this.turboBarText.setText(`TURBO ${Math.floor(this.turboCharge)}%`).setColor('#d7e8ff');
      }

      gameEvents.emit('turbo:hud', {
        charge: this.turboCharge,
        active: turboActive,
        remaining: this.turboRemaining,
        maxDuration: this.TURBO_DURATION,
      });
    } else {
      this.turboBarText.setVisible(false);
    }

    // Power-up bar
    this.powerupBarBg.clear();
    const activeShield = this.shieldRemaining > 0;
    const activeMulti = this.multiRemaining > 0;
    if (this.screen === 'playing' && (activeShield || activeMulti)) {
      const cx = this.powerupBarText.x;
      const cy = this.powerupBarText.y;
      const barW = 166;
      const barH = 22;
      const ratio = activeShield
        ? Phaser.Math.Clamp(this.shieldRemaining / 7.5, 0, 1)
        : Phaser.Math.Clamp(this.multiRemaining / 8.5, 0, 1);
      const fillCol = activeShield ? 0x45c4ff : 0xffb830;
      const label = activeShield
        ? `STAR SHIELD ${this.shieldRemaining.toFixed(1)}s`
        : `MULTI-GIFT ${this.multiRemaining.toFixed(1)}s`;

      this.powerupBarBg.fillStyle(0x0b1630, 0.85);
      this.powerupBarBg.fillRoundedRect(cx - barW / 2, cy - barH / 2, barW, barH, 10);
      this.powerupBarBg.fillStyle(fillCol, 0.85);
      this.powerupBarBg.fillRoundedRect(
        cx - barW / 2 + 2,
        cy - barH / 2 + 2,
        Math.max(8, (barW - 4) * ratio),
        barH - 4,
        8,
      );
      this.powerupBarBg.lineStyle(1.5, 0xffffff, 0.5);
      this.powerupBarBg.strokeRoundedRect(cx - barW / 2, cy - barH / 2, barW, barH, 10);

      this.powerupBarText.setVisible(true).setText(label);
    } else {
      this.powerupBarText.setVisible(false);
    }
  }

  private setScreen(next: GameScreen): void {
    this.screen = next;
    this.hudContainer.setVisible(next === 'playing');
    if (next !== 'playing') {
      this.hideMilestoneBannerImmediate();
    }
    this.refreshHud();
    gameEvents.emit('screen:change', next);
  }

  private hideMilestoneBannerImmediate(): void {
    if (this.milestoneTween) {
      this.milestoneTween.stop();
      this.milestoneTween = null;
    }
    if (this.milestoneHideTimer) {
      this.milestoneHideTimer.remove(false);
      this.milestoneHideTimer = null;
    }
    if (this.milestoneBannerContainer) {
      this.milestoneBannerContainer.setVisible(false).setAlpha(0);
    }
  }

  public startNewRun(): void {
    festiveAudio.unlockAndStartBgm();
    festiveAudio.playUiClick();

    // Clear dynamic entities
    for (const g of this.gifts) g.sprite.destroy();
    this.gifts = [];
    for (const h of this.hazards) {
      h.sprite?.destroy();
      h.vfx?.destroy();
    }
    this.hazards = [];
    for (const p of this.powerups) {
      p.sprite.destroy();
      p.glow.destroy();
    }
    this.powerups = [];
    for (const pt of this.particles) pt.sprite.destroy();
    this.particles = [];
    for (const ai of this.turboAfterimages) ai.sprite.destroy();
    this.turboAfterimages = [];
    this.speedLines = [];
    this.shockwaves = [];
    for (const c of this.cottages) {
      c.sprite.destroy();
      c.glow?.destroy();
      c.chevron?.destroy();
    }
    this.cottages = [];

    // Reset run state
    this.score = 0;
    this.combo = 1;
    this.maxCombo = 1;
    this.lives = 3;
    this.giftsDelivered = 0;
    this.distance = 0;
    this.elapsedRun = 0;
    this.baseScrollSpeed = 235;
    this.scrollSpeed = this.baseScrollSpeed;

    this.sleighY = Phaser.Math.Linear(this.minSleighY, this.maxSleighY, 0.38);
    this.sleighVy = 0;
    this.sleighDashOffsetX = 0;
    this.sleighWindOffsetX = 0;
    this.currentSleighX = this.sleighX;
    this.invulnTimer = 0;
    this.hitFlashTimer = 0;
    this.dropCooldown = 0;
    this.shieldRemaining = 0;
    this.multiRemaining = 0;
    this.turboCharge = 100;
    this.turboRemaining = 0;
    this.turboGraceTimer = 0;
    this.hazardsSmashed = 0;
    this.milestonesReached = 0;
    this.elfAssists = 0;
    this.activeWind = null;
    this.windAudioCooldown = 0;
    this.afterimageTimer = 0;
    this.hazardSpawnTimer = 1.9;
    this.hazardSpawnCount = 0;
    this.powerupSpawnTimer = 9.0;

    this.sleigh.setPosition(this.currentSleighX, this.sleighY).setRotation(0).setAlpha(1);
    this.sleigh.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
    this.shieldBubble.clear();
    this.turboAura.clear();
    this.speedLinesGfx.clear();
    this.fxGfx.clear();
    this.hideMilestoneBannerImmediate();

    // Reset helper elves to formation behind the sleigh
    const initialCooldowns = [1.8, 4.2];
    this.helperElves.forEach((elf, idx) => {
      elf.state = 'formation';
      elf.cooldown = initialCooldowns[idx % initialCooldowns.length];
      elf.targetGift = null;
      elf.targetPowerUp = null;
      elf.targetCottage = null;
      elf.vx = 0;
      elf.vy = 0;
      elf.x = this.currentSleighX + elf.offsetX * this.s;
      elf.y = this.sleighY + elf.offsetY * this.s;
      elf.sprite.setPosition(elf.x, elf.y).setRotation(0).setFlipX(false).setScale(0.175 * this.s);
      elf.glow.setPosition(elf.x, elf.y).setScale(0.42 * this.s);
    });

    this.seedInitialCottages();
    this.setScreen('playing');
  }

  private seedInitialCottages(): void {
    this.nextCottageX = Math.round(140 * this.s);
    while (this.nextCottageX < this.viewW + 320 * this.s) {
      this.spawnCottage(this.nextCottageX, this.nextCottageX > this.sleighX + 120 * this.s);
      this.nextCottageX += Math.round((270 + Math.random() * 140) * this.s);
    }
  }

  private spawnCottage(x: number, allowTarget: boolean): void {
    const variant: 'a' | 'b' = Math.random() < 0.5 ? 'a' : 'b';
    const baseScale = 0.34 * this.s;
    const sprite = this.add
      .image(x, this.groundY, variant === 'a' ? 'cottage_a' : 'cottage_b')
      .setOrigin(0.5, 1)
      .setScale(baseScale)
      .setDepth(10);

    const hasTarget = allowTarget && Math.random() < 0.82;
    let glow: Phaser.GameObjects.Image | null = null;
    let chevron: Phaser.GameObjects.Image | null = null;

    if (hasTarget) {
      glow = this.add
        .image(x, this.groundY, 'tex_glow')
        .setDepth(11)
        .setBlendMode(Phaser.BlendModes.ADD)
        .setScale(0.75 * this.s)
        .setAlpha(0.8);

      chevron = this.add
        .image(x, this.groundY, 'tex_chevron')
        .setDepth(13)
        .setScale(0.62 * this.s);
    }

    const entity: CottageEntity = {
      sprite,
      variant,
      hasTarget,
      delivered: false,
      glow,
      chevron,
      smokeTimer: Math.random() * 0.5,
      baseScale,
    };
    this.syncCottageAccessories(entity);
    this.cottages.push(entity);
  }

  private getChimneyMouth(c: CottageEntity): { x: number; y: number } {
    const off = CHIMNEY_OFFSETS[c.variant];
    return {
      x: c.sprite.x + off.dx * c.baseScale,
      y: c.sprite.y + off.dy * c.baseScale,
    };
  }

  private syncCottageAccessories(c: CottageEntity): void {
    const mouth = this.getChimneyMouth(c);
    if (c.glow) {
      const pulse = 0.72 + Math.sin(this.simClock * 5.2 + c.sprite.x * 0.02) * 0.2;
      c.glow.setPosition(mouth.x, mouth.y - 4 * this.s).setScale(0.8 * this.s * pulse);
    }
    if (c.chevron) {
      const bob = Math.sin(this.simClock * 6 + c.sprite.x * 0.03) * 6 * this.s;
      c.chevron.setPosition(mouth.x, mouth.y - 38 * this.s + bob);
    }
  }

  public dropGift(): void {
    if (this.screen !== 'playing' || this.dropCooldown > 0) return;
    this.dropCooldown = 0.17;
    festiveAudio.playDrop();

    const spawnX = this.sleigh.x - 12 * this.s;
    const spawnY = this.sleigh.y + 14 * this.s;
    const forwardBase = this.scrollSpeed * 0.36;

    const spreads = this.multiRemaining > 0 ? [-95 * this.s, 0, 95 * this.s] : [0];
    for (let i = 0; i < spreads.length; i++) {
      const key = (this.giftsDelivered + i + Math.floor(Math.random() * 2)) % 2 === 0 ? 'gift_red' : 'gift_green';
      const spr = this.add
        .image(spawnX, spawnY, key)
        .setDepth(16)
        .setScale(0.145 * this.s);

      this.gifts.push({
        sprite: spr,
        vx: forwardBase + spreads[i],
        vy: 50 * this.s,
        rotSpeed: (Math.random() < 0.5 ? -1 : 1) * (2.2 + Math.random() * 2.2),
        active: true,
      });
    }

    // Subtle sleigh pop on drop
    this.tweens.add({
      targets: this.sleigh,
      scaleX: 0.29 * this.s * 1.07,
      scaleY: 0.29 * this.s * 0.93,
      duration: 75,
      yoyo: true,
      ease: 'Sine.easeOut',
    });
  }

  public activateTurbo(): boolean {
    if (this.screen !== 'playing' || this.turboRemaining > 0 || this.turboCharge < 100) {
      return false;
    }

    festiveAudio.unlockAndStartBgm();
    this.turboCharge = 0;
    this.turboRemaining = this.TURBO_DURATION;
    this.turboGraceTimer = 0;
    this.sleighWindOffsetX = 0;
    this.afterimageTimer = 0;

    festiveAudio.playTurboBoost();
    navigator.vibrate?.(25);
    this.cameras.main.shake(130, 0.006);

    // Rich golden burst & shockwave on activation
    this.spawnBurst(
      this.currentSleighX - 18 * this.s,
      this.sleighY,
      26,
      [0xffd466, 0xffae34, 0xfff8d6, 0xffffff],
      235,
    );
    this.shockwaves.push({
      x: this.currentSleighX,
      y: this.sleighY,
      radius: 16 * this.s,
      maxRadius: 108 * this.s,
      life: 0,
      maxLife: 0.36,
      color: 0xffd466,
    });
    this.spawnFloatingText(
      this.currentSleighX + 20 * this.s,
      this.sleighY - 46 * this.s,
      'REINDEER TURBO!',
      '#ffe27a',
      24,
    );

    // Seed immediate golden & motion-blur speed lines across the viewport
    for (let i = 0; i < 24; i++) {
      const roll = Math.random();
      this.speedLines.push({
        x: Math.random() * this.viewW,
        y: Math.random() * (this.groundY - 20 * this.s),
        len: (110 + Math.random() * 190) * this.s,
        speed: (1450 + Math.random() * 780) * this.s,
        alpha: 0.3 + Math.random() * 0.48,
        color: roll < 0.55 ? 0xffd466 : roll < 0.8 ? 0xfff6cf : 0xffaa33,
        thickness: (1.8 + Math.random() * 2.6) * this.s,
      });
    }

    this.refreshHud();
    return true;
  }

  private spawnHazard(): void {
    this.hazardSpawnCount += 1;
    let type: HazardType;
    // Guarantee early exposure to new weather hazards while keeping runs varied
    if (this.hazardSpawnCount === 2) {
      type = 'squall';
    } else if (this.hazardSpawnCount === 3) {
      type = 'wind';
    } else {
      const roll = Math.random();
      if (roll < 0.22) type = 'spire';
      else if (roll < 0.46) type = 'balloon';
      else if (roll < 0.73) type = 'squall';
      else type = 'wind';
    }

    const spawnX = this.viewW + 120 * this.s;
    const skySpan = Math.max(80, this.maxSleighY - this.minSleighY);

    if (type === 'spire') {
      const spr = this.add
        .image(spawnX, this.groundY + 8 * this.s, 'hazard_spire')
        .setOrigin(0.5, 1)
        .setScale(0.46 * this.s)
        .setDepth(15);

      this.hazards.push({
        sprite: spr,
        type,
        x: spawnX,
        y: spr.y,
        baseY: spr.y,
        phase: 0,
        bobAmp: 0,
        speedMult: 1.0,
        hitRadiusX: 32 * this.s,
        hitRadiusY: 82 * this.s,
        offsetY: -96 * this.s,
      });
    } else if (type === 'balloon') {
      // Pick an altitude away from lastHazardY to keep flight lanes fair
      let y = this.minSleighY + skySpan * (0.14 + Math.random() * 0.62);
      if (Math.abs(y - this.lastHazardY) < 70 * this.s) {
        y = this.minSleighY + skySpan * (y > this.minSleighY + skySpan * 0.5 ? 0.2 : 0.72);
      }
      this.lastHazardY = y;

      const spr = this.add
        .image(spawnX, y, 'hazard_balloon')
        .setOrigin(0.5, 0.5)
        .setScale(0.28 * this.s)
        .setDepth(15);

      this.hazards.push({
        sprite: spr,
        type,
        x: spawnX,
        y,
        baseY: y,
        phase: Math.random() * Math.PI * 2,
        bobAmp: 16 * this.s,
        speedMult: 1.06,
        hitRadiusX: 25 * this.s,
        hitRadiusY: 36 * this.s,
        offsetY: 0,
      });
    } else if (type === 'squall') {
      let y = this.minSleighY + skySpan * (0.18 + Math.random() * 0.64);
      if (Math.abs(y - this.lastHazardY) < 70 * this.s) {
        y = this.minSleighY + skySpan * (y > this.minSleighY + skySpan * 0.5 ? 0.22 : 0.74);
      }
      this.lastHazardY = y;

      const vfx = this.add.graphics().setDepth(14);
      const spr = this.add
        .image(spawnX, y, 'hazard_squall')
        .setOrigin(0.5, 0.5)
        .setScale(0.34 * this.s)
        .setDepth(15);

      this.hazards.push({
        sprite: spr,
        vfx,
        type,
        x: spawnX,
        y,
        baseY: y,
        phase: Math.random() * Math.PI * 2,
        bobAmp: 24 * this.s,
        speedMult: 1.12,
        hitRadiusX: 28 * this.s,
        hitRadiusY: 28 * this.s,
        offsetY: 0,
        vortexRadius: 118 * this.s,
        spinDir: Math.random() < 0.5 ? 1 : -1,
        buffetNotified: false,
        frostTimer: 0,
      });
    } else {
      // Directional icy wind gust ('up', 'down', or 'back')
      const dirs: WindDirection[] = ['up', 'down', 'back'];
      const windDir = dirs[Math.floor(Math.random() * dirs.length)];
      let y: number;
      if (windDir === 'up') {
        y = this.minSleighY + skySpan * (0.48 + Math.random() * 0.34);
      } else if (windDir === 'down') {
        y = this.minSleighY + skySpan * (0.18 + Math.random() * 0.34);
      } else {
        y = this.minSleighY + skySpan * (0.24 + Math.random() * 0.52);
      }
      this.lastHazardY = y;

      const vfx = this.add.graphics().setDepth(14);
      const isBack = windDir === 'back';

      this.hazards.push({
        sprite: null,
        vfx,
        type: 'wind',
        x: spawnX + 35 * this.s,
        y,
        baseY: y,
        phase: Math.random() * Math.PI * 2,
        bobAmp: 0,
        speedMult: isBack ? 1.24 : 1.05,
        hitRadiusX: (isBack ? 92 : 56) * this.s,
        hitRadiusY: (isBack ? 52 : 90) * this.s,
        offsetY: 0,
        windDir,
        buffetNotified: false,
        frostTimer: 0,
      });
    }
  }

  private spawnPowerUp(): void {
    const type: PowerUpType = Math.random() < 0.5 ? 'shield' : 'multi';
    const skySpan = Math.max(80, this.maxSleighY - this.minSleighY);
    const y = this.minSleighY + skySpan * (0.2 + Math.random() * 0.55);
    const x = this.viewW + 80 * this.s;

    const glow = this.add
      .image(x, y, 'tex_glow')
      .setDepth(14)
      .setBlendMode(Phaser.BlendModes.ADD)
      .setScale(0.75 * this.s)
      .setTint(type === 'shield' ? 0x6ce0ff : 0xffd466)
      .setAlpha(0.75);

    const sprite = this.add
      .image(x, y, type === 'shield' ? 'powerup_shield' : 'powerup_multi')
      .setDepth(15)
      .setScale(0.24 * this.s);

    this.powerups.push({
      sprite,
      glow,
      type,
      baseY: y,
      phase: Math.random() * Math.PI * 2,
    });
  }

  private spawnBurst(x: number, y: number, count: number, colors: number[], speed = 150): void {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const spd = (0.35 + Math.random() * 0.85) * speed * this.s;
      const tint = colors[i % colors.length];
      const spr = this.add
        .image(x, y, 'tex_sparkle')
        .setDepth(20)
        .setTint(tint)
        .setBlendMode(Phaser.BlendModes.ADD)
        .setScale((0.35 + Math.random() * 0.45) * this.s);

      this.particles.push({
        sprite: spr,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd - 35 * this.s,
        life: 0,
        maxLife: 0.45 + Math.random() * 0.35,
        startScale: spr.scaleX,
        endScale: 0.04,
        gravity: 220 * this.s,
        spin: (Math.random() - 0.5) * 6,
      });
    }
  }

  private spawnSmokePuff(x: number, y: number): void {
    const spr = this.add
      .image(x, y, 'tex_smoke')
      .setDepth(11)
      .setScale(0.45 * this.s)
      .setAlpha(0.55);

    this.particles.push({
      sprite: spr,
      vx: -this.scrollSpeed * 0.32 + (Math.random() - 0.5) * 18,
      vy: -(28 + Math.random() * 22) * this.s,
      life: 0,
      maxLife: 1.05 + Math.random() * 0.45,
      startScale: 0.42 * this.s,
      endScale: 1.25 * this.s,
      gravity: -8 * this.s,
      spin: 0,
    });
  }

  private spawnFloatingText(x: number, y: number, text: string, color = '#ffd466', fontSize = 24): void {
    const txt = this.add
      .text(x, y, text, {
        fontFamily: 'LilitaOne, sans-serif',
        fontSize: `${Math.round(fontSize * Math.max(0.75, this.s))}px`,
        color,
        stroke: '#162544',
        strokeThickness: 5,
      })
      .setOrigin(0.5, 0.5)
      .setDepth(25);

    this.tweens.add({
      targets: txt,
      y: y - 54 * this.s,
      alpha: 0,
      scaleX: 1.15,
      scaleY: 1.15,
      duration: 850,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy(),
    });
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.05);
    this.stepSimulation(dt);
  }

  public stepSimulation(dt: number): void {
    this.simClock += dt;

    const turboActive = this.screen === 'playing' && this.turboRemaining > 0;
    const speedMult = turboActive ? 1.92 : 1.0;

    // Gentle scroll speed even on title/gameover for living world backdrop
    const effectiveSpeed =
      this.screen === 'playing'
        ? this.scrollSpeed * speedMult * this.s
        : 95 * this.s;

    // Scroll parallax backgrounds
    this.skyTile.tilePositionX += effectiveSpeed * 0.06 * dt;
    this.hillsFarTile.tilePositionX += effectiveSpeed * 0.22 * dt;
    this.hillsNearTile.tilePositionX += effectiveSpeed * 0.52 * dt;

    // Twinkle stars
    for (const st of this.stars) {
      st.sprite.setAlpha(
        st.baseAlpha * (0.55 + 0.45 * Math.sin(this.simClock * st.speed + st.phase)),
      );
    }

    // Update falling snow (streaks faster during Turbo or Headwind)
    const snowExtraX = this.activeWind === 'back' ? 160 * this.s : 0;
    const snowExtraY =
      this.activeWind === 'up' ? -120 * this.s : this.activeWind === 'down' ? 120 * this.s : 0;
    for (const fl of this.snowflakes) {
      fl.sprite.y += (fl.speedY + snowExtraY) * dt;
      fl.sprite.x -= (fl.speedX + effectiveSpeed * 0.18 + snowExtraX) * dt;
      fl.sprite.x += Math.sin(this.simClock * 2 + fl.phase) * fl.swayAmp * dt;
      if (fl.sprite.y > this.viewH + 10) {
        fl.sprite.y = -10;
        fl.sprite.x = Math.random() * (this.viewW + 120);
      } else if (fl.sprite.y < -14) {
        fl.sprite.y = this.viewH + 6;
        fl.sprite.x = Math.random() * (this.viewW + 120);
      }
      if (fl.sprite.x < -12) {
        fl.sprite.x = this.viewW + 12;
      }
    }

    // Update cottages on all screens so village stays alive
    this.updateCottages(dt, effectiveSpeed);

    // Update particles, afterimages & shockwaves
    this.updateParticles(dt);
    this.updateTurboAfterimages(dt, effectiveSpeed, turboActive);
    this.updateShockwaves(dt);
    this.updateSpeedLines(dt, turboActive);

    if (this.screen !== 'playing') {
      this.turboAura.clear();
      // Gentle idle hover for sleigh & helper elves on title screen
      if (this.screen === 'title') {
        const hoverY =
          Phaser.Math.Linear(this.minSleighY, this.maxSleighY, 0.34) +
          Math.sin(this.simClock * 2.4) * 14 * this.s;
        this.sleighY = hoverY;
        this.currentSleighX = this.sleighX;
        this.sleigh.setPosition(this.currentSleighX, this.sleighY);
        this.sleigh.setRotation(Math.cos(this.simClock * 2.4) * 0.05);
        this.sleighLanternGlow
          .setPosition(this.currentSleighX + 44 * this.s, this.sleighY - 12 * this.s)
          .setScale(0.85 * this.s)
          .setAlpha(0.62)
          .clearTint();
        this.emitSleighTrail(dt);
        this.updateHelperElves(dt, effectiveSpeed, false);
      }
      return;
    }

    // --- ACTIVE GAMEPLAY ---
    this.elapsedRun += dt;
    this.distance += effectiveSpeed * dt;
    // Smooth speed progression over time + score
    const difficulty = Math.min(1, this.elapsedRun / 115 + this.score / 18000);
    this.scrollSpeed = this.baseScrollSpeed + difficulty * 185;

    if (this.dropCooldown > 0) this.dropCooldown -= dt;
    if (this.invulnTimer > 0) this.invulnTimer -= dt;
    if (this.turboGraceTimer > 0) this.turboGraceTimer -= dt;
    if (this.windAudioCooldown > 0) this.windAudioCooldown -= dt;
    if (this.shieldRemaining > 0) this.shieldRemaining = Math.max(0, this.shieldRemaining - dt);
    if (this.multiRemaining > 0) this.multiRemaining = Math.max(0, this.multiRemaining - dt);

    // Reindeer Turbo Boost timer & passive recharge
    if (this.turboRemaining > 0) {
      this.turboRemaining -= dt;
      if (this.turboRemaining <= 0) {
        this.turboRemaining = 0;
        this.turboGraceTimer = 0.35;
      }
    } else {
      this.turboCharge = Math.min(100, this.turboCharge + this.TURBO_RECHARGE_PER_SEC * dt);
    }

    // Horizontal sleigh offsets (forward surge during Turbo, backward push during Headwind)
    const targetDashX = this.turboRemaining > 0 ? 86 * this.s : 0;
    this.sleighDashOffsetX = Phaser.Math.Linear(
      this.sleighDashOffsetX,
      targetDashX,
      Math.min(1, dt * (this.turboRemaining > 0 ? 9 : 5)),
    );
    if (this.turboRemaining > 0) {
      this.sleighWindOffsetX = Phaser.Math.Linear(this.sleighWindOffsetX, 0, Math.min(1, dt * 12));
    } else if (this.activeWind !== 'back') {
      this.sleighWindOffsetX = Phaser.Math.Linear(this.sleighWindOffsetX, 0, Math.min(1, dt * 4.5));
    }
    this.currentSleighX = this.sleighX + this.sleighDashOffsetX + this.sleighWindOffsetX;

    if (this.hitFlashTimer > 0) {
      this.hitFlashTimer -= dt;
      if (this.hitFlashTimer <= 0) {
        this.sleigh.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
      }
    }

    // Sleigh blink during invulnerability (solid golden glow during Turbo)
    if (this.turboRemaining > 0) {
      this.sleigh.setAlpha(1);
    } else if (this.invulnTimer > 0) {
      this.sleigh.setAlpha(Math.sin(this.simClock * 28) > 0 ? 1 : 0.38);
    } else {
      this.sleigh.setAlpha(1);
    }

    // Steering input (keyboard + gamepad + touch drag)
    this.updatePlayerSteering(dt);
    this.emitSleighTrail(dt);
    this.drawTurboAura();
    this.drawShieldBubble();

    // Update falling gifts & chimney scoring
    this.updateGifts(dt, effectiveSpeed);

    // Spawn & update hazards (spires, balloons, swirling squalls, icy winds)
    this.hazardSpawnTimer -= dt;
    if (this.hazardSpawnTimer <= 0) {
      this.spawnHazard();
      const minGap = Phaser.Math.Linear(1.8, 0.92, difficulty);
      const maxGap = Phaser.Math.Linear(2.55, 1.42, difficulty);
      this.hazardSpawnTimer = minGap + Math.random() * (maxGap - minGap);
    }
    this.updateHazards(dt, effectiveSpeed);

    // Spawn & update power-ups
    this.powerupSpawnTimer -= dt;
    if (this.powerupSpawnTimer <= 0) {
      this.spawnPowerUp();
      this.powerupSpawnTimer = 11 + Math.random() * 5.5;
    }
    this.updatePowerUps(dt, effectiveSpeed);

    // Update flying helper elves (formation + gift rescue + distant power-up fetch)
    this.updateHelperElves(dt, effectiveSpeed, turboActive);

    this.refreshHud();
  }

  private updatePlayerSteering(dt: number): void {
    let moveDir = 0;

    if (this.keys) {
      if (this.keys.up.isDown || this.keys.w.isDown) moveDir -= 1;
      if (this.keys.down.isDown || this.keys.s.isDown) moveDir += 1;
    }

    // Hardware gamepad support
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    for (let i = 0; i < pads.length; i++) {
      const gp = pads[i];
      if (!gp) continue;
      const axisY = gp.axes[1] ?? 0;
      if (Math.abs(axisY) > 0.18) {
        moveDir = Phaser.Math.Clamp(axisY, -1, 1);
      } else {
        if (gp.buttons[12]?.pressed) moveDir = -1;
        if (gp.buttons[13]?.pressed) moveDir = 1;
      }
      const dropPressed = Boolean(
        gp.buttons[0]?.pressed || gp.buttons[2]?.pressed || gp.buttons[5]?.pressed,
      );
      if (dropPressed && !this.prevGamepadDrop) {
        this.dropGift();
      }
      this.prevGamepadDrop = dropPressed;

      const turboPressed = Boolean(
        gp.buttons[1]?.pressed ||
          gp.buttons[3]?.pressed ||
          gp.buttons[4]?.pressed ||
          gp.buttons[6]?.pressed ||
          gp.buttons[7]?.pressed,
      );
      if (turboPressed && !this.prevGamepadTurbo) {
        this.activateTurbo();
      }
      this.prevGamepadTurbo = turboPressed;
      break;
    }

    const maxSpeed = (this.turboRemaining > 0 ? 500 : 430) * this.s;
    if (this.pointerTargetY !== null) {
      const diff = this.pointerTargetY - this.sleighY;
      const desiredVy = Phaser.Math.Clamp(diff * 10, -maxSpeed * 1.25, maxSpeed * 1.25);
      this.sleighVy = Phaser.Math.Linear(this.sleighVy, desiredVy, Math.min(1, dt * 16));
    } else if (moveDir !== 0) {
      const targetVy = moveDir * maxSpeed;
      this.sleighVy = Phaser.Math.Linear(this.sleighVy, targetVy, Math.min(1, dt * 12));
    } else {
      this.sleighVy *= Math.pow(0.0012, dt);
      if (Math.abs(this.sleighVy) < 2) this.sleighVy = 0;
    }

    this.sleighY += this.sleighVy * dt;
    if (this.sleighY < this.minSleighY) {
      this.sleighY = this.minSleighY;
      if (this.sleighVy < 0) this.sleighVy = 0;
    } else if (this.sleighY > this.maxSleighY) {
      this.sleighY = this.maxSleighY;
      if (this.sleighVy > 0) this.sleighVy = 0;
    }

    this.sleigh.setPosition(this.currentSleighX, this.sleighY);
    const targetRot = Phaser.Math.Clamp((this.sleighVy / Math.max(1, maxSpeed)) * 0.24, -0.25, 0.25);
    this.sleigh.setRotation(Phaser.Math.Linear(this.sleigh.rotation, targetRot, Math.min(1, dt * 14)));

    const lanternGlowScale = this.turboRemaining > 0 ? 1.56 * this.s : 0.85 * this.s;
    const lanternGlowAlpha = this.turboRemaining > 0 ? 0.96 : 0.62;
    this.sleighLanternGlow
      .setPosition(
        this.currentSleighX + 44 * this.s,
        this.sleighY - 10 * this.s + this.sleigh.rotation * 45 * this.s,
      )
      .setScale(lanternGlowScale)
      .setAlpha(lanternGlowAlpha);
    if (this.turboRemaining > 0) {
      this.sleighLanternGlow.setTint(0xffbe3b);
    } else {
      this.sleighLanternGlow.clearTint();
    }
  }

  private emitSleighTrail(dt: number): void {
    this.trailTimer -= dt;
    if (this.trailTimer > 0) return;

    const isTurbo = this.screen === 'playing' && this.turboRemaining > 0;
    this.trailTimer = isTurbo ? 0.012 : 0.032;

    if (this.particles.length > 260) return;

    if (isTurbo) {
      const goldPalette = [0xffd466, 0xffaa2b, 0xfff8d6, 0xffffff, 0xffbe3b];

      // 1. Sparkling golden/amber/white star particles
      for (let i = 0; i < 2; i++) {
        const tint = goldPalette[Math.floor(Math.random() * goldPalette.length)];
        const spr = this.add
          .image(
            this.currentSleighX - (36 + Math.random() * 22) * this.s,
            this.sleighY + (Math.random() - 0.5) * 40 * this.s,
            'tex_sparkle',
          )
          .setDepth(17)
          .setBlendMode(Phaser.BlendModes.ADD)
          .setTint(tint)
          .setScale((0.4 + Math.random() * 0.44) * this.s);

        this.particles.push({
          sprite: spr,
          vx: -this.scrollSpeed * (1.55 + Math.random() * 0.55) * this.s,
          vy: (Math.random() - 0.5) * 64 * this.s,
          life: 0,
          maxLife: 0.36 + Math.random() * 0.24,
          startScale: spr.scaleX,
          endScale: 0.03,
          gravity: 0,
          spin: (Math.random() < 0.5 ? -1 : 1) * (6 + Math.random() * 6),
        });
      }

      // 2. Glowing golden stardust orbs
      const dustSpr = this.add
        .image(
          this.currentSleighX - (30 + Math.random() * 24) * this.s,
          this.sleighY + (Math.random() - 0.5) * 32 * this.s,
          'tex_stardust',
        )
        .setDepth(17)
        .setBlendMode(Phaser.BlendModes.ADD)
        .setTint(Math.random() < 0.65 ? 0xffd466 : 0xff9f2e)
        .setScale((0.55 + Math.random() * 0.45) * this.s);

      this.particles.push({
        sprite: dustSpr,
        vx: -this.scrollSpeed * (1.25 + Math.random() * 0.4) * this.s,
        vy: (Math.random() - 0.5) * 42 * this.s,
        life: 0,
        maxLife: 0.42 + Math.random() * 0.2,
        startScale: dustSpr.scaleX,
        endScale: 0.05,
        gravity: 0,
        spin: 0,
        baseAlpha: 0.9,
      });

      // 3. Elongated high-speed golden streak particles
      const streakSpr = this.add
        .image(
          this.currentSleighX - (42 + Math.random() * 20) * this.s,
          this.sleighY + (Math.random() - 0.5) * 36 * this.s,
          'tex_streak',
        )
        .setDepth(17)
        .setBlendMode(Phaser.BlendModes.ADD)
        .setTint(Math.random() < 0.5 ? 0xffe484 : 0xffb338)
        .setScale((0.75 + Math.random() * 0.7) * this.s, (0.45 + Math.random() * 0.4) * this.s);

      this.particles.push({
        sprite: streakSpr,
        vx: -this.scrollSpeed * (2.15 + Math.random() * 0.6) * this.s,
        vy: (Math.random() - 0.5) * 18 * this.s,
        life: 0,
        maxLife: 0.22 + Math.random() * 0.14,
        startScale: streakSpr.scaleX,
        endScale: 0.25 * this.s,
        gravity: 0,
        spin: 0,
        baseAlpha: 0.88,
      });
      return;
    }

    // Normal festive sparkle trail
    const tint =
      this.shieldRemaining > 0 ? 0x70e5ff : Math.random() < 0.65 ? 0xffd966 : 0xffffff;

    const spr = this.add
      .image(
        this.currentSleighX - 46 * this.s + (Math.random() - 0.5) * 14 * this.s,
        this.sleighY + 12 * this.s + (Math.random() - 0.5) * 14 * this.s,
        'tex_sparkle',
      )
      .setDepth(17)
      .setBlendMode(Phaser.BlendModes.ADD)
      .setTint(tint)
      .setScale((0.26 + Math.random() * 0.24) * this.s);

    this.particles.push({
      sprite: spr,
      vx: -this.scrollSpeed * 0.55 * this.s,
      vy: (Math.random() - 0.5) * 26 * this.s,
      life: 0,
      maxLife: 0.42 + Math.random() * 0.2,
      startScale: spr.scaleX,
      endScale: 0.02,
      gravity: 10 * this.s,
      spin: 3,
    });
  }

  private updateTurboAfterimages(dt: number, effectiveSpeed: number, turboActive: boolean): void {
    if (turboActive) {
      this.afterimageTimer -= dt;
      if (this.afterimageTimer <= 0 && this.turboAfterimages.length < 10) {
        this.afterimageTimer = 0.032;
        const ghost = this.add
          .image(this.currentSleighX - 6 * this.s, this.sleighY, 'sleigh')
          .setOrigin(0.5, 0.5)
          .setDepth(17)
          .setRotation(this.sleigh.rotation)
          .setScale(this.sleigh.scaleX * 1.07, this.sleigh.scaleY * 0.96)
          .setBlendMode(Phaser.BlendModes.ADD)
          .setTint(this.turboAfterimages.length % 2 === 0 ? 0xffd466 : 0xffa726)
          .setAlpha(0.46);

        this.turboAfterimages.push({
          sprite: ghost,
          life: 0,
          maxLife: 0.25,
          startAlpha: 0.46,
          vx: -effectiveSpeed * 0.48,
        });
      }
    }

    for (let i = this.turboAfterimages.length - 1; i >= 0; i--) {
      const ai = this.turboAfterimages[i];
      ai.life += dt;
      if (ai.life >= ai.maxLife) {
        ai.sprite.destroy();
        this.turboAfterimages.splice(i, 1);
        continue;
      }
      const t = ai.life / ai.maxLife;
      ai.sprite.x += ai.vx * dt;
      ai.sprite.setAlpha(ai.startAlpha * (1 - t) * (1 - t));
      ai.sprite.scaleX += dt * 0.14 * this.s;
    }
  }

  private drawTurboAura(): void {
    this.turboAura.clear();
    if (this.turboRemaining <= 0) return;

    const pulse = 1 + Math.sin(this.simClock * 24) * 0.08;
    const cx = this.currentSleighX;
    const cy = this.sleighY;

    // Tapering golden motion-blur slipstream ribbons trailing behind sleigh
    const tailLen = 195 * this.s * pulse;
    this.turboAura.fillStyle(0xffaa2b, 0.2);
    this.turboAura.beginPath();
    this.turboAura.moveTo(cx - 10 * this.s, cy - 28 * this.s);
    this.turboAura.lineTo(cx - tailLen, cy - 6 * this.s);
    this.turboAura.lineTo(cx - tailLen, cy + 6 * this.s);
    this.turboAura.lineTo(cx - 10 * this.s, cy + 28 * this.s);
    this.turboAura.closePath();
    this.turboAura.fillPath();

    this.turboAura.fillStyle(0xfff0a8, 0.22);
    this.turboAura.beginPath();
    this.turboAura.moveTo(cx - 4 * this.s, cy - 15 * this.s);
    this.turboAura.lineTo(cx - tailLen * 0.78, cy - 2 * this.s);
    this.turboAura.lineTo(cx - tailLen * 0.78, cy + 2 * this.s);
    this.turboAura.lineTo(cx - 4 * this.s, cy + 15 * this.s);
    this.turboAura.closePath();
    this.turboAura.fillPath();

    // Blazing golden slipstream aura around reindeer & sleigh
    this.turboAura.fillStyle(0xffaa2b, 0.24);
    this.turboAura.fillEllipse(cx + 8 * this.s, cy, 186 * this.s * pulse, 80 * this.s * pulse);
    this.turboAura.fillStyle(0xffe885, 0.3);
    this.turboAura.fillEllipse(cx + 18 * this.s, cy, 138 * this.s * pulse, 54 * this.s * pulse);

    // Aerodynamic nose shock-cone streaks
    this.turboAura.lineStyle(3.4 * this.s, 0xfff5c0, 0.88);
    this.turboAura.beginPath();
    this.turboAura.moveTo(cx - 60 * this.s, cy - 31 * this.s * pulse);
    this.turboAura.lineTo(cx + 78 * this.s * pulse, cy);
    this.turboAura.lineTo(cx - 60 * this.s, cy + 31 * this.s * pulse);
    this.turboAura.strokePath();

    this.turboAura.lineStyle(2.2 * this.s, 0xffd466, 0.72);
    this.turboAura.beginPath();
    this.turboAura.moveTo(cx - 44 * this.s, cy - 22 * this.s * pulse);
    this.turboAura.lineTo(cx + 90 * this.s * pulse, cy);
    this.turboAura.lineTo(cx - 44 * this.s, cy + 22 * this.s * pulse);
    this.turboAura.strokePath();
  }

  private drawShieldBubble(): void {
    this.shieldBubble.clear();
    if (this.shieldRemaining <= 0) return;
    const pulse = 1 + Math.sin(this.simClock * 8) * 0.05;
    const rx = 74 * this.s * pulse;
    const ry = 48 * this.s * pulse;
    this.shieldBubble.lineStyle(3 * this.s, 0x80e8ff, 0.85);
    this.shieldBubble.fillStyle(0x45c4ff, 0.16);
    this.shieldBubble.fillEllipse(this.currentSleighX, this.sleighY, rx * 2, ry * 2);
    this.shieldBubble.strokeEllipse(this.currentSleighX, this.sleighY, rx * 2, ry * 2);
  }

  private updateSpeedLines(dt: number, turboActive: boolean): void {
    this.speedLinesGfx.clear();

    if (turboActive) {
      // Subtle golden motion-blur speed wash along top & bottom viewport edges
      const edgeH = Math.round(28 * this.s);
      const edgeAlpha = 0.1 + Math.sin(this.simClock * 18) * 0.03;
      this.speedLinesGfx.fillStyle(0xffc94d, edgeAlpha);
      this.speedLinesGfx.fillRect(0, 0, this.viewW, edgeH);
      this.speedLinesGfx.fillRect(0, this.viewH - edgeH, this.viewW, edgeH);

      if (this.speedLines.length < 40) {
        for (let i = 0; i < 4; i++) {
          const roll = Math.random();
          this.speedLines.push({
            x: this.viewW + Math.random() * 140,
            y: Math.random() * (this.groundY - 16 * this.s),
            len: (105 + Math.random() * 200) * this.s,
            speed: (1450 + Math.random() * 820) * this.s,
            alpha: 0.26 + Math.random() * 0.5,
            color: roll < 0.5 ? 0xffd466 : roll < 0.78 ? 0xfff8dc : roll < 0.9 ? 0xffa726 : 0xcdf3ff,
            thickness: (1.8 + Math.random() * 2.8) * this.s,
          });
        }
      }
    }

    for (let i = this.speedLines.length - 1; i >= 0; i--) {
      const ln = this.speedLines[i];
      ln.x -= ln.speed * dt;
      if (!turboActive) {
        ln.alpha -= dt * 2.4;
      }
      if (ln.x + ln.len < -24 || ln.alpha <= 0.02) {
        this.speedLines.splice(i, 1);
        continue;
      }
      this.speedLinesGfx.lineStyle(ln.thickness, ln.color, ln.alpha);
      this.speedLinesGfx.beginPath();
      this.speedLinesGfx.moveTo(ln.x, ln.y);
      this.speedLinesGfx.lineTo(ln.x + ln.len, ln.y);
      this.speedLinesGfx.strokePath();
    }
  }

  private updateShockwaves(dt: number): void {
    this.fxGfx.clear();
    for (let i = this.shockwaves.length - 1; i >= 0; i--) {
      const sw = this.shockwaves[i];
      sw.life += dt;
      if (sw.life >= sw.maxLife) {
        this.shockwaves.splice(i, 1);
        continue;
      }
      const t = sw.life / sw.maxLife;
      const r = Phaser.Math.Linear(sw.radius, sw.maxRadius, 1 - Math.pow(1 - t, 3));
      const alpha = (1 - t) * 0.9;
      this.fxGfx.lineStyle((4.5 - t * 3) * this.s, sw.color, alpha);
      this.fxGfx.strokeCircle(sw.x, sw.y, r);
    }
  }

  private updateCottages(dt: number, effectiveSpeed: number): void {
    let rightmostX = -999;

    for (let i = this.cottages.length - 1; i >= 0; i--) {
      const c = this.cottages[i];
      c.sprite.x -= effectiveSpeed * dt;
      this.syncCottageAccessories(c);

      // Gentle chimney smoke puffs
      c.smokeTimer -= dt;
      if (c.smokeTimer <= 0) {
        c.smokeTimer = c.hasTarget && !c.delivered ? 0.38 + Math.random() * 0.25 : 0.75 + Math.random() * 0.5;
        const mouth = this.getChimneyMouth(c);
        this.spawnSmokePuff(mouth.x, mouth.y - 6 * this.s);
      }

      if (c.sprite.x > rightmostX) rightmostX = c.sprite.x;

      if (c.sprite.x < -220 * this.s) {
        c.sprite.destroy();
        c.glow?.destroy();
        c.chevron?.destroy();
        this.cottages.splice(i, 1);
      }
    }

    // Spawn new cottages off the right edge
    if (rightmostX < this.viewW + 180 * this.s) {
      const gap = (265 + Math.random() * 145) * this.s;
      this.spawnCottage(Math.max(this.viewW + 120 * this.s, rightmostX + gap), true);
    }
  }

  private updateGifts(dt: number, effectiveSpeed: number): void {
    const gravity = 560 * this.s;

    for (let i = this.gifts.length - 1; i >= 0; i--) {
      const g = this.gifts[i];

      // Gifts currently carried by a flying helper elf are steered by the elf
      if (g.elfCarried) {
        g.sprite.rotation += g.rotSpeed * 0.5 * dt;
        continue;
      }

      g.vy += gravity * dt;

      // Star Shield magnetism: gently curve falling gifts toward nearest active chimney!
      if (this.shieldRemaining > 0) {
        let bestMouth: { x: number; y: number } | null = null;
        let bestDist = 175 * this.s;
        for (const c of this.cottages) {
          if (!c.hasTarget || c.delivered) continue;
          const m = this.getChimneyMouth(c);
          const d = Phaser.Math.Distance.Between(g.sprite.x, g.sprite.y, m.x, m.y);
          if (d < bestDist) {
            bestDist = d;
            bestMouth = m;
          }
        }
        if (bestMouth) {
          g.sprite.x = Phaser.Math.Linear(g.sprite.x, bestMouth.x, Math.min(1, dt * 7));
        }
      }

      g.sprite.x += (g.vx - effectiveSpeed * 0.55) * dt;
      g.sprite.y += g.vy * dt;
      g.sprite.rotation += g.rotSpeed * dt;

      // Check delivery against active chimneys
      let delivered = false;
      for (const c of this.cottages) {
        if (!c.hasTarget || c.delivered) continue;
        const mouth = this.getChimneyMouth(c);
        const dx = Math.abs(g.sprite.x - mouth.x);
        const dy = Math.abs(g.sprite.y - mouth.y);
        if (dx <= 44 * this.s && dy <= 34 * this.s) {
          this.handleGiftDelivered(c, mouth.x, mouth.y);
          delivered = true;
          break;
        }
      }

      if (delivered) {
        g.active = false;
        g.sprite.destroy();
        this.gifts.splice(i, 1);
        continue;
      }

      // Missed and hit the snowy ground
      if (g.sprite.y >= this.groundY - 6 * this.s) {
        this.spawnBurst(g.sprite.x, this.groundY - 6 * this.s, 7, [0xffffff, 0xcce8ff], 85);
        if (this.combo > 1) {
          this.spawnFloatingText(g.sprite.x, this.groundY - 34 * this.s, 'STREAK LOST', '#ff9aa2', 16);
        }
        this.combo = 1;
        festiveAudio.playMiss();
        g.active = false;
        g.sprite.destroy();
        this.gifts.splice(i, 1);
      } else if (g.sprite.x < -80 || g.sprite.x > this.viewW + 120) {
        g.active = false;
        g.sprite.destroy();
        this.gifts.splice(i, 1);
      }
    }
  }

  private handleGiftDelivered(c: CottageEntity, mx: number, my: number): void {
    c.delivered = true;
    c.glow?.destroy();
    c.glow = null;
    c.chevron?.destroy();
    c.chevron = null;

    const points = 100 * this.combo;
    this.score += points;
    this.giftsDelivered += 1;
    this.combo += 1;
    if (this.combo > this.maxCombo) this.maxCombo = this.combo;

    // Delivering gifts charges Reindeer Turbo Boost faster!
    if (this.turboRemaining <= 0) {
      this.turboCharge = Math.min(100, this.turboCharge + 18);
    }

    if (this.score > this.highScore) {
      this.highScore = this.score;
      void persistHighScore(this.highScore);
    }

    festiveAudio.playDeliver(this.combo - 1);

    // Juicy cottage squash-and-stretch pop
    this.tweens.add({
      targets: c.sprite,
      scaleX: c.baseScale * 1.14,
      scaleY: c.baseScale * 0.87,
      duration: 90,
      yoyo: true,
      ease: 'Back.easeOut',
    });

    // Festive sparkle burst + floating score/combo popups
    this.spawnBurst(mx, my - 6 * this.s, 18, [0xffd466, 0xff5e62, 0x55efc4, 0xffffff], 175);
    this.spawnFloatingText(mx, my - 24 * this.s, `+${points}`, '#fff4a3', 24);
    if (this.combo - 1 >= 2) {
      this.spawnFloatingText(mx, my - 56 * this.s, `COMBO x${this.combo - 1}!`, '#ff9f43', 22);
    }

    // Extra happy chimney smoke puffs
    for (let k = 0; k < 3; k++) {
      this.spawnSmokePuff(mx + (k - 1) * 8 * this.s, my - 10 * this.s);
    }

    // Celebrate every 10 successful gift deliveries!
    if (this.giftsDelivered > 0 && this.giftsDelivered % 10 === 0) {
      this.triggerMilestoneCelebration(this.giftsDelivered);
    }
  }

  private triggerMilestoneCelebration(count: number): void {
    this.milestonesReached += 1;

    const milestoneBonus = 250;
    this.score += milestoneBonus;
    if (this.score > this.highScore) {
      this.highScore = this.score;
      void persistHighScore(this.highScore);
    }

    const tierIndex = Math.floor(count / 10) - 1;
    const titles = [
      `${count} GIFTS DELIVERED!`,
      `${count} GIFTS! HOLIDAY HERO!`,
      `${count} GIFTS! NORTH POLE STAR!`,
      `${count} GIFTS! FESTIVE LEGEND!`,
    ];
    const subtitles = [
      `HOORAY! HOLIDAY CHEER!  +${milestoneBonus}`,
      `SLEIGH CREW CHEERS!  +${milestoneBonus}`,
      `WINTER VILLAGE CELEBRATES!  +${milestoneBonus}`,
      `UNSTOPPABLE HOLIDAY MAGIC!  +${milestoneBonus}`,
    ];
    const titleText = titles[tierIndex % titles.length];
    const subText = subtitles[tierIndex % subtitles.length];

    festiveAudio.playMilestoneFanfare();
    navigator.vibrate?.([20, 40, 25]);

    // Update & draw celebratory banner plaque
    const compact = this.viewW < 560;
    this.milestoneBannerTitle
      .setFontSize(compact ? '20px' : '28px')
      .setText(titleText)
      .setPosition(0, compact ? -9 : -11);
    this.milestoneBannerSub
      .setFontSize(compact ? '12.5px' : '15.5px')
      .setText(subText)
      .setPosition(0, compact ? 13 : 17);

    const plaqueW = Math.min(
      this.viewW - 32,
      Math.max(this.milestoneBannerTitle.width, this.milestoneBannerSub.width) + (compact ? 42 : 68),
    );
    const plaqueH = compact ? 62 : 76;

    this.milestoneBannerBg.clear();
    // Outer warm golden glow halo
    this.milestoneBannerBg.fillStyle(0xffd466, 0.22);
    this.milestoneBannerBg.fillRoundedRect(-plaqueW / 2 - 6, -plaqueH / 2 - 6, plaqueW + 12, plaqueH + 12, 22);
    // Rich festive crimson/navy banner body
    this.milestoneBannerBg.fillStyle(0x9e1f24, 0.94);
    this.milestoneBannerBg.fillRoundedRect(-plaqueW / 2, -plaqueH / 2, plaqueW, plaqueH, 18);
    // Inner subtle gold trim
    this.milestoneBannerBg.lineStyle(3, 0xffd466, 0.95);
    this.milestoneBannerBg.strokeRoundedRect(-plaqueW / 2, -plaqueH / 2, plaqueW, plaqueH, 18);

    // Stop any previous milestone animation cleanly
    this.hideMilestoneBannerImmediate();

    const baseY = Math.max(128, Math.round(this.viewH * 0.24));
    this.milestoneBannerContainer
      .setPosition(this.viewW * 0.5, baseY + 18)
      .setScale(0.45)
      .setAlpha(0)
      .setVisible(true);

    this.milestoneTween = this.tweens.add({
      targets: this.milestoneBannerContainer,
      y: baseY,
      scaleX: 1,
      scaleY: 1,
      alpha: 1,
      duration: 360,
      ease: 'Back.easeOut',
    });

    this.milestoneHideTimer = this.time.delayedCall(2150, () => {
      if (!this.milestoneBannerContainer) return;
      this.milestoneTween = this.tweens.add({
        targets: this.milestoneBannerContainer,
        y: baseY - 26,
        alpha: 0,
        scaleX: 0.92,
        scaleY: 0.92,
        duration: 420,
        ease: 'Cubic.easeIn',
        onComplete: () => {
          this.milestoneBannerContainer.setVisible(false);
        },
      });
    });

    // Screen-wide festive confetti, golden stars, and celebratory shockwave
    this.spawnMilestoneConfetti();
    this.shockwaves.push({
      x: this.currentSleighX,
      y: this.sleighY,
      radius: 18 * this.s,
      maxRadius: 130 * this.s,
      life: 0,
      maxLife: 0.5,
      color: 0xffd466,
    });
  }

  private spawnMilestoneConfetti(): void {
    const confettiColors = [0xff4757, 0x2ed573, 0xffd466, 0x70e5ff, 0xffffff, 0xff7eb6];
    const bannerY = Math.max(128, Math.round(this.viewH * 0.24));

    // Burst confetti & sparkles around the celebratory banner and across the upper sky
    for (let i = 0; i < 42; i++) {
      const fromBanner = i < 22;
      const sx = fromBanner
        ? this.viewW * 0.5 + (Math.random() - 0.5) * Math.min(340, this.viewW * 0.65)
        : Math.random() * this.viewW;
      const sy = fromBanner ? bannerY + (Math.random() - 0.5) * 32 : 20 + Math.random() * 60;
      const isStar = i % 4 === 0;
      const tint = confettiColors[i % confettiColors.length];

      const spr = this.add
        .image(sx, sy, isStar ? 'tex_sparkle' : 'tex_confetti')
        .setDepth(27)
        .setTint(tint)
        .setScale((isStar ? 0.45 + Math.random() * 0.45 : 0.75 + Math.random() * 0.65) * this.s);

      if (isStar) {
        spr.setBlendMode(Phaser.BlendModes.ADD);
      }

      this.particles.push({
        sprite: spr,
        vx: (Math.random() - 0.5) * (fromBanner ? 240 : 120) * this.s,
        vy: (fromBanner ? -110 - Math.random() * 110 : 40 + Math.random() * 90) * this.s,
        life: 0,
        maxLife: 1.55 + Math.random() * 0.9,
        startScale: spr.scaleX,
        endScale: spr.scaleX * 0.6,
        gravity: 210 * this.s,
        spin: (Math.random() < 0.5 ? -1 : 1) * (5 + Math.random() * 8),
        drag: 0.975,
        swayAmp: (38 + Math.random() * 44) * this.s,
        swayFreq: 4 + Math.random() * 3.5,
        phase: Math.random() * Math.PI * 2,
        baseAlpha: 1,
      });
    }
  }

  private findNearestTargetCottage(x: number, y: number): CottageEntity | null {
    let best: CottageEntity | null = null;
    let bestDist = Infinity;
    for (const c of this.cottages) {
      if (!c.hasTarget || c.delivered) continue;
      if (c.sprite.x < 32 * this.s || c.sprite.x > this.viewW - 24 * this.s) continue;
      const mouth = this.getChimneyMouth(c);
      const d = Phaser.Math.Distance.Between(x, y, mouth.x, mouth.y);
      if (d < bestDist) {
        bestDist = d;
        best = c;
      }
    }
    return best;
  }

  private findMissedGiftForElf(): { gift: GiftEntity; cottage: CottageEntity } | null {
    for (const g of this.gifts) {
      if (!g.active || g.elfClaimed || g.elfCarried) continue;
      if (g.vy < 75 * this.s) continue;
      if (g.sprite.y < this.groundY - 195 * this.s || g.sprite.y > this.groundY - 16 * this.s) {
        continue;
      }
      if (g.sprite.x < 24 * this.s || g.sprite.x > this.viewW - 40 * this.s) continue;

      const nearestCottage = this.findNearestTargetCottage(g.sprite.x, g.sprite.y);
      if (!nearestCottage) continue;

      const mouth = this.getChimneyMouth(nearestCottage);
      const dx = Math.abs(g.sprite.x - mouth.x);
      const dy = g.sprite.y - mouth.y;

      // Gift is about to miss if it's horizontally wide of the chimney or has dropped past mouth level
      const aboutToMiss = dx > 48 * this.s || dy > 16 * this.s;
      if (aboutToMiss && dx < 320 * this.s) {
        return { gift: g, cottage: nearestCottage };
      }
    }
    return null;
  }

  private findPowerUpForElf(): PowerUpEntity | null {
    for (const p of this.powerups) {
      if (p.elfClaimed) continue;
      if (p.sprite.x < 36 * this.s || p.sprite.x > this.viewW - 44 * this.s) continue;

      const dy = Math.abs(p.sprite.y - this.sleighY);
      const dx = p.sprite.x - this.currentSleighX;
      // Target distant power-ups high/low away from sleigh, or ones about to slip past the sleigh
      const isDistantVertical = dx > 40 * this.s && dx < this.viewW * 0.62 && dy > 95 * this.s;
      const isSlippingPast = dx <= 40 * this.s && dx > -95 * this.s && dy > 45 * this.s;
      if (isDistantVertical || isSlippingPast) {
        return p;
      }
    }
    return null;
  }

  private updateHelperElves(dt: number, effectiveSpeed: number, turboActive: boolean): void {
    const baseScale = 0.175 * this.s;

    for (const elf of this.helperElves) {
      const formationX =
        this.currentSleighX + (elf.offsetX - (turboActive ? 22 : 0)) * this.s;
      const bob = Math.sin(this.simClock * 4.6 + elf.phase) * 10 * this.s;
      const formationY = Phaser.Math.Clamp(
        this.sleighY + elf.offsetY * this.s + bob,
        this.minSleighY - 12 * this.s,
        this.maxSleighY + 18 * this.s,
      );

      // On title screen, elves simply cruise in bouncy formation behind the sleigh
      if (this.screen !== 'playing') {
        elf.x = Phaser.Math.Linear(elf.x, formationX, Math.min(1, dt * 8));
        elf.y = Phaser.Math.Linear(elf.y, formationY, Math.min(1, dt * 8));
        elf.sprite
          .setPosition(elf.x, elf.y)
          .setScale(baseScale, baseScale * (1 + Math.sin(this.simClock * 14 + elf.phase) * 0.04))
          .setRotation(Math.cos(this.simClock * 4.6 + elf.phase) * 0.09)
          .setFlipX(false);
        elf.glow.setPosition(elf.x, elf.y).setScale(0.42 * this.s);
        continue;
      }

      if (elf.cooldown > 0) {
        elf.cooldown = Math.max(0, elf.cooldown - dt);
      }

      let desiredX = formationX;
      let desiredY = formationY;
      let moveSpeed = 520 * this.s;

      if (elf.state === 'formation') {
        // Spring-follow smoothly in bouncy formation
        const prevX = elf.x;
        const prevY = elf.y;
        elf.x = Phaser.Math.Linear(elf.x, formationX, Math.min(1, dt * 7.5));
        elf.y = Phaser.Math.Linear(elf.y, formationY, Math.min(1, dt * 7.5));
        elf.vx = (elf.x - prevX) / Math.max(0.001, dt);
        elf.vy = (elf.y - prevY) / Math.max(0.001, dt);

        // When ready, check for a missed gift to rescue or a distant power-up to fetch
        if (elf.cooldown <= 0) {
          const missed = this.findMissedGiftForElf();
          if (missed) {
            missed.gift.elfClaimed = true;
            elf.targetGift = missed.gift;
            elf.targetCottage = missed.cottage;
            elf.state = 'catching_gift';
            festiveAudio.playElfChime();
            this.spawnBurst(elf.x, elf.y, 8, [0x9bffd6, 0xffd466, 0xffffff], 110);
          } else {
            const p = this.findPowerUpForElf();
            if (p) {
              p.elfClaimed = true;
              elf.targetPowerUp = p;
              elf.state = 'fetching_powerup';
              festiveAudio.playElfChime();
              this.spawnBurst(elf.x, elf.y, 8, [0x70e5ff, 0xffd466, 0xffffff], 110);
            }
          }
        }
      } else if (elf.state === 'catching_gift') {
        const g = elf.targetGift;
        if (!g || !g.active || !this.gifts.includes(g)) {
          elf.targetGift = null;
          elf.targetCottage = null;
          elf.state = 'returning';
        } else {
          desiredX = g.sprite.x;
          desiredY = g.sprite.y;
          moveSpeed = 820 * this.s;
          const dist = Phaser.Math.Distance.Between(elf.x, elf.y, desiredX, desiredY);

          // Cushion the gift's fall slightly when the elf is closing in for the catch
          if (dist < 85 * this.s && g.sprite.y > this.groundY - 42 * this.s) {
            g.vy = Math.min(g.vy, 20 * this.s);
          }

          if (dist <= 38 * this.s) {
            g.elfCarried = true;
            g.vx = 0;
            g.vy = 0;
            this.spawnBurst(g.sprite.x, g.sprite.y, 12, [0x9bffd6, 0xffd466, 0xffffff], 140);
            this.spawnFloatingText(elf.x, elf.y - 24 * this.s, 'ELF SAVE!', '#9bffd6', 18);
            festiveAudio.playElfChime();

            // Refresh nearest target chimney
            const target = this.findNearestTargetCottage(elf.x, elf.y);
            if (target) {
              elf.targetCottage = target;
              elf.state = 'delivering_gift';
            } else {
              // No target chimney left: sparkle pop & return
              g.active = false;
              const gIdx = this.gifts.indexOf(g);
              if (gIdx !== -1) this.gifts.splice(gIdx, 1);
              g.sprite.destroy();
              elf.targetGift = null;
              elf.targetCottage = null;
              elf.cooldown = 4.5;
              elf.state = 'returning';
            }
          } else {
            this.steerElfToward(elf, desiredX, desiredY, moveSpeed, dt);
          }
        }
      } else if (elf.state === 'delivering_gift') {
        const g = elf.targetGift;
        let c = elf.targetCottage;
        if (!g || !g.active || !this.gifts.includes(g)) {
          elf.targetGift = null;
          elf.targetCottage = null;
          elf.state = 'returning';
        } else {
          if (!c || c.delivered || !this.cottages.includes(c)) {
            c = this.findNearestTargetCottage(elf.x, elf.y);
            elf.targetCottage = c;
          }
          if (!c) {
            g.elfCarried = false;
            g.elfClaimed = false;
            elf.targetGift = null;
            elf.cooldown = 4.0;
            elf.state = 'returning';
          } else {
            const mouth = this.getChimneyMouth(c);
            desiredX = mouth.x;
            desiredY = mouth.y - 12 * this.s;
            moveSpeed = Math.max(860 * this.s, effectiveSpeed * 1.45);
            this.steerElfToward(elf, desiredX, desiredY, moveSpeed, dt);

            // Keep carried gift tucked right in front of the elf
            const facingDir = elf.vx < -30 ? -1 : 1;
            g.sprite.setPosition(elf.x + facingDir * 16 * this.s, elf.y + 8 * this.s);

            const dist = Phaser.Math.Distance.Between(elf.x, elf.y, desiredX, desiredY);
            if (dist <= 34 * this.s) {
              this.handleGiftDelivered(c, mouth.x, mouth.y);
              this.elfAssists += 1;
              this.spawnBurst(mouth.x, mouth.y - 10 * this.s, 14, [0x9bffd6, 0xffd466, 0xffffff], 165);
              g.active = false;
              const gIdx = this.gifts.indexOf(g);
              if (gIdx !== -1) this.gifts.splice(gIdx, 1);
              g.sprite.destroy();
              elf.targetGift = null;
              elf.targetCottage = null;
              elf.cooldown = 6.5;
              elf.state = 'returning';
            }
          }
        }
      } else if (elf.state === 'fetching_powerup') {
        const p = elf.targetPowerUp;
        const pIdx = p ? this.powerups.indexOf(p) : -1;
        if (!p || pIdx === -1) {
          elf.targetPowerUp = null;
          elf.state = 'returning';
        } else {
          desiredX = p.sprite.x;
          desiredY = p.sprite.y;
          moveSpeed = 790 * this.s;
          this.steerElfToward(elf, desiredX, desiredY, moveSpeed, dt);

          const dist = Phaser.Math.Distance.Between(elf.x, elf.y, desiredX, desiredY);
          if (dist <= 40 * this.s) {
            this.collectPowerUp(p, pIdx, true);
            this.elfAssists += 1;
            elf.targetPowerUp = null;
            elf.cooldown = 6.5;
            elf.state = 'returning';
          }
        }
      } else if (elf.state === 'returning') {
        moveSpeed = 700 * this.s;
        this.steerElfToward(elf, formationX, formationY, moveSpeed, dt);
        const dist = Phaser.Math.Distance.Between(elf.x, elf.y, formationX, formationY);
        if (dist <= 24 * this.s) {
          elf.state = 'formation';
        }
      }

      // Sync elf sprite visuals, playful wing flutter & fairy-dust trail
      const isDarting = elf.state !== 'formation';
      const flutter = 1 + Math.sin(this.simClock * (isDarting ? 24 : 14) + elf.phase) * 0.06;
      const flipLeft = isDarting && elf.vx < -40;
      const tilt = Phaser.Math.Clamp(elf.vy / (650 * this.s), -0.32, 0.32) * (flipLeft ? -1 : 1);

      elf.sprite
        .setPosition(elf.x, elf.y)
        .setScale(baseScale, baseScale * flutter)
        .setFlipX(flipLeft)
        .setRotation(Phaser.Math.Linear(elf.sprite.rotation, tilt, Math.min(1, dt * 14)));

      elf.glow
        .setPosition(elf.x, elf.y)
        .setScale((isDarting || turboActive ? 0.56 : 0.4) * this.s)
        .setAlpha(isDarting || turboActive ? 0.65 : 0.38);

      // Cute fairy-dust sparkles behind helper elf
      elf.trailTimer -= dt;
      if (elf.trailTimer <= 0 && this.particles.length < 260) {
        elf.trailTimer = isDarting ? 0.025 : turboActive ? 0.04 : 0.11;
        const spr = this.add
          .image(
            elf.x - (flipLeft ? -14 : 14) * this.s,
            elf.y + (Math.random() - 0.5) * 10 * this.s,
            'tex_sparkle',
          )
          .setDepth(16)
          .setBlendMode(Phaser.BlendModes.ADD)
          .setTint(turboActive ? 0xffd466 : elf.textureKey === 'helper_elf_a' ? 0x9bffd6 : 0xffe48a)
          .setScale(((isDarting ? 0.28 : 0.18) + Math.random() * 0.16) * this.s);

        this.particles.push({
          sprite: spr,
          vx: -effectiveSpeed * 0.35 + (Math.random() - 0.5) * 28 * this.s,
          vy: (Math.random() - 0.5) * 28 * this.s,
          life: 0,
          maxLife: isDarting ? 0.32 : 0.28,
          startScale: spr.scaleX,
          endScale: 0.02,
          gravity: 0,
          spin: 5,
        });
      }
    }
  }

  private steerElfToward(
    elf: HelperElfEntity,
    tx: number,
    ty: number,
    speed: number,
    dt: number,
  ): void {
    const dx = tx - elf.x;
    const dy = ty - elf.y;
    const dist = Math.hypot(dx, dy);
    if (dist < 0.001) return;
    const step = Math.min(dist, speed * dt);
    const nx = dx / dist;
    const ny = dy / dist;
    elf.vx = nx * speed;
    elf.vy = ny * speed;
    elf.x += nx * step;
    elf.y += ny * step;
  }

  private drawSquallVortex(h: HazardEntity): void {
    const g = h.vfx;
    if (!g) return;
    g.clear();

    const r = h.vortexRadius ?? 118 * this.s;
    const spin = this.simClock * 4.2 * (h.spinDir ?? 1) + h.phase;

    // Soft frosty aura fill indicating the pull/buffet zone
    g.fillStyle(0x9be7ff, 0.11);
    g.fillCircle(h.x, h.y, r);
    g.lineStyle(2 * this.s, 0xc7f2ff, 0.38);
    g.strokeCircle(h.x, h.y, r);

    // Three rotating swirling wind arcs
    for (let k = 0; k < 3; k++) {
      const a0 = spin + (k * Math.PI * 2) / 3;
      g.lineStyle(3.2 * this.s, k === 0 ? 0xffffff : 0x8be4ff, 0.65);
      g.beginPath();
      g.arc(h.x, h.y, r * 0.78, a0, a0 + 1.15, false);
      g.strokePath();

      g.lineStyle(2.4 * this.s, 0xeaf8ff, 0.55);
      g.beginPath();
      g.arc(h.x, h.y, r * 0.48, a0 + 0.5, a0 + 1.85, false);
      g.strokePath();
    }
  }

  private drawIcyWind(h: HazardEntity): void {
    const g = h.vfx;
    if (!g) return;
    g.clear();

    const dir = h.windDir ?? 'back';
    const rx = h.hitRadiusX;
    const ry = h.hitRadiusY;
    const x0 = h.x - rx;
    const y0 = h.y - ry;
    const w = rx * 2;
    const hgt = ry * 2;

    // Translucent icy-cyan wind corridor backdrop
    g.fillStyle(0x6ad4ff, 0.16);
    g.fillRoundedRect(x0, y0, w, hgt, 18 * this.s);
    g.lineStyle(2 * this.s, 0xb8f1ff, 0.45);
    g.strokeRoundedRect(x0, y0, w, hgt, 18 * this.s);

    // Animated blowing frost streaks & directional chevrons
    const phase = (this.simClock * 2.6 + h.phase) % 1;
    if (dir === 'up' || dir === 'down') {
      const sign = dir === 'up' ? -1 : 1;
      for (let i = 0; i < 5; i++) {
        const sx = x0 + ((i + 0.5) / 5) * w;
        const t = (phase + i * 0.21) % 1;
        const sy = dir === 'up' ? y0 + hgt - t * hgt : y0 + t * hgt;
        const streakLen = 30 * this.s;
        g.lineStyle(2.4 * this.s, i % 2 === 0 ? 0xffffff : 0x8be9ff, 0.72 * Math.sin(t * Math.PI));
        g.beginPath();
        g.moveTo(sx, sy);
        g.lineTo(sx, sy + sign * streakLen);
        g.strokePath();
      }
      // Three glowing directional chevrons
      for (let c = 0; c < 3; c++) {
        const t = (phase + c / 3) % 1;
        const cy = dir === 'up' ? y0 + hgt - 14 * this.s - t * (hgt - 28 * this.s) : y0 + 14 * this.s + t * (hgt - 28 * this.s);
        const alpha = 0.85 * Math.sin(t * Math.PI);
        const chevW = 16 * this.s;
        const chevH = 10 * this.s * sign;
        g.lineStyle(3.2 * this.s, 0xe8fbff, alpha);
        g.beginPath();
        g.moveTo(h.x - chevW, cy - chevH);
        g.lineTo(h.x, cy + chevH * 0.4);
        g.lineTo(h.x + chevW, cy - chevH);
        g.strokePath();
      }
    } else {
      // 'back' headwind jet blowing strongly right-to-left
      for (let i = 0; i < 5; i++) {
        const sy = y0 + ((i + 0.5) / 5) * hgt;
        const t = (phase + i * 0.19) % 1;
        const sx = x0 + w - t * w;
        const streakLen = 36 * this.s;
        g.lineStyle(2.4 * this.s, i % 2 === 0 ? 0xffffff : 0x8be9ff, 0.75 * Math.sin(t * Math.PI));
        g.beginPath();
        g.moveTo(sx, sy);
        g.lineTo(sx - streakLen, sy);
        g.strokePath();
      }
      // Three leftward chevrons
      for (let c = 0; c < 3; c++) {
        const t = (phase + c / 3) % 1;
        const cx = x0 + w - 16 * this.s - t * (w - 32 * this.s);
        const alpha = 0.88 * Math.sin(t * Math.PI);
        const chevW = 10 * this.s;
        const chevH = 15 * this.s;
        g.lineStyle(3.2 * this.s, 0xe8fbff, alpha);
        g.beginPath();
        g.moveTo(cx + chevW, h.y - chevH);
        g.lineTo(cx - chevW * 0.4, h.y);
        g.lineTo(cx + chevW, h.y + chevH);
        g.strokePath();
      }
    }
  }

  private destroyHazard(h: HazardEntity, idx: number): void {
    h.sprite?.destroy();
    h.vfx?.destroy();
    this.hazards.splice(idx, 1);
  }

  private smashHazard(h: HazardEntity, idx: number, hx: number, hy: number): void {
    this.hazardsSmashed += 1;
    const bonus = 100;
    this.score += bonus;
    if (this.score > this.highScore) {
      this.highScore = this.score;
      void persistHighScore(this.highScore);
    }

    const label = h.type === 'wind' ? `+${bonus} WIND SMASH!` : `+${bonus} TURBO SMASH!`;
    this.spawnBurst(hx, hy, 22, [0xffe27a, 0xff9f2e, 0x9bf6ff, 0xffffff], 230);
    this.shockwaves.push({
      x: hx,
      y: hy,
      radius: 14 * this.s,
      maxRadius: 92 * this.s,
      life: 0,
      maxLife: 0.32,
      color: 0xffe27a,
    });
    this.spawnFloatingText(hx, hy - 22 * this.s, label, '#ffe27a', 23);
    this.cameras.main.shake(110, 0.007);
    festiveAudio.playTurboSmash();
    navigator.vibrate?.(20);

    this.destroyHazard(h, idx);
  }

  private updateHazards(dt: number, effectiveSpeed: number): void {
    const sleighRx = 46 * this.s;
    const sleighRy = 22 * this.s;
    this.activeWind = null;

    for (let i = this.hazards.length - 1; i >= 0; i--) {
      const h = this.hazards[i];
      h.x -= effectiveSpeed * h.speedMult * dt;

      if (h.bobAmp > 0) {
        h.y = h.baseY + Math.sin(this.simClock * 2.5 + h.phase) * h.bobAmp;
      }

      if (h.sprite) {
        h.sprite.setPosition(h.x, h.y);
      }

      if (h.type === 'squall') {
        if (h.sprite) {
          h.sprite.rotation += (h.spinDir ?? 1) * 5.2 * dt;
        }
        this.drawSquallVortex(h);

        // Emit orbiting frost flake around vortex
        h.frostTimer = (h.frostTimer ?? 0) - dt;
        if (h.frostTimer <= 0) {
          h.frostTimer = 0.09;
          const ang = Math.random() * Math.PI * 2;
          const rad = (h.vortexRadius ?? 110 * this.s) * (0.45 + Math.random() * 0.45);
          const spr = this.add
            .image(h.x + Math.cos(ang) * rad, h.y + Math.sin(ang) * rad, 'tex_snow')
            .setDepth(16)
            .setTint(0xd6f6ff)
            .setScale((0.55 + Math.random() * 0.45) * this.s);
          this.particles.push({
            sprite: spr,
            vx: -Math.sin(ang) * 90 * (h.spinDir ?? 1) * this.s - effectiveSpeed * 0.4,
            vy: Math.cos(ang) * 90 * (h.spinDir ?? 1) * this.s,
            life: 0,
            maxLife: 0.45,
            startScale: spr.scaleX,
            endScale: 0.08,
            gravity: 0,
            spin: 4,
          });
        }
      } else if (h.type === 'wind') {
        this.drawIcyWind(h);

        // Emit subtle directional frost particles inside the wind corridor
        h.frostTimer = (h.frostTimer ?? 0) - dt;
        if (h.frostTimer <= 0) {
          h.frostTimer = 0.07;
          const px = h.x + (Math.random() * 2 - 1) * h.hitRadiusX * 0.8;
          const py = h.y + (Math.random() * 2 - 1) * h.hitRadiusY * 0.8;
          const spr = this.add
            .image(px, py, 'tex_snow')
            .setDepth(16)
            .setTint(0xb8f1ff)
            .setScale((0.45 + Math.random() * 0.4) * this.s);
          const wvx = h.windDir === 'back' ? -360 * this.s : -effectiveSpeed * 0.6;
          const wvy =
            h.windDir === 'up' ? -260 * this.s : h.windDir === 'down' ? 260 * this.s : (Math.random() - 0.5) * 40;
          this.particles.push({
            sprite: spr,
            vx: wvx,
            vy: wvy,
            life: 0,
            maxLife: 0.38,
            startScale: spr.scaleX,
            endScale: 0.05,
            gravity: 0,
            spin: 0,
          });
        }
      }

      const hx = h.x;
      const hy = h.y + h.offsetY;
      const dx = Math.abs(this.currentSleighX - hx);
      const dy = Math.abs(this.sleighY - hy);

      // --- ICY WIND GUST INTERACTION ---
      if (h.type === 'wind') {
        if (dx < sleighRx + h.hitRadiusX && dy < sleighRy + h.hitRadiusY) {
          if (this.turboRemaining > 0) {
            this.smashHazard(h, i, hx, hy);
            continue;
          } else if (this.shieldRemaining > 0) {
            this.score += 50;
            this.spawnBurst(hx, hy, 16, [0x70e5ff, 0xffffff, 0xffd466], 185);
            this.spawnFloatingText(hx, hy - 20 * this.s, '+50 SHIELD!', '#80e8ff', 21);
            festiveAudio.playShieldBash();
            this.destroyHazard(h, i);
            continue;
          } else {
            const dir = h.windDir ?? 'back';
            this.activeWind = dir;
            if (dir === 'up') {
              this.sleighVy -= 720 * this.s * dt;
            } else if (dir === 'down') {
              this.sleighVy += 720 * this.s * dt;
            } else {
              this.sleighWindOffsetX = Math.max(-64 * this.s, this.sleighWindOffsetX - 210 * this.s * dt);
              this.sleighVy += Math.sin(this.simClock * 18) * 180 * this.s * dt;
            }
            if (!h.buffetNotified) {
              h.buffetNotified = true;
              const callout =
                dir === 'up' ? 'ICY UPDRAFT!' : dir === 'down' ? 'ICY DOWNDRAFT!' : 'ICY HEADWIND!';
              this.spawnFloatingText(this.currentSleighX, this.sleighY - 40 * this.s, callout, '#9bf6ff', 19);
            }
            if (this.windAudioCooldown <= 0) {
              festiveAudio.playWindGust();
              this.windAudioCooldown = 0.65;
            }
          }
        }

        if (h.x < -190 * this.s) {
          this.destroyHazard(h, i);
        }
        continue;
      }

      // --- SWIRLING SNOW SQUALL OUTER VORTEX FIELD ---
      if (h.type === 'squall') {
        const vortexR = h.vortexRadius ?? 118 * this.s;
        const dist = Phaser.Math.Distance.Between(this.currentSleighX, this.sleighY, hx, hy);
        if (this.turboRemaining > 0 && dist < vortexR * 0.72) {
          this.smashHazard(h, i, hx, hy);
          continue;
        }
        if (dist < vortexR && this.shieldRemaining <= 0 && this.turboRemaining <= 0) {
          const pullStrength = (1 - dist / vortexR) * 560 * this.s;
          const dirY = hy > this.sleighY ? 1 : -1;
          const swirlTurbulence = Math.sin(this.simClock * 15 + h.phase) * 380 * this.s;
          this.sleighVy += (dirY * pullStrength + swirlTurbulence) * dt;
          this.sleigh.rotation += Math.sin(this.simClock * 20) * 0.04;
          if (!h.buffetNotified) {
            h.buffetNotified = true;
            this.spawnFloatingText(this.currentSleighX, this.sleighY - 40 * this.s, 'SNOW SQUALL!', '#c7f2ff', 19);
          }
          if (this.windAudioCooldown <= 0) {
            festiveAudio.playWindGust();
            this.windAudioCooldown = 0.65;
          }
        }
      }

      // --- CORE HAZARD COLLISION (SPIRE, BALLOON, SQUALL CORE) ---
      if (dx < sleighRx + h.hitRadiusX && dy < sleighRy + h.hitRadiusY) {
        if (this.turboRemaining > 0) {
          this.smashHazard(h, i, hx, hy);
          continue;
        } else if (this.shieldRemaining > 0) {
          // Shield bash!
          this.score += 50;
          this.spawnBurst(hx, hy, 16, [0x70e5ff, 0xffffff, 0xffd466], 185);
          this.spawnFloatingText(hx, hy - 20 * this.s, '+50 SHIELD!', '#80e8ff', 21);
          festiveAudio.playShieldBash();
          this.destroyHazard(h, i);
          continue;
        } else if (this.invulnTimer <= 0 && this.turboGraceTimer <= 0) {
          this.handlePlayerHit(hx, hy);
          this.destroyHazard(h, i);
          continue;
        }
      }

      if (h.x < -160 * this.s) {
        this.destroyHazard(h, i);
      }
    }
  }

  private handlePlayerHit(hx: number, hy: number): void {
    this.lives = Math.max(0, this.lives - 1);
    this.combo = 1;
    this.invulnTimer = 1.65;
    this.hitFlashTimer = 0.24;

    // Phaser 4 fill tint safeguard
    this.sleigh.setTint(0xff6b6b).setTintMode(Phaser.TintModes.FILL);
    this.cameras.main.shake(200, 0.011);
    this.spawnBurst(
      (this.currentSleighX + hx) * 0.5,
      (this.sleighY + hy) * 0.5,
      18,
      [0x99e6ff, 0xffffff, 0xff6b6b],
      190,
    );
    festiveAudio.playHit();
    navigator.vibrate?.(35);

    this.refreshHud();

    if (this.lives <= 0) {
      void this.triggerGameOver();
    }
  }

  private collectPowerUp(p: PowerUpEntity, idx: number, byElf: boolean): void {
    const px = p.sprite.x;
    const py = p.sprite.y;
    if (p.type === 'shield') {
      this.shieldRemaining = 7.5;
      this.spawnFloatingText(
        px,
        py - 16 * this.s,
        byElf ? 'ELF SHIELD!' : 'STAR SHIELD!',
        '#80e8ff',
        24,
      );
      this.spawnBurst(px, py, 20, [0x70e5ff, 0xffd466, 0xffffff], 175);
    } else {
      this.multiRemaining = 8.5;
      this.spawnFloatingText(
        px,
        py - 16 * this.s,
        byElf ? 'ELF MULTI-GIFT!' : 'MULTI-GIFT x3!',
        '#ffd466',
        24,
      );
      this.spawnBurst(px, py, 20, [0xffd466, 0xff5e62, 0x55efc4], 175);
    }

    // Power-ups also top up Turbo charge!
    if (this.turboRemaining <= 0) {
      this.turboCharge = Math.min(100, this.turboCharge + 25);
    }
    festiveAudio.playPowerUp(p.type);
    if (byElf) {
      festiveAudio.playElfChime();
    }
    navigator.vibrate?.(15);

    p.sprite.destroy();
    p.glow.destroy();
    this.powerups.splice(idx, 1);
  }

  private updatePowerUps(dt: number, effectiveSpeed: number): void {
    const collectRadius = 56 * this.s;

    for (let i = this.powerups.length - 1; i >= 0; i--) {
      const p = this.powerups[i];
      p.sprite.x -= effectiveSpeed * 0.88 * dt;
      const py = p.baseY + Math.sin(this.simClock * 3.6 + p.phase) * 14 * this.s;
      p.sprite.y = py;
      p.glow.setPosition(p.sprite.x, py);
      p.glow.setScale((0.72 + Math.sin(this.simClock * 6 + p.phase) * 0.14) * this.s);

      // Slight magnet pull toward sleigh when Star Shield is active
      if (this.shieldRemaining > 0) {
        const d = Phaser.Math.Distance.Between(this.currentSleighX, this.sleighY, p.sprite.x, py);
        if (d < 170 * this.s) {
          p.sprite.x = Phaser.Math.Linear(p.sprite.x, this.currentSleighX, Math.min(1, dt * 6));
          p.baseY = Phaser.Math.Linear(p.baseY, this.sleighY, Math.min(1, dt * 6));
        }
      }

      const dist = Phaser.Math.Distance.Between(this.currentSleighX, this.sleighY, p.sprite.x, p.sprite.y);
      if (dist <= collectRadius) {
        this.collectPowerUp(p, i, false);
        continue;
      }

      if (p.sprite.x < -100 * this.s) {
        p.sprite.destroy();
        p.glow.destroy();
        this.powerups.splice(i, 1);
      }
    }
  }

  private updateParticles(dt: number): void {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.life += dt;
      if (pt.life >= pt.maxLife) {
        pt.sprite.destroy();
        this.particles.splice(i, 1);
        continue;
      }
      const t = pt.life / pt.maxLife;
      if (pt.drag) {
        const damp = Math.pow(pt.drag, dt * 60);
        pt.vx *= damp;
      }
      pt.vy += pt.gravity * dt;
      const swayX =
        pt.swayAmp && pt.swayFreq
          ? Math.sin(this.simClock * pt.swayFreq + (pt.phase ?? 0)) * pt.swayAmp * dt
          : 0;
      pt.sprite.x += pt.vx * dt + swayX;
      pt.sprite.y += pt.vy * dt;
      pt.sprite.rotation += pt.spin * dt;
      const sc = Phaser.Math.Linear(pt.startScale, pt.endScale, t);
      if (pt.sprite.texture.key === 'tex_streak') {
        pt.sprite.setScale(sc, pt.sprite.scaleY * (1 - dt * 1.4));
      } else {
        pt.sprite.setScale(sc);
      }
      pt.sprite.setAlpha((pt.baseAlpha ?? 1) * (1 - t));
    }
  }

  private async triggerGameOver(): Promise<void> {
    this.setScreen('gameover');
    festiveAudio.playGameOver();

    const isNewBest = await persistHighScore(this.score);
    this.highScore = Math.max(this.highScore, getCachedHighScore(), this.score);

    const stats: GameOverStats = {
      score: this.score,
      highScore: this.highScore,
      isNewBest,
      giftsDelivered: this.giftsDelivered,
      maxCombo: this.maxCombo,
    };
    gameEvents.emit('game:over', stats);
  }

  public getStateSnapshot(): GameStateSnapshot {
    return {
      screen: this.screen,
      score: this.score,
      highScore: Math.max(this.highScore, this.score),
      combo: this.combo,
      maxCombo: this.maxCombo,
      lives: this.lives,
      giftsDelivered: this.giftsDelivered,
      distance: Math.round(this.distance),
      speed: Math.round(this.scrollSpeed * (this.turboRemaining > 0 ? 1.92 : 1)),
      shieldRemaining: Number(this.shieldRemaining.toFixed(2)),
      multiRemaining: Number(this.multiRemaining.toFixed(2)),
      turboCharge: Math.round(this.turboCharge),
      turboRemaining: Number(this.turboRemaining.toFixed(2)),
      turboActive: this.turboRemaining > 0,
      hazardsSmashed: this.hazardsSmashed,
      milestonesReached: this.milestonesReached,
      elfAssists: this.elfAssists,
      activeWind: this.activeWind,
      player: {
        x: Math.round(this.currentSleighX),
        y: Math.round(this.sleighY),
        vy: Math.round(this.sleighVy),
      },
    };
  }
}
