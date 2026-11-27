import * as THREE from 'three';
import { AssetLoader } from '../../engine/assets/AssetLoader';

/**
 * TYNDALL — Calibration Scene (Phase 01 Test Environment)
 * A rich 3D environment testing physical materials, dynamic lighting, shadow maps,
 * floating optical crystal with harmonic rotation, and interactive inspection.
 */
export class CalibrationScene {
  private _scene: THREE.Scene;
  private _assetLoader: AssetLoader;

  // Key entities
  private _crystalGroup: THREE.Group;
  private _crystalMesh: THREE.Mesh;
  private _innerCoreMesh: THREE.Mesh;
  private _orbitalRing1: THREE.Mesh;
  private _orbitalRing2: THREE.Mesh;
  private _crystalLight: THREE.PointLight;

  private _pedestalMesh: THREE.Mesh;
  private _groundMesh: THREE.Mesh;
  private _pillars: THREE.Mesh[] = [];

  // Lighting
  private _dirLight: THREE.DirectionalLight;
  private _ambientLight: THREE.AmbientLight;

  // State
  private _pulseActive: boolean = true;
  private _pulseTimer: number = 0;

  constructor(scene: THREE.Scene, assetLoader: AssetLoader) {
    this._scene = scene;
    this._assetLoader = assetLoader;

    this._crystalGroup = new THREE.Group();
    this._crystalGroup.position.set(0, 1.8, 0);

    // Initialize meshes with temporary dummy geometries (re-assigned in build)
    this._crystalMesh = new THREE.Mesh();
    this._innerCoreMesh = new THREE.Mesh();
    this._orbitalRing1 = new THREE.Mesh();
    this._orbitalRing2 = new THREE.Mesh();
    this._crystalLight = new THREE.PointLight(0x58a6ff, 3, 12, 1.5);
    this._pedestalMesh = new THREE.Mesh();
    this._groundMesh = new THREE.Mesh();

    this._ambientLight = new THREE.AmbientLight(0x101a26, 1.2);
    this._dirLight = new THREE.DirectionalLight(0xfff3db, 2.5);

    this.buildEnvironment();
  }

  private buildEnvironment(): void {
    // 1. Atmosphere / Fog
    this._scene.fog = new THREE.FogExp2(0x04080c, 0.035);

    // 2. Ambient & Sun Lighting
    this._scene.add(this._ambientLight);

    this._dirLight.position.set(10, 18, 12);
    this._dirLight.castShadow = true;
    this._dirLight.shadow.mapSize.width = 2048;
    this._dirLight.shadow.mapSize.height = 2048;
    this._dirLight.shadow.camera.near = 0.5;
    this._dirLight.shadow.camera.far = 50;
    this._dirLight.shadow.camera.left = -10;
    this._dirLight.shadow.camera.right = 10;
    this._dirLight.shadow.camera.top = 10;
    this._dirLight.shadow.camera.bottom = -10;
    this._dirLight.shadow.bias = -0.0005;
    this._scene.add(this._dirLight);

    // 3. Ground Plane with Procedural Calibration Grid
    const groundGeo = new THREE.PlaneGeometry(60, 60, 64, 64);
    const gridTexture = this._assetLoader.createProceduralGridTexture(1024);
    gridTexture.repeat.set(15, 15);

    const groundMat = new THREE.MeshStandardMaterial({
      color: 0x1a232e,
      roughness: 0.85,
      metalness: 0.2,
      map: gridTexture,
    });
    this._groundMesh = new THREE.Mesh(groundGeo, groundMat);
    this._groundMesh.rotation.x = -Math.PI / 2;
    this._groundMesh.receiveShadow = true;
    this._scene.add(this._groundMesh);

    // 4. Ancient Central Pedestal
    const pedestalGeo = new THREE.CylinderGeometry(1.6, 2.0, 0.8, 16);
    const pedestalMat = new THREE.MeshStandardMaterial({
      color: 0x222c38,
      roughness: 0.6,
      metalness: 0.4,
    });
    this._pedestalMesh = new THREE.Mesh(pedestalGeo, pedestalMat);
    this._pedestalMesh.position.set(0, 0.4, 0);
    this._pedestalMesh.castShadow = true;
    this._pedestalMesh.receiveShadow = true;
    this._scene.add(this._pedestalMesh);

    // 5. Surrounding Monolithic Calibration Pillars (4 Quadrants)
    const pillarGeo = new THREE.BoxGeometry(0.8, 4.0, 0.8);
    const pillarMat = new THREE.MeshStandardMaterial({
      color: 0x1b2530,
      roughness: 0.5,
      metalness: 0.3,
    });

    const pillarPositions: [number, number, number][] = [
      [5, 2, 5],
      [-5, 2, 5],
      [5, 2, -5],
      [-5, 2, -5],
    ];

    for (const pos of pillarPositions) {
      const pillar = new THREE.Mesh(pillarGeo, pillarMat);
      pillar.position.set(...pos);
      pillar.castShadow = true;
      pillar.receiveShadow = true;
      this._pillars.push(pillar);
      this._scene.add(pillar);
    }

    // 6. Central Optical Calibration Crystal
    // Main Octahedron Crystal (Refractive Glassy Look)
    const crystalGeo = new THREE.OctahedronGeometry(0.7, 0);
    const crystalMat = new THREE.MeshPhysicalMaterial({
      color: 0x64b5f6,
      roughness: 0.1,
      metalness: 0.1,
      transmission: 0.75, // Physical glass transmission
      ior: 1.52,
      transparent: true,
      opacity: 0.88,
      emissive: 0x153250,
      emissiveIntensity: 0.5,
    });
    this._crystalMesh = new THREE.Mesh(crystalGeo, crystalMat);
    this._crystalMesh.castShadow = true;
    this._crystalGroup.add(this._crystalMesh);

    // Inner Glowing Core (Pure Photonic Energy)
    const coreGeo = new THREE.IcosahedronGeometry(0.25, 2);
    const coreMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x58a6ff,
      emissiveIntensity: 2.5,
      roughness: 0.2,
    });
    this._innerCoreMesh = new THREE.Mesh(coreGeo, coreMat);
    this._crystalGroup.add(this._innerCoreMesh);

    // Dynamic Crystal Point Light
    this._crystalLight.castShadow = true;
    this._crystalLight.shadow.bias = -0.002;
    this._crystalGroup.add(this._crystalLight);

    // Rotating Concentric Mechanical Calibration Rings
    const ringGeo1 = new THREE.TorusGeometry(1.05, 0.025, 12, 48);
    const ringMat1 = new THREE.MeshStandardMaterial({
      color: 0xd29922,
      metalness: 0.9,
      roughness: 0.2,
    });
    this._orbitalRing1 = new THREE.Mesh(ringGeo1, ringMat1);
    this._crystalGroup.add(this._orbitalRing1);

    const ringGeo2 = new THREE.TorusGeometry(1.25, 0.02, 12, 48);
    const ringMat2 = new THREE.MeshStandardMaterial({
      color: 0x58a6ff,
      metalness: 0.85,
      roughness: 0.25,
    });
    this._orbitalRing2 = new THREE.Mesh(ringGeo2, ringMat2);
    this._crystalGroup.add(this._orbitalRing2);

    this._scene.add(this._crystalGroup);
  }

  public togglePulse(): void {
    this._pulseActive = !this._pulseActive;
  }

  public get pulseActive(): boolean {
    return this._pulseActive;
  }

  public update(deltaTime: number): void {
    if (this._pulseActive) {
      this._pulseTimer += deltaTime;
    }

    // Smooth harmonic floating & rotation
    const floatOffset = Math.sin(this._pulseTimer * 2.0) * 0.12;
    this._crystalGroup.position.y = 1.8 + floatOffset;

    // Crystal rotation
    this._crystalMesh.rotation.y += deltaTime * 0.8;
    this._crystalMesh.rotation.x = Math.sin(this._pulseTimer * 1.5) * 0.15;

    // Inner core counter-rotation & pulsing emissive intensity
    this._innerCoreMesh.rotation.y -= deltaTime * 1.6;
    const pulseIntensity = 2.0 + Math.sin(this._pulseTimer * 4.0) * 1.2;
    (this._innerCoreMesh.material as THREE.MeshStandardMaterial).emissiveIntensity = pulseIntensity;
    this._crystalLight.intensity = pulseIntensity * 1.5;

    // Orbital calibration rings rotating on dual orthogonal axes
    this._orbitalRing1.rotation.x += deltaTime * 0.5;
    this._orbitalRing1.rotation.y += deltaTime * 0.7;

    this._orbitalRing2.rotation.z += deltaTime * 0.6;
    this._orbitalRing2.rotation.x -= deltaTime * 0.4;
  }

  public dispose(): void {
    this._groundMesh.geometry.dispose();
    (this._groundMesh.material as THREE.Material).dispose();

    this._pedestalMesh.geometry.dispose();
    (this._pedestalMesh.material as THREE.Material).dispose();

    for (const p of this._pillars) {
      p.geometry.dispose();
      (p.material as THREE.Material).dispose();
    }

    this._crystalMesh.geometry.dispose();
    (this._crystalMesh.material as THREE.Material).dispose();

    this._innerCoreMesh.geometry.dispose();
    (this._innerCoreMesh.material as THREE.Material).dispose();

    this._orbitalRing1.geometry.dispose();
    (this._orbitalRing1.material as THREE.Material).dispose();

    this._orbitalRing2.geometry.dispose();
    (this._orbitalRing2.material as THREE.Material).dispose();
  }
}
