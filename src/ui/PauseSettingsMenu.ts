import * as THREE from 'three';
import { QualityProfile, QualityProfileManager } from '../engine/optimization/QualityProfileManager';
import { AccessibilitySettingsManager } from '../engine/optimization/AccessibilitySettingsManager';
import { FirstPersonController } from '../gameplay/player/FirstPersonController';

export interface RealmTeleportTarget {
  id: string;
  label: string;
  position: THREE.Vector3;
}

export const REALM_TELEPORTS: RealmTeleportTarget[] = [
  { id: 'VEIL_FOREST', label: '01. The Veil Forest', position: new THREE.Vector3(0, 1.5, 5) },
  { id: 'GLASS_DESERT', label: '02. The Glass Desert', position: new THREE.Vector3(-256, 2.0, 10) },
  { id: 'DROWNED_CITY', label: '03. The Drowned City', position: new THREE.Vector3(0, -12.0, 260) },
  { id: 'BLACK_MOUNTAIN', label: '04. The Black Mountain', position: new THREE.Vector3(256, 27.0, 10) },
  { id: 'AETHER', label: '05. The Aether', position: new THREE.Vector3(0, 51.5, -140) },
];

/**
 * TYNDALL — Glassmorphic Pause & Settings Menu (REVAMP-06)
 * Provides live Graphics Quality switching, FOV, Mouse Sensitivity, and Realm Fast-Travel.
 */
export class PauseSettingsMenu {
  private _overlay: HTMLElement | null = null;
  private _isOpen: boolean = false;
  private _qualityManager: QualityProfileManager | null;
  private _accessibilityManager: AccessibilitySettingsManager | null;
  private _playerController: FirstPersonController | null;
  private _onResume?: () => void;

  constructor(
    qualityManager: QualityProfileManager | null,
    accessibilityManager: AccessibilitySettingsManager | null,
    playerController: FirstPersonController | null,
    onResume?: () => void
  ) {
    this._qualityManager = qualityManager;
    this._accessibilityManager = accessibilityManager;
    this._playerController = playerController;
    this._onResume = onResume;

    this._createDom();
    this._bindEvents();
  }

  private _createDom(): void {
    if (typeof document === 'undefined') return;

    const uiRoot = document.getElementById('ui-root') || document.body;
    this._overlay = document.createElement('div');
    this._overlay.id = 'pause-settings-menu';
    this._overlay.style.cssText = `
      position: absolute; inset: 0; display: none; align-items: center; justify-content: center;
      background: rgba(3, 7, 12, 0.72); backdrop-filter: blur(14px); z-index: 60; pointer-events: auto;
    `;

    const currentProfile = this._qualityManager?.currentProfile || QualityProfile.HIGH;
    const currentFov = this._accessibilityManager?.settings.fieldOfView || 75;
    const currentSens = this._accessibilityManager?.settings.mouseSensitivity || 1.0;

    this._overlay.innerHTML = `
      <div style="width: 460px; max-width: 92vw; background: rgba(13, 19, 28, 0.9); border: 1px solid rgba(56, 189, 248, 0.35); border-radius: 14px; padding: 28px; box-shadow: 0 24px 60px rgba(0,0,0,0.65); color: #e2e8f0;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; border-bottom:1px solid rgba(148,163,184,0.2); padding-bottom:12px;">
          <div>
            <div style="font-size:1.3rem; letter-spacing:0.25em; font-weight:300; color:#f8fafc;">PAUSED</div>
            <div style="font-size:0.7rem; letter-spacing:0.15em; color:#38bdf8; text-transform:uppercase;">Tyndall Engine Controls</div>
          </div>
          <button id="btn-resume-game" style="background:#0284c7; color:#fff; border:none; border-radius:6px; padding:8px 18px; font-size:0.8rem; letter-spacing:0.1em; cursor:pointer;">RESUME</button>
        </div>

        <div style="margin-bottom:16px;">
          <label style="display:block; font-size:0.75rem; color:#94a3b8; margin-bottom:6px; letter-spacing:0.08em;">GRAPHICS QUALITY</label>
          <select id="select-quality" style="width:100%; background:#0f172a; color:#f8fafc; border:1px solid #334155; border-radius:6px; padding:8px 10px; font-size:0.85rem;">
            <option value="LOW" ${currentProfile === 'LOW' ? 'selected' : ''}>Low (Performance)</option>
            <option value="MEDIUM" ${currentProfile === 'MEDIUM' ? 'selected' : ''}>Medium (Balanced + Bloom/SMAA)</option>
            <option value="HIGH" ${currentProfile === 'HIGH' ? 'selected' : ''}>High (GTAO + Bloom + SMAA)</option>
            <option value="ULTRA" ${currentProfile === 'ULTRA' ? 'selected' : ''}>Ultra (4K Shadows + Full PostFX)</option>
          </select>
        </div>

        <div style="margin-bottom:16px;">
          <div style="display:flex; justify-content:space-between; font-size:0.75rem; color:#94a3b8; margin-bottom:4px;">
            <span>FIELD OF VIEW</span><span id="val-fov" style="color:#38bdf8;">${currentFov}°</span>
          </div>
          <input id="slider-fov" type="range" min="65" max="105" value="${currentFov}" style="width:100%; accent-color:#38bdf8;" />
        </div>

        <div style="margin-bottom:20px;">
          <div style="display:flex; justify-content:space-between; font-size:0.75rem; color:#94a3b8; margin-bottom:4px;">
            <span>MOUSE SENSITIVITY</span><span id="val-sens" style="color:#38bdf8;">${currentSens.toFixed(1)}x</span>
          </div>
          <input id="slider-sens" type="range" min="0.4" max="2.4" step="0.1" value="${currentSens}" style="width:100%; accent-color:#38bdf8;" />
        </div>

        <div style="border-top:1px solid rgba(148,163,184,0.2); padding-top:14px;">
          <div style="font-size:0.75rem; color:#94a3b8; margin-bottom:8px; letter-spacing:0.08em;">REALM FAST-TRAVEL</div>
          <div id="realm-travel-grid" style="display:grid; grid-template-columns:1fr 1fr; gap:8px;">
            ${REALM_TELEPORTS.map(
              (r) => `<button data-realm="${r.id}" style="background:rgba(30,41,59,0.85); color:#cbd5e1; border:1px solid rgba(71,85,105,0.6); border-radius:6px; padding:7px 10px; font-size:0.75rem; text-align:left; cursor:pointer;">${r.label}</button>`
            ).join('')}
          </div>
        </div>
      </div>
    `;

    uiRoot.appendChild(this._overlay);
  }

  private _bindEvents(): void {
    if (!this._overlay || typeof document === 'undefined') return;

    this._overlay.querySelector('#btn-resume-game')?.addEventListener('click', () => {
      this.close();
      this._onResume?.();
    });

    const qualitySelect = this._overlay.querySelector('#select-quality') as HTMLSelectElement | null;
    qualitySelect?.addEventListener('change', () => {
      const val = qualitySelect.value as QualityProfile;
      this._qualityManager?.setProfile(val);
    });

    const fovSlider = this._overlay.querySelector('#slider-fov') as HTMLInputElement | null;
    const fovLabel = this._overlay.querySelector('#val-fov');
    fovSlider?.addEventListener('input', () => {
      const fov = Number(fovSlider.value);
      if (fovLabel) fovLabel.textContent = `${fov}°`;
      if (this._playerController) {
        this._playerController.baseFov = fov;
      }
      this._accessibilityManager?.updateSettings({ fieldOfView: fov });
    });

    const sensSlider = this._overlay.querySelector('#slider-sens') as HTMLInputElement | null;
    const sensLabel = this._overlay.querySelector('#val-sens');
    sensSlider?.addEventListener('input', () => {
      const mult = Number(sensSlider.value);
      if (sensLabel) sensLabel.textContent = `${mult.toFixed(1)}x`;
      if (this._playerController) {
        this._playerController.mouseSensitivity = 0.0022 * mult;
      }
      this._accessibilityManager?.updateSettings({ mouseSensitivity: mult });
    });

    this._overlay.querySelectorAll('button[data-realm]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const realmId = (btn as HTMLElement).dataset.realm;
        const target = REALM_TELEPORTS.find((r) => r.id === realmId);
        if (target && this._playerController) {
          this._playerController.setPosition(target.position);
          this.close();
          this._onResume?.();
        }
      });
    });
  }

  public open(): void {
    this._isOpen = true;
    if (this._overlay) {
      this._overlay.style.display = 'flex';
    }
  }

  public close(): void {
    this._isOpen = false;
    if (this._overlay) {
      this._overlay.style.display = 'none';
    }
  }

  public toggle(): void {
    if (this._isOpen) {
      this.close();
    } else {
      this.open();
    }
  }

  public get isOpen(): boolean {
    return this._isOpen;
  }

  public dispose(): void {
    this._overlay?.remove();
    this._overlay = null;
  }
}
