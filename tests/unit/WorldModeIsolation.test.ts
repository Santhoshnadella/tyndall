import { describe, it, expect } from 'vitest';
import { Game } from '../../src/core/Game';

describe('WorldMode Isolation (REVAMP-01)', () => {
  it('defaults to CAMPAIGN mode to keep spawn free of overlapping test scenes', () => {
    expect(Game.resolveWorldMode()).toBe('CAMPAIGN');
  });

  it('respects explicit SANDBOX_TEST override', () => {
    expect(Game.resolveWorldMode('SANDBOX_TEST')).toBe('SANDBOX_TEST');
  });
});
