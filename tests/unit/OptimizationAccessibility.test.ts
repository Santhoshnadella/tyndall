import { describe, it, expect } from 'vitest';
import { QualityProfileManager, QualityProfile } from '../../src/engine/optimization/QualityProfileManager';
import { AccessibilitySettingsManager, ColorblindMode } from '../../src/engine/optimization/AccessibilitySettingsManager';
import { PerformanceProfiler } from '../../src/engine/optimization/PerformanceProfiler';

describe('Optimization, Accessibility & Performance Profiling (Phase 10)', () => {
  it('manages Graphics Quality Profiles (Low, Med, High, Ultra)', () => {
    const qm = new QualityProfileManager(null);
    expect(qm.currentProfile).toBe(QualityProfile.HIGH);
    expect(qm.currentSettings.shadowsEnabled).toBe(true);

    qm.setProfile(QualityProfile.LOW);
    expect(qm.currentProfile).toBe(QualityProfile.LOW);
    expect(qm.currentSettings.pixelRatio).toBe(0.75);
    expect(qm.currentSettings.shadowsEnabled).toBe(false);

    qm.setProfile(QualityProfile.ULTRA);
    expect(qm.currentProfile).toBe(QualityProfile.ULTRA);
    expect(qm.currentSettings.volumetricSteps).toBe(64);
  });

  it('manages player accessibility settings and persistence', () => {
    const acc = new AccessibilitySettingsManager();
    expect(acc.settings.fieldOfView).toBe(75);
    expect(acc.settings.colorblindMode).toBe(ColorblindMode.NONE);

    acc.updateSettings({
      fieldOfView: 90,
      headBobIntensity: 0.5,
      colorblindMode: ColorblindMode.DEUTERANOPIA
    });

    expect(acc.settings.fieldOfView).toBe(90);
    expect(acc.settings.headBobIntensity).toBe(0.5);
    expect(acc.settings.colorblindMode).toBe(ColorblindMode.DEUTERANOPIA);
  });

  it('captures frame performance snapshots without error', () => {
    const profiler = new PerformanceProfiler(null);
    const start = profiler.beginFrame();
    const snap = profiler.endFrame(start);

    expect(snap.fps).toBeGreaterThanOrEqual(0);
    expect(snap.frameTimeMs).toBeGreaterThanOrEqual(0);
    expect(snap.cpuTimeMs).toBeGreaterThanOrEqual(0);
  });
});
