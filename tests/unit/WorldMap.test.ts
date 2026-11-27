import { describe, it, expect } from 'vitest';
import { WorldMap, BiomeType } from '../../src/world/streaming/WorldMap';

describe('WorldMap & Geographic Coordinate Engine (Phase 06)', () => {
  it('correctly maps coordinates to the five contiguous biomes', () => {
    // Center is Veil Forest
    expect(WorldMap.getBiomeAt(0, 0, 0).type).toBe(BiomeType.VEIL_FOREST);
    // West is Glass Desert
    expect(WorldMap.getBiomeAt(-200, 0, 0).type).toBe(BiomeType.GLASS_DESERT);
    // East is Black Mountain
    expect(WorldMap.getBiomeAt(200, 0, 0).type).toBe(BiomeType.BLACK_MOUNTAIN);
    // South is Drowned City
    expect(WorldMap.getBiomeAt(0, 0, 200).type).toBe(BiomeType.DROWNED_CITY);
    // High altitude is The Aether
    expect(WorldMap.getBiomeAt(0, 150, 0).type).toBe(BiomeType.AETHER);
  });

  it('evaluates deterministic continuous heights across boundaries', () => {
    const h1 = WorldMap.getHeight(0, 0);
    const h2 = WorldMap.getHeight(0, 0);
    expect(h1).toBe(h2);

    // Height exists and is finite
    expect(Number.isFinite(h1)).toBe(true);
    const desertHeight = WorldMap.getHeight(-200, 0);
    expect(Number.isFinite(desertHeight)).toBe(true);
  });

  it('computes grid sector coordinates and bounds based on 256m chunk size', () => {
    const coordOrigin = WorldMap.getSectorCoord(0, 0);
    expect(coordOrigin.gridX).toBe(0);
    expect(coordOrigin.gridZ).toBe(0);

    const coordEast = WorldMap.getSectorCoord(300, 0);
    expect(coordEast.gridX).toBe(1);

    const bounds = WorldMap.getSectorBounds(0, 0);
    expect(bounds.min.x).toBe(-128);
    expect(bounds.max.x).toBe(128);
    expect(bounds.min.y).toBe(-128);
    expect(bounds.max.y).toBe(128);
  });
});
