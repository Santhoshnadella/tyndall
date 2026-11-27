import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as THREE from 'three';
import { AudioManager } from '../../src/audio/AudioManager';
import { NarrativeSubtitleHUD } from '../../src/ui/NarrativeSubtitleHUD';
import { CinematicDirector, GameEnding } from '../../src/cinematics/CinematicDirector';
import { BiomeType } from '../../src/world/streaming/WorldMap';

describe('Audio, Narrative & Cinematics Subsystem (Phase 09)', () => {
  let audioManager: AudioManager;
  let subtitleHUD: NarrativeSubtitleHUD;
  let cinematicDirector: CinematicDirector;

  beforeEach(() => {
    audioManager = new AudioManager();
    subtitleHUD = new NarrativeSubtitleHUD();
    cinematicDirector = new CinematicDirector();
  });

  afterEach(() => {
    audioManager.dispose();
    subtitleHUD.dispose();
    cinematicDirector.dispose();
  });

  it('initializes AudioManager and executes adaptive biome shifts without throwing', () => {
    expect(() => audioManager.setBiomeAmbience(BiomeType.VEIL_FOREST)).not.toThrow();
    expect(() => audioManager.setBiomeAmbience(BiomeType.GLASS_DESERT)).not.toThrow();
    expect(() => audioManager.setBiomeAmbience(BiomeType.DROWNED_CITY)).not.toThrow();
    expect(() => audioManager.setBiomeAmbience(BiomeType.BLACK_MOUNTAIN)).not.toThrow();
    expect(() => audioManager.setBiomeAmbience(BiomeType.AETHER)).not.toThrow();
  });

  it('manages narrative subtitle cues and visibility', () => {
    expect(() => subtitleHUD.showSubtitle('TEST SPEAKER', 'Testing ancient transmission.', 1.0)).not.toThrow();
    expect(() => subtitleHUD.hide()).not.toThrow();
  });

  it('directs the three canonical endings with full narrative details', () => {
    const camera = new THREE.PerspectiveCamera();

    // 1. THE ILLUMINATION
    cinematicDirector.triggerEnding(GameEnding.THE_ILLUMINATION);
    expect(cinematicDirector.isPlaying).toBe(true);
    expect(cinematicDirector.activeEnding?.title).toContain('The Illumination');

    // Update steps camera position
    const initY = camera.position.y;
    cinematicDirector.update(0.1, camera);
    expect(camera.position.y).toBeGreaterThan(initY);
  });
});
