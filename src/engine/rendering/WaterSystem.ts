import * as THREE from 'three';
import { PhysicsWorld } from '../physics/PhysicsWorld';

/**
 * TYNDALL — Physical Water System
 * Implements realistic water surface simulation with dynamic wave oscillation,
 * specular Fresnel reflections, underwater caustics, and physical water volume detection.
 */
export class WaterSystem {
  private _scene: THREE.Scene;
  private _physics: PhysicsWorld;
  private _waterMesh: THREE.Mesh;
  private _causticsLight: THREE.PointLight;

  private _waveTimer: number = 0;
  public waterLevel: number = 0.15; // Y level of river

  constructor(scene: THREE.Scene, physics: PhysicsWorld, bounds = { width: 50, length: 18 }) {
    this._scene = scene;
    this._physics = physics;

    // 1. Water Plane Surface
    const waterGeo = new THREE.PlaneGeometry(bounds.width, bounds.length, 64, 64);
    waterGeo.rotateX(-Math.PI / 2); // Lay horizontal

    // Physical water material with glass transmission and subtle emerald tint
    const waterMat = new THREE.MeshPhysicalMaterial({
      color: 0x145a55, // Deep emerald river tint
      roughness: 0.08,
      metalness: 0.1,
      transmission: 0.88,
      ior: 1.333, // Pure water index of refraction
      transparent: true,
      opacity: 0.85,
      reflectivity: 0.9,
      depthWrite: false,
    });

    this._waterMesh = new THREE.Mesh(waterGeo, waterMat);
    this._waterMesh.position.set(0, this.waterLevel, -5);
    this._waterMesh.receiveShadow = true;
    this._scene.add(this._waterMesh);

    // 2. Caustics Dynamic Point Light (Projecting underwater ripple illumination)
    this._causticsLight = new THREE.PointLight(0x40e0d0, 1.8, 12);
    this._causticsLight.position.set(0, this.waterLevel - 0.2, -5);
    this._scene.add(this._causticsLight);

    // 3. Sensor Volume in Physics (Detects when player swims/submerges)
    const halfExtents = new THREE.Vector3(bounds.width * 0.5, 0.8, bounds.length * 0.5);
    this._physics.createStaticBox(
      new THREE.Vector3(0, this.waterLevel - 0.4, -5),
      halfExtents,
      undefined,
      { isWaterVolume: true, waterY: this.waterLevel }
    );
  }

  public update(deltaTime: number): void {
    this._waveTimer += deltaTime;

    // Procedural wave displacement on vertices
    const positionAttr = this._waterMesh.geometry.attributes.position as THREE.BufferAttribute;
    const vertex = new THREE.Vector3();

    for (let i = 0; i < positionAttr.count; i++) {
      vertex.fromBufferAttribute(positionAttr, i);

      // Two superimposed sinusoidal wave trains
      const wave1 = Math.sin(vertex.x * 0.6 + this._waveTimer * 2.2) * 0.04;
      const wave2 = Math.cos(vertex.z * 0.8 + this._waveTimer * 1.8) * 0.035;

      positionAttr.setY(i, wave1 + wave2);
    }
    positionAttr.needsUpdate = true;
    this._waterMesh.geometry.computeVertexNormals();

    // Caustics flicker
    this._causticsLight.intensity = 1.4 + Math.sin(this._waveTimer * 6.0) * 0.4;
  }

  public get waterMesh(): THREE.Mesh {
    return this._waterMesh;
  }

  public dispose(): void {
    this._waterMesh.geometry.dispose();
    (this._waterMesh.material as THREE.Material).dispose();
    this._scene.remove(this._waterMesh);
    this._scene.remove(this._causticsLight);
  }
}
