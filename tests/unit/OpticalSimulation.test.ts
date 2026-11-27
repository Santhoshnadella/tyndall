import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as THREE from 'three';
import { OpticalSimulationManager } from '../../src/gameplay/optical/OpticalSimulationManager';
import { OpticalLightSource, OpticalMirror } from '../../src/gameplay/optical/OpticalComponents';
import { PhysicsWorld } from '../../src/engine/physics/PhysicsWorld';
import { SpectralChannel, OpticalRay } from '../../src/gameplay/optical/OpticalTypes';

describe('Optical Simulation Engine & Loop Clamping', () => {
  let scene: THREE.Scene;
  let physics: PhysicsWorld;
  let simulation: OpticalSimulationManager;

  beforeEach(async () => {
    scene = new THREE.Scene();
    physics = new PhysicsWorld();
    await physics.initialize();
    simulation = new OpticalSimulationManager(scene, physics);
  });

  afterEach(() => {
    simulation.dispose();
    physics.dispose();
  });

  it('calculates correct specular reflection angle on 45-degree mirror', () => {
    // Incident ray along +X (1, 0, 0)
    const ray: OpticalRay = {
      origin: new THREE.Vector3(-5, 0, 0),
      direction: new THREE.Vector3(1, 0, 0),
      wavelength: SpectralChannel.WHITE,
      intensity: 1.0,
      bounceIndex: 0,
    };

    // Mirror facing (-1, 0, 1) normalized -> 45 degree angle
    const mirrorNormal = new THREE.Vector3(-1, 0, 1).normalize();
    const mirror = new OpticalMirror('M1', 'Test Mirror', new THREE.Vector3(0, 0, 0), mirrorNormal);

    const hitPoint = new THREE.Vector3(0, 0, 0);
    const reflected = mirror.handleRayIntersection(ray, hitPoint, mirrorNormal);

    expect(reflected.length).toBe(1);
    const outRay = reflected[0];
    // With incident (1, 0, 0) and normal (-1/sqrt(2), 0, 1/sqrt(2)), reflected ray should be (0, 0, 1) along +Z
    expect(outRay.direction.x).toBeCloseTo(0, 3);
    expect(outRay.direction.z).toBeCloseTo(1.0, 3);
    expect(outRay.intensity).toBeCloseTo(0.95, 2); // 5% reflectance loss
    expect(outRay.bounceIndex).toBe(1);
  });

  it('guarantees deterministic loop termination at MAX_RAY_DEPTH (16 bounces) between parallel mirrors', () => {
    // Two mirrors facing each other directly
    // Mirror A at z = -5 facing +Z
    const mirrorA = new OpticalMirror('MA', 'Mirror A', new THREE.Vector3(0, 0, -5), new THREE.Vector3(0, 0, 1));
    physics.createStaticBox(mirrorA.position, new THREE.Vector3(1, 1, 0.1), undefined, mirrorA);
    simulation.registerComponent(mirrorA);

    // Mirror B at z = 5 facing -Z
    const mirrorB = new OpticalMirror('MB', 'Mirror B', new THREE.Vector3(0, 0, 5), new THREE.Vector3(0, 0, -1));
    physics.createStaticBox(mirrorB.position, new THREE.Vector3(1, 1, 0.1), undefined, mirrorB);
    simulation.registerComponent(mirrorB);

    // Light source between them pointing towards Mirror B
    const source = new OpticalLightSource('S1', 'Infinite Loop Test Source', new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0, 1));
    simulation.registerComponent(source);

    // Update simulation
    simulation.update(0.016);

    const segments = simulation.activeSegments;
    expect(segments.length).toBeLessThanOrEqual(OpticalSimulationManager.MAX_TOTAL_SEGMENTS);
    // Last segment should not exceed MAX_RAY_DEPTH
    expect(segments.length).toBeLessThanOrEqual(OpticalSimulationManager.MAX_RAY_DEPTH + 1);
  });
});
