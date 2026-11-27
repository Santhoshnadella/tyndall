import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as THREE from 'three';
import { PhysicsWorld } from '../../src/engine/physics/PhysicsWorld';
import { AetherExpansion } from '../../src/world/environments/aether/AetherExpansion';
import { SpectralChannel, OpticalRay } from '../../src/gameplay/optical/OpticalTypes';

describe('AetherExpansion — Realm 05 (E13, E14, E15)', () => {
  let scene: THREE.Scene;
  let physicsWorld: PhysicsWorld;
  let aetherExpansion: AetherExpansion;

  beforeEach(async () => {
    scene = new THREE.Scene();
    physicsWorld = new PhysicsWorld();
    await physicsWorld.initialize({ x: 0, y: -20, z: 0 });
    aetherExpansion = new AetherExpansion(scene, physicsWorld);
  });

  afterEach(() => {
    aetherExpansion?.dispose();
    physicsWorld?.dispose();
  });

  it('initializes all three expansion regions and validates component status', () => {
    expect(aetherExpansion.group).toBeDefined();
    expect(aetherExpansion.group.name).toBe('Realm05_Aether_Expansion');

    const e13 = aetherExpansion.group.getObjectByName('Region_E13_FloatingMeridian');
    const e14 = aetherExpansion.group.getObjectByName('Region_E14_InfiniteObservatory');
    const e15 = aetherExpansion.group.getObjectByName('Region_E15_LastSpectrum');

    expect(e13).toBeDefined();
    expect(e14).toBeDefined();
    expect(e15).toBeDefined();
    expect(aetherExpansion.rigidBodies.length).toBeGreaterThanOrEqual(10);

    const status = aetherExpansion.getStatus();
    expect(status.meridianArchipelagoActive).toBe(true);
    expect(status.cloudTunnelAccessible).toBe(true);
    expect(status.observatoryOrreryActive).toBe(true);
    expect(status.observatoryGateOpen).toBe(false);
    expect(status.lastSpectrumPrismsActive).toBe(true);
    expect(status.apexSpectrumSynthesized).toBe(false);
  });

  it('Region E13: The Floating Meridian > verifies physics colliders for sky-island, crawlway, and ribbon bridge', () => {
    // Arrival sky-island floor at World (0, 48.0, -140), top deck at 49.5m
    const islandHit = physicsWorld.castRay(
      new THREE.Vector3(0, 55.0, -140.0),
      new THREE.Vector3(0, -1, 0),
      20.0
    );
    expect(islandHit).not.toBeNull();
    expect(islandHit!.point.y).toBeCloseTo(49.5, 0.2);

    // Crawlway floor at World (0, 48.5, -170), top at 48.7m
    const crawlFloorHit = physicsWorld.castRay(
      new THREE.Vector3(0, 49.5, -170.0),
      new THREE.Vector3(0, -1, 0),
      5.0
    );
    expect(crawlFloorHit).not.toBeNull();
    expect(crawlFloorHit!.point.y).toBeCloseTo(48.7, 0.2);

    // Crawlway ceiling at World Y = 49.9 - halfHeight 0.2 = bottom at 49.7m
    const crawlCeilingHit = physicsWorld.castRay(
      new THREE.Vector3(0, 48.8, -170.0),
      new THREE.Vector3(0, 1, 0),
      5.0
    );
    expect(crawlCeilingHit).not.toBeNull();
    expect(crawlCeilingHit!.point.y).toBeCloseTo(49.7, 0.2);

    // Suspension bridge at World (0, 49.0, -200), top deck at 49.15m
    const bridgeHit = physicsWorld.castRay(
      new THREE.Vector3(0, 55.0, -200.0),
      new THREE.Vector3(0, -1, 0),
      15.0
    );
    expect(bridgeHit).not.toBeNull();
    expect(bridgeHit!.point.y).toBeCloseTo(49.15, 0.2);
  });

  it('Region E14: The Infinite Observatory > validates concourse floor and kinetic orrery updates', () => {
    // Raycast hits concourse deck at World (5.0, 55.0, -256.0) -> floor top at 50.0m (49.5 + 0.5)
    const concourseHit = physicsWorld.castRay(
      new THREE.Vector3(5.0, 55.0, -256.0),
      new THREE.Vector3(0, -1, 0),
      15.0
    );
    expect(concourseHit).not.toBeNull();
    expect(concourseHit!.point.y).toBeCloseTo(50.0, 0.2);

    // Central laser pylon at World (0, 52.0, -256.0)
    expect(aetherExpansion.celestialSource).not.toBeNull();

    // Verify orrery update does not throw
    expect(() => {
      aetherExpansion.update(0.016);
      aetherExpansion.update(0.016);
    }).not.toThrow();
  });

  it('Region E14: The Infinite Observatory > verifies 4 gimbal optical mirrors and userData registration', () => {
    expect(aetherExpansion.observatoryMirrors.length).toBe(4);

    // Raycast towards East mirror at World (12.0, 51.0, -256.0)
    const eastHit = physicsWorld.castRay(
      new THREE.Vector3(12.0, 51.0, -250.0),
      new THREE.Vector3(0, 0, -1),
      10.0
    );
    expect(eastHit).not.toBeNull();
    expect(eastHit!.userData).toBe(aetherExpansion.observatoryMirrors[1]);
  });

  it('Region E14: The Infinite Observatory > verifies Celestial Gate blocking collider and open function', () => {
    expect(aetherExpansion.isCelestialGateOpen).toBe(false);

    // Raycast towards Celestial Gate at World (0, 53.0, -270.0) -> North into gate at -276.0
    const gateHitBefore = physicsWorld.castRay(
      new THREE.Vector3(0, 53.0, -270.0),
      new THREE.Vector3(0, 0, -1),
      15.0
    );
    expect(gateHitBefore).not.toBeNull();

    // Open Celestial Gate
    aetherExpansion.openCelestialGate();
    expect(aetherExpansion.isCelestialGateOpen).toBe(true);

    // Raycast again: barrier collider removed
    const gateHitAfter = physicsWorld.castRay(
      new THREE.Vector3(0, 53.0, -270.0),
      new THREE.Vector3(0, 0, -1),
      10.0
    );
    expect(gateHitAfter).toBeNull();
  });

  it('Region E15: The Last Spectrum > validates Apex Dais and ascending photonic walkway colliders', () => {
    // Apex Dais floor at World (0, 64.5, -340), top deck at 65.5m (offset X by 5m to avoid center)
    const daisHit = physicsWorld.castRay(
      new THREE.Vector3(5.0, 75.0, -340.0),
      new THREE.Vector3(0, -1, 0),
      20.0
    );
    expect(daisHit).not.toBeNull();
    expect(daisHit!.point.y).toBeCloseTo(65.5, 0.2);

    // Ascending photonic ramp at World (0, 57.25, -301.0)
    const rampHit = physicsWorld.castRay(
      new THREE.Vector3(0, 65.0, -301.0),
      new THREE.Vector3(0, -1, 0),
      15.0
    );
    expect(rampHit).not.toBeNull();
    expect(rampHit!.point.y).toBeGreaterThan(50.0);
    expect(rampHit!.point.y).toBeLessThan(65.0);
  });

  it('Region E15: The Last Spectrum > verifies 3 synthesis prisms and Master Apex Receiver', () => {
    expect(aetherExpansion.synthesisPrisms.length).toBe(3);
    expect(aetherExpansion.apexReceiver).not.toBeNull();
    expect(aetherExpansion.isApexPuzzleSolved).toBe(false);

    // Raycast towards center prism at World (0, 66.2, -332.0)
    const prismHit = physicsWorld.castRay(
      new THREE.Vector3(0, 66.2, -328.0),
      new THREE.Vector3(0, 0, -1),
      8.0
    );
    expect(prismHit).not.toBeNull();
    expect(prismHit!.userData).toBe(aetherExpansion.synthesisPrisms[1]);

    // Raycast towards Master Apex Receiver at World (0, 66.5, -348.0)
    const receiverHit = physicsWorld.castRay(
      new THREE.Vector3(0, 66.5, -344.0),
      new THREE.Vector3(0, 0, -1),
      8.0
    );
    expect(receiverHit).not.toBeNull();
    expect(receiverHit!.userData).toBe(aetherExpansion.apexReceiver);
  });

  it('Region E15: The Last Spectrum > accumulates charge to 100% and triggers apex puzzle solution', () => {
    const receiver = aetherExpansion.apexReceiver;
    expect(receiver).not.toBeNull();

    const ray: OpticalRay = {
      origin: new THREE.Vector3(0, 66.5, -344),
      direction: new THREE.Vector3(0, 0, -1),
      wavelength: SpectralChannel.WHITE,
      intensity: 1.0,
      bounceIndex: 0,
    };

    // Frame 1: Hit receiver with ray and advance time
    receiver!.handleRayIntersection(ray);
    receiver!.update(0.5);
    expect(receiver!.energy).toBeCloseTo(0.4, 2);
    expect(receiver!.isActivated).toBe(false);

    // Frame 2: Hit receiver again and advance to 1.0 (100%)
    receiver!.handleRayIntersection(ray);
    receiver!.update(1.0);
    expect(receiver!.energy).toBe(1.0);
    expect(receiver!.isActivated).toBe(true);
    expect(aetherExpansion.isApexPuzzleSolved).toBe(true);
  });
});
