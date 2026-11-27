import * as THREE from 'three';
import { Sky } from 'three/examples/jsm/objects/Sky.js';
import { CSM } from 'three/examples/jsm/csm/CSM.js';

export interface AtmosphereConfig {
  fogColor: number;
  fogDensity: number;
  sunColor: number;
  sunIntensity: number;
  ambientColor: number;
  ambientIntensity: number;
  skyColor: number;
}

/**
 * TYNDALL — Volumetric Atmosphere, Physical Sky & IBL System (REVAMP-02)
 * Implements physically-based Rayleigh/Mie atmospheric scattering (Sky),
 * PMREM environment map IBL reflections, Hemisphere bounce lighting,
 * player-following texel-snapped directional shadows, and soft shader godrays.
 */
export class VolumetricAtmosphere {
  private _scene: THREE.Scene;
  private _sunLight: THREE.DirectionalLight;
  private _sunTarget: THREE.Object3D;
  private _hemiLight: THREE.HemisphereLight;
  private _sky: Sky;
  private _csm: CSM | null = null;
  private _sunVector = new THREE.Vector3(0.4, 0.7, -0.5).normalize();

  // PMREM IBL
  private _pmremGenerator: THREE.PMREMGenerator | null = null;
  private _envScene: THREE.Scene | null = null;
  private _envSky: Sky | null = null;
  private _envRenderTarget: THREE.WebGLRenderTarget | null = null;
  private _lastIblTimeOfDay: number = -1;

  // Volumetric Sun Shafts (God Rays)
  private _godrayGroup: THREE.Group;
  private _shaftMeshes: THREE.Mesh[] = [];
  private _shaftMaterials: THREE.ShaderMaterial[] = [];

  // Day/Night State
  private _timeOfDay: number = 0.32; // Golden morning light by default
  private _cycleSpeed: number = 0.0025;
  public isCyclePaused: boolean = false;

  // Player-Following Shadow Anchor
  private _shadowAnchor = new THREE.Vector3(0, 0, 0);
  private readonly _shadowHalfSize = 48.0;
  private readonly _shadowMapSize = 2048;

  constructor(scene: THREE.Scene) {
    this._scene = scene;

    // 1. Physical Sky Dome
    this._sky = new Sky();
    this._sky.scale.setScalar(4500);
    this._sky.name = 'TyndallPhysicalSky';
    const skyUniforms = this._sky.material.uniforms;
    skyUniforms['turbidity'].value = 4.5;
    skyUniforms['rayleigh'].value = 1.6;
    skyUniforms['mieCoefficient'].value = 0.005;
    skyUniforms['mieDirectionalG'].value = 0.82;
    this._scene.add(this._sky);

    // 2. Hemisphere Bounce Light (Sky Blue -> Forest/Earth Bounce)
    this._hemiLight = new THREE.HemisphereLight(0x9bd1e5, 0x26351d, 0.9);
    this._scene.add(this._hemiLight);

    // 3. Player-Following Directional Sun Light
    this._sunTarget = new THREE.Object3D();
    this._scene.add(this._sunTarget);

    this._sunLight = new THREE.DirectionalLight(0xfff1d6, 3.2);
    this._sunLight.target = this._sunTarget;
    this._sunLight.castShadow = true;
    this._sunLight.shadow.mapSize.width = this._shadowMapSize;
    this._sunLight.shadow.mapSize.height = this._shadowMapSize;
    this._sunLight.shadow.camera.near = 1.0;
    this._sunLight.shadow.camera.far = 220;
    this._sunLight.shadow.camera.left = -this._shadowHalfSize;
    this._sunLight.shadow.camera.right = this._shadowHalfSize;
    this._sunLight.shadow.camera.top = this._shadowHalfSize;
    this._sunLight.shadow.camera.bottom = -this._shadowHalfSize;
    this._sunLight.shadow.bias = -0.0003;
    this._sunLight.shadow.normalBias = 0.025;
    this._scene.add(this._sunLight);

    // 4. Atmospheric Distance Fog (crisp, clear long-range visibility)
    this._scene.fog = new THREE.FogExp2(0x7ca2b8, 0.0024);

    // 5. Soft Shader Volumetric Godrays
    this._godrayGroup = new THREE.Group();
    this._godrayGroup.name = 'TyndallVolumetricGodrays';
    this._scene.add(this._godrayGroup);

    this.createGodrayShafts();
    this.updateSunTrajectory(0);
  }

  private createGodrayShafts(): void {
    const shaftGeo = new THREE.ConeGeometry(4.0, 34.0, 24, 1, true);
    shaftGeo.translate(0, -17.0, 0); // Origin at apex

    const shaftMat = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color(0xffe8ba) },
        uOpacity: { value: 0.14 },
      },
      vertexShader: `
        varying vec2 vUv;
        varying vec3 vNormalView;
        varying vec3 vViewDir;
        void main() {
          vUv = uv;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          vNormalView = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPosition.xyz);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform float uOpacity;
        varying vec2 vUv;
        varying vec3 vNormalView;
        varying vec3 vViewDir;
        void main() {
          // Soft Fresnel edge fade so cone edges never look sharp
          float fresnel = pow(abs(dot(normalize(vNormalView), normalize(vViewDir))), 2.2);
          // Smooth vertical fade at both top and bottom
          float verticalFade = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.65, vUv.y);
          float alpha = uOpacity * fresnel * verticalFade;
          gl_FragColor = vec4(uColor, alpha);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      depthWrite: false,
    });

    const shaftPositions: [number, number, number][] = [
      [2, 28, -6],
      [-8, 26, -14],
      [12, 29, -18],
      [-3, 27, 8],
    ];

    for (const pos of shaftPositions) {
      const mat = shaftMat.clone();
      const shaft = new THREE.Mesh(shaftGeo, mat);
      shaft.position.set(...pos);
      this._shaftMeshes.push(shaft);
      this._shaftMaterials.push(mat);
      this._godrayGroup.add(shaft);
    }
    shaftMat.dispose();
  }

  /**
   * Bakes the physical Sky dome into a PMREM environment map for PBR reflections & IBL.
   * Safe no-op if called without a WebGLRenderer (e.g. headless unit tests).
   */
  public updateEnvironmentIBL(renderer: THREE.WebGLRenderer | null): void {
    if (!renderer || typeof (renderer as any).getContext !== 'function') return;

    // Throttle IBL rebaking unless time of day shifted noticeably
    if (
      this._lastIblTimeOfDay >= 0 &&
      Math.abs(this._timeOfDay - this._lastIblTimeOfDay) < 0.02
    ) {
      return;
    }

    try {
      if (!this._pmremGenerator) {
        this._pmremGenerator = new THREE.PMREMGenerator(renderer);
        this._pmremGenerator.compileEquirectangularShader();
        this._envScene = new THREE.Scene();
        this._envSky = new Sky();
        this._envSky.scale.setScalar(100);
        this._envScene.add(this._envSky);
      }

      if (this._envSky && this._envScene) {
        const srcUniforms = this._sky.material.uniforms;
        const dstUniforms = this._envSky.material.uniforms;
        dstUniforms['turbidity'].value = srcUniforms['turbidity'].value;
        dstUniforms['rayleigh'].value = srcUniforms['rayleigh'].value;
        dstUniforms['mieCoefficient'].value = srcUniforms['mieCoefficient'].value;
        dstUniforms['mieDirectionalG'].value = srcUniforms['mieDirectionalG'].value;
        dstUniforms['sunPosition'].value.copy(srcUniforms['sunPosition'].value);

        const prevTarget = this._envRenderTarget;
        this._envRenderTarget = this._pmremGenerator.fromScene(this._envScene, 0.04);
        this._scene.environment = this._envRenderTarget.texture;
        this._scene.environmentIntensity = 0.85;
        if (prevTarget) {
          prevTarget.dispose();
        }
        this._lastIblTimeOfDay = this._timeOfDay;
      }
    } catch {
      // Gracefully skip if WebGPU / mock renderer doesn't support PMREMGenerator
    }
  }

  /**
   * Enables 4-Cascade Shadow Maps (CSM) for razor-sharp shadows from 2m to 220m.
   */
  public enableCSM(camera: THREE.PerspectiveCamera, isWebGPU: boolean = false): void {
    if (isWebGPU || this._csm) return;
    try {
      this._csm = new CSM({
        maxFar: 220,
        cascades: 4,
        mode: 'practical',
        parent: this._scene,
        shadowMapSize: 2048,
        lightDirection: this._sunVector.clone().negate().normalize(),
        lightIntensity: 3.4,
        lightNear: 0.5,
        lightFar: 240,
        camera,
      });

      // Disable legacy single directional light when CSM is active
      this._sunLight.castShadow = false;
      this._sunLight.intensity = 0;

      // Patch all existing scene materials to sample CSM cascades
      this._scene.traverse((obj) => {
        if (obj instanceof THREE.Mesh && obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          for (const mat of mats) {
            this._csm?.setupMaterial(mat);
          }
        }
      });
      console.info('[VolumetricAtmosphere] 4-Cascade Shadow Maps (CSM) initialized (maxFar: 220m).');
    } catch (err) {
      console.warn('[VolumetricAtmosphere] CSM initialization skipped:', err);
      this._csm = null;
    }
  }

  public get isCSMActive(): boolean {
    return this._csm !== null;
  }

  public update(deltaTime: number, playerPosition?: THREE.Vector3): void {
    if (!this.isCyclePaused) {
      this._timeOfDay = (this._timeOfDay + deltaTime * this._cycleSpeed) % 1.0;
    }
    if (playerPosition) {
      this.updateShadowAnchor(playerPosition);
    }
    this.updateSunTrajectory(deltaTime);
    if (this._csm) {
      this._csm.lightDirection.copy(this._sunVector).negate().normalize();
      if (this._csm.lightDirection.y > -0.08) {
        this._csm.lightDirection.y = -0.08;
        this._csm.lightDirection.normalize();
      }
      this._csm.update();
    }
  }

  /**
   * Snaps the shadow frustum center to texel boundaries around the player
   * so directional shadows follow everywhere with zero edge shimmering.
   */
  private updateShadowAnchor(playerPos: THREE.Vector3): void {
    const texelWorldSize = (this._shadowHalfSize * 2) / this._shadowMapSize;
    this._shadowAnchor.set(
      Math.round(playerPos.x / texelWorldSize) * texelWorldSize,
      Math.round(playerPos.y / texelWorldSize) * texelWorldSize,
      Math.round(playerPos.z / texelWorldSize) * texelWorldSize
    );
  }

  public setTimeOfDay(time: number): void {
    this._timeOfDay = Math.max(0.0, Math.min(1.0, time));
    this._lastIblTimeOfDay = -1; // Force IBL refresh on manual time change
    this.updateSunTrajectory(0);
  }

  public get timeOfDay(): number {
    return this._timeOfDay;
  }

  private updateSunTrajectory(_deltaTime: number): void {
    const angle = this._timeOfDay * Math.PI * 2;
    const sunDist = 90.0;

    // Sun trajectory (rises East +X, peaks South, sets West -X)
    const rawSunX = Math.cos(angle) * sunDist;
    const rawSunY = Math.sin(angle) * sunDist;
    const rawSunZ = -35.0;

    this._sunVector.set(rawSunX, rawSunY, rawSunZ).normalize();

    // Update Physical Sky uniform
    this._sky.material.uniforms['sunPosition'].value.copy(this._sunVector);

    // Position DirectionalLight relative to the player-snapped shadow anchor
    const clampedSunDir = this._sunVector.clone();
    if (clampedSunDir.y < 0.08) {
      clampedSunDir.y = 0.08;
      clampedSunDir.normalize();
    }

    this._sunTarget.position.copy(this._shadowAnchor);
    this._sunTarget.updateMatrixWorld();

    this._sunLight.position
      .copy(this._shadowAnchor)
      .addScaledVector(clampedSunDir, 90.0);

    // Color temperature grading based on solar altitude
    const elevation = Math.max(0.0, this._sunVector.y);
    const fog = this._scene.fog as THREE.FogExp2 | null;

    if (elevation > 0.35) {
      // Crisp Golden Day
      this._sunLight.color.setHex(0xfff5e4);
      this._sunLight.intensity = 3.6;
      this._hemiLight.color.setHex(0xa8dadc);
      this._hemiLight.groundColor.setHex(0x2d3a24);
      this._hemiLight.intensity = 0.95;
      if (fog) fog.color.setHex(0x88adc4);
    } else if (elevation > 0.08) {
      // Golden Hour Dawn / Dusk
      this._sunLight.color.setHex(0xffa952);
      this._sunLight.intensity = 2.6;
      this._hemiLight.color.setHex(0x7c6f94);
      this._hemiLight.groundColor.setHex(0x231d19);
      this._hemiLight.intensity = 0.75;
      if (fog) fog.color.setHex(0x6c5b6e);
    } else {
      // Moonlit Twilight
      this._sunLight.color.setHex(0x4c79a8);
      this._sunLight.intensity = 0.75;
      this._hemiLight.color.setHex(0x16263d);
      this._hemiLight.groundColor.setHex(0x090d12);
      this._hemiLight.intensity = 0.45;
      if (fog) fog.color.setHex(0x0a131f);
    }

    // Orient volumetric godray cones parallel to sunlight direction
    const beamDir = clampedSunDir.clone().negate();
    for (let i = 0; i < this._shaftMeshes.length; i++) {
      const shaft = this._shaftMeshes[i];
      shaft.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), beamDir);
      const mat = this._shaftMaterials[i];
      mat.uniforms['uOpacity'].value = 0.06 + elevation * 0.1 + Math.sin(this._timeOfDay * 100.0) * 0.01;
    }
  }

  public get sunDirection(): THREE.Vector3 {
    return this._sunVector.clone().negate().normalize();
  }

  public get shadowAnchor(): THREE.Vector3 {
    return this._shadowAnchor.clone();
  }

  public dispose(): void {
    for (const shaft of this._shaftMeshes) {
      shaft.geometry.dispose();
    }
    for (const mat of this._shaftMaterials) {
      mat.dispose();
    }
    this._shaftMeshes = [];
    this._shaftMaterials = [];
    this._sky.geometry.dispose();
    (this._sky.material as THREE.Material).dispose();
    this._csm?.dispose();
    this._envRenderTarget?.dispose();
    this._pmremGenerator?.dispose();
    this._scene.remove(this._sky);
    this._scene.remove(this._godrayGroup);
    this._scene.remove(this._sunLight);
    this._scene.remove(this._sunTarget);
    this._scene.remove(this._hemiLight);
  }
}
