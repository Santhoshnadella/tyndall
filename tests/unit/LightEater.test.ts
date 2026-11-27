import { describe, it, expect } from 'vitest';
import * as THREE from 'three';
import { LightEater, LightEaterState } from '../../src/gameplay/creatures/LightEater';

describe('LightEater Creature AI (Phase 05)', () => {
  it('initializes in IDLE state with full health and visual spires', () => {
    const creature = new LightEater(new THREE.Vector3(0, 1.5, -10));
    expect(creature.state).toBe(LightEaterState.IDLE);
    expect(creature.health).toBe(100);
    expect(creature.group.children.length).toBeGreaterThan(5);
  });

  it('transitions from IDLE to STALK when given a target', () => {
    const creature = new LightEater(new THREE.Vector3(0, 1.5, 0));
    creature.setStalkTarget(new THREE.Vector3(0, 1.5, 10));
    expect(creature.state).toBe(LightEaterState.STALK);

    // Update steps position towards stalk target
    creature.update(0.1, new THREE.Vector3(0, 1.5, 0), false);
    expect(creature.position.z).toBeGreaterThan(0);
  });

  it('flees when damaged by light and is banished at zero health', () => {
    const creature = new LightEater(new THREE.Vector3(0, 1.5, 0));
    // Expose to standard light
    creature.exposeToLight(1.0, false);
    expect(creature.health).toBe(85);
    expect(creature.state).toBe(LightEaterState.FLEEING);

    // Expose to high-intensity UV Lumen Sight light (damage = intensity * 40)
    creature.exposeToLight(3.0, true);
    expect(creature.health).toBe(0);
    expect(creature.state).toBe(LightEaterState.BANISHED);
    expect(creature.group.visible).toBe(false);
  });
});
