import type { ActiveEventType, CelestialItem, MeteorRarity } from '../data/cosmosArchive';

class SpaceSonificationEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private osc1: OscillatorNode | null = null;
  private osc2: OscillatorNode | null = null;
  private osc3: OscillatorNode | null = null;
  private lfo: OscillatorNode | null = null;
  private lfoGain: GainNode | null = null;
  private filter: BiquadFilterNode | null = null;
  private isEnabled = false;

  private initContext() {
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0;

      this.filter = this.ctx.createBiquadFilter();
      this.filter.type = 'lowpass';
      this.filter.frequency.value = 950;
      this.filter.Q.value = 2.0;

      this.osc1 = this.ctx.createOscillator();
      this.osc2 = this.ctx.createOscillator();
      this.osc3 = this.ctx.createOscillator();
      this.lfo = this.ctx.createOscillator();
      this.lfoGain = this.ctx.createGain();

      this.osc1.type = 'triangle';
      this.osc2.type = 'sine';
      this.osc3.type = 'sine';
      this.lfo.type = 'sine';

      this.osc1.frequency.value = 130.81;
      this.osc2.frequency.value = 196.0;
      this.osc3.frequency.value = 261.63;
      this.lfo.frequency.value = 0.25;
      this.lfoGain.gain.value = 18;

      this.lfo.connect(this.lfoGain);
      this.lfoGain.connect(this.osc2.frequency);

      const g1 = this.ctx.createGain();
      const g2 = this.ctx.createGain();
      const g3 = this.ctx.createGain();
      g1.gain.value = 0.45;
      g2.gain.value = 0.35;
      g3.gain.value = 0.25;

      this.osc1.connect(g1);
      this.osc2.connect(g2);
      this.osc3.connect(g3);

      g1.connect(this.filter);
      g2.connect(this.filter);
      g3.connect(this.filter);

      this.filter.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      this.osc1.start();
      this.osc2.start();
      this.osc3.start();
      this.lfo.start();
    }
  }

  public async setEnabled(enable: boolean) {
    this.isEnabled = enable;
    if (enable) {
      this.initContext();
      if (this.ctx && this.masterGain) {
        if (this.ctx.state === 'suspended') {
          await this.ctx.resume();
        }
        const now = this.ctx.currentTime;
        this.masterGain.gain.cancelScheduledValues(now);
        this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
        this.masterGain.gain.linearRampToValueAtTime(0.32, now + 0.35);
        this.playActivationChime();
      }
    } else if (this.ctx && this.masterGain) {
      const now = this.ctx.currentTime;
      this.masterGain.gain.cancelScheduledValues(now);
      this.masterGain.gain.setValueAtTime(this.masterGain.gain.value, now);
      this.masterGain.gain.linearRampToValueAtTime(0, now + 0.25);
    }
  }

  private playActivationChime() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.exponentialRampToValueAtTime(660, now + 0.25);
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.32);
  }

  public updateCosmicSound(selected: CelestialItem | null, activeEvent: ActiveEventType) {
    if (!this.isEnabled) return;
    this.initContext();
    if (!this.ctx || !this.osc1 || !this.osc2 || !this.osc3 || !this.lfo || !this.lfoGain || !this.filter) return;

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    const now = this.ctx.currentTime;

    if (activeEvent !== 'none') {
      switch (activeEvent) {
        case 'pulsar':
          this.osc1.type = 'triangle';
          this.osc2.type = 'sawtooth';
          this.osc1.frequency.setTargetAtTime(180, now, 0.2);
          this.osc2.frequency.setTargetAtTime(360, now, 0.2);
          this.osc3.frequency.setTargetAtTime(540, now, 0.2);
          this.lfo.frequency.setTargetAtTime(7.0, now, 0.15);
          this.lfoGain.gain.setTargetAtTime(110, now, 0.15);
          this.filter.frequency.setTargetAtTime(1400, now, 0.2);
          return;
        case 'blackhole':
        case 'quasar':
          this.osc1.type = 'sawtooth';
          this.osc2.type = 'triangle';
          this.osc1.frequency.setTargetAtTime(85, now, 0.3);
          this.osc2.frequency.setTargetAtTime(127.5, now, 0.3);
          this.osc3.frequency.setTargetAtTime(170, now, 0.3);
          this.lfo.frequency.setTargetAtTime(0.4, now, 0.3);
          this.lfoGain.gain.setTargetAtTime(28, now, 0.3);
          this.filter.frequency.setTargetAtTime(620, now, 0.3);
          return;
        case 'gravwaves':
        case 'bigbounce':
          this.osc1.type = 'sine';
          this.osc2.type = 'triangle';
          this.osc1.frequency.setTargetAtTime(115, now, 0.25);
          this.osc2.frequency.setTargetAtTime(172.5, now, 0.25);
          this.osc3.frequency.setTargetAtTime(230, now, 0.25);
          this.lfo.frequency.setTargetAtTime(1.8, now, 0.2);
          this.lfoGain.gain.setTargetAtTime(48, now, 0.2);
          this.filter.frequency.setTargetAtTime(880, now, 0.25);
          return;
        case 'multiverse':
        case 'hawking':
          this.osc1.type = 'sine';
          this.osc2.type = 'sine';
          this.osc1.frequency.setTargetAtTime(240, now, 0.3);
          this.osc2.frequency.setTargetAtTime(360, now, 0.3);
          this.osc3.frequency.setTargetAtTime(480, now, 0.3);
          this.lfo.frequency.setTargetAtTime(3.2, now, 0.25);
          this.lfoGain.gain.setTargetAtTime(35, now, 0.25);
          this.filter.frequency.setTargetAtTime(1250, now, 0.3);
          return;
        case 'bigbang':
        case 'supernova':
          this.osc1.type = 'triangle';
          this.osc2.type = 'sawtooth';
          this.osc1.frequency.setTargetAtTime(146.8, now, 0.25);
          this.osc2.frequency.setTargetAtTime(220, now, 0.25);
          this.osc3.frequency.setTargetAtTime(293.6, now, 0.25);
          this.lfo.frequency.setTargetAtTime(1.6, now, 0.25);
          this.lfoGain.gain.setTargetAtTime(55, now, 0.25);
          this.filter.frequency.setTargetAtTime(1100, now, 0.25);
          return;
        case 'vacuum':
          this.osc1.type = 'sine';
          this.osc2.type = 'sine';
          this.osc1.frequency.setTargetAtTime(220, now, 0.25);
          this.osc2.frequency.setTargetAtTime(224, now, 0.25);
          this.osc3.frequency.setTargetAtTime(330, now, 0.25);
          this.lfo.frequency.setTargetAtTime(2.5, now, 0.25);
          this.lfoGain.gain.setTargetAtTime(30, now, 0.25);
          this.filter.frequency.setTargetAtTime(900, now, 0.25);
          return;
      }
    }

    if (!selected) {
      this.osc1.type = 'triangle';
      this.osc2.type = 'sine';
      this.osc1.frequency.setTargetAtTime(130.81, now, 0.4);
      this.osc2.frequency.setTargetAtTime(196.0, now, 0.4);
      this.osc3.frequency.setTargetAtTime(261.63, now, 0.4);
      this.lfo.frequency.setTargetAtTime(0.2, now, 0.4);
      this.lfoGain.gain.setTargetAtTime(14, now, 0.4);
      this.filter.frequency.setTargetAtTime(850, now, 0.4);
      return;
    }

    const logDiam = Math.log10(Math.max(1, selected.physics.diameterKm));
    const baseFreq = Math.max(95, Math.min(310, 360 - logDiam * 28));

    this.osc1.type = selected.category === 'easter_egg' ? 'sawtooth' : 'triangle';
    this.osc2.type = 'sine';

    this.osc1.frequency.setTargetAtTime(baseFreq, now, 0.3);
    this.osc2.frequency.setTargetAtTime(baseFreq * 1.5, now, 0.3);
    this.osc3.frequency.setTargetAtTime(baseFreq * 2.0, now, 0.3);
    this.lfo.frequency.setTargetAtTime(selected.isWormhole ? 2.2 : 0.35, now, 0.3);
    this.lfoGain.gain.setTargetAtTime(selected.isWormhole ? 45 : 16, now, 0.3);
    this.filter.frequency.setTargetAtTime(1100, now, 0.3);
  }

  public playMeteorPassEffect(rarity: MeteorRarity) {
    if (!this.isEnabled) return;
    this.initContext();
    if (!this.ctx) return;

    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = rarity === 'legendary' ? 'sawtooth' : 'sine';
    const startFreq = rarity === 'legendary' ? 1100 : rarity === 'rare' ? 820 : 620;
    const endFreq = rarity === 'legendary' ? 220 : 180;

    osc.frequency.setValueAtTime(startFreq, now);
    osc.frequency.exponentialRampToValueAtTime(endFreq, now + 1.3);

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(rarity === 'legendary' ? 0.25 : 0.16, now + 0.2);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 1.35);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 1.4);
  }
}

export const spaceAudio = new SpaceSonificationEngine();