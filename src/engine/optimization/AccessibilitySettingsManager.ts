/**
 * TYNDALL — AccessibilitySettingsManager
 * Manages player comfort and accessibility options:
 *  - Head bob intensity (0% to 100%)
 *  - Field of View (60 to 110 degrees)
 *  - Colorblind optical filter modes (None, Protanopia, Deuteranopia, Tritanopia)
 *  - Screen shake and light flash attenuation
 *  - Subtitle scale (Small, Medium, Large)
 */

export enum ColorblindMode {
  NONE = 'NONE',
  PROTANOPIA = 'PROTANOPIA',
  DEUTERANOPIA = 'DEUTERANOPIA',
  TRITANOPIA = 'TRITANOPIA'
}

export interface AccessibilitySettings {
  headBobIntensity: number; // 0.0 to 1.0
  fieldOfView: number;      // 60 to 110
  colorblindMode: ColorblindMode;
  attenuateFlashes: boolean;
  largeSubtitles: boolean;
  mouseSensitivity: number;
}

export class AccessibilitySettingsManager {
  private _settings: AccessibilitySettings = {
    headBobIntensity: 1.0,
    fieldOfView: 75,
    colorblindMode: ColorblindMode.NONE,
    attenuateFlashes: false,
    largeSubtitles: false,
    mouseSensitivity: 1.0
  };

  private _onSettingsChanged: ((s: AccessibilitySettings) => void) | null = null;

  constructor() {
    this._loadSettings();
  }

  private _loadSettings(): void {
    if (typeof localStorage !== 'undefined') {
      try {
        const raw = localStorage.getItem('tyndall_accessibility_settings');
        if (raw) {
          this._settings = { ...this._settings, ...JSON.parse(raw) };
        }
      } catch (e) {
        // Fallback to default
      }
    }
  }

  public get settings(): AccessibilitySettings {
    return { ...this._settings };
  }

  public updateSettings(partial: Partial<AccessibilitySettings>): void {
    this._settings = { ...this._settings, ...partial };

    if (typeof localStorage !== 'undefined') {
      try {
        localStorage.setItem('tyndall_accessibility_settings', JSON.stringify(this._settings));
      } catch (e) {}
    }

    console.info('[Accessibility] Settings updated:', this._settings);
    if (this._onSettingsChanged) {
      this._onSettingsChanged(this._settings);
    }
  }

  public setOnSettingsChanged(cb: (s: AccessibilitySettings) => void): void {
    this._onSettingsChanged = cb;
  }
}
