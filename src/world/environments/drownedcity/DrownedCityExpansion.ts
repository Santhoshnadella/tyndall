/**
 * TYNDALL — DrownedCityExpansion
 * Comprehensive World & Campaign Expansion for Realm 03: The Drowned City
 *
 * Implements the full scope of Regions:
 *  - Region E07: The Sunken District (Submerged Basalt Plaza, Aqueduct Crouch Tunnel, Portals)
 *  - Region E08: The Blue Cathedral (Submerged Altar Dome, Blue Laser Source, 3-Mirror Circuit, Trench Floodgate)
 *  - Region E09: The Abyssal Observatory (Deep Trench Canyon, Coral Spires, Hydrodynamic Receptor, Puzzle Solve)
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

export interface DrownedCityExpansionStatus {
  sunkenPlazaActive: boolean;
  aqueductTunnelAccessible: boolean;
  blueCathedralActive: boolean;
  cathedralBatteryEnergized: boolean;
  abyssalFiltersActive: boolean;
  abyssalReceptorEnergized: boolean;
}

export class DrownedCityExpansion {
  private _scene: THREE.Scene;
  private _physics: PhysicsWorld;
  private _opticalSimulation: OpticalSimulationManager | null;
  private _puzzleNetwork: RegionalPuzzleNetwork | null;

  // Root Group centered at South Biome (0, -15.0, 256.0)
  private _group: THREE.Group;
  public readonly worldCenter = new THREE.Vector3(0.0, -15.0, 256.0);

  // Region E07: The Sunken District
  private _basaltPlazaMesh: THREE.Mesh | null = null;
  private _aqueductTunnelMesh: THREE.Group | null = null;
  private _sunkenPortals: THREE.Mesh[] = [];

  // Region E08: The Blue Cathedral
  private _cathedralDomeMesh: THREE.Mesh | null = null;
  private _cathedralSource: OpticalLightSource | null = null;
  private _cathedralMirrors: OpticalMirror[] = [];
  private _cathedralMirrorMeshes: THREE.Group[] = [];
  private _cathedralReceiver: OpticalReceiver | null = null;
  private _cathedralReceiverMesh: THREE.Group | null = null;
  private _cathedralFloodgate: THREE.Mesh | null = null;
  private _isFloodgateOpen: boolean = false;
  private _uvPhotonicBridge: THREE.Mesh | null = null;

  // Region E09: The Abyssal Observatory
  private _abyssalFilters: OpticalPrism[] = [];
  private _abyssalFilterMeshes: THREE.Group[] = [];
  private _abyssalReceptor: OpticalReceiver | null = null;
  private _abyssalReceptorMesh: THREE.Group | null = null;
  private _abyssalRings: THREE.Mesh[] = [];
  private _abyssalCoralConduits: THREE.Mesh[] = [];
  private _isAbyssalReceptorEnergized: boolean = false;

  // Tracked Physics Rigid Bodies for cleanup
  private _physicsBodies: RAPIER.RigidBody[] = [];

  // Animation Timers
  private _bioluminescenceTimer: number = 0;
  private _bioluminescentMaterials: THREE.MeshPhysicalMaterial[] = [];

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
    this._group.name = 'DrownedCityExpansionRoot';
    this._group.position.copy(this.worldCenter);
    this._scene.add(this._group);

    this._buildRegionE07_SunkenDistrict();
    this._buildRegionE08_BlueCathedral();
    this._buildRegionE09_AbyssalObservatory();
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

  public get abyssalReceptor(): OpticalReceiver | null {
    return this._abyssalReceptor;
  }

  public get isFloodgateOpen(): boolean {
    return this._isFloodgateOpen;
  }

  public get isAbyssalReceptorEnergized(): boolean {
    return this._isAbyssalReceptorEnergized;
  }

  public getStatus(): DrownedCityExpansionStatus {
    return {
      sunkenPlazaActive: this._basaltPlazaMesh !== null,
      aqueductTunnelAccessible: this._aqueductTunnelMesh !== null,
      blueCathedralActive: this._cathedralDomeMesh !== null,
      cathedralBatteryEnergized: this._cathedralReceiver?.isActivated ?? false,
      abyssalFiltersActive: this._abyssalFilters.length === 3,
      abyssalReceptorEnergized: this._isAbyssalReceptorEnergized,
    };
  }

  // =========================================================================
  // REGION E07: THE SUNKEN DISTRICT
  // =========================================================================

  private _buildRegionE07_SunkenDistrict(): void {
    const e07Group = new THREE.Group();
    e07Group.name = 'Region_E07_TheSunkenDistrict';
    this._group.add(e07Group);

    const stonePBR = ProceduralPBRGenerator.createPBRSet('STONE', 256, 8);
    const basaltMat = new THREE.MeshStandardMaterial({
      map: stonePBR.map,
      normalMap: stonePBR.normalMap,
      normalScale: new THREE.Vector2(1.2, 1.2),
      roughnessMap: stonePBR.roughnessMap,
      color: 0x334155,
      roughness: 0.72,
      metalness: 0.18,
    });

    const algaeMat = new THREE.MeshStandardMaterial({
      color: 0x047857,
      roughness: 0.9,
    });

    // 1. Submerged Basalt Plaza Floor
    const plazaHalf = new THREE.Vector3(30.0, 0.4, 30.0);
    this._basaltPlazaMesh = new THREE.Mesh(
      new THREE.BoxGeometry(plazaHalf.x * 2, plazaHalf.y * 2, plazaHalf.z * 2),
      basaltMat
    );
    this._basaltPlazaMesh.position.set(0, -0.4, 0);
    this._basaltPlazaMesh.receiveShadow = true;
    e07Group.add(this._basaltPlazaMesh);

    const { body: plazaBody } = this._physics.createStaticBox(
      this.worldCenter.clone().add(this._basaltPlazaMesh.position),
      plazaHalf,
      this._basaltPlazaMesh
    );
    this._physicsBodies.push(plazaBody);

    // 2. Monolithic Portals
    const portalOffsets: [number, number][] = [
      [-15.0, -10.0],
      [15.0, -10.0],
      [0.0, -24.0],
    ];

    for (const [px, pz] of portalOffsets) {
      const arch = new THREE.Mesh(new THREE.BoxGeometry(2.0, 10.0, 2.0), basaltMat);
      arch.position.set(px, 5.0, pz);
      arch.castShadow = true;
      e07Group.add(arch);
      this._sunkenPortals.push(arch);

      const worldPos = this.worldCenter.clone().add(arch.position);
      const { body: aBody } = this._physics.createStaticBox(
        worldPos,
        new THREE.Vector3(1.0, 5.0, 1.0),
        arch
      );
      this._physicsBodies.push(aBody);
    }

    // 3. Collapsed Aqueduct Crouch Tunnel (TY_DC_TUNNEL_001)
    // Low clearance underwater passage at (12, 0, -15), length 12m
    this._aqueductTunnelMesh = new THREE.Group();
    this._aqueductTunnelMesh.position.set(12.0, 0.0, -15.0);
    e07Group.add(this._aqueductTunnelMesh);

    const tunnelLength = 12.0;
    const tunnelRadius = 2.2;
    for (let i = 0; i < 6; i++) {
      const zOffset = (i / 5 - 0.5) * tunnelLength;
      const arc = new THREE.Mesh(
        new THREE.TorusGeometry(tunnelRadius, 0.35, 8, 12, Math.PI),
        algaeMat
      );
      arc.position.set(0, 1.1, zOffset);
      arc.rotation.y = Math.PI / 2;
      this._aqueductTunnelMesh.add(arc);
    }

    // Physics Barrier: Overhead blocker with clearance 1.35m
    const overheadPos = this.worldCenter.clone().add(new THREE.Vector3(12.0, 2.15, -15.0));
    const overheadHalf = new THREE.Vector3(1.8, 0.8, tunnelLength * 0.5);
    const { body: overheadBody } = this._physics.createStaticBox(overheadPos, overheadHalf);
    this._physicsBodies.push(overheadBody);

    // Left and Right walls
    const leftWallPos = this.worldCenter.clone().add(new THREE.Vector3(12.0 - 1.8, 1.2, -15.0));
    const rightWallPos = this.worldCenter.clone().add(new THREE.Vector3(12.0 + 1.8, 1.2, -15.0));
    const wallHalf = new THREE.Vector3(0.3, 1.2, tunnelLength * 0.5);
    const { body: lwBody } = this._physics.createStaticBox(leftWallPos, wallHalf);
    const { body: rwBody } = this._physics.createStaticBox(rightWallPos, wallHalf);
    this._physicsBodies.push(lwBody, rwBody);
  }

  // =========================================================================
  // REGION E08: THE BLUE CATHEDRAL
  // =========================================================================

  private _buildRegionE08_BlueCathedral(): void {
    const e08Group = new THREE.Group();
    e08Group.name = 'Region_E08_TheBlueCathedral';
    this._group.add(e08Group);

    const basaltMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.8,
      metalness: 0.3,
    });

    const bronzeMat = new THREE.MeshStandardMaterial({
      color: 0xcd7f32,
      metalness: 0.85,
      roughness: 0.2,
    });

    const mirrorGlassMat = new THREE.MeshStandardMaterial({
      color: 0xe0f2fe,
      metalness: 0.98,
      roughness: 0.02,
    });

    const bioluminescentBlueMat = new THREE.MeshPhysicalMaterial({
      color: 0x0284c7,
      emissive: 0x0369a1,
      emissiveIntensity: 1.5,
      roughness: 0.1,
      metalness: 0.2,
      transmission: 0.75,
      ior: 1.52,
    });
    this._bioluminescentMaterials.push(bioluminescentBlueMat);

    // 1. Submerged Altar Dome (Diameter 16m)
    const domeGeo = new THREE.SphereGeometry(8.0, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.5);
    this._cathedralDomeMesh = new THREE.Mesh(domeGeo, bioluminescentBlueMat);
    this._cathedralDomeMesh.position.set(0, 0, 0);
    e08Group.add(this._cathedralDomeMesh);

    // 2. Blue Light Pylon Source at Center Altar
    const altarPos = new THREE.Vector3(0.0, 0.8, 0.0);
    const worldAltarPos = this.worldCenter.clone().add(altarPos);
    const altarMesh = new THREE.Mesh(new THREE.CylinderGeometry(1.4, 1.8, 1.6, 8), basaltMat);
    altarMesh.position.copy(altarPos);
    e08Group.add(altarMesh);

    const { body: altarBody } = this._physics.createStaticBox(
      worldAltarPos,
      new THREE.Vector3(1.6, 0.8, 1.6),
      altarMesh
    );
    this._physicsBodies.push(altarBody);

    this._cathedralSource = new OpticalLightSource(
      'DC_CATH_SOURCE_01',
      'Blue Cathedral Central Emitter',
      worldAltarPos.clone().add(new THREE.Vector3(0, 1.0, 0)),
      new THREE.Vector3(1, 0, 0), // Emitting along +X
      SpectralChannel.BLUE,
      1.0
    );
    if (this._opticalSimulation) {
      this._opticalSimulation.registerComponent(this._cathedralSource);
    }

    // 3. Submerged Amphora Mirrors (3 Mirrors)
    const mirrorCoords: [number, number, number, string, string][] = [
      [8.0, 1.8, 0.0, 'DC_CATH_MIRROR_01', 'Cathedral East Mirror'],
      [8.0, 1.8, -10.0, 'DC_CATH_MIRROR_02', 'Cathedral North Mirror'],
      [-6.0, 1.8, -10.0, 'DC_CATH_MIRROR_03', 'Cathedral West Mirror'],
    ];

    for (let m = 0; m < mirrorCoords.length; m++) {
      const [mx, my, mz, id, name] = mirrorCoords[m];
      const localPos = new THREE.Vector3(mx, my, mz);
      const worldPos = this.worldCenter.clone().add(localPos);

      const mirror = new OpticalMirror(id, name, worldPos, new THREE.Vector3(0, 0, 1));
      this._cathedralMirrors.push(mirror);

      if (this._opticalSimulation) {
        this._opticalSimulation.registerComponent(mirror);
      }

      const mirrorAssembly = this._createMirrorAssembly(localPos, bronzeMat, mirrorGlassMat);
      e08Group.add(mirrorAssembly);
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

    // 4. Cathedral Altar Battery Receiver
    const recLocalPos = new THREE.Vector3(-6.0, 1.8, 0.0);
    const recWorldPos = this.worldCenter.clone().add(recLocalPos);

    this._cathedralReceiver = new OpticalReceiver(
      'DC_CATH_RECEIVER_01',
      'Cathedral Altar Battery',
      recWorldPos,
      SpectralChannel.BLUE
    );
    if (this._opticalSimulation) {
      this._opticalSimulation.registerComponent(this._cathedralReceiver);
    }

    this._cathedralReceiverMesh = this._createReceiverAssembly(recLocalPos);
    e08Group.add(this._cathedralReceiverMesh);

    const { body: recBody } = this._physics.createStaticBox(
      recWorldPos,
      new THREE.Vector3(0.8, 1.0, 0.8),
      this._cathedralReceiverMesh,
      this._cathedralReceiver
    );
    this._physicsBodies.push(recBody);

    // 5. Heavy Basalt Floodgate leading to the Abyssal Trench
    const gateLocalPos = new THREE.Vector3(0.0, 2.5, 18.0);
    const gateGeo = new THREE.BoxGeometry(6.0, 5.0, 0.8);
    this._cathedralFloodgate = new THREE.Mesh(gateGeo, basaltMat);
    this._cathedralFloodgate.position.copy(gateLocalPos);
    e08Group.add(this._cathedralFloodgate);

    const worldGatePos = this.worldCenter.clone().add(gateLocalPos);
    const { body: gateBody } = this._physics.createStaticBox(
      worldGatePos,
      new THREE.Vector3(3.0, 2.5, 0.4),
      this._cathedralFloodgate
    );
    this._physicsBodies.push(gateBody);

    this._cathedralReceiver.onActivated = () => {
      this._isFloodgateOpen = true;
      if (this._cathedralFloodgate) {
        this._cathedralFloodgate.position.y = -3.0; // Lower floodgate
      }
      console.info('[DrownedCityExpansion] Cathedral Altar Battery activated! Floodgate lowered.');
    };

    // UV Photonic Bridge
    const uvBridgeLocalPos = new THREE.Vector3(0.0, 0.2, 9.0);
    const uvBridgeHalf = new THREE.Vector3(2.0, 0.2, 9.0);
    this._uvPhotonicBridge = new THREE.Mesh(
      new THREE.BoxGeometry(uvBridgeHalf.x * 2, uvBridgeHalf.y * 2, uvBridgeHalf.z * 2),
      bioluminescentBlueMat
    );
    this._uvPhotonicBridge.position.copy(uvBridgeLocalPos);
    e08Group.add(this._uvPhotonicBridge);

    const worldUvBridgePos = this.worldCenter.clone().add(uvBridgeLocalPos);
    const { body: uvbBody } = this._physics.createStaticBox(worldUvBridgePos, uvBridgeHalf, this._uvPhotonicBridge);
    this._physicsBodies.push(uvbBody);
  }

  // =========================================================================
  // REGION E09: THE ABYSSAL OBSERVATORY
  // =========================================================================

  private _buildRegionE09_AbyssalObservatory(): void {
    const e09Group = new THREE.Group();
    e09Group.name = 'Region_E09_TheAbyssalObservatory';
    this._group.add(e09Group);

    const basaltMat = new THREE.MeshStandardMaterial({
      color: 0x020617,
      roughness: 0.95,
      metalness: 0.1,
    });

    const bronzeMountMat = new THREE.MeshStandardMaterial({
      color: 0xcd7f32,
      metalness: 0.85,
      roughness: 0.25,
    });

    const abyssCrystalMat = new THREE.MeshPhysicalMaterial({
      color: 0x06b6d4,
      emissive: 0x0891b2,
      emissiveIntensity: 2.2,
      roughness: 0.05,
      metalness: 0.1,
      transmission: 0.8,
      ior: 1.6,
    });
    this._bioluminescentMaterials.push(abyssCrystalMat);

    // 1. Abyssal Trench Basin Floor at y: -8.0 local (elevation -23m)
    const trenchFloorHalf = new THREE.Vector3(25.0, 0.4, 25.0);
    const trenchLocalPos = new THREE.Vector3(0.0, -8.0, 50.0);
    const trenchFloor = new THREE.Mesh(
      new THREE.BoxGeometry(trenchFloorHalf.x * 2, trenchFloorHalf.y * 2, trenchFloorHalf.z * 2),
      basaltMat
    );
    trenchFloor.position.copy(trenchLocalPos);
    trenchFloor.receiveShadow = true;
    e09Group.add(trenchFloor);

    const worldTrenchPos = this.worldCenter.clone().add(trenchLocalPos);
    const { body: tBody } = this._physics.createStaticBox(worldTrenchPos, trenchFloorHalf, trenchFloor);
    this._physicsBodies.push(tBody);

    // 2. Three Optical Filter Prisms (Separating Blue and UV channels)
    const filterCoords: [number, number, number, string, string][] = [
      [-8.0, -6.5, 42.0, 'DC_OBS_FILTER_01', 'Abyssal Blue Filter Prism'],
      [8.0, -6.5, 42.0, 'DC_OBS_FILTER_02', 'Abyssal UV Filter Prism'],
      [0.0, -6.5, 34.0, 'DC_OBS_FILTER_03', 'Abyssal Central Filter Prism'],
    ];

    for (let f = 0; f < filterCoords.length; f++) {
      const [fx, fy, fz, id, name] = filterCoords[f];
      const localPos = new THREE.Vector3(fx, fy, fz);
      const worldPos = this.worldCenter.clone().add(localPos);

      const filter = new OpticalPrism(id, name, worldPos, new THREE.Vector3(0, 0, 1));
      this._abyssalFilters.push(filter);

      if (this._opticalSimulation) {
        this._opticalSimulation.registerComponent(filter);
      }

      const filterMesh = this._createFilterAssembly(localPos, bronzeMountMat);
      e09Group.add(filterMesh);
      this._abyssalFilterMeshes.push(filterMesh);

      const { body: fBody } = this._physics.createStaticBox(
        worldPos,
        new THREE.Vector3(0.5, 0.6, 0.5),
        filterMesh,
        filter
      );
      this._physicsBodies.push(fBody);
    }

    // 3. The Abyssal Nexus Receptor (Hydrodynamic Focal Core)
    const receptorLocalPos = new THREE.Vector3(0.0, -5.5, 60.0);
    const receptorWorldPos = this.worldCenter.clone().add(receptorLocalPos);

    this._abyssalReceptor = new OpticalReceiver(
      'DC_ABYSSAL_RECEPTOR',
      'The Abyssal Nexus Receptor',
      receptorWorldPos,
      null // Accepts coherent blue or UV rays
    );
    if (this._opticalSimulation) {
      this._opticalSimulation.registerComponent(this._abyssalReceptor);
    }

    this._abyssalReceptorMesh = new THREE.Group();
    this._abyssalReceptorMesh.position.copy(receptorLocalPos);
    e09Group.add(this._abyssalReceptorMesh);

    // Central Glowing Crystal Core
    const coreGeo = new THREE.IcosahedronGeometry(1.3, 0);
    const coreMesh = new THREE.Mesh(coreGeo, abyssCrystalMat);
    this._abyssalReceptorMesh.add(coreMesh);

    // Rotating Hydrodynamic Rings
    const ringRadii = [2.0, 2.8];
    for (let r = 0; r < ringRadii.length; r++) {
      const ringGeo = new THREE.TorusGeometry(ringRadii[r], 0.08, 8, 32);
      const ringMesh = new THREE.Mesh(ringGeo, bronzeMountMat);
      ringMesh.rotation.x = (r * Math.PI) / 3;
      this._abyssalReceptorMesh.add(ringMesh);
      this._abyssalRings.push(ringMesh);
    }

    const { body: recBody } = this._physics.createStaticBox(
      receptorWorldPos,
      new THREE.Vector3(1.4, 1.4, 1.4),
      this._abyssalReceptorMesh,
      this._abyssalReceptor
    );
    this._physicsBodies.push(recBody);

    // Bioluminescent Coral Conduits radiating from the Nexus
    for (let c = 0; c < 4; c++) {
      const angle = (c * Math.PI) / 2;
      const conduitGeo = new THREE.CylinderGeometry(0.08, 0.08, 10.0, 8);
      const conduitMat = new THREE.MeshStandardMaterial({
        color: 0x06b6d4,
        emissive: 0x0891b2,
        emissiveIntensity: 1.0,
      });
      const conduit = new THREE.Mesh(conduitGeo, conduitMat);
      conduit.position.set(Math.cos(angle) * 5.0, 0, Math.sin(angle) * 5.0);
      conduit.rotation.z = Math.PI / 2;
      conduit.rotation.y = angle;
      this._abyssalReceptorMesh.add(conduit);
      this._abyssalCoralConduits.push(conduit);
    }

    // Receptor Activation Callback -> Solves Regional Puzzle
    this._abyssalReceptor.onActivated = () => {
      this._isAbyssalReceptorEnergized = true;
      abyssCrystalMat.emissiveIntensity = 5.0;
      for (const conduit of this._abyssalCoralConduits) {
        (conduit.material as THREE.MeshStandardMaterial).emissiveIntensity = 4.0;
      }

      if (this._puzzleNetwork) {
        this._puzzleNetwork.solvePuzzle('PUZZLE_DROWNED_CITY_ALTAR');
      }
      console.info('[DrownedCityExpansion] Abyssal Nexus Receptor fully charged! Regional Grid Online.');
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
    const base = new THREE.Mesh(baseGeo, new THREE.MeshStandardMaterial({ color: 0x0f172a }));
    base.position.y = -0.4;
    group.add(base);

    const sensorGeo = new THREE.SphereGeometry(0.35, 16, 16);
    const sensorMat = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      emissive: 0x0369a1,
      emissiveIntensity: 1.2,
    });
    const sensor = new THREE.Mesh(sensorGeo, sensorMat);
    group.add(sensor);

    return group;
  }

  private _createFilterAssembly(localPos: THREE.Vector3, mountMat: THREE.Material): THREE.Group {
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
      color: 0x38bdf8,
      transmission: 0.9,
      roughness: 0.05,
      ior: 1.54,
    });
    const prismMesh = new THREE.Mesh(prismGeo, prismMat);
    group.add(prismMesh);

    return group;
  }

  // =========================================================================
  // UPDATE & CLEANUP
  // =========================================================================

  public update(deltaTime: number): void {
    this._bioluminescenceTimer += deltaTime;

    // Bioluminescent pulsation
    for (const mat of this._bioluminescentMaterials) {
      mat.emissiveIntensity = 1.2 + Math.sin(this._bioluminescenceTimer * 2.0) * 0.4;
    }

    // Slowly rotate hydrodynamic rings
    for (let r = 0; r < this._abyssalRings.length; r++) {
      const ring = this._abyssalRings[r];
      const speed = 0.25 * (r % 2 === 0 ? 1 : -1);
      ring.rotation.z += speed * deltaTime;
    }
  }

  public dispose(): void {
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
      for (const f of this._abyssalFilters) {
        this._opticalSimulation.unregisterComponent(f.id);
      }
      if (this._abyssalReceptor) {
        this._opticalSimulation.unregisterComponent(this._abyssalReceptor.id);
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
