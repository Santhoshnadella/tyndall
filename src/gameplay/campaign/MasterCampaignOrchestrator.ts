/**
 * TYNDALL — Master Campaign Orchestrator (Expansion Program 06)
 * Coordinates the full campaign lifecycle across all 5 Realms (15 Regions),
 * manages all 15 campaign missions, unlocks all 12 Aperture optical abilities,
 * evaluates regional puzzle networks, and executes the three canonical endings.
 */

import {
  CampaignManager,
  CAMPAIGN_MISSIONS,
  MissionDefinition,
  MissionStatus,
} from './CampaignManager';
import { AbilityManager } from '../progression/AbilityManager';
import { RegionalPuzzleNetwork } from '../puzzle/RegionalPuzzleNetwork';
import { CinematicDirector, GameEnding, EndingDetails, ENDINGS } from '../../cinematics/CinematicDirector';
import { AudioManager } from '../../audio/AudioManager';

export interface CampaignProgressSummary {
  activeMission: MissionDefinition | undefined;
  totalMissions: number;
  completedMissionsCount: number;
  unlockedAbilitiesCount: number;
  totalAbilities: number;
  solvedPuzzlesCount: number;
  activeEnding: EndingDetails | null;
  isCampaignComplete: boolean;
}

export class MasterCampaignOrchestrator {
  private readonly _campaignManager: CampaignManager;
  private readonly _abilityManager: AbilityManager;
  private readonly _puzzleNetwork: RegionalPuzzleNetwork;
  private readonly _cinematicDirector: CinematicDirector;
  private readonly _audioManager: AudioManager | null;

  private _activeEnding: EndingDetails | null = null;
  private _isCampaignComplete: boolean = false;

  constructor(
    campaignManager: CampaignManager,
    abilityManager: AbilityManager,
    puzzleNetwork: RegionalPuzzleNetwork,
    cinematicDirector: CinematicDirector,
    audioManager: AudioManager | null = null
  ) {
    this._campaignManager = campaignManager;
    this._abilityManager = abilityManager;
    this._puzzleNetwork = puzzleNetwork;
    this._cinematicDirector = cinematicDirector;
    this._audioManager = audioManager;

    this._setupCampaignCallbacks();
    this._setupPuzzleNetworkCallbacks();
  }

  /**
   * Links campaign mission completion events with ability unlocks and biome audio transitions.
   */
  private _setupCampaignCallbacks(): void {
    this._campaignManager.setOnMissionStatusChanged((mission: MissionDefinition, status: MissionStatus) => {
      if (status === MissionStatus.COMPLETED) {
        // Unlock corresponding ability if defined
        if (mission.rewardAbilityId) {
          this._abilityManager.unlockAbility(mission.rewardAbilityId);
        }

        // Shift audio theme based on campaign progression
        if (this._audioManager) {
          this._audioManager.setBiomeAmbience(mission.biome);
        }

        console.info(`[MasterCampaignOrchestrator] Mission '${mission.title}' completed in ${mission.biome}!`);
      }
    });
  }

  /**
   * Links regional optical puzzle network solutions to campaign milestones.
   */
  private _setupPuzzleNetworkCallbacks(): void {
    const originalSolve = this._puzzleNetwork.solvePuzzle.bind(this._puzzleNetwork);
    this._puzzleNetwork.solvePuzzle = (puzzleId: string): boolean => {
      const result = originalSolve(puzzleId);
      if (result) {
        console.info(`[MasterCampaignOrchestrator] Regional optical puzzle solved: ${puzzleId}`);

        // Realm 01 climax -> completes M03
        if (puzzleId === 'PUZZLE_VEIL_FOREST_CANOPY') {
          this._completeMissionIfActive('M03_FORGOTTEN_CANOPY');
        }
        // Realm 02 climax -> completes M06
        else if (puzzleId === 'PUZZLE_GLASS_DESERT_MERIDIAN') {
          this._completeMissionIfActive('M06_BURNING_MERIDIAN');
        }
        // Realm 03 climax -> completes M09
        else if (puzzleId === 'PUZZLE_DROWNED_CITY_ALTAR') {
          this._completeMissionIfActive('M09_ABYSSAL_OBSERVATORY');
        }
        // Realm 04 climax -> completes M12
        else if (puzzleId === 'PUZZLE_BLACK_MOUNTAIN_FISSURE') {
          this._completeMissionIfActive('M12_HOLLOW_CORE');
        }
        // Realm 05 climax -> completes M15
        else if (puzzleId === 'PUZZLE_AETHER_SPECTRUM') {
          this._completeMissionIfActive('M15_LAST_SPECTRUM');
        }
      }
      return result;
    };
  }

  private _completeMissionIfActive(missionId: string): void {
    const current = this._campaignManager.activeMission;
    if (current && current.id === missionId && this._campaignManager.getMissionStatus(missionId) !== MissionStatus.COMPLETED) {
      this._campaignManager.completeMission(missionId);
    }
  }

  /**
   * Advances the campaign through all 15 missions programmatically (used for testing and validation).
   */
  public advanceFullCampaign(): void {
    for (const mission of CAMPAIGN_MISSIONS) {
      if (this._campaignManager.getMissionStatus(mission.id) !== MissionStatus.COMPLETED) {
        this._campaignManager.completeMission(mission.id);
      }
    }
  }

  /**
   * Executes one of the three canonical branching endings.
   */
  public triggerEnding(endingType: GameEnding): void {
    this._activeEnding = ENDINGS[endingType];
    this._isCampaignComplete = true;

    // Trigger visual/audio cinematic sequence
    this._cinematicDirector.triggerEnding(endingType);

    console.info(`[MasterCampaignOrchestrator] CANONICAL CAMPAIGN ENDING EXECUTED: ${this._activeEnding.title}`);
  }

  /**
   * Returns a comprehensive progress report across all systems.
   */
  public getProgressSummary(): CampaignProgressSummary {
    return {
      activeMission: this._campaignManager.activeMission,
      totalMissions: CAMPAIGN_MISSIONS.length,
      completedMissionsCount: this._campaignManager.completedCount,
      unlockedAbilitiesCount: this._abilityManager.unlockedCount,
      totalAbilities: this._abilityManager.totalCount,
      solvedPuzzlesCount: this._puzzleNetwork.solvedCount,
      activeEnding: this._activeEnding,
      isCampaignComplete: this._isCampaignComplete,
    };
  }

  // Getters
  public get campaignManager(): CampaignManager {
    return this._campaignManager;
  }

  public get abilityManager(): AbilityManager {
    return this._abilityManager;
  }

  public get puzzleNetwork(): RegionalPuzzleNetwork {
    return this._puzzleNetwork;
  }

  public get cinematicDirector(): CinematicDirector {
    return this._cinematicDirector;
  }

  public get activeEnding(): EndingDetails | null {
    return this._activeEnding;
  }

  public get isCampaignComplete(): boolean {
    return this._isCampaignComplete;
  }
}
