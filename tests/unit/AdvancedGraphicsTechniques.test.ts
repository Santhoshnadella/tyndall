import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as THREE from 'three';
import { ShellMossSystem } from '../../src/engine/rendering/ShellMossSystem';
import { applyFresnelRim } from '../../src/engine/rendering/ShaderEnhancements';
import { TerrainWorkerClient } from '../../src/world/terrain/TerrainWorkerClient';
import { PostProcessingPipeline } from '../../src/engine/rendering/PostProcessingPipeline';
import { BiomeType } from '../../src/world/streaming/WorldMap';

describe('GFX-01..06: Advanced Graphics Techniques', () => {
  let scene: THREE.Scene;

  beforeEach(() => {
    scene = new THREE.Scene();
  });

  afterEach(() => {
    scene.clear();
  });

  it('GFX-02: ShellMossSystem creates multi-layer shell moss patches and updates wind', () => {
    const moss = new ShellMossSystem(scene);
    moss.addMossPatch(new THREE.Vector3(0, 1, -5), 1.0, 10.0, 8);
    expect(moss.patchCount).toBe(8);
    expect(() => moss.update(0.016)).not.toThrow();
    moss.dispose();
    expect(moss.patchCount).toBe(0);
  });

  it('GFX-03: applyFresnelRim attaches onBeforeCompile shader hook safely', () => {
    const mat = new THREE.MeshStandardMaterial({ color: 0x38bdf8 });
    expect(() => applyFresnelRim(mat, 0x67e8f9, 2.8, 1.4)).not.toThrow();
    expect(typeof mat.onBeforeCompile).toBe('function');
    mat.dispose();
  });

  it('GFX-01 & GFX-05: PostProcessingPipeline updateEffects handles sun, aiming, and biome grading safely', () => {
    const mockRenderer = { render: () => {} } as unknown as THREE.WebGLRenderer;
    const camera = new THREE.PerspectiveCamera(75, 16 / 9, 0.1, 1000);
    const pipeline = new PostProcessingPipeline(mockRenderer, scene, camera, true);

    expect(() => {
      pipeline.updateEffects(new THREE.Vector3(0, -1, 0), true, BiomeType.VEIL_FOREST, 0.016);
      pipeline.updateEffects(new THREE.Vector3(1, -0.5, 0), false, BiomeType.AETHER, 0.016);
    }).not.toThrow();

    pipeline.dispose();
  });

  it('GFX-06: TerrainWorkerClient generates heightfield arrays asynchronously', async () => {
    const worker = new TerrainWorkerClient();
    const result = await worker.generateHeightfield(0, 0, 64, 16);
    expect(result.heights).toBeInstanceOf(Float32Array);
    expect(result.heights.length).toBe(17 * 17);
    worker.dispose();
  });
});
