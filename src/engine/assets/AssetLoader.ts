import * as THREE from 'three';
import { GLTFLoader, GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { DRACOLoader } from 'three/examples/jsm/loaders/DRACOLoader.js';
import { KTX2Loader } from 'three/examples/jsm/loaders/KTX2Loader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';

export interface AssetLoadProgress {
  url: string;
  loaded: number;
  total: number;
  percentage: number;
}

/**
 * TYNDALL — Asset Loader
 * Centralized loading manager with caching, error recovery, and lifecycle management.
 */
export class AssetLoader {
  private _loadingManager: THREE.LoadingManager;
  private _textureLoader: THREE.TextureLoader;
  private _gltfLoader: GLTFLoader;
  private _dracoLoader: DRACOLoader;
  private _ktx2Loader: KTX2Loader;
  private _textureCache = new Map<string, THREE.Texture>();
  private _gltfCache = new Map<string, GLTF>();

  private _onProgressCallback?: (progress: AssetLoadProgress) => void;
  private _onCompleteCallback?: () => void;
  private _onErrorCallback?: (url: string) => void;

  constructor() {
    this._loadingManager = new THREE.LoadingManager();
    this._textureLoader = new THREE.TextureLoader(this._loadingManager);
    this._dracoLoader = new DRACOLoader(this._loadingManager);
    this._dracoLoader.setDecoderPath('https://www.gstatic.com/draco/versioned/decoders/1.5.7/');
    this._ktx2Loader = new KTX2Loader(this._loadingManager);
    this._ktx2Loader.setTranscoderPath('https://www.gstatic.com/basis-universal/versioned/decoders/1.0.0/');
    this._gltfLoader = new GLTFLoader(this._loadingManager);
    this._gltfLoader.setDRACOLoader(this._dracoLoader);
    this._gltfLoader.setKTX2Loader(this._ktx2Loader);
    this._gltfLoader.setMeshoptDecoder(MeshoptDecoder);

    this.setupManager();
  }

  public initKTX2(renderer: THREE.WebGLRenderer | null): void {
    if (!renderer || typeof (renderer as any).getContext !== 'function') return;
    try {
      this._ktx2Loader.detectSupport(renderer);
    } catch {
      // Safe fallback on WebGPU or mock renderer
    }
  }

  private setupManager(): void {
    this._loadingManager.onProgress = (url, loaded, total) => {
      const percentage = total > 0 ? (loaded / total) * 100 : 0;
      if (this._onProgressCallback) {
        this._onProgressCallback({ url, loaded, total, percentage });
      }
    };

    this._loadingManager.onLoad = () => {
      if (this._onCompleteCallback) {
        this._onCompleteCallback();
      }
    };

    this._loadingManager.onError = (url) => {
      console.error(`[AssetLoader] Failed to load asset: ${url}`);
      if (this._onErrorCallback) {
        this._onErrorCallback(url);
      }
    };
  }

  public setCallbacks(callbacks: {
    onProgress?: (progress: AssetLoadProgress) => void;
    onComplete?: () => void;
    onError?: (url: string) => void;
  }): void {
    this._onProgressCallback = callbacks.onProgress;
    this._onCompleteCallback = callbacks.onComplete;
    this._onErrorCallback = callbacks.onError;
  }

  /**
   * Loads a procedural or image texture with caching.
   */
  public async loadTexture(url: string): Promise<THREE.Texture> {
    if (this._textureCache.has(url)) {
      return this._textureCache.get(url)!;
    }

    return new Promise((resolve, reject) => {
      this._textureLoader.load(
        url,
        (texture) => {
          this._textureCache.set(url, texture);
          resolve(texture);
        },
        undefined,
        (err) => reject(err)
      );
    });
  }

  /**
   * Generates a procedural high-precision normal/grid texture for calibration.
   */
  public createProceduralGridTexture(size: number = 512): THREE.CanvasTexture {
    if (typeof document === 'undefined') {
      return new THREE.CanvasTexture({} as any);
    }
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d')!;

    // Dark slate background
    ctx.fillStyle = '#0a0f14';
    ctx.fillRect(0, 0, size, size);

    // Fine grid
    ctx.strokeStyle = '#16222f';
    ctx.lineWidth = 1;
    const step = 32;
    for (let x = 0; x < size; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, size);
      ctx.stroke();
    }
    for (let y = 0; y < size; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(size, y);
      ctx.stroke();
    }

    // Major grid accent
    ctx.strokeStyle = '#23425e';
    ctx.lineWidth = 2;
    for (let x = 0; x < size; x += 128) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, size);
      ctx.stroke();
    }
    for (let y = 0; y < size; y += 128) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(size, y);
      ctx.stroke();
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    return texture;
  }

  public async loadGLTF(url: string): Promise<GLTF> {
    if (this._gltfCache.has(url)) {
      return this._gltfCache.get(url)!;
    }

    return new Promise((resolve, reject) => {
      this._gltfLoader.load(
        url,
        (gltf) => {
          this._gltfCache.set(url, gltf);
          resolve(gltf);
        },
        undefined,
        (err) => reject(err)
      );
    });
  }

  public async loadKTX2(url: string): Promise<THREE.CompressedTexture> {
    if (this._textureCache.has(url)) {
      return this._textureCache.get(url) as THREE.CompressedTexture;
    }

    return new Promise((resolve, reject) => {
      this._ktx2Loader.load(
        url,
        (tex) => {
          this._textureCache.set(url, tex);
          resolve(tex);
        },
        undefined,
        (err) => reject(err)
      );
    });
  }

  public dispose(): void {
    for (const texture of this._textureCache.values()) {
      texture.dispose();
    }
    this._textureCache.clear();
    this._gltfCache.clear();
    this._dracoLoader.dispose();
    this._ktx2Loader.dispose();
  }
}
