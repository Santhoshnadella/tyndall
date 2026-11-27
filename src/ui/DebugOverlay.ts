import * as THREE from 'three';
import { Time } from '../core/Time';

export interface DebugTelemetry {
  fps: number;
  frameTimeMs: number;
  backendName: string;
  isWebGPU: boolean;
  drawCalls: number;
  triangles: number;
  geometries: number;
  textures: number;
  camPos: [number, number, number];
  crystalPulseActive: boolean;
}

/**
 * TYNDALL — Debug Overlay
 * Lightweight in-engine telemetry HUD displaying live performance and rendering statistics.
 */
export class DebugOverlay {
  private _container: HTMLElement | null = null;
  private _visible: boolean = true;
  private _time: Time;
  private _backendName: string;
  private _isWebGPU: boolean;

  constructor(time: Time, backendName: string, isWebGPU: boolean) {
    this._time = time;
    this._backendName = backendName;
    this._isWebGPU = isWebGPU;

    if (typeof document !== 'undefined') {
      this._container = document.getElementById('debug-overlay');
    }
  }

  public setBackend(name: string, isWebGPU: boolean): void {
    this._backendName = name;
    this._isWebGPU = isWebGPU;
  }

  public toggle(): void {
    this._visible = !this._visible;
    if (this._container) {
      this._container.style.display = this._visible ? 'block' : 'none';
    }
  }

  public update(renderer: THREE.WebGLRenderer, camera: THREE.PerspectiveCamera, crystalPulse: boolean): void {
    if (!this._visible || !this._container) return;

    const info = renderer.info;
    const frameTimeMs = (this._time.unscaledDeltaTime * 1000).toFixed(2);
    const badgeClass = this._isWebGPU ? 'badge-webgpu' : 'badge-webgl';
    const badgeText = this._isWebGPU ? 'WebGPU' : 'WebGL 2';

    const x = camera.position.x.toFixed(1);
    const y = camera.position.y.toFixed(1);
    const z = camera.position.z.toFixed(1);

    this._container.innerHTML = `
      <div class="debug-title">
        <span>ENGINE TELEMETRY</span>
        <span class="${badgeClass}">${badgeText}</span>
      </div>
      <div class="debug-row"><span class="debug-label">FPS:</span><span class="debug-val" style="color: ${this._time.fps >= 55 ? '#3fb950' : '#d29922'};">${this._time.fps}</span></div>
      <div class="debug-row"><span class="debug-label">Frame Time:</span><span class="debug-val">${frameTimeMs} ms</span></div>
      <div class="debug-row"><span class="debug-label">Backend:</span><span class="debug-val" style="font-size: 0.7rem;">${this._backendName}</span></div>
      <div class="debug-row"><span class="debug-label">Draw Calls:</span><span class="debug-val">${info.render.calls}</span></div>
      <div class="debug-row"><span class="debug-label">Triangles:</span><span class="debug-val">${info.render.triangles.toLocaleString()}</span></div>
      <div class="debug-row"><span class="debug-label">Geometries:</span><span class="debug-val">${info.memory.geometries}</span></div>
      <div class="debug-row"><span class="debug-label">Textures:</span><span class="debug-val">${info.memory.textures}</span></div>
      <div class="debug-row"><span class="debug-label">Camera:</span><span class="debug-val">[${x}, ${y}, ${z}]</span></div>
      <div class="debug-row"><span class="debug-label">Optic Pulse [Space]:</span><span class="debug-val" style="color: ${crystalPulse ? '#58a6ff' : '#8b949e'};">${crystalPulse ? 'ACTIVE' : 'IDLE'}</span></div>
    `;
  }
}
