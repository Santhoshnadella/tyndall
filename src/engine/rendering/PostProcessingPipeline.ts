import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { GTAOPass } from 'three/examples/jsm/postprocessing/GTAOPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { SMAAPass } from 'three/examples/jsm/postprocessing/SMAAPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { ProfileSettings } from '../optimization/QualityProfileManager';
import { BiomeType } from '../../world/streaming/WorldMap';

/**
 * GFX-01: Screen-Space Radial Volumetric God-Ray Shader
 * Samples bright sky pixels radially toward the projected sun position.
 */
const VolumetricGodRayShader = {
  uniforms: {
    tDiffuse: { value: null },
    uSunScreenPos: { value: new THREE.Vector2(0.5, 0.75) },
    uSunFacing: { value: 0.5 },
    uDensity: { value: 0.88 },
    uDecay: { value: 0.94 },
    uWeight: { value: 0.16 },
    uExposure: { value: 0.24 },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform vec2 uSunScreenPos;
    uniform float uSunFacing;
    uniform float uDensity;
    uniform float uDecay;
    uniform float uWeight;
    uniform float uExposure;
    varying vec2 vUv;

    void main() {
      vec4 base = texture2D(tDiffuse, vUv);
      if (uSunFacing <= 0.01) {
        gl_FragColor = base;
        return;
      }

      vec2 deltaTexCoord = (vUv - uSunScreenPos) * (1.0 / 24.0) * uDensity;
      vec2 coord = vUv;
      float illuminationDecay = 1.0;
      vec3 godray = vec3(0.0);

      for (int i = 0; i < 24; i++) {
        coord -= deltaTexCoord;
        vec3 s = texture2D(tDiffuse, clamp(coord, 0.001, 0.999)).rgb;
        float lum = dot(s, vec3(0.2126, 0.7152, 0.0722));
        vec3 bright = s * smoothstep(0.72, 1.15, lum);
        godray += bright * illuminationDecay * uWeight;
        illuminationDecay *= uDecay;
      }

      vec3 finalCol = base.rgb + godray * uExposure * uSunFacing;
      gl_FragColor = vec4(finalCol, base.a);
    }
  `,
};

/**
 * GFX-05: Per-Biome Filmic Color Grading & Aim Peripheral Depth-of-Field Pass
 */
const BiomeGradingAndDoFShader = {
  uniforms: {
    tDiffuse: { value: null },
    uTint: { value: new THREE.Vector3(1.0, 1.02, 0.98) },
    uContrast: { value: 1.06 },
    uAimBlur: { value: 0.0 },
    uResolution: { value: new THREE.Vector2(1280, 720) },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform sampler2D tDiffuse;
    uniform vec3 uTint;
    uniform float uContrast;
    uniform float uAimBlur;
    uniform vec2 uResolution;
    varying vec2 vUv;

    void main() {
      vec2 centered = vUv - 0.5;
      float dist = length(centered);
      vec3 col = texture2D(tDiffuse, vUv).rgb;

      // Peripheral DoF blur when aiming the Aperture (keeps center crosshair razor-sharp)
      if (uAimBlur > 0.01) {
        float blurAmt = smoothstep(0.18, 0.58, dist) * uAimBlur * 2.2;
        vec2 px = (1.0 / uResolution) * blurAmt;
        vec3 blurred = (
          texture2D(tDiffuse, vUv + vec2(px.x, 0.0)).rgb +
          texture2D(tDiffuse, vUv - vec2(px.x, 0.0)).rgb +
          texture2D(tDiffuse, vUv + vec2(0.0, px.y)).rgb +
          texture2D(tDiffuse, vUv - vec2(0.0, px.y)).rgb
        ) * 0.25;
        col = mix(col, blurred, smoothstep(0.18, 0.55, dist) * uAimBlur);
      }

      // Per-biome filmic grading + subtle vignette
      col = (col - 0.5) * uContrast + 0.5;
      col *= uTint;
      float vig = 1.0 - smoothstep(0.45, 0.92, dist) * 0.22;
      col *= vig;

      gl_FragColor = vec4(max(col, 0.0), 1.0);
    }
  `,
};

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
  private _godRayPass: ShaderPass | null = null;
  private _bloomPass: UnrealBloomPass | null = null;
  private _gradingDoFPass: ShaderPass | null = null;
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

      // 3b. Screen-Space Raymarched Volumetric God Rays (GFX-01)
      this._godRayPass = new ShaderPass(VolumetricGodRayShader);
      this._composer.addPass(this._godRayPass);

      // 3c. Per-Biome Color Grading & Aim Depth of Field (GFX-05)
      this._gradingDoFPass = new ShaderPass(BiomeGradingAndDoFShader);
      this._gradingDoFPass.uniforms['uResolution'].value.set(width, height);
      this._composer.addPass(this._gradingDoFPass);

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
    if (this._godRayPass) {
      this._godRayPass.enabled = settings.bloomEnabled;
    }
    this._composer.setPixelRatio(settings.pixelRatio);
  }

  /**
   * Updates sun screen-space projection for God Rays (GFX-01) and Aim DoF / Biome Grading (GFX-05).
   */
  public updateEffects(
    sunWorldDir: THREE.Vector3,
    isAiming: boolean,
    biome: BiomeType,
    deltaTime: number
  ): void {
    if (this._godRayPass) {
      const toSun = sunWorldDir.clone().negate().normalize();
      const camForward = new THREE.Vector3();
      this._camera.getWorldDirection(camForward);
      const facing = Math.max(0, camForward.dot(toSun));
      this._godRayPass.uniforms['uSunFacing'].value = Math.pow(facing, 1.5);

      const sunPoint = this._camera.position.clone().addScaledVector(toSun, 200);
      sunPoint.project(this._camera);
      this._godRayPass.uniforms['uSunScreenPos'].value.set(
        sunPoint.x * 0.5 + 0.5,
        sunPoint.y * 0.5 + 0.5
      );
    }

    if (this._gradingDoFPass) {
      const targetBlur = isAiming ? 0.65 : 0.0;
      const curBlur = this._gradingDoFPass.uniforms['uAimBlur'].value as number;
      this._gradingDoFPass.uniforms['uAimBlur'].value =
        curBlur + (targetBlur - curBlur) * Math.min(1.0, 10.0 * deltaTime);

      const tintMap: Record<BiomeType, [number, number, number]> = {
        [BiomeType.VEIL_FOREST]: [0.98, 1.03, 0.97],
        [BiomeType.GLASS_DESERT]: [1.06, 1.01, 0.91],
        [BiomeType.DROWNED_CITY]: [0.91, 1.02, 1.08],
        [BiomeType.BLACK_MOUNTAIN]: [1.07, 0.95, 0.92],
        [BiomeType.AETHER]: [1.01, 1.01, 1.07],
      };
      const [tr, tg, tb] = tintMap[biome] || [1, 1, 1];
      (this._gradingDoFPass.uniforms['uTint'].value as THREE.Vector3).set(tr, tg, tb);
    }
  }

  public setSize(width: number, height: number): void {
    if (!this._composer) return;
    this._composer.setSize(width, height);
    this._gtaoPass?.setSize(width, height);
    this._bloomPass?.setSize(width, height);
    this._smaaPass?.setSize(width, height);
    this._gradingDoFPass?.uniforms['uResolution'].value.set(width, height);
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
