import { describe, it, expect, beforeEach } from 'vitest';
import * as THREE from 'three';
import { GlassDesertEnvironment } from '../../src/world/environments/glassdesert/GlassDesertEnvironment';
import { DrownedCityEnvironment } from '../../src/world/environments/drownedcity/DrownedCityEnvironment';
import { BlackMountainEnvironment } from '../../src/world/environments/blackmountain/BlackMountainEnvironment';
import { AetherEnvironment } from '../../src/world/environments/aether/AetherEnvironment';

describe('Five-Biome Regional Environments (Phase 07)', () => {
  let scene: THREE.Scene;

  beforeEach(() => {
    scene = new THREE.Scene();
  });

  it('initializes and updates Biome 02 Glass Desert (07B)', () => {
    const env = new GlassDesertEnvironment(scene, null);
    expect(env.group.children.length).toBeGreaterThan(10);
    expect(() => env.update(0.016)).not.toThrow();
    env.dispose();
  });

  it('initializes and updates Biome 03 Drowned City (07C)', () => {
    const env = new DrownedCityEnvironment(scene, null);
    expect(env.group.children.length).toBeGreaterThan(10);
    expect(() => env.update(0.016)).not.toThrow();
    env.dispose();
  });

  it('initializes and updates Biome 04 Black Mountain (07D)', () => {
    const env = new BlackMountainEnvironment(scene, null);
    expect(env.group.children.length).toBeGreaterThan(5);
    expect(() => env.update(0.016)).not.toThrow();
    env.dispose();
  });

  it('initializes and updates Biome 05 The Aether (07E)', () => {
    const env = new AetherEnvironment(scene, null);
    expect(env.group.children.length).toBeGreaterThan(5);
    expect(() => env.update(0.016)).not.toThrow();
    env.dispose();
  });
});
