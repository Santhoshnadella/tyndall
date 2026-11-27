import { describe, it, expect, beforeEach, vi } from 'vitest';
import { EventBus } from '../../src/core/EventBus';

describe('EventBus Subsystem', () => {
  let eventBus: EventBus;

  beforeEach(() => {
    eventBus = new EventBus();
  });

  it('subscribes and triggers event handlers', () => {
    const handler = vi.fn();
    eventBus.on('ENGINE_BOOTSTRAP_SUCCESS', handler);

    eventBus.emit('ENGINE_BOOTSTRAP_SUCCESS', {
      rendererType: 'WebGPU (Hardware Accelerated)',
      isWebGPU: true,
    });

    expect(handler).toHaveBeenCalledTimes(1);
    expect(handler).toHaveBeenCalledWith({
      rendererType: 'WebGPU (Hardware Accelerated)',
      isWebGPU: true,
    });
  });

  it('unsubscribes handler cleanly via returned function', () => {
    const handler = vi.fn();
    const unsubscribe = eventBus.on('DEBUG_TOGGLE', handler);

    eventBus.emit('DEBUG_TOGGLE', true);
    expect(handler).toHaveBeenCalledTimes(1);

    unsubscribe();
    eventBus.emit('DEBUG_TOGGLE', false);
    expect(handler).toHaveBeenCalledTimes(1); // Not called again
  });

  it('isolates handler exceptions without halting other subscribers', () => {
    const faultyHandler = vi.fn(() => {
      throw new Error('Test Error');
    });
    const goodHandler = vi.fn();

    eventBus.on('WINDOW_RESIZE', faultyHandler);
    eventBus.on('WINDOW_RESIZE', goodHandler);

    expect(() => {
      eventBus.emit('WINDOW_RESIZE', { width: 1920, height: 1080, aspect: 16 / 9 });
    }).not.toThrow();

    expect(faultyHandler).toHaveBeenCalledTimes(1);
    expect(goodHandler).toHaveBeenCalledTimes(1);
  });
});
