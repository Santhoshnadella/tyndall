import { describe, it, expect, beforeEach } from 'vitest';
import { AssetLoader } from '../../src/engine/assets/AssetLoader';

describe('AssetLoader Subsystem', () => {
  let assetLoader: AssetLoader;

  beforeEach(() => {
    assetLoader = new AssetLoader();
  });

  it('creates and manages procedural grid textures', () => {
    const texture = assetLoader.createProceduralGridTexture(256);
    expect(texture).toBeDefined();
    texture.dispose();
  });

  it('disposes resources without errors', () => {
    expect(() => assetLoader.dispose()).not.toThrow();
  });
});
