/**
 * TYNDALL — CampaignManager
 * Coordinates the 15 main campaign missions across all 5 biomes and 15 regions.
 * Tracks mission status (LOCKED, AVAILABLE, ACTIVE, COMPLETED), objectives,
 * narrative progression, and ability unlocks.
 */

import { BiomeType } from '../../world/streaming/WorldMap';

export enum MissionStatus {
  LOCKED = 'LOCKED',
  AVAILABLE = 'AVAILABLE',
  ACTIVE = 'ACTIVE',
  COMPLETED = 'COMPLETED'
}

export interface MissionDefinition {
  id: string;
  regionId: string;
  biome: BiomeType;
  title: string;
  act: number;
  objective: string;
  rewardAbilityId?: string;
  requiredMissionId?: string;
}

export const CAMPAIGN_MISSIONS: MissionDefinition[] = [
  // ACT I: THE VEIL FOREST
  {
    id: 'M01_FIRST_DAWN',
    regionId: 'E01',
    biome: BiomeType.VEIL_FOREST,
    title: 'The First Dawn',
    act: 1,
    objective: 'Awaken and recover the ancient Aperture optical device.',
    rewardAbilityId: 'LUMEN_SIGHT'
  },
  {
    id: 'M02_CATHEDRAL_OF_LEAVES',
    regionId: 'E02',
    biome: BiomeType.VEIL_FOREST,
    title: 'Cathedral of Leaves',
    act: 1,
    objective: 'Calibrate the canopy mirror network to bypass the shadow perimeter.',
    rewardAbilityId: 'BEAM_CONTROL',
    requiredMissionId: 'M01_FIRST_DAWN'
  },
  {
    id: 'M03_FORGOTTEN_CANOPY',
    regionId: 'E03',
    biome: BiomeType.VEIL_FOREST,
    title: 'The Forgotten Canopy',
    act: 1,
    objective: 'Align the root prism array to awaken the colossal tree heart.',
    rewardAbilityId: 'PRISM_SPLIT',
    requiredMissionId: 'M02_CATHEDRAL_OF_LEAVES'
  },

  // ACT II: THE GLASS DESERT
  {
    id: 'M04_MIRROR_SEA',
    regionId: 'E04',
    biome: BiomeType.GLASS_DESERT,
    title: 'The Mirror Sea',
    act: 2,
    objective: 'Cross the specular salt flats and align the desert obelisks.',
    rewardAbilityId: 'REFLECTION',
    requiredMissionId: 'M03_FORGOTTEN_CANOPY'
  },
  {
    id: 'M05_CATHEDRAL_OF_GLASS',
    regionId: 'E05',
    biome: BiomeType.GLASS_DESERT,
    title: 'Cathedral of Glass',
    act: 2,
    objective: 'Absorb the blinding solar meridian energy into the Aperture core.',
    rewardAbilityId: 'ABSORPTION',
    requiredMissionId: 'M04_MIRROR_SEA'
  },
  {
    id: 'M06_BURNING_MERIDIAN',
    regionId: 'E06',
    biome: BiomeType.GLASS_DESERT,
    title: 'The Burning Meridian',
    act: 2,
    objective: 'Harmonize the mirage prism array to reveal the path to the sunken district.',
    rewardAbilityId: 'RESONANCE',
    requiredMissionId: 'M05_CATHEDRAL_OF_GLASS'
  },

  // ACT III: THE DROWNED CITY
  {
    id: 'M07_SUNKEN_DISTRICT',
    regionId: 'E07',
    biome: BiomeType.DROWNED_CITY,
    title: 'The Sunken District',
    act: 3,
    objective: 'Navigate the submerged basalt portals and project ancient holographic echoes.',
    rewardAbilityId: 'MEMORY_PROJECTION',
    requiredMissionId: 'M06_BURNING_MERIDIAN'
  },
  {
    id: 'M08_BLUE_CATHEDRAL',
    regionId: 'E08',
    biome: BiomeType.DROWNED_CITY,
    title: 'The Blue Cathedral',
    act: 3,
    objective: 'Shift the optical spectrum into Ultraviolet to reveal submerged locks.',
    rewardAbilityId: 'SPECTRUM_SHIFT',
    requiredMissionId: 'M07_SUNKEN_DISTRICT'
  },
  {
    id: 'M09_ABYSSAL_OBSERVATORY',
    regionId: 'E09',
    biome: BiomeType.DROWNED_CITY,
    title: 'The Abyssal Observatory',
    act: 3,
    objective: 'Traverse the solidified negative shadows of the abyssal trench.',
    rewardAbilityId: 'SHADOW_PASSAGE',
    requiredMissionId: 'M08_BLUE_CATHEDRAL'
  },

  // ACT IV: THE BLACK MOUNTAIN
  {
    id: 'M10_ASHEN_VALLEY',
    regionId: 'E10',
    biome: BiomeType.BLACK_MOUNTAIN,
    title: 'The Ashen Valley',
    act: 4,
    objective: 'Erect a coherent photonic bridge across the volcanic chasm.',
    rewardAbilityId: 'PHOTONIC_BRIDGE',
    requiredMissionId: 'M09_ABYSSAL_OBSERVATORY'
  },
  {
    id: 'M11_EMBER_LABYRINTH',
    regionId: 'E11',
    biome: BiomeType.BLACK_MOUNTAIN,
    title: 'The Ember Labyrinth',
    act: 4,
    objective: 'Survive the light-hunting magma predators in complete volcanic darkness.',
    rewardAbilityId: 'SPATIAL_REFRACTION',
    requiredMissionId: 'M10_ASHEN_VALLEY'
  },
  {
    id: 'M12_HOLLOW_CORE',
    regionId: 'E12',
    biome: BiomeType.BLACK_MOUNTAIN,
    title: 'The Hollow Core',
    act: 4,
    objective: 'Ignite the subterranean caldera beacon to trigger the planetary elevator.',
    rewardAbilityId: 'SPECTRUM_SYNTHESIS',
    requiredMissionId: 'M11_EMBER_LABYRINTH'
  },

  // ACT V: THE AETHER & CLIMAX
  {
    id: 'M13_FLOATING_MERIDIAN',
    regionId: 'E13',
    biome: BiomeType.AETHER,
    title: 'The Floating Meridian',
    act: 5,
    objective: 'Traverse anti-gravity celestial islands using gravitational light bending.',
    requiredMissionId: 'M12_HOLLOW_CORE'
  },
  {
    id: 'M14_INFINITE_OBSERVATORY',
    regionId: 'E14',
    biome: BiomeType.AETHER,
    title: 'The Infinite Observatory',
    act: 5,
    objective: 'Synchronize the three planetary optical rings with the continental beacons.',
    requiredMissionId: 'M13_FLOATING_MERIDIAN'
  },
  {
    id: 'M15_LAST_SPECTRUM',
    regionId: 'E15',
    biome: BiomeType.AETHER,
    title: 'The Last Spectrum',
    act: 5,
    objective: 'Execute the final Spectrum Synthesis at the planetary nexus.',
    requiredMissionId: 'M14_INFINITE_OBSERVATORY'
  }
];

export class CampaignManager {
  private _missionStates: Map<string, MissionStatus> = new Map();
  private _activeMissionId: string = 'M01_FIRST_DAWN';
  private _onMissionStatusChanged: ((mission: MissionDefinition, status: MissionStatus) => void) | null = null;

  constructor() {
    this._initMissions();
  }

  private _initMissions(): void {
    for (let i = 0; i < CAMPAIGN_MISSIONS.length; i++) {
      const m = CAMPAIGN_MISSIONS[i];
      if (i === 0) {
        this._missionStates.set(m.id, MissionStatus.ACTIVE);
      } else {
        this._missionStates.set(m.id, MissionStatus.LOCKED);
      }
    }
  }

  public get activeMission(): MissionDefinition | undefined {
    return CAMPAIGN_MISSIONS.find(m => m.id === this._activeMissionId);
  }

  public getMissionStatus(id: string): MissionStatus {
    return this._missionStates.get(id) || MissionStatus.LOCKED;
  }

  public setOnMissionStatusChanged(cb: (mission: MissionDefinition, status: MissionStatus) => void): void {
    this._onMissionStatusChanged = cb;
  }

  public completeMission(id: string): boolean {
    const currentStatus = this._missionStates.get(id);
    if (currentStatus !== MissionStatus.ACTIVE && currentStatus !== MissionStatus.AVAILABLE) {
      return false;
    }

    this._missionStates.set(id, MissionStatus.COMPLETED);
    const completedMission = CAMPAIGN_MISSIONS.find(m => m.id === id);
    if (completedMission && this._onMissionStatusChanged) {
      this._onMissionStatusChanged(completedMission, MissionStatus.COMPLETED);
    }

    // Unlock next mission
    const nextMission = CAMPAIGN_MISSIONS.find(m => m.requiredMissionId === id);
    if (nextMission) {
      this._missionStates.set(nextMission.id, MissionStatus.ACTIVE);
      this._activeMissionId = nextMission.id;
      console.log(`[CampaignManager] Mission '${id}' COMPLETED! Next mission: '${nextMission.title}'`);
      if (this._onMissionStatusChanged) {
        this._onMissionStatusChanged(nextMission, MissionStatus.ACTIVE);
      }
    } else {
      console.log(`[CampaignManager] Final campaign mission '${id}' completed! The Spectrum is Synthesized.`);
    }

    return true;
  }

  public get completedCount(): number {
    let count = 0;
    for (const status of this._missionStates.values()) {
      if (status === MissionStatus.COMPLETED) count++;
    }
    return count;
  }
}
