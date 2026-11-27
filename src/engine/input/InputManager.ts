/**
 * TYNDALL — Input Manager
 * Tracks keyboard, mouse buttons, mouse coordinates, delta movements, and pointer lock.
 */
export class InputManager {
  private _keysDown = new Set<string>();
  private _keysPressedThisFrame = new Set<string>();
  private _keysReleasedThisFrame = new Set<string>();

  private _mouseButtons = new Set<number>();
  private _mouseDeltaX: number = 0;
  private _mouseDeltaY: number = 0;
  private _mouseX: number = 0;
  private _mouseY: number = 0;
  private _scrollDeltaY: number = 0;

  private _isPointerLocked: boolean = false;
  private _targetElement: HTMLElement | null = null;

  constructor(targetElement?: HTMLElement) {
    this._targetElement = targetElement || (typeof document !== 'undefined' ? document.body : null);
    this.bindEvents();
  }

  private bindEvents(): void {
    if (typeof window === 'undefined') return;

    window.addEventListener('keydown', this.handleKeyDown, { passive: false });
    window.addEventListener('keyup', this.handleKeyUp, { passive: true });
    window.addEventListener('mousemove', this.handleMouseMove, { passive: true });
    window.addEventListener('mousedown', this.handleMouseDown, { passive: true });
    window.addEventListener('mouseup', this.handleMouseUp, { passive: true });
    window.addEventListener('wheel', this.handleWheel, { passive: true });
    document.addEventListener('pointerlockchange', this.handlePointerLockChange, { passive: true });
  }

  private handleKeyDown = (e: KeyboardEvent): void => {
    // Prevent scrolling with Space/Arrows during gameplay
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
      e.preventDefault();
    }
    if (!this._keysDown.has(e.code)) {
      this._keysPressedThisFrame.add(e.code);
    }
    this._keysDown.add(e.code);
  };

  private handleKeyUp = (e: KeyboardEvent): void => {
    this._keysDown.delete(e.code);
    this._keysReleasedThisFrame.add(e.code);
  };

  private handleMouseMove = (e: MouseEvent): void => {
    this._mouseDeltaX += e.movementX || 0;
    this._mouseDeltaY += e.movementY || 0;
    this._mouseX = e.clientX;
    this._mouseY = e.clientY;
  };

  private handleMouseDown = (e: MouseEvent): void => {
    this._mouseButtons.add(e.button);
  };

  private handleMouseUp = (e: MouseEvent): void => {
    this._mouseButtons.delete(e.button);
  };

  private handleWheel = (e: WheelEvent): void => {
    this._scrollDeltaY += e.deltaY;
  };

  private handlePointerLockChange = (): void => {
    this._isPointerLocked = document.pointerLockElement === this._targetElement;
  };

  public requestPointerLock(): void {
    if (this._targetElement && typeof this._targetElement.requestPointerLock === 'function') {
      this._targetElement.requestPointerLock();
    }
  }

  public exitPointerLock(): void {
    if (typeof document !== 'undefined' && typeof document.exitPointerLock === 'function') {
      document.exitPointerLock();
    }
  }

  /**
   * Called at the end of each frame to reset per-frame deltas.
   */
  public resetFrameDeltas(): void {
    this._mouseDeltaX = 0;
    this._mouseDeltaY = 0;
    this._scrollDeltaY = 0;
    this._keysPressedThisFrame.clear();
    this._keysReleasedThisFrame.clear();
  }

  public isKeyDown(code: string): boolean {
    return this._keysDown.has(code);
  }

  public isKeyPressed(code: string): boolean {
    return this._keysPressedThisFrame.has(code);
  }

  public isKeyReleased(code: string): boolean {
    return this._keysReleasedThisFrame.has(code);
  }

  public isMouseButtonDown(button: number): boolean {
    return this._mouseButtons.has(button);
  }

  public get mouseDeltaX(): number {
    return this._mouseDeltaX;
  }

  public get mouseDeltaY(): number {
    return this._mouseDeltaY;
  }

  public get mouseX(): number {
    return this._mouseX;
  }

  public get mouseY(): number {
    return this._mouseY;
  }

  public get scrollDeltaY(): number {
    return this._scrollDeltaY;
  }

  public get isPointerLocked(): boolean {
    return this._isPointerLocked;
  }

  public dispose(): void {
    if (typeof window === 'undefined') return;
    window.removeEventListener('keydown', this.handleKeyDown);
    window.removeEventListener('keyup', this.handleKeyUp);
    window.removeEventListener('mousemove', this.handleMouseMove);
    window.removeEventListener('mousedown', this.handleMouseDown);
    window.removeEventListener('mouseup', this.handleMouseUp);
    window.removeEventListener('wheel', this.handleWheel);
    document.removeEventListener('pointerlockchange', this.handlePointerLockChange);
  }
}
