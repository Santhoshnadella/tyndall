import * as THREE from 'three';
import { PhysicsWorld } from '../../../engine/physics/PhysicsWorld';
import { AssetLoader } from '../../../engine/assets/AssetLoader';
import { ProceduralPBRGenerator } from '../../../engine/assets/ProceduralPBRGenerator';
import { SculptedTerrain } from '../../terrain/SculptedTerrain';
import { InstancedGrassSystem } from '../../terrain/InstancedGrassSystem';
import { ShellMossSystem } from '../../../engine/rendering/ShellMossSystem';
import { applyFresnelRim } from '../../../engine/rendering/ShaderEnhancements';

/**
 * TYNDALL — The Veil Forest Environment (REVAMP-04)
 * Signature Biome 01 Environment: Sculpted FBM noise terrain with Rapier heightfield,
 * PBR normal/roughness materials, multi-tier organic redwoods with buttress roots,
 * moss-covered stone bridge, luminescent quartz, and swaying instanced foliage.
 */
export class VeilForestEnvironment {
  private _scene: THREE.Scene;
  private _physics: PhysicsWorld;
  private _terrain: SculptedTerrain | null = null;
  private _grassSystem: InstancedGrassSystem | null = null;
  private _shellMoss: ShellMossSystem | null = null;

  private _treeGroups: THREE.Group[] = [];
  private _vegetationInstancedMesh: THREE.InstancedMesh | null = null;
  private _crystalClusters: THREE.Mesh[] = [];
  private _windTimer: number = 0;

  constructor(scene: THREE.Scene, physics: PhysicsWorld, _assetLoader: AssetLoader) {
    this._scene = scene;
    this._physics = physics;

    this.buildForestRegion();
  }

  private buildForestRegion(): void {
    // 0. Sculpted FBM Noise Terrain + 6,000-Blade GPU Vertex-Wind Grass + 3D Shell Moss
    this._terrain = new SculptedTerrain(this._scene, this._physics, 160, 80);
    this._grassSystem = new InstancedGrassSystem(this._scene, 6000, 58.0);
    this._shellMoss = new ShellMossSystem(this._scene);
    // Add lush 3D shell-textured moss strips along stone bridge edges
    this._shellMoss.addMossPatch(new THREE.Vector3(-2.1, 1.0, -5), 0.7, 13.5, 8);
    this._shellMoss.addMossPatch(new THREE.Vector3(2.1, 1.0, -5), 0.7, 13.5, 8);

    // 1. Procedural PBR Materials (Albedo + Normal + Roughness)
    const barkPBR = ProceduralPBRGenerator.createPBRSet('BARK', 256, 3);
    const stonePBR = ProceduralPBRGenerator.createPBRSet('STONE', 256, 2);

    const mossyBarkMat = new THREE.MeshStandardMaterial({
      map: barkPBR.map,
      normalMap: barkPBR.normalMap,
      normalScale: new THREE.Vector2(1.4, 1.4),
      roughnessMap: barkPBR.roughnessMap,
      roughness: 0.9,
      metalness: 0.05,
    });

    const canopyMat = new THREE.MeshStandardMaterial({
      color: 0x1e4d34,
      roughness: 0.78,
      metalness: 0.04,
      flatShading: false,
    });

    const ancientStoneMat = new THREE.MeshStandardMaterial({
      map: stonePBR.map,
      normalMap: stonePBR.normalMap,
      normalScale: new THREE.Vector2(1.2, 1.2),
      roughnessMap: stonePBR.roughnessMap,
      roughness: 0.82,
      metalness: 0.12,
    });

    const quartzMat = new THREE.MeshPhysicalMaterial({
      color: 0x64dfdf,
      emissive: 0x14746f,
      emissiveIntensity: 1.4,
      transmission: 0.75,
      ior: 1.54,
      roughness: 0.12,
      metalness: 0.1,
      transparent: true,
      opacity: 0.92,
    });
    applyFresnelRim(quartzMat, 0x67e8f9, 2.8, 1.4);

    // 2. Colossal Ancient Veil Trees (Multi-tier tapered trunks + buttress roots)
    const treeCoordinates: [number, number, number][] = [
      [-14, -18, 2.6],
      [16, -26, 3.0],
      [-16, 10, 2.3],
      [14, 14, 2.5],
      [-28, -4, 2.8],
      [28, -10, 2.7],
    ];

    for (const [x, z, radius] of treeCoordinates) {
      const groundY = SculptedTerrain.sampleHeight(x, z);
      const tree = this.createColossalTree(new THREE.Vector3(x, groundY - 0.3, z), radius, mossyBarkMat, canopyMat);
      this._treeGroups.push(tree);
      this._scene.add(tree);

      // Physical trunk collider
      this._physics.createStaticBox(
        new THREE.Vector3(x, groundY + 14.0, z),
        new THREE.Vector3(radius * 0.85, 14.0, radius * 0.85)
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

    const railHalf = new THREE.Vector3(0.2, 0.4, 7.0);
    const leftRail = new THREE.Mesh(new THREE.BoxGeometry(railHalf.x * 2, railHalf.y * 2, railHalf.z * 2), ancientStoneMat);
    leftRail.position.set(-2.4, 1.2, -5);
    leftRail.castShadow = true;
    this._scene.add(leftRail);
    this._physics.createStaticBox(leftRail.position, railHalf, leftRail);

    const rightRail = new THREE.Mesh(new THREE.BoxGeometry(railHalf.x * 2, railHalf.y * 2, railHalf.z * 2), ancientStoneMat);
    rightRail.position.set(2.4, 1.2, -5);
    rightRail.castShadow = true;
    this._scene.add(rightRail);
    this._physics.createStaticBox(rightRail.position, railHalf, rightRail);

    // 4. Instanced Wind-Reactive Grass & Fern Clusters (480 Instances on Sculpted Terrain)
    const bladeGeo = new THREE.ConeGeometry(0.18, 0.95, 4);
    bladeGeo.translate(0, 0.475, 0);
    const fernMat = new THREE.MeshStandardMaterial({
      color: 0x2d6a4f,
      roughness: 0.72,
      metalness: 0.02,
    });

    const instanceCount = 480;
    this._vegetationInstancedMesh = new THREE.InstancedMesh(bladeGeo, fernMat, instanceCount);
    this._vegetationInstancedMesh.castShadow = true;
    this._vegetationInstancedMesh.receiveShadow = true;
    const dummy = new THREE.Object3D();

    for (let i = 0; i < instanceCount; i++) {
      const angle = (i * 2.39996) % (Math.PI * 2); // Golden angle distribution
      const dist = 5.0 + Math.sqrt(i / instanceCount) * 42.0;
      const px = Math.cos(angle) * dist;
      const pz = Math.sin(angle) * dist;
      const py = SculptedTerrain.sampleHeight(px, pz);

      // Keep foliage out of river channel & bridge deck
      const inBridge = Math.abs(px) < 3.2 && Math.abs(pz + 5) < 7.5;
      const finalY = py < 0.1 || inBridge ? -10 : py;

      dummy.position.set(px, finalY, pz);
      dummy.rotation.set((Math.random() - 0.5) * 0.15, Math.random() * Math.PI * 2, (Math.random() - 0.5) * 0.15);
      const scale = 0.75 + Math.random() * 0.9;
      dummy.scale.set(scale, scale * (0.8 + Math.random() * 0.6), scale);
      dummy.updateMatrix();

      this._vegetationInstancedMesh.setMatrixAt(i, dummy.matrix);
    }
    this._vegetationInstancedMesh.instanceMatrix.needsUpdate = true;
    this._scene.add(this._vegetationInstancedMesh);

    // 5. Luminescent Optical Quartz Clusters along Riverbank
    const crystalGeo = new THREE.ConeGeometry(0.32, 1.5, 6);
    const crystalPositions: [number, number][] = [
      [3.5, -7],
      [-3.8, -3],
      [4.2, -2],
      [-4.0, -8],
    ];

    for (const [cx, cz] of crystalPositions) {
      const cy = Math.max(0.25, SculptedTerrain.sampleHeight(cx, cz) + 0.5);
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

    // Multi-segment organically tapered trunk (3 stacked tapered sections with slight lean)
    const segHeights = [10.0, 10.0, 9.0];
    const segRadii: [number, number][] = [
      [radius * 0.78, radius * 1.05],
      [radius * 0.58, radius * 0.78],
      [radius * 0.36, radius * 0.58],
    ];
    let currentY = 0;
    let leanX = 0;
    let leanZ = 0;

    for (let s = 0; s < segHeights.length; s++) {
      const h = segHeights[s];
      const [rTop, rBot] = segRadii[s];
      const segGeo = new THREE.CylinderGeometry(rTop, rBot, h, 14);
      const segMesh = new THREE.Mesh(segGeo, barkMat);
      segMesh.position.set(leanX, currentY + h * 0.5, leanZ);
      segMesh.rotation.z = (s % 2 === 0 ? 1 : -1) * 0.03;
      segMesh.castShadow = true;
      segMesh.receiveShadow = true;
      group.add(segMesh);
      currentY += h * 0.96;
      leanX += (s % 2 === 0 ? -0.25 : 0.25);
      leanZ += 0.12;
    }

    // 5 Sculpted Buttress Roots radiating into ground
    const rootGeo = new THREE.CylinderGeometry(radius * 0.2, radius * 0.48, 7.0, 10);
    for (let r = 0; r < 5; r++) {
      const root = new THREE.Mesh(rootGeo, barkMat);
      const angle = (r * Math.PI * 2) / 5;
      root.rotation.z = Math.PI / 3.6;
      root.rotation.y = angle;
      root.position.set(Math.cos(angle) * radius * 1.15, 1.3, Math.sin(angle) * radius * 1.15);
      root.castShadow = true;
      root.receiveShadow = true;
      group.add(root);
    }

    // Layered Organic Canopy Clusters (7 overlapping icosahedron masses)
    const canopyOffsets: [number, number, number, number][] = [
      [0, 23.0, 0, radius * 3.4],
      [-radius * 1.8, 21.5, radius * 1.2, radius * 2.5],
      [radius * 1.9, 22.0, -radius * 1.1, radius * 2.6],
      [0.5, 26.5, 0.8, radius * 2.9],
      [-radius * 1.2, 26.0, -radius * 1.4, radius * 2.2],
      [radius * 1.1, 27.5, radius * 1.0, radius * 2.1],
      [0, 30.0, 0, radius * 2.0],
    ];

    for (const [ox, oy, oz, cr] of canopyOffsets) {
      const foliageGeo = new THREE.IcosahedronGeometry(cr, 2);
      const foliage = new THREE.Mesh(foliageGeo, canopyMat);
      foliage.position.set(ox, oy, oz);
      foliage.scale.set(1.15, 0.72, 1.15); // Broad natural cedar-like crown
      foliage.castShadow = true;
      foliage.receiveShadow = true;
      group.add(foliage);
    }

    return group;
  }

  public update(deltaTime: number): void {
    this._windTimer += deltaTime;
    this._grassSystem?.update(deltaTime);
    this._shellMoss?.update(deltaTime);

    // Subtle wind oscillation on vegetation instances
    if (this._vegetationInstancedMesh) {
      const dummy = new THREE.Object3D();
      const count = this._vegetationInstancedMesh.count;
      for (let i = 0; i < Math.min(count, 60); i++) {
        this._vegetationInstancedMesh.getMatrixAt(i, dummy.matrix);
        dummy.matrix.decompose(dummy.position, dummy.quaternion, dummy.scale);

        if (dummy.position.y > -5) {
          const sway = Math.sin(this._windTimer * 2.2 + dummy.position.x * 0.45) * 0.012;
          dummy.rotation.z = sway;
          dummy.updateMatrix();
          this._vegetationInstancedMesh.setMatrixAt(i, dummy.matrix);
        }
      }
      this._vegetationInstancedMesh.instanceMatrix.needsUpdate = true;
    }

    // Quartz crystal gentle pulse
    for (const crystal of this._crystalClusters) {
      const mat = crystal.material as THREE.MeshPhysicalMaterial;
      mat.emissiveIntensity = 1.1 + Math.sin(this._windTimer * 3.0 + crystal.position.x) * 0.4;
    }
  }

  public dispose(): void {
    this._shellMoss?.dispose();
    this._grassSystem?.dispose();
    this._terrain?.dispose();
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
