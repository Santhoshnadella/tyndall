import * as THREE from 'three';

export interface RendererInitResult {
  renderer: THREE.WebGLRenderer;
  isWebGPU: boolean;
  backendName: string;
  adapterInfo?: GPUAdapterInfo | null;
}

/**
 * TYNDALL — Renderer Factory
 * Detects WebGPU runtime support and asynchronously initializes WebGPURenderer
 * from 'three/webgpu' with robust, graceful fallback to standard WebGLRenderer.
 */
export class RendererFactory {
  /**
   * Initializes the optimal renderer for the host environment.
   */
  public static async createRenderer(canvasContainer: HTMLElement): Promise<RendererInitResult> {
    const width = canvasContainer.clientWidth || window.innerWidth || 1280;
    const height = canvasContainer.clientHeight || window.innerHeight || 720;

    // 1. Optional WebGPU opt-in (?renderer=webgpu); default to Hardware WebGL 2 so
    // CSM, EffectComposer (GTAO/Bloom/SMAA), Physical Sky, and Planar Reflectors work universally.
    const wantsWebGPU =
      typeof window !== 'undefined' &&
      new URLSearchParams(window.location.search).get('renderer') === 'webgpu';

    if (wantsWebGPU && typeof navigator !== 'undefined' && 'gpu' in navigator && (navigator as any).gpu) {
      try {
        const gpu = (navigator as any).gpu;
        const adapter = await gpu.requestAdapter({
          powerPreference: 'high-performance',
        });

        if (adapter) {
          // Dynamic import of Three.js WebGPU module
          const { WebGPURenderer } = await import('three/webgpu');
          const webgpuRenderer = new WebGPURenderer({
            antialias: true,
            powerPreference: 'high-performance',
          });

          await (webgpuRenderer as any).init();
          webgpuRenderer.setSize(width, height);
          webgpuRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

          const domElement = webgpuRenderer.domElement;
          domElement.style.width = '100%';
          domElement.style.height = '100%';
          canvasContainer.appendChild(domElement);

          let adapterInfo: any = null;
          if (typeof adapter.requestAdapterInfo === 'function') {
            try {
              adapterInfo = await adapter.requestAdapterInfo();
            } catch {
              adapterInfo = { architecture: 'WebGPU Adapter' };
            }
          }

          console.info('[TYNDALL] Initialized WebGPURenderer successfully.', adapterInfo);
          return {
            renderer: webgpuRenderer as any,
            isWebGPU: true,
            backendName: 'WebGPU (Hardware Accelerated)',
            adapterInfo,
          };
        }
      } catch (webgpuError) {
        console.warn('[TYNDALL] WebGPU initialization failed or unsupported, falling back to WebGL 2:', webgpuError);
      }
    }

    // 2. WebGL 2 Fallback path
    console.info('[TYNDALL] Initializing WebGL 2 Fallback Renderer...');
    const webglRenderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
    });

    webglRenderer.setSize(width, height);
    webglRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    webglRenderer.toneMapping = THREE.ACESFilmicToneMapping;
    webglRenderer.toneMappingExposure = 1.18;
    webglRenderer.shadowMap.enabled = true;
    webglRenderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const domElement = webglRenderer.domElement;
    domElement.style.width = '100%';
    domElement.style.height = '100%';
    canvasContainer.appendChild(domElement);

    return {
      renderer: webglRenderer,
      isWebGPU: false,
      backendName: 'WebGL 2 (Standard PBR)',
    };
  }
}
