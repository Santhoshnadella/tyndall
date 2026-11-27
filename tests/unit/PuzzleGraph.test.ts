import { describe, it, expect, vi } from 'vitest';
import * as THREE from 'three';
import { PuzzleGraph } from '../../src/gameplay/puzzles/PuzzleGraph';
import { OpticalReceiver } from '../../src/gameplay/optical/OpticalComponents';

describe('Data-Driven Puzzle Graph', () => {
  it('evaluates puzzle conditions and triggers solved/reset callbacks', () => {
    const onSolved = vi.fn();
    const onReset = vi.fn();

    const puzzle = new PuzzleGraph('P1', 'Test Puzzle', 'Align light');
    puzzle.addCondition('REC_01', true);
    puzzle.setCallbacks({ onSolved, onReset });

    const receiver = new OpticalReceiver('REC_01', 'Test Rec', new THREE.Vector3(0, 0, 0));
    const receiversMap = new Map<string, OpticalReceiver>([['REC_01', receiver]]);

    // Initially receiver is not activated
    expect(puzzle.evaluate(receiversMap)).toBe(false);
    expect(onSolved).not.toHaveBeenCalled();

    // Activate receiver
    receiver.isActivated = true;
    expect(puzzle.evaluate(receiversMap)).toBe(true);
    expect(onSolved).toHaveBeenCalledTimes(1);

    // Deactivate receiver (beam broken)
    receiver.isActivated = false;
    expect(puzzle.evaluate(receiversMap)).toBe(false);
    expect(onReset).toHaveBeenCalledTimes(1);
  });
});
