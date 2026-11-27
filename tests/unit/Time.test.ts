import { describe, it, expect, beforeEach } from 'vitest';
import { Time } from '../../src/core/Time';

describe('Time Subsystem', () => {
  let time: Time;

  beforeEach(() => {
    time = new Time();
  });

  it('initializes with default values', () => {
    expect(time.deltaTime).toBe(0);
    expect(time.unscaledDeltaTime).toBe(0);
    expect(time.elapsedTime).toBe(0);
    expect(time.frameCount).toBe(0);
    expect(time.timeScale).toBe(1.0);
    expect(time.fps).toBe(60);
  });

  it('calculates correct delta time from timestamps', () => {
    // Initial reset at t=1000
    time.reset(1000);
    // Next frame at t=1016.67 (+16.67ms ~= 60fps)
    const dt = time.update(1016.67);

    expect(dt).toBeCloseTo(0.01667, 4);
    expect(time.deltaTime).toBeCloseTo(0.01667, 4);
    expect(time.elapsedTime).toBeCloseTo(0.01667, 4);
    expect(time.frameCount).toBe(1);
  });

  it('clamps maximum delta time to 0.1s to prevent physics explosion', () => {
    time.reset(1000);
    // Sudden 2 second lag spike (e.g. background tab)
    const dt = time.update(3000);

    expect(dt).toBe(0.1);
    expect(time.unscaledDeltaTime).toBe(0.1);
  });

  it('respects timeScale modifications', () => {
    time.reset(1000);
    time.timeScale = 0.5; // Half speed

    const dt = time.update(1020); // 20ms raw
    expect(time.unscaledDeltaTime).toBeCloseTo(0.02, 4);
    expect(dt).toBeCloseTo(0.01, 4); // 0.02 * 0.5 = 0.01
  });
});
