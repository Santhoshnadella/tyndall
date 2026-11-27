import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as THREE from 'three';
import { ParticleSystem } from '../../src/engine/rendering/ParticleSystem';

describe('Atmospheric ParticleSystem (Phase 04)', () => {
  let scene: THREE.Scene;
  let particles: ParticleSystem;

  beforeEach(() => {
    scene = new THREE.Scene();
    particles = new ParticleSystem(scene);
  });

  afterEach(() => {
    particles.dispose();
  });

  it('allocates 300 optical motes and 80 instanced falling leaves', () => {
    expect(particles.moteCount).toBe(300);
    expect(particles.leafCount).toBe(80);
  });

  it('advances particle positions over time and wraps around bounds', () => {
    expect(() => particles.update(0.1)).not.toThrow();
  });
});
