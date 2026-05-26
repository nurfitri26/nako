/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

// Web Audio API Synthesizer designed specifically for the FNAF horror theme

class HorrorSoundEngine {
  private ctx: AudioContext | null = null;
  public enabled: boolean = true;
  private ambientOsc: OscillatorNode | null = null;
  private ambientGain: GainNode | null = null;

  constructor() {
    // Audio Context is initialized lazily after client interaction to comply with browser policies
  }

  private initCtx() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioContextClass) {
        this.ctx = new AudioContextClass();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  // Play a terrifying screen jumpscare scream!
  public playJumpscare() {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;

    const duration = 1.8;
    const now = this.ctx.currentTime;

    // We combine three oscillators with frequency modulation and full gain distortion to make a screeching scream
    const osc1 = this.ctx.createOscillator();
    const osc2 = this.ctx.createOscillator();
    const osc3 = this.ctx.createOscillator();
    const gainNode = this.ctx.createGain();
    const filterNode = this.ctx.createBiquadFilter();

    osc1.connect(gainNode);
    osc2.connect(gainNode);
    osc3.connect(gainNode);
    gainNode.connect(filterNode);
    filterNode.connect(this.ctx.destination);

    // High pass filter to make it screechy
    filterNode.type = 'highpass';
    filterNode.frequency.setValueAtTime(1200, now);
    filterNode.Q.setValueAtTime(2, now);

    // Oscillator 1: High pitch sawtooth
    osc1.type = 'sawtooth';
    osc1.frequency.setValueAtTime(450, now);
    osc1.frequency.exponentialRampToValueAtTime(100, now + duration);

    // Oscillator 2: Extremely high screaming triangle
    osc2.type = 'sawtooth';
    osc2.frequency.setValueAtTime(1800, now);
    osc2.frequency.exponentialRampToValueAtTime(80, now + duration);

    // Oscillator 3: Severe warble using square waves
    osc3.type = 'square';
    osc3.frequency.setValueAtTime(2800, now);
    osc3.frequency.linearRampToValueAtTime(600, now + 0.5);
    osc3.frequency.exponentialRampToValueAtTime(50, now + duration);

    // Extreme Gain Envelope with standard limiting to prevent hardware clip
    gainNode.gain.setValueAtTime(0.7, now);
    gainNode.gain.linearRampToValueAtTime(0.6, now + 0.3);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc1.start(now);
    osc1.stop(now + duration);
    osc2.start(now);
    osc2.stop(now + duration);
    osc3.start(now);
    osc3.stop(now + duration);
  }

  // Heavy metal sliding door shut
  public playDoorSlam() {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(120, now);
    osc.frequency.linearRampToValueAtTime(40, now + 0.25);

    gain.gain.setValueAtTime(0.4, now);
    gain.gain.linearRampToValueAtTime(0.01, now + 0.25);

    osc.start();
    osc.stop(now + 0.25);

    // Noise crack for slamming metal
    this.playGlitchNoise(0.12, 0.15);
  }

  // Camera monitor static glitch beep
  public playCameraBleep() {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.type = 'sine';
    osc.frequency.setValueAtTime(1100, now);
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.linearRampToValueAtTime(0.001, now + 0.08);

    osc.start();
    osc.stop(now + 0.08);
  }

  // Light switch/bulb buzzing click
  public playClick() {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.type = 'square';
    osc.frequency.setValueAtTime(400, now);
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.linearRampToValueAtTime(0.001, now + 0.04);

    osc.start();
    osc.stop(now + 0.04);
  }

  // Low hum/vibration in background (continuous or short trigger)
  public startAmbientHum() {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;

    if (this.ambientOsc) return; // Already running

    const now = this.ctx.currentTime;
    this.ambientOsc = this.ctx.createOscillator();
    this.ambientGain = this.ctx.createGain();

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(100, now);

    this.ambientOsc.connect(filter);
    filter.connect(this.ambientGain);
    this.ambientGain.connect(this.ctx.destination);

    this.ambientOsc.type = 'sawtooth';
    this.ambientOsc.frequency.setValueAtTime(55, now); // Low G hum

    this.ambientGain.gain.setValueAtTime(0.08, now);

    this.ambientOsc.start();
  }

  public stopAmbientHum() {
    if (this.ambientOsc) {
      try {
        this.ambientOsc.stop();
      } catch (e) {}
      this.ambientOsc = null;
    }
    this.ambientGain = null;
  }

  // Dynamic white noise generator for camera switching or error glitch
  public playGlitchNoise(targetVolume = 0.07, duration = 0.2) {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;

    const bufferSize = this.ctx.sampleRate * duration;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);

    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }

    const noise = this.ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = this.ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(3000, this.ctx.currentTime);
    filter.Q.setValueAtTime(1.5, this.ctx.currentTime);

    const gain = this.ctx.createGain();
    gain.gain.setValueAtTime(targetVolume, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(this.ctx.destination);

    noise.start();
  }

  // Whispering ghost giggle (Kuntilanak sound profile)
  public playGiggle() {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const duration = 0.4;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(700, now);
    osc.frequency.linearRampToValueAtTime(1200, now + 0.15);
    osc.frequency.linearRampToValueAtTime(600, now + duration);

    gain.gain.setValueAtTime(0.08, now);
    gain.gain.linearRampToValueAtTime(0.05, now + 0.2);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    osc.start();
    osc.stop(now + duration);
  }

  // Heavy metal vent thud (Pocong jumping inside vents)
  public playVentThud() {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.type = 'sine';
    osc.frequency.setValueAtTime(90, now);
    osc.frequency.exponentialRampToValueAtTime(30, now + 0.3);

    gain.gain.setValueAtTime(0.35, now);
    gain.gain.linearRampToValueAtTime(0.001, now + 0.3);

    osc.start();
    osc.stop(now + 0.3);
  }

  // Sweet chime for surviving till 6 AM!
  public play6AMWin() {
    if (!this.enabled) return;
    this.initCtx();
    if (!this.ctx) return;

    const now = this.ctx.currentTime;
    const notes = [261.63, 329.63, 392.00, 523.25, 659.25, 783.99, 1046.50]; // Beautiful C Major Arpeggio upwards!
    const noteDuration = 0.25;

    notes.forEach((freq, index) => {
      const osc = this.ctx!.createOscillator();
      const gain = this.ctx!.createGain();

      osc.connect(gain);
      gain.connect(this.ctx!.destination);

      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + index * 0.18);

      gain.gain.setValueAtTime(0.12, now + index * 0.18);
      gain.gain.exponentialRampToValueAtTime(0.001, now + index * 0.18 + 0.5);

      osc.start(now + index * 0.18);
      osc.stop(now + index * 0.18 + 0.5);
    });
  }
}

export const soundEngine = new HorrorSoundEngine();
export const horrorSounds = soundEngine; // Alias for flexibility
