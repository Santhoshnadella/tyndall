import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import * as THREE from 'three';
import { PhysicsWorld } from '../../src/engine/physics/PhysicsWorld';
import { RealmPortalSystem } from '../../src/world/portals/RealmPortalSystem';
import { MissionJournalHUD } from '../../src/ui/MissionJournalHUD';
import { CampaignManager } from '../../src/gameplay/campaign/CampaignManager';
import { AbilityManager } from '../../src/gameplay/progression/AbilityManager';
import { RegionalPuzzleNetwork } from '../../src/gameplay/puzzle/RegionalPuzzleNetwork';

describe('AAA-04: Realm Portals, Interactive 3-Ending Altars & Mission Journal', () => {
  let scene: THREE.Scene;
  let physics: PhysicsWorld;

  beforeEach(async () => {
    scene = new THREE.Scene();
    physics = new PhysicsWorld();
    await physics.initialize({ x: 0, y: -20, z: 0 });
  });

  afterEach(() => {
    physics.dispose();
  });

  it('spawns 4 realm portals and 3 ending altars with physics interactables', () => {
    const net = new RegionalPuzzleNetwork();
    const portals = new RealmPortalSystem(scene, physics, null, net, null, null);
    expect(portals.portals.length).toBe(4);
    expect(scene.getObjectByName('RealmPortalSystemRoot')).toBeDefined();

    // Verify raycast hits Portal 1 at Veil Forest (0, 3.3, -36)
    const hit = physics.castRay(new THREE.Vector3(0, 3.3, -30), new THREE.Vector3(0, 0, -1), 10);
    expect(hit).not.toBeNull();
    expect(hit!.userData?.promptText).toContain('The Glass Desert');

    // Verify raycast hits Ending II Altar at Apex Nexus (0, 66.2, -345)
    const altarHit = physics.castRay(new THREE.Vector3(0, 66.2, -341), new THREE.Vector3(0, 0, -1), 8);
    expect(altarHit).not.toBeNull();
    expect(altarHit!.userData?.promptText).toContain('Ending II');

    portals.update(0.016);
    portals.dispose();
  });

  it('toggles MissionJournalHUD cleanly', () => {
    const cm = new CampaignManager();
    const am = new AbilityManager();
    const net = new RegionalPuzzleNetwork();
    const journal = new MissionJournalHUD(cm, am, net);

    expect(journal.isOpen).toBe(false);
    journal.toggle();
    expect(journal.isOpen).toBe(true);
    journal.close();
    expect(journal.isOpen).toBe(false);
    journal.dispose();
  });
});
