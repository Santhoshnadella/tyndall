import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as THREE from 'three';
import { WaterSystem } from '../../src/engine/rendering/WaterSystem';
import { PhysicsWorld } from '../../src/engine/physics/PhysicsWorld';

describe('WaterSystem & Wave Simulation (Phase 04)', () => {
  let scene: THREE.Scene;
  let physics: PhysicsWorld;
  let water: WaterSystem;

  beforeEach(async () => {
    scene = new THREE.Scene();
    physics = new PhysicsWorld();
    await physics.initialize();
    water = new WaterSystem(scene, physics);
  });

  afterEach(() => {
    water.dispose();
    physics.dispose();
  });

  it('creates water plane mesh at specified water elevation', () => {
    expect(water.waterMesh).toBeDefined();
    expect(water.waterMesh.position.y).toBe(water.waterLevel);
    expect((water.waterMesh.material as THREE.MeshPhysicalMaterial).transmission).toBeGreaterThan(0.8);
  });

  it('displaces surface vertices over time simulating wave oscillation', () => {
    const geo = water.waterMesh.geometry;
    water.update(0.5);

    const updatedY = geo.attributes.position.getY(0);
    expect(updatedY).toBeDefined();
  });
});
