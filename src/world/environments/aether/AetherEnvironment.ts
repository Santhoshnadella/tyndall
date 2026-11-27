/**
 * TYNDALL — Biome 05: The Aether (Act V & Climax)
 * Subphase 07E: Regions E13 (Floating Meridian), E14 (Infinite Observatory), E15 (Last Spectrum).
 * Characterized by anti-gravity celestial islands, rotating planetary optical rings, and violet sky radiance.
 */

import * as THREE from 'three';
import { PhysicsWorld } from '../../../engine/physics/PhysicsWorld';

export class AetherEnvironment {
  private _group: THREE.Group;
  private _floatingIslands: THREE.Mesh[] = [];
  private _opticalRings: THREE.Mesh[] = [];
  private _celestialLight: THREE.PointLight;
  private _physicsWorld: PhysicsWorld | null;

  constructor(scene: THREE.Scene, physicsWorld: PhysicsWorld | null = null) {
    this._group = new THREE.Group();
    this._group.name = 'Biome05_TheAether';
    this._group.position.set(0, 180.0, 0); // Positioned high in the Stratosphere
    this._physicsWorld = physicsWorld;

    // E13 Floating Meridian islands
    this._buildFloatingMeridianIslands();
    // E14 Infinite Observatory colossal ring nexuses
    this._buildInfiniteObservatoryRings();
    // E15 The Last Spectrum apex convergence beacon
    this._celestialLight = new THREE.PointLight(0xa855f7, 4.0, 80.0);
    this._celestialLight.position.set(0, 20.0, 0);
    this._group.add(this._celestialLight);

    scene.add(this._group);
  }

  public get group(): THREE.Group {
    return this._group;
  }

  private _buildFloatingMeridianIslands(): void {
    const islandGeo = new THREE.ConeGeometry(8.0, 10.0, 7);
    islandGeo.rotateX(Math.PI); // Inverted floating cone

    const islandMat = new THREE.MeshStandardMaterial({
      color: 0x4c1d95,
      roughness: 0.6,
      metalness: 0.4
    });

    const offsets = [
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(-35, 8, -25),
      new THREE.Vector3(40, -5, 30),
      new THREE.Vector3(-25, 12, 45)
    ];

    for (let i = 0; i < offsets.length; i++) {
      const pos = offsets[i];
      const island = new THREE.Mesh(islandGeo, islandMat);
      island.position.copy(pos);
      island.castShadow = true;
      this._group.add(island);
      this._floatingIslands.push(island);

      if (this._physicsWorld) {
        this._physicsWorld.createStaticBox(
          new THREE.Vector3(this._group.position.x + pos.x, this._group.position.y + pos.y, this._group.position.z + pos.z),
          new THREE.Vector3(14.0, 8.0, 14.0)
        );
      }
    }
  }

  private _buildInfiniteObservatoryRings(): void {
    // E14 Infinite Observatory planetary optical ring network
    const ringGeo = new THREE.TorusGeometry(18.0, 0.6, 12, 48);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 1.2,
      metalness: 0.9,
      roughness: 0.1
    });

    for (let r = 0; r < 3; r++) {
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.set(0, 15.0, 0);
      ring.rotation.x = (r * Math.PI) / 3;
      ring.rotation.y = (r * Math.PI) / 6;
      this._group.add(ring);
      this._opticalRings.push(ring);
    }
  }

  public update(deltaTime: number): void {
    const time = performance.now() * 0.001;

    // Gentle floating bob of celestial islands
    for (let i = 0; i < this._floatingIslands.length; i++) {
      this._floatingIslands[i].position.y = Math.sin(time + i) * 1.5;
    }

    // Dynamic rotation of planetary optical rings
    for (let r = 0; r < this._opticalRings.length; r++) {
      this._opticalRings[r].rotation.z += deltaTime * (0.1 + r * 0.05);
      this._opticalRings[r].rotation.x += deltaTime * 0.05;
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
    this._floatingIslands = [];
    this._opticalRings = [];
  }
}
