import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as THREE from 'three';
import { PhysicsWorld } from '../../src/engine/physics/PhysicsWorld';
import { InputManager } from '../../src/engine/input/InputManager';
import { FirstPersonController } from '../../src/gameplay/player/FirstPersonController';

describe('FirstPersonController Subsystem', () => {
  let camera: THREE.PerspectiveCamera;
  let physics: PhysicsWorld;
  let input: InputManager;
  let controller: FirstPersonController;

  beforeEach(async () => {
    camera = new THREE.PerspectiveCamera(75, 16 / 9, 0.1, 1000);
    physics = new PhysicsWorld();
    await physics.initialize();
    input = new InputManager();

    // Create ground plane so controller doesn't fall
    physics.createStaticBox(new THREE.Vector3(0, 0, 0), new THREE.Vector3(20, 0.5, 20));

    controller = new FirstPersonController(camera, physics, input, new THREE.Vector3(0, 1.0, 0));
  });

  afterEach(() => {
    controller.dispose();
    physics.dispose();
    input.dispose();
  });

  it('initializes with standing dimensions and grounded state', () => {
    expect(controller.standingHeight).toBe(1.75);
    expect(controller.crouchingHeight).toBe(1.05);
    expect(controller.movementState).toBe('IDLE');
    expect(controller.isCrouching).toBe(false);
  });

  it('updates position and eye height smoothly', () => {
    controller.update(1 / 60);
    expect(camera.position.y).toBeGreaterThan(1.0);
  });

  it('triggers footstep callback after travel threshold', () => {
    let footstepCalled = false;
    controller.onFootstep = () => {
      footstepCalled = true;
    };

    // Simulate forward walk with KeyW pressed
    (input as any)._keysDown.add('KeyW');

    for (let i = 0; i < 40; i++) {
      controller.update(1 / 60);
    }

    expect(footstepCalled).toBe(true);
  });
});
