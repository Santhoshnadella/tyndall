import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as THREE from 'three';
import { WorldStreamer } from '../../src/world/streaming/WorldStreamer';
import { WorldSectorChunk, ChunkLOD } from '../../src/world/streaming/WorldSectorChunk';
import { BiomeType } from '../../src/world/streaming/WorldMap';

describe('WorldStreamer & Chunk LOD System (Phase 06)', () => {
  let scene: THREE.Scene;
  let streamer: WorldStreamer;

  beforeEach(() => {
    scene = new THREE.Scene();
    // activeRadius = 1 means 3x3 grid = 9 chunks
    streamer = new WorldStreamer(scene, null, 1);
  });

  afterEach(() => {
    streamer.dispose();
  });

  it('initializes and streams 9 chunks around the origin', () => {
    expect(streamer.loadedChunksCount).toBe(9);
    const centerChunk = streamer.getChunk(0, 0);
    expect(centerChunk).toBeDefined();
    expect(centerChunk?.currentLOD).toBe(ChunkLOD.HIGH);
    expect(centerChunk?.biome.type).toBe(BiomeType.VEIL_FOREST);
  });

  it('transitions chunk LOD based on distance', () => {
    const chunk = new WorldSectorChunk(0, 0, null);
    expect(chunk.currentLOD).toBe(ChunkLOD.HIGH);

    chunk.updateLOD(250.0); // Mid-range
    expect(chunk.currentLOD).toBe(ChunkLOD.MEDIUM);

    chunk.updateLOD(500.0); // Far horizon
    expect(chunk.currentLOD).toBe(ChunkLOD.LOW);

    chunk.dispose();
    expect(chunk.isDisposed).toBe(true);
  });

  it('dynamically streams new sectors and disposes out-of-range chunks during traversal', () => {
    expect(streamer.getChunk(0, 0)).toBeDefined();

    // Move player far to the West (Glass Desert, x: -600)
    streamer.updateStreaming(new THREE.Vector3(-600, 0, 0));

    // Old center chunk (0, 0) should be unmounted and disposed
    expect(streamer.getChunk(0, 0)).toBeUndefined();

    // New chunks around x: -600 should be active
    const newChunk = streamer.getChunk(-2, 0);
    expect(newChunk).toBeDefined();
    expect(streamer.currentBiome.type).toBe(BiomeType.GLASS_DESERT);
  });
});
