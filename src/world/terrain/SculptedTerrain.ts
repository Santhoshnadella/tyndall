import * as THREE from 'three';
import RAPIER from '@dimforge/rapier3d-compat';
import { PhysicsWorld } from '../../engine/physics/PhysicsWorld';
import { ProceduralPBRGenerator } from '../../engine/assets/ProceduralPBRGenerator';

/**
 * TYNDALL — Sculpted Noise Terrain (REVAMP-04)
 * Generates multi-octave FBM terrain with river channel carving, spawn clearing,
 * slope/height vertex-color blending, PBR normal/roughness maps, and Rapier heightfield physics.
 */
export class SculptedTerrain {
  private _scene: THREE.Scene;
  private _physics: PhysicsWorld;
  private _mesh: THREE.Mesh;
  private _body: RAPIER.RigidBody | null = null;

  public readonly size: number;
  public readonly segments: number;

  constructor(
    scene: THREE.Scene,
    physics: PhysicsWorld,
    size: number = 160,
    segments: number = 80
  ) {
    this._scene = scene;
    this._physics = physics;
    this.size = size;
    this.segments = segments;

    this._mesh = this._buildTerrain();
    this._scene.add(this._mesh);
  }

  /**
   * Deterministic multi-octave height function with carved river channel at Z = -5
   * and gentle flattened clearing around spawn (0, 0, 5) and altar areas.
   */
  public static sampleHeight(x: number, z: number): number {
    // 1. Multi-octave organic hills
    const hill1 = Math.sin(x * 0.055) * Math.cos(z * 0.055) * 1.9;
    const hill2 = Math.sin(x * 0.13 + 1.2) * Math.sin(z * 0.11 - 0.7) * 0.65;
    const detail = Math.cos(x * 0.31 - z * 0.27) * 0.18;
    let h = hill1 + hill2 + detail;

    // 2. Flatten gentle clearing around spawn & central bridge (radius ~ 14m)
    const distFromCenter = Math.hypot(x, z - 2);
    const clearingBlend = Math.min(1, Math.max(0, (distFromCenter - 8.0) / 14.0));
    h *= clearingBlend;

    // 3. Carve natural river channel along Z = -5
    const distToRiver = Math.abs(z + 5.0 + Math.sin(x * 0.08) * 1.8);
    if (distToRiver < 8.5) {
      const riverFactor = Math.cos((distToRiver / 8.5) * (Math.PI * 0.5));
      h -= riverFactor * 1.45;
    }

    return h;
  }

  private _buildTerrain(): THREE.Mesh {
    const geo = new THREE.PlaneGeometry(this.size, this.size, this.segments, this.segments);
    geo.rotateX(-Math.PI / 2);

    const posAttr = geo.attributes.position as THREE.BufferAttribute;
    const count = posAttr.count;
    const colors = new Float32Array(count * 3);

    // Rapier heightfield expects column-major heights of length (nrows + 1) * (ncols + 1)
    const n = this.segments + 1;
    const rapierHeights = new Float32Array(n * n);

    const mossCol = new THREE.Color(0x2d4c2b);
    const bankCol = new THREE.Color(0x3a3d35);
    const loamCol = new THREE.Color(0x382c21);
    const tempCol = new THREE.Color();

    for (let i = 0; i < count; i++) {
      const x = posAttr.getX(i);
      const z = posAttr.getZ(i);
      const y = SculptedTerrain.sampleHeight(x, z);
      posAttr.setY(i, y);

      // Blend vertex colors by elevation (riverbank stone -> loam -> lush moss)
      if (y < 0.05) {
        tempCol.copy(bankCol);
      } else if (y < 0.45) {
        tempCol.copy(bankCol).lerp(mossCol, (y - 0.05) / 0.4);
      } else {
        tempCol.copy(mossCol).lerp(loamCol, Math.min(0.4, (y - 0.45) * 0.18));
      }
      colors[i * 3] = tempCol.r;
      colors[i * 3 + 1] = tempCol.g;
      colors[i * 3 + 2] = tempCol.b;
    }

    // Populate column-major height array for Rapier heightfield
    for (let col = 0; col < n; col++) {
      for (let row = 0; row < n; row++) {
        const vertexIdx = row * n + col;
        rapierHeights[col * n + row] = posAttr.getY(vertexIdx);
      }
    }

    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    geo.computeVertexNormals();

    const pbr = ProceduralPBRGenerator.createPBRSet('GRASS_MOSS', 256, 24);
    const stonePbr = ProceduralPBRGenerator.createPBRSet('STONE', 256, 18);
    const mat = new THREE.MeshStandardMaterial({
      map: pbr.map,
      normalMap: pbr.normalMap,
      normalScale: new THREE.Vector2(1.15, 1.15),
      roughnessMap: pbr.roughnessMap,
      roughness: 0.88,
      metalness: 0.04,
      vertexColors: true,
    });

    // Slope-based cliff rock blending in shader so steep slopes never stretch moss
    mat.onBeforeCompile = (shader) => {
      shader.uniforms.uRockMap = { value: stonePbr.map };
      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          `#include <common>
           varying vec3 vTerrainWorldNormal;
           varying vec3 vTerrainWorldPos;`
        )
        .replace(
          '#include <worldpos_vertex>',
          `#include <worldpos_vertex>
           vTerrainWorldNormal = normalize(mat3(modelMatrix) * objectNormal);
           vTerrainWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`
        );
      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
           uniform sampler2D uRockMap;
           varying vec3 vTerrainWorldNormal;
           varying vec3 vTerrainWorldPos;`
        )
        .replace(
          '#include <map_fragment>',
          `#include <map_fragment>
           float slope = 1.0 - clamp(vTerrainWorldNormal.y, 0.0, 1.0);
           float rockBlend = smoothstep(0.14, 0.36, slope);
           vec3 rockTex = texture2D(uRockMap, vTerrainWorldPos.xz * 0.14).rgb;
           diffuseColor.rgb = mix(diffuseColor.rgb, rockTex * 0.9, rockBlend);`
        );
    };

    const mesh = new THREE.Mesh(geo, mat);
    mesh.name = 'VeilForestSculptedTerrain';
    mesh.receiveShadow = true;

    // Attach Rapier Heightfield Collider
    const world = this._physics.rawWorld;
    if (world) {
      const bodyDesc = RAPIER.RigidBodyDesc.fixed().setTranslation(0, 0, 0);
      this._body = world.createRigidBody(bodyDesc);
      const colliderDesc = RAPIER.ColliderDesc.heightfield(
        this.segments,
        this.segments,
        rapierHeights,
        new RAPIER.Vector3(this.size, 1.0, this.size)
      ).setFriction(0.8);
      world.createCollider(colliderDesc, this._body);
      world.updateSceneQueries();
    }

    return mesh;
  }

  public get mesh(): THREE.Mesh {
    return this._mesh;
  }

  public dispose(): void {
    if (this._body) {
      this._physics.removeRigidBody(this._body);
      this._body = null;
    }
    this._mesh.geometry.dispose();
    (this._mesh.material as THREE.Material).dispose();
    this._scene.remove(this._mesh);
  }
}
