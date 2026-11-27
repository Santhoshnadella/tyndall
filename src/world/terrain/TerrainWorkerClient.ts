/**
 * TYNDALL — Web Worker Terrain Heightfield Client (GFX-06)
 * Offloads multi-octave FBM terrain heightfield computation to a background Web Worker
 * (with synchronous fallback in Node/Vitest) so chunk streaming never stalls the main thread.
 */

export interface HeightfieldResult {
  heights: Float32Array;
  segments: number;
  size: number;
}

export class TerrainWorkerClient {
  private _worker: Worker | null = null;

  constructor() {
    if (typeof Worker !== 'undefined' && typeof Blob !== 'undefined' && typeof URL !== 'undefined') {
      try {
        const workerCode = `
          self.onmessage = function(e) {
            const { id, offsetX, offsetZ, size, segments } = e.data;
            const n = segments + 1;
            const heights = new Float32Array(n * n);
            for (let row = 0; row < n; row++) {
              const z = offsetZ + (row / segments - 0.5) * size;
              for (let col = 0; col < n; col++) {
                const x = offsetX + (col / segments - 0.5) * size;
                const h1 = Math.sin(x * 0.055) * Math.cos(z * 0.055) * 1.9;
                const h2 = Math.sin(x * 0.13 + 1.2) * Math.sin(z * 0.11 - 0.7) * 0.65;
                heights[col * n + row] = h1 + h2;
              }
            }
            self.postMessage({ id, heights, segments, size }, [heights.buffer]);
          };
        `;
        const blob = new Blob([workerCode], { type: 'application/javascript' });
        this._worker = new Worker(URL.createObjectURL(blob));
      } catch {
        this._worker = null;
      }
    }
  }

  public generateHeightfield(
    offsetX: number,
    offsetZ: number,
    size: number,
    segments: number
  ): Promise<HeightfieldResult> {
    if (!this._worker) {
      // Synchronous fallback for headless/Vitest environments
      const n = segments + 1;
      const heights = new Float32Array(n * n);
      for (let row = 0; row < n; row++) {
        const z = offsetZ + (row / segments - 0.5) * size;
        for (let col = 0; col < n; col++) {
          const x = offsetX + (col / segments - 0.5) * size;
          const h1 = Math.sin(x * 0.055) * Math.cos(z * 0.055) * 1.9;
          const h2 = Math.sin(x * 0.13 + 1.2) * Math.sin(z * 0.11 - 0.7) * 0.65;
          heights[col * n + row] = h1 + h2;
        }
      }
      return Promise.resolve({ heights, segments, size });
    }

    return new Promise((resolve) => {
      const id = Math.random().toString(36).slice(2);
      const handler = (e: MessageEvent) => {
        if (e.data.id === id) {
          this._worker?.removeEventListener('message', handler);
          resolve({
            heights: e.data.heights,
            segments: e.data.segments,
            size: e.data.size,
          });
        }
      };
      this._worker!.addEventListener('message', handler);
      this._worker!.postMessage({ id, offsetX, offsetZ, size, segments });
    });
  }

  public dispose(): void {
    this._worker?.terminate();
    this._worker = null;
  }
}
