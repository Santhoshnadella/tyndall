/**
 * TYNDALL — Engine Time System
 * Accurately tracks high-precision delta time, elapsed time, and time scaling.
 */
export class Time {
  private _previousTime: number = 0;
  private _deltaTime: number = 0;
  private _unscaledDeltaTime: number = 0;
  private _elapsedTime: number = 0;
  private _timeScale: number = 1.0;
  private _frameCount: number = 0;
  private _fps: number = 60;
  private _fpsTimer: number = 0;
  private _framesInSecond: number = 0;

  constructor() {
    this.reset();
  }

  public reset(initialTimestamp?: number): void {
    const now = initialTimestamp !== undefined ? initialTimestamp : (typeof performance !== 'undefined' ? performance.now() : Date.now());
    this._previousTime = now;
    this._deltaTime = 0;
    this._unscaledDeltaTime = 0;
    this._elapsedTime = 0;
    this._frameCount = 0;
    this._fps = 60;
    this._fpsTimer = 0;
    this._framesInSecond = 0;
  }

  /**
   * Updates time state. Returns the clamped scaled delta time in seconds.
   */
  public update(nowTimestamp?: number): number {
    const now = nowTimestamp !== undefined ? nowTimestamp : (typeof performance !== 'undefined' ? performance.now() : Date.now());
    const rawDeltaMs = now - this._previousTime;
    this._previousTime = now;

    // Convert ms to seconds and clamp to max 0.1s (100ms) to prevent simulation explosions on tab change
    this._unscaledDeltaTime = Math.min(Math.max(rawDeltaMs / 1000.0, 0.0), 0.1);
    this._deltaTime = this._unscaledDeltaTime * this._timeScale;
    this._elapsedTime += this._deltaTime;
    this._frameCount++;

    // Calculate rolling FPS
    this._fpsTimer += this._unscaledDeltaTime;
    this._framesInSecond++;
    if (this._fpsTimer >= 1.0) {
      this._fps = Math.round((this._framesInSecond / this._fpsTimer));
      this._framesInSecond = 0;
      this._fpsTimer = 0;
    }

    return this._deltaTime;
  }

  public get deltaTime(): number {
    return this._deltaTime;
  }

  public get unscaledDeltaTime(): number {
    return this._unscaledDeltaTime;
  }

  public get elapsedTime(): number {
    return this._elapsedTime;
  }

  public get frameCount(): number {
    return this._frameCount;
  }

  public get fps(): number {
    return this._fps;
  }

  public get timeScale(): number {
    return this._timeScale;
  }

  public set timeScale(scale: number) {
    this._timeScale = Math.max(0.0, scale);
  }
}
