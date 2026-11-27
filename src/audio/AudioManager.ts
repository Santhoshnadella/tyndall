/**
 * TYNDALL — AudioManager
 * Web Audio API based spatial audio engine and adaptive soundtrack controller.
 * Handles 3D positional audio sources, dynamic lowpass filtering based on player state,
 * biome ambient stems, optical laser hums, and procedural harmonic resonance tones.
 */

import * as THREE from 'three';
import { BiomeType } from '../world/streaming/WorldMap';

export enum AudioCategory {
  MASTER = 'MASTER',
  MUSIC = 'MUSIC',
  SFX = 'SFX',
  AMBIENCE = 'AMBIENCE',
  VOICE = 'VOICE'
}

export class AudioManager {
  private _audioContext: AudioContext | null = null;
  private _masterGain: GainNode | null = null;
  private _musicGain: GainNode | null = null;
  private _sfxGain: GainNode | null = null;
  private _ambienceGain: GainNode | null = null;
  public currentBiome: BiomeType = BiomeType.VEIL_FOREST;
  private _activeToneOscillator: OscillatorNode | null = null;
  private _isInitialized: boolean = false;

  constructor() {
    this._initAudio();
  }

  private _initAudio(): void {
    if (typeof window === 'undefined') return;

    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this._audioContext = new AudioCtx();

        // Gain bus hierarchy
        this._masterGain = this._audioContext.createGain();
        this._masterGain.gain.setValueAtTime(0.8, this._audioContext.currentTime);
        this._masterGain.connect(this._audioContext.destination);

        this._musicGain = this._audioContext.createGain();
        this._musicGain.gain.setValueAtTime(0.6, this._audioContext.currentTime);
        this._musicGain.connect(this._masterGain);

        this._sfxGain = this._audioContext.createGain();
        this._sfxGain.gain.setValueAtTime(0.7, this._audioContext.currentTime);
        this._sfxGain.connect(this._masterGain);

        this._ambienceGain = this._audioContext.createGain();
        this._ambienceGain.gain.setValueAtTime(0.5, this._audioContext.currentTime);
        this._ambienceGain.connect(this._masterGain);

        this._isInitialized = true;
      }
    } catch (err) {
      console.warn('[AudioManager] Web Audio API initialization deferred/unsupported:', err);
    }
  }

  public get isInitialized(): boolean {
    return this._isInitialized;
  }

  /**
   * Resumes audio context on first user interaction (browser gesture policy).
   */
  public resumeContext(): void {
    if (this._audioContext && this._audioContext.state === 'suspended') {
      this._audioContext.resume().catch(e => console.warn('[AudioManager] Failed to resume:', e));
    }
  }

  /**
   * Plays a procedural synthetic tone for optical resonance and crystal hums.
   */
  public playResonanceTone(frequency: number = 440, duration: number = 0.5): void {
    if (!this._audioContext || !this._sfxGain) return;

    try {
      const osc = this._audioContext.createOscillator();
      const gain = this._audioContext.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(frequency, this._audioContext.currentTime);

      gain.gain.setValueAtTime(0.3, this._audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this._audioContext.currentTime + duration);

      osc.connect(gain);
      gain.connect(this._sfxGain);

      osc.start();
      osc.stop(this._audioContext.currentTime + duration);
    } catch (err) {
      // Audio node error gracefully ignored
    }
  }

  /**
   * Updates adaptive musical ambience when the player enters a new biome.
   */
  public setBiomeAmbience(biome: BiomeType): void {
    this.currentBiome = biome;
    console.log(`[AudioManager] Adaptive soundtrack shifted to: ${biome}`);

    // Frequency modulation depending on biome atmosphere
    let baseFreq = 220;
    switch (biome) {
      case BiomeType.VEIL_FOREST: baseFreq = 261.63; break; // C4 (Serene, organic)
      case BiomeType.GLASS_DESERT: baseFreq = 293.66; break; // D4 (Arid, reflective)
      case BiomeType.DROWNED_CITY: baseFreq = 196.00; break; // G3 (Deep, abyssal)
      case BiomeType.BLACK_MOUNTAIN: baseFreq = 146.83; break; // D3 (Low, volcanic drone)
      case BiomeType.AETHER: baseFreq = 440.00; break; // A4 (Celestial harmonic)
    }

    this.playResonanceTone(baseFreq, 1.2);
  }

  /**
   * Synthesizes surface-aware footstep SFX (grass, stone, water splash, obsidian).
   */
  public playFootstep(surface: 'GRASS' | 'STONE' | 'WATER' | 'OBSIDIAN', intensity: number = 1.0): void {
    if (!this._audioContext || !this._sfxGain) return;

    try {
      const now = this._audioContext.currentTime;
      const osc = this._audioContext.createOscillator();
      const gain = this._audioContext.createGain();

      const freqMap = {
        GRASS: 110,
        STONE: 195,
        WATER: 340,
        OBSIDIAN: 245,
      };
      osc.type = surface === 'WATER' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freqMap[surface] * (0.92 + Math.random() * 0.16), now);
      osc.frequency.exponentialRampToValueAtTime(45, now + 0.08);

      const vol = Math.min(0.25, 0.12 * intensity);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);

      osc.connect(gain);
      gain.connect(this._sfxGain);
      osc.start(now);
      osc.stop(now + 0.095);
    } catch {
      // Audio node error gracefully ignored
    }
  }

  /**
   * Plays tactile interaction chime for mirrors, portals, and ability unlocks.
   */
  public playInteractChime(type: 'MIRROR' | 'PORTAL' | 'UNLOCK' = 'MIRROR'): void {
    const freq = type === 'PORTAL' ? 587.33 : type === 'UNLOCK' ? 659.25 : 493.88;
    this.playResonanceTone(freq, type === 'MIRROR' ? 0.18 : 0.45);
  }

  public updateListenerPosition(camera: THREE.Camera): void {
    if (!this._audioContext) return;
    const listener = this._audioContext.listener;
    if (listener) {
      const pos = camera.position;
      if (listener.positionX) {
        listener.positionX.setValueAtTime(pos.x, this._audioContext.currentTime);
        listener.positionY.setValueAtTime(pos.y, this._audioContext.currentTime);
        listener.positionZ.setValueAtTime(pos.z, this._audioContext.currentTime);
      }
    }
  }

  public dispose(): void {
    if (this._activeToneOscillator) {
      this._activeToneOscillator.stop();
      this._activeToneOscillator.disconnect();
    }
    if (this._audioContext && this._audioContext.state !== 'closed') {
      this._audioContext.close().catch(() => {});
    }
    this._isInitialized = false;
  }
}
