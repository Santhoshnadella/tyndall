import * as THREE from 'three';
import { MovementState } from './FirstPersonController';

/**
 * TYNDALL — Viewmodel Hands Rig
 * Implements visible protagonist hands and arms with natural idle breathing sway,
 * locomotion inertia, sprint lowering, jump reactions, and interaction reach animations.
 */
export class ViewmodelHands {
  private _rootGroup: THREE.Group;
  private _leftArmGroup: THREE.Group;
  private _rightArmGroup: THREE.Group;

  // Meshes
  private _leftForearmMesh: THREE.Mesh;
  private _rightForearmMesh: THREE.Mesh;
  private _leftHandMesh: THREE.Mesh;
  private _rightHandMesh: THREE.Mesh;

  // Procedural Animation State
  private _animTimer: number = 0;
  private _swayOffset = new THREE.Vector3();
  private _inertiaRotation = new THREE.Euler();
  private _reachIntensity: number = 0;

  constructor() {
    this._rootGroup = new THREE.Group();
    this._rootGroup.name = 'ViewmodelHandsRoot';

    this._leftArmGroup = new THREE.Group();
    this._rightArmGroup = new THREE.Group();

    // Default viewmodel mesh creation with stylized ancient explorer attire
    const skinMat = new THREE.MeshStandardMaterial({
      color: 0xd4a373,
      roughness: 0.7,
      metalness: 0.1,
    });

    const sleeveMat = new THREE.MeshStandardMaterial({
      color: 0x2b3a4a, // Dark matte ancient linen
      roughness: 0.9,
      metalness: 0.05,
    });

    // Left Forearm & Hand
    const forearmGeo = new THREE.CylinderGeometry(0.045, 0.055, 0.35, 12);
    forearmGeo.rotateX(Math.PI / 2);
    this._leftForearmMesh = new THREE.Mesh(forearmGeo, sleeveMat);
    this._leftForearmMesh.position.set(-0.24, -0.22, -0.42);
    this._leftArmGroup.add(this._leftForearmMesh);

    const handGeo = new THREE.BoxGeometry(0.08, 0.04, 0.12);
    this._leftHandMesh = new THREE.Mesh(handGeo, skinMat);
    this._leftHandMesh.position.set(-0.24, -0.20, -0.58);
    this._leftArmGroup.add(this._leftHandMesh);

    // Right Forearm & Hand
    this._rightForearmMesh = new THREE.Mesh(forearmGeo, sleeveMat);
    this._rightForearmMesh.position.set(0.24, -0.22, -0.42);
    this._rightArmGroup.add(this._rightForearmMesh);

    this._rightHandMesh = new THREE.Mesh(handGeo, skinMat);
    this._rightHandMesh.position.set(0.24, -0.20, -0.58);
    this._rightArmGroup.add(this._rightHandMesh);

    this._rootGroup.add(this._leftArmGroup);
    this._rootGroup.add(this._rightArmGroup);
  }

  public attachToCamera(camera: THREE.Camera): void {
    camera.add(this._rootGroup);
  }

  public triggerReachAnimation(): void {
    this._reachIntensity = 1.0;
  }

  public update(
    deltaTime: number,
    state: MovementState,
    mouseDeltaX: number,
    mouseDeltaY: number
  ): void {
    this._animTimer += deltaTime;

    // 1. Mouse Look Inertia (Hands slightly lag behind quick mouse pans)
    const inertiaTargetX = -mouseDeltaY * 0.0008;
    const inertiaTargetY = -mouseDeltaX * 0.0008;

    this._inertiaRotation.x += (inertiaTargetX - this._inertiaRotation.x) * Math.min(1.0, 15.0 * deltaTime);
    this._inertiaRotation.y += (inertiaTargetY - this._inertiaRotation.y) * Math.min(1.0, 15.0 * deltaTime);

    // 2. Idle Breathing Sway
    const breatheY = Math.sin(this._animTimer * 2.0) * 0.006;
    const breatheX = Math.cos(this._animTimer * 1.0) * 0.003;

    // 3. Locomotion Movement Bob
    let bobY = 0;
    let bobX = 0;

    if (state === 'WALK') {
      bobY = Math.sin(this._animTimer * 8.0) * 0.015;
      bobX = Math.cos(this._animTimer * 4.0) * 0.012;
    } else if (state === 'SPRINT') {
      // Lower and pump hands during sprint
      bobY = Math.sin(this._animTimer * 12.0) * 0.035 - 0.08;
      bobX = Math.cos(this._animTimer * 6.0) * 0.025;
    } else if (state === 'CROUCH') {
      bobY = Math.sin(this._animTimer * 6.0) * 0.008 + 0.02;
      bobX = Math.cos(this._animTimer * 3.0) * 0.006;
    } else if (state === 'AIR') {
      // Lift hands slightly when airborne
      bobY = 0.04;
    }

    // 4. Interaction Reach Extension
    if (this._reachIntensity > 0) {
      this._reachIntensity = Math.max(0, this._reachIntensity - deltaTime * 4.0);
    }
    const reachOffsetZ = -Math.sin(this._reachIntensity * Math.PI) * 0.15;
    const reachOffsetY = Math.sin(this._reachIntensity * Math.PI) * 0.08;

    // 5. Apply Offsets to Root Group
    this._swayOffset.set(breatheX + bobX, breatheY + bobY + reachOffsetY, reachOffsetZ);

    this._rootGroup.position.copy(this._swayOffset);
    this._rootGroup.rotation.set(
      this._inertiaRotation.x,
      this._inertiaRotation.y,
      0
    );

    // Individual arm natural counter-rotation
    this._leftArmGroup.rotation.z = Math.sin(this._animTimer * 1.5) * 0.03;
    this._rightArmGroup.rotation.z = -Math.sin(this._animTimer * 1.5) * 0.03;
  }

  public get rootGroup(): THREE.Group {
    return this._rootGroup;
  }

  public dispose(): void {
    this._leftForearmMesh.geometry.dispose();
    (this._leftForearmMesh.material as THREE.Material).dispose();

    this._leftHandMesh.geometry.dispose();
    (this._leftHandMesh.material as THREE.Material).dispose();

    this._rightForearmMesh.geometry.dispose();
    (this._rightForearmMesh.material as THREE.Material).dispose();

    this._rightHandMesh.geometry.dispose();
    (this._rightHandMesh.material as THREE.Material).dispose();
  }
}
