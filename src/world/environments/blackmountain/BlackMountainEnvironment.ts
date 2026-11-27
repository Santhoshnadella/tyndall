/**
 * TYNDALL — Biome 04: The Black Mountain (Act IV)
 * Subphase 07D: Regions E10 (Ashen Valley), E11 (Ember Labyrinth), E12 (Hollow Core).
 * Characterized by volcanic obsidian spires, lava trenches, ember glows, and sheer basalt cliffs.
 */

import * as THREE from 'three';
import { PhysicsWorld } from '../../../engine/physics/PhysicsWorld';

export class BlackMountainEnvironment {
  private _group: THREE.Group;
  private _obsidianSpires: THREE.Mesh[] = [];
  private _lavaTrenchMesh: THREE.Mesh | null = null;
  private _volcanicLights: THREE.PointLight[] = [];
  private _physicsWorld: PhysicsWorld | null;

  constructor(scene: THREE.Scene, physicsWorld: PhysicsWorld | null = null) {
    this._group = new THREE.Group();
    this._group.name = 'Biome04_BlackMountain';
    this._group.position.set(256, 25.0, 0); // Positioned in the East
    this._physicsWorld = physicsWorld;

    this._buildAshenValleySpires();
    this._buildEmberLabyrinthTrench();
    this._buildHollowCoreFissure();

    scene.add(this._group);
  }

  public get group(): THREE.Group {
    return this._group;
  }

  private _buildAshenValleySpires(): void {
    // E10 Ashen Valley jagged obsidian spires
    const spireGeo = new THREE.ConeGeometry(3.0, 24.0, 5);
    const obsidianMat = new THREE.MeshStandardMaterial({
      color: 0x18181b,
      roughness: 0.2,
      metalness: 0.95,
      emissive: 0x27272a,
      emissiveIntensity: 0.1
    });

    const spireOffsets = [
      new THREE.Vector3(-25, 12, -30),
      new THREE.Vector3(30, 12, -15),
      new THREE.Vector3(-15, 12, 40),
      new THREE.Vector3(35, 12, 35)
    ];

    for (let i = 0; i < spireOffsets.length; i++) {
      const pos = spireOffsets[i];
      const spire = new THREE.Mesh(spireGeo, obsidianMat);
      spire.position.copy(pos);
      spire.rotation.x = (i % 2 === 0 ? 0.1 : -0.1);
      spire.rotation.z = (i % 3 === 0 ? 0.1 : -0.1);
      spire.castShadow = true;
      this._group.add(spire);
      this._obsidianSpires.push(spire);

      if (this._physicsWorld) {
        this._physicsWorld.createStaticBox(
          new THREE.Vector3(this._group.position.x + pos.x, this._group.position.y + pos.y, this._group.position.z + pos.z),
          new THREE.Vector3(6.0, 24.0, 6.0)
        );
      }
    }
  }

  private _buildEmberLabyrinthTrench(): void {
    // E11 Ember Labyrinth glowing molten fissure plane
    const trenchGeo = new THREE.BoxGeometry(60.0, 1.0, 8.0);
    const moltenMat = new THREE.MeshStandardMaterial({
      color: 0xef4444,
      emissive: 0xd97706,
      emissiveIntensity: 2.2,
      roughness: 0.4
    });
    this._lavaTrenchMesh = new THREE.Mesh(trenchGeo, moltenMat);
    this._lavaTrenchMesh.position.set(0, -0.5, 0);
    this._group.add(this._lavaTrenchMesh);

    // Dynamic ember lights
    const emberLight = new THREE.PointLight(0xf97316, 3.5, 30.0);
    emberLight.position.set(0, 3.0, 0);
    this._group.add(emberLight);
    this._volcanicLights.push(emberLight);
  }

  private _buildHollowCoreFissure(): void {
    // E12 Hollow Core subterranean gate caldera
    const ringGeo = new THREE.TorusGeometry(12.0, 1.8, 8, 24);
    const basaltMat = new THREE.MeshStandardMaterial({
      color: 0x09090b,
      roughness: 0.95
    });
    const ring = new THREE.Mesh(ringGeo, basaltMat);
    ring.position.set(0, 0, 0);
    ring.rotation.x = Math.PI / 2;
    this._group.add(ring);
  }

  public update(_deltaTime: number): void {
    const time = performance.now() * 0.003;
    for (let i = 0; i < this._volcanicLights.length; i++) {
      this._volcanicLights[i].intensity = 3.0 + Math.sin(time * 3.0 + i) * 1.0;
    }
    if (this._lavaTrenchMesh) {
      (this._lavaTrenchMesh.material as THREE.MeshStandardMaterial).emissiveIntensity =
        2.0 + Math.sin(time * 2.0) * 0.5;
    }
  }

  public dispose(): void {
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
    this._obsidianSpires = [];
    this._volcanicLights = [];
    this._lavaTrenchMesh = null;
  }
}
