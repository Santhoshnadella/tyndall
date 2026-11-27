import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as THREE from 'three';
import { PhysicsWorld } from '../../src/engine/physics/PhysicsWorld';

describe('PhysicsWorld Subsystem (Rapier 3D WASM)', () => {
  let physics: PhysicsWorld;

  beforeEach(async () => {
    physics = new PhysicsWorld();
    await physics.initialize({ x: 0, y: -9.81, z: 0 });
  });

  afterEach(() => {
    physics.dispose();
  });

  it('initializes Rapier 3D WASM physics world', () => {
    expect(physics.isInitialized).toBe(true);
    expect(physics.rawWorld).toBeDefined();
  });

  it('creates static box colliders and performs raycast hit detection', () => {
    const pos = new THREE.Vector3(0, 0, 0);
    const half = new THREE.Vector3(5, 0.5, 5);
    physics.createStaticBox(pos, half, undefined, { name: 'Ground' });

    // Cast ray downward from y=5 towards ground at y=0
    const origin = new THREE.Vector3(0, 5, 0);
    const dir = new THREE.Vector3(0, -1, 0);
    const hit = physics.castRay(origin, dir, 10);

    expect(hit).not.toBeNull();
    expect(hit!.distance).toBeCloseTo(4.5, 2); // 5.0 - 0.5 = 4.5
    expect(hit!.normal.y).toBeCloseTo(1.0, 2);
    expect(hit!.userData?.name).toBe('Ground');
  });

  it('creates dynamic rigid bodies and advances simulation steps', () => {
    const pos = new THREE.Vector3(0, 10, 0);
    const half = new THREE.Vector3(0.5, 0.5, 0.5);
    const { body } = physics.createDynamicBox(pos, half, 5.0);

    const initialY = body.translation().y;
    expect(initialY).toBeCloseTo(10.0, 2);

    // Step physics forward 10 frames
    for (let i = 0; i < 10; i++) {
      physics.step(1 / 60);
    }

    const newY = body.translation().y;
    expect(newY).toBeLessThan(initialY); // Body fell under gravity
  });
});
