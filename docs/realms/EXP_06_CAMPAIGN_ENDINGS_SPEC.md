# TYNDALL — EXPANSION PROGRAM 06 SPECIFICATION
## MASTER CAMPAIGN INTEGRATION, THREE CANONICAL ENDINGS & GOLD MASTER RELEASE

---

### 1. Executive Directive
Expansion Program 06 represents the culmination of the TYNDALL world and campaign expansion. It unifies all 5 Realms (15 Regions), all 15 Campaign Missions (`M01` through `M15`), all 12 Optical Abilities (`A01` through `A12`), the 5 Regional Puzzle Networks, and the 3 Branching Canonical Endings into a seamless, end-to-end playable masterpiece.

---

### 2. Campaign Progression & Realm Traversal Sequence

```
[ACT I: THE AWAKENING — REALM 01: THE VEIL FOREST]
  M01: The First Dawn               -> Unlocks Ability: Lumen Sight (A01)
  M02: Cathedral of Leaves          -> Unlocks Ability: Beam Control (A02)
  M03: The Forgotten Canopy         -> Solves PUZZLE_VEIL_FOREST_CANOPY
                                    -> Unlocks Ability: Spectral Split (A03)
                                    -> Gateway to Realm 02 Opened

[ACT II: THE SOLAR HARNESS — REALM 02: THE GLASS DESERT]
  M04: The Mirror Sea               -> Unlocks Ability: Polarize (A04)
  M05: Cathedral of Glass           -> Unlocks Ability: Optical Charge (A05)
  M06: The Burning Meridian         -> Solves PUZZLE_GLASS_DESERT_MERIDIAN
                                    -> Unlocks Ability: Heat Ray (A06)
                                    -> Gateway to Realm 03 Opened

[ACT III: THE ABYSSAL MYSTERIES — REALM 03: THE DROWNED CITY]
  M07: The Sunken District          -> Unlocks Ability: Refraction Bend (A07)
  M08: The Blue Cathedral           -> Unlocks Ability: UV Luminescence (A08)
  M09: The Abyssal Observatory      -> Solves PUZZLE_DROWNED_CITY_ALTAR
                                    -> Unlocks Ability: Void Resonance (A09)
                                    -> Gateway to Realm 04 Opened

[ACT IV: THE MAGMA FORGE — REALM 04: THE BLACK MOUNTAIN]
  M10: The Ashen Valley             -> Unlocks Ability: Infrared Beacon (A10)
  M11: The Ember Labyrinth          -> Unlocks Ability: Photonic Bridge (A11)
  M12: The Hollow Core              -> Solves PUZZLE_BLACK_MOUNTAIN_FISSURE
                                    -> Unlocks Ability: Laser Overcharge (A12)
                                    -> Planetary Lift to Realm 05 Engaged

[ACT V: THE CELESTIAL CLIMAX — REALM 05: THE AETHER]
  M13: The Floating Meridian        -> Traversing Sky-Islands & Cloud-Root Crawlway
  M14: The Infinite Observatory     -> Aligning 4 Orrery Gimbal Mirrors & Unlocking Celestial Gate
  M15: The Last Spectrum            -> Solves PUZZLE_AETHER_SPECTRUM at Apex Nexus
                                    -> Activates Master Apex Receiver
                                    -> Unlocks Choice of the Three Canonical Endings
```

---

### 3. The Three Canonical Endings Specification

Upon completing `M15: The Last Spectrum` and energizing the Master Apex Receiver, the player enters the Nexus Sanctum where three optical resonance altars represent the three choices:

#### Ending I: The Illumination (Harmonizing all 5 celestial beacons)
- **Choice Vector:** Direct the synthesized white coherent beam directly into the Core Planetary Resonator.
- **Narrative Arc:** The five ancient realms harmonize. The veil lifts, perpetual golden dawn bathes the world, restoring life, clarity, and eternal balance to Tyndall.
- **Visual Staging:** Sky turns brilliant warm amber-gold, solar godrays pierce all biomes, ambient particles transform into golden light specks, triumphant choral symphony.
- **Ending Type:** `ENDING_ILLUMINATION`

#### Ending II: The Prism Shattered (Overloading the central core)
- **Choice Vector:** Rotate the synthesis prisms into maximum refractive overload, flooding the resonator with chaotic chromatic energy.
- **Narrative Arc:** The ancient optical control structures shatter. The constructed light collapses into raw, unconstrained natural chaos, setting the world free from ancestral machinery at the cost of the Tyndall array.
- **Visual Staging:** Violet and emerald chromatic aberration explosion, seismic rumblings, shattering crystal fragments raining down, dissonant spectral orchestra.
- **Ending Type:** `ENDING_PRISM_SHATTERED`

#### Ending III: The Eternal Cycle (Sealing the Tyndall array)
- **Choice Vector:** Absorb the entire beam into the Aperture device and seal the Apex chamber from within.
- **Narrative Arc:** The protagonist locks themselves inside the celestial observatory, maintaining the cycle of light in solitary guardianship until the next cosmic cycle begins.
- **Visual Staging:** Gradual fade into deep twilight blue, tranquil stellar silence, lone mechanical heartbeat of the Aperture, reflective cello cadence.
- **Ending Type:** `ENDING_ETERNAL_CYCLE`

---

### 4. Technical Architecture for EXP-06
- `MasterCampaignOrchestrator.ts`: Seamless controller unifying `CampaignManager`, `AbilityManager`, `RegionalPuzzleNetwork`, `CinematicDirector`, and all 5 `RealmExpansion` instances.
- Allows progressive campaign triggers, verifies capability to jump/test specific missions, and cleanly triggers cinematic sequences for all three endings.
- Validates player inventory, ability unlocks, and world states.
