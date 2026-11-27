/**
 * TYNDALL — LightEater (Creature AI)
 * Biome 01 shadow entity. Stalks optical beams and the player.
 * States: IDLE, STALK, ABSORBING, FLEEING, BANISHED.
 * Vulnerable to high-intensity coherent UV light (Lumen Sight beam).
 */

import * as THREE from 'three';
import { PhysicsWorld } from '../../engine/physics/PhysicsWorld';

export enum LightEaterState {
  IDLE = 'IDLE',
  STALK = 'STALK',
  ABSORBING = 'ABSORBING',
  FLEEING = 'FLEEING',
  BANISHED = 'BANISHED'
}

export class LightEater {
  private _state: LightEaterState = LightEaterState.IDLE;
  private _group: THREE.Group;
  private _bodyMesh: THREE.Mesh;
  private _spireMeshes: THREE.Mesh[] = [];
  private _glowCore: THREE.PointLight;
  private _position: THREE.Vector3;
  private _targetPosition: THREE.Vector3;
  private _fleeTarget: THREE.Vector3;
  private _speed: number = 2.5;
  private _health: number = 100;
  private _absorbTimer: number = 0;
  private _fleeTimer: number = 0;
  protected _physicsWorld: PhysicsWorld | null = null;
  private _isDisruptingBeam: boolean = false;

  constructor(initialPosition: THREE.Vector3 = new THREE.Vector3(0, 1.5, 0), physicsWorld: PhysicsWorld | null = null) {
    this._position = initialPosition.clone();
    this._targetPosition = initialPosition.clone();
    this._fleeTarget = new THREE.Vector3(0, 1.5, -40);
    this._physicsWorld = physicsWorld;

    this._group = new THREE.Group();
    this._group.position.copy(this._position);

    // Dark crystalline arachnid / shadow spire form
    const bodyGeo = new THREE.DodecahedronGeometry(0.8, 1);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x05070a,
      roughness: 0.15,
      metalness: 0.9,
      emissive: 0x110522,
      emissiveIntensity: 0.4,
      wireframe: false
    });
    this._bodyMesh = new THREE.Mesh(bodyGeo, bodyMat);
    this._bodyMesh.castShadow = true;
    this._group.add(this._bodyMesh);

    // Shifting shadow spires (creature limbs / tentacles)
    const spireGeo = new THREE.ConeGeometry(0.12, 1.4, 5);
    const spireMat = new THREE.MeshStandardMaterial({
      color: 0x0a0c10,
      roughness: 0.3,
      metalness: 0.8
    });

    for (let i = 0; i < 6; i++) {
      const spire = new THREE.Mesh(spireGeo, spireMat);
      const angle = (i / 6) * Math.PI * 2;
      spire.position.set(Math.cos(angle) * 0.6, -0.4, Math.sin(angle) * 0.6);
      spire.rotation.z = Math.cos(angle) * 0.6;
      spire.rotation.x = Math.sin(angle) * 0.6;
      this._group.add(spire);
      this._spireMeshes.push(spire);
    }

    // Inverted dark purple core light
    this._glowCore = new THREE.PointLight(0x6611aa, 1.5, 8);
    this._glowCore.position.set(0, 0, 0);
    this._group.add(this._glowCore);
  }

  public get group(): THREE.Group {
    return this._group;
  }

  public get state(): LightEaterState {
    return this._state;
  }

  public get position(): THREE.Vector3 {
    return this._position;
  }

  public get isDisruptingBeam(): boolean {
    return this._isDisruptingBeam;
  }

  public get health(): number {
    return this._health;
  }

  public setStalkTarget(target: THREE.Vector3): void {
    if (this._state !== LightEaterState.FLEEING && this._state !== LightEaterState.BANISHED) {
      this._targetPosition.copy(target);
      if (this._state === LightEaterState.IDLE) {
        this._state = LightEaterState.STALK;
      }
    }
  }

  /**
   * Called when player focuses Aperture light or coherent beam onto the creature
   */
  public exposeToLight(intensity: number, isUV: boolean): void {
    if (this._state === LightEaterState.BANISHED) return;

    // UV light from Lumen Sight or high-intensity coherent beam harms and repels the creature
    const damage = isUV ? intensity * 40 : intensity * 15;
    this._health = Math.max(0, this._health - damage);

    console.log(`[LightEater] Exposed to ${isUV ? 'UV' : 'standard'} light! Health: ${this._health.toFixed(1)}`);

    if (this._health <= 0) {
      this._state = LightEaterState.BANISHED;
      this._group.visible = false;
      this._isDisruptingBeam = false;
      console.log('[LightEater] Banished by intense illumination!');
    } else {
      this._state = LightEaterState.FLEEING;
      this._fleeTimer = 4.0; // Flee for 4 seconds
      this._isDisruptingBeam = false;
    }
  }

  public update(deltaTime: number, playerPos: THREE.Vector3, beamActiveAtGate: boolean): void {
    if (this._state === LightEaterState.BANISHED) return;

    // Subtle undulation animation
    const time = performance.now() * 0.003;
    this._bodyMesh.rotation.y += deltaTime * 0.8;
    this._bodyMesh.position.y = Math.sin(time * 2.0) * 0.15;

    for (let i = 0; i < this._spireMeshes.length; i++) {
      const spire = this._spireMeshes[i];
      spire.rotation.y = Math.sin(time * 3.0 + i) * 0.3;
      spire.position.y = -0.4 + Math.cos(time * 2.5 + i) * 0.1;
    }

    switch (this._state) {
      case LightEaterState.IDLE:
        // Hover and wait
        break;

      case LightEaterState.STALK: {
        // Move towards target (e.g. gate or player perimeter)
        const dir = new THREE.Vector3().subVectors(this._targetPosition, this._position);
        dir.y = 0;
        const dist = dir.length();
        if (dist > 0.5) {
          dir.normalize();
          this._position.addScaledVector(dir, this._speed * deltaTime);
        } else {
          // If close to an optical beam path, start absorbing
          if (beamActiveAtGate) {
            this._state = LightEaterState.ABSORBING;
            this._absorbTimer = 0;
            this._isDisruptingBeam = true;
          }
        }
        break;
      }

      case LightEaterState.ABSORBING: {
        this._absorbTimer += deltaTime;
        this._isDisruptingBeam = true;
        // Pulse intensely
        const pulse = 1.0 + Math.sin(time * 10.0) * 0.5;
        this._glowCore.intensity = 2.5 * pulse;

        // If player gets too close, stalk player instead
        const toPlayer = this._position.distanceTo(playerPos);
        if (toPlayer < 3.0) {
          this._targetPosition.copy(playerPos);
          this._state = LightEaterState.STALK;
          this._isDisruptingBeam = false;
        }
        break;
      }

      case LightEaterState.FLEEING: {
        this._fleeTimer -= deltaTime;
        const fleeDir = new THREE.Vector3().subVectors(this._fleeTarget, this._position);
        fleeDir.y = 0;
        if (fleeDir.length() > 1.0) {
          fleeDir.normalize();
          this._position.addScaledVector(fleeDir, this._speed * 2.5 * deltaTime);
        }

        if (this._fleeTimer <= 0) {
          this._state = LightEaterState.STALK;
        }
        break;
      }
    }

    this._group.position.copy(this._position);
  }

  public reset(pos: THREE.Vector3): void {
    this._position.copy(pos);
    this._group.position.copy(pos);
    this._health = 100;
    this._state = LightEaterState.IDLE;
    this._isDisruptingBeam = false;
    this._group.visible = true;
  }
}
