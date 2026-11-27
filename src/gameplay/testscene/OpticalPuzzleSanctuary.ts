import * as THREE from 'three';
import { PhysicsWorld } from '../../engine/physics/PhysicsWorld';
import { OpticalSimulationManager } from '../optical/OpticalSimulationManager';
import { OpticalLightSource, OpticalMirror, OpticalReceiver } from '../optical/OpticalComponents';
import { PuzzleGraph } from '../puzzles/PuzzleGraph';
import { SpectralChannel } from '../optical/OpticalTypes';
import { IInteractable } from '../interaction/InteractionManager';
import RAPIER from '@dimforge/rapier3d-compat';

/**
 * TYNDALL — Optical Puzzle Sanctuary (Phase 03)
 * A complete, playable data-driven optical puzzle environment.
 * The player manipulates two adjustable mirrors to redirect a coherent light beam
 * across a courtyard into a photonic receiver, energizing the circuit and lowering
 * an ancient stone gate to unlock passage.
 */
export class OpticalPuzzleSanctuary {
  private _scene: THREE.Scene;
  private _physics: PhysicsWorld;
  private _simulation: OpticalSimulationManager;

  // Optical Entities
  private _source: OpticalLightSource;
  private _mirror1: OpticalMirror;
  private _mirror2: OpticalMirror;
  private _receiver: OpticalReceiver;
  private _puzzleGraph: PuzzleGraph;

  // Meshes & Visuals
  private _mirror1Mesh: THREE.Group;
  private _mirror2Mesh: THREE.Group;
  private _receiverMesh: THREE.Group;
  private _receiverIndicator: THREE.Mesh;
  private _gateMesh: THREE.Mesh;
  private _gateBody: RAPIER.RigidBody | null = null;

  // Gate Animation State
  private _gateTargetY: number = 1.8;
  private _gateCurrentY: number = 1.8;
  private _gateOpenY: number = -1.5; // Fully lowered into floor
  private _gateClosedY: number = 1.8;

  constructor(
    scene: THREE.Scene,
    physics: PhysicsWorld,
    simulation: OpticalSimulationManager
  ) {
    this._scene = scene;
    this._physics = physics;
    this._simulation = simulation;

    // 1. Instantiate Optical Components
    // Source Pylon at (0, 1.6, -22) emitting along +X
    this._source = new OpticalLightSource(
      'OPT_SOURCE_01',
      'Ancient Solar Pylon',
      new THREE.Vector3(0, 1.6, -22),
      new THREE.Vector3(1, 0, 0), // Emitting along +X towards Mirror 1
      SpectralChannel.WHITE,
      1.0
    );

    // Mirror 1 at (10, 1.6, -22) — initial angle 0° (misaligned)
    this._mirror1 = new OpticalMirror(
      'OPT_MIRROR_01',
      'Reflective Prism Mirror Alpha',
      new THREE.Vector3(10, 1.6, -22),
      new THREE.Vector3(0, 0, 1)
    );

    // Mirror 2 at (10, 1.6, -10) — initial angle 0° (misaligned)
    this._mirror2 = new OpticalMirror(
      'OPT_MIRROR_02',
      'Reflective Prism Mirror Beta',
      new THREE.Vector3(10, 1.6, -10),
      new THREE.Vector3(0, 0, 1)
    );

    // Receiver at (0, 1.6, -10)
    this._receiver = new OpticalReceiver(
      'OPT_RECEIVER_01',
      'Photonic Gate Sensor',
      new THREE.Vector3(0, 1.6, -10),
      SpectralChannel.WHITE
    );

    // 2. Data-Driven Puzzle Graph
    this._puzzleGraph = new PuzzleGraph(
      'PUZZLE_OPTICAL_GATE_01',
      'The Pathway of Alignment',
      'Align the ancient mirrors to guide the solar beam into the gate receiver.'
    );
    this._puzzleGraph.addCondition('OPT_RECEIVER_01', true);

    this._puzzleGraph.setCallbacks({
      onSolved: () => {
        this._gateTargetY = this._gateOpenY;
        console.info('[OpticalSanctuary] Optical Gate opening! Path unlocked.');
      },
      onReset: () => {
        this._gateTargetY = this._gateClosedY;
        console.info('[OpticalSanctuary] Optical Gate closing.');
      },
    });

    // 3. Register components in simulation
    this._simulation.registerComponent(this._source);
    this._simulation.registerComponent(this._mirror1);
    this._simulation.registerComponent(this._mirror2);
    this._simulation.registerComponent(this._receiver);

    // Meshes initialization
    this._mirror1Mesh = new THREE.Group();
    this._mirror2Mesh = new THREE.Group();
    this._receiverMesh = new THREE.Group();
    this._receiverIndicator = new THREE.Mesh();
    this._gateMesh = new THREE.Mesh();

    this.buildSanctuaryGeometry();
  }

  private buildSanctuaryGeometry(): void {
    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xd4a373,
      metalness: 0.9,
      roughness: 0.2,
    });

    const mirrorGlassMat = new THREE.MeshStandardMaterial({
      color: 0xe6edf3,
      metalness: 0.98,
      roughness: 0.05,
    });

    const stoneMat = new THREE.MeshStandardMaterial({
      color: 0x222c38,
      roughness: 0.7,
      metalness: 0.2,
    });

    // 1. Build Source Pylon Mesh
    const pylonGeo = new THREE.CylinderGeometry(0.4, 0.6, 1.6, 8);
    const pylonMesh = new THREE.Mesh(pylonGeo, stoneMat);
    pylonMesh.position.set(0, 0.8, -22);
    pylonMesh.castShadow = true;
    pylonMesh.receiveShadow = true;
    this._scene.add(pylonMesh);
    this._physics.createStaticBox(pylonMesh.position, new THREE.Vector3(0.5, 0.8, 0.5));

    // Source Emitter Ring
    const emitterGeo = new THREE.TorusGeometry(0.25, 0.04, 12, 24);
    const emitterMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x58a6ff,
      emissiveIntensity: 3.5,
    });
    const emitterMesh = new THREE.Mesh(emitterGeo, emitterMat);
    emitterMesh.rotation.y = Math.PI / 2;
    emitterMesh.position.set(0.1, 1.6, -22);
    this._scene.add(emitterMesh);

    // 2. Build Mirror 1 Stand & Reflector
    this._mirror1Mesh = this.createMirrorAssembly(this._mirror1.position, brassMat, mirrorGlassMat);
    this._mirror1.onAngleChanged = (angle) => {
      this._mirror1Mesh.rotation.y = -(angle * Math.PI) / 180;
    };
    this._scene.add(this._mirror1Mesh);
    // Create static box collider with IInteractable userData
    this._physics.createStaticBox(
      new THREE.Vector3(this._mirror1.position.x, 0.8, this._mirror1.position.z),
      new THREE.Vector3(0.6, 0.8, 0.6),
      this._mirror1Mesh,
      this._mirror1
    );

    // 3. Build Mirror 2 Stand & Reflector
    this._mirror2Mesh = this.createMirrorAssembly(this._mirror2.position, brassMat, mirrorGlassMat);
    this._mirror2.onAngleChanged = (angle) => {
      this._mirror2Mesh.rotation.y = -(angle * Math.PI) / 180;
    };
    this._scene.add(this._mirror2Mesh);
    this._physics.createStaticBox(
      new THREE.Vector3(this._mirror2.position.x, 0.8, this._mirror2.position.z),
      new THREE.Vector3(0.6, 0.8, 0.6),
      this._mirror2Mesh,
      this._mirror2
    );

    // 4. Build Receiver Sensor Ring & Energy Indicator
    this._receiverMesh = new THREE.Group();
    this._receiverMesh.position.copy(this._receiver.position);

    const recBase = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.5, 1.2, 8), stoneMat);
    recBase.position.y = -0.6;
    this._receiverMesh.add(recBase);

    const recRing = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.05, 12, 32), brassMat);
    recRing.rotation.y = Math.PI / 2;
    this._receiverMesh.add(recRing);

    const indGeo = new THREE.SphereGeometry(0.2, 16, 16);
    const indMat = new THREE.MeshStandardMaterial({
      color: 0x1f242c,
      emissive: 0x1f6feb,
      emissiveIntensity: 0.2,
      roughness: 0.3,
    });
    this._receiverIndicator = new THREE.Mesh(indGeo, indMat);
    this._receiverMesh.add(this._receiverIndicator);

    this._scene.add(this._receiverMesh);
    this._physics.createStaticBox(
      this._receiver.position,
      new THREE.Vector3(0.6, 0.8, 0.6),
      this._receiverMesh,
      this._receiver
    );

    // 5. Build Ancient Stone Gate (Blocking the archway at z = -12)
    const gateHalf = new THREE.Vector3(2.2, 1.8, 0.35);
    const gateGeo = new THREE.BoxGeometry(gateHalf.x * 2, gateHalf.y * 2, gateHalf.z * 2);
    const gateMat = new THREE.MeshStandardMaterial({
      color: 0x2a3644,
      metalness: 0.3,
      roughness: 0.6,
    });
    this._gateMesh = new THREE.Mesh(gateGeo, gateMat);
    this._gateMesh.position.set(0, this._gateClosedY, -12);
    this._gateMesh.castShadow = true;
    this._gateMesh.receiveShadow = true;
    this._scene.add(this._gateMesh);

    // Kinematic or static box for the gate
    const gateResult = this._physics.createStaticBox(
      this._gateMesh.position,
      gateHalf,
      this._gateMesh
    );
    this._gateBody = gateResult.body;

    // 6. Reset Lever Pedestal at (0, 0.8, -8)
    this.createResetConsole(new THREE.Vector3(0, 0, -8), stoneMat, brassMat);
  }

  private createMirrorAssembly(
    pos: THREE.Vector3,
    brassMat: THREE.Material,
    mirrorMat: THREE.Material
  ): THREE.Group {
    const group = new THREE.Group();
    group.position.copy(pos);

    // Pedestal Base
    const baseMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.45, 1.2, 8), brassMat);
    baseMesh.position.y = -0.6;
    baseMesh.castShadow = true;
    baseMesh.receiveShadow = true;
    group.add(baseMesh);

    // Mirror Head & Glass Disc
    const discGeo = new THREE.CylinderGeometry(0.45, 0.45, 0.06, 24);
    discGeo.rotateX(Math.PI / 2); // face Z axis
    const discMesh = new THREE.Mesh(discGeo, mirrorMat);
    discMesh.position.y = 0;
    discMesh.castShadow = true;
    discMesh.receiveShadow = true;
    group.add(discMesh);

    // Mirror Rim Ring
    const rimMesh = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.04, 12, 32), brassMat);
    group.add(rimMesh);

    return group;
  }

  private createResetConsole(pos: THREE.Vector3, stoneMat: THREE.Material, brassMat: THREE.Material): void {
    const group = new THREE.Group();
    group.position.copy(pos);

    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.4, 0.9, 8), stoneMat);
    base.position.y = 0.45;
    group.add(base);

    const lever = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.4, 0.1), brassMat);
    lever.position.y = 0.95;
    group.add(lever);

    this._scene.add(group);

    const resetInteractable: IInteractable = {
      name: 'Puzzle Reset Switch',
      promptText: 'Reset Optical Alignments',
      canInteract: () => true,
      onInteract: () => {
        this._mirror1.reset();
        this._mirror2.reset();
        this._receiver.reset();
        this._puzzleGraph.reset();
        this._gateTargetY = this._gateClosedY;
        console.info('[OpticalSanctuary] Optical Puzzle reset to initial state.');
      },
    };

    this._physics.createStaticBox(
      new THREE.Vector3(pos.x, pos.y + 0.5, pos.z),
      new THREE.Vector3(0.4, 0.5, 0.4),
      group,
      resetInteractable
    );
  }

  public update(deltaTime: number): void {
    // 1. Evaluate Puzzle Graph
    const receiversMap = new Map<string, OpticalReceiver>([
      [this._receiver.id, this._receiver],
    ]);
    this._puzzleGraph.evaluate(receiversMap);

    // 2. Animate Receiver Indicator Glow based on accumulated charge
    const indMat = this._receiverIndicator.material as THREE.MeshStandardMaterial;
    indMat.emissiveIntensity = 0.2 + this._receiver.energy * 3.5;
    if (this._receiver.isActivated) {
      indMat.emissive.setHex(0x3fb950); // Radiant green when 100% powered
    } else {
      indMat.emissive.setHex(0x58a6ff);
    }

    // 3. Smooth Gate Opening/Closing Animation
    this._gateCurrentY += (this._gateTargetY - this._gateCurrentY) * Math.min(1.0, 3.0 * deltaTime);
    this._gateMesh.position.y = this._gateCurrentY;

    if (this._gateBody) {
      this._gateBody.setTranslation(
        { x: this._gateMesh.position.x, y: this._gateCurrentY, z: this._gateMesh.position.z },
        true
      );
    }
  }

  public get puzzleGraph(): PuzzleGraph {
    return this._puzzleGraph;
  }

  public get isGateOpen(): boolean {
    return this._puzzleGraph.isSolved;
  }

  public get mirror1(): OpticalMirror {
    return this._mirror1;
  }

  public get mirror2(): OpticalMirror {
    return this._mirror2;
  }

  public get receiver(): OpticalReceiver {
    return this._receiver;
  }

  public dispose(): void {
    this._gateMesh.geometry.dispose();
    (this._gateMesh.material as THREE.Material).dispose();
  }
}
