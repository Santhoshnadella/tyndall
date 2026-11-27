import { describe, it, expect, beforeEach } from 'vitest';
import { CampaignManager } from '../../src/gameplay/campaign/CampaignManager';
import { AbilityManager } from '../../src/gameplay/progression/AbilityManager';
import { RegionalPuzzleNetwork } from '../../src/gameplay/puzzle/RegionalPuzzleNetwork';
import { CinematicDirector, GameEnding } from '../../src/cinematics/CinematicDirector';
import { MasterCampaignOrchestrator } from '../../src/gameplay/campaign/MasterCampaignOrchestrator';

describe('MasterCampaignOrchestrator & The Three Endings (EXP-06)', () => {
  let campaignManager: CampaignManager;
  let abilityManager: AbilityManager;
  let puzzleNetwork: RegionalPuzzleNetwork;
  let cinematicDirector: CinematicDirector;
  let orchestrator: MasterCampaignOrchestrator;

  beforeEach(() => {
    campaignManager = new CampaignManager();
    abilityManager = new AbilityManager();
    puzzleNetwork = new RegionalPuzzleNetwork();
    cinematicDirector = new CinematicDirector();

    orchestrator = new MasterCampaignOrchestrator(
      campaignManager,
      abilityManager,
      puzzleNetwork,
      cinematicDirector
    );
  });

  it('initializes with complete campaign structure across all 5 realms and 15 missions', () => {
    const summary = orchestrator.getProgressSummary();
    expect(summary.totalMissions).toBe(15);
    expect(summary.totalAbilities).toBe(12);
    expect(summary.completedMissionsCount).toBe(0);
    expect(summary.unlockedAbilitiesCount).toBe(0);
    expect(summary.isCampaignComplete).toBe(false);
    expect(summary.activeEnding).toBeNull();
  });

  it('progressively advances missions and unlocks corresponding optical abilities', () => {
    // Mission 1: The First Dawn -> Unlocks Lumen Sight (LUMEN_SIGHT)
    campaignManager.completeMission('M01_FIRST_DAWN');
    expect(abilityManager.isUnlocked('LUMEN_SIGHT')).toBe(true);

    // Mission 2: Cathedral of Leaves -> Unlocks Beam Control (BEAM_CONTROL)
    campaignManager.completeMission('M02_CATHEDRAL_OF_LEAVES');
    expect(abilityManager.isUnlocked('BEAM_CONTROL')).toBe(true);

    const summary = orchestrator.getProgressSummary();
    expect(summary.completedMissionsCount).toBe(2);
    expect(summary.unlockedAbilitiesCount).toBe(2);
  });

  it('links regional optical puzzle network solutions to campaign progress', () => {
    // Advance through M01 and M02 to reach M03
    campaignManager.completeMission('M01_FIRST_DAWN');
    campaignManager.completeMission('M02_CATHEDRAL_OF_LEAVES');
    expect(campaignManager.activeMission?.id).toBe('M03_FORGOTTEN_CANOPY');

    // Solve Realm 01 Climax Puzzle
    puzzleNetwork.solvePuzzle('PUZZLE_VEIL_FOREST_CANOPY');

    // M03 completed and unlocks PRISM_SPLIT
    expect(abilityManager.isUnlocked('PRISM_SPLIT')).toBe(true);
    expect(campaignManager.activeMission?.id).toBe('M04_MIRROR_SEA');
  });

  it('advances full campaign to 100% completion through all 15 missions and 12 abilities', () => {
    orchestrator.advanceFullCampaign();

    const summary = orchestrator.getProgressSummary();
    expect(summary.completedMissionsCount).toBe(15);
    expect(summary.unlockedAbilitiesCount).toBe(12);
  });

  it('triggers Ending I: The Illumination and updates campaign state', () => {
    orchestrator.advanceFullCampaign();
    orchestrator.triggerEnding(GameEnding.THE_ILLUMINATION);

    const summary = orchestrator.getProgressSummary();
    expect(summary.isCampaignComplete).toBe(true);
    expect(summary.activeEnding).not.toBeNull();
    expect(summary.activeEnding?.type).toBe(GameEnding.THE_ILLUMINATION);
    expect(summary.activeEnding?.title).toContain('The Illumination');
  });

  it('triggers Ending II: The Preservation and updates campaign state', () => {
    orchestrator.advanceFullCampaign();
    orchestrator.triggerEnding(GameEnding.THE_PRESERVATION);

    const summary = orchestrator.getProgressSummary();
    expect(summary.isCampaignComplete).toBe(true);
    expect(summary.activeEnding).not.toBeNull();
    expect(summary.activeEnding?.type).toBe(GameEnding.THE_PRESERVATION);
    expect(summary.activeEnding?.title).toContain('The Preservation');
  });

  it('triggers Ending III: The Transcendence and updates campaign state', () => {
    orchestrator.advanceFullCampaign();
    orchestrator.triggerEnding(GameEnding.THE_TRANSCENDENCE);

    const summary = orchestrator.getProgressSummary();
    expect(summary.isCampaignComplete).toBe(true);
    expect(summary.activeEnding).not.toBeNull();
    expect(summary.activeEnding?.type).toBe(GameEnding.THE_TRANSCENDENCE);
    expect(summary.activeEnding?.title).toContain('The Transcendence');
  });
});
