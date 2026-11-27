# TYNDALL — REALM 02: THE GLASS DESERT DETAILED SPECIFICATION
### REGIONS: E04 (The Mirror Sea) | E05 (Cathedral of Glass) | E06 (The Burning Meridian)

---

## 1. ENVIRONMENTAL DESIGN BIBLE & LORE
The Glass Desert is an endless expanse of crystalline salt flats, bleached dunes, and hyper-specular glass monolithic obelisks. Millennia ago, high-energy photonic focusing arrays fused the quartz sands into immense sheets of natural mirror. The harsh desert sun creates intense thermal shimmering and mirages, disorienting travelers who lack the Aperture's optical clarification.

* **Emotional Arc:** Desolation, blinding clarity, intense heat, mastery of reflection and thermal solar concentration.
* **Color Palette:**
  - Bleached Dune White: `#f8fafc`
  - Specular Silver: `#e2e8f0`
  - Solar Flare Amber: `#fbbf24`
  - Prismatic Quartz Cyan: `#38bdf8`
  - Sunken Glass Obsidian: `#0f172a`

---

## 2. GEOGRAPHIC & TERRAIN SPECIFICATION
* **Coordinates:** Contiguous World West (`X: [-384, -128], Z: [-128, +128]`). Center at `(-256, 0, 0)`.
* **Base Elevation:** 0.0m (Salt flat basins drop to -1.2m, monolithic obelisks rise to +24.0m, Cathedral of Glass stands at +18.0m).
* **Soil & Terrain:** Polished salt crust, reflective glass plates, deep quicksand sinkholes with solid crystalline path bridges.

---

## 3. REGIONAL LEVEL LAYOUTS

### Region E04: The Mirror Sea
* **Specular Salt Crust (`TY_GD_SALT_001`):** Hexagonal tessellated salt plates with high specular roughness falloff.
* **Specular Monolithic Obelisks (`TY_GD_OBELISK_01` to `04`):** 18m pyramidal silver obelisks reflecting ambient sunlight across the plains.
* **Mirage Shimmer & False Paths:** Thermal mirage planes that shimmer; hidden crystalline walkways revealed with Lumen Sight (`[F]`).

### Region E05: Cathedral of Glass
* **Hexagonal Prismatic Columns (`TY_GD_PILLAR_01` to `08`):** 14m tall crystal columns with refractive transmission and cyan core glow.
* **Solar Altar Pedestal (`TY_GD_ALTAR_01`):** Central focal pedestal directing incoming solar light upward into the cathedral dome.
* **Cathedral Mirror Array:** 3 multi-axis rotatable mirrors directing beams through the crystalline pillars to charge the core battery.
* **Mirage Stalker Encounter:** Shifting crystalline predator stalking the salt flats that absorbs unpolarized light.

### Region E06: The Burning Meridian
* **The High Meridian Sundial:** Giant optical sundial focal lens array.
* **Meridian Alignment Mirrors (`GD_MERIDIAN_MIRROR_01` to `04`):** 4 adjustable stone & brass reflectors guiding the solar convergence beam.
* **The Meridian Receptor (`GD_MERIDIAN_RECEPTOR`):** Focal receptor that unlocks the western boundary gateway and energizes the regional power grid, solving `PUZZLE_GLASS_DESERT_MIRAGE`.
* **Raised Salt Causeway Bridges:** Walkable salt ridge bridges with physical bounds spanning over boiling sand chasms.

---

## 4. ASSET & ARCHITECTURE KIT
* `TY_GD_OBELISK_01` to `04`: 18m tall specular reflection obelisks.
* `TY_GD_PILLAR_HEX_01` to `08`: Prismatic cylinder pillars with internal transmission.
* `TY_GD_SALT_PLATE_01`: Hexagonal polished salt crust meshes.
* `TY_GD_MERIDIAN_MIRROR_01`: 15°-rotatable desert mirror mount.
* `TY_GD_FOCAL_RECEPTOR_01`: High-temperature solar receptor with emissive feedback.

---

## 5. CREATURE AI SPECIFICATION: THE MIRAGE STALKER
* **Visual Form:** Crystalline sand serpent with undulating quartz segments and refractive head crest.
* **States:** `BURROWED -> STALKING -> SURFACING -> ABSORBING -> DISRUPTED`.
* **Vulnerability:** Disrupted and forced to submerge when targeted with coherent focused beam (`[RMB + LMB]`).

---

## 6. QA ACCEPTANCE CRITERIA
* Seamless ground traversal over salt flats and raised causeway bridges without collision clipping.
* All 4 Meridian mirrors rotatable via interaction (`[E]`) in 15° increments.
* Focal receptor accumulates charge and triggers `solvePuzzle('PUZZLE_GLASS_DESERT_MIRAGE')`.
* Stable 60 FPS maintained in WebGPU/WebGL 2 with specular materials and thermal shimmer.
