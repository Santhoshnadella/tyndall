import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as THREE from 'three';
import { VeilForestEnvironment } from '../../src/world/environments/veilforest/VeilForestEnvironment';
import { PhysicsWorld } from '../../src/engine/physics/PhysicsWorld';
import { AssetLoader } from '../../src/engine/assets/AssetLoader';

describe('VeilForestEnvironment (Phase 04)', () => {
  let scene: THREE.Scene;
  let physics: PhysicsWorld;
  let assetLoader: AssetLoader;
  let forest: VeilForestEnvironment;

  beforeEach(async () => {
    scene = new THREE.Scene();
    physics = new PhysicsWorld();
    await physics.initialize();
    assetLoader = new AssetLoader();
    forest = new VeilForestEnvironment(scene, physics, assetLoader);
  });

  afterEach(() => {
    forest.dispose();
    physics.dispose();
    assetLoader.dispose();
  });

  it('generates colossal trees, bridge, and instanced vegetation', () => {
    expect(scene.children.length).toBeGreaterThan(5);
  });

  it('updates wind oscillation on foliage instances without throwing', () => {
    expect(() => forest.update(0.016)).not.toThrow();
  });
});
