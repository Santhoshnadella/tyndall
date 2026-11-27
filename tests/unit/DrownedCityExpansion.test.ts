import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as THREE from 'three';
import { DrownedCityExpansion } from '../../src/world/environments/drownedcity/DrownedCityExpansion';
import { PhysicsWorld } from '../../src/engine/physics/PhysicsWorld';
import { AssetLoader } from '../../src/engine/assets/AssetLoader';
import { OpticalSimulationManager } from '../../src/gameplay/optical/OpticalSimulationManager';
import { RegionalPuzzleNetwork } from '../../src/gameplay/puzzle/RegionalPuzzleNetwork';
import { SpectralChannel } from '../../src/gameplay/optical/OpticalTypes';

describe('DrownedCityExpansion — Realm 03 (E07, E08, E09)', () => {
  let scene: THREE.Scene;
  let physics: PhysicsWorld;
  let assetLoader: AssetLoader;
  let opticalSimulation: OpticalSimulationManager;
  let puzzleNetwork: RegionalPuzzleNetwork;
  let expansion: DrownedCityExpansion;

  beforeEach(async () => {
    scene = new THREE.Scene();
    physics = new PhysicsWorld();
    await physics.initialize();
    assetLoader = new AssetLoader();
    opticalSimulation = new OpticalSimulationManager(scene, physics);
    puzzleNetwork = new RegionalPuzzleNetwork();

    expansion = new DrownedCityExpansion(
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
    expect(status.sunkenPlazaActive).toBe(true);
    expect(status.aqueductTunnelAccessible).toBe(true);
    expect(status.blueCathedralActive).toBe(true);
    expect(status.cathedralBatteryEnergized).toBe(false);
    expect(status.abyssalFiltersActive).toBe(true);
    expect(status.abyssalReceptorEnergized).toBe(false);
  });

  describe('Region E07: The Sunken District', () => {
    it('verifies physics colliders for basalt plaza and low-clearance aqueduct crouch tunnel', () => {
      // Raycast down on Submerged Basalt Plaza at world (10.0, -10.0, 266.0)
      const plazaHit = physics.castRay(
        new THREE.Vector3(10.0, -10.0, 266.0),
        new THREE.Vector3(0, -1, 0),
        10.0
      );
      expect(plazaHit).not.toBeNull();
      expect(plazaHit!.point.y).toBeCloseTo(-15.0, 0.3);

      // Verify low-clearance aqueduct crouch tunnel overhead collider
      // Tunnel at (12.0, -15.0, 241.0), overhead beam at y: -15.0 + 2.15 = -12.85, half-height 0.8 -> bottom edge ~ -13.65m
      const tunnelOverheadHit = physics.castRay(
        new THREE.Vector3(12.0, -10.0, 241.0),
        new THREE.Vector3(0, -1, 0),
        10.0
      );
      expect(tunnelOverheadHit).not.toBeNull();
      expect(tunnelOverheadHit!.point.y).toBeGreaterThan(-14.0);
    });
  });

  describe('Region E08: The Blue Cathedral', () => {
    it('instantiates 3 submerged rotatable amphora mirrors and central blue light source', () => {
      expect(expansion.cathedralMirrors.length).toBe(3);

      const m1 = expansion.cathedralMirrors[0];
      expect(m1.canInteract()).toBe(true);
      expect(m1.yawAngle).toBe(0);

      m1.onInteract();
      expect(m1.yawAngle).toBe(15);

      // Check central emitter pylon
      const source = opticalSimulation.getComponent('DC_CATH_SOURCE_01');
      expect(source).toBeDefined();
      expect(source!.type).toBe('SOURCE');
    });

    it('activates Cathedral Altar Battery and lowers the trench floodgate', () => {
      expect(expansion.isFloodgateOpen).toBe(false);
      const rec = expansion.cathedralReceiver;
      expect(rec).not.toBeNull();

      // Hit receiver with required blue light
      rec!.handleRayIntersection({
        origin: new THREE.Vector3(-6, -10, 256),
        direction: new THREE.Vector3(0, -1, 0),
        wavelength: SpectralChannel.BLUE,
        intensity: 1.0,
        bounceIndex: 0,
      });

      rec!.update(1.5);
      expect(rec!.isActivated).toBe(true);
      expect(expansion.isFloodgateOpen).toBe(true);
    });
  });

  describe('Region E09: The Abyssal Observatory', () => {
    it('creates abyssal trench floor collider and 3 optical filter prisms', () => {
      // Raycast down on Abyssal Trench floor at world (0, -15.0, 306.0) -> top surface at -22.6m
      const trenchHit = physics.castRay(
        new THREE.Vector3(0.0, -15.0, 306.0),
        new THREE.Vector3(0, -1, 0),
        15.0
      );
      expect(trenchHit).not.toBeNull();
      expect(trenchHit!.point.y).toBeCloseTo(-22.6, 0.2);

      // Verify optical prism dispersion
      const filterPrism = opticalSimulation.getComponent('DC_OBS_FILTER_01');
      expect(filterPrism).toBeDefined();
      expect(filterPrism!.type).toBe('PRISM');

      const splitRays = filterPrism!.handleRayIntersection(
        {
          origin: new THREE.Vector3(-8, -21.5, 290),
          direction: new THREE.Vector3(0, 0, 1),
          wavelength: SpectralChannel.WHITE,
          intensity: 1.0,
          bounceIndex: 0,
        },
        new THREE.Vector3(-8, -21.5, 298),
        new THREE.Vector3(0, 0, -1)
      );
      expect(splitRays.length).toBe(3);
    });

    it('energizes The Abyssal Nexus Receptor and solves PUZZLE_DROWNED_CITY_ALTAR', () => {
      const puzzle = puzzleNetwork.getPuzzle('PUZZLE_DROWNED_CITY_ALTAR');
      expect(puzzle).toBeDefined();
      expect(puzzle!.isSolved).toBe(false);

      const receptor = expansion.abyssalReceptor;
      expect(receptor).not.toBeNull();

      // Hit receptor with coherent light
      receptor!.handleRayIntersection({
        origin: new THREE.Vector3(0, -15, 316),
        direction: new THREE.Vector3(0, -1, 0),
        wavelength: SpectralChannel.BLUE,
        intensity: 1.0,
        bounceIndex: 0,
      });

      receptor!.update(1.5);
      expect(receptor!.isActivated).toBe(true);
      expect(expansion.isAbyssalReceptorEnergized).toBe(true);
      expect(puzzle!.isSolved).toBe(true);
    });
  });

  describe('Update & Clean Up', () => {
    it('updates bioluminescence and ring rotation without throwing errors', () => {
      expect(() => expansion.update(0.016)).not.toThrow();
    });

    it('cleans up and unregisters optical components cleanly upon disposal', () => {
      expansion.dispose();
      expect(opticalSimulation.getComponent('DC_CATH_SOURCE_01')).toBeUndefined();
      expect(opticalSimulation.getComponent('DC_CATH_MIRROR_01')).toBeUndefined();
      expect(opticalSimulation.getComponent('DC_CATH_RECEIVER_01')).toBeUndefined();
      expect(opticalSimulation.getComponent('DC_OBS_FILTER_01')).toBeUndefined();
      expect(opticalSimulation.getComponent('DC_ABYSSAL_RECEPTOR')).toBeUndefined();
    });
  });
});
