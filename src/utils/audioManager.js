import { Howl } from 'howler';

/**
 * Vintage Audio Manager
 * - Memakai Howler.js jika user menyediakan file MP3/WAV/OGG di public/assets/audio/
 * - Otomatis fallback ke Web Audio API bergaya kotak musik vintage & SFX kertas/angin/korek
 * - Mendukung Audio Ducking otomatis saat suara kenangan di pop-up diputar.
 */

const MELODY_THEMES = {
  bgm: {
    tempo: 620,
    notes: [
      392.0, 493.88, 587.33, 493.88,
      329.63, 440.0, 523.25, 440.0,
      349.23, 440.0, 587.33, 523.25,
      392.0, 493.88, 587.33, 783.99,
    ],
    wave: 'triangle',
    gain: 0.055,
  },
  cafe: {
    tempo: 540,
    notes: [329.63, 392.0, 493.88, 587.33, 523.25, 440.0, 392.0, 329.63],
    wave: 'sine',
    gain: 0.08,
  },
  park: {
    tempo: 480,
    notes: [440.0, 523.25, 659.25, 587.33, 523.25, 440.0, 392.0, 523.25],
    wave: 'triangle',
    gain: 0.075,
  },
  cinema: {
    tempo: 500,
    notes: [293.66, 349.23, 440.0, 523.25, 493.88, 440.0, 392.0, 329.63],
    wave: 'sine',
    gain: 0.08,
  },
  beach: {
    tempo: 650,
    notes: [261.63, 329.63, 392.0, 523.25, 493.88, 392.0, 329.63, 293.66],
    wave: 'sine',
    gain: 0.085,
  },
  home: {
    tempo: 580,
    notes: [349.23, 440.0, 523.25, 659.25, 587.33, 523.25, 440.0, 349.23],
    wave: 'triangle',
    gain: 0.075,
  },
  birthday: {
    tempo: 430,
    notes: [
      261.63, 261.63, 293.66, 261.63, 349.23, 329.63,
      261.63, 261.63, 293.66, 261.63, 392.0, 349.23,
      261.63, 261.63, 523.25, 440.0, 349.23, 329.63, 293.66,
      466.16, 466.16, 440.0, 349.23, 392.0, 349.23,
    ],
    wave: 'triangle',
    gain: 0.085,
  },
};

class VintageAudioManager {
  constructor() {
    this.ctx = null;
    this.isMuted = false;
    this.bgmRunning = false;
    this.bgmDucked = false;
    this.bgmVolume = 0.42;

    this.bgmHowl = null;
    this.bgmSynthTimer = null;
    this.bgmNoteIdx = 0;

    this.memoryHowl = null;
    this.memorySynthTimer = null;
    this.memoryNoteIdx = 0;
    this.isMemoryPlaying = false;
    this.listeners = new Set();
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notify() {
    const state = this.getState();
    this.listeners.forEach((fn) => fn(state));
  }

  getState() {
    return {
      isMuted: this.isMuted,
      bgmRunning: this.bgmRunning,
      isMemoryPlaying: this.isMemoryPlaying,
    };
  }

  ensureContext() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  playTone(freq, duration = 0.48, wave = 'triangle', volume = 0.06) {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const filter = ctx.createBiquadFilter();

    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(1750, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(Math.max(volume, 0.0002), now + 0.03);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.04);
  }

  startBgm(src = null, volume = 0.42) {
    this.bgmVolume = volume;
    this.ensureContext();

    if (this.bgmRunning) return;
    this.bgmRunning = true;

    if (src) {
      this.bgmHowl = new Howl({
        src: [encodeURI(src)],
        loop: true,
        volume: 0,
        html5: true,
        onloaderror: () => {
          this.bgmHowl = null;
          this.startSynthBgm();
        },
      });
      this.bgmHowl.play();
      if (!this.isMuted) {
        this.bgmHowl.fade(0, this.bgmDucked ? this.bgmVolume * 0.18 : this.bgmVolume, 1400);
      }
    } else {
      this.startSynthBgm();
    }

    this.notify();
  }

  startSynthBgm() {
    if (this.bgmSynthTimer) return;
    const theme = MELODY_THEMES.bgm;
    const tick = () => {
      if (!this.bgmRunning) return;
      if (!this.isMuted) {
        const note = theme.notes[this.bgmNoteIdx % theme.notes.length];
        const vol = this.bgmDucked ? theme.gain * 0.18 : theme.gain;
        this.playTone(note, 0.9, theme.wave, vol);
        if (this.bgmNoteIdx % 4 === 0) {
          this.playTone(note * 0.5, 1.3, 'sine', vol * 0.65);
        }
        this.bgmNoteIdx += 1;
      }
    };
    tick();
    this.bgmSynthTimer = setInterval(tick, theme.tempo);
  }

  duckBgm(shouldDuck) {
    this.bgmDucked = shouldDuck;
    if (this.bgmHowl && !this.isMuted) {
      const target = shouldDuck ? this.bgmVolume * 0.16 : this.bgmVolume;
      this.bgmHowl.fade(this.bgmHowl.volume(), target, 500);
    }
  }

  toggleMute() {
    this.isMuted = !this.isMuted;
    if (this.bgmHowl) {
      this.bgmHowl.mute(this.isMuted);
    }
    if (this.memoryHowl) {
      this.memoryHowl.mute(this.isMuted);
    }
    this.notify();
    return this.isMuted;
  }

  playMemoryAudio({ src = null, fallbackTheme = 'cafe' }, onEnd = null) {
    this.stopMemoryAudio();
    this.ensureContext();
    this.duckBgm(true);
    this.isMemoryPlaying = true;

    if (src) {
      this.memoryHowl = new Howl({
        src: [encodeURI(src)],
        volume: this.isMuted ? 0 : 0.85,
        html5: true,
        onend: () => {
          this.isMemoryPlaying = false;
          this.duckBgm(false);
          this.notify();
          if (onEnd) onEnd();
        },
        onloaderror: () => {
          this.memoryHowl = null;
          this.startMemorySynth(fallbackTheme);
        },
      });
      this.memoryHowl.play();
    } else {
      this.startMemorySynth(fallbackTheme);
    }

    this.notify();
  }

  startMemorySynth(themeKey = 'cafe') {
    const theme = MELODY_THEMES[themeKey] || MELODY_THEMES.cafe;
    this.memoryNoteIdx = 0;

    const tick = () => {
      if (!this.isMemoryPlaying) return;
      if (!this.isMuted) {
        const note = theme.notes[this.memoryNoteIdx % theme.notes.length];
        this.playTone(note, 0.72, theme.wave, theme.gain);
        if (this.memoryNoteIdx % 2 === 0) {
          this.playTone(note * 0.5, 0.95, 'sine', theme.gain * 0.5);
        }
        this.memoryNoteIdx += 1;
      }
    };
    tick();
    this.memorySynthTimer = setInterval(tick, theme.tempo);
  }

  stopMemoryAudio() {
    if (this.memoryHowl) {
      this.memoryHowl.stop();
      this.memoryHowl.unload();
      this.memoryHowl = null;
    }
    if (this.memorySynthTimer) {
      clearInterval(this.memorySynthTimer);
      this.memorySynthTimer = null;
    }
    this.isMemoryPlaying = false;
    this.duckBgm(false);
    this.notify();
  }

  playNoiseBurst(durationSec, filterFreq, qVal, peakGain, sweepToFreq = null) {
    if (this.isMuted) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    const now = ctx.currentTime;
    const bufferSize = Math.floor(ctx.sampleRate * durationSec);
    const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      const env = Math.sin((i / bufferSize) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * env;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = buffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.value = qVal;
    filter.frequency.setValueAtTime(filterFreq, now);
    if (sweepToFreq) {
      filter.frequency.exponentialRampToValueAtTime(sweepToFreq, now + durationSec);
    }

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(peakGain, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
  }

  playPaperRustle() {
    this.playNoiseBurst(0.15, 1950, 1.2, 0.085, 1200);
  }

  playTwinePull() {
    this.playNoiseBurst(0.24, 950, 2.2, 0.075, 1650);
  }

  playBlowWind() {
    this.playNoiseBurst(0.85, 620, 1.5, 0.14, 320);
  }

  playMatchStrike() {
    this.playNoiseBurst(0.18, 2800, 1.4, 0.12, 900);
    setTimeout(() => this.playTone(420, 0.14, 'triangle', 0.04), 90);
  }

  playNpcBlip() {
    if (this.isMuted) return;
    const pitch = 460 + Math.random() * 140;
    this.playTone(pitch, 0.055, 'sine', 0.032);
  }

  playStamp() {
    if (this.isMuted) return;
    this.playTone(135, 0.14, 'sine', 0.16);
    setTimeout(() => this.playTone(587.33, 0.25, 'triangle', 0.08), 80);
    setTimeout(() => this.playTone(880, 0.35, 'triangle', 0.07), 160);
  }

  playFootstep() {
    if (this.isMuted) return;
    const pitch = 170 + Math.random() * 45;
    this.playTone(pitch, 0.06, 'sine', 0.024);
  }

  playCelebration() {
    if (this.isMuted) return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      setTimeout(() => this.playTone(n, 0.55, 'triangle', 0.09), idx * 110);
    });
  }
}

export const audioManager = new VintageAudioManager();
