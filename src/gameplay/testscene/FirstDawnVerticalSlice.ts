/**
 * TYNDALL — FirstDawnVerticalSlice
 * Orchestrates the complete opening 20-30 minute playable vertical slice (E01: The First Dawn).
 * Manages narrative stages, tutorial prompts, Aperture discovery shrine,
 * light eater confrontation, puzzle sequence, ancient tree awakening signature event,
 * and automatic checkpoint progression.
 */

import * as THREE from 'three';
import { PhysicsWorld } from '../../engine/physics/PhysicsWorld';
import { FirstPersonController } from '../player/FirstPersonController';
import { ApertureDevice } from '../aperture/ApertureDevice';
import { OpticalPuzzleSanctuary } from './OpticalPuzzleSanctuary';
import { LightEater } from '../creatures/LightEater';
import { MemorySequence } from '../narrative/MemorySequence';
import { SaveManager } from '../../save/SaveManager';

export enum VerticalSliceStage {
  STAGE_01_AWAKEN = 0,         // Awakening on moss dais, movement tutorial
  STAGE_02_RECOVER_APERTURE = 1, // Traversing fallen log/stream to reach the Aperture shrine
  STAGE_03_LUMEN_SIGHT = 2,      // Revealing hidden optical markings with [F]
  STAGE_04_OPTICAL_GATE = 3,     // Aligning solar mirrors to lower ancient stone gate
  STAGE_05_LIGHT_EATER = 4,      // Driving back the shadow Light Eater stalking the archway
  STAGE_06_TREE_HEART = 5,       // Illuminating the Colossal Tree heart -> signature awakening
  STAGE_07_COMPLETE = 6          // Vertical slice completed
}

export const STAGE_OBJECTIVES: Record<VerticalSliceStage, string> = {
  [VerticalSliceStage.STAGE_01_AWAKEN]: 'Awaken on the dais. Explore the glade with [WASD], [Space] to jump, [C] to crouch.',
  [VerticalSliceStage.STAGE_02_RECOVER_APERTURE]: 'Follow the stream to the ancient pedestal and recover the Aperture [E].',
  [VerticalSliceStage.STAGE_03_LUMEN_SIGHT]: 'Activate Lumen Sight [F] to illuminate ancient inscriptions.',
  [VerticalSliceStage.STAGE_04_OPTICAL_GATE]: 'Align the solar mirrors [E] to charge the sensor and lower the stone gate.',
  [VerticalSliceStage.STAGE_05_LIGHT_EATER]: 'Banish the stalking Light Eater using your focused light beam [RMB + LMB].',
  [VerticalSliceStage.STAGE_06_TREE_HEART]: 'Ascend to the Colossal Redwood heart and project coherent light into the central nexus.',
  [VerticalSliceStage.STAGE_07_COMPLETE]: 'Vertical Slice Complete: The Ancient Veil Forest is Awakened!'
};

export class FirstDawnVerticalSlice {
  private _stage: VerticalSliceStage = VerticalSliceStage.STAGE_01_AWAKEN;
  private _group: THREE.Group;
  private _physicsWorld: PhysicsWorld;
  private _saveManager: SaveManager;
  private _shrinePedestal: THREE.Mesh | null = null;
  private _shrineApertureProp: THREE.Mesh | null = null;
  private _isApertureCollected: boolean = false;
  private _treeHeartSensor: THREE.Mesh | null = null;
  private _treeHeartCharged: number = 0;
  private _treeAwakened: boolean = false;
  private _lightEater: LightEater;
  private _memorySequence: MemorySequence;
  private _onStageChanged: ((newStage: VerticalSliceStage, objective: string) => void) | null = null;

  constructor(physicsWorld: PhysicsWorld, saveManager: SaveManager) {
    this._physicsWorld = physicsWorld;
    this._saveManager = saveManager;
    this._group = new THREE.Group();

    // Spawn Light Eater near the ancient gate archway
    this._lightEater = new LightEater(new THREE.Vector3(0, 1.2, -18), this._physicsWorld);
    this._group.add(this._lightEater.group);

    // Narrative memory sequence positioned near the ancient gate
    this._memorySequence = new MemorySequence(new THREE.Vector3(0, 0, -22));
    this._group.add(this._memorySequence.group);

    this._buildShrine();
    this._buildTreeHeartNexus();
  }

  public get group(): THREE.Group {
    return this._group;
  }

  public get currentStage(): VerticalSliceStage {
    return this._stage;
  }

  public get currentObjective(): string {
    return STAGE_OBJECTIVES[this._stage];
  }

  public get lightEater(): LightEater {
    return this._lightEater;
  }

  public get memorySequence(): MemorySequence {
    return this._memorySequence;
  }

  public get isApertureCollected(): boolean {
    return this._isApertureCollected;
  }

  public get isTreeAwakened(): boolean {
    return this._treeAwakened;
  }

  public setOnStageChanged(callback: (stage: VerticalSliceStage, objective: string) => void): void {
    this._onStageChanged = callback;
  }

  private _buildShrine(): void {
    // Pedestal where Aperture rests (x: 5, z: 8)
    const pedGeo = new THREE.CylinderGeometry(0.6, 0.8, 1.1, 8);
    const pedMat = new THREE.MeshStandardMaterial({
      color: 0x475569,
      roughness: 0.7,
      metalness: 0.3
    });
    this._shrinePedestal = new THREE.Mesh(pedGeo, pedMat);
    this._shrinePedestal.position.set(6, 0.55, 6);
    this._shrinePedestal.castShadow = true;
    this._group.add(this._shrinePedestal);
    this._physicsWorld.createStaticBox(new THREE.Vector3(6, 0.55, 6), new THREE.Vector3(1.2, 1.1, 1.2));

    // Floating Aperture visual prop before player picks it up
    const propGeo = new THREE.TorusGeometry(0.35, 0.08, 16, 32);
    const propMat = new THREE.MeshStandardMaterial({
      color: 0xd97706,
      metalness: 0.9,
      roughness: 0.2,
      emissive: 0x78350f,
      emissiveIntensity: 0.6
    });
    this._shrineApertureProp = new THREE.Mesh(propGeo, propMat);
    this._shrineApertureProp.position.set(6, 1.45, 6);
    this._shrineApertureProp.name = 'shrine_aperture';
    this._group.add(this._shrineApertureProp);

    // Interaction marker tag
    (this._shrineApertureProp as any).isInteractable = true;
    (this._shrineApertureProp as any).promptText = 'Acquire Aperture Device [E]';
    (this._shrineApertureProp as any).onInteract = () => {
      this.collectAperture();
    };
  }

  private _buildTreeHeartNexus(): void {
    // Ancient tree heart receptor high up on Colossal Tree 1 (x: -16, z: -16)
    const receptorGeo = new THREE.OctahedronGeometry(1.2, 2);
    const receptorMat = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      metalness: 0.9,
      roughness: 0.1,
      emissive: 0x0369a1,
      emissiveIntensity: 0.3
    });
    this._treeHeartSensor = new THREE.Mesh(receptorGeo, receptorMat);
    this._treeHeartSensor.position.set(-16, 8.5, -16);
    this._treeHeartSensor.castShadow = true;
    this._group.add(this._treeHeartSensor);

    const haloGeo = new THREE.RingGeometry(1.6, 2.0, 16);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0x38bdf8,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.6
    });
    const halo = new THREE.Mesh(haloGeo, haloMat);
    halo.position.set(-16, 8.5, -16);
    halo.rotation.x = Math.PI / 2;
    this._group.add(halo);
  }

  public advanceStage(nextStage: VerticalSliceStage): void {
    if (nextStage > this._stage) {
      this._stage = nextStage;
      const objective = STAGE_OBJECTIVES[this._stage];
      console.log(`[VerticalSlice] Advanced to stage ${this._stage}: ${objective}`);

      if (this._onStageChanged) {
        this._onStageChanged(this._stage, objective);
      }

      // Persist checkpoint automatically
      this._saveManager.saveCheckpoint(
        `checkpoint_stage_${this._stage}`,
        this._stage,
        objective,
        {
          position: { x: 0, y: 1.8, z: 0 },
          rotation: { yaw: 0, pitch: 0 },
          unlockedAbilities: {
            lumenSight: this._isApertureCollected,
            beamControl: this._isApertureCollected,
            prismSplit: this._stage >= VerticalSliceStage.STAGE_06_TREE_HEART,
            reflection: true
          }
        },
        [`stage_${this._stage}`]
      );
    }
  }

  public collectAperture(): void {
    if (this._isApertureCollected) return;
    this._isApertureCollected = true;
    if (this._shrineApertureProp) {
      this._shrineApertureProp.visible = false;
    }
    console.log('[VerticalSlice] Aperture Acquired by player!');
    this.advanceStage(VerticalSliceStage.STAGE_03_LUMEN_SIGHT);
  }

  public update(
    deltaTime: number,
    player: FirstPersonController,
    aperture: ApertureDevice,
    puzzleSanctuary: OpticalPuzzleSanctuary | null = null
  ): void {
    const playerPos = player.position;

    // Rotate floating shrine aperture
    if (this._shrineApertureProp && !this._isApertureCollected) {
      this._shrineApertureProp.rotation.y += deltaTime * 1.5;
      this._shrineApertureProp.rotation.x += deltaTime * 0.5;
    }

    // Pulse tree heart nexus
    if (this._treeHeartSensor) {
      this._treeHeartSensor.rotation.y += deltaTime * 0.6;
      if (this._treeAwakened) {
        const mat = this._treeHeartSensor.material as THREE.MeshStandardMaterial;
        mat.emissiveIntensity = 2.5 + Math.sin(performance.now() * 0.005) * 1.0;
        mat.emissive.setHex(0x38bdf8);
      }
    }

    // Update subcomponents
    const gateOpen = puzzleSanctuary ? puzzleSanctuary.isGateOpen : (this._stage >= VerticalSliceStage.STAGE_05_LIGHT_EATER);
    this._lightEater.update(deltaTime, playerPos, !gateOpen);
    this._memorySequence.update(deltaTime);

    // STAGE LOGIC & TRANSITIONS
    switch (this._stage) {
      case VerticalSliceStage.STAGE_01_AWAKEN:
        // Transition when player leaves awakening dais (travels > 3 meters)
        if (playerPos.length() > 3.0) {
          this.advanceStage(VerticalSliceStage.STAGE_02_RECOVER_APERTURE);
        }
        break;

      case VerticalSliceStage.STAGE_02_RECOVER_APERTURE:
        // Trigger pickup if player gets very close even without direct raycast interact
        if (!this._isApertureCollected && playerPos.distanceTo(new THREE.Vector3(6, 1.0, 6)) < 1.6) {
          this.collectAperture();
        }
        break;

      case VerticalSliceStage.STAGE_03_LUMEN_SIGHT:
        // Completed when player toggles Lumen Sight mode
        if (aperture.isLumenSightActive) {
          this.advanceStage(VerticalSliceStage.STAGE_04_OPTICAL_GATE);
        }
        break;

      case VerticalSliceStage.STAGE_04_OPTICAL_GATE:
        // Completed when sanctuary gate drops OR player reaches northern bridge/archway in campaign mode
        if ((puzzleSanctuary && puzzleSanctuary.isGateOpen) || (!puzzleSanctuary && playerPos.z < -10.0)) {
          // Trigger memory projection sequence
          this._memorySequence.trigger();
          this.advanceStage(VerticalSliceStage.STAGE_05_LIGHT_EATER);
          // Set light eater to stalk player
          this._lightEater.setStalkTarget(playerPos);
        }
        break;

      case VerticalSliceStage.STAGE_05_LIGHT_EATER:
        // Check if player shines beam or Lumen Sight onto light eater
        if (aperture.isAimRaised) {
          const aimRay = aperture.getBeamRay();
          if (aimRay) {
            const creaturePos = this._lightEater.position;
            const toCreature = new THREE.Vector3().subVectors(creaturePos, aimRay.origin);
            const projDist = toCreature.dot(aimRay.direction);
            if (projDist > 0 && projDist < 25.0) {
              const closestPoint = new THREE.Vector3().copy(aimRay.origin).addScaledVector(aimRay.direction, projDist);
              if (closestPoint.distanceTo(creaturePos) < 1.8) {
                // Beam hits Light Eater!
                this._lightEater.exposeToLight(deltaTime * 3.0, aperture.isLumenSightActive);
              }
            }
          }
        }

        // Advance if Light Eater is banished or fled far away
        if (this._lightEater.state === 'BANISHED' || this._lightEater.position.z < -30) {
          this.advanceStage(VerticalSliceStage.STAGE_06_TREE_HEART);
        }
        break;

      case VerticalSliceStage.STAGE_06_TREE_HEART:
        // Check if player projects beam into tree heart sensor
        if (aperture.isAimRaised && this._treeHeartSensor) {
          const aimRay = aperture.getBeamRay();
          if (aimRay) {
            const heartPos = this._treeHeartSensor.position;
            const toHeart = new THREE.Vector3().subVectors(heartPos, aimRay.origin);
            const dist = toHeart.dot(aimRay.direction);
            if (dist > 0 && dist < 35.0) {
              const hit = new THREE.Vector3().copy(aimRay.origin).addScaledVector(aimRay.direction, dist);
              if (hit.distanceTo(heartPos) < 2.5) {
                this._treeHeartCharged += deltaTime * 50; // charges in 2 seconds
                console.log(`[VerticalSlice] Tree Heart charging: ${this._treeHeartCharged.toFixed(0)}%`);

                if (this._treeHeartCharged >= 100 && !this._treeAwakened) {
                  this._treeAwakened = true;
                  this.advanceStage(VerticalSliceStage.STAGE_07_COMPLETE);
                  console.log('[VerticalSlice] SIGNATURE EVENT: Colossal Tree Heart Awakened!');
                }
              }
            }
          }
        }
        break;

      case VerticalSliceStage.STAGE_07_COMPLETE:
        // Vertical slice victory loop
        break;
    }
  }
}
