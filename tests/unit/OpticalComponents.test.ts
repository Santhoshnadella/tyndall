import { describe, it, expect, vi } from 'vitest';
import * as THREE from 'three';
import { OpticalPrism, OpticalReceiver } from '../../src/gameplay/optical/OpticalComponents';
import { SpectralChannel, OpticalRay } from '../../src/gameplay/optical/OpticalTypes';

describe('Optical Components (Prism & Receiver)', () => {
  it('disperses polychromatic white light into Red, Green, and Blue spectral channels', () => {
    const prism = new OpticalPrism('P1', 'Test Prism', new THREE.Vector3(0, 0, 0));
    const whiteRay: OpticalRay = {
      origin: new THREE.Vector3(0, 0, 5),
      direction: new THREE.Vector3(0, 0, -1),
      wavelength: SpectralChannel.WHITE,
      intensity: 1.0,
      bounceIndex: 0,
    };

    const outRays = prism.handleRayIntersection(whiteRay, new THREE.Vector3(0, 0, 0));

    expect(outRays.length).toBe(3);
    const wavelengths = outRays.map((r) => r.wavelength);
    expect(wavelengths).toContain(SpectralChannel.RED);
    expect(wavelengths).toContain(SpectralChannel.GREEN);
    expect(wavelengths).toContain(SpectralChannel.BLUE);

    // Verify energy conservation
    const totalOutIntensity = outRays.reduce((sum, r) => sum + r.intensity, 0);
    expect(totalOutIntensity).toBeLessThan(1.0); // Absorbed fraction
    expect(totalOutIntensity).toBeGreaterThan(0.9);
  });

  it('accumulates photonic charge and activates receiver on 100% charge', () => {
    const onActivated = vi.fn();
    const receiver = new OpticalReceiver('R1', 'Sensor Ring', new THREE.Vector3(0, 0, 0));
    receiver.onActivated = onActivated;

    expect(receiver.energy).toBe(0);
    expect(receiver.isActivated).toBe(false);

    // Simulate beam hitting receiver for 2 seconds
    const ray: OpticalRay = {
      origin: new THREE.Vector3(0, 0, 2),
      direction: new THREE.Vector3(0, 0, -1),
      wavelength: SpectralChannel.WHITE,
      intensity: 1.0,
      bounceIndex: 0,
    };

    // Frame 1: hit
    receiver.handleRayIntersection(ray);
    receiver.update(0.5); // Charge += 0.4
    expect(receiver.energy).toBeCloseTo(0.4, 2);
    expect(receiver.isActivated).toBe(false);

    // Frame 2: hit to 100%
    receiver.handleRayIntersection(ray);
    receiver.update(1.0); // Charge += 0.8 -> clamped to 1.0
    expect(receiver.energy).toBe(1.0);
    expect(receiver.isActivated).toBe(true);
    expect(onActivated).toHaveBeenCalledTimes(1);
  });
});
