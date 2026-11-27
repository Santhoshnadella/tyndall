/**
 * TYNDALL — QualityProfileManager
 * Implements Low, Medium, High, and Ultra graphics profiles
 * dynamically configuring pixel ratios, shadow map resolutions,
 * volumetric godray steps, particle density, and render distances.
 */

import * as THREE from 'three';

export enum QualityProfile {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  ULTRA = 'ULTRA'
}

export interface ProfileSettings {
  name: QualityProfile;
  pixelRatio: number;
  shadowMapSize: number;
  shadowsEnabled: boolean;
  volumetricSteps: number;
  maxActiveParticles: number;
  streamingRadius: number;
  bloomEnabled: boolean;
  aoEnabled: boolean;
  smaaEnabled: boolean;
}

export const QUALITY_CONFIGS: Record<QualityProfile, ProfileSettings> = {
  [QualityProfile.LOW]: {
    name: QualityProfile.LOW,
    pixelRatio: 0.75,
    shadowMapSize: 1024,
    shadowsEnabled: false,
    volumetricSteps: 8,
    maxActiveParticles: 80,
    streamingRadius: 1,
    bloomEnabled: false,
    aoEnabled: false,
    smaaEnabled: false
  },
  [QualityProfile.MEDIUM]: {
    name: QualityProfile.MEDIUM,
    pixelRatio: 1.0,
    shadowMapSize: 2048,
    shadowsEnabled: true,
    volumetricSteps: 16,
    maxActiveParticles: 180,
    streamingRadius: 1,
    bloomEnabled: true,
    aoEnabled: false,
    smaaEnabled: true
  },
  [QualityProfile.HIGH]: {
    name: QualityProfile.HIGH,
    pixelRatio: 1.0,
    shadowMapSize: 2048,
    shadowsEnabled: true,
    volumetricSteps: 32,
    maxActiveParticles: 300,
    streamingRadius: 2,
    bloomEnabled: true,
    aoEnabled: true,
    smaaEnabled: true
  },
  [QualityProfile.ULTRA]: {
    name: QualityProfile.ULTRA,
    pixelRatio: Math.min(typeof window !== 'undefined' ? window.devicePixelRatio || 1.5 : 1.5, 2.0),
    shadowMapSize: 4096,
    shadowsEnabled: true,
    volumetricSteps: 64,
    maxActiveParticles: 500,
    streamingRadius: 2,
    bloomEnabled: true,
    aoEnabled: true,
    smaaEnabled: true
  }
};

export class QualityProfileManager {
  private _currentProfile: QualityProfile = QualityProfile.HIGH;
  private _renderer: THREE.WebGLRenderer | null = null;
  private _onProfileChanged: ((settings: ProfileSettings) => void) | null = null;

  constructor(renderer: THREE.WebGLRenderer | null = null) {
    this._renderer = renderer;
  }

  public get currentProfile(): QualityProfile {
    return this._currentProfile;
  }

  public get currentSettings(): ProfileSettings {
    return QUALITY_CONFIGS[this._currentProfile];
  }

  public setProfile(profile: QualityProfile): void {
    this._currentProfile = profile;
    const settings = QUALITY_CONFIGS[profile];

    if (this._renderer) {
      this._renderer.setPixelRatio(settings.pixelRatio);
      if (this._renderer.shadowMap) {
        this._renderer.shadowMap.enabled = settings.shadowsEnabled;
      }
    }

    console.info(`[QualityProfileManager] Applied Profile '${profile}': PixelRatio=${settings.pixelRatio}, Shadows=${settings.shadowsEnabled}`);

    if (this._onProfileChanged) {
      this._onProfileChanged(settings);
    }
  }

  public setOnProfileChanged(cb: (settings: ProfileSettings) => void): void {
    this._onProfileChanged = cb;
  }
}
