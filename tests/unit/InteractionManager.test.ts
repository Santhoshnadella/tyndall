import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import * as THREE from 'three';
import { PhysicsWorld } from '../../src/engine/physics/PhysicsWorld';
import { InputManager } from '../../src/engine/input/InputManager';
import { InteractionManager, IInteractable } from '../../src/gameplay/interaction/InteractionManager';

describe('InteractionManager Subsystem', () => {
  let camera: THREE.PerspectiveCamera;
  let physics: PhysicsWorld;
  let input: InputManager;
  let interaction: InteractionManager;

  beforeEach(async () => {
    camera = new THREE.PerspectiveCamera(75, 16 / 9, 0.1, 1000);
    camera.position.set(0, 1.7, 0);
    camera.lookAt(0, 1.7, -5); // Looking down -Z

    physics = new PhysicsWorld();
    await physics.initialize();
    input = new InputManager();

    interaction = new InteractionManager(camera, physics, input);
  });

  afterEach(() => {
    physics.dispose();
    input.dispose();
  });

  it('detects interactable objects in camera line of sight within range', () => {
    const onInteract = vi.fn();
    const mockInteractable: IInteractable = {
      name: 'Ancient Switch',
      promptText: 'Activate Switch',
      canInteract: () => true,
      onInteract,
    };

    // Place interactable at z = -2.0 (well within 3.2m range)
    const pos = new THREE.Vector3(0, 1.7, -2.0);
    const half = new THREE.Vector3(0.5, 0.5, 0.5);
    physics.createStaticBox(pos, half, undefined, mockInteractable);

    interaction.update();

    expect(interaction.currentHoverTarget).toBe(mockInteractable);
    expect(interaction.currentHoverTarget?.name).toBe('Ancient Switch');
  });

  it('does not detect interactables beyond max interaction range', () => {
    const mockInteractable: IInteractable = {
      name: 'Far Switch',
      promptText: 'Activate Far Switch',
      canInteract: () => true,
      onInteract: vi.fn(),
    };

    // Place interactable at z = -10.0 (outside 3.2m range)
    physics.createStaticBox(new THREE.Vector3(0, 1.7, -10.0), new THREE.Vector3(0.5, 0.5, 0.5), undefined, mockInteractable);

    interaction.update();
    expect(interaction.currentHoverTarget).toBeNull();
  });
});
