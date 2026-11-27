import * as THREE from 'three';

/**
 * TYNDALL — Shell Texturing 3D Moss System (GFX-02)
 * Stacks concentric thin shell layers with procedural hash-noise alpha clipping
 * and root-to-tip ambient occlusion to create lush 3D velvety moss on ruins & roots.
 */
export class ShellMossSystem {
  private _scene: THREE.Scene;
  private _group: THREE.Group;
  private _materials: THREE.ShaderMaterial[] = [];
  private _uTime = { value: 0 };

  constructor(scene: THREE.Scene) {
    this._scene = scene;
    this._group = new THREE.Group();
    this._group.name = 'ShellMossSystemRoot';
    this._scene.add(this._group);
  }

  /**
   * Adds a 10-layer shell-textured moss patch at the given world position and size.
   */
  public addMossPatch(position: THREE.Vector3, width: number, length: number, layers: number = 10): void {
    const geo = new THREE.PlaneGeometry(width, length, 8, 8);
    geo.rotateX(-Math.PI / 2);

    const shellHeight = 0.16;

    for (let i = 0; i < layers; i++) {
      const hRatio = (i + 1) / layers;
      const mat = new THREE.ShaderMaterial({
        uniforms: {
          uLayer: { value: hRatio },
          uTime: this._uTime,
          uDensity: { value: 38.0 },
        },
        vertexShader: `
          uniform float uLayer;
          uniform float uTime;
          varying vec2 vUv;
          varying float vLayer;
          void main() {
            vUv = uv;
            vLayer = uLayer;
            vec3 pos = position;
            float sway = sin(uTime * 1.8 + pos.x * 1.3 + pos.z * 1.1) * 0.025 * uLayer * uLayer;
            pos.x += sway;
            pos.z += sway * 0.6;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `,
        fragmentShader: `
          uniform float uDensity;
          varying vec2 vUv;
          varying float vLayer;

          float hash21(vec2 p) {
            p = fract(p * vec2(123.34, 456.21));
            p += dot(p, p + 45.32);
            return fract(p.x * p.y);
          }

          void main() {
            vec2 grid = floor(vUv * uDensity);
            vec2 local = fract(vUv * uDensity) - 0.5;
            float h = hash21(grid);
            float dist = length(local) * 2.0;

            // Tapered moss strand clipping per shell layer
            float thickness = (1.0 - vLayer) * 0.85;
            if (h < vLayer * 0.82 || dist > thickness) {
              discard;
            }

            // Root-to-tip ambient occlusion + vibrant sun-tipped moss green
            vec3 rootCol = vec3(0.06, 0.14, 0.05);
            vec3 tipCol = vec3(0.24, 0.52, 0.21);
            vec3 col = mix(rootCol, tipCol, vLayer);
            gl_FragColor = vec4(col, 1.0);
          }
        `,
        side: THREE.DoubleSide,
      });

      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(position.x, position.y + hRatio * shellHeight, position.z);
      this._group.add(mesh);
      this._materials.push(mat);
    }
  }

  public update(deltaTime: number): void {
    this._uTime.value += deltaTime;
  }

  public get patchCount(): number {
    return this._group.children.length;
  }

  public dispose(): void {
    this._group.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
      }
    });
    for (const m of this._materials) {
      m.dispose();
    }
    this._materials = [];
    this._group.clear();
    this._scene.remove(this._group);
  }
}
