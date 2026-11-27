/**
 * TYNDALL — CinematicDirector
 * Directs scripted in-engine cinematic sequences and the three canonical endings:
 *  1. THE ILLUMINATION (Activating planetary optical nexus to bathe the world in coherent light)
 *  2. THE PRESERVATION (Sealing the ancient light array to protect the natural biomes from overcharge)
 *  3. THE TRANSCENDENCE (Synthesizing all wavelengths into the Aperture, ascending into pure photonic form)
 */

import * as THREE from 'three';

export enum GameEnding {
  THE_ILLUMINATION = 'THE_ILLUMINATION',
  THE_PRESERVATION = 'THE_PRESERVATION',
  THE_TRANSCENDENCE = 'THE_TRANSCENDENCE'
}

export interface EndingDetails {
  type: GameEnding;
  title: string;
  tagline: string;
  narrativeText: string;
  skyColor: number;
  lightIntensity: number;
}

export const ENDINGS: Record<GameEnding, EndingDetails> = {
  [GameEnding.THE_ILLUMINATION]: {
    type: GameEnding.THE_ILLUMINATION,
    title: 'Ending I: The Illumination',
    tagline: 'A WORLD RESTORED TO COHERENCE.',
    narrativeText: 'The planetary optical rings lock into perfect alignment. Photonic energy cascades through the five biomes, banishing ancient entropy and bathing the ruins in incandescent brilliance.',
    skyColor: 0x38bdf8,
    lightIntensity: 5.0
  },
  [GameEnding.THE_PRESERVATION]: {
    type: GameEnding.THE_PRESERVATION,
    title: 'Ending II: The Preservation',
    tagline: 'NATURE RECLAIMS THE SPECTRUM.',
    narrativeText: 'You seal the ancient crystalline shutters. The overwhelming energy dissipates peacefully, allowing moss, redwoods, and living water to swallow the slumbering technology in tranquil balance.',
    skyColor: 0x10b981,
    lightIntensity: 1.5
  },
  [GameEnding.THE_TRANSCENDENCE]: {
    type: GameEnding.THE_TRANSCENDENCE,
    title: 'Ending III: The Transcendence',
    tagline: 'BECOMING THE ARCHITECT.',
    narrativeText: 'All twelve optical frequencies harmonize within the Aperture core. The physical shell dissolves into pure coherent radiation, ascending beyond the stratosphere as the eternal guardian of Tyndall.',
    skyColor: 0xc084fc,
    lightIntensity: 8.0
  }
};

export class CinematicDirector {
  private _isPlaying: boolean = false;
  private _activeEnding: EndingDetails | null = null;
  private _progress: number = 0;
  private _duration: number = 10.0;
  private _cinematicOverlay: HTMLElement | null = null;
  private _onEndingFinished: ((ending: EndingDetails) => void) | null = null;

  constructor() {
    this._createEndingOverlayDom();
  }

  private _createEndingOverlayDom(): void {
    if (typeof document === 'undefined') return;

    this._cinematicOverlay = document.createElement('div');
    this._cinematicOverlay.id = 'cinematic-ending-overlay';
    this._cinematicOverlay.style.position = 'fixed';
    this._cinematicOverlay.style.top = '0';
    this._cinematicOverlay.style.left = '0';
    this._cinematicOverlay.style.width = '100vw';
    this._cinematicOverlay.style.height = '100vh';
    this._cinematicOverlay.style.backgroundColor = 'rgba(0, 0, 0, 0.92)';
    this._cinematicOverlay.style.display = 'none';
    this._cinematicOverlay.style.flexDirection = 'column';
    this._cinematicOverlay.style.justifyContent = 'center';
    this._cinematicOverlay.style.alignItems = 'center';
    this._cinematicOverlay.style.zIndex = '100';
    this._cinematicOverlay.style.color = '#ffffff';
    this._cinematicOverlay.style.textAlign = 'center';
    this._cinematicOverlay.style.padding = '40px';
    this._cinematicOverlay.style.transition = 'opacity 2.0s ease';
    document.body.appendChild(this._cinematicOverlay);
  }

  public get isPlaying(): boolean {
    return this._isPlaying;
  }

  public get activeEnding(): EndingDetails | null {
    return this._activeEnding;
  }

  public triggerEnding(endingType: GameEnding, onComplete?: (details: EndingDetails) => void): void {
    if (this._isPlaying) return;

    this._isPlaying = true;
    this._progress = 0;
    this._activeEnding = ENDINGS[endingType];
    if (onComplete) this._onEndingFinished = onComplete;

    console.info(`[CinematicDirector] TRIGGERING CINEMATIC ENDING: ${this._activeEnding.title}`);

    if (this._cinematicOverlay) {
      this._cinematicOverlay.style.display = 'flex';
      this._cinematicOverlay.innerHTML = `
        <h1 style="font-size: 2.8rem; font-weight: 300; letter-spacing: 4px; margin-bottom: 12px; color: #f8fafc;">
          ${this._activeEnding.title.toUpperCase()}
        </h1>
        <div style="font-size: 1.1rem; color: #38bdf8; font-weight: bold; letter-spacing: 2px; margin-bottom: 28px;">
          ${this._activeEnding.tagline}
        </div>
        <p style="max-width: 680px; font-size: 1.15rem; line-height: 1.7; color: #cbd5e1; margin-bottom: 40px;">
          ${this._activeEnding.narrativeText}
        </p>
        <div style="font-size: 0.85rem; color: #64748b; letter-spacing: 1px;">
          TYNDALL — MASTER PRODUCTION SLICE COMPLETE
        </div>
      `;
    }
  }

  public update(deltaTime: number, camera: THREE.Camera): void {
    if (!this._isPlaying || !this._activeEnding) return;

    this._progress += deltaTime / this._duration;

    // Cinematic camera slow drift upward
    camera.position.y += deltaTime * 0.8;

    if (this._progress >= 1.0) {
      this._isPlaying = false;
      if (this._onEndingFinished) {
        this._onEndingFinished(this._activeEnding);
      }
    }
  }

  public dispose(): void {
    this._cinematicOverlay?.remove();
  }
}
