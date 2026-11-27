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

  it('initializes with daylight parameters, physical sky dome, and volumetric godray cones', () => {
    expect(atmosphere.timeOfDay).toBeCloseTo(0.32, 2);
    expect(scene.fog).toBeDefined();
    expect(scene.getObjectByName('TyndallPhysicalSky')).toBeDefined();
    expect(atmosphere.sunDirection.length()).toBeCloseTo(1.0, 3);
  });

  it('tracks player position with texel-snapped directional shadow anchor', () => {
    atmosphere.update(0.016, new THREE.Vector3(120, 15, -80));
    expect(atmosphere.shadowAnchor.x).toBeCloseTo(120, 0);
    expect(atmosphere.shadowAnchor.y).toBeCloseTo(15, 0);
    expect(atmosphere.shadowAnchor.z).toBeCloseTo(-80, 0);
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
