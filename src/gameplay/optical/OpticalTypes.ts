import * as THREE from 'three';

export enum SpectralChannel {
  WHITE = 0,
  RED = 1,
  GREEN = 2,
  BLUE = 3,
  UV = 4,
  IR = 5,
}

export const SPECTRAL_COLORS: Record<SpectralChannel, number> = {
  [SpectralChannel.WHITE]: 0xffffff,
  [SpectralChannel.RED]: 0xff3b30,
  [SpectralChannel.GREEN]: 0x34c759,
  [SpectralChannel.BLUE]: 0x007aff,
  [SpectralChannel.UV]: 0xaf52de,
  [SpectralChannel.IR]: 0xff9500,
};

export const SPECTRAL_EMISSIVE: Record<SpectralChannel, number> = {
  [SpectralChannel.WHITE]: 0x88ccff,
  [SpectralChannel.RED]: 0xff1a1a,
  [SpectralChannel.GREEN]: 0x22cc44,
  [SpectralChannel.BLUE]: 0x1a8cff,
  [SpectralChannel.UV]: 0xcc33ff,
  [SpectralChannel.IR]: 0xff6600,
};

export interface OpticalRay {
  origin: THREE.Vector3;
  direction: THREE.Vector3;
  wavelength: SpectralChannel;
  intensity: number;
  bounceIndex: number;
}

export interface OpticalSegment {
  start: THREE.Vector3;
  end: THREE.Vector3;
  wavelength: SpectralChannel;
  intensity: number;
  hitComponentId?: string;
  hitNormal?: THREE.Vector3;
}

export interface IOpticalComponent {
  id: string;
  name: string;
  type: 'SOURCE' | 'MIRROR' | 'PRISM' | 'RECEIVER' | 'FILTER' | 'GATE';
  position: THREE.Vector3;
  handleRayIntersection(
    ray: OpticalRay,
    hitPoint: THREE.Vector3,
    normal: THREE.Vector3
  ): OpticalRay[];
  reset(): void;
}
