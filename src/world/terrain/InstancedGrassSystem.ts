import * as THREE from 'three';
import { SculptedTerrain } from './SculptedTerrain';

/**
 * TYNDALL — GPU-Instanced Vertex-Wind Grass System (AAA-01)
 * Renders 6,000 tapered grass blades in a single InstancedMesh draw call
 * with custom GPU vertex-shader wind gusts and smooth distance fade.
 */
export class InstancedGrassSystem {
  private _scene: THREE.Scene;
  private _mesh: THREE.InstancedMesh;
  private _uTime = { value: 0 };

  constructor(scene: THREE.Scene, count: number = 6000, radius: number = 58.0) {
    this._scene = scene;

    // Tapered 3-segment blade geometry (pivot at root y = 0)
    const bladeGeo = new THREE.PlaneGeometry(0.14, 0.85, 1, 3);
    bladeGeo.translate(0, 0.425, 0);

    // Taper blade width toward tip
    const posAttr = bladeGeo.attributes.position as THREE.BufferAttribute;
    for (let i = 0; i < posAttr.count; i++) {
      const y = posAttr.getY(i);
      const t = Math.max(0, y / 0.85);
      posAttr.setX(i, posAttr.getX(i) * (1.0 - t * 0.85));
    }
    bladeGeo.computeVertexNormals();

    const mat = new THREE.MeshStandardMaterial({
      color: 0x3b7a47,
      roughness: 0.78,
      metalness: 0.02,
      side: THREE.DoubleSide,
    });

    // Inject GPU vertex wind + root-to-tip ambient color gradient
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uWindTime = this._uTime;
      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          `#include <common>
           uniform float uWindTime;
           varying float vBladeHeight;
           varying float vViewDist;`
        )
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
           vBladeHeight = clamp(position.y / 0.85, 0.0, 1.0);
           vec4 instWorld = instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);
           vViewDist = length(cameraPosition - instWorld.xyz);
           float gust = sin(uWindTime * 2.1 + instWorld.x * 0.35 + instWorld.z * 0.25) * 0.14
                      + sin(uWindTime * 4.3 + instWorld.x * 0.9) * 0.05;
           float bend = vBladeHeight * vBladeHeight;
           transformed.x += gust * bend;
           transformed.z += gust * 0.55 * bend;`
        );
      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
           varying float vBladeHeight;
           varying float vViewDist;`
        )
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
           // Screen-door dithered LOD fade from 38m to 62m (GFX-06, zero pop-in)
           float lodAlpha = 1.0 - smoothstep(38.0, 62.0, vViewDist);
           float bayer = fract(sin(dot(floor(gl_FragCoord.xy), vec2(12.9898, 78.233))) * 43758.5453);
           if (lodAlpha < bayer) discard;
           diffuseColor.rgb *= mix(vec3(0.45, 0.58, 0.42), vec3(1.15, 1.25, 0.95), vBladeHeight);`
        );
    };

    this._mesh = new THREE.InstancedMesh(bladeGeo, mat, count);
    this._mesh.name = 'VeilForestInstancedGrass';
    this._mesh.receiveShadow = true;
    this._mesh.castShadow = false; // Keeps shadow maps fast & crisp

    const dummy = new THREE.Object3D();
    let placed = 0;
    for (let i = 0; i < count * 2 && placed < count; i++) {
      const angle = (i * 2.399963) % (Math.PI * 2);
      const r = 3.5 + Math.sqrt((i + 1) / (count * 2)) * radius;
      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r;
      const y = SculptedTerrain.sampleHeight(x, z);

      // Skip river channel & stone bridge
      const inBridge = Math.abs(x) < 3.4 && Math.abs(z + 5) < 7.8;
      if (y < 0.08 || inBridge) continue;

      dummy.position.set(x, y - 0.04, z);
      dummy.rotation.set(
        (Math.random() - 0.5) * 0.15,
        Math.random() * Math.PI * 2,
        (Math.random() - 0.5) * 0.15
      );
      const scale = 0.75 + Math.random() * 0.75;
      dummy.scale.set(scale, scale * (0.8 + Math.random() * 0.55), scale);
      dummy.updateMatrix();
      this._mesh.setMatrixAt(placed++, dummy.matrix);
    }

    this._mesh.count = placed;
    this._mesh.instanceMatrix.needsUpdate = true;
    this._scene.add(this._mesh);
  }

  public update(deltaTime: number): void {
    this._uTime.value += deltaTime;
  }

  public get bladeCount(): number {
    return this._mesh.count;
  }

  public dispose(): void {
    this._mesh.geometry.dispose();
    (this._mesh.material as THREE.Material).dispose();
    this._scene.remove(this._mesh);
  }
}
