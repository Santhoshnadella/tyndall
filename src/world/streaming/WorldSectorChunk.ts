/**
 * TYNDALL — WorldSectorChunk
 * Represents an individual 256m x 256m world sector chunk.
 * Manages terrain geometry generation, hierarchical LOD meshes,
 * biome-specific materials, collision generation, and deterministic memory disposal.
 */

import * as THREE from 'three';
import { WorldMap, BiomeDefinition } from './WorldMap';
import { PhysicsWorld } from '../../engine/physics/PhysicsWorld';

export enum ChunkLOD {
  HIGH = 0,    // Near player (< 180m): full resolution 32x32 vertex grid
  MEDIUM = 1,  // Mid distance (180m - 360m): 16x16 vertex grid
  LOW = 2      // Far horizon (> 360m): 8x8 vertex grid
}

export class WorldSectorChunk {
  public readonly gridX: number;
  public readonly gridZ: number;
  public readonly key: string;
  public readonly centerWorld: THREE.Vector3;
  public readonly biome: BiomeDefinition;

  private _group: THREE.Group;
  private _terrainMesh: THREE.Mesh | null = null;
  private _currentLOD: ChunkLOD = ChunkLOD.HIGH;
  protected _physicsWorld: PhysicsWorld | null = null;
  private _isDisposed: boolean = false;

  constructor(gridX: number, gridZ: number, physicsWorld: PhysicsWorld | null = null) {
    this.gridX = gridX;
    this.gridZ = gridZ;
    this.key = `${gridX},${gridZ}`;
    this._physicsWorld = physicsWorld;

    const centerX = gridX * WorldMap.CHUNK_SIZE;
    const centerZ = gridZ * WorldMap.CHUNK_SIZE;
    const centerY = WorldMap.getHeight(centerX, centerZ);
    this.centerWorld = new THREE.Vector3(centerX, centerY, centerZ);
    this.biome = WorldMap.getBiomeAt(centerX, centerY, centerZ);

    this._group = new THREE.Group();
    this._group.name = `SectorChunk_${this.key}`;
    this._group.position.set(centerX, 0, centerZ);

    this._generateMesh(ChunkLOD.HIGH);
  }

  public get group(): THREE.Group {
    return this._group;
  }

  public get currentLOD(): ChunkLOD {
    return this._currentLOD;
  }

  public get isDisposed(): boolean {
    return this._isDisposed;
  }

  /**
   * Updates chunk LOD based on distance to player.
   */
  public updateLOD(distanceToPlayer: number): void {
    if (this._isDisposed) return;

    let targetLOD: ChunkLOD;
    if (distanceToPlayer < 180.0) {
      targetLOD = ChunkLOD.HIGH;
    } else if (distanceToPlayer < 360.0) {
      targetLOD = ChunkLOD.MEDIUM;
    } else {
      targetLOD = ChunkLOD.LOW;
    }

    if (targetLOD !== this._currentLOD) {
      this._generateMesh(targetLOD);
    }
  }

  private _generateMesh(lod: ChunkLOD): void {
    // Dispose previous terrain mesh
    if (this._terrainMesh) {
      this._group.remove(this._terrainMesh);
      this._terrainMesh.geometry.dispose();
      (this._terrainMesh.material as THREE.Material).dispose();
      this._terrainMesh = null;
    }

    let segments: number;
    switch (lod) {
      case ChunkLOD.HIGH:
        segments = 32;
        break;
      case ChunkLOD.MEDIUM:
        segments = 16;
        break;
      case ChunkLOD.LOW:
      default:
        segments = 8;
        break;
    }

    const size = WorldMap.CHUNK_SIZE;
    const geo = new THREE.PlaneGeometry(size, size, segments, segments);
    geo.rotateX(-Math.PI / 2);

    const posAttr = geo.attributes.position;
    const originX = this.centerWorld.x;
    const originZ = this.centerWorld.z;

    for (let i = 0; i < posAttr.count; i++) {
      const localX = posAttr.getX(i);
      const localZ = posAttr.getZ(i);
      const worldX = originX + localX;
      const worldZ = originZ + localZ;

      const height = WorldMap.getHeight(worldX, worldZ);
      posAttr.setY(i, height);
    }

    geo.computeVertexNormals();

    const mat = new THREE.MeshStandardMaterial({
      color: this.biome.colorPalette.primary,
      roughness: 0.85,
      metalness: 0.15,
      wireframe: false
    });

    this._terrainMesh = new THREE.Mesh(geo, mat);
    this._terrainMesh.receiveShadow = true;
    this._terrainMesh.castShadow = lod === ChunkLOD.HIGH;
    this._group.add(this._terrainMesh);

    this._currentLOD = lod;
  }

  /**
   * Complete memory cleanup for unloaded chunks.
   */
  public dispose(): void {
    if (this._isDisposed) return;
    this._isDisposed = true;

    if (this._terrainMesh) {
      this._group.remove(this._terrainMesh);
      this._terrainMesh.geometry.dispose();
      (this._terrainMesh.material as THREE.Material).dispose();
      this._terrainMesh = null;
    }

    while (this._group.children.length > 0) {
      const child = this._group.children[0];
      this._group.remove(child);
      if ((child as any).geometry) (child as any).geometry.dispose();
      if ((child as any).material) {
        if (Array.isArray((child as any).material)) {
          (child as any).material.forEach((m: THREE.Material) => m.dispose());
        } else {
          (child as any).material.dispose();
        }
      }
    }
  }
}
