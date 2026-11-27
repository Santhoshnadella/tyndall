import { AbilityDefinition, AbilityManager } from '../gameplay/progression/AbilityManager';
import { SpectralChannel } from '../gameplay/optical/OpticalTypes';

/**
 * TYNDALL — Ability Hotbar & Aperture Energy HUD (AAA-03)
 * Displays bottom-center 12-ability slots, Aperture energy bar,
 * active wavelength badge, and ability unlock toast notifications.
 */
export class AbilityHotbarHUD {
  private _container: HTMLElement | null = null;
  private _energyFill: HTMLElement | null = null;
  private _wavelengthBadge: HTMLElement | null = null;
  private _slotsContainer: HTMLElement | null = null;
  private _toastElement: HTMLElement | null = null;
  private _toastTimer: number = 0;

  constructor(abilityManager: AbilityManager) {
    this._createDom(abilityManager);
  }

  private _createDom(abilityManager: AbilityManager): void {
    if (typeof document === 'undefined') return;

    const uiRoot = document.getElementById('ui-root') || document.body;
    this._container = document.createElement('div');
    this._container.id = 'ability-hotbar-hud';
    this._container.style.cssText = `
      position: absolute; bottom: 20px; left: 50%; transform: translateX(-50%);
      display: flex; flex-direction: column; align-items: center; gap: 6px;
      pointer-events: none; z-index: 45;
    `;

    // Energy + Wavelength Row
    const statusRow = document.createElement('div');
    statusRow.style.cssText = `
      display: flex; align-items: center; gap: 10px;
      background: rgba(10, 16, 28, 0.85); border: 1px solid rgba(56, 189, 248, 0.35);
      border-radius: 999px; padding: 4px 14px; backdrop-filter: blur(8px);
    `;

    this._wavelengthBadge = document.createElement('span');
    this._wavelengthBadge.style.cssText = `
      font-size: 0.7rem; font-weight: 700; letter-spacing: 0.08em; color: #38bdf8;
      text-transform: uppercase; min-width: 64px;
    `;
    this._wavelengthBadge.textContent = 'WHITE';

    const energyTrack = document.createElement('div');
    energyTrack.style.cssText = `
      width: 160px; height: 6px; background: rgba(30, 41, 59, 0.9);
      border-radius: 999px; overflow: hidden;
    `;
    this._energyFill = document.createElement('div');
    this._energyFill.style.cssText = `
      width: 100%; height: 100%; background: linear-gradient(90deg, #38bdf8, #818cf8);
      transition: width 0.08s linear;
    `;
    energyTrack.appendChild(this._energyFill);

    statusRow.appendChild(this._wavelengthBadge);
    statusRow.appendChild(energyTrack);
    this._container.appendChild(statusRow);

    // 12-Slot Ability Strip
    this._slotsContainer = document.createElement('div');
    this._slotsContainer.style.cssText = `
      display: flex; gap: 5px; background: rgba(10, 16, 28, 0.8);
      border: 1px solid rgba(51, 65, 85, 0.7); border-radius: 8px; padding: 5px 8px;
      backdrop-filter: blur(8px);
    `;

    const abilities = abilityManager.allAbilities;
    for (let i = 0; i < abilities.length; i++) {
      const slot = document.createElement('div');
      slot.dataset.abilityId = abilities[i].id;
      slot.title = abilities[i].name;
      slot.style.cssText = `
        width: 28px; height: 28px; border-radius: 5px; display: flex; align-items: center;
        justify-content: center; font-size: 0.65rem; font-weight: 700;
        border: 1px solid rgba(71, 85, 105, 0.6); color: #475569;
        background: rgba(15, 23, 42, 0.9); transition: all 0.2s ease;
      `;
      slot.textContent = String((i + 1) % 10);
      this._slotsContainer.appendChild(slot);
    }

    this._container.appendChild(this._slotsContainer);
    uiRoot.appendChild(this._container);

    // Unlock Toast
    this._toastElement = document.createElement('div');
    this._toastElement.style.cssText = `
      position: absolute; top: 76px; left: 50%; transform: translateX(-50%);
      background: rgba(15, 23, 42, 0.92); border: 1px solid #38bdf8;
      border-radius: 8px; padding: 8px 18px; color: #f8fafc; font-size: 0.85rem;
      display: none; z-index: 55; backdrop-filter: blur(10px);
      box-shadow: 0 8px 24px rgba(56, 189, 248, 0.25);
    `;
    uiRoot.appendChild(this._toastElement);
  }

  public showUnlockToast(ability: AbilityDefinition): void {
    if (!this._toastElement) return;
    this._toastElement.innerHTML = `<span style="color:#38bdf8; font-weight:700; margin-right:6px;">ABILITY UNLOCKED:</span>${ability.name}`;
    this._toastElement.style.display = 'block';
    this._toastTimer = 4.0;
  }

  public update(
    deltaTime: number,
    abilityManager: AbilityManager,
    energy: number,
    wavelength: SpectralChannel,
    isSplitActive: boolean
  ): void {
    if (this._toastTimer > 0) {
      this._toastTimer -= deltaTime;
      if (this._toastTimer <= 0 && this._toastElement) {
        this._toastElement.style.display = 'none';
      }
    }

    if (this._energyFill) {
      this._energyFill.style.width = `${Math.max(0, Math.min(100, energy))}%`;
    }
    if (this._wavelengthBadge) {
      const label = SpectralChannel[wavelength] || 'WHITE';
      this._wavelengthBadge.textContent = isSplitActive ? `${label} [SPLIT]` : label;
    }

    if (this._slotsContainer) {
      const abilities = abilityManager.allAbilities;
      const children = this._slotsContainer.children;
      for (let i = 0; i < abilities.length && i < children.length; i++) {
        const el = children[i] as HTMLElement;
        const ab = abilities[i];
        const isActive = abilityManager.activeAbilityId === ab.id;
        if (isActive) {
          el.style.borderColor = '#38bdf8';
          el.style.color = '#ffffff';
          el.style.background = 'rgba(2, 132, 199, 0.75)';
        } else if (ab.unlocked) {
          el.style.borderColor = 'rgba(56, 189, 248, 0.5)';
          el.style.color = '#bae6fd';
          el.style.background = 'rgba(15, 23, 42, 0.95)';
        } else {
          el.style.borderColor = 'rgba(51, 65, 85, 0.5)';
          el.style.color = '#475569';
        }
      }
    }
  }

  public dispose(): void {
    this._container?.remove();
    this._toastElement?.remove();
    this._container = null;
    this._toastElement = null;
  }
}
