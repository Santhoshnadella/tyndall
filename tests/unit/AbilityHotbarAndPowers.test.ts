import { describe, it, expect } from 'vitest';
import * as THREE from 'three';
import { ApertureDevice } from '../../src/gameplay/aperture/ApertureDevice';
import { SpectralChannel } from '../../src/gameplay/optical/OpticalTypes';
import { AbilityManager } from '../../src/gameplay/progression/AbilityManager';
import { AbilityHotbarHUD } from '../../src/ui/AbilityHotbarHUD';

describe('AAA-03: Optical Abilities, Spectrum Shift, Prism Split & Hotbar HUD', () => {
  it('cycles wavelengths through WHITE -> RED -> GREEN -> BLUE -> UV', () => {
    const aperture = new ApertureDevice();
    expect(aperture.activeWavelength).toBe(SpectralChannel.WHITE);
    expect(aperture.cycleWavelength()).toBe(SpectralChannel.RED);
    expect(aperture.cycleWavelength()).toBe(SpectralChannel.GREEN);
    expect(aperture.cycleWavelength()).toBe(SpectralChannel.BLUE);
    expect(aperture.cycleWavelength()).toBe(SpectralChannel.UV);
    expect(aperture.cycleWavelength()).toBe(SpectralChannel.WHITE);
    aperture.dispose();
  });

  it('emits 3 dispersed RGB rays when Prism Split is active', () => {
    const aperture = new ApertureDevice();
    const camera = new THREE.PerspectiveCamera(75, 16 / 9, 0.1, 100);
    aperture.toggleRaised();
    aperture.togglePrismSplit();
    aperture.update(0.016, true);

    const rays = aperture.generateEmittedRays(camera);
    expect(rays.length).toBe(3);
    expect(rays.map((r) => r.wavelength)).toEqual([
      SpectralChannel.RED,
      SpectralChannel.GREEN,
      SpectralChannel.BLUE,
    ]);
    aperture.dispose();
  });

  it('constructs and updates AbilityHotbarHUD across all 12 abilities without throwing', () => {
    const am = new AbilityManager();
    expect(am.allAbilities.length).toBe(12);
    const hud = new AbilityHotbarHUD(am);

    am.unlockAbility('SPECTRUM_SHIFT');
    expect(() => {
      hud.showUnlockToast(am.allAbilities[7]);
      hud.update(0.016, am, 85, SpectralChannel.BLUE, true);
    }).not.toThrow();

    hud.dispose();
  });
});
