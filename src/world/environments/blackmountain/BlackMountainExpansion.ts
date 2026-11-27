/**
 * TYNDALL — BlackMountainExpansion
 * Comprehensive World & Campaign Expansion for Realm 04: The Black Mountain
 *
 * Implements the full scope of Regions:
 *  - Region E10: The Ashen Valley (Obsidian Plateau, Spires, Rockfall Crouch Tunnel)
 *  - Region E11: The Ember Labyrinth (Molten Fissure, Photonic Bridge, 3-Mirror Circuit, Blast Gate)
 *  - Region E12: The Hollow Core (Caldera Ring, Thermal Prisms, Beacon Receptor, Puzzle Solve)
 */

import * as THREE from 'three';
import { PhysicsWorld } from '../../../engine/physics/PhysicsWorld';
import { AssetLoader } from '../../../engine/assets/AssetLoader';
import { OpticalSimulationManager } from '../../../gameplay/optical/OpticalSimulationManager';
import {
  OpticalLightSource,
  OpticalMirror,
  OpticalPrism,
  OpticalReceiver,
} from '../../../gameplay/optical/OpticalComponents';
import { RegionalPuzzleNetwork } from '../../../gameplay/puzzle/RegionalPuzzleNetwork';
import { SpectralChannel } from '../../../gameplay/optical/OpticalTypes';
import { ProceduralPBRGenerator } from '../../../engine/assets/ProceduralPBRGenerator';
import RAPIER from '@dimforge/rapier3d-compat';

export interface BlackMountainExpansionStatus {
  ashenPlateauActive: boolean;
  rockfallTunnelAccessible: boolean;
  emberLabyrinthActive: boolean;
  emberBatteryEnergized: boolean;
  corePrismsActive: boolean;
  coreBeaconEnergized: boolean;
}

export class BlackMountainExpansion {
  private _scene: THREE.Scene;
  private _physics: PhysicsWorld;
  private _opticalSimulation: OpticalSimulationManager | null;
  private _puzzleNetwork: RegionalPuzzleNetwork | null;

  // Root Group centered at East Biome (256, 25.0, 0.0)
  private _group: THREE.Group;
  public readonly worldCenter = new THREE.Vector3(256.0, 25.0, 0.0);

  // Region E10: The Ashen Valley
  private _ashenPlateauMesh: THREE.Mesh | null = null;
  private _obsidianSpires: THREE.Mesh[] = [];
  private _rockfallTunnelMesh: THREE.Group | null = null;

  // Region E11: The Ember Labyrinth
  private _lavaTrenchMesh: THREE.Mesh | null = null;
  private _photonicBridgeMesh: THREE.Mesh | null = null;
  private _emberSource: OpticalLightSource | null = null;
  private _emberMirrors: OpticalMirror[] = [];
  private _emberMirrorMeshes: THREE.Group[] = [];
  private _emberReceiver: OpticalReceiver | null = null;
  private _emberReceiverMesh: THREE.Group | null = null;
  private _calderaBlastGate: THREE.Mesh | null = null;
  private _isBlastGateOpen: boolean = false;

  // Region E12: The Hollow Core
  private _calderaRingMesh: THREE.Mesh | null = null;
  private _corePrisms: OpticalPrism[] = [];
  private _corePrismMeshes: THREE.Group[] = [];
  private _coreBeaconReceptor: OpticalReceiver | null = null;
  private _coreBeaconMesh: THREE.Group | null = null;
  private _coreBeaconRings: THREE.Mesh[] = [];
  private _geothermalConduits: THREE.Mesh[] = [];
  private _isCoreBeaconEnergized: boolean = false;

  // Tracked Physics Rigid Bodies for cleanup
  private _physicsBodies: RAPIER.RigidBody[] = [];

  // Animation Timers
  private _thermalTimer: number = 0;
  private _thermalEmissiveMaterials: THREE.MeshStandardMaterial[] = [];

  constructor(
    scene: THREE.Scene,
    physics: PhysicsWorld,
    _assetLoader: AssetLoader,
    opticalSimulation: OpticalSimulationManager | null = null,
    puzzleNetwork: RegionalPuzzleNetwork | null = null
  ) {
    this._scene = scene;
    this._physics = physics;
    this._opticalSimulation = opticalSimulation;
    this._puzzleNetwork = puzzleNetwork;

    this._group = new THREE.Group();
    this._group.name = 'BlackMountainExpansionRoot';
    this._group.position.copy(this.worldCenter);
    this._scene.add(this._group);

    this._buildRegionE10_AshenValley();
    this._buildRegionE11_EmberLabyrinth();
    this._buildRegionE12_HollowCore();
  }

  public get group(): THREE.Group {
    return this._group;
  }

  public get emberMirrors(): OpticalMirror[] {
    return this._emberMirrors;
  }

  public get emberReceiver(): OpticalReceiver | null {
    return this._emberReceiver;
  }

  public get coreBeaconReceptor(): OpticalReceiver | null {
    return this._coreBeaconReceptor;
  }

  public get isBlastGateOpen(): boolean {
    return this._isBlastGateOpen;
  }

  public get isCoreBeaconEnergized(): boolean {
    return this._isCoreBeaconEnergized;
  }

  public getStatus(): BlackMountainExpansionStatus {
    return {
      ashenPlateauActive: this._ashenPlateauMesh !== null,
      rockfallTunnelAccessible: this._rockfallTunnelMesh !== null,
      emberLabyrinthActive: this._photonicBridgeMesh !== null,
      emberBatteryEnergized: this._emberReceiver?.isActivated ?? false,
      corePrismsActive: this._corePrisms.length === 3,
      coreBeaconEnergized: this._isCoreBeaconEnergized,
    };
  }

  // =========================================================================
  // REGION E10: THE ASHEN VALLEY
  // =========================================================================

  private _buildRegionE10_AshenValley(): void {
    const e10Group = new THREE.Group();
    e10Group.name = 'Region_E10_TheAshenValley';
    this._group.add(e10Group);

    const obsPBR = ProceduralPBRGenerator.createPBRSet('OBSIDIAN', 256, 8);
    const slagMat = new THREE.MeshStandardMaterial({
      map: obsPBR.map,
      normalMap: obsPBR.normalMap,
      normalScale: new THREE.Vector2(1.3, 1.3),
      roughnessMap: obsPBR.roughnessMap,
      color: 0x27272a,
      roughness: 0.82,
      metalness: 0.2,
    });

    const obsidianMat = new THREE.MeshStandardMaterial({
      map: obsPBR.map,
      normalMap: obsPBR.normalMap,
      normalScale: new THREE.Vector2(1.1, 1.1),
      roughnessMap: obsPBR.roughnessMap,
      color: 0x18181b,
      roughness: 0.22,
      metalness: 0.85,
    });

    // 1. Ashen Plateau Floor
    const plateauHalf = new THREE.Vector3(35.0, 0.4, 35.0);
    this._ashenPlateauMesh = new THREE.Mesh(
      new THREE.BoxGeometry(plateauHalf.x * 2, plateauHalf.y * 2, plateauHalf.z * 2),
      slagMat
    );
    this._ashenPlateauMesh.position.set(0, -0.4, 0);
    this._ashenPlateauMesh.receiveShadow = true;
    e10Group.add(this._ashenPlateauMesh);

    const { body: plateauBody } = this._physics.createStaticBox(
      this.worldCenter.clone().add(this._ashenPlateauMesh.position),
      plateauHalf,
      this._ashenPlateauMesh
    );
    this._physicsBodies.push(plateauBody);

    // 2. Jagged Obsidian Spires
    const spireOffsets: [number, number, number][] = [
      [-25.0, 12.0, -30.0],
      [30.0, 12.0, -15.0],
      [-15.0, 12.0, 40.0],
      [35.0, 12.0, 35.0],
    ];

    const spireGeo = new THREE.ConeGeometry(3.0, 24.0, 5);
    for (let i = 0; i < spireOffsets.length; i++) {
      const [ox, oy, oz] = spireOffsets[i];
      const spire = new THREE.Mesh(spireGeo, obsidianMat);
      spire.position.set(ox, oy, oz);
      spire.castShadow = true;
      e10Group.add(spire);
      this._obsidianSpires.push(spire);

      const worldPos = this.worldCenter.clone().add(spire.position);
      const { body: sBody } = this._physics.createStaticBox(
        worldPos,
        new THREE.Vector3(3.0, 12.0, 3.0),
        spire
      );
      this._physicsBodies.push(sBody);
    }

    // 3. Volcanic Rockfall Crouch Tunnel (TY_BM_TUNNEL_001)
    // Low-clearance rockfall tunnel at local (-15.0, 0.0, 15.0), length 12m
    this._rockfallTunnelMesh = new THREE.Group();
    this._rockfallTunnelMesh.position.set(-15.0, 0.0, 15.0);
    e10Group.add(this._rockfallTunnelMesh);

    const tunnelLength = 12.0;
    const tunnelRadius = 2.2;
    for (let i = 0; i < 6; i++) {
      const zOffset = (i / 5 - 0.5) * tunnelLength;
      const arc = new THREE.Mesh(
        new THREE.TorusGeometry(tunnelRadius, 0.4, 8, 12, Math.PI),
        slagMat
      );
      arc.position.set(0, 1.1, zOffset);
      arc.rotation.y = Math.PI / 2;
      this._rockfallTunnelMesh.add(arc);
    }

    // Overhead Blocker Collider: clearance 1.35m
    const overheadPos = this.worldCenter.clone().add(new THREE.Vector3(-15.0, 2.15, 15.0));
    const overheadHalf = new THREE.Vector3(1.8, 0.8, tunnelLength * 0.5);
    const { body: overheadBody } = this._physics.createStaticBox(overheadPos, overheadHalf);
    this._physicsBodies.push(overheadBody);

    // Side barrier walls
    const leftWallPos = this.worldCenter.clone().add(new THREE.Vector3(-15.0 - 1.8, 1.2, 15.0));
    const rightWallPos = this.worldCenter.clone().add(new THREE.Vector3(-15.0 + 1.8, 1.2, 15.0));
    const wallHalf = new THREE.Vector3(0.3, 1.2, tunnelLength * 0.5);
    const { body: lwBody } = this._physics.createStaticBox(leftWallPos, wallHalf);
    const { body: rwBody } = this._physics.createStaticBox(rightWallPos, wallHalf);
    this._physicsBodies.push(lwBody, rwBody);
  }

  // =========================================================================
  // REGION E11: THE EMBER LABYRINTH
  // =========================================================================

  private _buildRegionE11_EmberLabyrinth(): void {
    const e11Group = new THREE.Group();
    e11Group.name = 'Region_E11_TheEmberLabyrinth';
    this._group.add(e11Group);

    const moltenLavaMat = new THREE.MeshStandardMaterial({
      color: 0xef4444,
      emissive: 0xd97706,
      emissiveIntensity: 2.2,
      roughness: 0.4,
    });
    this._thermalEmissiveMaterials.push(moltenLavaMat);

    const obsidianMat = new THREE.MeshStandardMaterial({
      color: 0x18181b,
      roughness: 0.2,
      metalness: 0.9,
    });

    const bronzeMat = new THREE.MeshStandardMaterial({
      color: 0xb45309,
      metalness: 0.85,
      roughness: 0.2,
    });

    const mirrorGlassMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.98,
      roughness: 0.02,
    });

    const photonicCrystalMat = new THREE.MeshPhysicalMaterial({
      color: 0xef4444,
      emissive: 0xd97706,
      emissiveIntensity: 1.5,
      roughness: 0.08,
      metalness: 0.2,
      transmission: 0.75,
      ior: 1.6,
    });

    // 1. Molten Lava Trench
    const trenchGeo = new THREE.BoxGeometry(60.0, 0.8, 8.0);
    this._lavaTrenchMesh = new THREE.Mesh(trenchGeo, moltenLavaMat);
    this._lavaTrenchMesh.position.set(0, -0.4, 0);
    e11Group.add(this._lavaTrenchMesh);

    // 2. Photonic Crystalline Bridge over Lava Fissure
    const bridgeLocalPos = new THREE.Vector3(0.0, 0.2, 0.0);
    const bridgeHalf = new THREE.Vector3(12.0, 0.2, 1.5);
    this._photonicBridgeMesh = new THREE.Mesh(
      new THREE.BoxGeometry(bridgeHalf.x * 2, bridgeHalf.y * 2, bridgeHalf.z * 2),
      photonicCrystalMat
    );
    this._photonicBridgeMesh.position.copy(bridgeLocalPos);
    this._photonicBridgeMesh.receiveShadow = true;
    e11Group.add(this._photonicBridgeMesh);

    const worldBridgePos = this.worldCenter.clone().add(bridgeLocalPos);
    const { body: bridgeBody } = this._physics.createStaticBox(worldBridgePos, bridgeHalf, this._photonicBridgeMesh);
    this._physicsBodies.push(bridgeBody);

    // 3. Thermal Core Light Source at Center Altar
    const altarPos = new THREE.Vector3(0.0, 1.0, 0.0);
    const worldAltarPos = this.worldCenter.clone().add(altarPos);
    const altarMesh = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.8, 1.8, 8), obsidianMat);
    altarMesh.position.copy(altarPos);
    e11Group.add(altarMesh);

    const { body: altarBody } = this._physics.createStaticBox(
      worldAltarPos,
      new THREE.Vector3(1.6, 0.9, 1.6),
      altarMesh
    );
    this._physicsBodies.push(altarBody);

    this._emberSource = new OpticalLightSource(
      'BM_CORE_SOURCE_01',
      'Thermal Magma Core Emitter',
      worldAltarPos.clone().add(new THREE.Vector3(0, 1.1, 0)),
      new THREE.Vector3(1, 0, 0), // Emitting along +X
      SpectralChannel.RED,
      1.0
    );
    if (this._opticalSimulation) {
      this._opticalSimulation.registerComponent(this._emberSource);
    }

    // 4. Three Rotatable Obsidian Mirrors (Triangular Circuit)
    const mirrorCoords: [number, number, number, string, string][] = [
      [8.0, 2.0, 0.0, 'BM_EMBER_MIRROR_01', 'Ember Labyrinth East Mirror'],
      [8.0, 2.0, -12.0, 'BM_EMBER_MIRROR_02', 'Ember Labyrinth North Mirror'],
      [-6.0, 2.0, -12.0, 'BM_EMBER_MIRROR_03', 'Ember Labyrinth West Mirror'],
    ];

    for (let m = 0; m < mirrorCoords.length; m++) {
      const [mx, my, mz, id, name] = mirrorCoords[m];
      const localPos = new THREE.Vector3(mx, my, mz);
      const worldPos = this.worldCenter.clone().add(localPos);

      const mirror = new OpticalMirror(id, name, worldPos, new THREE.Vector3(0, 0, 1));
      this._emberMirrors.push(mirror);

      if (this._opticalSimulation) {
        this._opticalSimulation.registerComponent(mirror);
      }

      const mirrorAssembly = this._createMirrorAssembly(localPos, bronzeMat, mirrorGlassMat);
      e11Group.add(mirrorAssembly);
      this._emberMirrorMeshes.push(mirrorAssembly);

      mirror.onAngleChanged = (angle) => {
        mirrorAssembly.rotation.y = -(angle * Math.PI) / 180;
      };

      const { body: mBody } = this._physics.createStaticBox(
        worldPos,
        new THREE.Vector3(0.6, 0.8, 0.6),
        mirrorAssembly,
        mirror
      );
      this._physicsBodies.push(mBody);
    }

    // 5. Ember Battery Receiver & Blast Gate
    const recLocalPos = new THREE.Vector3(-6.0, 1.8, 0.0);
    const recWorldPos = this.worldCenter.clone().add(recLocalPos);

    this._emberReceiver = new OpticalReceiver(
      'BM_EMBER_RECEIVER_01',
      'Ember Core Battery',
      recWorldPos,
      SpectralChannel.RED
    );
    if (this._opticalSimulation) {
      this._opticalSimulation.registerComponent(this._emberReceiver);
    }

    this._emberReceiverMesh = this._createReceiverAssembly(recLocalPos);
    e11Group.add(this._emberReceiverMesh);

    const { body: recBody } = this._physics.createStaticBox(
      recWorldPos,
      new THREE.Vector3(0.8, 1.0, 0.8),
      this._emberReceiverMesh,
      this._emberReceiver
    );
    this._physicsBodies.push(recBody);

    // Caldera Blast Gate leading to the Hollow Core
    const gateLocalPos = new THREE.Vector3(0.0, 3.0, -22.0);
    const gateGeo = new THREE.BoxGeometry(6.0, 6.0, 0.8);
    this._calderaBlastGate = new THREE.Mesh(gateGeo, obsidianMat);
    this._calderaBlastGate.position.copy(gateLocalPos);
    e11Group.add(this._calderaBlastGate);

    const worldGatePos = this.worldCenter.clone().add(gateLocalPos);
    const { body: gateBody } = this._physics.createStaticBox(
      worldGatePos,
      new THREE.Vector3(3.0, 3.0, 0.4),
      this._calderaBlastGate
    );
    this._physicsBodies.push(gateBody);

    this._emberReceiver.onActivated = () => {
      this._isBlastGateOpen = true;
      if (this._calderaBlastGate) {
        this._calderaBlastGate.position.y = -3.0; // Lower blast gate into floor
      }
      console.info('[BlackMountainExpansion] Ember Battery fully charged! Blast Gate opened.');
    };
  }

  // =========================================================================
  // REGION E12: THE HOLLOW CORE
  // =========================================================================

  private _buildRegionE12_HollowCore(): void {
    const e12Group = new THREE.Group();
    e12Group.name = 'Region_E12_TheHollowCore';
    this._group.add(e12Group);

    const basaltMat = new THREE.MeshStandardMaterial({
      color: 0x09090b,
      roughness: 0.95,
      metalness: 0.1,
    });

    const bronzeMountMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      metalness: 0.85,
      roughness: 0.25,
    });

    const thermalBeaconCrystalMat = new THREE.MeshPhysicalMaterial({
      color: 0xf97316,
      emissive: 0xe11d48,
      emissiveIntensity: 2.2,
      roughness: 0.05,
      metalness: 0.1,
      transmission: 0.8,
      ior: 1.62,
    });

    // 1. Subterranean Caldera Ring (Diameter 24m)
    const ringLocalPos = new THREE.Vector3(0.0, 0.0, -60.0);
    const ringGeo = new THREE.TorusGeometry(12.0, 1.8, 8, 24);
    this._calderaRingMesh = new THREE.Mesh(ringGeo, basaltMat);
    this._calderaRingMesh.position.copy(ringLocalPos);
    this._calderaRingMesh.rotation.x = Math.PI / 2;
    e12Group.add(this._calderaRingMesh);

    const worldRingPos = this.worldCenter.clone().add(ringLocalPos);
    const { body: ringBody } = this._physics.createStaticBox(
      worldRingPos,
      new THREE.Vector3(12.0, 1.8, 12.0),
      this._calderaRingMesh
    );
    this._physicsBodies.push(ringBody);

    // 2. Three Dispersive Thermal Prisms
    const prismCoords: [number, number, number, string, string][] = [
      [-8.0, 2.0, -52.0, 'BM_CORE_PRISM_01', 'Core West Thermal Prism'],
      [8.0, 2.0, -52.0, 'BM_CORE_PRISM_02', 'Core East Thermal Prism'],
      [0.0, 2.0, -44.0, 'BM_CORE_PRISM_03', 'Core South Thermal Prism'],
    ];

    for (let p = 0; p < prismCoords.length; p++) {
      const [px, py, pz, id, name] = prismCoords[p];
      const localPos = new THREE.Vector3(px, py, pz);
      const worldPos = this.worldCenter.clone().add(localPos);

      const prism = new OpticalPrism(id, name, worldPos, new THREE.Vector3(0, 0, -1));
      this._corePrisms.push(prism);

      if (this._opticalSimulation) {
        this._opticalSimulation.registerComponent(prism);
      }

      const prismMesh = this._createPrismAssembly(localPos, bronzeMountMat);
      e12Group.add(prismMesh);
      this._corePrismMeshes.push(prismMesh);

      const { body: pBody } = this._physics.createStaticBox(
        worldPos,
        new THREE.Vector3(0.5, 0.6, 0.5),
        prismMesh,
        prism
      );
      this._physicsBodies.push(pBody);
    }

    // 3. Central Thermal Beacon Receptor
    const beaconLocalPos = new THREE.Vector3(0.0, 3.5, -60.0);
    const beaconWorldPos = this.worldCenter.clone().add(beaconLocalPos);

    this._coreBeaconReceptor = new OpticalReceiver(
      'BM_CORE_BEACON_RECEPTOR',
      'The Hollow Core Thermal Beacon',
      beaconWorldPos,
      null // Accepts coherent red or dispersed thermal rays
    );
    if (this._opticalSimulation) {
      this._opticalSimulation.registerComponent(this._coreBeaconReceptor);
    }

    this._coreBeaconMesh = new THREE.Group();
    this._coreBeaconMesh.position.copy(beaconLocalPos);
    e12Group.add(this._coreBeaconMesh);

    // Central Glowing Thermal Sphere
    const coreGeo = new THREE.DodecahedronGeometry(1.4, 0);
    const coreMesh = new THREE.Mesh(coreGeo, thermalBeaconCrystalMat);
    this._coreBeaconMesh.add(coreMesh);

    // Rotating Basalt & Bronze Focus Rings
    const ringRadii = [2.2, 3.0];
    for (let r = 0; r < ringRadii.length; r++) {
      const focusRingGeo = new THREE.TorusGeometry(ringRadii[r], 0.08, 8, 32);
      const focusRing = new THREE.Mesh(focusRingGeo, bronzeMountMat);
      focusRing.rotation.x = (r * Math.PI) / 3;
      this._coreBeaconMesh.add(focusRing);
      this._coreBeaconRings.push(focusRing);
    }

    const { body: recBody } = this._physics.createStaticBox(
      beaconWorldPos,
      new THREE.Vector3(1.5, 1.5, 1.5),
      this._coreBeaconMesh,
      this._coreBeaconReceptor
    );
    this._physicsBodies.push(recBody);

    // Geothermal Power Conduits radiating across the caldera
    for (let c = 0; c < 4; c++) {
      const angle = (c * Math.PI) / 2;
      const conduitGeo = new THREE.CylinderGeometry(0.1, 0.1, 10.0, 8);
      const conduitMat = new THREE.MeshStandardMaterial({
        color: 0xef4444,
        emissive: 0xd97706,
        emissiveIntensity: 1.0,
      });
      const conduit = new THREE.Mesh(conduitGeo, conduitMat);
      conduit.position.set(Math.cos(angle) * 5.0, -1.5, -60.0 + Math.sin(angle) * 5.0);
      conduit.rotation.z = Math.PI / 2;
      conduit.rotation.y = angle;
      e12Group.add(conduit);
      this._geothermalConduits.push(conduit);
    }

    // Receptor Activation Callback -> Solves Regional Puzzle
    this._coreBeaconReceptor.onActivated = () => {
      this._isCoreBeaconEnergized = true;
      thermalBeaconCrystalMat.emissiveIntensity = 5.0;
      for (const conduit of this._geothermalConduits) {
        (conduit.material as THREE.MeshStandardMaterial).emissiveIntensity = 4.0;
      }

      if (this._puzzleNetwork) {
        this._puzzleNetwork.solvePuzzle('PUZZLE_BLACK_MOUNTAIN_FISSURE');
      }
      console.info('[BlackMountainExpansion] Hollow Core Thermal Beacon online! Planetary Lift Engaged.');
    };
  }

  // =========================================================================
  // HELPER MESH GENERATORS
  // =========================================================================

  private _createMirrorAssembly(
    localPos: THREE.Vector3,
    frameMat: THREE.Material,
    glassMat: THREE.Material
  ): THREE.Group {
    const group = new THREE.Group();
    group.position.copy(localPos);

    const baseGeo = new THREE.CylinderGeometry(0.35, 0.5, 0.8, 8);
    const baseMesh = new THREE.Mesh(baseGeo, frameMat);
    baseMesh.position.y = -0.4;
    group.add(baseMesh);

    const gimbalGeo = new THREE.TorusGeometry(0.42, 0.04, 8, 24);
    const gimbal = new THREE.Mesh(gimbalGeo, frameMat);
    group.add(gimbal);

    const mirrorGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.04, 16);
    const mirrorMesh = new THREE.Mesh(mirrorGeo, glassMat);
    mirrorMesh.rotation.x = Math.PI / 2;
    group.add(mirrorMesh);

    return group;
  }

  private _createReceiverAssembly(localPos: THREE.Vector3): THREE.Group {
    const group = new THREE.Group();
    group.position.copy(localPos);

    const baseGeo = new THREE.CylinderGeometry(0.5, 0.65, 0.8, 8);
    const base = new THREE.Mesh(baseGeo, new THREE.MeshStandardMaterial({ color: 0x18181b }));
    base.position.y = -0.4;
    group.add(base);

    const sensorGeo = new THREE.SphereGeometry(0.35, 16, 16);
    const sensorMat = new THREE.MeshStandardMaterial({
      color: 0xef4444,
      emissive: 0xd97706,
      emissiveIntensity: 1.2,
    });
    const sensor = new THREE.Mesh(sensorGeo, sensorMat);
    group.add(sensor);

    return group;
  }

  private _createPrismAssembly(localPos: THREE.Vector3, mountMat: THREE.Material): THREE.Group {
    const group = new THREE.Group();
    group.position.copy(localPos);

    const standGeo = new THREE.CylinderGeometry(0.2, 0.35, 0.8, 8);
    const stand = new THREE.Mesh(standGeo, mountMat);
    stand.position.y = -0.4;
    group.add(stand);

    const prismShape = new THREE.Shape();
    prismShape.moveTo(-0.35, -0.3);
    prismShape.lineTo(0.35, -0.3);
    prismShape.lineTo(0.0, 0.38);
    prismShape.closePath();

    const prismGeo = new THREE.ExtrudeGeometry(prismShape, { depth: 0.4, bevelEnabled: false });
    prismGeo.center();

    const prismMat = new THREE.MeshPhysicalMaterial({
      color: 0xff3b30,
      transmission: 0.9,
      roughness: 0.05,
      ior: 1.55,
    });
    const prismMesh = new THREE.Mesh(prismGeo, prismMat);
    group.add(prismMesh);

    return group;
  }

  // =========================================================================
  // UPDATE & CLEANUP
  // =========================================================================

  public update(deltaTime: number): void {
    this._thermalTimer += deltaTime;

    // Thermal lava pulsation
    for (const mat of this._thermalEmissiveMaterials) {
      mat.emissiveIntensity = 2.0 + Math.sin(this._thermalTimer * 2.5) * 0.5;
    }

    // Slowly rotate core beacon focus rings
    for (let r = 0; r < this._coreBeaconRings.length; r++) {
      const ring = this._coreBeaconRings[r];
      const speed = 0.3 * (r % 2 === 0 ? 1 : -1);
      ring.rotation.z += speed * deltaTime;
    }
  }

  public dispose(): void {
    if (this._opticalSimulation) {
      if (this._emberSource) {
        this._opticalSimulation.unregisterComponent(this._emberSource.id);
      }
      for (const m of this._emberMirrors) {
        this._opticalSimulation.unregisterComponent(m.id);
      }
      if (this._emberReceiver) {
        this._opticalSimulation.unregisterComponent(this._emberReceiver.id);
      }
      for (const p of this._corePrisms) {
        this._opticalSimulation.unregisterComponent(p.id);
      }
      if (this._coreBeaconReceptor) {
        this._opticalSimulation.unregisterComponent(this._coreBeaconReceptor.id);
      }
    }

    // Remove Rapier physics bodies
    for (const body of this._physicsBodies) {
      this._physics.removeRigidBody(body);
    }
    this._physicsBodies = [];

    this._scene.remove(this._group);
  }
}
