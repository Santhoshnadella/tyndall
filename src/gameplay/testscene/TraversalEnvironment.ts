import * as THREE from 'three';
import { PhysicsWorld } from '../../engine/physics/PhysicsWorld';
import { AssetLoader } from '../../engine/assets/AssetLoader';
import { IInteractable } from '../interaction/InteractionManager';

/**
 * TYNDALL — Traversal & Interaction Test Environment (Phase 02)
 * A rich physical testing ground with stairs, slope ramps, jump platforms,
 * low-clearance crouch tunnels, pushable physics boxes, and interactable optical consoles.
 */
export class TraversalEnvironment {
  private _scene: THREE.Scene;
  private _physics: PhysicsWorld;
  private _assetLoader: AssetLoader;

  private _meshes: THREE.Mesh[] = [];
  private _interactables: IInteractable[] = [];

  // Interactable Pillar Entities
  private _consoleRunes: THREE.Mesh[] = [];
  private _consoleLights: THREE.PointLight[] = [];

  constructor(scene: THREE.Scene, physics: PhysicsWorld, assetLoader: AssetLoader) {
    this._scene = scene;
    this._physics = physics;
    this._assetLoader = assetLoader;

    this.buildCourse();
  }

  private buildCourse(): void {
    const gridTexture = this._assetLoader.createProceduralGridTexture(1024);
    gridTexture.repeat.set(20, 20);

    const stoneMat = new THREE.MeshStandardMaterial({
      color: 0x1f2937,
      roughness: 0.8,
      metalness: 0.2,
      map: gridTexture,
    });

    const woodMat = new THREE.MeshStandardMaterial({
      color: 0x3b2d20,
      roughness: 0.7,
      metalness: 0.1,
    });

    const ancientGoldMat = new THREE.MeshStandardMaterial({
      color: 0xd4a373,
      metalness: 0.8,
      roughness: 0.3,
    });

    // 1. Large Ground Plane
    const groundHalf = new THREE.Vector3(40, 0.5, 40);
    const groundGeo = new THREE.BoxGeometry(groundHalf.x * 2, groundHalf.y * 2, groundHalf.z * 2);
    const groundMesh = new THREE.Mesh(groundGeo, stoneMat);
    groundMesh.position.set(0, -0.5, 0);
    groundMesh.receiveShadow = true;
    this._scene.add(groundMesh);
    this._meshes.push(groundMesh);
    this._physics.createStaticBox(groundMesh.position, groundHalf, groundMesh);

    // 2. Staircase (5 Steps, 0.2m rise each -> tests 0.35m autostep)
    const stepCount = 6;
    const stepWidth = 3.0;
    const stepHeight = 0.2;
    const stepDepth = 0.6;

    for (let i = 0; i < stepCount; i++) {
      const stepHalf = new THREE.Vector3(stepWidth * 0.5, stepHeight * 0.5, stepDepth * 0.5);
      const stepGeo = new THREE.BoxGeometry(stepHalf.x * 2, stepHalf.y * 2, stepHalf.z * 2);
      const stepMesh = new THREE.Mesh(stepGeo, stoneMat);
      stepMesh.position.set(8, (i + 0.5) * stepHeight, -4 - i * stepDepth);
      stepMesh.castShadow = true;
      stepMesh.receiveShadow = true;
      this._scene.add(stepMesh);
      this._meshes.push(stepMesh);
      this._physics.createStaticBox(stepMesh.position, stepHalf, stepMesh);
    }

    // Platform at top of stairs
    const platHalf = new THREE.Vector3(stepWidth * 0.5, stepHeight * 0.5, 2.0);
    const platMesh = new THREE.Mesh(
      new THREE.BoxGeometry(platHalf.x * 2, platHalf.y * 2, platHalf.z * 2),
      stoneMat
    );
    platMesh.position.set(8, stepCount * stepHeight - stepHeight * 0.5, -4 - stepCount * stepDepth - 2.0);
    platMesh.castShadow = true;
    platMesh.receiveShadow = true;
    this._scene.add(platMesh);
    this._meshes.push(platMesh);
    this._physics.createStaticBox(platMesh.position, platHalf, platMesh);

    // 3. Slope Ramps (30-degree and 45-degree slope testing)
    // 30 degree ramp
    const rampLength = 6.0;
    const rampHeight = 3.0;
    const rampHalf = new THREE.Vector3(1.5, 0.2, rampLength * 0.5);
    const rampMesh = new THREE.Mesh(new THREE.BoxGeometry(rampHalf.x * 2, rampHalf.y * 2, rampHalf.z * 2), stoneMat);
    rampMesh.position.set(-8, 1.4, -4);
    rampMesh.rotation.x = Math.atan2(rampHeight, rampLength); // ~26.5 deg
    rampMesh.castShadow = true;
    rampMesh.receiveShadow = true;
    this._scene.add(rampMesh);
    this._meshes.push(rampMesh);
    this._physics.createStaticBox(rampMesh.position, rampHalf, rampMesh);

    // 4. Low-Clearance Crouch Tunnel (Height: 1.35m -> forces crouch!)
    const tunnelRoofHalf = new THREE.Vector3(2.5, 0.2, 3.0);
    const tunnelRoofMesh = new THREE.Mesh(
      new THREE.BoxGeometry(tunnelRoofHalf.x * 2, tunnelRoofHalf.y * 2, tunnelRoofHalf.z * 2),
      stoneMat
    );
    // Clearance under roof: 1.3m (player height is 1.75m standing, 1.05m crouching)
    tunnelRoofMesh.position.set(0, 1.4, -12);
    tunnelRoofMesh.castShadow = true;
    tunnelRoofMesh.receiveShadow = true;
    this._scene.add(tunnelRoofMesh);
    this._meshes.push(tunnelRoofMesh);
    this._physics.createStaticBox(tunnelRoofMesh.position, tunnelRoofHalf, tunnelRoofMesh);

    // Tunnel Support Walls
    const wallHalf = new THREE.Vector3(0.2, 0.7, 3.0);
    const leftWall = new THREE.Mesh(new THREE.BoxGeometry(wallHalf.x * 2, wallHalf.y * 2, wallHalf.z * 2), stoneMat);
    leftWall.position.set(-2.3, 0.7, -12);
    this._scene.add(leftWall);
    this._meshes.push(leftWall);
    this._physics.createStaticBox(leftWall.position, wallHalf, leftWall);

    const rightWall = new THREE.Mesh(new THREE.BoxGeometry(wallHalf.x * 2, wallHalf.y * 2, wallHalf.z * 2), stoneMat);
    rightWall.position.set(2.3, 0.7, -12);
    this._scene.add(rightWall);
    this._meshes.push(rightWall);
    this._physics.createStaticBox(rightWall.position, wallHalf, rightWall);

    // 5. Parkour Jump Gaps (Elevated pillars with 2.2m jumping gap)
    const pillarHalf = new THREE.Vector3(1.2, 1.0, 1.2);
    const pillar1 = new THREE.Mesh(new THREE.BoxGeometry(pillarHalf.x * 2, pillarHalf.y * 2, pillarHalf.z * 2), stoneMat);
    pillar1.position.set(-6, 1.0, 6);
    pillar1.castShadow = true;
    pillar1.receiveShadow = true;
    this._scene.add(pillar1);
    this._meshes.push(pillar1);
    this._physics.createStaticBox(pillar1.position, pillarHalf, pillar1);

    const pillar2 = new THREE.Mesh(new THREE.BoxGeometry(pillarHalf.x * 2, pillarHalf.y * 2, pillarHalf.z * 2), stoneMat);
    pillar2.position.set(-6, 1.0, 10); // 4m center distance - 2.4m = 1.6m gap (clean jump)
    pillar2.castShadow = true;
    pillar2.receiveShadow = true;
    this._scene.add(pillar2);
    this._meshes.push(pillar2);
    this._physics.createStaticBox(pillar2.position, pillarHalf, pillar2);

    // 6. Pushable Dynamic Physics Crates
    for (let c = 0; c < 3; c++) {
      const crateHalf = new THREE.Vector3(0.4, 0.4, 0.4);
      const crateMesh = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.8, 0.8), woodMat);
      crateMesh.position.set(2 + c * 1.2, 1.0 + c * 0.9, 4);
      crateMesh.castShadow = true;
      crateMesh.receiveShadow = true;
      this._scene.add(crateMesh);
      this._meshes.push(crateMesh);
      this._physics.createDynamicBox(crateMesh.position, crateHalf, 8.0, crateMesh);
    }

    // 7. Interactable Ancient Optical Obelisks (Consoles)
    this.createInteractableConsole(new THREE.Vector3(0, 0, 4), 'Console Alpha', ancientGoldMat);
    this.createInteractableConsole(new THREE.Vector3(8, stepCount * stepHeight, -10), 'High Vista Terminal', ancientGoldMat);
  }

  private createInteractableConsole(
    pos: THREE.Vector3,
    name: string,
    baseMat: THREE.Material
  ): void {
    const group = new THREE.Group();
    group.position.copy(pos);

    // Pillar Base
    const baseGeo = new THREE.CylinderGeometry(0.35, 0.45, 1.1, 8);
    const baseMesh = new THREE.Mesh(baseGeo, baseMat);
    baseMesh.position.y = 0.55;
    baseMesh.castShadow = true;
    baseMesh.receiveShadow = true;
    group.add(baseMesh);

    // Optical Rune Ring (Luminescent)
    const runeGeo = new THREE.TorusGeometry(0.28, 0.04, 12, 24);
    const runeMat = new THREE.MeshStandardMaterial({
      color: 0x58a6ff,
      emissive: 0x1f6feb,
      emissiveIntensity: 0.8,
      metalness: 0.9,
      roughness: 0.2,
    });
    const runeMesh = new THREE.Mesh(runeGeo, runeMat);
    runeMesh.rotation.x = Math.PI / 2;
    runeMesh.position.y = 1.15;
    group.add(runeMesh);
    this._consoleRunes.push(runeMesh);

    // Point light on console
    const consoleLight = new THREE.PointLight(0x58a6ff, 1.2, 6);
    consoleLight.position.y = 1.3;
    group.add(consoleLight);
    this._consoleLights.push(consoleLight);

    this._scene.add(group);

    // Physics static collider with IInteractable userData
    let isActive = false;
    const interactableData: IInteractable = {
      name,
      promptText: 'Activate Optical Harmonizer',
      canInteract: () => true,
      onInteract: () => {
        isActive = !isActive;
        consoleLight.intensity = isActive ? 3.5 : 0.8;
        consoleLight.color.setHex(isActive ? 0x3fb950 : 0x58a6ff);
        runeMat.emissive.setHex(isActive ? 0x2ea043 : 0x1f6feb);
        runeMat.emissiveIntensity = isActive ? 3.0 : 0.8;
        interactableData.promptText = isActive ? 'Deactivate Harmonizer' : 'Activate Optical Harmonizer';
        console.info(`[Interactable] '${name}' toggled state to: ${isActive ? 'ACTIVE' : 'IDLE'}`);
      },
      onHoverEnter: () => {
        runeMat.emissiveIntensity = isActive ? 4.0 : 1.8;
      },
      onHoverExit: () => {
        runeMat.emissiveIntensity = isActive ? 3.0 : 0.8;
      },
    };

    const halfExtents = new THREE.Vector3(0.45, 0.6, 0.45);
    const boxPos = new THREE.Vector3(pos.x, pos.y + 0.6, pos.z);
    this._physics.createStaticBox(boxPos, halfExtents, group, interactableData);
    this._interactables.push(interactableData);
  }

  public update(deltaTime: number): void {
    // Subtle rotation on console runes
    for (const rune of this._consoleRunes) {
      rune.rotation.z += deltaTime * 0.5;
    }
  }

  public dispose(): void {
    for (const m of this._meshes) {
      m.geometry.dispose();
      if (Array.isArray(m.material)) {
        m.material.forEach((mat) => mat.dispose());
      } else {
        m.material.dispose();
      }
    }
  }
}
