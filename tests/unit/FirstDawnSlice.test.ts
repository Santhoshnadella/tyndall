import { describe, it, expect, beforeEach } from 'vitest';
import * as THREE from 'three';
import { FirstDawnVerticalSlice, VerticalSliceStage } from '../../src/gameplay/testscene/FirstDawnVerticalSlice';
import { PhysicsWorld } from '../../src/engine/physics/PhysicsWorld';
import { SaveManager } from '../../src/save/SaveManager';
import { FirstPersonController } from '../../src/gameplay/player/FirstPersonController';
import { ApertureDevice } from '../../src/gameplay/aperture/ApertureDevice';
import { OpticalPuzzleSanctuary } from '../../src/gameplay/testscene/OpticalPuzzleSanctuary';
import { OpticalSimulationManager } from '../../src/gameplay/optical/OpticalSimulationManager';
import { InputManager } from '../../src/engine/input/InputManager';

describe('FirstDawnVerticalSlice Mission Progression (Phase 05)', () => {
  let physicsWorld: PhysicsWorld;
  let saveManager: SaveManager;
  let verticalSlice: FirstDawnVerticalSlice;
  let camera: THREE.PerspectiveCamera;
  let inputManager: InputManager;
  let player: FirstPersonController;
  let aperture: ApertureDevice;
  let puzzleSanctuary: OpticalPuzzleSanctuary;
  let scene: THREE.Scene;

  beforeEach(async () => {
    physicsWorld = new PhysicsWorld();
    await physicsWorld.initialize({ x: 0, y: -9.81, z: 0 });

    saveManager = new SaveManager();
    camera = new THREE.PerspectiveCamera(75, 16 / 9, 0.1, 1000);
    inputManager = new InputManager();
    player = new FirstPersonController(camera, physicsWorld, inputManager, new THREE.Vector3(0, 1.2, 0));

    aperture = new ApertureDevice();
    aperture.attachToCamera(camera);

    scene = new THREE.Scene();
    const optSim = new OpticalSimulationManager(scene, physicsWorld);
    puzzleSanctuary = new OpticalPuzzleSanctuary(scene, physicsWorld, optSim);

    verticalSlice = new FirstDawnVerticalSlice(physicsWorld, saveManager);
  });

  it('initializes at STAGE_01_AWAKEN with active objective', () => {
    expect(verticalSlice.currentStage).toBe(VerticalSliceStage.STAGE_01_AWAKEN);
    expect(verticalSlice.currentObjective).toContain('Awaken on the dais');
    expect(verticalSlice.isApertureCollected).toBe(false);
    expect(verticalSlice.isTreeAwakened).toBe(false);
  });

  it('advances stages sequentially and notifies listeners', () => {
    let notifiedStage: VerticalSliceStage | null = null;
    let notifiedObjective = '';

    verticalSlice.setOnStageChanged((stage, obj) => {
      notifiedStage = stage;
      notifiedObjective = obj;
    });

    verticalSlice.advanceStage(VerticalSliceStage.STAGE_02_RECOVER_APERTURE);
    expect(verticalSlice.currentStage).toBe(VerticalSliceStage.STAGE_02_RECOVER_APERTURE);
    expect(notifiedStage).toBe(VerticalSliceStage.STAGE_02_RECOVER_APERTURE);
    expect(notifiedObjective).toContain('recover the Aperture');

    verticalSlice.collectAperture();
    expect(verticalSlice.isApertureCollected).toBe(true);
    expect(verticalSlice.currentStage).toBe(VerticalSliceStage.STAGE_03_LUMEN_SIGHT);
  });

  it('drives memory sequence and Light Eater state during update tick', () => {
    expect(verticalSlice.lightEater).toBeDefined();
    expect(verticalSlice.memorySequence).toBeDefined();

    verticalSlice.update(0.016, player, aperture, puzzleSanctuary);
    expect(verticalSlice.memorySequence.isPlaying).toBe(false);

    verticalSlice.memorySequence.trigger();
    expect(verticalSlice.memorySequence.isPlaying).toBe(true);
    verticalSlice.memorySequence.update(0.1);
    expect(verticalSlice.memorySequence.progress).toBeGreaterThan(0);
  });
});
