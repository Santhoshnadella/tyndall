# TYNDALL — REALM 04: THE BLACK MOUNTAIN DETAILED SPECIFICATION
### REGIONS: E10 (The Ashen Valley) | E11 (The Ember Labyrinth) | E12 (The Hollow Core)

---

## 1. ENVIRONMENTAL DESIGN BIBLE & LORE
The Black Mountain is a titanic volcanic caldera and labyrinth of jagged obsidian spires, molten magma fissures, and toxic ash fields. The ancient Architects established high-temperature geothermal optical conduits here, channeling the planet's core thermal radiation into coherent infrared and red photonic beams. Pitch-black subterranean tunnels require focused coherent beam illumination to navigate and survive predatory magma crawler ambushes.

* **Emotional Arc:** Dread, claustrophobia, volcanic peril, triumphant ignition of ancient planetary thermal beacons.
* **Color Palette:**
  - Obsidian Black: `#18181b`
  - Molten Magma Crimson: `#ef4444`
  - Volcanic Amber: `#d97706`
  - Ash Slate: `#3f3f46`
  - Thermal Infrared Glow: `#ff5500`

---

## 2. GEOGRAPHIC & TERRAIN SPECIFICATION
* **Coordinates:** Contiguous World East (`X: [128, 384], Z: [-128, +128]`). Realm Center at `(256.0, 25.0, 0.0)`.
* **Base Elevation:** +25.0m elevation (Ashen plateau at +25.0m, jagged obsidian spires rising to +49.0m, caldera basin at +20.0m).
* **Soil & Terrain:** Obsidian slag, jagged volcanic basalt, molten lava trenches, cooling basalt crust plates.

---

## 3. REGIONAL LEVEL LAYOUTS

### Region E10: The Ashen Valley
* **Obsidian Slag Plateau:** Paved basalt and volcanic ash plateau (`60m x 60m`) with Rapier static box collider.
* **Jagged Obsidian Spires (`TY_BM_SPIRE_01` to `04`):** 24m tall conical obsidian spires with specular reflection highlights.
* **Volcanic Chasm Crouch Tunnel (`TY_BM_TUNNEL_001`):** Low-clearance rockfall passage (clearance 1.35m) requiring crouch navigation (`[C]`).

### Region E11: The Ember Labyrinth
* **Molten Lava Trench:** 60-meter glowing magma chasm with intense dynamic heat.
* **Photonic Crystalline Bridge:** Thermal crystalline causeway spanning across the magma chasm with Rapier deck collider.
* **Thermal Core Light Source (`BM_CORE_SOURCE_01`):** Projecting coherent red/infrared beam (`SpectralChannel.RED`).
* **3 Rotatable Obsidian Mirrors (`BM_EMBER_MIRROR_01` to `03`):** 15°-increment rotatable basalt mirror pedestals.
* **Caldera Blast Gate & Ember Battery (`BM_EMBER_RECEIVER_01`):** Heavy obsidian door that lowers when fully charged, granting passage to the Hollow Core.

### Region E12: The Hollow Core
* **Subterranean Caldera Ring:** 24m diameter basalt caldera ring overlooking the planetary core lift.
* **3 Dispersive Thermal Prisms (`BM_CORE_PRISM_01` to `03`):** Splitting thermal optical beams into Red and IR channels.
* **The Hollow Core Thermal Beacon Receptor (`BM_CORE_BEACON_RECEPTOR`):** Central focal beacon with rotating basalt focus rings.
* **Regional Puzzle Network Integration:** Solves `PUZZLE_BLACK_MOUNTAIN_FISSURE` upon 100% charge, igniting the geothermal power conduits.

---

## 4. ASSET & ARCHITECTURE KIT
* `TY_BM_OBSIDIAN_SPIRE_01`: 24m tall monolithic volcanic spire.
* `TY_BM_CALDERA_RING_01`: 24m diameter volcanic basalt ring.
* `TY_BM_OBSIDIAN_MIRROR_01`: Heat-resistant volcanic glass mirror assembly.
* `TY_BM_LAVA_TRENCH_01`: Molten magma fissure mesh with emissive pulse.
* `TY_BM_THERMAL_BEACON_01`: Geothermal focal beacon receptor.

---

## 5. CREATURE AI SPECIFICATION: THE MAGMA CRAWLER
* **Visual Form:** Armored obsidian arachnid with incandescent molten lava seams and glowing crimson sensory clusters.
* **States:** `SUBMERGED_IN_LAVA -> CLIMBING -> AMBUSH -> PROWLING -> REPELLED`.
* **Vulnerability:** Disrupted and forced back into lava vents by high-intensity focused optical beams.

---

## 6. QA ACCEPTANCE CRITERIA
* Seamless traversal across obsidian plateau, crouch tunnel, and photonic bridges without physics snagging.
* All 3 Ember mirrors rotatable via interaction (`[E]`) in 15° increments.
* Thermal beacon accumulation triggers `solvePuzzle('PUZZLE_BLACK_MOUNTAIN_FISSURE')`.
* Stable 60 FPS maintained with glowing lava trench, particle embers, and volumetric heat atmosphere.
