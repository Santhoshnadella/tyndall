import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as THREE from 'three';
import { PhysicsWorld } from '../../src/engine/physics/PhysicsWorld';
import { SculptedTerrain } from '../../src/world/terrain/SculptedTerrain';
import { ProceduralPBRGenerator } from '../../src/engine/assets/ProceduralPBRGenerator';

describe('SculptedTerrain & ProceduralPBRGenerator (REVAMP-04)', () => {
  let scene: THREE.Scene;
  let physics: PhysicsWorld;
  let terrain: SculptedTerrain;

  beforeEach(async () => {
    scene = new THREE.Scene();
    physics = new PhysicsWorld();
    await physics.initialize({ x: 0, y: -20, z: 0 });
    terrain = new SculptedTerrain(scene, physics, 160, 40);
  });

  afterEach(() => {
    terrain.dispose();
    physics.dispose();
  });

  it('carves a natural river depression along Z = -5 and keeps spawn clearing level', () => {
    const spawnY = SculptedTerrain.sampleHeight(0, 5);
    const riverBedY = SculptedTerrain.sampleHeight(0, -5);
    expect(Math.abs(spawnY)).toBeLessThan(0.2);
    expect(riverBedY).toBeLessThan(-0.8);
  });

  it('creates a Rapier heightfield collider that responds to downward raycasts', () => {
    const hit = physics.castRay(new THREE.Vector3(20, 15, 20), new THREE.Vector3(0, -1, 0), 30);
    expect(hit).not.toBeNull();
    expect(hit!.point.y).toBeCloseTo(SculptedTerrain.sampleHeight(20, 20), 0);
  });

  it('generates PBR texture sets for all material presets without throwing', () => {
    const presets = ['BARK', 'STONE', 'GRASS_MOSS', 'SAND_SALT', 'OBSIDIAN', 'MARBLE'] as const;
    for (const preset of presets) {
      const set = ProceduralPBRGenerator.createPBRSet(preset, 128, 2);
      expect(set.map).toBeDefined();
      expect(set.normalMap).toBeDefined();
      expect(set.roughnessMap).toBeDefined();
    }
  });
});
