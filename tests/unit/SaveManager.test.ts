import { describe, it, expect, beforeEach } from 'vitest';
import { SaveManager, PlayerSaveState } from '../../src/save/SaveManager';

describe('SaveManager Subsystem (Phase 05)', () => {
  let saveManager: SaveManager;

  const mockPlayerState: PlayerSaveState = {
    position: { x: 5.5, y: 1.8, z: -10.2 },
    rotation: { yaw: 1.57, pitch: -0.2 },
    unlockedAbilities: {
      lumenSight: true,
      beamControl: true,
      prismSplit: false,
      reflection: true
    }
  };

  beforeEach(async () => {
    saveManager = new SaveManager();
    await saveManager.clearSave();
  });

  it('persists and retrieves checkpoint data accurately', async () => {
    const success = await saveManager.saveCheckpoint(
      'CP_FIRST_DAWN_01',
      2,
      'Activate Lumen Sight [F]',
      mockPlayerState,
      ['puzzle_mirror_gate_01']
    );
    expect(success).toBe(true);

    const loaded = await saveManager.loadCheckpoint();
    expect(loaded).not.toBeNull();
    expect(loaded?.checkpointId).toBe('CP_FIRST_DAWN_01');
    expect(loaded?.stageIndex).toBe(2);
    expect(loaded?.objectiveText).toBe('Activate Lumen Sight [F]');
    expect(loaded?.player.position.x).toBeCloseTo(5.5);
    expect(loaded?.player.unlockedAbilities.lumenSight).toBe(true);
    expect(loaded?.solvedPuzzles).toContain('puzzle_mirror_gate_01');
  });

  it('clears checkpoint slot cleanly', async () => {
    await saveManager.saveCheckpoint('CP_TEST', 1, 'Test', mockPlayerState, []);
    await saveManager.clearSave();
    const loaded = await saveManager.loadCheckpoint();
    expect(loaded).toBeNull();
  });
});
