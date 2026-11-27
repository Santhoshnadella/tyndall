/**
 * TYNDALL — CreatureManager
 * Governs regional wildlife and predatory entities across all 5 biomes:
 *  - Veil Forest: Light Eater shadow stalkers
 *  - Glass Desert: Crystalline Specular Scuttlers
 *  - Drowned City: Bioluminescent Abyssal Cephalopods
 *  - Black Mountain: Magma Ember Crawlers
 *  - The Aether: Stratospheric Sky Gliders
 */

import * as THREE from 'three';
import { BiomeType } from '../../world/streaming/WorldMap';

export interface RegionalCreature {
  group: THREE.Group;
  biome: BiomeType;
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  isHostile: boolean;
  health: number;
}

export class CreatureManager {
  private _group: THREE.Group;
  private _creatures: RegionalCreature[] = [];

  constructor(scene: THREE.Scene) {
    this._group = new THREE.Group();
    this._group.name = 'RegionalFaunaGroup';
    scene.add(this._group);

    this._spawnDesertScuttlers();
    this._spawnDrownedCephalopods();
    this._spawnBlackMountainCrawlers();
    this._spawnAetherGliders();
  }

  public get group(): THREE.Group {
    return this._group;
  }

  public get creatureCount(): number {
    return this._creatures.length;
  }

  private _spawnDesertScuttlers(): void {
    // Glass Desert specular scuttlers
    const geo = new THREE.DodecahedronGeometry(0.6, 0);
    const mat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.9,
      roughness: 0.1
    });

    for (let i = 0; i < 4; i++) {
      const mesh = new THREE.Mesh(geo, mat);
      const pos = new THREE.Vector3(-256 + (i * 12 - 18), 1.0, (i % 2 === 0 ? 10 : -10));
      mesh.position.copy(pos);
      this._group.add(mesh);

      this._creatures.push({
        group: new THREE.Group().add(mesh),
        biome: BiomeType.GLASS_DESERT,
        position: pos,
        velocity: new THREE.Vector3((Math.random() - 0.5) * 2, 0, (Math.random() - 0.5) * 2),
        isHostile: false,
        health: 50
      });
    }
  }

  private _spawnDrownedCephalopods(): void {
    // Drowned City bioluminescent creatures
    const geo = new THREE.ConeGeometry(0.5, 1.8, 6);
    const mat = new THREE.MeshBasicMaterial({ color: 0x22d3ee, wireframe: true });

    for (let i = 0; i < 4; i++) {
      const mesh = new THREE.Mesh(geo, mat);
      const pos = new THREE.Vector3((i * 10 - 15), -12.0, 256 + (i % 2 === 0 ? 15 : -15));
      mesh.position.copy(pos);
      this._group.add(mesh);

      this._creatures.push({
        group: new THREE.Group().add(mesh),
        biome: BiomeType.DROWNED_CITY,
        position: pos,
        velocity: new THREE.Vector3(0, Math.sin(i) * 0.5, 0),
        isHostile: false,
        health: 30
      });
    }
  }

  private _spawnBlackMountainCrawlers(): void {
    // Black Mountain ember crawlers
    const geo = new THREE.BoxGeometry(1.2, 0.4, 1.2);
    const mat = new THREE.MeshStandardMaterial({
      color: 0xef4444,
      emissive: 0xd97706,
      emissiveIntensity: 1.5
    });

    for (let i = 0; i < 3; i++) {
      const mesh = new THREE.Mesh(geo, mat);
      const pos = new THREE.Vector3(256 + (i * 14 - 14), 26.0, (i % 2 === 0 ? 8 : -8));
      mesh.position.copy(pos);
      this._group.add(mesh);

      this._creatures.push({
        group: new THREE.Group().add(mesh),
        biome: BiomeType.BLACK_MOUNTAIN,
        position: pos,
        velocity: new THREE.Vector3((Math.random() - 0.5) * 1.5, 0, (Math.random() - 0.5) * 1.5),
        isHostile: true,
        health: 80
      });
    }
  }

  private _spawnAetherGliders(): void {
    // The Aether stratospheric gliders
    const geo = new THREE.TetrahedronGeometry(1.5);
    const mat = new THREE.MeshStandardMaterial({
      color: 0xc084fc,
      emissive: 0x7e22ce,
      emissiveIntensity: 0.8
    });

    for (let i = 0; i < 3; i++) {
      const mesh = new THREE.Mesh(geo, mat);
      const pos = new THREE.Vector3((i * 18 - 18), 185.0, (i % 2 === 0 ? 20 : -20));
      mesh.position.copy(pos);
      this._group.add(mesh);

      this._creatures.push({
        group: new THREE.Group().add(mesh),
        biome: BiomeType.AETHER,
        position: pos,
        velocity: new THREE.Vector3(Math.cos(i) * 2, 0, Math.sin(i) * 2),
        isHostile: false,
        health: 40
      });
    }
  }

  public update(deltaTime: number): void {
    const time = performance.now() * 0.002;
    for (let i = 0; i < this._creatures.length; i++) {
      const c = this._creatures[i];
      // Subtle organic idle motion
      c.position.y += Math.sin(time + i) * 0.05 * deltaTime;
    }
  }

  public dispose(): void {
    while (this._group.children.length > 0) {
      const child = this._group.children[0];
      this._group.remove(child);
      if ((child as any).geometry) (child as any).geometry.dispose();
      if ((child as any).material) (child as any).material.dispose();
    }
    this._creatures = [];
  }
}
