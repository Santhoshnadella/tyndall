import * as THREE from 'three';
import RAPIER from '@dimforge/rapier3d-compat';
import { PhysicsWorld } from '../../engine/physics/PhysicsWorld';
import { InputManager } from '../../engine/input/InputManager';

export type MovementState = 'IDLE' | 'WALK' | 'SPRINT' | 'CROUCH' | 'AIR';

export interface ControllerFootstepEvent {
  state: MovementState;
  position: THREE.Vector3;
  strideRatio: number;
}

/**
 * TYNDALL — First-Person Protagonist Controller
 * Implements grounded locomotion, sprint, crouch transitions, jumping,
 * collision resolution, camera look with smoothing, head bobbing, and footstep events.
 */
export class FirstPersonController {
  private _camera: THREE.PerspectiveCamera;
  private _physicsWorld: PhysicsWorld;
  private _input: InputManager;

  // Character Kinematics
  private _position = new THREE.Vector3(0, 2.0, 0);
  private _velocity = new THREE.Vector3();
  private _moveDirection = new THREE.Vector3();

  // Speeds (meters/second)
  public walkSpeed: number = 4.8;
  public sprintSpeed: number = 8.2;
  public crouchSpeed: number = 2.4;
  public jumpForce: number = 7.2;
  public gravity: number = -20.0;

  // Dimensions
  public standingHeight: number = 1.75;
  public crouchingHeight: number = 1.05;
  public playerRadius: number = 0.42;

  // Camera Pitch, Yaw & AA Smoothing (REVAMP-05)
  private _pitch: number = 0; // smoothed vertical (radians)
  private _yaw: number = 0;   // smoothed horizontal (radians)
  private _targetPitch: number = 0;
  private _targetYaw: number = 0;
  private _rollTilt: number = 0;
  public mouseSensitivity: number = 0.0022;
  public baseFov: number = 75;
  private _currentFov: number = 75;
  private _currentEyeHeight: number = 1.75;
  private _landingDipOffset: number = 0;

  // States
  private _isGrounded: boolean = true;
  private _wasGrounded: boolean = true;
  private _prevVerticalVelocity: number = 0;
  private _coyoteTimer: number = 0;
  private _isCrouching: boolean = false;
  private _movementState: MovementState = 'IDLE';

  // Head Bobbing & Footsteps
  private _bobTimer: number = 0;
  private _bobOffset = new THREE.Vector3();
  private _footstepDistanceCounter: number = 0;
  private _footstepThreshold: number = 2.2; // meters between footsteps
  public onFootstep?: (event: ControllerFootstepEvent) => void;

  // Rapier Character Controller
  private _characterController: RAPIER.KinematicCharacterController | null = null;
  private _capsuleCollider: RAPIER.Collider | null = null;
  private _capsuleBody: RAPIER.RigidBody | null = null;

  constructor(
    camera: THREE.PerspectiveCamera,
    physicsWorld: PhysicsWorld,
    input: InputManager,
    initialPosition = new THREE.Vector3(0, 1.5, 0)
  ) {
    this._camera = camera;
    this._physicsWorld = physicsWorld;
    this._input = input;
    this._position.copy(initialPosition);
    this._currentEyeHeight = this.standingHeight;
    this.baseFov = camera.fov || 75;
    this._currentFov = this.baseFov;

    this.setupPhysicsBody();
  }

  private setupPhysicsBody(): void {
    const world = this._physicsWorld.rawWorld;
    if (!world) return;

    // 1. Kinematic Position-Based Body
    const bodyDesc = RAPIER.RigidBodyDesc.kinematicPositionBased()
      .setTranslation(this._position.x, this._position.y, this._position.z);
    this._capsuleBody = world.createRigidBody(bodyDesc);

    // 2. Capsule Collider (cylinder height 0.9m + 2 hemispherical caps of radius 0.42m = ~1.74m total height)
    const halfHeight = (this.standingHeight - this.playerRadius * 2) * 0.5;
    const colliderDesc = RAPIER.ColliderDesc.capsule(halfHeight, this.playerRadius)
      .setFriction(0.0)
      .setRestitution(0.0);
    this._capsuleCollider = world.createCollider(colliderDesc, this._capsuleBody);
    (this._capsuleCollider as any).userData = { type: 'player' };

    // 3. Rapier Kinematic Character Controller
    // Configured for 45 deg max slope and 0.35m step offset for smooth stair climbing
    const offset = 0.02;
    this._characterController = world.createCharacterController(offset);
    this._characterController.enableAutostep(0.35, 0.2, true);
    this._characterController.setMaxSlopeClimbAngle((45 * Math.PI) / 180);
    this._characterController.setMinSlopeSlideAngle((50 * Math.PI) / 180);
    this._characterController.enableSnapToGround(0.3);
  }

  public update(deltaTime: number): void {
    this.handleMouseLook(deltaTime);
    this.handleMovement(deltaTime);
    this.updateCameraTransform(deltaTime);
  }

  private handleMouseLook(deltaTime: number): void {
    if (this._input.isPointerLocked) {
      this._targetYaw -= this._input.mouseDeltaX * this.mouseSensitivity;
      this._targetPitch -= this._input.mouseDeltaY * this.mouseSensitivity;

      // Clamp vertical pitch to +/- 88 degrees
      const maxPitch = (88 * Math.PI) / 180;
      this._targetPitch = Math.max(-maxPitch, Math.min(maxPitch, this._targetPitch));
    }

    // Frame-rate independent exponential smoothing for silky mouse look
    const lookSmooth = 1.0 - Math.exp(-32.0 * Math.min(deltaTime, 0.05));
    this._yaw += (this._targetYaw - this._yaw) * lookSmooth;
    this._pitch += (this._targetPitch - this._pitch) * lookSmooth;
  }

  private handleMovement(deltaTime: number): void {
    // 1. Toggle or Hold Crouch
    const wantsCrouch = this._input.isKeyDown('KeyC') || this._input.isKeyDown('ControlLeft');
    this._isCrouching = wantsCrouch;

    // 2. Sprint Check (Only forwards, not while crouching)
    const wantsSprint = this._input.isKeyDown('ShiftLeft') && !this._isCrouching && this._isGrounded;

    // 3. Movement Direction from WASD
    this._moveDirection.set(0, 0, 0);
    if (this._input.isKeyDown('KeyW') || this._input.isKeyDown('ArrowUp')) this._moveDirection.z -= 1;
    if (this._input.isKeyDown('KeyS') || this._input.isKeyDown('ArrowDown')) this._moveDirection.z += 1;
    if (this._input.isKeyDown('KeyA') || this._input.isKeyDown('ArrowLeft')) this._moveDirection.x -= 1;
    if (this._input.isKeyDown('KeyD') || this._input.isKeyDown('ArrowRight')) this._moveDirection.x += 1;

    // Determine target speed
    let targetSpeed = 0;
    const isMoving = this._moveDirection.lengthSq() > 0.001;

    if (isMoving) {
      this._moveDirection.normalize();
      if (this._isCrouching) {
        targetSpeed = this.crouchSpeed;
      } else if (wantsSprint && this._moveDirection.z < 0) {
        targetSpeed = this.sprintSpeed;
      } else {
        targetSpeed = this.walkSpeed;
      }
    }

    // Transform local WASD input into world horizontal movement
    const sinYaw = Math.sin(this._yaw);
    const cosYaw = Math.cos(this._yaw);

    const worldMoveX = (this._moveDirection.x * cosYaw + this._moveDirection.z * sinYaw) * targetSpeed;
    const worldMoveZ = (-this._moveDirection.x * sinYaw + this._moveDirection.z * cosYaw) * targetSpeed;

    // Acceleration / Deceleration smoothing
    const accelRate = this._isGrounded ? 14.0 : 4.0;
    this._velocity.x += (worldMoveX - this._velocity.x) * Math.min(1.0, accelRate * deltaTime);
    this._velocity.z += (worldMoveZ - this._velocity.z) * Math.min(1.0, accelRate * deltaTime);

    // 4. Vertical Velocity / Gravity, Coyote Time & Jumping
    this._wasGrounded = this._isGrounded;
    this._prevVerticalVelocity = this._velocity.y;

    if (this._isGrounded) {
      this._coyoteTimer = 0.12;
      this._velocity.y = -1.0; // Small negative velocity to keep grounded snap
    } else {
      this._coyoteTimer = Math.max(0, this._coyoteTimer - deltaTime);
      this._velocity.y += this.gravity * deltaTime;
      if (this._velocity.y < -35.0) this._velocity.y = -35.0;
    }

    if (this._input.isKeyPressed('Space') && !this._isCrouching && this._coyoteTimer > 0) {
      this._velocity.y = this.jumpForce;
      this._isGrounded = false;
      this._coyoteTimer = 0;
    }

    // 5. Physics Collision Movement via Rapier Character Controller
    const desiredTranslation = {
      x: this._velocity.x * deltaTime,
      y: this._velocity.y * deltaTime,
      z: this._velocity.z * deltaTime,
    };

    if (this._characterController && this._capsuleCollider && this._capsuleBody) {
      this._characterController.computeColliderMovement(this._capsuleCollider, desiredTranslation);

      const corrected = this._characterController.computedMovement();
      this._isGrounded = this._characterController.computedGrounded();

      // Update physical position
      this._position.x += corrected.x;
      this._position.y += corrected.y;
      this._position.z += corrected.z;

      this._capsuleBody.setNextKinematicTranslation({
        x: this._position.x,
        y: this._position.y,
        z: this._position.z,
      });
    } else {
      // Fallback simple integration if physics not yet loaded
      this._position.x += desiredTranslation.x;
      this._position.y += desiredTranslation.y;
      this._position.z += desiredTranslation.z;
      if (this._position.y <= 1.0) {
        this._position.y = 1.0;
        this._isGrounded = true;
        this._velocity.y = 0;
      }
    }

    // 6. Update Movement State
    if (!this._isGrounded) {
      this._movementState = 'AIR';
    } else if (this._isCrouching) {
      this._movementState = 'CROUCH';
    } else if (isMoving) {
      this._movementState = wantsSprint ? 'SPRINT' : 'WALK';
    } else {
      this._movementState = 'IDLE';
    }

    // 7. Track Footstep Distance
    if (this._isGrounded && isMoving) {
      const horizontalSpeed = Math.sqrt(this._velocity.x * this._velocity.x + this._velocity.z * this._velocity.z);
      const distTraveled = horizontalSpeed * deltaTime;
      this._footstepDistanceCounter += distTraveled;

      const threshold = this._movementState === 'SPRINT' ? this._footstepThreshold * 1.3 : this._footstepThreshold;
      if (this._footstepDistanceCounter >= threshold) {
        this._footstepDistanceCounter = 0;
        if (this.onFootstep) {
          this.onFootstep({
            state: this._movementState,
            position: this._position.clone(),
            strideRatio: horizontalSpeed / this.walkSpeed,
          });
        }
      }
    }
  }

  private updateCameraTransform(deltaTime: number): void {
    // Landing impact dip spring
    if (!this._wasGrounded && this._isGrounded && this._prevVerticalVelocity < -3.0) {
      this._landingDipOffset = Math.max(-0.24, this._prevVerticalVelocity * 0.014);
    }
    const springFactor = 1.0 - Math.exp(-14.0 * Math.min(deltaTime, 0.05));
    this._landingDipOffset += (0 - this._landingDipOffset) * springFactor;

    // Smooth eye height transition between standing and crouching
    const targetHeight = this._isCrouching ? this.crouchingHeight : this.standingHeight;
    this._currentEyeHeight += (targetHeight - this._currentEyeHeight) * Math.min(1.0, 12.0 * deltaTime);

    // Dynamic Sprint FOV Kick (75 -> 83 deg)
    const targetFov = this._movementState === 'SPRINT' ? this.baseFov + 8.0 : this.baseFov;
    const fovSmooth = 1.0 - Math.exp(-8.0 * Math.min(deltaTime, 0.05));
    const nextFov = this._currentFov + (targetFov - this._currentFov) * fovSmooth;
    if (Math.abs(nextFov - this._currentFov) > 0.01) {
      this._currentFov = nextFov;
      this._camera.fov = this._currentFov;
      this._camera.updateProjectionMatrix();
    }

    // Subtle Strafe Camera Roll Tilt (+/- 1.2 deg)
    const targetRoll = -this._moveDirection.x * 0.021;
    this._rollTilt += (targetRoll - this._rollTilt) * (1.0 - Math.exp(-10.0 * Math.min(deltaTime, 0.05)));

    // Natural Head-Bobbing
    const horizontalSpeed = Math.sqrt(this._velocity.x * this._velocity.x + this._velocity.z * this._velocity.z);
    if (this._isGrounded && horizontalSpeed > 0.5) {
      const bobFreq = this._movementState === 'SPRINT' ? 14.0 : 8.5;
      this._bobTimer += deltaTime * bobFreq;

      const bobAmountY = this._movementState === 'SPRINT' ? 0.055 : 0.035;
      const bobAmountX = this._movementState === 'SPRINT' ? 0.025 : 0.015;

      this._bobOffset.y = Math.sin(this._bobTimer) * bobAmountY;
      this._bobOffset.x = Math.cos(this._bobTimer * 0.5) * bobAmountX;
    } else {
      // Smoothly dampen bob back to center
      this._bobOffset.lerp(new THREE.Vector3(0, 0, 0), Math.min(1.0, 10.0 * deltaTime));
    }

    // Set camera position
    this._camera.position.set(
      this._position.x + this._bobOffset.x,
      this._position.y + this._currentEyeHeight + this._bobOffset.y + this._landingDipOffset,
      this._position.z
    );

    // Camera rotation using Euler YXZ + strafe roll
    const euler = new THREE.Euler(this._pitch, this._yaw, this._rollTilt, 'YXZ');
    this._camera.quaternion.setFromEuler(euler);
  }

  public get position(): THREE.Vector3 {
    return this._position;
  }

  public get velocity(): THREE.Vector3 {
    return this._velocity;
  }

  public get movementState(): MovementState {
    return this._movementState;
  }

  public get isGrounded(): boolean {
    return this._isGrounded;
  }

  public get isCrouching(): boolean {
    return this._isCrouching;
  }

  public get yaw(): number {
    return this._yaw;
  }

  public get pitch(): number {
    return this._pitch;
  }

  public setPosition(pos: THREE.Vector3): void {
    this._position.copy(pos);
    if (this._capsuleBody) {
      this._capsuleBody.setTranslation({ x: pos.x, y: pos.y, z: pos.z }, true);
    }
  }

  public dispose(): void {
    const world = this._physicsWorld.rawWorld;
    if (world) {
      if (this._capsuleCollider) world.removeCollider(this._capsuleCollider, false);
      if (this._capsuleBody) world.removeRigidBody(this._capsuleBody);
    }
  }
}
