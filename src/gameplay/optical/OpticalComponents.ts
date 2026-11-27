import * as THREE from 'three';
import { IOpticalComponent, OpticalRay, SpectralChannel } from './OpticalTypes';
import { IInteractable } from '../interaction/InteractionManager';

/**
 * Optical Light Source Pylon
 * Emits continuous, coherent optical beams into the world.
 */
export class OpticalLightSource implements IOpticalComponent {
  public id: string;
  public name: string;
  public type: 'SOURCE' = 'SOURCE';
  public position: THREE.Vector3;
  public direction: THREE.Vector3;
  public wavelength: SpectralChannel;
  public intensity: number;
  public isActive: boolean = true;

  constructor(
    id: string,
    name: string,
    position: THREE.Vector3,
    direction: THREE.Vector3,
    wavelength: SpectralChannel = SpectralChannel.WHITE,
    intensity: number = 1.0
  ) {
    this.id = id;
    this.name = name;
    this.position = position.clone();
    this.direction = direction.clone().normalize();
    this.wavelength = wavelength;
    this.intensity = intensity;
  }

  public emitRay(): OpticalRay | null {
    if (!this.isActive) return null;
    return {
      origin: this.position.clone(),
      direction: this.direction.clone(),
      wavelength: this.wavelength,
      intensity: this.intensity,
      bounceIndex: 0,
    };
  }

  public handleRayIntersection(): OpticalRay[] {
    return []; // Sources absorb incoming reverse rays
  }

  public reset(): void {
    this.isActive = true;
  }
}

/**
 * Optical Mirror Component
 * Reflects light according to the specular law of reflection:
 * r = d - 2(d . n)n
 * Supports physical orientation adjustment by player interaction.
 */
export class OpticalMirror implements IOpticalComponent, IInteractable {
  public id: string;
  public name: string;
  public type: 'MIRROR' = 'MIRROR';
  public position: THREE.Vector3;
  public normal: THREE.Vector3;
  public reflectance: number = 0.95; // 5% energy loss per bounce

  // Interaction State
  public promptText: string = 'Rotate Mirror (15°)';
  private _yawAngle: number = 0; // degrees
  public onAngleChanged?: (newAngleDegrees: number, normal: THREE.Vector3) => void;

  constructor(
    id: string,
    name: string,
    position: THREE.Vector3,
    initialNormal: THREE.Vector3 = new THREE.Vector3(0, 0, 1)
  ) {
    this.id = id;
    this.name = name;
    this.position = position.clone();
    this.normal = initialNormal.clone().normalize();
  }

  public canInteract(): boolean {
    return true;
  }

  public onInteract(): void {
    // Rotate mirror azimuth by +15 degrees on each interact
    this._yawAngle = (this._yawAngle + 15) % 360;
    const rad = (this._yawAngle * Math.PI) / 180;
    this.normal.set(Math.sin(rad), 0, Math.cos(rad)).normalize();

    this.promptText = `Rotate Mirror (${this._yawAngle}°)`;
    if (this.onAngleChanged) {
      this.onAngleChanged(this._yawAngle, this.normal);
    }
    console.info(`[OpticalMirror] '${this.name}' rotated to ${this._yawAngle}° | Normal: [${this.normal.x.toFixed(2)}, ${this.normal.y.toFixed(2)}, ${this.normal.z.toFixed(2)}]`);
  }

  public setAngle(angleDegrees: number): void {
    this._yawAngle = angleDegrees % 360;
    const rad = (this._yawAngle * Math.PI) / 180;
    this.normal.set(Math.sin(rad), 0, Math.cos(rad)).normalize();
    if (this.onAngleChanged) {
      this.onAngleChanged(this._yawAngle, this.normal);
    }
  }

  public get yawAngle(): number {
    return this._yawAngle;
  }

  public handleRayIntersection(
    ray: OpticalRay,
    hitPoint: THREE.Vector3,
    surfaceNormal: THREE.Vector3
  ): OpticalRay[] {
    const d = ray.direction;
    const n = surfaceNormal || this.normal;

    // Dot product between incident ray and surface normal
    const dot = d.dot(n);
    if (dot > 0) {
      // Ray is striking back face of mirror
      return [];
    }

    // Specular reflection formula: r = d - 2*(d . n)*n
    const reflectedDir = new THREE.Vector3()
      .copy(d)
      .sub(n.clone().multiplyScalar(2 * dot))
      .normalize();

    // Small offset to prevent self-intersection
    const reflectedOrigin = hitPoint.clone().add(reflectedDir.clone().multiplyScalar(0.01));

    return [
      {
        origin: reflectedOrigin,
        direction: reflectedDir,
        wavelength: ray.wavelength,
        intensity: ray.intensity * this.reflectance,
        bounceIndex: ray.bounceIndex + 1,
      },
    ];
  }

  public reset(): void {
    this.setAngle(0);
  }
}

/**
 * Optical Prism Component
 * Refracts and disperses polychromatic white light into constituent spectral channels
 * (Red, Green, Blue) at discrete dispersion angles.
 */
export class OpticalPrism implements IOpticalComponent {
  public id: string;
  public name: string;
  public type: 'PRISM' = 'PRISM';
  public position: THREE.Vector3;
  public forward: THREE.Vector3;

  constructor(
    id: string,
    name: string,
    position: THREE.Vector3,
    forward: THREE.Vector3 = new THREE.Vector3(0, 0, -1)
  ) {
    this.id = id;
    this.name = name;
    this.position = position.clone();
    this.forward = forward.clone().normalize();
  }

  public handleRayIntersection(ray: OpticalRay, hitPoint: THREE.Vector3): OpticalRay[] {
    // If incoming ray is white, disperse into RGB channels with slight angular separation
    if (ray.wavelength === SpectralChannel.WHITE) {
      const baseDir = ray.direction.clone();
      const up = new THREE.Vector3(0, 1, 0);

      // Red deflects -8 degrees
      const redDir = baseDir.clone().applyAxisAngle(up, (-8 * Math.PI) / 180).normalize();
      // Green continues straight along baseDir
      const greenDir = baseDir.clone();
      // Blue deflects +8 degrees
      const blueDir = baseDir.clone().applyAxisAngle(up, (8 * Math.PI) / 180).normalize();

      const outIntensity = (ray.intensity * 0.95) / 3.0; // Conserve total energy

      return [
        {
          origin: hitPoint.clone().add(redDir.clone().multiplyScalar(0.02)),
          direction: redDir,
          wavelength: SpectralChannel.RED,
          intensity: outIntensity,
          bounceIndex: ray.bounceIndex + 1,
        },
        {
          origin: hitPoint.clone().add(greenDir.clone().multiplyScalar(0.02)),
          direction: greenDir,
          wavelength: SpectralChannel.GREEN,
          intensity: outIntensity,
          bounceIndex: ray.bounceIndex + 1,
        },
        {
          origin: hitPoint.clone().add(blueDir.clone().multiplyScalar(0.02)),
          direction: blueDir,
          wavelength: SpectralChannel.BLUE,
          intensity: outIntensity,
          bounceIndex: ray.bounceIndex + 1,
        },
      ];
    } else {
      // Monochromatic light passes through with refraction
      return [
        {
          origin: hitPoint.clone().add(ray.direction.clone().multiplyScalar(0.02)),
          direction: ray.direction.clone(),
          wavelength: ray.wavelength,
          intensity: ray.intensity * 0.92,
          bounceIndex: ray.bounceIndex + 1,
        },
      ];
    }
  }

  public reset(): void {}
}

/**
 * Optical Photonic Receiver
 * Detects incoming light, accumulates energy when hit by required wavelength,
 * and triggers completion events when fully energized.
 */
export class OpticalReceiver implements IOpticalComponent {
  public id: string;
  public name: string;
  public type: 'RECEIVER' = 'RECEIVER';
  public position: THREE.Vector3;
  public requiredWavelength: SpectralChannel | null; // null = any wavelength

  public energy: number = 0; // 0.0 to 1.0 (0 to 100%)
  public chargeRate: number = 0.8; // charge per second
  public dischargeRate: number = 0.3; // decay per second when unlit
  public isActivated: boolean = false;

  private _isHitThisTick: boolean = false;
  public onActivated?: () => void;
  public onDeactivated?: () => void;

  constructor(
    id: string,
    name: string,
    position: THREE.Vector3,
    requiredWavelength: SpectralChannel | null = null
  ) {
    this.id = id;
    this.name = name;
    this.position = position.clone();
    this.requiredWavelength = requiredWavelength;
  }

  public handleRayIntersection(ray: OpticalRay): OpticalRay[] {
    // Check wavelength requirement
    if (this.requiredWavelength === null || ray.wavelength === this.requiredWavelength) {
      this._isHitThisTick = true;
    }
    // Receivers terminate beams (absorb photons)
    return [];
  }

  public update(deltaTime: number): void {
    if (this._isHitThisTick) {
      this.energy = Math.min(1.0, this.energy + this.chargeRate * deltaTime);
      if (this.energy >= 1.0 && !this.isActivated) {
        this.isActivated = true;
        console.info(`[OpticalReceiver] '${this.name}' fully charged (100%) -> ACTIVATED!`);
        if (this.onActivated) {
          this.onActivated();
        }
      }
    } else {
      // Decay charge when beam is broken
      this.energy = Math.max(0.0, this.energy - this.dischargeRate * deltaTime);
      if (this.energy < 0.2 && this.isActivated) {
        this.isActivated = false;
        console.info(`[OpticalReceiver] '${this.name}' charge dissipated -> DEACTIVATED.`);
        if (this.onDeactivated) {
          this.onDeactivated();
        }
      }
    }
    this._isHitThisTick = false;
  }

  public reset(): void {
    this.energy = 0;
    this.isActivated = false;
    this._isHitThisTick = false;
  }
}
