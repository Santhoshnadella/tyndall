/**
 * TYNDALL — Biome 02: The Glass Desert (Act II)
 * Subphase 07B: Regions E04 (The Mirror Sea), E05 (Cathedral of Glass), E06 (Burning Meridian).
 * Characterized by bleached dunes, polished salt flats, specular obelisks, and prismatic quartz columns.
 */

import * as THREE from 'three';
import { PhysicsWorld } from '../../../engine/physics/PhysicsWorld';

export class GlassDesertEnvironment {
  private _group: THREE.Group;
  private _obelisks: THREE.Mesh[] = [];
  private _saltPlates: THREE.Mesh[] = [];
  private _physicsWorld: PhysicsWorld | null;

  constructor(scene: THREE.Scene, physicsWorld: PhysicsWorld | null = null) {
    this._group = new THREE.Group();
    this._group.name = 'Biome02_GlassDesert';
    this._group.position.set(-256, 0, 0); // Positioned in the West
    this._physicsWorld = physicsWorld;

    this._buildMirrorSeaObelisks();
    this._buildCathedralOfGlassPillars();
    this._buildSaltPlates();

    scene.add(this._group);
  }

  public get group(): THREE.Group {
    return this._group;
  }

  private _buildMirrorSeaObelisks(): void {
    // Highly specular obelisks for E04 Mirror Sea
    const obeliskGeo = new THREE.ConeGeometry(1.4, 18.0, 4);
    const mirrorMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.95,
      roughness: 0.05,
      envMapIntensity: 2.0
    });

    const positions = [
      new THREE.Vector3(-30, 9, -20),
      new THREE.Vector3(25, 9, 35),
      new THREE.Vector3(-45, 9, 40),
      new THREE.Vector3(15, 9, -50)
    ];

    for (let i = 0; i < positions.length; i++) {
      const pos = positions[i];
      const obelisk = new THREE.Mesh(obeliskGeo, mirrorMat);
      obelisk.position.copy(pos);
      obelisk.rotation.y = (i * Math.PI) / 4;
      obelisk.castShadow = true;
      obelisk.receiveShadow = true;
      this._group.add(obelisk);
      this._obelisks.push(obelisk);

      if (this._physicsWorld) {
        this._physicsWorld.createStaticBox(
          new THREE.Vector3(this._group.position.x + pos.x, pos.y, this._group.position.z + pos.z),
          new THREE.Vector3(2.8, 18.0, 2.8)
        );
      }
    }
  }

  private _buildCathedralOfGlassPillars(): void {
    // E05 Cathedral of Glass prismatic crystal columns
    const pillarGeo = new THREE.CylinderGeometry(0.8, 1.2, 14, 6);
    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.6,
      roughness: 0.1,
      metalness: 0.1,
      transmission: 0.8,
      transparent: true,
      opacity: 0.85
    });

    for (let col = 0; col < 6; col++) {
      const pillar = new THREE.Mesh(pillarGeo, crystalMat);
      const angle = (col / 6) * Math.PI * 2;
      const x = Math.cos(angle) * 16.0;
      const z = Math.sin(angle) * 16.0;
      pillar.position.set(x, 7.0, z);
      pillar.castShadow = true;
      this._group.add(pillar);

      if (this._physicsWorld) {
        this._physicsWorld.createStaticBox(
          new THREE.Vector3(this._group.position.x + x, 7.0, this._group.position.z + z),
          new THREE.Vector3(2.0, 14.0, 2.0)
        );
      }
    }
  }

  private _buildSaltPlates(): void {
    // E06 Burning Meridian hexagonal salt crust plates
    const plateGeo = new THREE.CylinderGeometry(3.5, 3.8, 0.3, 6);
    const saltMat = new THREE.MeshStandardMaterial({
      color: 0xf8fafc,
      roughness: 0.4,
      metalness: 0.2
    });

    for (let p = 0; p < 8; p++) {
      const plate = new THREE.Mesh(plateGeo, saltMat);
      plate.position.set((p % 3 - 1) * 9.0, 0.15, Math.floor(p / 3 - 1) * 9.0);
      plate.receiveShadow = true;
      this._group.add(plate);
      this._saltPlates.push(plate);
    }
  }

  public update(deltaTime: number): void {
    // Heat shimmer subtle animation on specular obelisks
    for (let i = 0; i < this._obelisks.length; i++) {
      this._obelisks[i].rotation.y += deltaTime * 0.05 * (i % 2 === 0 ? 1 : -1);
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
    this._obelisks = [];
    this._saltPlates = [];
  }
}
