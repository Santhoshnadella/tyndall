import * as THREE from 'three';
import { Reflector } from 'three/examples/jsm/objects/Reflector.js';
import { PhysicsWorld } from '../physics/PhysicsWorld';

/**
 * TYNDALL — Physical Water System (AAA-02)
 * Implements realistic water surface simulation with dynamic wave oscillation,
 * real-time planar Reflector, shoreline foam shader, underwater caustics, and swimming volume.
 */
export class WaterSystem {
  private _scene: THREE.Scene;
  private _physics: PhysicsWorld;
  private _waterMesh: THREE.Mesh;
  private _reflector: Reflector | null = null;
  private _causticsLight: THREE.PointLight;

  private _waveTimer: number = 0;
  private _uWaterTime = { value: 0 };
  public waterLevel: number = 0.15; // Y level of river

  constructor(scene: THREE.Scene, physics: PhysicsWorld, bounds = { width: 50, length: 18 }) {
    this._scene = scene;
    this._physics = physics;

    // 1. Water Plane Surface + Procedural Ripple Normal Map
    const waterGeo = new THREE.PlaneGeometry(bounds.width, bounds.length, 64, 64);
    waterGeo.rotateX(-Math.PI / 2); // Lay horizontal

    const waterNormal = this._createRippleNormalMap();

    // Physical water material with Fresnel sky reflection, shoreline foam & emerald tint
    const waterMat = new THREE.MeshPhysicalMaterial({
      color: 0x124e4a,
      roughness: 0.06,
      metalness: 0.08,
      transmission: 0.85,
      ior: 1.333,
      transparent: true,
      opacity: 0.72,
      reflectivity: 0.95,
      normalMap: waterNormal,
      normalScale: new THREE.Vector2(0.45, 0.45),
      depthWrite: false,
    });

    // Beer-Lambert depth absorption + animated Voronoi caustics + shoreline edge foam (GFX-04)
    waterMat.onBeforeCompile = (shader) => {
      shader.uniforms.uWaterTime = this._uWaterTime;
      shader.vertexShader = shader.vertexShader
        .replace('#include <common>', `#include <common>\nvarying vec2 vWaterUv;\nvarying vec3 vWaterWorldPos;`)
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
           vWaterUv = uv;
           vWaterWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`
        );
      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
           uniform float uWaterTime;
           varying vec2 vWaterUv;
           varying vec3 vWaterWorldPos;
           float voronoiCaustic(vec2 p) {
             vec2 i = floor(p);
             vec2 f = fract(p);
             float minDist = 1.0;
             for (int y = -1; y <= 1; y++) {
               for (int x = -1; x <= 1; x++) {
                 vec2 neighbor = vec2(float(x), float(y));
                 vec2 pt = fract(sin(vec2(dot(i + neighbor, vec2(127.1, 311.7)), dot(i + neighbor, vec2(269.5, 183.3)))) * 43758.5453);
                 pt = 0.5 + 0.5 * sin(uWaterTime * 1.4 + 6.2831 * pt);
                 minDist = min(minDist, length(neighbor + pt - f));
               }
             }
             return pow(clamp(minDist, 0.0, 1.0), 3.2);
           }`
        )
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
           float edgeDist = min(vWaterUv.y, 1.0 - vWaterUv.y);
           // Beer-Lambert exponential absorption: crystal-clear shallows -> deep emerald center
           float depthApprox = smoothstep(0.0, 0.45, edgeDist) * 1.6;
           vec3 absorption = exp(-depthApprox * vec3(1.1, 0.35, 0.42));
           diffuseColor.rgb = mix(vec3(0.03, 0.16, 0.18), vec3(0.14, 0.48, 0.46), absorption.g);
           // Voronoi caustics shimmer
           float c1 = voronoiCaustic(vWaterWorldPos.xz * 0.55);
           diffuseColor.rgb += vec3(0.24, 0.68, 0.72) * c1 * 0.45;
           // Shoreline foam
           float foam = smoothstep(0.11, 0.01, edgeDist) * 0.42;
           diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.84, 0.97, 0.99), foam);`
        );
    };

    this._waterMesh = new THREE.Mesh(waterGeo, waterMat);
    this._waterMesh.position.set(0, this.waterLevel, -5);
    this._waterMesh.receiveShadow = true;
    this._scene.add(this._waterMesh);

    // 1b. Real-time Planar Reflector just beneath water surface (browser runtime)
    if (typeof document !== 'undefined') {
      try {
        const refGeo = new THREE.PlaneGeometry(bounds.width, bounds.length);
        this._reflector = new Reflector(refGeo, {
          clipBias: 0.003,
          textureWidth: 512,
          textureHeight: 512,
          color: 0x4b7773,
        });
        this._reflector.rotation.x = -Math.PI / 2;
        this._reflector.position.set(0, this.waterLevel - 0.03, -5);
        this._scene.add(this._reflector);
      } catch {
        this._reflector = null;
      }
    }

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

  private _createRippleNormalMap(): THREE.CanvasTexture {
    if (typeof document === 'undefined') {
      return new THREE.CanvasTexture({} as any);
    }
    const size = 128;
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;
    const img = ctx.createImageData(size, size);

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        const u = (x / size) * Math.PI * 2;
        const v = (y / size) * Math.PI * 2;
        const dx = Math.cos(u * 4 + Math.sin(v * 3)) * 0.35 + Math.cos(u * 9 - v * 5) * 0.15;
        const dy = Math.sin(v * 4 + Math.cos(u * 3)) * 0.35 + Math.sin(v * 8 + u * 6) * 0.15;
        const len = Math.hypot(dx, dy, 1.0);
        const p = (y * size + x) * 4;
        img.data[p] = Math.round(((-dx / len) * 0.5 + 0.5) * 255);
        img.data[p + 1] = Math.round(((-dy / len) * 0.5 + 0.5) * 255);
        img.data[p + 2] = Math.round(((1.0 / len) * 0.5 + 0.5) * 255);
        img.data[p + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(8, 4);
    return tex;
  }

  public update(deltaTime: number): void {
    this._waveTimer += deltaTime;
    this._uWaterTime.value = this._waveTimer;

    const waterMat = this._waterMesh.material as THREE.MeshPhysicalMaterial;
    if (waterMat.normalMap) {
      waterMat.normalMap.offset.x = (this._waveTimer * 0.03) % 1;
      waterMat.normalMap.offset.y = (this._waveTimer * 0.02) % 1;
    }

    // Multi-directional Gerstner-inspired wave displacement on vertices (GFX-04)
    const positionAttr = this._waterMesh.geometry.attributes.position as THREE.BufferAttribute;
    const vertex = new THREE.Vector3();

    for (let i = 0; i < positionAttr.count; i++) {
      vertex.fromBufferAttribute(positionAttr, i);

      const wave1 = Math.sin(vertex.x * 0.65 + this._waveTimer * 2.2) * 0.042;
      const wave2 = Math.cos(vertex.z * 0.85 + this._waveTimer * 1.8) * 0.036;
      const wave3 = Math.sin((vertex.x + vertex.z) * 1.4 - this._waveTimer * 3.1) * 0.018;

      positionAttr.setY(i, wave1 + wave2 + wave3);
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
    this._reflector?.dispose();
    if (this._reflector) {
      this._scene.remove(this._reflector);
    }
    this._waterMesh.geometry.dispose();
    (this._waterMesh.material as THREE.Material).dispose();
    this._scene.remove(this._waterMesh);
    this._scene.remove(this._causticsLight);
  }
}
