/**
 * TYNDALL — NarrativeSubtitleHUD
 * Displays cinematic narrative subtitles, architect voice echoes,
 * and environmental memory transcripts.
 */

export interface SubtitleCue {
  speaker: string;
  text: string;
  durationSec: number;
}

export class NarrativeSubtitleHUD {
  private _element: HTMLElement | null = null;
  private _speakerElement: HTMLElement | null = null;
  private _textElement: HTMLElement | null = null;
  private _timeoutId: any = null;

  constructor() {
    this._createDom();
  }

  private _createDom(): void {
    if (typeof document === 'undefined') return;

    this._element = document.createElement('div');
    this._element.id = 'hud-narrative-subtitles';
    this._element.style.position = 'absolute';
    this._element.style.bottom = '110px';
    this._element.style.left = '50%';
    this._element.style.transform = 'translateX(-50%)';
    this._element.style.fontFamily = '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    this._element.style.color = '#f8fafc';
    this._element.style.background = 'rgba(15, 23, 42, 0.88)';
    this._element.style.border = '1px solid rgba(148, 163, 184, 0.3)';
    this._element.style.borderRadius = '8px';
    this._element.style.padding = '8px 20px';
    this._element.style.maxWidth = '640px';
    this._element.style.textAlign = 'center';
    this._element.style.display = 'none';
    this._element.style.zIndex = '60';
    this._element.style.backdropFilter = 'blur(10px)';
    this._element.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.6)';

    this._speakerElement = document.createElement('div');
    this._speakerElement.style.color = '#38bdf8';
    this._speakerElement.style.fontSize = '0.75rem';
    this._speakerElement.style.fontWeight = 'bold';
    this._speakerElement.style.letterSpacing = '1px';
    this._speakerElement.style.marginBottom = '4px';
    this._element.appendChild(this._speakerElement);

    this._textElement = document.createElement('div');
    this._textElement.style.fontSize = '0.95rem';
    this._textElement.style.lineHeight = '1.4';
    this._element.appendChild(this._textElement);

    document.body.appendChild(this._element);
  }

  public showSubtitle(speaker: string, text: string, durationSec: number = 4.0): void {
    if (!this._element || !this._speakerElement || !this._textElement) return;

    if (this._timeoutId) {
      clearTimeout(this._timeoutId);
      this._timeoutId = null;
    }

    this._speakerElement.textContent = speaker.toUpperCase();
    this._textElement.textContent = text;
    this._element.style.display = 'block';

    this._timeoutId = setTimeout(() => {
      if (this._element) {
        this._element.style.display = 'none';
      }
      this._timeoutId = null;
    }, durationSec * 1000);
  }

  public hide(): void {
    if (this._timeoutId) {
      clearTimeout(this._timeoutId);
      this._timeoutId = null;
    }
    if (this._element) {
      this._element.style.display = 'none';
    }
  }

  public dispose(): void {
    this.hide();
    this._element?.remove();
  }
}
