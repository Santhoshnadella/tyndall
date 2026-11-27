/**
 * TYNDALL — Biome 03: The Drowned City (Act III)
 * Subphase 07C: Regions E07 (Sunken District), E08 (Blue Cathedral), E09 (Abyssal Observatory).
 * Characterized by submerged basalt arches, aquatic light scattering, bioluminescent coral fans, and abyssal temples.
 */

import * as THREE from 'three';
import { PhysicsWorld } from '../../../engine/physics/PhysicsWorld';

export class DrownedCityEnvironment {
  private _group: THREE.Group;
  private _sunkenArches: THREE.Mesh[] = [];
  private _coralFans: THREE.Mesh[] = [];
  private _bioluminescentLights: THREE.PointLight[] = [];
  private _physicsWorld: PhysicsWorld | null;

  constructor(scene: THREE.Scene, physicsWorld: PhysicsWorld | null = null) {
    this._group = new THREE.Group();
    this._group.name = 'Biome03_DrownedCity';
    this._group.position.set(0, -15.0, 256); // Positioned in the South
    this._physicsWorld = physicsWorld;

    this._buildSunkenDistrictArches();
    this._buildBlueCathedralNexus();
    this._buildBioluminescentCorals();

    scene.add(this._group);
  }

  public get group(): THREE.Group {
    return this._group;
  }

  private _buildSunkenDistrictArches(): void {
    // E07 Sunken District monolithic basalt portals
    const archGeo = new THREE.BoxGeometry(2.5, 12.0, 2.5);
    const lintelGeo = new THREE.BoxGeometry(10.0, 2.0, 2.5);
    const basaltMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.9,
      metalness: 0.2
    });

    for (let a = 0; a < 3; a++) {
      const zOffset = a * 20.0 - 20.0;
      const leftCol = new THREE.Mesh(archGeo, basaltMat);
      leftCol.position.set(-4.0, 6.0, zOffset);
      const rightCol = new THREE.Mesh(archGeo, basaltMat);
      rightCol.position.set(4.0, 6.0, zOffset);
      const lintel = new THREE.Mesh(lintelGeo, basaltMat);
      lintel.position.set(0, 12.0, zOffset);

      leftCol.castShadow = true;
      rightCol.castShadow = true;
      lintel.castShadow = true;

      this._group.add(leftCol);
      this._group.add(rightCol);
      this._group.add(lintel);
      this._sunkenArches.push(leftCol, rightCol, lintel);

      if (this._physicsWorld) {
        this._physicsWorld.createStaticBox(
          new THREE.Vector3(this._group.position.x - 4.0, this._group.position.y + 6.0, this._group.position.z + zOffset),
          new THREE.Vector3(2.5, 12.0, 2.5)
        );
        this._physicsWorld.createStaticBox(
          new THREE.Vector3(this._group.position.x + 4.0, this._group.position.y + 6.0, this._group.position.z + zOffset),
          new THREE.Vector3(2.5, 12.0, 2.5)
        );
      }
    }
  }

  private _buildBlueCathedralNexus(): void {
    // E08 Blue Cathedral central submerged altar dome
    const domeGeo = new THREE.SphereGeometry(6.0, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.5);
    const domeMat = new THREE.MeshStandardMaterial({
      color: 0x0369a1,
      roughness: 0.3,
      metalness: 0.8,
      wireframe: true
    });
    const dome = new THREE.Mesh(domeGeo, domeMat);
    dome.position.set(0, 0, 0);
    this._group.add(dome);

    // Deep cyan abyssal light
    const abyssalLight = new THREE.PointLight(0x06b6d4, 3.0, 35.0);
    abyssalLight.position.set(0, 4.0, 0);
    this._group.add(abyssalLight);
    this._bioluminescentLights.push(abyssalLight);
  }

  private _buildBioluminescentCorals(): void {
    // E09 Abyssal Observatory glowing coral clusters
    const coralGeo = new THREE.ConeGeometry(0.5, 2.2, 5);
    const coralMat = new THREE.MeshBasicMaterial({
      color: 0x22d3ee,
      wireframe: false
    });

    for (let c = 0; c < 12; c++) {
      const coral = new THREE.Mesh(coralGeo, coralMat);
      const angle = (c / 12) * Math.PI * 2;
      const radius = 8.0 + (c % 3) * 2.5;
      coral.position.set(Math.cos(angle) * radius, 1.1, Math.sin(angle) * radius);
      coral.rotation.z = (Math.random() - 0.5) * 0.4;
      this._group.add(coral);
      this._coralFans.push(coral);
    }
  }

  public update(_deltaTime: number): void {
    const time = performance.now() * 0.002;
    for (let i = 0; i < this._bioluminescentLights.length; i++) {
      this._bioluminescentLights[i].intensity = 2.5 + Math.sin(time + i) * 0.8;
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
    this._sunkenArches = [];
    this._coralFans = [];
    this._bioluminescentLights = [];
  }
}
