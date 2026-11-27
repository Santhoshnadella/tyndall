/**
 * TYNDALL — AbilityManager
 * Governs the unlocking, energy consumption, and runtime state
 * of all twelve canonical optical abilities from the Master Specification:
 *  01. Lumen Sight
 *  02. Beam Control
 *  03. Prism Split
 *  04. Reflection
 *  05. Absorption
 *  06. Resonance
 *  07. Memory Projection
 *  08. Spectrum Shift
 *  09. Shadow Passage
 *  10. Photonic Bridge
 *  11. Spatial Refraction
 *  12. Spectrum Synthesis
 */

export interface AbilityDefinition {
  id: string;
  name: string;
  description: string;
  energyCostPerSec: number;
  unlocked: boolean;
}

export class AbilityManager {
  private _abilities: Map<string, AbilityDefinition> = new Map();
  private _activeAbilityId: string | null = null;
  private _onAbilityUnlocked: ((ability: AbilityDefinition) => void) | null = null;

  constructor() {
    this._registerAllAbilities();
  }

  private _registerAllAbilities(): void {
    const list: AbilityDefinition[] = [
      { id: 'LUMEN_SIGHT', name: 'Lumen Sight', description: 'Reveals hidden optical traces, glyphs, and historical energy flows.', energyCostPerSec: 5.0, unlocked: false },
      { id: 'BEAM_CONTROL', name: 'Beam Control', description: 'Redirects, focuses, and aims persistent coherent light beams.', energyCostPerSec: 10.0, unlocked: false },
      { id: 'PRISM_SPLIT', name: 'Prism Split', description: 'Divides polychromatic white light into discrete wavelength channels (RGB/UV).', energyCostPerSec: 12.0, unlocked: false },
      { id: 'REFLECTION', name: 'Reflection', description: 'Calibrates reflective mirrors and dynamic angle alignment.', energyCostPerSec: 8.0, unlocked: false },
      { id: 'ABSORPTION', name: 'Absorption', description: 'Draws high-intensity photon energy into the Aperture core for storage.', energyCostPerSec: 0.0, unlocked: false },
      { id: 'RESONANCE', name: 'Resonance', description: 'Harmonizes light frequency with ancient crystalline machinery.', energyCostPerSec: 15.0, unlocked: false },
      { id: 'MEMORY_PROJECTION', name: 'Memory Projection', description: 'Projects spatial holograms and temporal echoes preserved in the photonic network.', energyCostPerSec: 10.0, unlocked: false },
      { id: 'SPECTRUM_SHIFT', name: 'Spectrum Shift', description: 'Switches interaction modes between Infrared, Visible, and Ultraviolet.', energyCostPerSec: 8.0, unlocked: false },
      { id: 'SHADOW_PASSAGE', name: 'Shadow Passage', description: 'Inverts optical logic: solidifies darkness and traverses negative space.', energyCostPerSec: 20.0, unlocked: false },
      { id: 'PHOTONIC_BRIDGE', name: 'Photonic Bridge', description: 'Coagulates high-density coherent light between pylons into walkable bridges.', energyCostPerSec: 25.0, unlocked: false },
      { id: 'SPATIAL_REFRACTION', name: 'Spatial Refraction', description: 'Bends light trajectories through extreme crystalline fields, altering distance.', energyCostPerSec: 30.0, unlocked: false },
      { id: 'SPECTRUM_SYNTHESIS', name: 'Spectrum Synthesis', description: 'Final mastery: combines all wavelengths to manipulate planetary optical infrastructure.', energyCostPerSec: 35.0, unlocked: false }
    ];

    for (const a of list) {
      this._abilities.set(a.id, a);
    }
  }

  public isUnlocked(id: string): boolean {
    return this._abilities.get(id)?.unlocked ?? false;
  }

  public unlockAbility(id: string): boolean {
    const ability = this._abilities.get(id);
    if (ability && !ability.unlocked) {
      ability.unlocked = true;
      console.log(`[AbilityManager] UNLOCKED ABILITY: ${ability.name} — ${ability.description}`);
      if (this._onAbilityUnlocked) {
        this._onAbilityUnlocked(ability);
      }
      return true;
    }
    return false;
  }

  public get unlockedCount(): number {
    let count = 0;
    for (const a of this._abilities.values()) {
      if (a.unlocked) count++;
    }
    return count;
  }

  public get totalCount(): number {
    return this._abilities.size;
  }

  public get allAbilities(): AbilityDefinition[] {
    return Array.from(this._abilities.values());
  }

  public setOnAbilityUnlocked(cb: (ability: AbilityDefinition) => void): void {
    this._onAbilityUnlocked = cb;
  }

  public get activeAbilityId(): string | null {
    return this._activeAbilityId;
  }

  public setActiveAbility(id: string | null): boolean {
    if (id === null) {
      this._activeAbilityId = null;
      return true;
    }
    if (this.isUnlocked(id)) {
      this._activeAbilityId = id;
      return true;
    }
    return false;
  }
}
