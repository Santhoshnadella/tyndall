import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { SMAAPass } from 'three/examples/jsm/postprocessing/SMAAPass.js';
import { ProfileSettings } from '../optimization/QualityProfileManager';

/**
 * TYNDALL — Cinematic Post-Processing Pipeline (REVAMP-03)
 * Orchestrates GTAO contact shadows, thresholded UnrealBloom for optical beams/crystals,
 * ACES Filmic OutputPass, and SMAA edge antialiasing on WebGL 2, with safe WebGPU fallback.
 */
export class PostProcessingPipeline {
  private _renderer: THREE.WebGLRenderer;
  private _scene: THREE.Scene;
  private _camera: THREE.PerspectiveCamera;
  private _isWebGPU: boolean;

  private _composer: EffectComposer | null = null;
  private _gtaoPass: GTAOPass | null = null;
  private _bloomPass: UnrealBloomPass | null = null;
  private _smaaPass: SMAAPass | null = null;
  private _outputPass: OutputPass | null = null;

  private _isEnabled: boolean = false;

  constructor(
    renderer: THREE.WebGLRenderer,
    scene: THREE.Scene,
    camera: THREE.PerspectiveCamera,
    isWebGPU: boolean
  ) {
    this._renderer = renderer;
    this._scene = scene;
    this._camera = camera;
    this._isWebGPU = isWebGPU;

    if (!this._isWebGPU && typeof (renderer as any).getContext === 'function') {
      this._initComposer();
    }
  }

  private _initComposer(): void {
    try {
      const width = typeof window !== 'undefined' ? window.innerWidth : 1280;
      const height = typeof window !== 'undefined' ? window.innerHeight : 720;

      const renderTarget = new THREE.WebGLRenderTarget(width, height, {
        type: THREE.HalfFloatType,
        samples: 0,
      });

      this._composer = new EffectComposer(this._renderer, renderTarget);
      this._composer.setPixelRatio(this._renderer.getPixelRatio());
      this._composer.setSize(width, height);

      // 1. Base Scene Render
      const renderPass = new RenderPass(this._scene, this._camera);
      this._composer.addPass(renderPass);

      // 2. Ground-Truth Ambient Occlusion (Crisp Contact Shadows)
      this._gtaoPass = new GTAOPass(this._scene, this._camera, width, height);
      this._gtaoPass.output = GTAOPass.OUTPUT.Default;
      this._gtaoPass.updateGtaoMaterial({
        radius: 0.35,
        distanceExponent: 1.6,
        thickness: 0.9,
        scale: 0.85,
        samples: 12,
      });
      this._composer.addPass(this._gtaoPass);

      // 3. Tight Thresholded Unreal Bloom (Only bright beams & crystals glow, zero edge blur)
      this._bloomPass = new UnrealBloomPass(
        new THREE.Vector2(width, height),
        0.24, // crisp strength
        0.32, // tight radius
        0.92  // high threshold
      );
      this._composer.addPass(this._bloomPass);

      // 4. ACES Filmic Tone Mapping & sRGB Output
      this._outputPass = new OutputPass();
      this._composer.addPass(this._outputPass);

      // 5. Subpixel Morphological Antialiasing
      this._smaaPass = new SMAAPass(width, height);
      this._composer.addPass(this._smaaPass);

      this._isEnabled = true;
      console.info('[PostProcessingPipeline] Initialized GTAO + UnrealBloom + ACES Output + SMAA.');
    } catch (err) {
      console.warn('[PostProcessingPipeline] EffectComposer initialization skipped:', err);
      this._composer = null;
      this._isEnabled = false;
    }
  }

  public applyQualityProfile(settings: ProfileSettings): void {
    if (!this._composer) return;
    if (this._gtaoPass) {
      this._gtaoPass.enabled = settings.aoEnabled;
    }
    if (this._bloomPass) {
      this._bloomPass.enabled = settings.bloomEnabled;
    }
    if (this._smaaPass) {
      this._smaaPass.enabled = settings.smaaEnabled;
    }
    this._composer.setPixelRatio(settings.pixelRatio);
  }

  public setSize(width: number, height: number): void {
    if (!this._composer) return;
    this._composer.setSize(width, height);
    this._gtaoPass?.setSize(width, height);
    this._bloomPass?.setSize(width, height);
    this._smaaPass?.setSize(width, height);
  }

  public render(): void {
    if (this._isEnabled && this._composer) {
      this._composer.render();
    } else {
      this._renderer.render(this._scene, this._camera);
    }
  }

  public get isComposerActive(): boolean {
    return this._isEnabled && this._composer !== null;
  }

  public dispose(): void {
    this._composer?.dispose();
    this._gtaoPass?.dispose();
    this._bloomPass?.dispose();
    this._outputPass?.dispose();
    this._smaaPass?.dispose();
    this._composer = null;
    this._isEnabled = false;
  }
}
