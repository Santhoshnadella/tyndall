import { OpticalReceiver } from '../optical/OpticalComponents';

export interface PuzzleCondition {
  receiverId: string;
  targetState: boolean;
}

/**
 * TYNDALL — Data-Driven Puzzle Graph
 * Defines optical puzzle goals, tracks node state transitions, and manages
 * completion conditions and world gate events.
 */
export class PuzzleGraph {
  public id: string;
  public name: string;
  public description: string;

  private _conditions: PuzzleCondition[] = [];
  private _isSolved: boolean = false;
  private _onSolvedCallback?: () => void;
  private _onResetCallback?: () => void;

  constructor(id: string, name: string, description: string) {
    this.id = id;
    this.name = name;
    this.description = description;
  }

  public addCondition(receiverId: string, targetState: boolean = true): void {
    this._conditions.push({ receiverId, targetState });
  }

  public setCallbacks(callbacks: {
    onSolved?: () => void;
    onReset?: () => void;
  }): void {
    this._onSolvedCallback = callbacks.onSolved;
    this._onResetCallback = callbacks.onReset;
  }

  /**
   * Evaluates puzzle completion based on active receiver states.
   */
  public evaluate(receivers: Map<string, OpticalReceiver>): boolean {
    if (this._conditions.length === 0) return false;

    let allMet = true;
    for (const cond of this._conditions) {
      const rec = receivers.get(cond.receiverId);
      if (!rec || rec.isActivated !== cond.targetState) {
        allMet = false;
        break;
      }
    }

    if (allMet && !this._isSolved) {
      this._isSolved = true;
      console.info(`[PuzzleGraph] Puzzle '${this.name}' SOLVED!`);
      if (this._onSolvedCallback) {
        this._onSolvedCallback();
      }
    } else if (!allMet && this._isSolved) {
      this._isSolved = false;
      console.info(`[PuzzleGraph] Puzzle '${this.name}' condition broken -> reset to unsolved.`);
      if (this._onResetCallback) {
        this._onResetCallback();
      }
    }

    return this._isSolved;
  }

  public get isSolved(): boolean {
    return this._isSolved;
  }

  public set isSolved(val: boolean) {
    this._isSolved = val;
  }

  public reset(): void {
    this._isSolved = false;
    if (this._onResetCallback) {
      this._onResetCallback();
    }
  }
}
