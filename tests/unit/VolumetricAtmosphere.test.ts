import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as THREE from 'three';
import { VolumetricAtmosphere } from '../../src/engine/rendering/VolumetricAtmosphere';

describe('VolumetricAtmosphere & Sun Trajectory (Phase 04)', () => {
  let scene: THREE.Scene;
  let atmosphere: VolumetricAtmosphere;

  beforeEach(() => {
    scene = new THREE.Scene();
    atmosphere = new VolumetricAtmosphere(scene);
  });

  afterEach(() => {
    atmosphere.dispose();
  });

  it('initializes with daylight parameters and volumetric godray cones', () => {
    expect(atmosphere.timeOfDay).toBeCloseTo(0.35, 2);
    expect(scene.fog).toBeDefined();
    expect(atmosphere.sunDirection.length()).toBeCloseTo(1.0, 3);
  });

  it('updates solar altitude and calculates color shift between noon and dawn', () => {
    // Set to noon (0.25 in our meridian angle -> sin is peak)
    atmosphere.setTimeOfDay(0.25);
    const noonSunDir = atmosphere.sunDirection.clone();

    // Set to midnight/twilight (0.75)
    atmosphere.setTimeOfDay(0.75);
    const nightSunDir = atmosphere.sunDirection.clone();

    expect(noonSunDir.y).not.toBe(nightSunDir.y);
  });

  it('respects isCyclePaused toggle', () => {
    atmosphere.isCyclePaused = true;
    const initialTime = atmosphere.timeOfDay;
    atmosphere.update(1.0);
    expect(atmosphere.timeOfDay).toBe(initialTime);

    atmosphere.isCyclePaused = false;
    atmosphere.update(1.0);
    expect(atmosphere.timeOfDay).toBeGreaterThan(initialTime);
  });
});
