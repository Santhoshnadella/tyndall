import * as THREE from 'three';
import { EventBus } from './EventBus';

/**
 * TYNDALL — Scene Manager
 * Coordinates the primary 3D world scene, camera, and viewmodel layers.
 */
export class SceneManager {
  private _worldScene: THREE.Scene;
  private _mainCamera: THREE.PerspectiveCamera;
  private _eventBus: EventBus;
  private _aspectRatio: number = 1.0;

  constructor(eventBus: EventBus) {
    this._eventBus = eventBus;
    this._worldScene = new THREE.Scene();
    this._worldScene.name = 'TyndallWorldScene';

    const width = typeof window !== 'undefined' ? window.innerWidth : 1280;
    const height = typeof window !== 'undefined' ? window.innerHeight : 720;
    this._aspectRatio = width / Math.max(height, 1);

    // Main perspective camera: 75 deg FOV, clip 0.1m to 2000m
    this._mainCamera = new THREE.PerspectiveCamera(75, this._aspectRatio, 0.1, 2000);
    this._mainCamera.position.set(0, 2.5, 6.0);
    this._mainCamera.lookAt(0, 1.2, 0);

    this.setupWindowListeners();
  }

  private setupWindowListeners(): void {
    if (typeof window === 'undefined') return;
    window.addEventListener('resize', this.onResize, { passive: true });
  }

  public onResize = (): void => {
    if (typeof window === 'undefined') return;
    const width = window.innerWidth;
    const height = window.innerHeight;
    this._aspectRatio = width / Math.max(height, 1);

    this._mainCamera.aspect = this._aspectRatio;
    this._mainCamera.updateProjectionMatrix();

    this._eventBus.emit('WINDOW_RESIZE', {
      width,
      height,
      aspect: this._aspectRatio,
    });
  };

  public get worldScene(): THREE.Scene {
    return this._worldScene;
  }

  public get mainCamera(): THREE.PerspectiveCamera {
    return this._mainCamera;
  }

  public dispose(): void {
    if (typeof window !== 'undefined') {
      window.removeEventListener('resize', this.onResize);
    }
    this._worldScene.clear();
  }
}
