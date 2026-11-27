import * as THREE from 'three';

export type PBRPreset = 'BARK' | 'STONE' | 'GRASS_MOSS' | 'SAND_SALT' | 'OBSIDIAN' | 'MARBLE';

export interface PBRTextureSet {
  map: THREE.CanvasTexture;
  normalMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

/**
 * TYNDALL — Procedural PBR Texture Generator (REVAMP-04)
 * Synthesizes tileable Albedo, Sobel-derived Normal, and Roughness maps
 * using deterministic multi-octave value noise so every surface catches light naturally.
 */
export class ProceduralPBRGenerator {
  private static _cache = new Map<string, PBRTextureSet>();

  private static hash2D(x: number, y: number, seed: number): number {
    const n = Math.sin(x * 127.1 + y * 311.7 + seed * 74.7) * 43758.5453123;
    return n - Math.floor(n);
  }

  private static tileableNoise(u: number, v: number, period: number, seed: number): number {
    const x = u * period;
    const y = v * period;
    const x0 = Math.floor(x) % period;
    const y0 = Math.floor(y) % period;
    const x1 = (x0 + 1) % period;
    const y1 = (y0 + 1) % period;
    const fx = x - Math.floor(x);
    const fy = y - Math.floor(y);
    const sx = fx * fx * (3 - 2 * fx);
    const sy = fy * fy * (3 - 2 * fy);

    const n00 = this.hash2D(x0, y0, seed);
    const n10 = this.hash2D(x1, y0, seed);
    const n01 = this.hash2D(x0, y1, seed);
    const n11 = this.hash2D(x1, y1, seed);

    const nx0 = n00 * (1 - sx) + n10 * sx;
    const nx1 = n01 * (1 - sx) + n11 * sx;
    return nx0 * (1 - sy) + nx1 * sy;
  }

  private static fbm(u: number, v: number, basePeriod: number, octaves: number, seed: number): number {
    let value = 0;
    let amp = 0.5;
    let freq = 1;
    let norm = 0;
    for (let i = 0; i < octaves; i++) {
      value += amp * this.tileableNoise(u, v, basePeriod * freq, seed + i * 19);
      norm += amp;
      amp *= 0.5;
      freq *= 2;
    }
    return value / norm;
  }

  public static createPBRSet(preset: PBRPreset, size: number = 256, repeat: number = 4): PBRTextureSet {
    const key = `${preset}_${size}_${repeat}`;
    if (this._cache.has(key)) {
      return this._cache.get(key)!;
    }

    // Headless Vitest fallback when document is unavailable
    if (typeof document === 'undefined') {
      const dummy = new THREE.CanvasTexture({} as any);
      const set = { map: dummy, normalMap: dummy, roughnessMap: dummy };
      this._cache.set(key, set);
      return set;
    }

    const albedoCanvas = document.createElement('canvas');
    const normalCanvas = document.createElement('canvas');
    const roughCanvas = document.createElement('canvas');
    albedoCanvas.width = normalCanvas.width = roughCanvas.width = size;
    albedoCanvas.height = normalCanvas.height = roughCanvas.height = size;

    const aCtx = albedoCanvas.getContext('2d')!;
    const nCtx = normalCanvas.getContext('2d')!;
    const rCtx = roughCanvas.getContext('2d')!;

    const aImg = aCtx.createImageData(size, size);
    const nImg = nCtx.createImageData(size, size);
    const rImg = rCtx.createImageData(size, size);

    const heightField = new Float32Array(size * size);

    for (let y = 0; y < size; y++) {
      const v = y / size;
      for (let x = 0; x < size; x++) {
        const u = x / size;
        const idx = y * size + x;
        const p = idx * 4;

        let h = 0;
        let r = 128, g = 128, b = 128, rough = 200;

        if (preset === 'BARK') {
          // Vertical fibrous striations + organic moss patches
          const streak = this.fbm((u * 3) % 1, v * 0.25, 8, 4, 11);
          const moss = this.fbm(u, v, 4, 3, 53);
          h = streak * 0.8 + moss * 0.2;
          const isMoss = moss > 0.62 ? (moss - 0.62) * 2.5 : 0;
          r = Math.round((46 + streak * 42) * (1 - isMoss) + 45 * isMoss);
          g = Math.round((32 + streak * 28) * (1 - isMoss) + 82 * isMoss);
          b = Math.round((22 + streak * 18) * (1 - isMoss) + 38 * isMoss);
          rough = Math.round(215 + (1 - h) * 35);
        } else if (preset === 'STONE') {
          const macro = this.fbm(u, v, 6, 4, 23);
          const micro = this.fbm(u, v, 24, 2, 71);
          h = macro * 0.7 + micro * 0.3;
          const moss = macro > 0.64 ? (macro - 0.64) * 2.0 : 0;
          r = Math.round((78 + h * 54) * (1 - moss) + 46 * moss);
          g = Math.round((86 + h * 56) * (1 - moss) + 78 * moss);
          b = Math.round((94 + h * 52) * (1 - moss) + 44 * moss);
          rough = Math.round(170 + (1 - h) * 65);
        } else if (preset === 'GRASS_MOSS') {
          const base = this.fbm(u, v, 8, 4, 37);
          const detail = this.fbm(u, v, 32, 2, 89);
          h = base * 0.65 + detail * 0.35;
          r = Math.round(34 + h * 36);
          g = Math.round(68 + h * 62);
          b = Math.round(28 + h * 26);
          rough = Math.round(210 + detail * 40);
        } else if (preset === 'SAND_SALT') {
          const ripple = Math.sin(u * Math.PI * 12 + this.fbm(u, v, 4, 3, 19) * 3.0) * 0.5 + 0.5;
          const grain = this.fbm(u, v, 24, 2, 41);
          h = ripple * 0.6 + grain * 0.4;
          r = Math.round(210 + h * 40);
          g = Math.round(202 + h * 42);
          b = Math.round(188 + h * 48);
          rough = Math.round(90 + grain * 90);
        } else if (preset === 'OBSIDIAN') {
          const fracture = Math.abs(this.fbm(u, v, 8, 4, 61) - 0.5) * 2.0;
          h = 1.0 - fracture;
          r = Math.round(18 + h * 22);
          g = Math.round(20 + h * 24);
          b = Math.round(26 + h * 30);
          rough = Math.round(45 + fracture * 110);
        } else {
          // MARBLE
          const vein = Math.abs(Math.sin((u + v + this.fbm(u, v, 4, 4, 97) * 0.6) * Math.PI * 4));
          h = vein;
          r = Math.round(220 + vein * 30);
          g = Math.round(226 + vein * 26);
          b = Math.round(235 + vein * 20);
          rough = Math.round(35 + (1 - vein) * 55);
        }

        heightField[idx] = h;
        aImg.data[p] = r;
        aImg.data[p + 1] = g;
        aImg.data[p + 2] = b;
        aImg.data[p + 3] = 255;

        rImg.data[p] = rough;
        rImg.data[p + 1] = rough;
        rImg.data[p + 2] = rough;
        rImg.data[p + 3] = 255;
      }
    }

    // Derive Sobel Normal Map from heightField
    const strength = preset === 'BARK' ? 4.2 : preset === 'STONE' ? 3.5 : 2.2;
    for (let y = 0; y < size; y++) {
      const ym = (y - 1 + size) % size;
      const yp = (y + 1) % size;
      for (let x = 0; x < size; x++) {
        const xm = (x - 1 + size) % size;
        const xp = (x + 1) % size;

        const dX = (heightField[y * size + xp] - heightField[y * size + xm]) * strength;
        const dY = (heightField[yp * size + x] - heightField[ym * size + x]) * strength;

        const nx = -dX;
        const ny = -dY;
        const nz = 1.0;
        const len = Math.hypot(nx, ny, nz);

        const p = (y * size + x) * 4;
        nImg.data[p] = Math.round(((nx / len) * 0.5 + 0.5) * 255);
        nImg.data[p + 1] = Math.round(((ny / len) * 0.5 + 0.5) * 255);
        nImg.data[p + 2] = Math.round(((nz / len) * 0.5 + 0.5) * 255);
        nImg.data[p + 3] = 255;
      }
    }

    aCtx.putImageData(aImg, 0, 0);
    nCtx.putImageData(nImg, 0, 0);
    rCtx.putImageData(rImg, 0, 0);

    const configureTex = (canvas: HTMLCanvasElement, isSRGB: boolean): THREE.CanvasTexture => {
      const tex = new THREE.CanvasTexture(canvas);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.repeat.set(repeat, repeat);
      if (isSRGB) {
        tex.colorSpace = THREE.SRGBColorSpace;
      }
      tex.needsUpdate = true;
      return tex;
    };

    const set: PBRTextureSet = {
      map: configureTex(albedoCanvas, true),
      normalMap: configureTex(normalCanvas, false),
      roughnessMap: configureTex(roughCanvas, false),
    };

    this._cache.set(key, set);
    return set;
  }
}
