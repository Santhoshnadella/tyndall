import * as THREE from 'three';
import { Time } from './Time';
import { EventBus } from './EventBus';
import { GameLoop } from './GameLoop';
import { SceneManager } from './SceneManager';
import { RendererFactory, RendererInitResult } from '../engine/rendering/RendererFactory';
import { PostProcessingPipeline } from '../engine/rendering/PostProcessingPipeline';
import { PhysicsWorld } from '../engine/physics/PhysicsWorld';
import { VolumetricAtmosphere } from '../engine/rendering/VolumetricAtmosphere';
import { WaterSystem } from '../engine/rendering/WaterSystem';
import { ParticleSystem } from '../engine/rendering/ParticleSystem';
import { InputManager } from '../engine/input/InputManager';
import { AssetLoader } from '../engine/assets/AssetLoader';
import { FirstPersonController } from '../gameplay/player/FirstPersonController';
import { ViewmodelHands } from '../gameplay/player/ViewmodelHands';
import { ApertureDevice } from '../gameplay/aperture/ApertureDevice';
import { OpticalSimulationManager } from '../gameplay/optical/OpticalSimulationManager';
import { OpticalPuzzleSanctuary } from '../gameplay/testscene/OpticalPuzzleSanctuary';
import { VeilForestEnvironment } from '../world/environments/veilforest/VeilForestEnvironment';
import { VeilForestExpansion } from '../world/environments/veilforest/VeilForestExpansion';
import { GlassDesertEnvironment } from '../world/environments/glassdesert/GlassDesertEnvironment';
import { GlassDesertExpansion } from '../world/environments/glassdesert/GlassDesertExpansion';
import { DrownedCityEnvironment } from '../world/environments/drownedcity/DrownedCityEnvironment';
import { DrownedCityExpansion } from '../world/environments/drownedcity/DrownedCityExpansion';
import { BlackMountainEnvironment } from '../world/environments/blackmountain/BlackMountainEnvironment';
import { BlackMountainExpansion } from '../world/environments/blackmountain/BlackMountainExpansion';
import { AetherEnvironment } from '../world/environments/aether/AetherEnvironment';
import { AetherExpansion } from '../world/environments/aether/AetherExpansion';
import { InteractionManager } from '../gameplay/interaction/InteractionManager';
import { TraversalEnvironment } from '../gameplay/testscene/TraversalEnvironment';
import { CalibrationScene } from '../gameplay/testscene/CalibrationScene';
import { FirstDawnVerticalSlice } from '../gameplay/testscene/FirstDawnVerticalSlice';
import { SaveManager } from '../save/SaveManager';
import { WorldStreamer } from '../world/streaming/WorldStreamer';
import { CampaignManager } from '../gameplay/campaign/CampaignManager';
import { MasterCampaignOrchestrator } from '../gameplay/campaign/MasterCampaignOrchestrator';
import { AbilityManager } from '../gameplay/progression/AbilityManager';
import { CreatureManager } from '../gameplay/creatures/CreatureManager';
import { RegionalPuzzleNetwork } from '../gameplay/puzzle/RegionalPuzzleNetwork';
import { AudioManager } from '../audio/AudioManager';
import { NarrativeSubtitleHUD } from '../ui/NarrativeSubtitleHUD';
import { CinematicDirector } from '../cinematics/CinematicDirector';
import { QualityProfileManager } from '../engine/optimization/QualityProfileManager';
import { AccessibilitySettingsManager } from '../engine/optimization/AccessibilitySettingsManager';
import { PerformanceProfiler } from '../engine/optimization/PerformanceProfiler';
import { DebugOverlay } from '../ui/DebugOverlay';
import { CrosshairHUD } from '../ui/CrosshairHUD';
import { PauseSettingsMenu } from '../ui/PauseSettingsMenu';
import { AbilityHotbarHUD } from '../ui/AbilityHotbarHUD';
import { MissionJournalHUD } from '../ui/MissionJournalHUD';
import { RealmPortalSystem } from '../world/portals/RealmPortalSystem';
import { OpticalRay } from '../gameplay/optical/OpticalTypes';

export type WorldMode = 'CAMPAIGN' | 'SANDBOX_TEST';

/**
 * TYNDALL — Master Game Coordinator
 * Integrates WebGPU rendering, Rapier 3D physics, first-person kinematics,
 * the handheld Aperture device, optical simulation, volumetric atmosphere/godrays,
 * physical water system, ambient particles, and all five realms.
 */
export class Game {
  private _time: Time;
  private _eventBus: EventBus;
  private _gameLoop: GameLoop;
  private _sceneManager: SceneManager;
  private _inputManager: InputManager;
  private _assetLoader: AssetLoader;
  private _physicsWorld: PhysicsWorld;
  private _worldMode: WorldMode = 'CAMPAIGN';

  private _renderer: THREE.WebGLRenderer | null = null;
  private _rendererInit: RendererInitResult | null = null;
  private _postProcessing: PostProcessingPipeline | null = null;
  private _debugOverlay: DebugOverlay | null = null;
  private _crosshairHUD: CrosshairHUD | null = null;
  private _pauseMenu: PauseSettingsMenu | null = null;
  private _abilityHotbarHUD: AbilityHotbarHUD | null = null;
  private _missionJournalHUD: MissionJournalHUD | null = null;
  private _realmPortalSystem: RealmPortalSystem | null = null;

  // Rendering & Environment Systems (Phase 04)
  private _atmosphere: VolumetricAtmosphere | null = null;
  private _waterSystem: WaterSystem | null = null;
  private _particleSystem: ParticleSystem | null = null;
  private _veilForest: VeilForestEnvironment | null = null;
  private _veilForestExpansion: VeilForestExpansion | null = null;
  private _glassDesert: GlassDesertEnvironment | null = null;
  private _glassDesertExpansion: GlassDesertExpansion | null = null;
  private _drownedCity: DrownedCityEnvironment | null = null;
  private _drownedCityExpansion: DrownedCityExpansion | null = null;
  private _blackMountain: BlackMountainEnvironment | null = null;
  private _blackMountainExpansion: BlackMountainExpansion | null = null;
  private _aether: AetherEnvironment | null = null;
  private _aetherExpansion: AetherExpansion | null = null;

  // Gameplay Systems
  private _playerController: FirstPersonController | null = null;
  private _viewmodelHands: ViewmodelHands | null = null;
  private _apertureDevice: ApertureDevice | null = null;
  private _opticalSimulation: OpticalSimulationManager | null = null;
  private _opticalPuzzleSanctuary: OpticalPuzzleSanctuary | null = null;
  private _interactionManager: InteractionManager | null = null;
  private _traversalEnvironment: TraversalEnvironment | null = null;
  private _calibrationScene: CalibrationScene | null = null;
  private _saveManager: SaveManager | null = null;
  private _verticalSlice: FirstDawnVerticalSlice | null = null;
  private _worldStreamer: WorldStreamer | null = null;

  // Campaign & Progression Systems (Phase 08 & EXP-06)
  private _campaignManager: CampaignManager | null = null;
  private _abilityManager: AbilityManager | null = null;
  private _creatureManager: CreatureManager | null = null;
  private _regionalPuzzleNetwork: RegionalPuzzleNetwork | null = null;
  private _masterCampaignOrchestrator: MasterCampaignOrchestrator | null = null;

  // Audio, Narrative & Cinematics (Phase 09)
  private _audioManager: AudioManager | null = null;
  private _narrativeSubtitles: NarrativeSubtitleHUD | null = null;
  private _cinematicDirector: CinematicDirector | null = null;

  // Optimization, Accessibility & Performance (Phase 10)
  private _qualityProfileManager: QualityProfileManager | null = null;
  private _accessibilityManager: AccessibilitySettingsManager | null = null;
  private _performanceProfiler: PerformanceProfiler | null = null;

  constructor() {
    this._time = new Time();
    this._eventBus = new EventBus();
    this._gameLoop = new GameLoop(this._time, this._eventBus);
    this._sceneManager = new SceneManager(this._eventBus);
    this._physicsWorld = new PhysicsWorld();
    this._inputManager = new InputManager();
    this._assetLoader = new AssetLoader();
  }

  public static resolveWorldMode(explicitMode?: WorldMode): WorldMode {
    if (explicitMode) return explicitMode;
    if (typeof window !== 'undefined' && window.location?.search) {
      const params = new URLSearchParams(window.location.search);
      if (params.get('mode') === 'test') {
        return 'SANDBOX_TEST';
      }
    }
    return 'CAMPAIGN';
  }

  public async initialize(containerId: string, mode?: WorldMode): Promise<void> {
    const container = document.getElementById(containerId);
    if (!container) {
      throw new Error(`[TYNDALL] Canvas container element '#${containerId}' not found.`);
    }

    this._worldMode = Game.resolveWorldMode(mode);
    console.info(`[TYNDALL] Initializing World (Mode: ${this._worldMode})...`);

    // 1. Initialize Renderer (WebGPU with WebGL 2 Fallback)
    this._rendererInit = await RendererFactory.createRenderer(container);
    this._renderer = this._rendererInit.renderer;
    this._assetLoader.initKTX2(this._renderer);

    // 2. Initialize Rapier 3D WASM Physics
    await this._physicsWorld.initialize({ x: 0, y: -20.0, z: 0 });

    // 3. Initialize Volumetric Atmosphere, Water & Ambient Particles (Phase 04 + REVAMP-02)
    this._atmosphere = new VolumetricAtmosphere(this._sceneManager.worldScene);
    this._atmosphere.updateEnvironmentIBL(this._renderer);
    this._waterSystem = new WaterSystem(this._sceneManager.worldScene, this._physicsWorld);
    this._particleSystem = new ParticleSystem(this._sceneManager.worldScene);

    // 4. Build Veil Forest Environment & Traversal Sanctuaries
    this._veilForest = new VeilForestEnvironment(
      this._sceneManager.worldScene,
      this._physicsWorld,
      this._assetLoader
    );

    // 4a. Build Five-Biome Regional Environments (Phase 07)
    this._glassDesert = new GlassDesertEnvironment(this._sceneManager.worldScene, this._physicsWorld);
    this._drownedCity = new DrownedCityEnvironment(this._sceneManager.worldScene, this._physicsWorld);
    this._blackMountain = new BlackMountainEnvironment(this._sceneManager.worldScene, this._physicsWorld);
    this._aether = new AetherEnvironment(this._sceneManager.worldScene, this._physicsWorld);

    // 4b. Initialize Open-World Chunk Streamer (Phase 06)
    this._worldStreamer = new WorldStreamer(
      this._sceneManager.worldScene,
      this._physicsWorld,
      1 // 3x3 sector radius
    );

    // 4c. Initialize Campaign, Abilities, Fauna & Regional Puzzle Networks (Phase 08)
    this._campaignManager = new CampaignManager();
    this._abilityManager = new AbilityManager();
    this._creatureManager = new CreatureManager(this._sceneManager.worldScene);
    this._regionalPuzzleNetwork = new RegionalPuzzleNetwork();

    this._campaignManager.setOnMissionStatusChanged((mission, status) => {
      console.info(`[TYNDALL Campaign] Mission ${mission.id} status changed to ${status}`);
      if (status === 'ACTIVE' && this._crosshairHUD) {
        this._crosshairHUD.setObjective(`${mission.title}: ${mission.objective}`);
      }
      if (status === 'COMPLETED' && mission.rewardAbilityId && this._abilityManager) {
        this._abilityManager.unlockAbility(mission.rewardAbilityId);
      }
    });

    // 5. Initialize Optical Simulation Engine
    this._opticalSimulation = new OpticalSimulationManager(
      this._sceneManager.worldScene,
      this._physicsWorld
    );

    if (this._worldMode === 'SANDBOX_TEST') {
      this._opticalPuzzleSanctuary = new OpticalPuzzleSanctuary(
        this._sceneManager.worldScene,
        this._physicsWorld,
        this._opticalSimulation
      );
    }

    // 5a. Initialize Veil Forest Expansion (E01, E02, E03)
    this._veilForestExpansion = new VeilForestExpansion(
      this._sceneManager.worldScene,
      this._physicsWorld,
      this._assetLoader,
      this._opticalSimulation,
      this._regionalPuzzleNetwork
    );

    // 5b. Initialize Glass Desert Expansion (E04, E05, E06)
    this._glassDesertExpansion = new GlassDesertExpansion(
      this._sceneManager.worldScene,
      this._physicsWorld,
      this._assetLoader,
      this._opticalSimulation,
      this._regionalPuzzleNetwork
    );

    // 5c. Initialize Drowned City Expansion (E07, E08, E09)
    this._drownedCityExpansion = new DrownedCityExpansion(
      this._sceneManager.worldScene,
      this._physicsWorld,
      this._assetLoader,
      this._opticalSimulation,
      this._regionalPuzzleNetwork
    );

    // 5d. Initialize Black Mountain Expansion (E10, E11, E12)
    this._blackMountainExpansion = new BlackMountainExpansion(
      this._sceneManager.worldScene,
      this._physicsWorld,
      this._assetLoader,
      this._opticalSimulation,
      this._regionalPuzzleNetwork
    );

    // 5e. Initialize Aether Expansion (E13, E14, E15)
    this._aetherExpansion = new AetherExpansion(
      this._sceneManager.worldScene,
      this._physicsWorld,
      this._assetLoader,
      this._opticalSimulation,
      this._regionalPuzzleNetwork
    );

    if (this._worldMode === 'SANDBOX_TEST') {
      this._traversalEnvironment = new TraversalEnvironment(
        this._sceneManager.worldScene,
        this._physicsWorld,
        this._assetLoader
      );

      this._calibrationScene = new CalibrationScene(
        this._sceneManager.worldScene,
        this._assetLoader
      );
    }

    // 6. Initialize SaveManager & Vertical Slice (Phase 05)
    this._saveManager = new SaveManager();
    this._verticalSlice = new FirstDawnVerticalSlice(
      this._physicsWorld,
      this._saveManager
    );
    this._sceneManager.worldScene.add(this._verticalSlice.group);

    // 7. Initialize First-Person Protagonist Controller
    this._playerController = new FirstPersonController(
      this._sceneManager.mainCamera,
      this._physicsWorld,
      this._inputManager,
      new THREE.Vector3(0, 1.2, 5.0)
    );

    // 7. Initialize Hands Viewmodel and The Aperture Device
    this._viewmodelHands = new ViewmodelHands();
    this._viewmodelHands.attachToCamera(this._sceneManager.mainCamera);

    this._apertureDevice = new ApertureDevice();
    this._apertureDevice.attachToCamera(this._sceneManager.mainCamera);

    // 8. Initialize Interaction Manager
    this._interactionManager = new InteractionManager(
      this._sceneManager.mainCamera,
      this._physicsWorld,
      this._inputManager
    );

    this._interactionManager.setOnInteract(() => {
      if (this._viewmodelHands) {
        this._viewmodelHands.triggerReachAnimation();
      }
      this._audioManager?.playInteractChime('MIRROR');
    });

    // 8b. Wire Surface-Aware Footstep Audio (AAA-05)
    if (this._playerController) {
      this._playerController.onFootstep = (ev) => {
        if (!this._audioManager) return;
        let surface: 'GRASS' | 'STONE' | 'WATER' | 'OBSIDIAN' = 'GRASS';
        if (this._waterSystem && ev.position.y < this._waterSystem.waterLevel + 0.1 && Math.abs(ev.position.z + 5) < 10) {
          surface = 'WATER';
        } else if (ev.position.x > 128) {
          surface = 'OBSIDIAN';
        } else if (ev.position.x < -128 || ev.position.z > 128 || ev.position.z < -128) {
          surface = 'STONE';
        }
        this._audioManager.playFootstep(surface, ev.strideRatio);
      };
    }

    // 10. Initialize HUD & Telemetry
    this._debugOverlay = new DebugOverlay(
      this._time,
      this._rendererInit.backendName,
      this._rendererInit.isWebGPU
    );
    this._crosshairHUD = new CrosshairHUD();
    if (this._abilityManager) {
      this._abilityHotbarHUD = new AbilityHotbarHUD(this._abilityManager);
      this._abilityManager.setOnAbilityUnlocked((ability) => {
        this._abilityHotbarHUD?.showUnlockToast(ability);
      });
    }
    this._audioManager = new AudioManager();
    this._narrativeSubtitles = new NarrativeSubtitleHUD();
    this._cinematicDirector = new CinematicDirector();

    // 10b. Initialize Master Campaign Orchestrator, Portals & Journal (EXP-06 + AAA-04)
    if (this._campaignManager && this._abilityManager && this._regionalPuzzleNetwork) {
      this._masterCampaignOrchestrator = new MasterCampaignOrchestrator(
        this._campaignManager,
        this._abilityManager,
        this._regionalPuzzleNetwork,
        this._cinematicDirector,
        this._audioManager
      );
      this._missionJournalHUD = new MissionJournalHUD(
        this._campaignManager,
        this._abilityManager,
        this._regionalPuzzleNetwork
      );
    }

    this._realmPortalSystem = new RealmPortalSystem(
      this._sceneManager.worldScene,
      this._physicsWorld,
      this._playerController,
      this._regionalPuzzleNetwork,
      this._masterCampaignOrchestrator,
      this._audioManager
    );

    // 11. Initialize Optimization, Post-Processing, CSM & Accessibility (Phase 10 + REVAMP-03 + AAA-01)
    this._atmosphere?.enableCSM(this._sceneManager.mainCamera, this._rendererInit.isWebGPU);
    this._qualityProfileManager = new QualityProfileManager(this._renderer);
    this._postProcessing = new PostProcessingPipeline(
      this._renderer,
      this._sceneManager.worldScene,
      this._sceneManager.mainCamera,
      this._rendererInit.isWebGPU
    );
    this._postProcessing.applyQualityProfile(this._qualityProfileManager.currentSettings);
    this._qualityProfileManager.setOnProfileChanged((settings) => {
      this._postProcessing?.applyQualityProfile(settings);
    });
    this._accessibilityManager = new AccessibilitySettingsManager();
    this._performanceProfiler = new PerformanceProfiler(this._renderer);

    if (this._playerController && this._accessibilityManager) {
      const acc = this._accessibilityManager.settings;
      this._sceneManager.mainCamera.fov = acc.fieldOfView;
      this._sceneManager.mainCamera.updateProjectionMatrix();
    }

    // 11b. Initialize Glassmorphic Pause & Settings Menu (REVAMP-06)
    this._pauseMenu = new PauseSettingsMenu(
      this._qualityProfileManager,
      this._accessibilityManager,
      this._playerController,
      () => {
        this._inputManager.requestPointerLock();
        this._audioManager?.resumeContext();
      }
    );

    // Wire biome audio shifts
    if (this._worldStreamer && this._audioManager) {
      this._worldStreamer.setOnBiomeChanged((biome) => {
        this._audioManager?.setBiomeAmbience(biome.type);
        this._narrativeSubtitles?.showSubtitle('EXPEDITION LOG', `Entering unexplored territory: ${biome.name}`, 3.5);
      });
    }

    if (this._verticalSlice) {
      this._crosshairHUD.setObjective(this._verticalSlice.currentObjective);
      this._verticalSlice.setOnStageChanged((_stage, objective) => {
        this._crosshairHUD?.setObjective(objective);
      });
    }

    // 10. Click Canvas or Awaken Overlay to Request Pointer Lock
    const awakenOverlay = document.getElementById('awaken-overlay');
    const enterWorld = () => {
      this._inputManager.requestPointerLock();
      this._audioManager?.resumeContext();
      if (awakenOverlay) {
        awakenOverlay.classList.add('hidden');
      }
    };

    container.addEventListener('click', enterWorld);
    awakenOverlay?.addEventListener('click', enterWorld);

    // 11. Wire Window Resize
    this._eventBus.on('WINDOW_RESIZE', ({ width, height }) => {
      if (this._renderer) {
        this._renderer.setSize(width, height);
      }
      this._postProcessing?.setSize(width, height);
    });

    // 12. Connect GameLoop Callbacks
    this._gameLoop.setCallbacks({
      onUpdate: this.onUpdate,
      onFixedUpdate: this.onFixedUpdate,
      onRender: this.onRender,
    });

    this._eventBus.emit('ENGINE_BOOTSTRAP_SUCCESS', {
      rendererType: this._rendererInit.backendName,
      isWebGPU: this._rendererInit.isWebGPU,
    });

    console.info(`[TYNDALL] Phase 04 Bootstrap complete. Veil Forest rendered. Godrays active.`);
  }

  public start(): void {
    this._gameLoop.start();
  }

  public stop(): void {
    this._gameLoop.stop();
  }

  private onUpdate = (deltaTime: number): void => {
    // 1. Toggle Day/Night Cycle Pause on Key T, Pause/Settings Menu on Key M / Tab
    if (this._inputManager.isKeyPressed('KeyT') && this._atmosphere) {
      this._atmosphere.isCyclePaused = !this._atmosphere.isCyclePaused;
      console.info(`[Atmosphere] Day/Night cycle paused: ${this._atmosphere.isCyclePaused}`);
    }
    if ((this._inputManager.isKeyPressed('KeyM') || this._inputManager.isKeyPressed('Tab')) && this._pauseMenu) {
      this._pauseMenu.toggle();
    }
    if (this._inputManager.isKeyPressed('KeyJ') && this._missionJournalHUD) {
      this._missionJournalHUD.toggle();
    }
    this._realmPortalSystem?.update(deltaTime);

    // 2. Update Atmosphere, Water, PostFX & Particles (Phase 04 + REVAMP-02 + GFX-01/05)
    if (this._atmosphere) {
      this._atmosphere.update(deltaTime, this._playerController?.position);
      this._atmosphere.updateEnvironmentIBL(this._renderer);
      if (this._postProcessing && this._worldStreamer) {
        this._postProcessing.updateEffects(
          this._atmosphere.sunDirection,
          this._apertureDevice?.isRaised ?? false,
          this._worldStreamer.currentBiome.type,
          deltaTime
        );
      }
    }
    if (this._waterSystem) {
      this._waterSystem.update(deltaTime);
    }
    if (this._particleSystem) {
      this._particleSystem.update(deltaTime);
    }
    if (this._veilForest) {
      this._veilForest.update(deltaTime);
    }
    if (this._veilForestExpansion) {
      this._veilForestExpansion.update(deltaTime);
    }
    if (this._glassDesert) {
      this._glassDesert.update(deltaTime);
    }
    if (this._glassDesertExpansion) {
      this._glassDesertExpansion.update(deltaTime);
    }
    if (this._drownedCity) {
      this._drownedCity.update(deltaTime);
    }
    if (this._drownedCityExpansion) {
      this._drownedCityExpansion.update(deltaTime);
    }
    if (this._blackMountain) {
      this._blackMountain.update(deltaTime);
    }
    if (this._blackMountainExpansion) {
      this._blackMountainExpansion.update(deltaTime);
    }
    if (this._aether) {
      this._aether.update(deltaTime);
    }
    if (this._aetherExpansion) {
      this._aetherExpansion.update(deltaTime);
    }
    if (this._creatureManager) {
      this._creatureManager.update(deltaTime);
    }

    // 3. Handle Aperture Device & Optical Abilities Input (AAA-03)
    if (this._apertureDevice) {
      if (this._inputManager.isKeyPressed('KeyQ') || this._inputManager.isMouseButtonDown(2)) {
        this._apertureDevice.toggleRaised();
      }
      if (this._inputManager.isKeyPressed('KeyF')) {
        this._apertureDevice.toggleLumenSight();
      }
      if (this._inputManager.isKeyPressed('KeyG')) {
        this._apertureDevice.cycleWavelength();
      }
      if (this._inputManager.isKeyPressed('KeyV')) {
        this._apertureDevice.togglePrismSplit();
      }

      const isFiring = this._inputManager.isMouseButtonDown(0) && this._inputManager.isPointerLocked;
      this._apertureDevice.update(deltaTime, isFiring);

      if (this._abilityHotbarHUD && this._abilityManager) {
        this._abilityHotbarHUD.update(
          deltaTime,
          this._abilityManager,
          this._apertureDevice.energy,
          this._apertureDevice.activeWavelength,
          this._apertureDevice.isPrismSplitActive
        );
      }
    }

    // 4. Update Player Controller & Water Interaction
    if (this._playerController) {
      this._playerController.update(deltaTime);

      // Swimming drag when submerged in river (waterLevel = 0.15)
      if (this._waterSystem && this._playerController.position.y < this._waterSystem.waterLevel) {
        this._playerController.velocity.y *= 0.85; // Buoyancy drag
      }

      // Stream open-world sector chunks around player (Phase 06)
      if (this._worldStreamer) {
        this._worldStreamer.updateStreaming(this._playerController.position);
      }
    }

    // 5. Update Interaction Raycast
    if (this._interactionManager) {
      this._interactionManager.update();
    }

    // 6. Update Viewmodel Hands Animation
    if (this._viewmodelHands && this._playerController) {
      this._viewmodelHands.update(
        deltaTime,
        this._playerController.movementState,
        this._inputManager.mouseDeltaX,
        this._inputManager.mouseDeltaY
      );
    }

    // 7. Update Optical Simulation & Emit Aperture Rays (supports Prism Split + Spectrum Shift)
    if (this._opticalSimulation && this._apertureDevice) {
      const additionalRays: OpticalRay[] = this._apertureDevice.generateEmittedRays(
        this._sceneManager.mainCamera
      );
      this._opticalSimulation.update(deltaTime, additionalRays);
    }

    // 8. Update Optical Puzzle Sanctuary
    if (this._opticalPuzzleSanctuary) {
      this._opticalPuzzleSanctuary.update(deltaTime);
    }

    // 9. Update Calibration & Traversal Environments
    if (this._calibrationScene) {
      this._calibrationScene.update(deltaTime);
    }
    if (this._traversalEnvironment) {
      this._traversalEnvironment.update(deltaTime);
    }

    // 10. Update Vertical Slice Mission (Phase 05 + Crisp Campaign Progression)
    if (this._verticalSlice && this._playerController && this._apertureDevice) {
      this._verticalSlice.update(
        deltaTime,
        this._playerController,
        this._apertureDevice,
        this._opticalPuzzleSanctuary
      );
    }

    // 11. Update Crosshair & Prompt HUD
    if (this._crosshairHUD && this._playerController && this._interactionManager) {
      this._crosshairHUD.update(
        this._interactionManager.currentHoverTarget,
        this._playerController.movementState,
        this._playerController.isGrounded
      );
    }

    // 12. Update Audio Listener & Cinematics (Phase 09)
    if (this._audioManager) {
      this._audioManager.updateListenerPosition(this._sceneManager.mainCamera);
    }
    if (this._cinematicDirector) {
      this._cinematicDirector.update(deltaTime, this._sceneManager.mainCamera);
    }

    // Reset per-frame input deltas
    this._inputManager.resetFrameDeltas();
  };

  private onFixedUpdate = (fixedDelta: number, _tickIndex: number): void => {
    // Step Rapier Physics World
    this._physicsWorld.step(fixedDelta);
  };

  private onRender = (_deltaTime: number, _alpha: number): void => {
    if (!this._renderer) return;

    // Render 3D World via Post-Processing Pipeline (GTAO + Bloom + ACES + SMAA)
    if (this._postProcessing) {
      this._postProcessing.render();
    } else {
      this._renderer.render(
        this._sceneManager.worldScene,
        this._sceneManager.mainCamera
      );
    }

    // Update Live Telemetry
    if (this._debugOverlay) {
      const puzzleSolved = this._opticalPuzzleSanctuary
        ? this._opticalPuzzleSanctuary.puzzleGraph.isSolved
        : (this._regionalPuzzleNetwork?.solvedCount ?? 0) > 0;
      this._debugOverlay.update(
        this._renderer,
        this._sceneManager.mainCamera,
        puzzleSolved
      );
    }
  };

  public get atmosphere(): VolumetricAtmosphere | null {
    return this._atmosphere;
  }

  public get waterSystem(): WaterSystem | null {
    return this._waterSystem;
  }

  public get particleSystem(): ParticleSystem | null {
    return this._particleSystem;
  }

  public get veilForest(): VeilForestEnvironment | null {
    return this._veilForest;
  }

  public get verticalSlice(): FirstDawnVerticalSlice | null {
    return this._verticalSlice;
  }

  public get saveManager(): SaveManager | null {
    return this._saveManager;
  }

  public get worldStreamer(): WorldStreamer | null {
    return this._worldStreamer;
  }

  public get campaignManager(): CampaignManager | null {
    return this._campaignManager;
  }

  public get abilityManager(): AbilityManager | null {
    return this._abilityManager;
  }

  public get creatureManager(): CreatureManager | null {
    return this._creatureManager;
  }

  public get regionalPuzzleNetwork(): RegionalPuzzleNetwork | null {
    return this._regionalPuzzleNetwork;
  }

  public get audioManager(): AudioManager | null {
    return this._audioManager;
  }

  public get narrativeSubtitles(): NarrativeSubtitleHUD | null {
    return this._narrativeSubtitles;
  }

  public get cinematicDirector(): CinematicDirector | null {
    return this._cinematicDirector;
  }

  public get qualityProfileManager(): QualityProfileManager | null {
    return this._qualityProfileManager;
  }

  public get accessibilityManager(): AccessibilitySettingsManager | null {
    return this._accessibilityManager;
  }

  public get performanceProfiler(): PerformanceProfiler | null {
    return this._performanceProfiler;
  }

  public get veilForestExpansion(): VeilForestExpansion | null {
    return this._veilForestExpansion;
  }

  public get glassDesertExpansion(): GlassDesertExpansion | null {
    return this._glassDesertExpansion;
  }

  public get drownedCityExpansion(): DrownedCityExpansion | null {
    return this._drownedCityExpansion;
  }

  public get blackMountainExpansion(): BlackMountainExpansion | null {
    return this._blackMountainExpansion;
  }

  public get aetherExpansion(): AetherExpansion | null {
    return this._aetherExpansion;
  }

  public get worldMode(): WorldMode {
    return this._worldMode;
  }

  public get masterCampaignOrchestrator(): MasterCampaignOrchestrator | null {
    return this._masterCampaignOrchestrator;
  }

  public dispose(): void {
    this.stop();
    this._inputManager.dispose();
    this._sceneManager.dispose();
    this._assetLoader.dispose();
    this._physicsWorld.dispose();
    this._atmosphere?.dispose();
    this._waterSystem?.dispose();
    this._particleSystem?.dispose();
    this._veilForest?.dispose();
    this._veilForestExpansion?.dispose();
    this._glassDesert?.dispose();
    this._glassDesertExpansion?.dispose();
    this._drownedCity?.dispose();
    this._drownedCityExpansion?.dispose();
    this._blackMountain?.dispose();
    this._blackMountainExpansion?.dispose();
    this._aether?.dispose();
    this._aetherExpansion?.dispose();
    this._creatureManager?.dispose();
    this._worldStreamer?.dispose();
    this._audioManager?.dispose();
    this._narrativeSubtitles?.dispose();
    this._cinematicDirector?.dispose();
    this._playerController?.dispose();
    this._viewmodelHands?.dispose();
    this._apertureDevice?.dispose();
    this._opticalSimulation?.dispose();
    this._opticalPuzzleSanctuary?.dispose();
    this._crosshairHUD?.dispose();
    this._abilityHotbarHUD?.dispose();
    this._missionJournalHUD?.dispose();
    this._realmPortalSystem?.dispose();
    this._pauseMenu?.dispose();
    this._postProcessing?.dispose();
    this._traversalEnvironment?.dispose();
    this._calibrationScene?.dispose();
    this._renderer?.dispose();
  }
}
