import { createAudio, type AudioManager } from '@pillowfort/web-kit/audio';
import type { PowerUpType } from './types';

class FestiveAudio {
  private manager: AudioManager;
  private bgmLoaded = false;
  private bgmStarted = false;

  constructor() {
    this.manager = createAudio({
      bgmVolume: 0.42,
      sfxVolume: 0.72,
      muteStorageKey: 'sleigh_dash_muted',
      defaultSfxMinGapMs: 35,
    });
  }

  public async preload(): Promise<void> {
    try {
      const res = await this.manager.load({
        bgm: 'assets/audio/bgm_festive.mp3',
      });
      this.bgmLoaded = res.loaded.includes('bgm');
    } catch {
      this.bgmLoaded = false;
    }
  }

  public unlockAndStartBgm(): void {
    this.manager.unlock();
    if (this.bgmLoaded && !this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, volume: 0.42, fadeMs: 600 });
    }
  }

  public isMuted(): boolean {
    return this.manager.isMuted();
  }

  public toggleMute(): boolean {
    this.manager.unlock();
    this.manager.toggleMute();
    if (!this.manager.isMuted() && this.bgmLoaded && !this.bgmStarted) {
      this.bgmStarted = true;
      this.manager.playBgm('bgm', { loop: true, volume: 0.42, fadeMs: 400 });
    }
    return this.manager.isMuted();
  }

  private getCtxAndBus(): { ctx: AudioContext; bus: GainNode } | null {
    if (this.manager.isMuted()) return null;
    const ctx = this.manager.context;
    const bus = this.manager.sfxGain;
    if (!ctx || !bus || ctx.state !== 'running') return null;
    return { ctx, bus };
  }

  private playBellTone(
    ctx: AudioContext,
    bus: GainNode,
    freq: number,
    startTime: number,
    duration: number,
    gainPeak: number,
    type: OscillatorType = 'triangle',
  ): void {
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(freq * 2, startTime);

    const g2 = ctx.createGain();
    g2.gain.setValueAtTime(0.28, startTime);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(gainPeak, startTime + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    osc2.connect(g2);
    g2.connect(gain);
    gain.connect(bus);

    osc.start(startTime);
    osc2.start(startTime);
    osc.stop(startTime + duration + 0.02);
    osc2.stop(startTime + duration + 0.02);
  }

  private getNoiseBuffer(ctx: AudioContext, durationSec: number): AudioBuffer {
    const bufSize = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
    const buffer = ctx.createBuffer(1, bufSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
    return buffer;
  }

  /**
   * Synthesizes a crisp cluster of metallic sleigh bells (jingle shake):
   * high-frequency inharmonic bell partials + bright metallic rattle transient.
   */
  private playJingleShake(
    ctx: AudioContext,
    bus: GainNode,
    startTime: number,
    intensity = 1.0,
    pitchScale = 1.0,
  ): void {
    const partials = [2793.83, 3520.0, 4186.01, 5274.04];
    for (let i = 0; i < partials.length; i++) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const t0 = startTime + i * 0.008;
      const dur = 0.09 + i * 0.015;
      osc.type = i % 2 === 0 ? 'sine' : 'triangle';
      osc.frequency.setValueAtTime(partials[i] * pitchScale * (0.985 + Math.random() * 0.03), t0);

      const peak = (0.045 - i * 0.007) * intensity;
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.linearRampToValueAtTime(Math.max(0.004, peak), t0 + 0.005);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

      osc.connect(gain);
      gain.connect(bus);
      osc.start(t0);
      osc.stop(t0 + dur + 0.015);
    }

    // Metallic rattle shimmer via high-passed noise burst
    const noise = ctx.createBufferSource();
    noise.buffer = this.getNoiseBuffer(ctx, 0.075);
    const hp = ctx.createBiquadFilter();
    hp.type = 'bandpass';
    hp.frequency.setValueAtTime(6200 * pitchScale, startTime);
    hp.Q.setValueAtTime(2.8, startTime);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.0001, startTime);
    nGain.gain.linearRampToValueAtTime(0.075 * intensity, startTime + 0.006);
    nGain.gain.exponentialRampToValueAtTime(0.0001, startTime + 0.07);

    noise.connect(hp);
    hp.connect(nGain);
    nGain.connect(bus);
    noise.start(startTime);
    noise.stop(startTime + 0.08);
  }

  public playDrop(): void {
    const ab = this.getCtxAndBus();
    if (!ab) return;
    const { ctx, bus } = ab;
    const now = ctx.currentTime;

    // Soft downward airy whoosh
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(540, now);
    osc.frequency.exponentialRampToValueAtTime(210, now + 0.14);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.12, now + 0.014);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    osc.connect(gain);
    gain.connect(bus);
    osc.start(now);
    osc.stop(now + 0.18);

    // Light double sleigh-bell chime/jingle
    this.playBellTone(ctx, bus, 1567.98, now, 0.11, 0.075, 'sine');
    this.playBellTone(ctx, bus, 2093.0, now + 0.032, 0.12, 0.065, 'sine');
    this.playJingleShake(ctx, bus, now + 0.01, 0.65, 1.05);
  }

  public playDeliver(combo: number): void {
    const ab = this.getCtxAndBus();
    if (!ab) return;
    const { ctx, bus } = ab;
    const now = ctx.currentTime;

    // Pentatonic festive chime ascending with combo
    const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5, 1174.66, 1318.51];
    const idx = Math.min(Math.max(0, combo - 1), scale.length - 1);
    const root = scale[idx];
    const pitchBoost = 1 + Math.min(combo - 1, 6) * 0.045;

    // Festive sleigh-bell double jingle
    this.playJingleShake(ctx, bus, now, 0.95, pitchBoost);
    this.playJingleShake(ctx, bus, now + 0.085, 0.78, pitchBoost * 1.08);

    // Warm resonant chord chime
    this.playBellTone(ctx, bus, root, now, 0.3, 0.19, 'triangle');
    this.playBellTone(ctx, bus, root * 1.25, now + 0.06, 0.32, 0.16, 'triangle');

    // Extra fanfare triad & sparkle bells on combo milestones
    if (combo >= 2) {
      this.playBellTone(ctx, bus, root * 1.5, now + 0.12, 0.36, 0.17, 'triangle');
    }
    if (combo >= 4) {
      this.playBellTone(ctx, bus, root * 2, now + 0.18, 0.42, 0.15, 'sine');
      this.playJingleShake(ctx, bus, now + 0.17, 0.85, pitchBoost * 1.15);
    }
  }

  public playMiss(): void {
    const ab = this.getCtxAndBus();
    if (!ab) return;
    const { ctx, bus } = ab;
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(190, now);
    osc.frequency.exponentialRampToValueAtTime(95, now + 0.15);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.15, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.16);
    osc.connect(gain);
    gain.connect(bus);
    osc.start(now);
    osc.stop(now + 0.18);
  }

  public playHit(): void {
    const ab = this.getCtxAndBus();
    if (!ab) return;
    const { ctx, bus } = ab;
    const now = ctx.currentTime;

    // Low impact bump
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(48, now + 0.24);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.24, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);
    osc.connect(gain);
    gain.connect(bus);
    osc.start(now);
    osc.stop(now + 0.28);

    // Icy noise burst
    const noise = ctx.createBufferSource();
    noise.buffer = this.getNoiseBuffer(ctx, 0.14);
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1400, now);
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.16, now);
    nGain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(bus);
    noise.start(now);
  }

  public playShieldBash(): void {
    const ab = this.getCtxAndBus();
    if (!ab) return;
    const { ctx, bus } = ab;
    const now = ctx.currentTime;
    this.playBellTone(ctx, bus, 880, now, 0.2, 0.18, 'sine');
    this.playBellTone(ctx, bus, 1318.5, now + 0.05, 0.24, 0.16, 'triangle');
    this.playJingleShake(ctx, bus, now + 0.02, 0.7, 1.1);
  }

  public playPowerUp(type: PowerUpType): void {
    const ab = this.getCtxAndBus();
    if (!ab) return;
    const { ctx, bus } = ab;
    const now = ctx.currentTime;
    const notes =
      type === 'shield'
        ? [523.25, 659.25, 783.99, 1046.5, 1318.51]
        : [587.33, 739.99, 880.0, 1174.66, 1479.98];
    notes.forEach((f, i) => {
      this.playBellTone(ctx, bus, f, now + i * 0.052, 0.28, 0.16, 'triangle');
    });
    // Shimmering ascending sleigh-bell jingle bursts
    this.playJingleShake(ctx, bus, now + 0.02, 0.85, 0.96);
    this.playJingleShake(ctx, bus, now + 0.12, 0.95, 1.08);
    this.playJingleShake(ctx, bus, now + 0.22, 0.8, 1.18);
  }

  public playTurboBoost(): void {
    const ab = this.getCtxAndBus();
    if (!ab) return;
    const { ctx, bus } = ab;
    const now = ctx.currentTime;

    // Punchy rising aerodynamic whoosh
    const noise = ctx.createBufferSource();
    noise.buffer = this.getNoiseBuffer(ctx, 0.42);
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(340, now);
    filter.frequency.exponentialRampToValueAtTime(2800, now + 0.22);
    filter.frequency.exponentialRampToValueAtTime(900, now + 0.4);
    filter.Q.setValueAtTime(1.6, now);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.001, now);
    nGain.gain.linearRampToValueAtTime(0.26, now + 0.05);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(bus);
    noise.start(now);

    // Rising power sweep
    const sweep = ctx.createOscillator();
    const sGain = ctx.createGain();
    sweep.type = 'sawtooth';
    sweep.frequency.setValueAtTime(180, now);
    sweep.frequency.exponentialRampToValueAtTime(740, now + 0.2);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(1600, now);
    sGain.gain.setValueAtTime(0.001, now);
    sGain.gain.linearRampToValueAtTime(0.12, now + 0.03);
    sGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.26);
    sweep.connect(lp);
    lp.connect(sGain);
    sGain.connect(bus);
    sweep.start(now);
    sweep.stop(now + 0.28);

    // Energetic sleigh-bell dash jingle fanfare
    this.playJingleShake(ctx, bus, now, 1.1, 1.0);
    this.playJingleShake(ctx, bus, now + 0.08, 1.05, 1.12);
    this.playJingleShake(ctx, bus, now + 0.16, 0.95, 1.24);
    this.playBellTone(ctx, bus, 783.99, now, 0.22, 0.15, 'triangle');
    this.playBellTone(ctx, bus, 1046.5, now + 0.06, 0.26, 0.17, 'triangle');
    this.playBellTone(ctx, bus, 1567.98, now + 0.12, 0.3, 0.15, 'sine');
  }

  public playTurboSmash(): void {
    const ab = this.getCtxAndBus();
    if (!ab) return;
    const { ctx, bus } = ab;
    const now = ctx.currentTime;

    // Punchy smash thud
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(64, now + 0.16);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.24, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    osc.connect(gain);
    gain.connect(bus);
    osc.start(now);
    osc.stop(now + 0.2);

    // Crisp icy crunch burst
    const noise = ctx.createBufferSource();
    noise.buffer = this.getNoiseBuffer(ctx, 0.16);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(2400, now);
    bp.Q.setValueAtTime(1.4, now);
    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.2, now);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.15);
    noise.connect(bp);
    bp.connect(nGain);
    nGain.connect(bus);
    noise.start(now);

    // Victorious bright sleigh-bell chime
    this.playBellTone(ctx, bus, 1046.5, now + 0.02, 0.22, 0.15, 'triangle');
    this.playBellTone(ctx, bus, 1567.98, now + 0.06, 0.26, 0.14, 'sine');
    this.playJingleShake(ctx, bus, now + 0.02, 0.9, 1.15);
  }

  public playWindGust(): void {
    const ab = this.getCtxAndBus();
    if (!ab) return;
    const { ctx, bus } = ab;
    const now = ctx.currentTime;

    const noise = ctx.createBufferSource();
    noise.buffer = this.getNoiseBuffer(ctx, 0.36);
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(650, now);
    filter.frequency.exponentialRampToValueAtTime(1650, now + 0.18);
    filter.frequency.exponentialRampToValueAtTime(520, now + 0.35);
    filter.Q.setValueAtTime(3.2, now);

    const nGain = ctx.createGain();
    nGain.gain.setValueAtTime(0.0001, now);
    nGain.gain.linearRampToValueAtTime(0.11, now + 0.07);
    nGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);

    noise.connect(filter);
    filter.connect(nGain);
    nGain.connect(bus);
    noise.start(now);
  }

  public playMilestoneFanfare(): void {
    const ab = this.getCtxAndBus();
    if (!ab) return;
    const { ctx, bus } = ab;
    const now = ctx.currentTime;

    // Joyful ascending holiday chime fanfare (C5 -> E5 -> G5 -> C6 -> E6 -> G6)
    const fanfare = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
    fanfare.forEach((freq, i) => {
      const t = now + i * 0.075;
      this.playBellTone(ctx, bus, freq, t, 0.36 + i * 0.04, 0.19, i >= 4 ? 'sine' : 'triangle');
    });

    // Warm celebratory chord swell on the peak
    const chordTime = now + 0.42;
    this.playBellTone(ctx, bus, 523.25, chordTime, 0.55, 0.14, 'triangle');
    this.playBellTone(ctx, bus, 783.99, chordTime, 0.55, 0.14, 'triangle');
    this.playBellTone(ctx, bus, 1046.5, chordTime, 0.62, 0.17, 'sine');

    // Sparkling sleigh-bell jingle bursts
    this.playJingleShake(ctx, bus, now + 0.02, 1.0, 1.0);
    this.playJingleShake(ctx, bus, now + 0.18, 1.05, 1.12);
    this.playJingleShake(ctx, bus, now + 0.36, 1.15, 1.22);
  }

  public playElfChime(): void {
    const ab = this.getCtxAndBus();
    if (!ab) return;
    const { ctx, bus } = ab;
    const now = ctx.currentTime;

    // Light, cute twinkling fairy-elf chime
    this.playBellTone(ctx, bus, 1174.66, now, 0.14, 0.12, 'sine');
    this.playBellTone(ctx, bus, 1567.98, now + 0.045, 0.18, 0.13, 'sine');
    this.playBellTone(ctx, bus, 2093.0, now + 0.095, 0.22, 0.1, 'triangle');
    this.playJingleShake(ctx, bus, now + 0.02, 0.55, 1.25);
  }

  public playUiClick(): void {
    const ab = this.getCtxAndBus();
    if (!ab) return;
    const { ctx, bus } = ab;
    this.playBellTone(ctx, bus, 987.77, ctx.currentTime, 0.12, 0.12, 'triangle');
  }

  public playGameOver(): void {
    const ab = this.getCtxAndBus();
    if (!ab) return;
    const { ctx, bus } = ab;
    const now = ctx.currentTime;
    const notes = [659.25, 587.33, 523.25, 392.0];
    notes.forEach((f, i) => {
      this.playBellTone(ctx, bus, f, now + i * 0.13, 0.36, 0.16, 'triangle');
    });
  }
}

export const festiveAudio = new FestiveAudio();
