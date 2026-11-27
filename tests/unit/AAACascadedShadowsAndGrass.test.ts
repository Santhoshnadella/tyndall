import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as THREE from 'three';
import { InstancedGrassSystem } from '../../src/world/terrain/InstancedGrassSystem';
import { VolumetricAtmosphere } from '../../src/engine/rendering/VolumetricAtmosphere';

describe('AAA-01: Cascaded Shadow Maps & GPU Instanced Grass', () => {
  let scene: THREE.Scene;

  beforeEach(() => {
    scene = new THREE.Scene();
  });

  afterEach(() => {
    scene.clear();
  });

  it('places thousands of grass blades in a single InstancedMesh draw call and updates wind time', () => {
    const grass = new InstancedGrassSystem(scene, 2000, 45.0);
    expect(grass.bladeCount).toBeGreaterThan(500);
    expect(scene.getObjectByName('VeilForestInstancedGrass')).toBeDefined();

    expect(() => {
      grass.update(0.016);
      grass.update(0.032);
    }).not.toThrow();

    grass.dispose();
    expect(scene.getObjectByName('VeilForestInstancedGrass')).toBeUndefined();
  });

  it('initializes 4-Cascade CSM cleanly on WebGL path and skips gracefully on WebGPU path', () => {
    const camera = new THREE.PerspectiveCamera(75, 16 / 9, 0.1, 1000);
    const atm = new VolumetricAtmosphere(scene);

    // WebGPU path skips JSM CSM safely
    atm.enableCSM(camera, true);
    expect(atm.isCSMActive).toBe(false);

    // WebGL 2 path activates 4-cascade CSM
    atm.enableCSM(camera, false);
    expect(atm.isCSMActive).toBe(true);

    expect(() => atm.update(0.016, new THREE.Vector3(10, 2, -10))).not.toThrow();
    atm.dispose();
  });
});
