/**
 * TYNDALL — GlassDesertExpansion
 * Comprehensive World & Campaign Expansion for Realm 02: The Glass Desert
 *
 * Implements the full scope of Regions:
 *  - Region E04: The Mirror Sea (Specular Salt Flats, Reflection Obelisks, Mirage Causeway)
 *  - Region E05: Cathedral of Glass (Prismatic Colonnade, Solar Altar, 3-Mirror Battery Array, Mirage Stalker Lair)
 *  - Region E06: The Burning Meridian (Meridian Sundial Array, 4 Alignment Mirrors, Burning Meridian Receptor, Salt Bridges)
 */

import * as THREE from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { PhysicsWorld } from '../../../engine/physics/PhysicsWorld';
import { AssetLoader } from '../../../engine/assets/AssetLoader';
import { OpticalSimulationManager } from '../../../gameplay/optical/OpticalSimulationManager';
import {
  OpticalLightSource,
  OpticalMirror,
  OpticalReceiver,
} from '../../../gameplay/optical/OpticalComponents';
import { RegionalPuzzleNetwork } from '../../../gameplay/puzzle/RegionalPuzzleNetwork';
import { SpectralChannel } from '../../../gameplay/optical/OpticalTypes';
import { ProceduralPBRGenerator } from '../../../engine/assets/ProceduralPBRGenerator';
import RAPIER from '@dimforge/rapier3d-compat';

export interface GlassDesertExpansionStatus {
  mirrorSeaObelisksActive: boolean;
  mirageCausewayAccessible: boolean;
  cathedralPillarsActive: boolean;
  cathedralReceiverEnergized: boolean;
  meridianMirrorsAligned: boolean;
  meridianReceptorEnergized: boolean;
}

export class GlassDesertExpansion {
  private _scene: THREE.Scene;
  private _physics: PhysicsWorld;
  private _opticalSimulation: OpticalSimulationManager | null;
  private _puzzleNetwork: RegionalPuzzleNetwork | null;

  // Root Group centered at West Biome (-256, 0, 0)
  private _group: THREE.Group;
  public readonly worldCenter = new THREE.Vector3(-256.0, 0.0, 0.0);

  // Region E04: The Mirror Sea
  private _saltCrustPlates: THREE.Mesh[] = [];
  private _mirrorSeaReflector: Reflector | null = null;
  private _mirrorObelisks: THREE.Mesh[] = [];
  private _mirageBridgeMesh: THREE.Mesh | null = null;
  private _thermalShimmerMaterials: THREE.MeshPhysicalMaterial[] = [];

  // Region E05: Cathedral of Glass
  private _cathedralColonnade: THREE.Mesh[] = [];
  private _cathedralSource: OpticalLightSource | null = null;
  private _cathedralMirrors: OpticalMirror[] = [];
  private _cathedralMirrorMeshes: THREE.Group[] = [];
  private _cathedralReceiver: OpticalReceiver | null = null;
  private _cathedralReceiverMesh: THREE.Group | null = null;
  private _cathedralBarrierGate: THREE.Mesh | null = null;
  private _isCathedralBarrierOpen: boolean = false;

  // Region E06: The Burning Meridian
  private _meridianMirrors: OpticalMirror[] = [];
  private _meridianMirrorMeshes: THREE.Group[] = [];
  private _meridianReceptor: OpticalReceiver | null = null;
  private _meridianReceptorMesh: THREE.Group | null = null;
  private _meridianConduits: THREE.Mesh[] = [];
  private _meridianBridges: THREE.Mesh[] = [];
  private _isMeridianReceptorEnergized: boolean = false;

  // Tracked Physics Rigid Bodies for cleanup
  private _physicsBodies: RAPIER.RigidBody[] = [];

  // Animation Timers
  private _thermalTimer: number = 0;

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
    this._group.name = 'GlassDesertExpansionRoot';
    this._group.position.copy(this.worldCenter);
    this._scene.add(this._group);

    this._buildRegionE04_MirrorSea();
    this._buildRegionE05_CathedralOfGlass();
    this._buildRegionE06_BurningMeridian();
  }

  public get group(): THREE.Group {
    return this._group;
  }

  public get cathedralMirrors(): OpticalMirror[] {
    return this._cathedralMirrors;
  }

  public get cathedralReceiver(): OpticalReceiver | null {
    return this._cathedralReceiver;
  }

  public get meridianMirrors(): OpticalMirror[] {
    return this._meridianMirrors;
  }

  public get meridianReceptor(): OpticalReceiver | null {
    return this._meridianReceptor;
  }

  public get isCathedralBarrierOpen(): boolean {
    return this._isCathedralBarrierOpen;
  }

  public get isMeridianReceptorEnergized(): boolean {
    return this._isMeridianReceptorEnergized;
  }

  public getStatus(): GlassDesertExpansionStatus {
    return {
      mirrorSeaObelisksActive: this._mirrorObelisks.length === 4,
      mirageCausewayAccessible: this._mirageBridgeMesh !== null,
      cathedralPillarsActive: this._cathedralColonnade.length === 8,
      cathedralReceiverEnergized: this._cathedralReceiver?.isActivated ?? false,
      meridianMirrorsAligned: this._meridianMirrors.length === 4,
      meridianReceptorEnergized: this._isMeridianReceptorEnergized,
    };
  }

  // =========================================================================
  // REGION E04: THE MIRROR SEA
  // =========================================================================

  private _buildRegionE04_MirrorSea(): void {
    const e04Group = new THREE.Group();
    e04Group.name = 'Region_E04_TheMirrorSea';
    this._group.add(e04Group);

    const saltPBR = ProceduralPBRGenerator.createPBRSet('SAND_SALT', 256, 8);
    const saltMat = new THREE.MeshStandardMaterial({
      map: saltPBR.map,
      normalMap: saltPBR.normalMap,
      normalScale: new THREE.Vector2(1.0, 1.0),
      roughnessMap: saltPBR.roughnessMap,
      color: 0xf8fafc,
      roughness: 0.28,
      metalness: 0.45,
    });

    const specularMirrorMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.98,
      roughness: 0.02,
    });

    const quartzMirageMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 1.2,
      roughness: 0.05,
      metalness: 0.1,
      transmission: 0.85,
      ior: 1.58,
    });
    this._thermalShimmerMaterials.push(quartzMirageMat);

    // 1. Salt Crust Ground Plates
    const saltGroundHalf = new THREE.Vector3(45.0, 0.4, 45.0);
    const saltGroundMesh = new THREE.Mesh(
      new THREE.BoxGeometry(saltGroundHalf.x * 2, saltGroundHalf.y * 2, saltGroundHalf.z * 2),
      saltMat
    );
    saltGroundMesh.position.set(0, -0.4, 0);
    saltGroundMesh.receiveShadow = true;
    e04Group.add(saltGroundMesh);
    this._saltCrustPlates.push(saltGroundMesh);

    // Real-time Mirror Sea Planar Reflector (Salar de Uyuni reflection effect)
    if (typeof document !== 'undefined') {
      try {
        const refGeo = new THREE.PlaneGeometry(80, 80);
        this._mirrorSeaReflector = new Reflector(refGeo, {
          clipBias: 0.003,
          textureWidth: 512,
          textureHeight: 512,
          color: 0xbac8d6,
        });
        this._mirrorSeaReflector.rotation.x = -Math.PI / 2;
        this._mirrorSeaReflector.position.set(0, 0.02, 0);
        e04Group.add(this._mirrorSeaReflector);
      } catch {
        this._mirrorSeaReflector = null;
      }
    }

    const { body: groundBody } = this._physics.createStaticBox(
      this.worldCenter.clone().add(saltGroundMesh.position),
      saltGroundHalf,
      saltGroundMesh
    );
    this._physicsBodies.push(groundBody);

    // 2. Specular Monolithic Obelisks (4 Pyramidal Obelisks, height 18m)
    const obeliskOffsets: [number, number, number][] = [
      [-35.0, 9.0, -25.0],
      [30.0, 9.0, 30.0],
      [-40.0, 9.0, 35.0],
      [20.0, 9.0, -45.0],
    ];

    const obeliskGeo = new THREE.ConeGeometry(1.6, 18.0, 4);
    for (let i = 0; i < obeliskOffsets.length; i++) {
      const [ox, oy, oz] = obeliskOffsets[i];
      const obelisk = new THREE.Mesh(obeliskGeo, specularMirrorMat);
      obelisk.position.set(ox, oy, oz);
      obelisk.rotation.y = (i * Math.PI) / 4;
      obelisk.castShadow = true;
      obelisk.receiveShadow = true;
      e04Group.add(obelisk);
      this._mirrorObelisks.push(obelisk);

      const worldPos = this.worldCenter.clone().add(obelisk.position);
      const { body: oBody } = this._physics.createStaticBox(
        worldPos,
        new THREE.Vector3(2.0, 9.0, 2.0),
        obelisk
      );
      this._physicsBodies.push(oBody);
    }

    // 3. Mirage Causeway over Quicksand Sinkhole
    // Spans from (-40, 0.2, 5) to (-15, 0.2, 5), length 25m, width 3.2m
    const causewayHalf = new THREE.Vector3(12.5, 0.2, 1.6);
    const causewayLocalPos = new THREE.Vector3(-27.5, 0.2, 5.0);
    this._mirageBridgeMesh = new THREE.Mesh(
      new THREE.BoxGeometry(causewayHalf.x * 2, causewayHalf.y * 2, causewayHalf.z * 2),
      quartzMirageMat
    );
    this._mirageBridgeMesh.position.copy(causewayLocalPos);
    this._mirageBridgeMesh.receiveShadow = true;
    e04Group.add(this._mirageBridgeMesh);

    const worldCausewayPos = this.worldCenter.clone().add(causewayLocalPos);
    const { body: causewayBody } = this._physics.createStaticBox(
      worldCausewayPos,
      causewayHalf,
      this._mirageBridgeMesh
    );
    this._physicsBodies.push(causewayBody);
  }

  // =========================================================================
  // REGION E05: CATHEDRAL OF GLASS
  // =========================================================================

  private _buildRegionE05_CathedralOfGlass(): void {
    const e05Group = new THREE.Group();
    e05Group.name = 'Region_E05_CathedralOfGlass';
    this._group.add(e05Group);

    const crystalPillarMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.8,
      roughness: 0.08,
      metalness: 0.15,
      transmission: 0.82,
      ior: 1.58,
    });
    this._thermalShimmerMaterials.push(crystalPillarMat);

    const sandstoneMat = new THREE.MeshStandardMaterial({
      color: 0x475569,
      roughness: 0.8,
      metalness: 0.2,
    });

    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      metalness: 0.9,
      roughness: 0.2,
    });

    const mirrorGlassMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.98,
      roughness: 0.02,
    });

    // 1. Octagonal Prismatic Colonnade (8 Pillars, radius 18m, height 16m)
    const pillarGeo = new THREE.CylinderGeometry(0.9, 1.3, 16.0, 6);
    const numPillars = 8;
    for (let p = 0; p < numPillars; p++) {
      const angle = (p / numPillars) * Math.PI * 2;
      const px = Math.cos(angle) * 18.0;
      const pz = Math.sin(angle) * 18.0;
      const pillar = new THREE.Mesh(pillarGeo, crystalPillarMat);
      pillar.position.set(px, 8.0, pz);
      pillar.castShadow = true;
      e05Group.add(pillar);
      this._cathedralColonnade.push(pillar);

      const worldPos = this.worldCenter.clone().add(pillar.position);
      const { body: pBody } = this._physics.createStaticBox(
        worldPos,
        new THREE.Vector3(1.4, 8.0, 1.4),
        pillar
      );
      this._physicsBodies.push(pBody);
    }

    // 2. Solar Altar Pedestal & Optical Source
    const altarPos = new THREE.Vector3(0.0, 1.0, 0.0);
    const altarGeo = new THREE.CylinderGeometry(1.6, 2.0, 1.8, 8);
    const altarMesh = new THREE.Mesh(altarGeo, sandstoneMat);
    altarMesh.position.copy(altarPos);
    altarMesh.castShadow = true;
    e05Group.add(altarMesh);

    const worldAltarPos = this.worldCenter.clone().add(altarPos);
    const { body: altarBody } = this._physics.createStaticBox(
      worldAltarPos,
      new THREE.Vector3(1.8, 0.9, 1.8),
      altarMesh
    );
    this._physicsBodies.push(altarBody);

    // E05 Solar Light Source emitting horizontal beam towards Mirror 1
    const sourceWorldPos = worldAltarPos.clone().add(new THREE.Vector3(0, 1.2, 0));
    this._cathedralSource = new OpticalLightSource(
      'GD_CATH_SOURCE_01',
      'Cathedral Solar Focus Altar',
      sourceWorldPos,
      new THREE.Vector3(1, 0, 0), // Emits along +X
      SpectralChannel.WHITE,
      1.0
    );
    if (this._opticalSimulation) {
      this._opticalSimulation.registerComponent(this._cathedralSource);
    }

    // 3. Three Cathedral Rotatable Mirrors (Triangular Circuit)
    // Source -> Mirror 1 (10, 2.2, 0) -> Mirror 2 (10, 2.2, -12) -> Mirror 3 (-5, 2.2, -12) -> Battery (-5, 2.2, 0)
    const mirrorDefs: [number, number, number, string, string][] = [
      [10.0, 2.2, 0.0, 'GD_CATH_MIRROR_01', 'Cathedral East Reflector'],
      [10.0, 2.2, -12.0, 'GD_CATH_MIRROR_02', 'Cathedral North Reflector'],
      [-5.0, 2.2, -12.0, 'GD_CATH_MIRROR_03', 'Cathedral West Reflector'],
    ];

    for (let m = 0; m < mirrorDefs.length; m++) {
      const [mx, my, mz, id, name] = mirrorDefs[m];
      const localPos = new THREE.Vector3(mx, my, mz);
      const worldPos = this.worldCenter.clone().add(localPos);

      const mirror = new OpticalMirror(id, name, worldPos, new THREE.Vector3(0, 0, 1));
      this._cathedralMirrors.push(mirror);

      if (this._opticalSimulation) {
        this._opticalSimulation.registerComponent(mirror);
      }

      // Visual Mirror Assembly
      const mirrorAssembly = this._createMirrorAssembly(localPos, brassMat, mirrorGlassMat);
      e05Group.add(mirrorAssembly);
      this._cathedralMirrorMeshes.push(mirrorAssembly);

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

    // 4. Cathedral Core Battery Receiver
    const recLocalPos = new THREE.Vector3(-5.0, 1.8, 0.0);
    const recWorldPos = this.worldCenter.clone().add(recLocalPos);

    this._cathedralReceiver = new OpticalReceiver(
      'GD_CATH_RECEIVER_01',
      'Cathedral Core Battery',
      recWorldPos,
      SpectralChannel.WHITE
    );
    if (this._opticalSimulation) {
      this._opticalSimulation.registerComponent(this._cathedralReceiver);
    }

    this._cathedralReceiverMesh = this._createReceiverAssembly(recLocalPos);
    e05Group.add(this._cathedralReceiverMesh);

    const { body: recBody } = this._physics.createStaticBox(
      recWorldPos,
      new THREE.Vector3(0.8, 1.0, 0.8),
      this._cathedralReceiverMesh,
      this._cathedralReceiver
    );
    this._physicsBodies.push(recBody);

    // Barrier Gate leading to Region E06
    const gateLocalPos = new THREE.Vector3(0.0, 3.0, -22.0);
    const gateGeo = new THREE.BoxGeometry(6.0, 6.0, 0.8);
    this._cathedralBarrierGate = new THREE.Mesh(gateGeo, sandstoneMat);
    this._cathedralBarrierGate.position.copy(gateLocalPos);
    e05Group.add(this._cathedralBarrierGate);

    const worldGatePos = this.worldCenter.clone().add(gateLocalPos);
    const { body: gateBody } = this._physics.createStaticBox(
      worldGatePos,
      new THREE.Vector3(3.0, 3.0, 0.4),
      this._cathedralBarrierGate
    );
    this._physicsBodies.push(gateBody);

    this._cathedralReceiver.onActivated = () => {
      this._isCathedralBarrierOpen = true;
      if (this._cathedralBarrierGate) {
        this._cathedralBarrierGate.position.y = -3.0; // Lower into floor
      }
      console.info('[GlassDesertExpansion] Cathedral Core Battery fully charged! Barrier Gate lowered.');
    };

    // 5. Mirage Stalker Lair / Hollow
    const lairPos = new THREE.Vector3(32.0, 0.0, -32.0);
    const lairMesh = new THREE.Mesh(new THREE.DodecahedronGeometry(3.5, 1), sandstoneMat);
    lairMesh.position.copy(lairPos);
    e05Group.add(lairMesh);
  }

  // =========================================================================
  // REGION E06: THE BURNING MERIDIAN
  // =========================================================================

  private _buildRegionE06_BurningMeridian(): void {
    const e06Group = new THREE.Group();
    e06Group.name = 'Region_E06_TheBurningMeridian';
    this._group.add(e06Group);

    const sandstoneMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.8,
      metalness: 0.2,
    });

    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      metalness: 0.9,
      roughness: 0.2,
    });

    const mirrorGlassMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      metalness: 0.98,
      roughness: 0.02,
    });

    const focalCrystalMat = new THREE.MeshPhysicalMaterial({
      color: 0xfbbf24,
      emissive: 0xd97706,
      emissiveIntensity: 2.0,
      roughness: 0.05,
      metalness: 0.1,
      transmission: 0.8,
      ior: 1.62,
    });

    // 1. Raised Salt Causeway Bridge connecting Cathedral to Burning Meridian
    const bridgeLocalPos = new THREE.Vector3(0.0, 0.2, -40.0);
    const bridgeHalf = new THREE.Vector3(2.5, 0.3, 14.0);
    const bridgeMesh = new THREE.Mesh(
      new THREE.BoxGeometry(bridgeHalf.x * 2, bridgeHalf.y * 2, bridgeHalf.z * 2),
      sandstoneMat
    );
    bridgeMesh.position.copy(bridgeLocalPos);
    bridgeMesh.receiveShadow = true;
    e06Group.add(bridgeMesh);
    this._meridianBridges.push(bridgeMesh);

    const worldBridgePos = this.worldCenter.clone().add(bridgeLocalPos);
    const { body: bBody } = this._physics.createStaticBox(worldBridgePos, bridgeHalf, bridgeMesh);
    this._physicsBodies.push(bBody);

    // 2. Burning Meridian 4-Mirror Convergence Array
    // Mirrors around central focal receptor: North, South, East, West
    const meridianMirrorCoords: [number, number, number, string, string][] = [
      [-12.0, 2.0, -65.0, 'GD_MERIDIAN_MIRROR_01', 'Meridian West Array'],
      [12.0, 2.0, -65.0, 'GD_MERIDIAN_MIRROR_02', 'Meridian East Array'],
      [0.0, 2.0, -52.0, 'GD_MERIDIAN_MIRROR_03', 'Meridian South Array'],
      [0.0, 2.0, -78.0, 'GD_MERIDIAN_MIRROR_04', 'Meridian North Array'],
    ];

    for (let m = 0; m < meridianMirrorCoords.length; m++) {
      const [mx, my, mz, id, name] = meridianMirrorCoords[m];
      const localPos = new THREE.Vector3(mx, my, mz);
      const worldPos = this.worldCenter.clone().add(localPos);

      const mirror = new OpticalMirror(id, name, worldPos, new THREE.Vector3(0, 0, 1));
      this._meridianMirrors.push(mirror);

      if (this._opticalSimulation) {
        this._opticalSimulation.registerComponent(mirror);
      }

      const mirrorAssembly = this._createMirrorAssembly(localPos, brassMat, mirrorGlassMat);
      e06Group.add(mirrorAssembly);
      this._meridianMirrorMeshes.push(mirrorAssembly);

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

    // 3. The Burning Meridian Focal Receptor (Central Convergence Target)
    const receptorLocalPos = new THREE.Vector3(0.0, 2.5, -65.0);
    const receptorWorldPos = this.worldCenter.clone().add(receptorLocalPos);

    this._meridianReceptor = new OpticalReceiver(
      'GD_MERIDIAN_RECEPTOR',
      'The Burning Meridian Focal Receptor',
      receptorWorldPos,
      null // Accepts white or dispersed solar rays
    );
    if (this._opticalSimulation) {
      this._opticalSimulation.registerComponent(this._meridianReceptor);
    }

    this._meridianReceptorMesh = new THREE.Group();
    this._meridianReceptorMesh.position.copy(receptorLocalPos);
    e06Group.add(this._meridianReceptorMesh);

    // Golden Focal Crystal Sphere
    const crystalGeo = new THREE.SphereGeometry(1.2, 24, 24);
    const crystalMesh = new THREE.Mesh(crystalGeo, focalCrystalMat);
    this._meridianReceptorMesh.add(crystalMesh);

    // Outer Sundial Calibration Ring
    const dialRingGeo = new THREE.TorusGeometry(2.4, 0.1, 8, 32);
    const dialRingMesh = new THREE.Mesh(dialRingGeo, brassMat);
    dialRingMesh.rotation.x = Math.PI / 2;
    this._meridianReceptorMesh.add(dialRingMesh);

    const { body: recBody } = this._physics.createStaticBox(
      receptorWorldPos,
      new THREE.Vector3(1.4, 1.4, 1.4),
      this._meridianReceptorMesh,
      this._meridianReceptor
    );
    this._physicsBodies.push(recBody);

    // Radiating Power Conduits
    for (let c = 0; c < 4; c++) {
      const angle = (c * Math.PI) / 2;
      const conduitGeo = new THREE.BoxGeometry(0.2, 0.05, 10.0);
      const conduitMat = new THREE.MeshStandardMaterial({
        color: 0xfbbf24,
        emissive: 0xd97706,
        emissiveIntensity: 1.0,
      });
      const conduit = new THREE.Mesh(conduitGeo, conduitMat);
      conduit.position.set(Math.cos(angle) * 5.0, -1.2, -65.0 + Math.sin(angle) * 5.0);
      conduit.rotation.y = angle;
      e06Group.add(conduit);
      this._meridianConduits.push(conduit);
    }

    // Receptor Activation Callback -> Solves Regional Puzzle
    this._meridianReceptor.onActivated = () => {
      this._isMeridianReceptorEnergized = true;
      focalCrystalMat.emissiveIntensity = 5.0;
      for (const conduit of this._meridianConduits) {
        (conduit.material as THREE.MeshStandardMaterial).emissiveIntensity = 4.0;
      }

      if (this._puzzleNetwork) {
        this._puzzleNetwork.solvePuzzle('PUZZLE_GLASS_DESERT_MIRAGE');
      }
      console.info('[GlassDesertExpansion] Burning Meridian Receptor energized! Mirage Array Solved.');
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
    const base = new THREE.Mesh(baseGeo, new THREE.MeshStandardMaterial({ color: 0x334155 }));
    base.position.y = -0.4;
    group.add(base);

    const sensorGeo = new THREE.SphereGeometry(0.35, 16, 16);
    const sensorMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 1.2,
    });
    const sensor = new THREE.Mesh(sensorGeo, sensorMat);
    group.add(sensor);

    return group;
  }

  // =========================================================================
  // UPDATE & CLEANUP
  // =========================================================================

  public update(deltaTime: number): void {
    this._thermalTimer += deltaTime;

    // Thermal shimmer pulsation on mirage quartz materials
    for (const mat of this._thermalShimmerMaterials) {
      mat.emissiveIntensity = 0.8 + Math.sin(this._thermalTimer * 3.0) * 0.3;
    }
  }

  public dispose(): void {
    this._mirrorSeaReflector?.dispose();
    if (this._opticalSimulation) {
      if (this._cathedralSource) {
        this._opticalSimulation.unregisterComponent(this._cathedralSource.id);
      }
      for (const m of this._cathedralMirrors) {
        this._opticalSimulation.unregisterComponent(m.id);
      }
      if (this._cathedralReceiver) {
        this._opticalSimulation.unregisterComponent(this._cathedralReceiver.id);
      }
      for (const m of this._meridianMirrors) {
        this._opticalSimulation.unregisterComponent(m.id);
      }
      if (this._meridianReceptor) {
        this._opticalSimulation.unregisterComponent(this._meridianReceptor.id);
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
