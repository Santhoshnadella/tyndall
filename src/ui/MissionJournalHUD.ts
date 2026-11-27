import { CAMPAIGN_MISSIONS, CampaignManager, MissionStatus } from '../gameplay/campaign/CampaignManager';
import { AbilityManager } from '../gameplay/progression/AbilityManager';
import { RegionalPuzzleNetwork } from '../gameplay/puzzle/RegionalPuzzleNetwork';

/**
 * TYNDALL — Mission Journal & Progression Overlay (AAA-04)
 * Press [J] to inspect Act I-V campaign missions, unlocked abilities, and regional puzzle status.
 */
export class MissionJournalHUD {
  private _overlay: HTMLElement | null = null;
  private _content: HTMLElement | null = null;
  private _isOpen: boolean = false;

  private _campaign: CampaignManager;
  private _abilities: AbilityManager;
  private _puzzles: RegionalPuzzleNetwork;

  constructor(
    campaign: CampaignManager,
    abilities: AbilityManager,
    puzzles: RegionalPuzzleNetwork
  ) {
    this._campaign = campaign;
    this._abilities = abilities;
    this._puzzles = puzzles;
    this._createDom();
  }

  private _createDom(): void {
    if (typeof document === 'undefined') return;

    const uiRoot = document.getElementById('ui-root') || document.body;
    this._overlay = document.createElement('div');
    this._overlay.id = 'mission-journal-overlay';
    this._overlay.style.cssText = `
      position: absolute; inset: 0; display: none; align-items: center; justify-content: center;
      background: rgba(3, 7, 12, 0.72); backdrop-filter: blur(14px); z-index: 62; pointer-events: auto;
    `;

    this._content = document.createElement('div');
    this._content.style.cssText = `
      width: 620px; max-width: 92vw; max-height: 82vh; overflow-y: auto;
      background: rgba(13, 19, 28, 0.94); border: 1px solid rgba(56, 189, 248, 0.38);
      border-radius: 14px; padding: 26px; color: #e2e8f0; box-shadow: 0 24px 60px rgba(0,0,0,0.7);
    `;

    this._overlay.appendChild(this._content);
    uiRoot.appendChild(this._overlay);
  }

  public refresh(): void {
    if (!this._content) return;

    const missionHtml = CAMPAIGN_MISSIONS.map((m) => {
      const st = this._campaign.getMissionStatus(m.id);
      const badgeColor =
        st === MissionStatus.COMPLETED ? '#10b981' : st === MissionStatus.ACTIVE ? '#38bdf8' : '#475569';
      return `
        <div style="display:flex; justify-content:space-between; align-items:center; padding:8px 10px; border-bottom:1px solid rgba(51,65,85,0.45);">
          <div>
            <div style="font-size:0.82rem; font-weight:600; color:#f8fafc;">Act ${m.act} — ${m.title}</div>
            <div style="font-size:0.72rem; color:#94a3b8;">${m.objective}</div>
          </div>
          <span style="font-size:0.68rem; font-weight:700; color:${badgeColor}; letter-spacing:0.06em;">${st}</span>
        </div>
      `;
    }).join('');

    this._content.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; border-bottom:1px solid rgba(148,163,184,0.2); padding-bottom:10px;">
        <div>
          <div style="font-size:1.2rem; letter-spacing:0.2em; font-weight:300;">EXPEDITION JOURNAL</div>
          <div style="font-size:0.72rem; color:#38bdf8;">Missions: ${this._campaign.completedCount}/15 | Abilities: ${this._abilities.unlockedCount}/12 | Puzzles: ${this._puzzles.solvedCount}/5</div>
        </div>
        <button id="btn-close-journal" style="background:#1e293b; color:#f8fafc; border:1px solid #475569; border-radius:6px; padding:6px 14px; cursor:pointer;">CLOSE [J]</button>
      </div>
      <div>${missionHtml}</div>
    `;

    this._content.querySelector('#btn-close-journal')?.addEventListener('click', () => this.close());
  }

  public open(): void {
    this._isOpen = true;
    this.refresh();
    if (this._overlay) this._overlay.style.display = 'flex';
  }

  public close(): void {
    this._isOpen = false;
    if (this._overlay) this._overlay.style.display = 'none';
  }

  public toggle(): void {
    if (this._isOpen) this.close();
    else this.open();
  }

  public get isOpen(): boolean {
    return this._isOpen;
  }

  public dispose(): void {
    this._overlay?.remove();
    this._overlay = null;
    this._content = null;
  }
}
