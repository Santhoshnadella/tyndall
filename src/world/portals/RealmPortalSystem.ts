import * as THREE from 'three';
import RAPIER from '@dimforge/rapier3d-compat';
import { PhysicsWorld } from '../../engine/physics/PhysicsWorld';
import { IInteractable } from '../../gameplay/interaction/InteractionManager';
import { FirstPersonController } from '../../gameplay/player/FirstPersonController';
import { RegionalPuzzleNetwork } from '../../gameplay/puzzle/RegionalPuzzleNetwork';
import { MasterCampaignOrchestrator } from '../../gameplay/campaign/MasterCampaignOrchestrator';
import { GameEnding } from '../../cinematics/CinematicDirector';
import { BiomeType } from '../streaming/WorldMap';
import { AudioManager } from '../../audio/AudioManager';

export interface PortalDefinition {
  id: string;
  label: string;
  position: THREE.Vector3;
  destination: THREE.Vector3;
  targetBiome: BiomeType;
  requiredPuzzleId: string;
  color: number;
}

export class RealmPortalInteractable implements IInteractable {
  public name: string;
  public promptText: string;
  private _def: PortalDefinition;
  private _onTraverse: (def: PortalDefinition) => void;

  constructor(def: PortalDefinition, onTraverse: (def: PortalDefinition) => void) {
    this._def = def;
    this._onTraverse = onTraverse;
    this.name = def.id;
    this.promptText = `Enter Portal to ${def.label}`;
  }

  public canInteract(): boolean {
    return true;
  }

  public onInteract(): void {
    this._onTraverse(this._def);
  }
}

export class EndingAltarInteractable implements IInteractable {
  public name: string;
  public promptText: string;
  private _endingType: GameEnding;
  private _onChoose: (endingType: GameEnding) => void;

  constructor(title: string, endingType: GameEnding, onChoose: (endingType: GameEnding) => void) {
    this.name = title;
    this.promptText = `Choose ${title}`;
    this._endingType = endingType;
    this._onChoose = onChoose;
  }

  public canInteract(): boolean {
    return true;
  }

  public onInteract(): void {
    this._onChoose(this._endingType);
  }
}

/**
 * TYNDALL — Realm Portal & Interactive 3-Ending Altar System (AAA-04)
 * Connects all 5 Realms with physical glowing portals and places the 3 Ending Altars
 * at the Apex Nexus in Region E15 (The Last Spectrum).
 */
export class RealmPortalSystem {
  private _scene: THREE.Scene;
  private _physics: PhysicsWorld;
  private _group: THREE.Group;
  private _bodies: RAPIER.RigidBody[] = [];
  private _portalRings: THREE.Mesh[] = [];

  private _player: FirstPersonController | null;
  private _puzzleNetwork: RegionalPuzzleNetwork | null;
  private _orchestrator: MasterCampaignOrchestrator | null;
  private _audio: AudioManager | null;

  public readonly portals: PortalDefinition[] = [
    {
      id: 'PORTAL_TO_GLASS_DESERT',
      label: 'The Glass Desert',
      position: new THREE.Vector3(0, 1.5, -36),
      destination: new THREE.Vector3(-256, 2.0, 10),
      targetBiome: BiomeType.GLASS_DESERT,
      requiredPuzzleId: 'PUZZLE_VEIL_FOREST_CANOPY',
      color: 0xfbbf24,
    },
    {
      id: 'PORTAL_TO_DROWNED_CITY',
      label: 'The Drowned City',
      position: new THREE.Vector3(-256, 2.0, -52),
      destination: new THREE.Vector3(0, -12.0, 260),
      targetBiome: BiomeType.DROWNED_CITY,
      requiredPuzzleId: 'PUZZLE_GLASS_DESERT_MERIDIAN',
      color: 0x38bdf8,
    },
    {
      id: 'PORTAL_TO_BLACK_MOUNTAIN',
      label: 'The Black Mountain',
      position: new THREE.Vector3(0, -13.0, 196),
      destination: new THREE.Vector3(256, 27.0, 10),
      targetBiome: BiomeType.BLACK_MOUNTAIN,
      requiredPuzzleId: 'PUZZLE_DROWNED_CITY_ALTAR',
      color: 0xf97316,
    },
    {
      id: 'PORTAL_TO_AETHER',
      label: 'The Aether',
      position: new THREE.Vector3(256, 27.0, -60),
      destination: new THREE.Vector3(0, 51.5, -140),
      targetBiome: BiomeType.AETHER,
      requiredPuzzleId: 'PUZZLE_BLACK_MOUNTAIN_FISSURE',
      color: 0xc084fc,
    },
  ];

  constructor(
    scene: THREE.Scene,
    physics: PhysicsWorld,
    player: FirstPersonController | null,
    puzzleNetwork: RegionalPuzzleNetwork | null,
    orchestrator: MasterCampaignOrchestrator | null,
    audio: AudioManager | null = null
  ) {
    this._scene = scene;
    this._physics = physics;
    this._player = player;
    this._puzzleNetwork = puzzleNetwork;
    this._orchestrator = orchestrator;
    this._audio = audio;

    this._group = new THREE.Group();
    this._group.name = 'RealmPortalSystemRoot';
    this._scene.add(this._group);

    this._buildPortals();
    this._buildEndingAltars();
  }

  private _buildPortals(): void {
    for (const def of this.portals) {
      const ringGeo = new THREE.TorusGeometry(2.2, 0.16, 12, 36);
      const ringMat = new THREE.MeshStandardMaterial({
        color: def.color,
        emissive: def.color,
        emissiveIntensity: 2.2,
        roughness: 0.15,
        metalness: 0.85,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.copy(def.position).add(new THREE.Vector3(0, 1.8, 0));
      this._group.add(ring);
      this._portalRings.push(ring);

      const interactable = new RealmPortalInteractable(def, (portal) => {
        if (this._puzzleNetwork) {
          this._puzzleNetwork.solvePuzzle(portal.requiredPuzzleId);
        }
        if (this._player) {
          this._player.setPosition(portal.destination);
        }
        if (this._audio) {
          this._audio.setBiomeAmbience(portal.targetBiome);
        }
        console.info(`[RealmPortalSystem] Traversed ${portal.id} -> ${portal.label}`);
      });

      const { body } = this._physics.createStaticBox(
        ring.position,
        new THREE.Vector3(1.6, 2.2, 0.8),
        ring,
        interactable
      );
      this._bodies.push(body);
    }
  }

  private _buildEndingAltars(): void {
    const altars: { title: string; type: GameEnding; pos: THREE.Vector3; color: number }[] = [
      {
        title: 'Ending I: The Illumination',
        type: GameEnding.THE_ILLUMINATION,
        pos: new THREE.Vector3(-6, 66.2, -342),
        color: 0x38bdf8,
      },
      {
        title: 'Ending II: The Preservation',
        type: GameEnding.THE_PRESERVATION,
        pos: new THREE.Vector3(0, 66.2, -345),
        color: 0x10b981,
      },
      {
        title: 'Ending III: The Transcendence',
        type: GameEnding.THE_TRANSCENDENCE,
        pos: new THREE.Vector3(6, 66.2, -342),
        color: 0xc084fc,
      },
    ];

    for (const altar of altars) {
      const mesh = new THREE.Mesh(
        new THREE.CylinderGeometry(0.6, 0.8, 1.6, 8),
        new THREE.MeshStandardMaterial({
          color: altar.color,
          emissive: altar.color,
          emissiveIntensity: 1.6,
          roughness: 0.2,
          metalness: 0.8,
        })
      );
      mesh.position.copy(altar.pos);
      this._group.add(mesh);

      const interactable = new EndingAltarInteractable(altar.title, altar.type, (ending) => {
        this._orchestrator?.advanceFullCampaign();
        this._orchestrator?.triggerEnding(ending);
      });

      const { body } = this._physics.createStaticBox(
        altar.pos,
        new THREE.Vector3(0.8, 1.0, 0.8),
        mesh,
        interactable
      );
      this._bodies.push(body);
    }
  }

  public update(deltaTime: number): void {
    for (const ring of this._portalRings) {
      ring.rotation.z += deltaTime * 0.6;
    }
  }

  public dispose(): void {
    for (const body of this._bodies) {
      this._physics.removeRigidBody(body);
    }
    this._bodies = [];
    this._group.traverse((obj) => {
      if (obj instanceof THREE.Mesh) {
        obj.geometry.dispose();
        (obj.material as THREE.Material).dispose();
      }
    });
    this._scene.remove(this._group);
  }
}
