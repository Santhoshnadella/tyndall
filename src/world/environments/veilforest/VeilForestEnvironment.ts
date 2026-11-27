import * as THREE from 'three';
import { PhysicsWorld } from '../../../engine/physics/PhysicsWorld';
import { AssetLoader } from '../../../engine/assets/AssetLoader';

/**
 * TYNDALL — The Veil Forest Environment (Phase 04)
 * Signature Biome 01 Environment: Colossal ancient trees with walkable root networks,
 * moss-covered ruins, ancient stone arches, riverbanks, and wind-reactive vegetation.
 */
export class VeilForestEnvironment {
  private _scene: THREE.Scene;
  private _physics: PhysicsWorld;
  private _assetLoader: AssetLoader;

  private _treeGroups: THREE.Group[] = [];
  private _vegetationInstancedMesh: THREE.InstancedMesh | null = null;
  private _crystalClusters: THREE.Mesh[] = [];
  private _windTimer: number = 0;

  constructor(scene: THREE.Scene, physics: PhysicsWorld, assetLoader: AssetLoader) {
    this._scene = scene;
    this._physics = physics;
    this._assetLoader = assetLoader;

    this.buildForestRegion();
  }

  private buildForestRegion(): void {
    const barkTexture = this._assetLoader.createProceduralGridTexture(512);

    // 1. Materials
    const mossyBarkMat = new THREE.MeshStandardMaterial({
      color: 0x2e2318, // Deep wet wood
      roughness: 0.88,
      metalness: 0.1,
      map: barkTexture,
    });

    const canopyMat = new THREE.MeshStandardMaterial({
      color: 0x1b4332, // Deep emerald canopy
      roughness: 0.75,
      metalness: 0.05,
      side: THREE.DoubleSide,
    });

    const ancientStoneMat = new THREE.MeshStandardMaterial({
      color: 0x22303c, // Mossy carved stone
      roughness: 0.8,
      metalness: 0.15,
    });

    const quartzMat = new THREE.MeshPhysicalMaterial({
      color: 0x64dfdf,
      emissive: 0x14746f,
      emissiveIntensity: 1.2,
      transmission: 0.7,
      ior: 1.54,
      roughness: 0.15,
      metalness: 0.1,
      transparent: true,
      opacity: 0.9,
    });

    // 2. Colossal Ancient Veil Trees (3 Grand Redwood Pillars)
    const treeCoordinates: [number, number, number, number][] = [
      [-14, 0, -18, 2.8],  // [x, y, z, trunkRadius]
      [16, 0, -26, 3.2],
      [-16, 0, 10, 2.4],
      [14, 0, 14, 2.6],
    ];

    for (const [x, y, z, radius] of treeCoordinates) {
      const tree = this.createColossalTree(new THREE.Vector3(x, y, z), radius, mossyBarkMat, canopyMat);
      this._treeGroups.push(tree);
      this._scene.add(tree);

      // Add physical trunk collider
      this._physics.createStaticBox(
        new THREE.Vector3(x, 14.0, z),
        new THREE.Vector3(radius * 0.9, 14.0, radius * 0.9)
      );
    }

    // 3. Ancient Moss-Covered Stone Bridge over River (z = -5)
    const bridgeHalf = new THREE.Vector3(2.5, 0.4, 7.0);
    const bridgeGeo = new THREE.BoxGeometry(bridgeHalf.x * 2, bridgeHalf.y * 2, bridgeHalf.z * 2);
    const bridgeMesh = new THREE.Mesh(bridgeGeo, ancientStoneMat);
    bridgeMesh.position.set(0, 0.6, -5);
    bridgeMesh.castShadow = true;
    bridgeMesh.receiveShadow = true;
    this._scene.add(bridgeMesh);
    this._physics.createStaticBox(bridgeMesh.position, bridgeHalf, bridgeMesh);

    // Bridge Guardrails
    const railHalf = new THREE.Vector3(0.2, 0.4, 7.0);
    const leftRail = new THREE.Mesh(new THREE.BoxGeometry(railHalf.x * 2, railHalf.y * 2, railHalf.z * 2), ancientStoneMat);
    leftRail.position.set(-2.4, 1.2, -5);
    this._scene.add(leftRail);
    this._physics.createStaticBox(leftRail.position, railHalf, leftRail);

    const rightRail = new THREE.Mesh(new THREE.BoxGeometry(railHalf.x * 2, railHalf.y * 2, railHalf.z * 2), ancientStoneMat);
    rightRail.position.set(2.4, 1.2, -5);
    this._scene.add(rightRail);
    this._physics.createStaticBox(rightRail.position, railHalf, rightRail);

    // 4. Instanced Wind-Reactive Fern Clusters (120 Instances)
    const fernGeo = new THREE.PlaneGeometry(0.8, 0.9);
    fernGeo.translate(0, 0.45, 0); // Pivot at base
    const fernMat = new THREE.MeshStandardMaterial({
      color: 0x2d6a4f,
      roughness: 0.7,
      side: THREE.DoubleSide,
    });

    const instanceCount = 120;
    this._vegetationInstancedMesh = new THREE.InstancedMesh(fernGeo, fernMat, instanceCount);
    const dummy = new THREE.Object3D();

    for (let i = 0; i < instanceCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const dist = 6.0 + Math.random() * 22.0;
      const px = Math.cos(angle) * dist;
      const pz = Math.sin(angle) * dist;

      dummy.position.set(px, 0.05, pz);
      dummy.rotation.set(0, Math.random() * Math.PI, 0);
      const scale = 0.8 + Math.random() * 0.6;
      dummy.scale.set(scale, scale, scale);
      dummy.updateMatrix();

      this._vegetationInstancedMesh.setMatrixAt(i, dummy.matrix);
    }
    this._vegetationInstancedMesh.instanceMatrix.needsUpdate = true;
    this._scene.add(this._vegetationInstancedMesh);

    // 5. Luminescent Optical Quartz Clusters along Riverbank
    const crystalGeo = new THREE.ConeGeometry(0.3, 1.4, 6);
    const crystalPositions: [number, number, number][] = [
      [3.5, 0.7, -7],
      [-3.8, 0.7, -3],
      [4.2, 0.7, -2],
      [-4.0, 0.7, -8],
    ];

    for (const [cx, cy, cz] of crystalPositions) {
      const crystal = new THREE.Mesh(crystalGeo, quartzMat);
      crystal.position.set(cx, cy, cz);
      crystal.rotation.set((Math.random() - 0.5) * 0.3, 0, (Math.random() - 0.5) * 0.3);
      crystal.castShadow = true;
      this._crystalClusters.push(crystal);
      this._scene.add(crystal);
    }
  }

  private createColossalTree(
    pos: THREE.Vector3,
    radius: number,
    barkMat: THREE.Material,
    canopyMat: THREE.Material
  ): THREE.Group {
    const group = new THREE.Group();
    group.position.copy(pos);

    // Main Trunk (Height: 28m)
    const trunkHeight = 28.0;
    const trunkGeo = new THREE.CylinderGeometry(radius * 0.65, radius, trunkHeight, 16);
    const trunkMesh = new THREE.Mesh(trunkGeo, barkMat);
    trunkMesh.position.y = trunkHeight * 0.5;
    trunkMesh.castShadow = true;
    trunkMesh.receiveShadow = true;
    group.add(trunkMesh);

    // Arching Walkable Roots (4 Quadrant Roots)
    const rootGeo = new THREE.CylinderGeometry(radius * 0.25, radius * 0.45, 6.0, 10);
    for (let r = 0; r < 4; r++) {
      const root = new THREE.Mesh(rootGeo, barkMat);
      const angle = (r * Math.PI) / 2;
      root.rotation.z = Math.PI / 4;
      root.rotation.y = angle;
      root.position.set(Math.cos(angle) * radius * 1.2, 1.2, Math.sin(angle) * radius * 1.2);
      root.castShadow = true;
      root.receiveShadow = true;
      group.add(root);
    }

    // Canopy Tiers (3 Broad Spherical/Cone Foliage Masses)
    const canopyTiers = [
      { y: 22.0, r: radius * 3.5 },
      { y: 26.0, r: radius * 3.0 },
      { y: 29.0, r: radius * 2.2 },
    ];

    for (const tier of canopyTiers) {
      const foliageGeo = new THREE.DodecahedronGeometry(tier.r, 1);
      const foliage = new THREE.Mesh(foliageGeo, canopyMat);
      foliage.position.y = tier.y;
      foliage.castShadow = true;
      group.add(foliage);
    }

    return group;
  }

  public update(deltaTime: number): void {
    this._windTimer += deltaTime;

    // Subtle wind oscillation on vegetation instances
    if (this._vegetationInstancedMesh) {
      const dummy = new THREE.Object3D();
      const count = this._vegetationInstancedMesh.count;
      for (let i = 0; i < Math.min(count, 40); i++) {
        this._vegetationInstancedMesh.getMatrixAt(i, dummy.matrix);
        dummy.matrix.decompose(dummy.position, dummy.quaternion, dummy.scale);

        // Wind sway along X/Z
        const sway = Math.sin(this._windTimer * 2.0 + dummy.position.x * 0.5) * 0.008;
        dummy.rotation.z = sway;
        dummy.updateMatrix();

        this._vegetationInstancedMesh.setMatrixAt(i, dummy.matrix);
      }
      this._vegetationInstancedMesh.instanceMatrix.needsUpdate = true;
    }

    // Quartz crystal gentle pulse
    for (const crystal of this._crystalClusters) {
      const mat = crystal.material as THREE.MeshPhysicalMaterial;
      mat.emissiveIntensity = 1.0 + Math.sin(this._windTimer * 3.0 + crystal.position.x) * 0.35;
    }
  }

  public dispose(): void {
    for (const tree of this._treeGroups) {
      this._scene.remove(tree);
    }
    if (this._vegetationInstancedMesh) {
      this._vegetationInstancedMesh.geometry.dispose();
      (this._vegetationInstancedMesh.material as THREE.Material).dispose();
      this._scene.remove(this._vegetationInstancedMesh);
    }
    for (const c of this._crystalClusters) {
      c.geometry.dispose();
      (c.material as THREE.Material).dispose();
      this._scene.remove(c);
    }
  }
}
