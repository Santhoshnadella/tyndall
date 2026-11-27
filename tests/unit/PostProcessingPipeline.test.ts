import { describe, it, expect, vi } from 'vitest';
import * as THREE from 'three';
import { PostProcessingPipeline } from '../../src/engine/rendering/PostProcessingPipeline';
import { QUALITY_CONFIGS, QualityProfile } from '../../src/engine/optimization/QualityProfileManager';

describe('PostProcessingPipeline (REVAMP-03)', () => {
  it('gracefully falls back to direct renderer.render when WebGPU or headless mock is used', () => {
    const mockRenderer = {
      render: vi.fn(),
    } as unknown as THREE.WebGLRenderer;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 16 / 9, 0.1, 1000);

    const pipeline = new PostProcessingPipeline(mockRenderer, scene, camera, true);
    expect(pipeline.isComposerActive).toBe(false);

    pipeline.render();
    expect((mockRenderer as any).render).toHaveBeenCalledWith(scene, camera);

    // Should not throw when applying quality profiles or resizing
    expect(() => {
      pipeline.applyQualityProfile(QUALITY_CONFIGS[QualityProfile.HIGH]);
      pipeline.setSize(1920, 1080);
      pipeline.dispose();
    }).not.toThrow();
  });
});
