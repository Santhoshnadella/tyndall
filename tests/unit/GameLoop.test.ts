import { describe, it, expect, beforeEach } from 'vitest';
import { GameLoop } from '../../src/core/GameLoop';
import { Time } from '../../src/core/Time';
import { EventBus } from '../../src/core/EventBus';

describe('GameLoop Subsystem', () => {
  let time: Time;
  let eventBus: EventBus;
  let gameLoop: GameLoop;

  beforeEach(() => {
    time = new Time();
    eventBus = new EventBus();
    gameLoop = new GameLoop(time, eventBus);
  });

  it('initializes in stopped state with 60Hz fixed delta', () => {
    expect(gameLoop.isRunning).toBe(false);
    expect(gameLoop.fixedDeltaTime).toBeCloseTo(1 / 60, 4);
    expect(gameLoop.tickCount).toBe(0);
  });

  it('starts and stops cleanly', () => {
    gameLoop.start();
    expect(gameLoop.isRunning).toBe(true);

    gameLoop.stop();
    expect(gameLoop.isRunning).toBe(false);
  });
});
