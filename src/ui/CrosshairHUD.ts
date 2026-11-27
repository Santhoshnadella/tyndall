import { IInteractable } from '../gameplay/interaction/InteractionManager';

/**
 * TYNDALL — Crosshair & Interaction HUD
 * Displays center crosshair with contextual prompt when hovering over interactables.
 */
export class CrosshairHUD {
  private _crosshairElement: HTMLElement | null = null;
  private _promptElement: HTMLElement | null = null;
  private _movementBadgeElement: HTMLElement | null = null;
  private _objectiveBannerElement: HTMLElement | null = null;

  constructor() {
    this.createDomElements();
  }

  private createDomElements(): void {
    if (typeof document === 'undefined') return;

    // Center Crosshair
    this._crosshairElement = document.createElement('div');
    this._crosshairElement.id = 'hud-crosshair';
    this._crosshairElement.style.position = 'absolute';
    this._crosshairElement.style.top = '50%';
    this._crosshairElement.style.left = '50%';
    this._crosshairElement.style.transform = 'translate(-50%, -50%)';
    this._crosshairElement.style.width = '6px';
    this._crosshairElement.style.height = '6px';
    this._crosshairElement.style.borderRadius = '50%';
    this._crosshairElement.style.backgroundColor = 'rgba(230, 237, 243, 0.75)';
    this._crosshairElement.style.boxShadow = '0 0 6px rgba(88, 166, 255, 0.6)';
    this._crosshairElement.style.pointerEvents = 'none';
    this._crosshairElement.style.zIndex = '50';
    this._crosshairElement.style.transition = 'transform 0.15s ease, background-color 0.15s ease';
    document.body.appendChild(this._crosshairElement);

    // Interaction Prompt
    this._promptElement = document.createElement('div');
    this._promptElement.id = 'hud-interaction-prompt';
    this._promptElement.style.position = 'absolute';
    this._promptElement.style.top = 'calc(50% + 24px)';
    this._promptElement.style.left = '50%';
    this._promptElement.style.transform = 'translateX(-50%)';
    this._promptElement.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, monospace';
    this._promptElement.style.fontSize = '0.85rem';
    this._promptElement.style.color = '#79c0ff';
    this._promptElement.style.background = 'rgba(13, 17, 23, 0.85)';
    this._promptElement.style.border = '1px solid #388bfd';
    this._promptElement.style.borderRadius = '6px';
    this._promptElement.style.padding = '4px 12px';
    this._promptElement.style.pointerEvents = 'none';
    this._promptElement.style.display = 'none';
    this._promptElement.style.zIndex = '50';
    this._promptElement.style.backdropFilter = 'blur(6px)';
    document.body.appendChild(this._promptElement);

    // Objective Banner (Top Center) — Crisp, High-Contrast Mission Guide
    this._objectiveBannerElement = document.createElement('div');
    this._objectiveBannerElement.id = 'hud-objective-banner';
    this._objectiveBannerElement.style.position = 'absolute';
    this._objectiveBannerElement.style.top = '22px';
    this._objectiveBannerElement.style.left = '50%';
    this._objectiveBannerElement.style.transform = 'translateX(-50%)';
    this._objectiveBannerElement.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    this._objectiveBannerElement.style.fontSize = '0.92rem';
    this._objectiveBannerElement.style.letterSpacing = '0.02em';
    this._objectiveBannerElement.style.color = '#f8fafc';
    this._objectiveBannerElement.style.background = 'rgba(10, 16, 28, 0.88)';
    this._objectiveBannerElement.style.border = '1px solid rgba(56, 189, 248, 0.55)';
    this._objectiveBannerElement.style.borderRadius = '10px';
    this._objectiveBannerElement.style.padding = '8px 20px';
    this._objectiveBannerElement.style.pointerEvents = 'none';
    this._objectiveBannerElement.style.zIndex = '50';
    this._objectiveBannerElement.style.backdropFilter = 'blur(10px)';
    this._objectiveBannerElement.style.boxShadow = '0 6px 24px rgba(0, 0, 0, 0.55)';
    this._objectiveBannerElement.innerHTML = '<span style="color: #38bdf8; font-weight: 700; margin-right: 8px; letter-spacing: 0.08em;">OBJECTIVE</span><span>Awaken on the dais.</span>';
    document.body.appendChild(this._objectiveBannerElement);

    // Movement State Badge
    this._movementBadgeElement = document.createElement('div');
    this._movementBadgeElement.id = 'hud-movement-badge';
    this._movementBadgeElement.style.position = 'absolute';
    this._movementBadgeElement.style.bottom = '76px';
    this._movementBadgeElement.style.left = '24px';
    this._movementBadgeElement.style.fontFamily = 'ui-monospace, monospace';
    this._movementBadgeElement.style.fontSize = '0.75rem';
    this._movementBadgeElement.style.color = '#c9d1d9';
    this._movementBadgeElement.style.background = 'rgba(13, 17, 23, 0.8)';
    this._movementBadgeElement.style.border = '1px solid #30363d';
    this._movementBadgeElement.style.borderRadius = '4px';
    this._movementBadgeElement.style.padding = '4px 10px';
    this._movementBadgeElement.style.pointerEvents = 'none';
    this._movementBadgeElement.style.zIndex = '50';
    document.body.appendChild(this._movementBadgeElement);
  }

  public setObjective(text: string): void {
    if (this._objectiveBannerElement) {
      this._objectiveBannerElement.innerHTML = `<span style="color: #38bdf8; font-weight: 700; margin-right: 8px; letter-spacing: 0.08em;">OBJECTIVE</span><span>${text}</span>`;
    }
  }

  public update(target: IInteractable | null, movementState: string, isGrounded: boolean): void {
    if (!this._crosshairElement || !this._promptElement) return;

    if (target) {
      this._crosshairElement.style.transform = 'translate(-50%, -50%) scale(2.0)';
      this._crosshairElement.style.backgroundColor = '#58a6ff';
      this._promptElement.style.display = 'block';
      this._promptElement.innerHTML = `[E] <span style="color: #f0f6fc;">${target.promptText}</span>`;
    } else {
      this._crosshairElement.style.transform = 'translate(-50%, -50%) scale(1.0)';
      this._crosshairElement.style.backgroundColor = 'rgba(230, 237, 243, 0.75)';
      this._promptElement.style.display = 'none';
    }

    if (this._movementBadgeElement) {
      const stateColor = movementState === 'SPRINT' ? '#79c0ff' : (movementState === 'CROUCH' ? '#d29922' : '#3fb950');
      this._movementBadgeElement.innerHTML = `MODE: <span style="color: ${stateColor}; font-weight: bold;">${movementState}</span> | GROUND: ${isGrounded ? 'YES' : 'AIR'}`;
    }
  }

  public dispose(): void {
    this._crosshairElement?.remove();
    this._promptElement?.remove();
    this._movementBadgeElement?.remove();
    this._objectiveBannerElement?.remove();
  }
}
