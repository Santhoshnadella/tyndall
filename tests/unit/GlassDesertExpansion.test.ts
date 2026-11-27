import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as THREE from 'three';
import { GlassDesertExpansion } from '../../src/world/environments/glassdesert/GlassDesertExpansion';
import { PhysicsWorld } from '../../src/engine/physics/PhysicsWorld';
import { AssetLoader } from '../../src/engine/assets/AssetLoader';
import { OpticalSimulationManager } from '../../src/gameplay/optical/OpticalSimulationManager';
import { RegionalPuzzleNetwork } from '../../src/gameplay/puzzle/RegionalPuzzleNetwork';
import { SpectralChannel } from '../../src/gameplay/optical/OpticalTypes';

describe('GlassDesertExpansion — Realm 02 (E04, E05, E06)', () => {
  let scene: THREE.Scene;
  let physics: PhysicsWorld;
  let assetLoader: AssetLoader;
  let opticalSimulation: OpticalSimulationManager;
  let puzzleNetwork: RegionalPuzzleNetwork;
  let expansion: GlassDesertExpansion;

  beforeEach(async () => {
    scene = new THREE.Scene();
    physics = new PhysicsWorld();
    await physics.initialize();
    assetLoader = new AssetLoader();
    opticalSimulation = new OpticalSimulationManager(scene, physics);
    puzzleNetwork = new RegionalPuzzleNetwork();

    expansion = new GlassDesertExpansion(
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
    expect(status.mirrorSeaObelisksActive).toBe(true);
    expect(status.mirageCausewayAccessible).toBe(true);
    expect(status.cathedralPillarsActive).toBe(true);
    expect(status.cathedralReceiverEnergized).toBe(false);
    expect(status.meridianMirrorsAligned).toBe(true);
    expect(status.meridianReceptorEnergized).toBe(false);
  });

  describe('Region E04: The Mirror Sea', () => {
    it('verifies physics colliders for salt flats, obelisks, and mirage causeway bridge', () => {
      // Raycast down on Mirage Causeway Bridge at world center (-256 - 27.5, 5.0, 5.0) = (-283.5, 5.0, 5.0)
      const causewayHit = physics.castRay(
        new THREE.Vector3(-283.5, 5.0, 5.0),
        new THREE.Vector3(0, -1, 0),
        10.0
      );
      expect(causewayHit).not.toBeNull();
      expect(causewayHit!.point.y).toBeCloseTo(0.4, 0.25);

      // Raycast against Specular Obelisk 1 at (-256 - 35, 12, -25) = (-291, 12, -25)
      const obeliskHit = physics.castRay(
        new THREE.Vector3(-291.0, 20.0, -25.0),
        new THREE.Vector3(0, -1, 0),
        15.0
      );
      expect(obeliskHit).not.toBeNull();
    });
  });

  describe('Region E05: Cathedral of Glass', () => {
    it('instantiates 8 prismatic pillars and 3 interactive rotatable mirrors', () => {
      expect(expansion.cathedralMirrors.length).toBe(3);

      // Verify mirror 1 interactive rotation
      const m1 = expansion.cathedralMirrors[0];
      expect(m1.canInteract()).toBe(true);
      expect(m1.yawAngle).toBe(0);

      m1.onInteract();
      expect(m1.yawAngle).toBe(15);

      // Verify static collider for Central Solar Altar at (-256, 5.0, 0)
      const altarHit = physics.castRay(
        new THREE.Vector3(-256.0, 5.0, 0.0),
        new THREE.Vector3(0, -1, 0),
        10.0
      );
      expect(altarHit).not.toBeNull();
    });

    it('activates Cathedral Core Battery and lowers the barrier gate', () => {
      expect(expansion.isCathedralBarrierOpen).toBe(false);
      const rec = expansion.cathedralReceiver;
      expect(rec).not.toBeNull();

      // Hit receiver with optical beam
      rec!.handleRayIntersection({
        origin: new THREE.Vector3(-256 - 5, 5, 0),
        direction: new THREE.Vector3(0, -1, 0),
        wavelength: SpectralChannel.WHITE,
        intensity: 1.0,
        bounceIndex: 0,
      });

      rec!.update(1.5);
      expect(rec!.isActivated).toBe(true);
      expect(expansion.isCathedralBarrierOpen).toBe(true);
    });
  });

  describe('Region E06: The Burning Meridian', () => {
    it('creates raised salt causeway bridge and 4 meridian alignment mirrors', () => {
      expect(expansion.meridianMirrors.length).toBe(4);

      // Verify raised salt causeway bridge at (-256, 5.0, -40.0)
      const bridgeHit = physics.castRay(
        new THREE.Vector3(-256.0, 5.0, -40.0),
        new THREE.Vector3(0, -1, 0),
        10.0
      );
      expect(bridgeHit).not.toBeNull();
      expect(bridgeHit!.point.y).toBeCloseTo(0.5, 0.3);

      // Test mirror rotation on Meridian West Mirror
      const mw = expansion.meridianMirrors[0];
      expect(mw.canInteract()).toBe(true);
      mw.onInteract();
      expect(mw.yawAngle).toBe(15);
    });

    it('energizes The Burning Meridian Focal Receptor and solves PUZZLE_GLASS_DESERT_MIRAGE', () => {
      const puzzle = puzzleNetwork.getPuzzle('PUZZLE_GLASS_DESERT_MIRAGE');
      expect(puzzle).toBeDefined();
      expect(puzzle!.isSolved).toBe(false);

      const receptor = expansion.meridianReceptor;
      expect(receptor).not.toBeNull();

      // Energize meridian receptor
      receptor!.handleRayIntersection({
        origin: new THREE.Vector3(-256, 10, -65),
        direction: new THREE.Vector3(0, -1, 0),
        wavelength: SpectralChannel.WHITE,
        intensity: 1.0,
        bounceIndex: 0,
      });

      receptor!.update(1.5);
      expect(receptor!.isActivated).toBe(true);
      expect(expansion.isMeridianReceptorEnergized).toBe(true);
      expect(puzzle!.isSolved).toBe(true);
    });
  });

  describe('Update & Clean Up', () => {
    it('updates thermal shimmer without throwing errors', () => {
      expect(() => expansion.update(0.016)).not.toThrow();
    });

    it('cleans up and unregisters optical components cleanly upon disposal', () => {
      expansion.dispose();
      expect(opticalSimulation.getComponent('GD_CATH_SOURCE_01')).toBeUndefined();
      expect(opticalSimulation.getComponent('GD_CATH_MIRROR_01')).toBeUndefined();
      expect(opticalSimulation.getComponent('GD_CATH_RECEIVER_01')).toBeUndefined();
      expect(opticalSimulation.getComponent('GD_MERIDIAN_MIRROR_01')).toBeUndefined();
      expect(opticalSimulation.getComponent('GD_MERIDIAN_RECEPTOR')).toBeUndefined();
    });
  });
});
