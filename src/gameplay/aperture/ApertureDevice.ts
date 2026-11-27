import * as THREE from 'three';
import { OpticalRay, SpectralChannel } from '../optical/OpticalTypes';

/**
 * TYNDALL — The Aperture Optical Device
 * The protagonist's primary ancient optical instrument.
 * Modeled with concentric rotating rings, central luminescent crystal core,
 * and support for raising/aiming, Lumen Sight mode, and direct beam projection.
 */
export class ApertureDevice {
  private _rootGroup: THREE.Group;
  private _outerRing: THREE.Mesh;
  private _middleRing: THREE.Mesh;
  private _innerRing: THREE.Mesh;
  private _crystalLens: THREE.Mesh;
  private _coreLight: THREE.PointLight;

  // State
  public isRaised: boolean = false;
  public lumenSightActive: boolean = false;
  public isEmittingBeam: boolean = false;
  public energy: number = 100.0; // 0 to 100%

  private _animTimer: number = 0;
  private _targetPosition = new THREE.Vector3(0.24, -0.22, -0.48); // Lowered rest pose
  private _raisedPosition = new THREE.Vector3(0.0, -0.08, -0.38);  // Raised center aim pose

  constructor() {
    this._rootGroup = new THREE.Group();
    this._rootGroup.name = 'ApertureDeviceRoot';

    // Materials
    const darkAlloyMat = new THREE.MeshStandardMaterial({
      color: 0x1f242c,
      metalness: 0.9,
      roughness: 0.25,
    });

    const brassMat = new THREE.MeshStandardMaterial({
      color: 0xd4a373,
      metalness: 0.85,
      roughness: 0.3,
    });

    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0x88ccff,
      emissive: 0x58a6ff,
      emissiveIntensity: 1.5,
      transmission: 0.85,
      ior: 1.54,
      roughness: 0.1,
      metalness: 0.1,
      transparent: true,
      opacity: 0.9,
    });

    // 1. Outer Mechanical Calibration Ring
    const outerGeo = new THREE.TorusGeometry(0.12, 0.012, 12, 36);
    this._outerRing = new THREE.Mesh(outerGeo, darkAlloyMat);
    this._rootGroup.add(this._outerRing);

    // 2. Middle Counter-Rotating Ring (Brass with Glyphs)
    const midGeo = new THREE.TorusGeometry(0.09, 0.009, 12, 36);
    this._middleRing = new THREE.Mesh(midGeo, brassMat);
    this._rootGroup.add(this._middleRing);

    // 3. Inner Focal Ring
    const innerGeo = new THREE.TorusGeometry(0.065, 0.007, 12, 32);
    this._innerRing = new THREE.Mesh(innerGeo, darkAlloyMat);
    this._rootGroup.add(this._innerRing);

    // 4. Central Optical Crystal Lens
    const lensGeo = new THREE.SphereGeometry(0.045, 24, 24);
    lensGeo.scale(1.0, 1.0, 0.4); // Flatten into convex optical lens
    this._crystalLens = new THREE.Mesh(lensGeo, crystalMat);
    this._rootGroup.add(this._crystalLens);

    // 5. Internal Crystal Point Light
    this._coreLight = new THREE.PointLight(0x58a6ff, 1.8, 4);
    this._rootGroup.add(this._coreLight);

    // Initialize in lowered position
    this._rootGroup.position.copy(this._targetPosition);
  }

  public attachToCamera(camera: THREE.Camera): void {
    camera.add(this._rootGroup);
  }

  public get isAimRaised(): boolean {
    return this.isRaised;
  }

  public get isLumenSightActive(): boolean {
    return this.lumenSightActive;
  }

  public getBeamRay(camera?: THREE.Camera): OpticalRay | null {
    if (!this.isRaised) return null;
    const origin = new THREE.Vector3();
    this._crystalLens.getWorldPosition(origin);
    const direction = new THREE.Vector3();
    if (camera) {
      camera.getWorldDirection(direction);
    } else {
      this._rootGroup.getWorldDirection(direction);
      direction.negate();
    }
    return {
      origin,
      direction: direction.normalize(),
      intensity: this.energy / 100,
      wavelength: this.lumenSightActive ? SpectralChannel.UV : SpectralChannel.WHITE,
      bounceIndex: 0
    };
  }

  public toggleRaised(): void {
    this.isRaised = !this.isRaised;
  }

  public toggleLumenSight(): void {
    this.lumenSightActive = !this.lumenSightActive;
    const crystalMat = this._crystalLens.material as THREE.MeshPhysicalMaterial;
    if (this.lumenSightActive) {
      crystalMat.emissive.setHex(0xaf52de); // Radiant violet for Lumen Sight
      this._coreLight.color.setHex(0xaf52de);
      this._coreLight.intensity = 3.0;
    } else {
      crystalMat.emissive.setHex(0x58a6ff); // Natural coherent cyan
      this._coreLight.color.setHex(0x58a6ff);
      this._coreLight.intensity = 1.8;
    }
    console.info(`[Aperture] Lumen Sight toggled: ${this.lumenSightActive ? 'ACTIVE' : 'OFF'}`);
  }

  public update(deltaTime: number, isFiringInput: boolean): void {
    this._animTimer += deltaTime;

    // Emitting coherent beam when raised and firing
    this.isEmittingBeam = this.isRaised && isFiringInput;

    // Smooth transition between raised aim, firing recoil kickback, and lowered hip pose
    const targetPos = (this.isRaised ? this._raisedPosition : this._targetPosition).clone();
    if (this.isEmittingBeam) {
      targetPos.z += 0.025 + Math.sin(this._animTimer * 35.0) * 0.004;
      targetPos.y += Math.cos(this._animTimer * 28.0) * 0.003;
    }
    this._rootGroup.position.lerp(targetPos, Math.min(1.0, 14.0 * deltaTime));

    // Concentric rings counter-rotation (accelerates when firing)
    const rotationSpeed = this.isEmittingBeam ? 8.0 : this.isRaised ? 3.5 : 0.8;
    this._outerRing.rotation.z += deltaTime * rotationSpeed;
    this._middleRing.rotation.z -= deltaTime * rotationSpeed * 1.4;
    this._innerRing.rotation.z += deltaTime * rotationSpeed * 2.0;

    const pulse = 1.5 + Math.sin(this._animTimer * 5.0) * 0.4;
    (this._crystalLens.material as THREE.MeshPhysicalMaterial).emissiveIntensity = this.isEmittingBeam ? 5.5 : pulse;
    this._coreLight.intensity = this.isEmittingBeam ? 4.5 : this.lumenSightActive ? 3.0 : 1.8;
  }

  /**
   * Generates a coherent optical ray forward from the Aperture lens when firing.
   */
  public generateEmittedRay(camera: THREE.Camera): OpticalRay | null {
    if (!this.isEmittingBeam) return null;

    const origin = new THREE.Vector3();
    this._crystalLens.getWorldPosition(origin);

    const direction = new THREE.Vector3();
    camera.getWorldDirection(direction);

    return {
      origin,
      direction,
      wavelength: this.lumenSightActive ? SpectralChannel.UV : SpectralChannel.WHITE,
      intensity: 1.0,
      bounceIndex: 0,
    };
  }

  public get rootGroup(): THREE.Group {
    return this._rootGroup;
  }

  public dispose(): void {
    this._outerRing.geometry.dispose();
    (this._outerRing.material as THREE.Material).dispose();

    this._middleRing.geometry.dispose();
    (this._middleRing.material as THREE.Material).dispose();

    this._innerRing.geometry.dispose();
    (this._innerRing.material as THREE.Material).dispose();

    this._crystalLens.geometry.dispose();
    (this._crystalLens.material as THREE.Material).dispose();
  }
}
