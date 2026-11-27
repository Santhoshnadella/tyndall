import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as THREE from 'three';
import { VeilForestExpansion } from '../../src/world/environments/veilforest/VeilForestExpansion';
import { PhysicsWorld } from '../../src/engine/physics/PhysicsWorld';
import { AssetLoader } from '../../src/engine/assets/AssetLoader';
import { OpticalSimulationManager } from '../../src/gameplay/optical/OpticalSimulationManager';
import { RegionalPuzzleNetwork } from '../../src/gameplay/puzzle/RegionalPuzzleNetwork';
import { SpectralChannel } from '../../src/gameplay/optical/OpticalTypes';

describe('VeilForestExpansion — Realm 01 (E01, E02, E03)', () => {
  let scene: THREE.Scene;
  let physics: PhysicsWorld;
  let assetLoader: AssetLoader;
  let opticalSimulation: OpticalSimulationManager;
  let puzzleNetwork: RegionalPuzzleNetwork;
  let expansion: VeilForestExpansion;

  beforeEach(async () => {
    scene = new THREE.Scene();
    physics = new PhysicsWorld();
    await physics.initialize();
    assetLoader = new AssetLoader();
    opticalSimulation = new OpticalSimulationManager(scene, physics);
    puzzleNetwork = new RegionalPuzzleNetwork();

    expansion = new VeilForestExpansion(
      scene,
      physics,
      assetLoader,
      opticalSimulation,
      puzzleNetwork
    );
  });

  afterEach(() => {
    expansion.dispose();
    opticalSimulation.dispose();
    physics.dispose();
    assetLoader.dispose();
  });

  it('initializes all three expansion regions and validates component status', () => {
    const status = expansion.getStatus();
    expect(status.awakeningDaisActive).toBe(true);
    expect(status.tunnelAccessible).toBe(true);
    expect(status.cathedralMirrorsAligned).toBe(true);
    expect(status.canopyBridgesMounted).toBe(true);
    expect(status.canopyPrismsActive).toBe(true);
    expect(status.treeHeartEnergized).toBe(false);
  });

  describe('Region E01: The First Dawn Deepening', () => {
    it('creates awakening dais, inscribed columns and low-clearance crouch tunnel', () => {
      // Cast physics ray down towards Awakening Dais (-2, 5, 12)
      const daisHit = physics.castRay(
        new THREE.Vector3(-2.0, 5.0, 12.0),
        new THREE.Vector3(0, -1, 0),
        10.0
      );
      expect(daisHit).not.toBeNull();
      expect(daisHit!.point.y).toBeCloseTo(0.4, 0.2);

      // Verify low-clearance crouch tunnel overhead collider
      // Center at (4, 0, -1), overhead beam at y: 2.15, halfExtents 0.8 -> bottom edge ~1.35m
      const tunnelOverheadHit = physics.castRay(
        new THREE.Vector3(4.0, 5.0, -1.0),
        new THREE.Vector3(0, -1, 0),
        10.0
      );
      expect(tunnelOverheadHit).not.toBeNull();
      expect(tunnelOverheadHit!.point.y).toBeGreaterThan(1.3);
    });
  });

  describe('Region E02: Cathedral of Leaves', () => {
    it('instantiates 4-tier spiral walkway and rotatable optical mirrors', () => {
      expect(expansion.cathedralMirrors.length).toBe(4);

      // Verify each mirror is interactable and rotates
      const m1 = expansion.cathedralMirrors[0];
      expect(m1.canInteract()).toBe(true);
      expect(m1.yawAngle).toBe(0);

      m1.onInteract();
      expect(m1.yawAngle).toBe(15);

      // Verify static colliders for spiral walkways
      // Landing platform tier 1 is at radius 5.8, angle 0.3 -> ~ (31.54, 6.0, -30.29)
      const walkwayHit = physics.castRay(
        new THREE.Vector3(31.54, 10.0, -30.29),
        new THREE.Vector3(0, -1, 0),
        10.0
      );
      expect(walkwayHit).not.toBeNull();
    });

    it('activates Cathedral Root Battery and opens the root gate', () => {
      expect(expansion.isCathedralGateOpen).toBe(false);
      const rec = expansion.cathedralReceiver;
      expect(rec).not.toBeNull();

      // Simulate beam hit on receiver
      rec!.handleRayIntersection({
        origin: new THREE.Vector3(26, 5, -32),
        direction: new THREE.Vector3(0, -1, 0),
        wavelength: SpectralChannel.WHITE,
        intensity: 1.0,
        bounceIndex: 0,
      });

      // Update to accumulate charge
      rec!.update(1.5);
      expect(rec!.isActivated).toBe(true);
      expect(expansion.isCathedralGateOpen).toBe(true);
    });
  });

  describe('Region E03: The Forgotten Canopy', () => {
    it('creates high-altitude suspension canopy bridges at height 32m', () => {
      // Raycast down onto canopy bridge deck between Tree 1 and Cathedral
      // Midpoint between (-14, 32, -18) and (22, 32, -28) is (4, 32, -23)
      const bridgeHit = physics.castRay(
        new THREE.Vector3(4.0, 36.0, -23.0),
        new THREE.Vector3(0, -1, 0),
        10.0
      );
      expect(bridgeHit).not.toBeNull();
      expect(bridgeHit!.point.y).toBeCloseTo(32.15, 0.3);
    });

    it('registers dispersive prisms and splits white light into spectral channels', () => {
      const prismComp = opticalSimulation.getComponent('VF_CANOPY_PRISM_01');
      expect(prismComp).toBeDefined();
      expect(prismComp!.type).toBe('PRISM');

      // Test prism dispersion on white ray
      const outgoingRays = prismComp!.handleRayIntersection(
        {
          origin: new THREE.Vector3(-4, 33.2, -10),
          direction: new THREE.Vector3(0, 0, -1),
          wavelength: SpectralChannel.WHITE,
          intensity: 1.0,
          bounceIndex: 0,
        },
        new THREE.Vector3(-4, 33.2, -14),
        new THREE.Vector3(0, 0, 1)
      );

      // Should disperse into RED, GREEN, BLUE channels
      expect(outgoingRays.length).toBe(3);
      const wavelengths = outgoingRays.map((r) => r.wavelength);
      expect(wavelengths).toContain(SpectralChannel.RED);
      expect(wavelengths).toContain(SpectralChannel.GREEN);
      expect(wavelengths).toContain(SpectralChannel.BLUE);
    });

    it('energizes Colossal Tree Heart Nexus and solves regional canopy puzzle', () => {
      const puzzle = puzzleNetwork.getPuzzle('PUZZLE_VEIL_FOREST_CANOPY');
      expect(puzzle).toBeDefined();
      expect(puzzle!.isSolved).toBe(false);

      const heartRec = expansion.treeHeartReceiver;
      expect(heartRec).not.toBeNull();

      // Energize tree heart receiver
      heartRec!.handleRayIntersection({
        origin: new THREE.Vector3(0, 40, -5),
        direction: new THREE.Vector3(0, -1, 0),
        wavelength: SpectralChannel.WHITE,
        intensity: 1.0,
        bounceIndex: 0,
      });

      heartRec!.update(1.5);
      expect(heartRec!.isActivated).toBe(true);
      expect(expansion.isTreeHeartEnergized).toBe(true);
      expect(puzzle!.isSolved).toBe(true);
    });
  });

  describe('Update and Clean Up', () => {
    it('executes update cycle without throwing errors', () => {
      expect(() => expansion.update(0.016)).not.toThrow();
    });

    it('disposes cleanly and removes registered components', () => {
      expansion.dispose();
      expect(opticalSimulation.getComponent('VF_CAT_SOURCE_01')).toBeUndefined();
      expect(opticalSimulation.getComponent('VF_CAT_MIRROR_01')).toBeUndefined();
      expect(opticalSimulation.getComponent('VF_CANOPY_PRISM_01')).toBeUndefined();
      expect(opticalSimulation.getComponent('VF_CANOPY_HEART_RECEPTOR')).toBeUndefined();
    });
  });
});
