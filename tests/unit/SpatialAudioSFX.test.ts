import { describe, it, expect } from 'vitest';
import { AudioManager } from '../../src/audio/AudioManager';

describe('AAA-05: Surface-Aware Spatial Audio & Interaction SFX', () => {
  it('executes surface-aware footstep and interaction chimes safely without throwing', () => {
    const audio = new AudioManager();

    expect(() => {
      audio.playFootstep('GRASS', 1.0);
      audio.playFootstep('STONE', 1.2);
      audio.playFootstep('WATER', 0.9);
      audio.playFootstep('OBSIDIAN', 1.1);
      audio.playInteractChime('MIRROR');
      audio.playInteractChime('PORTAL');
      audio.playInteractChime('UNLOCK');
    }).not.toThrow();

    audio.dispose();
  });
});
