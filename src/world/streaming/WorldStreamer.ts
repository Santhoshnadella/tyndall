/**
 * TYNDALL — WorldStreamer
 * Manages seamless dynamic loading, LOD transitions, and memory disposal
 * of 256m x 256m sector chunks around the player's active world position.
 *
 * Streaming Architecture:
 *  - Active radius: 2 chunks (5x5 grid = 25 chunks max loaded around player).
 *  - Distant chunk disposal: Chunks beyond active radius are unmounted,
 *    their geometries/materials disposed, and removed from memory.
 *  - Continuous biome tracking: Emits notifications upon entering new biomes.
 */

import * as THREE from 'three';
import { WorldMap, BiomeDefinition } from './WorldMap';
import { WorldSectorChunk } from './WorldSectorChunk';
import { PhysicsWorld } from '../../engine/physics/PhysicsWorld';

export class WorldStreamer {
  private _scene: THREE.Scene;
  private _physicsWorld: PhysicsWorld | null;
  private _chunks: Map<string, WorldSectorChunk> = new Map();
  private _activeRadius: number = 1; // 1 = 3x3 (9 chunks); 2 = 5x5 (25 chunks)
  public currentGridX: number = 0;
  public currentGridZ: number = 0;
  private _currentBiome: BiomeDefinition;
  private _onBiomeChanged: ((newBiome: BiomeDefinition) => void) | null = null;
  private _isDisposed: boolean = false;

  constructor(scene: THREE.Scene, physicsWorld: PhysicsWorld | null = null, activeRadius: number = 1) {
    this._scene = scene;
    this._physicsWorld = physicsWorld;
    this._activeRadius = activeRadius;
    this._currentBiome = WorldMap.getBiomeAt(0, 0, 0);

    // Initial streaming pass at origin
    this.updateStreaming(new THREE.Vector3(0, 0, 0));
  }

  public get loadedChunksCount(): number {
    return this._chunks.size;
  }

  public get currentBiome(): BiomeDefinition {
    return this._currentBiome;
  }

  public get activeRadius(): number {
    return this._activeRadius;
  }

  public setOnBiomeChanged(cb: (biome: BiomeDefinition) => void): void {
    this._onBiomeChanged = cb;
  }

  public getChunk(gridX: number, gridZ: number): WorldSectorChunk | undefined {
    return this._chunks.get(`${gridX},${gridZ}`);
  }

  /**
   * Evaluates player position, streams in required sector chunks,
   * updates chunk LODs, and disposes out-of-range chunks.
   */
  public updateStreaming(playerPos: THREE.Vector3): void {
    if (this._isDisposed) return;

    const { gridX, gridZ } = WorldMap.getSectorCoord(playerPos.x, playerPos.z);
    this.currentGridX = gridX;
    this.currentGridZ = gridZ;

    // Check biome shift
    const detectedBiome = WorldMap.getBiomeAt(playerPos.x, playerPos.y, playerPos.z);
    if (detectedBiome.type !== this._currentBiome.type) {
      this._currentBiome = detectedBiome;
      console.log(`[WorldStreamer] Entering Biome: ${this._currentBiome.name}`);
      if (this._onBiomeChanged) {
        this._onBiomeChanged(this._currentBiome);
      }
    }

    const neededKeys = new Set<string>();

    // 1. Stream in required chunks within active radius
    for (let dx = -this._activeRadius; dx <= this._activeRadius; dx++) {
      for (let dz = -this._activeRadius; dz <= this._activeRadius; dz++) {
        const cx = gridX + dx;
        const cz = gridZ + dz;
        const key = `${cx},${cz}`;
        neededKeys.add(key);

        let chunk = this._chunks.get(key);
        if (!chunk) {
          // Load new sector chunk
          chunk = new WorldSectorChunk(cx, cz, this._physicsWorld);
          this._chunks.set(key, chunk);
          this._scene.add(chunk.group);
        }

        // Update LOD based on distance to player
        const dist = playerPos.distanceTo(chunk.centerWorld);
        chunk.updateLOD(dist);
      }
    }

    // 2. Unload and dispose chunks outside active radius
    for (const [key, chunk] of this._chunks.entries()) {
      if (!neededKeys.has(key)) {
        this._scene.remove(chunk.group);
        chunk.dispose();
        this._chunks.delete(key);
      }
    }
  }

  public dispose(): void {
    if (this._isDisposed) return;
    this._isDisposed = true;

    for (const chunk of this._chunks.values()) {
      this._scene.remove(chunk.group);
      chunk.dispose();
    }
    this._chunks.clear();
  }
}
