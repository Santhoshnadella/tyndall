import * as THREE from 'three';
import { PhysicsWorld } from '../../engine/physics/PhysicsWorld';
import { InputManager } from '../../engine/input/InputManager';

export interface IInteractable {
  name: string;
  promptText: string;
  canInteract(): boolean;
  onInteract(): void;
  onHoverEnter?(): void;
  onHoverExit?(): void;
}

/**
 * TYNDALL — Interaction Manager
 * Performs continuous center-screen raycasting to detect interactable world objects,
 * updates HUD prompts, and executes interactions on user input ([E] key / Left click).
 */
export class InteractionManager {
  private _camera: THREE.PerspectiveCamera;
  private _physicsWorld: PhysicsWorld;
  private _input: InputManager;

  public maxInteractionDistance: number = 3.2; // meters
  private _currentHoverTarget: IInteractable | null = null;
  private _currentHitPoint = new THREE.Vector3();
  private _onInteractCallback?: (target: IInteractable) => void;

  constructor(
    camera: THREE.PerspectiveCamera,
    physicsWorld: PhysicsWorld,
    input: InputManager
  ) {
    this._camera = camera;
    this._physicsWorld = physicsWorld;
    this._input = input;
  }

  public setOnInteract(callback: (target: IInteractable) => void): void {
    this._onInteractCallback = callback;
  }

  public update(): void {
    // 1. Raycast forward from camera center
    const origin = this._camera.position;
    const direction = new THREE.Vector3();
    this._camera.getWorldDirection(direction);

    const hit = this._physicsWorld.castRay(origin, direction, this.maxInteractionDistance);

    let foundInteractable: IInteractable | null = null;
    if (hit && hit.userData && typeof hit.userData.onInteract === 'function') {
      foundInteractable = hit.userData as IInteractable;
      this._currentHitPoint.copy(hit.point);
    }

    // 2. Handle Hover Transitions
    if (foundInteractable !== this._currentHoverTarget) {
      if (this._currentHoverTarget && this._currentHoverTarget.onHoverExit) {
        this._currentHoverTarget.onHoverExit();
      }
      this._currentHoverTarget = foundInteractable;
      if (this._currentHoverTarget && this._currentHoverTarget.onHoverEnter) {
        this._currentHoverTarget.onHoverEnter();
      }
    }

    // 3. Check for Interaction Trigger (Key E or Left Click when in pointer lock)
    if (this._currentHoverTarget && this._currentHoverTarget.canInteract()) {
      const triggered = this._input.isKeyPressed('KeyE') || 
        (this._input.isPointerLocked && this._input.isMouseButtonDown(0) && this._input.isKeyPressed('KeyE'));

      if (triggered) {
        this._currentHoverTarget.onInteract();
        if (this._onInteractCallback) {
          this._onInteractCallback(this._currentHoverTarget);
        }
      }
    }
  }

  public get currentHoverTarget(): IInteractable | null {
    return this._currentHoverTarget;
  }

  public get currentHitPoint(): THREE.Vector3 {
    return this._currentHitPoint;
  }
}
