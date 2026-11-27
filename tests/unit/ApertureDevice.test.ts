import { describe, it, expect } from 'vitest';
import * as THREE from 'three';
import { ApertureDevice } from '../../src/gameplay/aperture/ApertureDevice';
import { SpectralChannel } from '../../src/gameplay/optical/OpticalTypes';

describe('The Aperture Device Subsystem', () => {
  it('initializes in lowered hip pose with coherent cyan light', () => {
    const aperture = new ApertureDevice();
    expect(aperture.isRaised).toBe(false);
    expect(aperture.lumenSightActive).toBe(false);
    expect(aperture.isEmittingBeam).toBe(false);
    aperture.dispose();
  });

  it('toggles raised aim and Lumen Sight modes', () => {
    const aperture = new ApertureDevice();
    aperture.toggleRaised();
    expect(aperture.isRaised).toBe(true);

    aperture.toggleLumenSight();
    expect(aperture.lumenSightActive).toBe(true);
    aperture.dispose();
  });

  it('generates forward coherent ray when raised and firing', () => {
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 100);
    camera.position.set(0, 1.7, 0);
    camera.lookAt(0, 1.7, -10);

    const aperture = new ApertureDevice();
    aperture.attachToCamera(camera);
    aperture.isRaised = true;

    // Update with isFiringInput = true
    aperture.update(1 / 60, true);
    expect(aperture.isEmittingBeam).toBe(true);

    const ray = aperture.generateEmittedRay(camera);
    expect(ray).not.toBeNull();
    expect(ray!.direction.z).toBeCloseTo(-1.0, 2); // Forward
    expect(ray!.wavelength).toBe(SpectralChannel.WHITE);

    // Switch to Lumen Sight
    aperture.toggleLumenSight();
    const uvRay = aperture.generateEmittedRay(camera);
    expect(uvRay!.wavelength).toBe(SpectralChannel.UV);

    aperture.dispose();
  });
});
