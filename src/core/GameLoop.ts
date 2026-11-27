import { Time } from './Time';
import { EventBus } from './EventBus';

/**
 * TYNDALL — Game Loop
 * Fixed-timestep simulation tick (60Hz) decoupled from variable render tick.
 * Uses an accumulator pattern to ensure deterministic simulation.
 */
export class GameLoop {
  private _isRunning: boolean = false;
  private _rafId: number | null = null;
  private _time: Time;
  private _eventBus: EventBus;

  // Fixed physics/simulation timestep (e.g. 60 ticks per sec = ~16.666ms)
  private readonly _fixedDeltaTime: number = 1.0 / 60.0;
  private _accumulator: number = 0;
  private _tickCount: number = 0;

  // Lifecycle callbacks
  private _onUpdate?: (deltaTime: number) => void;
  private _onFixedUpdate?: (fixedDelta: number, tickIndex: number) => void;
  private _onRender?: (deltaTime: number, alpha: number) => void;

  constructor(time: Time, eventBus: EventBus) {
    this._time = time;
    this._eventBus = eventBus;
  }

  public setCallbacks(callbacks: {
    onUpdate?: (deltaTime: number) => void;
    onFixedUpdate?: (fixedDelta: number, tickIndex: number) => void;
    onRender?: (deltaTime: number, alpha: number) => void;
  }): void {
    this._onUpdate = callbacks.onUpdate;
    this._onFixedUpdate = callbacks.onFixedUpdate;
    this._onRender = callbacks.onRender;
  }

  public start(): void {
    if (this._isRunning) return;
    this._isRunning = true;
    this._time.reset();
    this._accumulator = 0;
    this.scheduleFrame();
  }

  public stop(): void {
    this._isRunning = false;
    if (this._rafId !== null && typeof cancelAnimationFrame !== 'undefined') {
      cancelAnimationFrame(this._rafId);
      this._rafId = null;
    }
  }

  private scheduleFrame(): void {
    if (!this._isRunning) return;
    if (typeof requestAnimationFrame !== 'undefined') {
      this._rafId = requestAnimationFrame(this.step);
    }
  }

  private step = (timestamp: number): void => {
    if (!this._isRunning) return;

    const delta = this._time.update(timestamp);

    // Dynamic variable update (e.g. input polling, camera smoothing)
    if (this._onUpdate) {
      this._onUpdate(delta);
    }

    // Accumulator for fixed physics/simulation ticks
    this._accumulator += delta;
    // Cap accumulator to avoid death spiral if tab was suspended
    if (this._accumulator > 0.2) {
      this._accumulator = 0.2;
    }

    while (this._accumulator >= this._fixedDeltaTime) {
      this._tickCount++;
      if (this._onFixedUpdate) {
        this._onFixedUpdate(this._fixedDeltaTime, this._tickCount);
      }
      this._eventBus.emit('SIMULATION_TICK', {
        fixedDelta: this._fixedDeltaTime,
        tickCount: this._tickCount,
      });
      this._accumulator -= this._fixedDeltaTime;
    }

    // Interpolation alpha between previous and next fixed tick
    const alpha = this._accumulator / this._fixedDeltaTime;

    // Render frame
    if (this._onRender) {
      this._onRender(delta, alpha);
    }
    this._eventBus.emit('RENDER_FRAME', {
      deltaTime: delta,
      frameCount: this._time.frameCount,
    });

    this.scheduleFrame();
  };

  public get isRunning(): boolean {
    return this._isRunning;
  }

  public get fixedDeltaTime(): number {
    return this._fixedDeltaTime;
  }

  public get tickCount(): number {
    return this._tickCount;
  }
}
