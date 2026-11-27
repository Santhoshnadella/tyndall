/**
 * TYNDALL — Type-Safe Event Bus
 * Decoupled event system for cross-subsystem communication.
 */

export type EventHandler<T = any> = (data: T) => void;

export interface EngineEvents {
  'ENGINE_BOOTSTRAP_SUCCESS': { rendererType: string; isWebGPU: boolean };
  'ENGINE_ERROR': { error: Error; fatal: boolean };
  'WINDOW_RESIZE': { width: number; height: number; aspect: number };
  'CAMERA_TRANSFORM_CHANGED': { position: [number, number, number]; rotation: [number, number, number] };
  'DEBUG_TOGGLE': boolean;
  'SIMULATION_TICK': { fixedDelta: number; tickCount: number };
  'RENDER_FRAME': { deltaTime: number; frameCount: number };
}

export class EventBus {
  private handlers = new Map<string, Set<EventHandler>>();

  public on<K extends keyof EngineEvents>(event: K, handler: EventHandler<EngineEvents[K]>): () => void {
    const eventName = event as string;
    if (!this.handlers.has(eventName)) {
      this.handlers.set(eventName, new Set());
    }
    const set = this.handlers.get(eventName)!;
    set.add(handler);

    // Return unsubscribe function
    return () => this.off(event, handler);
  }

  public off<K extends keyof EngineEvents>(event: K, handler: EventHandler<EngineEvents[K]>): void {
    const eventName = event as string;
    const set = this.handlers.get(eventName);
    if (set) {
      set.delete(handler);
      if (set.size === 0) {
        this.handlers.delete(eventName);
      }
    }
  }

  public emit<K extends keyof EngineEvents>(event: K, data: EngineEvents[K]): void {
    const eventName = event as string;
    const set = this.handlers.get(eventName);
    if (set) {
      for (const handler of Array.from(set)) {
        try {
          handler(data);
        } catch (err) {
          console.error(`[EventBus] Error in handler for event '${eventName}':`, err);
        }
      }
    }
  }

  public clear(): void {
    this.handlers.clear();
  }
}
