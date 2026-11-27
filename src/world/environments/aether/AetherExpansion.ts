/**
 * TYNDALL — Realm 05: The Aether Expansion Module
 * Implements Regions E13 (The Floating Meridian), E14 (The Infinite Observatory),
 * and E15 (The Last Spectrum) at high altitude coordinates centered at (0.0, 50.0, -256.0).
 */

import * as THREE from 'three';
import RAPIER from '@dimforge/rapier3d-compat';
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

export interface AetherExpansionStatus {
  meridianArchipelagoActive: boolean;
  cloudTunnelAccessible: boolean;
  observatoryOrreryActive: boolean;
  observatoryGateOpen: boolean;
  lastSpectrumPrismsActive: boolean;
  apexSpectrumSynthesized: boolean;
}

export class AetherExpansion {
  private readonly _scene: THREE.Scene;
  private readonly _physicsWorld: PhysicsWorld;
  private readonly _opticalSimulation: OpticalSimulationManager | null;
  private readonly _puzzleNetwork: RegionalPuzzleNetwork | null;
  private readonly _group: THREE.Group;

  public readonly worldCenter = new THREE.Vector3(0.0, 50.0, -256.0);

  // Tracked colliders for cleanup
  private readonly _rigidBodies: RAPIER.RigidBody[] = [];

  // Orrery visual rings
  private _orreryRing1: THREE.Mesh | null = null;
  private _orreryRing2: THREE.Mesh | null = null;
  private _orreryRing3: THREE.Mesh | null = null;

  // Celestial Gate
  private _celestialGateGroup: THREE.Group | null = null;
  private _celestialGateBody: RAPIER.RigidBody | null = null;
  private _isCelestialGateOpen: boolean = false;

  // Optical Interactive Components
  private _celestialSource: OpticalLightSource | null = null;
  private readonly _observatoryMirrors: OpticalMirror[] = [];
  private readonly _observatoryMirrorMeshes: THREE.Group[] = [];
  private readonly _synthesisPrisms: OpticalPrism[] = [];
  private readonly _synthesisPrismMeshes: THREE.Group[] = [];
  private _apexReceiver: OpticalReceiver | null = null;
  private _apexReceiverMesh: THREE.Group | null = null;

  // Status flags
  private _isApexPuzzleSolved: boolean = false;

  constructor(
    scene: THREE.Scene,
    physicsWorld: PhysicsWorld,
    _assetLoader?: AssetLoader,
    opticalSimulation: OpticalSimulationManager | null = null,
    puzzleNetwork: RegionalPuzzleNetwork | null = null
  ) {
    this._scene = scene;
    this._physicsWorld = physicsWorld;
    this._opticalSimulation = opticalSimulation;
    this._puzzleNetwork = puzzleNetwork;

    this._group = new THREE.Group();
    this._group.name = 'Realm05_Aether_Expansion';
    this._group.position.copy(this.worldCenter);
    this._scene.add(this._group);

    this._buildRegionE13_FloatingMeridian();
    this._buildRegionE14_InfiniteObservatory();
    this._buildRegionE15_LastSpectrum();
  }

  /**
   * Region E13: The Floating Meridian
   * Levitating crystalline sky-islands, photonic bridge, and cloud-root crawlway.
   */
  private _buildRegionE13_FloatingMeridian(): void {
    const e13Group = new THREE.Group();
    e13Group.name = 'Region_E13_FloatingMeridian';
    this._group.add(e13Group);

    // Crystalline Marble Material with PBR relief
    const marblePBR = ProceduralPBRGenerator.createPBRSet('MARBLE', 256, 4);
    const marbleMat = new THREE.MeshStandardMaterial({
      map: marblePBR.map,
      normalMap: marblePBR.normalMap,
      normalScale: new THREE.Vector2(0.85, 0.85),
      roughnessMap: marblePBR.roughnessMap,
      color: 0xF8FAFC,
      roughness: 0.2,
      metalness: 0.08,
    });

    // Primary Arrival Sky-Island relative to worldCenter (0, -2.0, +116.0) -> World (0, 48.0, -140.0)
    const islandGeo = new THREE.CylinderGeometry(14, 8, 3, 8);
    const islandMesh = new THREE.Mesh(islandGeo, marbleMat);
    islandMesh.position.set(0, -2.0, 116.0);
    islandMesh.castShadow = true;
    islandMesh.receiveShadow = true;
    e13Group.add(islandMesh);

    // Static physics collider for arrival island deck
    const { body: islandBody } = this._physicsWorld.createStaticBox(
      this.worldCenter.clone().add(islandMesh.position),
      new THREE.Vector3(12.0, 1.5, 12.0),
      islandMesh
    );
    this._rigidBodies.push(islandBody);

    // Levitating Spore Clusters (Vegetation/Atmosphere)
    const sporeMat = new THREE.MeshStandardMaterial({
      color: 0xA855F7,
      emissive: 0x7E22CE,
      emissiveIntensity: 0.8,
      roughness: 0.3,
    });
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      const sporeMesh = new THREE.Mesh(new THREE.DodecahedronGeometry(0.5, 1), sporeMat);
      sporeMesh.position.set(Math.cos(angle) * 11, -0.5 + (i % 2) * 0.4, 116.0 + Math.sin(angle) * 11);
      e13Group.add(sporeMesh);
    }

    // Cloud-Root Crawlway Tunnel (Low-clearance 1.2m ceiling)
    // Relative to worldCenter: (0, -1.5, +86.0) -> World (0, 48.5, -170.0)
    const crawlFloorGeo = new THREE.BoxGeometry(4.0, 0.4, 20.0);
    const crawlFloorMesh = new THREE.Mesh(crawlFloorGeo, marbleMat);
    crawlFloorMesh.position.set(0, -1.5, 86.0);
    e13Group.add(crawlFloorMesh);

    const { body: crawlFloorBody } = this._physicsWorld.createStaticBox(
      this.worldCenter.clone().add(crawlFloorMesh.position),
      new THREE.Vector3(2.0, 0.2, 10.0),
      crawlFloorMesh
    );
    this._rigidBodies.push(crawlFloorBody);

    // Low ceiling collider at relative Y = -0.1 (World Y = 49.9)
    const ceilingGeo = new THREE.BoxGeometry(4.0, 0.4, 20.0);
    const ceilingMat = new THREE.MeshStandardMaterial({
      color: 0xE2E8F0,
      roughness: 0.2,
    });
    const ceilingMesh = new THREE.Mesh(ceilingGeo, ceilingMat);
    ceilingMesh.position.set(0, -0.1, 86.0);
    e13Group.add(ceilingMesh);

    const { body: ceilingBody } = this._physicsWorld.createStaticBox(
      this.worldCenter.clone().add(ceilingMesh.position),
      new THREE.Vector3(2.0, 0.2, 10.0),
      ceilingMesh
    );
    this._rigidBodies.push(ceilingBody);

    // Suspended Photonic Ribbon Bridge connecting E13 to E14 (World Z: -180 to -220, relative Z: +56.0)
    const bridgeGeo = new THREE.BoxGeometry(4.0, 0.3, 40.0);
    const bridgeMat = new THREE.MeshStandardMaterial({
      color: 0x38BDF8,
      emissive: 0x0284C7,
      emissiveIntensity: 0.6,
      transparent: true,
      opacity: 0.85,
    });
    const bridgeMesh = new THREE.Mesh(bridgeGeo, bridgeMat);
    bridgeMesh.position.set(0, -1.0, 56.0);
    e13Group.add(bridgeMesh);

    const { body: bridgeBody } = this._physicsWorld.createStaticBox(
      this.worldCenter.clone().add(bridgeMesh.position),
      new THREE.Vector3(2.0, 0.15, 20.0),
      bridgeMesh
    );
    this._rigidBodies.push(bridgeBody);
  }

  /**
   * Region E14: The Infinite Observatory
   * Concentric rotating celestial orrery rings, 4 gimbal optical mirrors,
   * celestial laser pylon, and Celestial Gate.
   */
  private _buildRegionE14_InfiniteObservatory(): void {
    const e14Group = new THREE.Group();
    e14Group.name = 'Region_E14_InfiniteObservatory';
    this._group.add(e14Group);

    // Main Observatory Concourse Deck at World (0, 49.5, -256.0) -> relative (0, -0.5, 0)
    const concourseGeo = new THREE.CylinderGeometry(20, 16, 1.0, 8);
    const concourseMat = new THREE.MeshStandardMaterial({
      color: 0xF1F5F9,
      roughness: 0.12,
      metalness: 0.08,
    });
    const concourseMesh = new THREE.Mesh(concourseGeo, concourseMat);
    concourseMesh.position.set(0, -0.5, 0);
    concourseMesh.receiveShadow = true;
    e14Group.add(concourseMesh);

    const { body: concourseBody } = this._physicsWorld.createStaticBox(
      this.worldCenter.clone().add(concourseMesh.position),
      new THREE.Vector3(18.0, 0.5, 18.0),
      concourseMesh
    );
    this._rigidBodies.push(concourseBody);

    // Concentric Rotating Orrery Rings (Kinetic Visuals) at relative (0, +6.0, 0)
    const orreryBrassMat = new THREE.MeshStandardMaterial({
      color: 0xD97706,
      roughness: 0.25,
      metalness: 0.95,
    });

    this._orreryRing1 = new THREE.Mesh(new THREE.TorusGeometry(12, 0.4, 16, 64), orreryBrassMat);
    this._orreryRing1.position.set(0, 6.0, 0);
    e14Group.add(this._orreryRing1);

    this._orreryRing2 = new THREE.Mesh(new THREE.TorusGeometry(8.5, 0.35, 16, 64), orreryBrassMat);
    this._orreryRing2.position.set(0, 6.0, 0);
    e14Group.add(this._orreryRing2);

    this._orreryRing3 = new THREE.Mesh(new THREE.TorusGeometry(5.0, 0.3, 16, 64), orreryBrassMat);
    this._orreryRing3.position.set(0, 6.0, 0);
    e14Group.add(this._orreryRing3);

    // Central Celestial Laser Pylon at relative (0, 2.0, 0) -> World (0, 52.0, -256.0)
    const pylonGeo = new THREE.CylinderGeometry(0.8, 1.2, 4.0, 16);
    const pylonMat = new THREE.MeshStandardMaterial({
      color: 0x0F172A,
      roughness: 0.2,
      metalness: 0.8,
    });
    const pylonMesh = new THREE.Mesh(pylonGeo, pylonMat);
    pylonMesh.position.set(0, 2.0, 0);
    e14Group.add(pylonMesh);

    const { body: pylonBody } = this._physicsWorld.createStaticBox(
      this.worldCenter.clone().add(pylonMesh.position),
      new THREE.Vector3(0.8, 2.0, 0.8),
      pylonMesh
    );
    this._rigidBodies.push(pylonBody);

    // Laser Source at Pylon apex
    this._celestialSource = new OpticalLightSource(
      'AE_CELESTIAL_SOURCE_01',
      'Celestial Zenith Laser Pylon',
      this.worldCenter.clone().add(new THREE.Vector3(0, 3.5, 0)),
      new THREE.Vector3(0, 0, 1),
      SpectralChannel.WHITE,
      1.0
    );
    if (this._opticalSimulation) {
      this._opticalSimulation.registerComponent(this._celestialSource);
    }

    // 4 Cardinal Gimbal Optical Mirrors
    const mirrorCoords = [
      { id: 'AE_MIRROR_SOUTH', name: 'Observatory Gimbal Mirror South', relPos: new THREE.Vector3(0, 1.0, 12.0) },
      { id: 'AE_MIRROR_EAST', name: 'Observatory Gimbal Mirror East', relPos: new THREE.Vector3(12.0, 1.0, 0) },
      { id: 'AE_MIRROR_NORTH', name: 'Observatory Gimbal Mirror North', relPos: new THREE.Vector3(0, 1.0, -12.0) },
      { id: 'AE_MIRROR_WEST', name: 'Observatory Gimbal Mirror West', relPos: new THREE.Vector3(-12.0, 1.0, 0) },
    ];

    const mirrorGlassMat = new THREE.MeshStandardMaterial({
      color: 0xE0F2FE,
      roughness: 0.05,
      metalness: 0.95,
    });

    for (let i = 0; i < mirrorCoords.length; i++) {
      const coord = mirrorCoords[i];
      const worldPos = this.worldCenter.clone().add(coord.relPos);
      const mirror = new OpticalMirror(coord.id, coord.name, worldPos, new THREE.Vector3(0, 0, 1));
      this._observatoryMirrors.push(mirror);

      if (this._opticalSimulation) {
        this._opticalSimulation.registerComponent(mirror);
      }

      const mirrorAssembly = new THREE.Group();
      mirrorAssembly.position.copy(coord.relPos);
      const frameMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.4, 1.2, 8), orreryBrassMat);
      const glassMesh = new THREE.Mesh(new THREE.BoxGeometry(1.2, 1.2, 0.1), mirrorGlassMat);
      glassMesh.position.y = 0.8;
      mirrorAssembly.add(frameMesh);
      mirrorAssembly.add(glassMesh);
      e14Group.add(mirrorAssembly);
      this._observatoryMirrorMeshes.push(mirrorAssembly);

      mirror.onAngleChanged = (angle) => {
        mirrorAssembly.rotation.y = -(angle * Math.PI) / 180;
      };

      const { body: mirrorBody } = this._physicsWorld.createStaticBox(
        worldPos,
        new THREE.Vector3(0.6, 1.0, 0.6),
        mirrorAssembly,
        mirror
      );
      this._rigidBodies.push(mirrorBody);
    }

    // Celestial Gate at relative (0, 3.0, -20.0) -> World (0, 53.0, -276.0)
    this._celestialGateGroup = new THREE.Group();
    this._celestialGateGroup.name = 'Celestial_Gate';

    const gateFrameGeo = new THREE.BoxGeometry(8.0, 6.0, 1.0);
    const gateFrameMat = new THREE.MeshStandardMaterial({
      color: 0x38BDF8,
      emissive: 0x0369A1,
      emissiveIntensity: 0.5,
      transparent: true,
      opacity: 0.9,
    });
    const gateFrameMesh = new THREE.Mesh(gateFrameGeo, gateFrameMat);
    gateFrameMesh.position.set(0, 3.0, -20.0);
    this._celestialGateGroup.add(gateFrameMesh);
    e14Group.add(this._celestialGateGroup);

    const { body: gateBody } = this._physicsWorld.createStaticBox(
      this.worldCenter.clone().add(new THREE.Vector3(0, 3.0, -20.0)),
      new THREE.Vector3(4.0, 3.0, 0.5),
      gateFrameMesh
    );
    this._celestialGateBody = gateBody;
    this._rigidBodies.push(gateBody);
  }

  /**
   * Region E15: The Last Spectrum
   * Apex Nexus Dais at Y = 65.0, 3 Spectrum Synthesis Prisms, and Master Apex Receiver.
   */
  private _buildRegionE15_LastSpectrum(): void {
    const e15Group = new THREE.Group();
    e15Group.name = 'Region_E15_LastSpectrum';
    this._group.add(e15Group);

    const marbleMat = new THREE.MeshStandardMaterial({
      color: 0xF8FAFC,
      roughness: 0.1,
      metalness: 0.1,
    });

    const prismMat = new THREE.MeshPhysicalMaterial({
      color: 0xFFFFFF,
      roughness: 0.02,
      transmission: 0.95,
      ior: 1.54,
    });

    // Elevated Apex Dais at relative (0, +14.5, -84.0) -> World (0, 64.5, -340.0)
    const daisGeo = new THREE.CylinderGeometry(16, 12, 2.0, 8);
    const daisMesh = new THREE.Mesh(daisGeo, marbleMat);
    daisMesh.position.set(0, 14.5, -84.0);
    daisMesh.receiveShadow = true;
    e15Group.add(daisMesh);

    const { body: daisBody } = this._physicsWorld.createStaticBox(
      this.worldCenter.clone().add(daisMesh.position),
      new THREE.Vector3(14.0, 1.0, 14.0),
      daisMesh
    );
    this._rigidBodies.push(daisBody);

    // Ascending Photonic Walkway (relative Z: -20 to -70, center at -45.0, relative Y: +7.25 -> World Y: 57.25, Z: -301.0)
    const rampGeo = new THREE.BoxGeometry(4.0, 0.4, 50.0);
    const rampMat = new THREE.MeshStandardMaterial({
      color: 0x38BDF8,
      emissive: 0x0284C7,
      emissiveIntensity: 0.7,
      transparent: true,
      opacity: 0.88,
    });
    const rampMesh = new THREE.Mesh(rampGeo, rampMat);
    rampMesh.position.set(0, 7.25, -45.0);
    rampMesh.rotation.x = Math.atan2(14.5, 50.0); // incline angle
    e15Group.add(rampMesh);

    const { body: rampBody } = this._physicsWorld.createStaticBox(
      this.worldCenter.clone().add(rampMesh.position),
      new THREE.Vector3(2.0, 0.3, 25.0),
      rampMesh
    );
    this._rigidBodies.push(rampBody);

    // 3 Spectrum Synthesis Prisms on Apex Dais
    const prismCoords = [
      { id: 'AE_SYNTH_PRISM_01', name: 'Apex West Synthesis Prism', relPos: new THREE.Vector3(-6.0, 16.2, -80.0) },
      { id: 'AE_SYNTH_PRISM_02', name: 'Apex Center Synthesis Prism', relPos: new THREE.Vector3(0.0, 16.2, -76.0) },
      { id: 'AE_SYNTH_PRISM_03', name: 'Apex East Synthesis Prism', relPos: new THREE.Vector3(6.0, 16.2, -80.0) },
    ];

    for (let i = 0; i < prismCoords.length; i++) {
      const coord = prismCoords[i];
      const worldPos = this.worldCenter.clone().add(coord.relPos);
      const prism = new OpticalPrism(coord.id, coord.name, worldPos, new THREE.Vector3(0, 0, -1));
      this._synthesisPrisms.push(prism);

      if (this._opticalSimulation) {
        this._opticalSimulation.registerComponent(prism);
      }

      const prismAssembly = new THREE.Group();
      prismAssembly.position.copy(coord.relPos);
      const glassMesh = new THREE.Mesh(new THREE.ConeGeometry(0.8, 1.4, 3), prismMat);
      glassMesh.position.y = 0.7;
      prismAssembly.add(glassMesh);
      e15Group.add(prismAssembly);
      this._synthesisPrismMeshes.push(prismAssembly);

      const { body: prismBody } = this._physicsWorld.createStaticBox(
        worldPos,
        new THREE.Vector3(0.6, 0.8, 0.6),
        prismAssembly,
        prism
      );
      this._rigidBodies.push(prismBody);
    }

    // Master Apex Optical Receiver at relative (0.0, +16.5, -92.0) -> World (0.0, 66.5, -348.0)
    const receiverWorldPos = this.worldCenter.clone().add(new THREE.Vector3(0.0, 16.5, -92.0));
    this._apexReceiver = new OpticalReceiver(
      'AE_APEX_RECEIVER',
      'Master Apex Spectrum Receptor',
      receiverWorldPos,
      null
    );
    if (this._opticalSimulation) {
      this._opticalSimulation.registerComponent(this._apexReceiver);
    }

    this._apexReceiverMesh = new THREE.Group();
    this._apexReceiverMesh.position.set(0.0, 16.5, -92.0);
    const receiverCore = new THREE.Mesh(
      new THREE.DodecahedronGeometry(1.2, 1),
      new THREE.MeshStandardMaterial({
        color: 0x38BDF8,
        emissive: 0x0284C7,
        emissiveIntensity: 1.0,
      })
    );
    this._apexReceiverMesh.add(receiverCore);
    e15Group.add(this._apexReceiverMesh);

    const { body: receiverBody } = this._physicsWorld.createStaticBox(
      receiverWorldPos,
      new THREE.Vector3(0.8, 1.0, 0.8),
      this._apexReceiverMesh,
      this._apexReceiver
    );
    this._rigidBodies.push(receiverBody);

    this._apexReceiver.onActivated = () => {
      this._isApexPuzzleSolved = true;
      if (this._puzzleNetwork) {
        this._puzzleNetwork.solvePuzzle('PUZZLE_AETHER_SPECTRUM');
      }
      console.info('[AetherExpansion] PUZZLE_AETHER_SPECTRUM SOLVED! The Apex Spectrum is synthesized.');
    };
  }

  /**
   * Per-frame kinetic updates: continuous rotation of orrery rings and puzzle state polling.
   */
  public update(delta: number): void {
    if (this._orreryRing1) {
      this._orreryRing1.rotation.x += delta * 0.25;
      this._orreryRing1.rotation.y += delta * 0.15;
    }
    if (this._orreryRing2) {
      this._orreryRing2.rotation.y -= delta * 0.35;
      this._orreryRing2.rotation.z += delta * 0.2;
    }
    if (this._orreryRing3) {
      this._orreryRing3.rotation.z += delta * 0.45;
      this._orreryRing3.rotation.x -= delta * 0.1;
    }
  }

  /**
   * Opens the Celestial Gate, lowering its barrier and removing the blocking collider.
   */
  public openCelestialGate(): void {
    if (this._isCelestialGateOpen) return;
    this._isCelestialGateOpen = true;

    if (this._celestialGateGroup) {
      this._celestialGateGroup.position.y -= 10.0;
    }
    if (this._celestialGateBody) {
      const idx = this._rigidBodies.indexOf(this._celestialGateBody);
      if (idx !== -1) {
        this._rigidBodies.splice(idx, 1);
      }
      this._physicsWorld.removeRigidBody(this._celestialGateBody);
      this._celestialGateBody = null;
    }
    console.info('[AetherExpansion] Celestial Gate opened! Apex Nexus path unlocked.');
  }

  // Getters
  public get group(): THREE.Group {
    return this._group;
  }

  public get rootGroup(): THREE.Group {
    return this._group;
  }

  public get observatoryMirrors(): OpticalMirror[] {
    return this._observatoryMirrors;
  }

  public get synthesisPrisms(): OpticalPrism[] {
    return this._synthesisPrisms;
  }

  public get apexReceiver(): OpticalReceiver | null {
    return this._apexReceiver;
  }

  public get celestialSource(): OpticalLightSource | null {
    return this._celestialSource;
  }

  public get isCelestialGateOpen(): boolean {
    return this._isCelestialGateOpen;
  }

  public get isApexPuzzleSolved(): boolean {
    return this._isApexPuzzleSolved;
  }

  public get rigidBodies(): RAPIER.RigidBody[] {
    return this._rigidBodies;
  }

  public getStatus(): AetherExpansionStatus {
    return {
      meridianArchipelagoActive: true,
      cloudTunnelAccessible: true,
      observatoryOrreryActive: this._orreryRing1 !== null,
      observatoryGateOpen: this._isCelestialGateOpen,
      lastSpectrumPrismsActive: this._synthesisPrisms.length === 3,
      apexSpectrumSynthesized: this._isApexPuzzleSolved,
    };
  }

  /**
   * Clean disposal of meshes, materials, and physics colliders.
   */
  public dispose(): void {
    for (const body of this._rigidBodies) {
      try {
        this._physicsWorld.removeRigidBody(body);
      } catch {
        // Body may already be removed
      }
    }
    this._rigidBodies.length = 0;

    this._group.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry?.dispose();
        if (Array.isArray(obj.material)) {
          obj.material.forEach((m) => m.dispose());
        } else {
          obj.material?.dispose();
        }
      }
    });

    this._scene.remove(this._group);
  }
}
