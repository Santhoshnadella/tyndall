import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as THREE from 'three';
import { AssetLoader } from '../../src/engine/assets/AssetLoader';
import { WaterSystem } from '../../src/engine/rendering/WaterSystem';
import { PhysicsWorld } from '../../src/engine/physics/PhysicsWorld';

describe('AAA-02: KTX2/Meshopt Asset Pipeline & Planar Water Reflections', () => {
  let scene: THREE.Scene;
  let physics: PhysicsWorld;

  beforeEach(async () => {
    scene = new THREE.Scene();
    physics = new PhysicsWorld();
    await physics.initialize({ x: 0, y: -20, z: 0 });
  });

  afterEach(() => {
    physics.dispose();
  });

  it('initializes AssetLoader with KTX2, Draco, and Meshopt support safely', () => {
    const loader = new AssetLoader();
    expect(() => loader.initKTX2(null)).not.toThrow();
    expect(typeof loader.loadKTX2).toBe('function');
    expect(typeof loader.loadGLTF).toBe('function');
    loader.dispose();
  });

  it('constructs WaterSystem with shoreline foam shader and updates waves cleanly', () => {
    const water = new WaterSystem(scene, physics);
    expect(water.waterMesh).toBeDefined();
    expect(() => water.update(0.016)).not.toThrow();
    water.dispose();
  });
});
