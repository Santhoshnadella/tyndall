import * as THREE from 'three';

/**
 * TYNDALL — Atmospheric Particle System
 * Manages GPU-instanced ambient particles: glowing optical motes,
 * drifting forest leaves, and humidity mist particles.
 */
export class ParticleSystem {
  private _scene: THREE.Scene;
  private _motePoints: THREE.Points;
  private _leafMesh: THREE.InstancedMesh;

  private _moteCount: number = 300;
  private _motePositions: Float32Array;
  private _moteVelocities: Float32Array;

  private _leafCount: number = 80;
  private _leafPositions: THREE.Vector3[] = [];
  private _leafRotations: THREE.Euler[] = [];

  constructor(scene: THREE.Scene, bounds = { x: 40, y: 15, z: 40 }) {
    this._scene = scene;

    // 1. Optical Motes (Glowing Photonic Spores)
    const moteGeo = new THREE.BufferGeometry();
    this._motePositions = new Float32Array(this._moteCount * 3);
    this._moteVelocities = new Float32Array(this._moteCount * 3);

    for (let i = 0; i < this._moteCount; i++) {
      this._motePositions[i * 3 + 0] = (Math.random() - 0.5) * bounds.x;
      this._motePositions[i * 3 + 1] = Math.random() * bounds.y + 0.5;
      this._motePositions[i * 3 + 2] = (Math.random() - 0.5) * bounds.z;

      this._moteVelocities[i * 3 + 0] = (Math.random() - 0.5) * 0.3;
      this._moteVelocities[i * 3 + 1] = Math.random() * 0.2 + 0.05; // Gentle upward drift
      this._moteVelocities[i * 3 + 2] = (Math.random() - 0.5) * 0.3;
    }

    moteGeo.setAttribute('position', new THREE.BufferAttribute(this._motePositions, 3));

    const moteMat = new THREE.PointsMaterial({
      color: 0x88e2ff,
      size: 0.18,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    this._motePoints = new THREE.Points(moteGeo, moteMat);
    this._scene.add(this._motePoints);

    // 2. Drifting Forest Leaves (Instanced Small Polygons)
    const leafGeo = new THREE.PlaneGeometry(0.18, 0.12);
    const leafMat = new THREE.MeshStandardMaterial({
      color: 0x2e7d32, // Forest green
      roughness: 0.8,
      side: THREE.DoubleSide,
    });

    this._leafMesh = new THREE.InstancedMesh(leafGeo, leafMat, this._leafCount);
    const dummy = new THREE.Object3D();

    for (let i = 0; i < this._leafCount; i++) {
      const pos = new THREE.Vector3(
        (Math.random() - 0.5) * bounds.x,
        Math.random() * bounds.y + 2.0,
        (Math.random() - 0.5) * bounds.z
      );
      const rot = new THREE.Euler(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI);
      this._leafPositions.push(pos);
      this._leafRotations.push(rot);

      dummy.position.copy(pos);
      dummy.rotation.copy(rot);
      dummy.updateMatrix();
      this._leafMesh.setMatrixAt(i, dummy.matrix);
    }
    this._leafMesh.instanceMatrix.needsUpdate = true;
    this._scene.add(this._leafMesh);
  }

  public update(deltaTime: number): void {
    // 1. Update Optical Motes
    const posAttr = this._motePoints.geometry.attributes.position as THREE.BufferAttribute;
    const array = posAttr.array as Float32Array;

    for (let i = 0; i < this._moteCount; i++) {
      array[i * 3 + 0] += this._moteVelocities[i * 3 + 0] * deltaTime;
      array[i * 3 + 1] += this._moteVelocities[i * 3 + 1] * deltaTime;
      array[i * 3 + 2] += this._moteVelocities[i * 3 + 2] * deltaTime;

      // Wrap around bounds
      if (array[i * 3 + 1] > 14.0) array[i * 3 + 1] = 0.5;
      if (array[i * 3 + 0] > 20.0) array[i * 3 + 0] = -20.0;
      if (array[i * 3 + 0] < -20.0) array[i * 3 + 0] = 20.0;
      if (array[i * 3 + 2] > 20.0) array[i * 3 + 2] = -20.0;
      if (array[i * 3 + 2] < -20.0) array[i * 3 + 2] = 20.0;
    }
    posAttr.needsUpdate = true;

    // 2. Update Drifting Leaves
    const dummy = new THREE.Object3D();
    for (let i = 0; i < this._leafCount; i++) {
      const pos = this._leafPositions[i];
      const rot = this._leafRotations[i];

      pos.y -= deltaTime * 0.8; // Fall downward
      pos.x += Math.sin(pos.y * 2.0) * deltaTime * 0.5; // Wind sway
      rot.x += deltaTime * 1.5;
      rot.z += deltaTime * 1.0;

      if (pos.y < 0.2) {
        pos.y = 12.0;
        pos.x = (Math.random() - 0.5) * 35.0;
        pos.z = (Math.random() - 0.5) * 35.0;
      }

      dummy.position.copy(pos);
      dummy.rotation.copy(rot);
      dummy.updateMatrix();
      this._leafMesh.setMatrixAt(i, dummy.matrix);
    }
    this._leafMesh.instanceMatrix.needsUpdate = true;
  }

  public get moteCount(): number {
    return this._moteCount;
  }

  public get leafCount(): number {
    return this._leafCount;
  }

  public dispose(): void {
    this._motePoints.geometry.dispose();
    (this._motePoints.material as THREE.Material).dispose();
    this._leafMesh.geometry.dispose();
    (this._leafMesh.material as THREE.Material).dispose();
    this._scene.remove(this._motePoints);
    this._scene.remove(this._leafMesh);
  }
}
