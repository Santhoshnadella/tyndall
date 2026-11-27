import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as THREE from 'three';
import { BlackMountainExpansion } from '../../src/world/environments/blackmountain/BlackMountainExpansion';
import { PhysicsWorld } from '../../src/engine/physics/PhysicsWorld';
import { AssetLoader } from '../../src/engine/assets/AssetLoader';
import { OpticalSimulationManager } from '../../src/gameplay/optical/OpticalSimulationManager';
import { RegionalPuzzleNetwork } from '../../src/gameplay/puzzle/RegionalPuzzleNetwork';
import { SpectralChannel } from '../../src/gameplay/optical/OpticalTypes';

describe('BlackMountainExpansion — Realm 04 (E10, E11, E12)', () => {
  let scene: THREE.Scene;
  let physics: PhysicsWorld;
  let assetLoader: AssetLoader;
  let opticalSimulation: OpticalSimulationManager;
  let puzzleNetwork: RegionalPuzzleNetwork;
  let expansion: BlackMountainExpansion;

  beforeEach(async () => {
    scene = new THREE.Scene();
    physics = new PhysicsWorld();
    await physics.initialize();
    assetLoader = new AssetLoader();
    opticalSimulation = new OpticalSimulationManager(scene, physics);
    puzzleNetwork = new RegionalPuzzleNetwork();

    expansion = new BlackMountainExpansion(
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
    expect(status.ashenPlateauActive).toBe(true);
    expect(status.rockfallTunnelAccessible).toBe(true);
    expect(status.emberLabyrinthActive).toBe(true);
    expect(status.emberBatteryEnergized).toBe(false);
    expect(status.corePrismsActive).toBe(true);
    expect(status.coreBeaconEnergized).toBe(false);
  });

  describe('Region E10: The Ashen Valley', () => {
    it('verifies physics colliders for obsidian plateau and rockfall crouch tunnel', () => {
      // Raycast down on Ashen Plateau floor away from altar at world (270.0, 30.0, 15.0)
      const plateauHit = physics.castRay(
        new THREE.Vector3(270.0, 30.0, 15.0),
        new THREE.Vector3(0, -1, 0),
        10.0
      );
      expect(plateauHit).not.toBeNull();
      expect(plateauHit!.point.y).toBeCloseTo(25.0, 0.4);

      // Verify low-clearance rockfall crouch tunnel overhead blocker at (241.0, 30.0, 15.0)
      const tunnelOverheadHit = physics.castRay(
        new THREE.Vector3(241.0, 30.0, 15.0),
        new THREE.Vector3(0, -1, 0),
        10.0
      );
      expect(tunnelOverheadHit).not.toBeNull();
      expect(tunnelOverheadHit!.point.y).toBeGreaterThan(26.0);
    });
  });

  describe('Region E11: The Ember Labyrinth', () => {
    it('instantiates photonic bridge, 3 rotatable obsidian mirrors and red light source', () => {
      // Raycast down on Photonic Crystalline Bridge away from center altar at (262.0, 28.0, 0.0) -> deck at 25.4m
      const bridgeHit = physics.castRay(
        new THREE.Vector3(262.0, 28.0, 0.0),
        new THREE.Vector3(0, -1, 0),
        10.0
      );
      expect(bridgeHit).not.toBeNull();
      expect(bridgeHit!.point.y).toBeCloseTo(25.4, 0.4);

      expect(expansion.emberMirrors.length).toBe(3);
      const m1 = expansion.emberMirrors[0];
      expect(m1.canInteract()).toBe(true);
      expect(m1.yawAngle).toBe(0);

      m1.onInteract();
      expect(m1.yawAngle).toBe(15);

      // Check red light emitter
      const source = opticalSimulation.getComponent('BM_CORE_SOURCE_01');
      expect(source).toBeDefined();
      expect(source!.type).toBe('SOURCE');
    });

    it('activates Ember Core Battery and lowers the caldera blast gate', () => {
      expect(expansion.isBlastGateOpen).toBe(false);
      const rec = expansion.emberReceiver;
      expect(rec).not.toBeNull();

      // Hit receiver with red light
      rec!.handleRayIntersection({
        origin: new THREE.Vector3(250, 30, 0),
        direction: new THREE.Vector3(0, -1, 0),
        wavelength: SpectralChannel.RED,
        intensity: 1.0,
        bounceIndex: 0,
      });

      rec!.update(1.5);
      expect(rec!.isActivated).toBe(true);
      expect(expansion.isBlastGateOpen).toBe(true);
    });
  });

  describe('Region E12: The Hollow Core', () => {
    it('creates caldera ring collider and 3 dispersive thermal prisms', () => {
      // Raycast on Caldera Ring at (256.0, 30.0, -60.0)
      const ringHit = physics.castRay(
        new THREE.Vector3(256.0, 30.0, -60.0),
        new THREE.Vector3(0, -1, 0),
        10.0
      );
      expect(ringHit).not.toBeNull();

      // Verify thermal prism dispersion
      const prism = opticalSimulation.getComponent('BM_CORE_PRISM_01');
      expect(prism).toBeDefined();
      expect(prism!.type).toBe('PRISM');

      const splitRays = prism!.handleRayIntersection(
        {
          origin: new THREE.Vector3(248, 27, -45),
          direction: new THREE.Vector3(0, 0, -1),
          wavelength: SpectralChannel.WHITE,
          intensity: 1.0,
          bounceIndex: 0,
        },
        new THREE.Vector3(248, 27, -52),
        new THREE.Vector3(0, 0, 1)
      );
      expect(splitRays.length).toBe(3);
    });

    it('energizes The Hollow Core Thermal Beacon and solves PUZZLE_BLACK_MOUNTAIN_FISSURE', () => {
      const puzzle = puzzleNetwork.getPuzzle('PUZZLE_BLACK_MOUNTAIN_FISSURE');
      expect(puzzle).toBeDefined();
      expect(puzzle!.isSolved).toBe(false);

      const beacon = expansion.coreBeaconReceptor;
      expect(beacon).not.toBeNull();

      // Hit beacon with coherent beam
      beacon!.handleRayIntersection({
        origin: new THREE.Vector3(256, 35, -60),
        direction: new THREE.Vector3(0, -1, 0),
        wavelength: SpectralChannel.RED,
        intensity: 1.0,
        bounceIndex: 0,
      });

      beacon!.update(1.5);
      expect(beacon!.isActivated).toBe(true);
      expect(expansion.isCoreBeaconEnergized).toBe(true);
      expect(puzzle!.isSolved).toBe(true);
    });
  });

  describe('Update & Clean Up', () => {
    it('updates thermal lava pulsation and focus ring rotation without throwing errors', () => {
      expect(() => expansion.update(0.016)).not.toThrow();
    });

    it('cleans up and unregisters optical components cleanly upon disposal', () => {
      expansion.dispose();
      expect(opticalSimulation.getComponent('BM_CORE_SOURCE_01')).toBeUndefined();
      expect(opticalSimulation.getComponent('BM_EMBER_MIRROR_01')).toBeUndefined();
      expect(opticalSimulation.getComponent('BM_EMBER_RECEIVER_01')).toBeUndefined();
      expect(opticalSimulation.getComponent('BM_CORE_PRISM_01')).toBeUndefined();
      expect(opticalSimulation.getComponent('BM_CORE_BEACON_RECEPTOR')).toBeUndefined();
    });
  });
});
