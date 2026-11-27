/**
 * TYNDALL — Master World Map & Geography
 * Defines world coordinates, biome borders, region bounding volumes,
 * and deterministic procedural heightmap evaluation across the contiguous 5-biome world.
 *
 * World Layout (Contiguous Coordinates):
 *  - Sector Chunk Size: 256m x 256m
 *  - Center (0, 0): Veil Forest (Biome 01)
 *  - West (X < -128): Glass Desert (Biome 02)
 *  - South (Z > 128): Drowned City (Biome 03)
 *  - East (X > 128): Black Mountain (Biome 04)
 *  - High Altitude (Y > 150): The Aether (Biome 05)
 */

import * as THREE from 'three';

export enum BiomeType {
  VEIL_FOREST = 'VEIL_FOREST',
  GLASS_DESERT = 'GLASS_DESERT',
  DROWNED_CITY = 'DROWNED_CITY',
  BLACK_MOUNTAIN = 'BLACK_MOUNTAIN',
  AETHER = 'AETHER'
}

export interface BiomeDefinition {
  type: BiomeType;
  name: string;
  colorPalette: {
    primary: number;
    secondary: number;
    fog: number;
  };
  baseElevation: number;
  roughness: number;
  regions: string[];
}

export const BIOMES: Record<BiomeType, BiomeDefinition> = {
  [BiomeType.VEIL_FOREST]: {
    type: BiomeType.VEIL_FOREST,
    name: 'The Veil Forest',
    colorPalette: {
      primary: 0x1c3a27,    // Deep emerald moss
      secondary: 0x2e5c3e,  // Ancient canopy green
      fog: 0x1b2820         // Humid amber-tinted forest fog
    },
    baseElevation: 0.0,
    roughness: 4.5,
    regions: ['E01 — The First Dawn', 'E02 — Cathedral of Leaves', 'E03 — The Forgotten Canopy']
  },
  [BiomeType.GLASS_DESERT]: {
    type: BiomeType.GLASS_DESERT,
    name: 'The Glass Desert',
    colorPalette: {
      primary: 0xd9c5a0,    // Bleached crystalline dune
      secondary: 0xf5f3ed,  // Polished salt flats
      fog: 0xd4b886         // Blinding heat haze
    },
    baseElevation: -2.0,
    roughness: 6.0,
    regions: ['E04 — The Mirror Sea', 'E05 — Cathedral of Glass', 'E06 — The Burning Meridian']
  },
  [BiomeType.DROWNED_CITY]: {
    type: BiomeType.DROWNED_CITY,
    name: 'The Drowned City',
    colorPalette: {
      primary: 0x0f2d42,    // Submerged basalt
      secondary: 0x0284c7,  // Bioluminescent cyan
      fog: 0x071e2e         // Abyssal deep blue
    },
    baseElevation: -15.0,
    roughness: 3.0,
    regions: ['E07 — The Sunken District', 'E08 — The Blue Cathedral', 'E09 — The Abyssal Observatory']
  },
  [BiomeType.BLACK_MOUNTAIN]: {
    type: BiomeType.BLACK_MOUNTAIN,
    name: 'The Black Mountain',
    colorPalette: {
      primary: 0x18181b,    // Obsidian and volcanic ash
      secondary: 0xd97706,  // Glowing embers
      fog: 0x0f0f12         // Ashen volcanic smog
    },
    baseElevation: 25.0,
    roughness: 18.0,
    regions: ['E10 — The Ashen Valley', 'E11 — The Ember Labyrinth', 'E12 — The Hollow Core']
  },
  [BiomeType.AETHER]: {
    type: BiomeType.AETHER,
    name: 'The Aether',
    colorPalette: {
      primary: 0x581c87,    // Violet celestial mantle
      secondary: 0x38bdf8,  // Crystalline sky resonance
      fog: 0x1e1035         // Stratospheric ether
    },
    baseElevation: 180.0,
    roughness: 12.0,
    regions: ['E13 — The Floating Meridian', 'E14 — The Infinite Observatory', 'E15 — The Last Spectrum']
  }
};

export class WorldMap {
  public static readonly CHUNK_SIZE = 256; // 256 meters per sector chunk

  /**
   * Identifies the primary biome at a continuous world position.
   */
  public static getBiomeAt(x: number, y: number, z: number): BiomeDefinition {
    // High vertical elevation is the Aether
    if (y > 120.0) {
      return BIOMES[BiomeType.AETHER];
    }

    // Horizontal geographic layout
    if (x < -128.0) {
      return BIOMES[BiomeType.GLASS_DESERT]; // West
    } else if (x > 128.0) {
      return BIOMES[BiomeType.BLACK_MOUNTAIN]; // East
    } else if (z > 128.0) {
      return BIOMES[BiomeType.DROWNED_CITY]; // South
    } else {
      return BIOMES[BiomeType.VEIL_FOREST]; // Center
    }
  }

  /**
   * Deterministic procedural heightmap evaluation function.
   * Combines multiple octaves of continuous trigonometric harmonics.
   */
  public static getHeight(x: number, z: number): number {
    const biome = this.getBiomeAt(x, 0, z);

    // Multi-octave terrain synthesis
    const s1 = Math.sin(x * 0.015) * Math.cos(z * 0.015) * biome.roughness;
    const s2 = Math.sin(x * 0.04 + 1.2) * Math.sin(z * 0.04 + 0.8) * (biome.roughness * 0.35);
    const s3 = Math.cos(x * 0.1) * Math.sin(z * 0.1) * (biome.roughness * 0.1);

    // River bed trough through Veil Forest center
    let riverTrough = 0;
    if (biome.type === BiomeType.VEIL_FOREST) {
      const distToRiver = Math.abs(x - Math.sin(z * 0.03) * 6.0);
      if (distToRiver < 8.0) {
        riverTrough = -Math.cos((distToRiver / 8.0) * Math.PI * 0.5) * 1.8;
      }
    }

    return biome.baseElevation + s1 + s2 + s3 + riverTrough;
  }

  /**
   * Computes the sector chunk coordinate (gridX, gridZ) for a given world position.
   */
  public static getSectorCoord(worldX: number, worldZ: number): { gridX: number; gridZ: number } {
    return {
      gridX: Math.floor((worldX + this.CHUNK_SIZE * 0.5) / this.CHUNK_SIZE),
      gridZ: Math.floor((worldZ + this.CHUNK_SIZE * 0.5) / this.CHUNK_SIZE)
    };
  }

  /**
   * Returns sector bounding box in continuous world units.
   */
  public static getSectorBounds(gridX: number, gridZ: number): THREE.Box2 {
    const minX = gridX * this.CHUNK_SIZE - this.CHUNK_SIZE * 0.5;
    const minZ = gridZ * this.CHUNK_SIZE - this.CHUNK_SIZE * 0.5;
    return new THREE.Box2(
      new THREE.Vector2(minX, minZ),
      new THREE.Vector2(minX + this.CHUNK_SIZE, minZ + this.CHUNK_SIZE)
    );
  }
}
