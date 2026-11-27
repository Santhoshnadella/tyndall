import { describe, it, expect } from 'vitest';
import * as THREE from 'three';
import { CampaignManager, MissionStatus } from '../../src/gameplay/campaign/CampaignManager';
import { AbilityManager } from '../../src/gameplay/progression/AbilityManager';
import { CreatureManager } from '../../src/gameplay/creatures/CreatureManager';
import { RegionalPuzzleNetwork } from '../../src/gameplay/puzzle/RegionalPuzzleNetwork';

describe('Campaign, Progression, Creatures & Puzzle Networks (Phase 08)', () => {
  it('manages 15 campaign missions and advances sequentially', () => {
    const cm = new CampaignManager();
    expect(cm.activeMission?.id).toBe('M01_FIRST_DAWN');
    expect(cm.getMissionStatus('M01_FIRST_DAWN')).toBe(MissionStatus.ACTIVE);
    expect(cm.getMissionStatus('M02_CATHEDRAL_OF_LEAVES')).toBe(MissionStatus.LOCKED);

    // Complete mission 1
    const success = cm.completeMission('M01_FIRST_DAWN');
    expect(success).toBe(true);
    expect(cm.getMissionStatus('M01_FIRST_DAWN')).toBe(MissionStatus.COMPLETED);
    expect(cm.getMissionStatus('M02_CATHEDRAL_OF_LEAVES')).toBe(MissionStatus.ACTIVE);
    expect(cm.completedCount).toBe(1);
  });

  it('manages all 12 optical abilities and unlocks rewards', () => {
    const am = new AbilityManager();
    expect(am.isUnlocked('LUMEN_SIGHT')).toBe(false);
    expect(am.unlockedCount).toBe(0);

    am.unlockAbility('LUMEN_SIGHT');
    expect(am.isUnlocked('LUMEN_SIGHT')).toBe(true);
    expect(am.unlockedCount).toBe(1);

    am.unlockAbility('BEAM_CONTROL');
    expect(am.isUnlocked('BEAM_CONTROL')).toBe(true);
    expect(am.unlockedCount).toBe(2);

    const activated = am.setActiveAbility('LUMEN_SIGHT');
    expect(activated).toBe(true);
    expect(am.activeAbilityId).toBe('LUMEN_SIGHT');
  });

  it('spawns and updates regional creatures across biomes', () => {
    const scene = new THREE.Scene();
    const creatures = new CreatureManager(scene);
    expect(creatures.creatureCount).toBeGreaterThanOrEqual(14);
    expect(() => creatures.update(0.016)).not.toThrow();
    creatures.dispose();
  });

  it('coordinates regional optical puzzle networks', () => {
    const net = new RegionalPuzzleNetwork();
    const puzzle = net.getPuzzle('PUZZLE_VEIL_FOREST_CANOPY');
    expect(puzzle).toBeDefined();
    expect(puzzle?.isSolved).toBe(false);

    const solved = net.solvePuzzle('PUZZLE_VEIL_FOREST_CANOPY');
    expect(solved).toBe(true);
    expect(puzzle?.isSolved).toBe(true);
    expect(net.solvedCount).toBe(1);
  });
});
