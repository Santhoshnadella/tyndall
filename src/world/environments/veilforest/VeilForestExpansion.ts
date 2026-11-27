/**
 * TYNDALL — VeilForestExpansion
 * Comprehensive World & Campaign Expansion for Realm 01: The Veil Forest
 *
 * Implements the full scope of Regions:
 *  - Region E01: The First Dawn Deepening (Awakening Dais, Inscribed Columns, Crouch Tunnel, Altar Conduits)
 *  - Region E02: Cathedral of Leaves (Hollow Redwood Interior, Spiral Walkways, 4-tier Mirror Gallery, Stalking Chamber)
 *  - Region E03: The Forgotten Canopy (High-Altitude Suspension Bridges, Dispersive Prism Array, Colossal Tree Heart Nexus)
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
import RAPIER from '@dimforge/rapier3d-compat';

export interface ExpansionComponentStatus {
  awakeningDaisActive: boolean;
  tunnelAccessible: boolean;
  cathedralMirrorsAligned: boolean;
  cathedralReceiverEnergized: boolean;
  canopyBridgesMounted: boolean;
  canopyPrismsActive: boolean;
  treeHeartEnergized: boolean;
}

export class VeilForestExpansion {
  private _scene: THREE.Scene;
  private _physics: PhysicsWorld;
  private _opticalSimulation: OpticalSimulationManager | null;
  private _puzzleNetwork: RegionalPuzzleNetwork | null;

  // Root Visual Group
  private _group: THREE.Group;

  // Region E01: The First Dawn Deepening
  private _awakeningDais: THREE.Mesh | null = null;
  private _inscribedColumns: THREE.Mesh[] = [];
  private _quartzVeinMaterials: THREE.MeshPhysicalMaterial[] = [];
  private _crouchTunnelMesh: THREE.Group | null = null;
  private _conduitRunes: THREE.Mesh[] = [];

  // Region E02: Cathedral of Leaves
  private _cathedralHollowGroup: THREE.Group | null = null;
  private _spiralWalkways: THREE.Mesh[] = [];
  private _cathedralSource: OpticalLightSource | null = null;
  private _cathedralMirrors: OpticalMirror[] = [];
  private _cathedralMirrorMeshes: THREE.Group[] = [];
  private _cathedralReceiver: OpticalReceiver | null = null;
  private _cathedralReceiverMesh: THREE.Group | null = null;
  private _cathedralRootGate: THREE.Mesh | null = null;
  private _isCathedralGateOpen: boolean = false;

  // Region E03: The Forgotten Canopy
  private _canopyBridgeGroup: THREE.Group | null = null;
  private _canopyPrisms: OpticalPrism[] = [];
  private _canopyPrismMeshes: THREE.Group[] = [];
  private _treeHeartNexusMesh: THREE.Group | null = null;
  private _treeHeartRings: THREE.Mesh[] = [];
  private _treeHeartReceiver: OpticalReceiver | null = null;
  private _canopyPowerGridConduits: THREE.Mesh[] = [];
  private _isTreeHeartEnergized: boolean = false;

  // Shared Physics Rigid Bodies for cleanup
  private _physicsBodies: RAPIER.RigidBody[] = [];

  // Animation & Shader Timers
  private _pulseTimer: number = 0;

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
    this._group.name = 'VeilForestExpansionRoot';
    this._scene.add(this._group);

    this._buildRegionE01_FirstDawnDeepening();
    this._buildRegionE02_CathedralOfLeaves();
    this._buildRegionE03_ForgottenCanopy();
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

  public get treeHeartReceiver(): OpticalReceiver | null {
    return this._treeHeartReceiver;
  }

  public get isCathedralGateOpen(): boolean {
    return this._isCathedralGateOpen;
  }

  public get isTreeHeartEnergized(): boolean {
    return this._isTreeHeartEnergized;
  }

  public getStatus(): ExpansionComponentStatus {
    return {
      awakeningDaisActive: this._awakeningDais !== null,
      tunnelAccessible: this._crouchTunnelMesh !== null,
      cathedralMirrorsAligned: this._cathedralMirrors.length === 4,
      cathedralReceiverEnergized: this._cathedralReceiver?.isActivated ?? false,
      canopyBridgesMounted: this._canopyBridgeGroup !== null,
      canopyPrismsActive: this._canopyPrisms.length === 3,
      treeHeartEnergized: this._isTreeHeartEnergized,
    };
  }

  // =========================================================================
  // REGION E01: THE FIRST DAWN DEEPENING
  // =========================================================================

  private _buildRegionE01_FirstDawnDeepening(): void {
    const e01Group = new THREE.Group();
    e01Group.name = 'Region_E01_FirstDawn';
    this._group.add(e01Group);

    const stoneMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.8,
      metalness: 0.2,
    });

    const quartzGlowMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 1.5,
      roughness: 0.1,
      metalness: 0.3,
      transmission: 0.6,
      ior: 1.54,
    });
    this._quartzVeinMaterials.push(quartzGlowMat);

    // 1. Awakening Dais Platform (TY_VF_PLATFORM_001)
    const daisCenter = new THREE.Vector3(-2.0, 0.2, 12.0);
    const daisGeo = new THREE.CylinderGeometry(4.5, 4.8, 0.4, 8);
    this._awakeningDais = new THREE.Mesh(daisGeo, stoneMat);
    this._awakeningDais.position.copy(daisCenter);
    this._awakeningDais.receiveShadow = true;
    e01Group.add(this._awakeningDais);

    // Physical ground collider for Dais
    const { body: daisBody } = this._physics.createStaticBox(
      daisCenter,
      new THREE.Vector3(4.5, 0.2, 4.5),
      this._awakeningDais
    );
    this._physicsBodies.push(daisBody);

    // Inscription Ring on Platform
    const runeRingGeo = new THREE.RingGeometry(2.0, 3.8, 16);
    const runeMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.8,
      side: THREE.DoubleSide,
    });
    const runeRing = new THREE.Mesh(runeRingGeo, runeMat);
    runeRing.rotation.x = -Math.PI / 2;
    runeRing.position.set(daisCenter.x, daisCenter.y + 0.21, daisCenter.z);
    e01Group.add(runeRing);

    // 4 Inscribed Stone Columns with Luminescent Quartz Inlays
    const colOffsets: [number, number][] = [
      [-3.0, -3.0],
      [3.0, -3.0],
      [-3.0, 3.0],
      [3.0, 3.0],
    ];

    for (const [ox, oz] of colOffsets) {
      const colPos = new THREE.Vector3(daisCenter.x + ox, daisCenter.y + 2.2, daisCenter.z + oz);
      const colGeo = new THREE.BoxGeometry(0.8, 4.0, 0.8);
      const colMesh = new THREE.Mesh(colGeo, stoneMat);
      colMesh.position.copy(colPos);
      colMesh.castShadow = true;
      e01Group.add(colMesh);
      this._inscribedColumns.push(colMesh);

      // Quartz Inlay Vein along column face
      const veinGeo = new THREE.BoxGeometry(0.12, 3.2, 0.82);
      const veinMesh = new THREE.Mesh(veinGeo, quartzGlowMat);
      veinMesh.position.copy(colPos);
      e01Group.add(veinMesh);

      const { body: colBody } = this._physics.createStaticBox(
        colPos,
        new THREE.Vector3(0.4, 2.0, 0.4),
        colMesh
      );
      this._physicsBodies.push(colBody);
    }

    // 2. Fallen Redwood Crouch Tunnel (TY_VF_TUNNEL_001)
    // Horizontal trunk lying across path at (4, 0, -1), length 10m
    this._crouchTunnelMesh = new THREE.Group();
    this._crouchTunnelMesh.position.set(4.0, 0.0, -1.0);
    e01Group.add(this._crouchTunnelMesh);

    const barkMat = new THREE.MeshStandardMaterial({
      color: 0x3a2312,
      roughness: 0.9,
      metalness: 0.05,
    });

    // Outer Hollow Trunk Arch Shell
    const tunnelLength = 10.0;
    const tunnelRadius = 2.4;
    const trunkSegments = 10;
    for (let i = 0; i < trunkSegments; i++) {
      const zOffset = (i / (trunkSegments - 1) - 0.5) * tunnelLength;
      const arcGeo = new THREE.TorusGeometry(tunnelRadius, 0.4, 8, 12, Math.PI);
      const arcMesh = new THREE.Mesh(arcGeo, barkMat);
      arcMesh.position.set(0, 1.2, zOffset);
      arcMesh.rotation.y = Math.PI / 2;
      arcMesh.castShadow = true;
      this._crouchTunnelMesh.add(arcMesh);
    }

    // Physics Barrier: Low clearance overhead obstacle requiring crouch
    // Player height = 1.75m standing, 1.0m crouched.
    // Overhead blocker placed at y: 2.15m with half-height 0.8m -> bottom edge is at y: 1.35m!
    // Player standing (top 1.75m) collides with it; player crouched (top 1.0m) walks right through.
    const overheadPos = new THREE.Vector3(4.0, 2.15, -1.0);
    const overheadHalfExtents = new THREE.Vector3(1.8, 0.8, tunnelLength * 0.5);
    const { body: overheadBody } = this._physics.createStaticBox(overheadPos, overheadHalfExtents);
    this._physicsBodies.push(overheadBody);

    // Left & Right Trunk Walls
    const wallHalfExtents = new THREE.Vector3(0.3, 1.2, tunnelLength * 0.5);
    const leftWallPos = new THREE.Vector3(4.0 - tunnelRadius * 0.85, 1.2, -1.0);
    const rightWallPos = new THREE.Vector3(4.0 + tunnelRadius * 0.85, 1.2, -1.0);
    const { body: lwBody } = this._physics.createStaticBox(leftWallPos, wallHalfExtents);
    const { body: rwBody } = this._physics.createStaticBox(rightWallPos, wallHalfExtents);
    this._physicsBodies.push(lwBody, rwBody);

    // 3. Aperture Pedestal Energy Conduits
    // Glowing floor circuit traces connecting Dais toward the shrine
    for (let c = 0; c < 5; c++) {
      const conduitGeo = new THREE.BoxGeometry(0.15, 0.04, 2.0);
      const conduitMesh = new THREE.Mesh(conduitGeo, runeMat);
      conduitMesh.position.set(0.0 + c * 1.2, 0.05, 9.0 - c * 1.8);
      conduitMesh.rotation.y = Math.PI / 4;
      e01Group.add(conduitMesh);
      this._conduitRunes.push(conduitMesh);
    }
  }

  // =========================================================================
  // REGION E02: CATHEDRAL OF LEAVES
  // =========================================================================

  private _buildRegionE02_CathedralOfLeaves(): void {
    const e02Group = new THREE.Group();
    e02Group.name = 'Region_E02_CathedralOfLeaves';
    this._group.add(e02Group);

    // Center of Cathedral Redwood at (26.0, 0.0, -32.0)
    const cathCenter = new THREE.Vector3(26.0, 0.0, -32.0);
    const cathHeight = 45.0;
    const innerRadius = 7.0;
    const outerRadius = 9.0;

    this._cathedralHollowGroup = new THREE.Group();
    this._cathedralHollowGroup.position.copy(cathCenter);
    e02Group.add(this._cathedralHollowGroup);

    const ancientBarkMat = new THREE.MeshStandardMaterial({
      color: 0x24170d,
      roughness: 0.95,
      metalness: 0.05,
    });

    const stoneWalkMat = new THREE.MeshStandardMaterial({
      color: 0x3b4252,
      roughness: 0.8,
      metalness: 0.25,
    });

    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xd08770,
      metalness: 0.9,
      roughness: 0.2,
    });

    const mirrorGlassMat = new THREE.MeshStandardMaterial({
      color: 0xeceff4,
      metalness: 0.98,
      roughness: 0.02,
    });

    // 1. Build Cathedral Hollow Trunk Wall Pillars (12 Segments surrounding interior)
    const wallSegments = 12;
    for (let s = 0; s < wallSegments; s++) {
      // Leave segment 6 open as ground entrance archway
      if (s === 6) continue;

      const angle = (s / wallSegments) * Math.PI * 2;
      const wx = Math.cos(angle) * ((innerRadius + outerRadius) * 0.5);
      const wz = Math.sin(angle) * ((innerRadius + outerRadius) * 0.5);

      const pillarGeo = new THREE.BoxGeometry(3.6, cathHeight, 1.8);
      const pillarMesh = new THREE.Mesh(pillarGeo, ancientBarkMat);
      pillarMesh.position.set(wx, cathHeight * 0.5, wz);
      pillarMesh.rotation.y = -angle;
      pillarMesh.castShadow = true;
      pillarMesh.receiveShadow = true;
      this._cathedralHollowGroup.add(pillarMesh);

      // Rapier Wall Collider
      const worldWallPos = new THREE.Vector3(cathCenter.x + wx, cathHeight * 0.5, cathCenter.z + wz);
      const { body: wallBody } = this._physics.createStaticBox(
        worldWallPos,
        new THREE.Vector3(1.8, cathHeight * 0.5, 0.9),
        pillarMesh
      );
      this._physicsBodies.push(wallBody);
    }

    // High Clerestory Windows at y: 35m
    const clerestoryGlow = new THREE.PointLight(0xf59e0b, 2.5, 25.0);
    clerestoryGlow.position.set(0, 36.0, 0);
    this._cathedralHollowGroup.add(clerestoryGlow);

    // 2. Ascending Spiral Stone Walkways (4 Tiers)
    const tierDefs = [
      { y: 6.0, angle: 0.3, radius: innerRadius - 1.2 },
      { y: 13.0, angle: 1.8, radius: innerRadius - 1.2 },
      { y: 20.0, angle: 3.4, radius: innerRadius - 1.2 },
      { y: 27.0, angle: 5.0, radius: innerRadius - 1.2 },
    ];

    let prevPlatformPos = new THREE.Vector3(cathCenter.x, 0.2, cathCenter.z - 4.0);

    for (let t = 0; t < tierDefs.length; t++) {
      const tier = tierDefs[t];
      const px = Math.cos(tier.angle) * tier.radius;
      const pz = Math.sin(tier.angle) * tier.radius;
      const platformWorld = new THREE.Vector3(cathCenter.x + px, tier.y, cathCenter.z + pz);

      // Landing Platform
      const platGeo = new THREE.BoxGeometry(3.5, 0.4, 3.5);
      const platMesh = new THREE.Mesh(platGeo, stoneWalkMat);
      platMesh.position.copy(platformWorld);
      platMesh.receiveShadow = true;
      e02Group.add(platMesh);
      this._spiralWalkways.push(platMesh);

      const { body: platBody } = this._physics.createStaticBox(
        platformWorld,
        new THREE.Vector3(1.75, 0.2, 1.75),
        platMesh
      );
      this._physicsBodies.push(platBody);

      // Connecting Ramp from previous platform
      const rampMid = prevPlatformPos.clone().add(platformWorld).multiplyScalar(0.5);
      const rampDist = prevPlatformPos.distanceTo(platformWorld);
      const rampGeo = new THREE.BoxGeometry(1.8, 0.3, rampDist);
      const rampMesh = new THREE.Mesh(rampGeo, stoneWalkMat);
      rampMesh.position.copy(rampMid);
      rampMesh.lookAt(platformWorld);
      e02Group.add(rampMesh);

      const { body: rampBody } = this._physics.createStaticBox(
        rampMid,
        new THREE.Vector3(0.9, 0.15, rampDist * 0.5),
        rampMesh
      );
      this._physicsBodies.push(rampBody);

      prevPlatformPos = platformWorld;
    }

    // 3. Cathedral Solar Light Source (High Canopy Window)
    this._cathedralSource = new OpticalLightSource(
      'VF_CAT_SOURCE_01',
      'Cathedral Solar Shaft',
      new THREE.Vector3(cathCenter.x + 3.0, 36.0, cathCenter.z - 3.0),
      new THREE.Vector3(-0.35, -0.85, 0.38).normalize(),
      SpectralChannel.WHITE,
      1.0
    );
    if (this._opticalSimulation) {
      this._opticalSimulation.registerComponent(this._cathedralSource);
    }

    // 4. The Mirror Gallery: 4 Rotatable Optical Mirrors
    // Guided down the spiral walkways:
    // M1 (Tier 4) -> M2 (Tier 3) -> M3 (Tier 2) -> M4 (Tier 1) -> Root Battery
    const mirrorCoords: [number, number, number, string, string][] = [
      [cathCenter.x + 2.0, 27.8, cathCenter.z - 2.0, 'VF_CAT_MIRROR_01', 'High Clerestory Mirror'],
      [cathCenter.x - 3.5, 20.8, cathCenter.z - 1.5, 'VF_CAT_MIRROR_02', 'Upper Canopy Reflector'],
      [cathCenter.x - 2.0, 13.8, cathCenter.z + 3.0, 'VF_CAT_MIRROR_03', 'Mid-Trunk Director'],
      [cathCenter.x + 2.5, 6.8, cathCenter.z + 2.0, 'VF_CAT_MIRROR_04', 'Lower Gallery Mirror'],
    ];

    for (let m = 0; m < mirrorCoords.length; m++) {
      const [mx, my, mz, id, name] = mirrorCoords[m];
      const pos = new THREE.Vector3(mx, my, mz);
      const mirror = new OpticalMirror(id, name, pos, new THREE.Vector3(0, 0, 1));
      this._cathedralMirrors.push(mirror);

      if (this._opticalSimulation) {
        this._opticalSimulation.registerComponent(mirror);
      }

      // Visual Mirror Assembly
      const mirrorAssembly = this._createMirrorAssembly(pos, brassMat, mirrorGlassMat);
      e02Group.add(mirrorAssembly);
      this._cathedralMirrorMeshes.push(mirrorAssembly);

      mirror.onAngleChanged = (angle) => {
        mirrorAssembly.rotation.y = -(angle * Math.PI) / 180;
      };

      // Static Box with Mirror as userData for Physics Raycast & Interaction
      const { body: mBody } = this._physics.createStaticBox(
        pos,
        new THREE.Vector3(0.6, 0.8, 0.6),
        mirrorAssembly,
        mirror
      );
      this._physicsBodies.push(mBody);
    }

    // 5. Cathedral Root Battery Receiver
    const recPos = new THREE.Vector3(cathCenter.x, 1.2, cathCenter.z + 1.0);
    this._cathedralReceiver = new OpticalReceiver(
      'VF_CAT_RECEIVER_01',
      'Cathedral Root Battery',
      recPos,
      SpectralChannel.WHITE
    );
    if (this._opticalSimulation) {
      this._opticalSimulation.registerComponent(this._cathedralReceiver);
    }

    this._cathedralReceiverMesh = this._createReceiverAssembly(recPos);
    e02Group.add(this._cathedralReceiverMesh);

    const { body: recBody } = this._physics.createStaticBox(
      recPos,
      new THREE.Vector3(0.8, 1.0, 0.8),
      this._cathedralReceiverMesh,
      this._cathedralReceiver
    );
    this._physicsBodies.push(recBody);

    // Root Gate Archway (lowers when receiver is charged)
    const gatePos = new THREE.Vector3(cathCenter.x - 7.0, 2.5, cathCenter.z);
    const gateGeo = new THREE.BoxGeometry(0.5, 5.0, 3.2);
    this._cathedralRootGate = new THREE.Mesh(gateGeo, stoneWalkMat);
    this._cathedralRootGate.position.copy(gatePos);
    e02Group.add(this._cathedralRootGate);

    const { body: gateBody } = this._physics.createStaticBox(
      gatePos,
      new THREE.Vector3(0.25, 2.5, 1.6),
      this._cathedralRootGate
    );
    this._physicsBodies.push(gateBody);

    this._cathedralReceiver.onActivated = () => {
      this._isCathedralGateOpen = true;
      if (this._cathedralRootGate) {
        this._cathedralRootGate.position.y = -2.5; // Lower into floor
      }
      console.info('[VeilForestExpansion] Cathedral Root Battery activated! Root Gate lowered.');
    };

    // 6. Light Eater Stalking Grounds (Shadowy Alcove)
    const alcoveCenter = new THREE.Vector3(cathCenter.x + 8.0, 0.0, cathCenter.z - 8.0);
    const alcoveGeo = new THREE.DodecahedronGeometry(3.0, 1);
    const shadowMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 1.0,
      metalness: 0.0,
    });
    const alcoveMesh = new THREE.Mesh(alcoveGeo, shadowMat);
    alcoveMesh.position.copy(alcoveCenter);
    e02Group.add(alcoveMesh);
  }

  // =========================================================================
  // REGION E03: THE FORGOTTEN CANOPY
  // =========================================================================

  private _buildRegionE03_ForgottenCanopy(): void {
    const e03Group = new THREE.Group();
    e03Group.name = 'Region_E03_TheForgottenCanopy';
    this._group.add(e03Group);

    this._canopyBridgeGroup = new THREE.Group();
    e03Group.add(this._canopyBridgeGroup);

    const bridgeWoodMat = new THREE.MeshStandardMaterial({
      color: 0x4a3728,
      roughness: 0.85,
      metalness: 0.1,
    });

    const bridgeRailingMat = new THREE.MeshStandardMaterial({
      color: 0x2e2318,
      roughness: 0.9,
    });

    const brassMountMat = new THREE.MeshStandardMaterial({
      color: 0xca8a04,
      metalness: 0.85,
      roughness: 0.25,
    });

    const heartCrystalMat = new THREE.MeshPhysicalMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 2.0,
      roughness: 0.05,
      metalness: 0.1,
      transmission: 0.8,
      ior: 1.6,
    });

    // 1. High-Altitude Suspension Canopy Bridges (Height 32m)
    // Spans between Tree 1 (-14, 32, -18), Cathedral (26, 32, -32), Tree 4 (14, 32, 14), Tree 3 (-16, 32, 10)
    const bridgeSpans: [THREE.Vector3, THREE.Vector3][] = [
      [new THREE.Vector3(-14.0, 32.0, -18.0), new THREE.Vector3(22.0, 32.0, -28.0)],
      [new THREE.Vector3(22.0, 32.0, -28.0), new THREE.Vector3(14.0, 32.0, 14.0)],
      [new THREE.Vector3(14.0, 32.0, 14.0), new THREE.Vector3(-16.0, 32.0, 10.0)],
    ];

    for (let b = 0; b < bridgeSpans.length; b++) {
      const [start, end] = bridgeSpans[b];
      const mid = start.clone().add(end).multiplyScalar(0.5);
      const spanLength = start.distanceTo(end);
      const bridgeWidth = 2.4;

      // Wooden Plank Deck
      const deckGeo = new THREE.BoxGeometry(bridgeWidth, 0.3, spanLength);
      const deckMesh = new THREE.Mesh(deckGeo, bridgeWoodMat);
      deckMesh.position.copy(mid);
      deckMesh.lookAt(end);
      this._canopyBridgeGroup.add(deckMesh);

      // Deck Collider
      const { body: deckBody } = this._physics.createStaticBox(
        mid,
        new THREE.Vector3(bridgeWidth * 0.5, 0.15, spanLength * 0.5),
        deckMesh
      );
      this._physicsBodies.push(deckBody);

      // Left & Right Safety Handrails
      const railHeight = 1.0;
      const leftRailMid = mid.clone().add(new THREE.Vector3(-1.1, railHeight * 0.5 + 0.15, 0));
      const rightRailMid = mid.clone().add(new THREE.Vector3(1.1, railHeight * 0.5 + 0.15, 0));

      const railGeo = new THREE.BoxGeometry(0.12, railHeight, spanLength);
      const leftRail = new THREE.Mesh(railGeo, bridgeRailingMat);
      leftRail.position.copy(leftRailMid);
      leftRail.lookAt(end.clone().add(new THREE.Vector3(-1.1, railHeight * 0.5 + 0.15, 0)));
      this._canopyBridgeGroup.add(leftRail);

      const rightRail = new THREE.Mesh(railGeo, bridgeRailingMat);
      rightRail.position.copy(rightRailMid);
      rightRail.lookAt(end.clone().add(new THREE.Vector3(1.1, railHeight * 0.5 + 0.15, 0)));
      this._canopyBridgeGroup.add(rightRail);

      const { body: lrBody } = this._physics.createStaticBox(
        leftRailMid,
        new THREE.Vector3(0.06, railHeight * 0.5, spanLength * 0.5),
        leftRail
      );
      const { body: rrBody } = this._physics.createStaticBox(
        rightRailMid,
        new THREE.Vector3(0.06, railHeight * 0.5, spanLength * 0.5),
        rightRail
      );
      this._physicsBodies.push(lrBody, rrBody);
    }

    // 2. Ancient Prism Array (3 Dispersive Prisms)
    const prismCoords: [number, number, number, string, string][] = [
      [-4.0, 33.2, -14.0, 'VF_CANOPY_PRISM_01', 'North Canopy Dispersive Prism'],
      [12.0, 33.2, -12.0, 'VF_CANOPY_PRISM_02', 'East Canopy Dispersive Prism'],
      [2.0, 33.2, 8.0, 'VF_CANOPY_PRISM_03', 'South Canopy Dispersive Prism'],
    ];

    for (let p = 0; p < prismCoords.length; p++) {
      const [px, py, pz, id, name] = prismCoords[p];
      const pos = new THREE.Vector3(px, py, pz);
      const prism = new OpticalPrism(id, name, pos, new THREE.Vector3(0, 0, -1));
      this._canopyPrisms.push(prism);

      if (this._opticalSimulation) {
        this._opticalSimulation.registerComponent(prism);
      }

      // Visual Prism Assembly
      const prismAssembly = this._createPrismAssembly(pos, brassMountMat);
      e03Group.add(prismAssembly);
      this._canopyPrismMeshes.push(prismAssembly);

      const { body: pBody } = this._physics.createStaticBox(
        pos,
        new THREE.Vector3(0.5, 0.6, 0.5),
        prismAssembly,
        prism
      );
      this._physicsBodies.push(pBody);
    }

    // 3. The Colossal Tree Heart Central Nexus Receptor
    const heartPos = new THREE.Vector3(0.0, 36.0, -5.0);
    this._treeHeartReceiver = new OpticalReceiver(
      'VF_CANOPY_HEART_RECEPTOR',
      'Colossal Tree Heart Nexus',
      heartPos,
      null // Accepts white or dispersed spectral light
    );
    if (this._opticalSimulation) {
      this._opticalSimulation.registerComponent(this._treeHeartReceiver);
    }

    this._treeHeartNexusMesh = new THREE.Group();
    this._treeHeartNexusMesh.position.copy(heartPos);
    e03Group.add(this._treeHeartNexusMesh);

    // Central Glowing Octahedral Crystal Core
    const coreGeo = new THREE.OctahedronGeometry(1.4, 0);
    const coreMesh = new THREE.Mesh(coreGeo, heartCrystalMat);
    this._treeHeartNexusMesh.add(coreMesh);

    // 3 Concentric Floating Focus Rings
    const ringRadii = [2.2, 3.0, 3.8];
    for (let r = 0; r < ringRadii.length; r++) {
      const ringGeo = new THREE.TorusGeometry(ringRadii[r], 0.08, 8, 32);
      const ringMesh = new THREE.Mesh(ringGeo, brassMountMat);
      ringMesh.rotation.x = (r * Math.PI) / 3;
      ringMesh.rotation.y = (r * Math.PI) / 4;
      this._treeHeartNexusMesh.add(ringMesh);
      this._treeHeartRings.push(ringMesh);
    }

    // Static Box Collider with Receiver as userData
    const { body: heartBody } = this._physics.createStaticBox(
      heartPos,
      new THREE.Vector3(1.5, 1.5, 1.5),
      this._treeHeartNexusMesh,
      this._treeHeartReceiver
    );
    this._physicsBodies.push(heartBody);

    // Canopy Power Grid Conduits (spokes branching from heart)
    for (let i = 0; i < 4; i++) {
      const spokeAngle = (i * Math.PI) / 2;
      const spokeGeo = new THREE.CylinderGeometry(0.08, 0.08, 12.0, 8);
      const spokeMat = new THREE.MeshStandardMaterial({
        color: 0x38bdf8,
        emissive: 0x0284c7,
        emissiveIntensity: 1.0,
      });
      const spoke = new THREE.Mesh(spokeGeo, spokeMat);
      spoke.position.set(Math.cos(spokeAngle) * 6.0, 0, Math.sin(spokeAngle) * 6.0);
      spoke.rotation.z = Math.PI / 2;
      spoke.rotation.y = spokeAngle;
      this._treeHeartNexusMesh.add(spoke);
      this._canopyPowerGridConduits.push(spoke);
    }

    // Tree Heart Activation Callback -> Solves Regional Puzzle
    this._treeHeartReceiver.onActivated = () => {
      this._isTreeHeartEnergized = true;
      heartCrystalMat.emissiveIntensity = 5.0;
      for (const conduit of this._canopyPowerGridConduits) {
        (conduit.material as THREE.MeshStandardMaterial).emissiveIntensity = 4.0;
      }

      if (this._puzzleNetwork) {
        this._puzzleNetwork.solvePuzzle('PUZZLE_VEIL_FOREST_CANOPY');
      }
      console.info('[VeilForestExpansion] Colossal Tree Heart Nexus fully charged! Regional Canopy Grid Energized.');
    };
  }

  // =========================================================================
  // HELPER MESH GENERATORS
  // =========================================================================

  private _createMirrorAssembly(
    pos: THREE.Vector3,
    frameMat: THREE.Material,
    glassMat: THREE.Material
  ): THREE.Group {
    const group = new THREE.Group();
    group.position.copy(pos);

    // Stone Pedestal
    const baseGeo = new THREE.CylinderGeometry(0.4, 0.5, 0.8, 8);
    const baseMesh = new THREE.Mesh(baseGeo, frameMat);
    baseMesh.position.y = -0.4;
    group.add(baseMesh);

    // Brass Gimbal Ring
    const gimbalGeo = new THREE.TorusGeometry(0.45, 0.04, 8, 24);
    const gimbal = new THREE.Mesh(gimbalGeo, frameMat);
    group.add(gimbal);

    // Glass Reflector Plate
    const mirrorGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.04, 16);
    const mirrorMesh = new THREE.Mesh(mirrorGeo, glassMat);
    mirrorMesh.rotation.x = Math.PI / 2;
    group.add(mirrorMesh);

    return group;
  }

  private _createReceiverAssembly(pos: THREE.Vector3): THREE.Group {
    const group = new THREE.Group();
    group.position.copy(pos);

    const stoneMat = new THREE.MeshStandardMaterial({
      color: 0x334155,
      roughness: 0.7,
      metalness: 0.2,
    });

    const baseGeo = new THREE.CylinderGeometry(0.5, 0.7, 1.0, 8);
    const base = new THREE.Mesh(baseGeo, stoneMat);
    base.position.y = -0.5;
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

  private _createPrismAssembly(pos: THREE.Vector3, mountMat: THREE.Material): THREE.Group {
    const group = new THREE.Group();
    group.position.copy(pos);

    // Mount Stand
    const standGeo = new THREE.CylinderGeometry(0.2, 0.35, 0.8, 8);
    const stand = new THREE.Mesh(standGeo, mountMat);
    stand.position.y = -0.4;
    group.add(stand);

    // Triangular Dispersive Prism Crystal
    const prismShape = new THREE.Shape();
    prismShape.moveTo(-0.35, -0.3);
    prismShape.lineTo(0.35, -0.3);
    prismShape.lineTo(0.0, 0.38);
    prismShape.closePath();

    const extrudeSettings = { depth: 0.4, bevelEnabled: false };
    const prismGeo = new THREE.ExtrudeGeometry(prismShape, extrudeSettings);
    prismGeo.center();

    const prismMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transmission: 0.9,
      roughness: 0.05,
      ior: 1.52,
      thickness: 0.5,
    });
    const prismMesh = new THREE.Mesh(prismGeo, prismMat);
    group.add(prismMesh);

    return group;
  }

  // =========================================================================
  // UPDATE & CLEANUP
  // =========================================================================

  public update(deltaTime: number): void {
    this._pulseTimer += deltaTime;

    // Pulse quartz veins in awakening dais columns
    for (const mat of this._quartzVeinMaterials) {
      mat.emissiveIntensity = 1.2 + Math.sin(this._pulseTimer * 2.5) * 0.4;
    }

    // Slowly rotate Tree Heart focus rings
    for (let r = 0; r < this._treeHeartRings.length; r++) {
      const ring = this._treeHeartRings[r];
      const speed = 0.3 * (r % 2 === 0 ? 1 : -1) / (r + 1);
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
      for (const p of this._canopyPrisms) {
        this._opticalSimulation.unregisterComponent(p.id);
      }
      if (this._treeHeartReceiver) {
        this._opticalSimulation.unregisterComponent(this._treeHeartReceiver.id);
      }
    }

    // Remove physics rigid bodies
    for (const body of this._physicsBodies) {
      this._physics.removeRigidBody(body);
    }
    this._physicsBodies = [];

    // Remove 3D group from scene
    this._scene.remove(this._group);
  }
}
