import * as THREE from 'three';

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
 * TYNDALL — Volumetric Atmosphere & Day/Night System
 * Implements physically grounded atmospheric light scattering (Tyndall effect),
 * height fog, sun trajectory calculation, and dynamic volumetric god-ray shafts.
 */
export class VolumetricAtmosphere {
  private _scene: THREE.Scene;
  private _sunLight: THREE.DirectionalLight;
  private _ambientLight: THREE.AmbientLight;

  // Volumetric Sun Shafts (God Rays)
  private _godrayGroup: THREE.Group;
  private _shaftMeshes: THREE.Mesh[] = [];

  // Day/Night State
  private _timeOfDay: number = 0.35; // 0.0 (midnight) -> 0.25 (dawn) -> 0.5 (noon) -> 0.75 (dusk)
  private _cycleSpeed: number = 0.005; // Progression speed
  public isCyclePaused: boolean = false;

  constructor(scene: THREE.Scene) {
    this._scene = scene;

    this._ambientLight = new THREE.AmbientLight(0x1a2e3b, 1.4);
    this._scene.add(this._ambientLight);

    // Primary Directional Sun
    this._sunLight = new THREE.DirectionalLight(0xfff1d6, 3.2);
    this._sunLight.castShadow = true;
    this._sunLight.shadow.mapSize.width = 2048;
    this._sunLight.shadow.mapSize.height = 2048;
    this._sunLight.shadow.camera.near = 0.5;
    this._sunLight.shadow.camera.far = 120;
    this._sunLight.shadow.camera.left = -25;
    this._sunLight.shadow.camera.right = 25;
    this._sunLight.shadow.camera.top = 25;
    this._sunLight.shadow.camera.bottom = -25;
    this._sunLight.shadow.bias = -0.0004;
    this._scene.add(this._sunLight);

    // Height fog (Exponential squared decay)
    this._scene.fog = new THREE.FogExp2(0x061118, 0.022);

    this._godrayGroup = new THREE.Group();
    this._godrayGroup.name = 'TyndallVolumetricGodrays';
    this._scene.add(this._godrayGroup);

    this.createGodrayShafts();
    this.updateSunTrajectory(0);
  }

  private createGodrayShafts(): void {
    // Cone geometry representing volumetric light cones penetrating canopy
    const shaftGeo = new THREE.ConeGeometry(3.5, 30.0, 16, 1, true);
    shaftGeo.translate(0, -15.0, 0); // Origin at apex

    const shaftMat = new THREE.MeshBasicMaterial({
      color: 0xffe8ba,
      transparent: true,
      opacity: 0.12,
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
      const shaft = new THREE.Mesh(shaftGeo, shaftMat);
      shaft.position.set(...pos);
      this._shaftMeshes.push(shaft);
      this._godrayGroup.add(shaft);
    }
  }

  public update(deltaTime: number): void {
    if (!this.isCyclePaused) {
      this._timeOfDay = (this._timeOfDay + deltaTime * this._cycleSpeed) % 1.0;
    }
    this.updateSunTrajectory(deltaTime);
  }

  public setTimeOfDay(time: number): void {
    this._timeOfDay = Math.max(0.0, Math.min(1.0, time));
    this.updateSunTrajectory(0);
  }

  public get timeOfDay(): number {
    return this._timeOfDay;
  }

  private updateSunTrajectory(_deltaTime: number): void {
    // Solar angle around circular meridian
    const angle = this._timeOfDay * Math.PI * 2;
    const sunDist = 50.0;

    // Sun trajectory (rises East +X, peaks South, sets West -X)
    const sunX = Math.cos(angle) * sunDist;
    const sunY = Math.sin(angle) * sunDist;
    const sunZ = -20.0;

    this._sunLight.position.set(sunX, Math.max(2.0, sunY), sunZ);
    this._sunLight.lookAt(0, 0, 0);

    // Color temperature grading based on solar altitude
    const elevation = Math.max(0.0, sunY / sunDist);

    if (elevation > 0.4) {
      // Golden Noon
      this._sunLight.color.setHex(0xfff6e5);
      this._sunLight.intensity = 3.4;
      this._ambientLight.color.setHex(0x1a3344);
      this._ambientLight.intensity = 1.3;
      (this._scene.fog as THREE.FogExp2).color.setHex(0x0a1820);
    } else if (elevation > 0.1) {
      // Warm Morning / Golden Hour Dawn
      this._sunLight.color.setHex(0xffaa44);
      this._sunLight.intensity = 2.4;
      this._ambientLight.color.setHex(0x2d2238);
      this._ambientLight.intensity = 1.0;
      (this._scene.fog as THREE.FogExp2).color.setHex(0x140d1a);
    } else {
      // Twilight / Night
      this._sunLight.color.setHex(0x386088);
      this._sunLight.intensity = 0.6;
      this._ambientLight.color.setHex(0x07111c);
      this._ambientLight.intensity = 0.5;
      (this._scene.fog as THREE.FogExp2).color.setHex(0x02070c);
    }

    // Orient volumetric godray cones parallel to sunlight direction
    const sunDir = new THREE.Vector3().subVectors(new THREE.Vector3(0, 0, 0), this._sunLight.position).normalize();
    for (const shaft of this._shaftMeshes) {
      shaft.quaternion.setFromUnitVectors(new THREE.Vector3(0, -1, 0), sunDir);
      // Subtle atmospheric pulsation
      const mat = shaft.material as THREE.MeshBasicMaterial;
      mat.opacity = 0.08 + elevation * 0.08 + Math.sin(this._timeOfDay * 100.0) * 0.015;
    }
  }

  public get sunDirection(): THREE.Vector3 {
    return new THREE.Vector3().subVectors(new THREE.Vector3(0, 0, 0), this._sunLight.position).normalize();
  }

  public dispose(): void {
    for (const shaft of this._shaftMeshes) {
      shaft.geometry.dispose();
      (shaft.material as THREE.Material).dispose();
    }
    this._shaftMeshes = [];
    this._scene.remove(this._godrayGroup);
    this._scene.remove(this._sunLight);
    this._scene.remove(this._ambientLight);
  }
}
