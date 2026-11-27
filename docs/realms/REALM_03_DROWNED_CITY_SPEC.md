# TYNDALL — REALM 03: THE DROWNED CITY DETAILED SPECIFICATION
### REGIONS: E07 (The Sunken District) | E08 (The Blue Cathedral) | E09 (The Abyssal Observatory)

---

## 1. ENVIRONMENTAL DESIGN BIBLE & LORE
The Drowned City is a monumental sunken metropolis submerged beneath emerald and cyan coastal waters. Built from ancient basalt and photonic glass, its submerged temples and abyssal domes once focused oceanic light into deep subterranean power grids. The aquatic environment disperses light with wavelength-dependent Rayleigh and Mie scattering, requiring high-energy blue and UV wavelengths to cut through deep turbidity.

* **Emotional Arc:** Melancholic grandeur, aquatic isolation, mystery of ancient submerged civilizations, mastery of hydrodynamic light guidance.
* **Color Palette:**
  - Submerged Basalt Black: `#0f172a`
  - Deep Ocean Blue: `#0f2d42`
  - Bioluminescent Cyan: `#06b6d4`
  - Turquoise Caustics: `#22d3ee`
  - Algal Emerald: `#047857`

---

## 2. GEOGRAPHIC & TERRAIN SPECIFICATION
* **Coordinates:** Contiguous World South (`X: [-128, +128], Z: [128, 384]`). Realm Center at `(0.0, -15.0, 256.0)`.
* **Base Elevation:** -15.0m below sea level (Sunken plaza at -15.0m, Cathedral dome peak at -8.0m, Abyssal Trench dropping to -28.0m).
* **Soil & Terrain:** Polished black basalt flagstones, silt-covered seabed, luminescent coral reefs, aquatic buoyancy volumes.

---

## 3. REGIONAL LEVEL LAYOUTS

### Region E07: The Sunken District
* **Monolithic Basalt Portals (`TY_DC_PORTAL_01` to `03`):** 12m tall basalt arches emerging from the flooded floor.
* **Sunken Causeway:** Paved basalt walkway traversing the flooded district with Rapier static box colliders.
* **Collapsed Aqueduct Crouch Tunnel:** Low-clearance underwater archway (clearance 1.35m) requiring crouch navigation (`[C]`).

### Region E08: The Blue Cathedral
* **Submerged Altar Dome (`TY_DC_DOME_01`):** Monumental basalt and glass dome (diameter 16m) at `(0, 0, 0)` local / `(0, -15, 256)` world.
* **Cathedral Aquatic Light Source (`DC_CATH_SOURCE_01`):** Emitting coherent blue light (`SpectralChannel.BLUE`).
* **3 Submerged Rotatable Mirrors (`DC_CATH_MIRROR_01` to `03`):** 15°-increment rotatable basalt mirror pedestals.
* **Cathedral Altar Battery (`DC_CATH_RECEIVER_01`):** Photonic receiver that accumulates blue light charge, opening the deep trench floodgate when energized.
* **UV Photonic Bridge:** Invisible architectural causeway revealed under UV illumination (`[F]` Lumen Sight).

### Region E09: The Abyssal Observatory
* **The Abyssal Trench:** Deep oceanic canyon descending to -28m.
* **Bioluminescent Coral Spires:** Glowing cyan coral structures providing ambient guidance in pitch darkness.
* **Optical Filter Array (`DC_OBS_FILTER_01` to `03`):** Dispersive optical filters isolating coherent Blue and UV spectral channels.
* **The Abyssal Nexus Receptor (`DC_ABYSSAL_RECEPTOR`):** Deep-sea focal nexus with hydrodynamic focus rings.
* **Regional Puzzle Network Integration:** Solves `PUZZLE_DROWNED_CITY_ALTAR` upon 100% charge, igniting the bioluminescent oceanic grid.

---

## 4. ASSET & ARCHITECTURE KIT
* `TY_DC_BASALT_PORTAL_01`: 12m monolithic basalt archway.
* `TY_DC_DOME_HEX_01`: 16m hemispherical submerged cathedral dome.
* `TY_DC_AMPHORA_MIRROR_01`: Submerged bronze and glass mirror assembly.
* `TY_DC_CORAL_SPIRE_01`: Bioluminescent branching coral cluster.
* `TY_DC_HYDRO_RECEPTOR_01`: Hydrodynamic deep-sea receptor.

---

## 5. CREATURE AI SPECIFICATION: THE ABYSSAL CEPHALOPOD
* **Visual Form:** Bioluminescent deep-sea shadow kraken with undulating translucent tentacles and a pulsing cyan optic mantle.
* **States:** `DRIFTING -> SENSING_BEAM -> GLIDING -> ECLIPSING -> DISPERSED`.
* **Vulnerability:** Disrupted and repelled by focused high-intensity coherent UV light.

---

## 6. QA ACCEPTANCE CRITERIA
* Seamless transition between surface water and submerged cathedral without physics hitching.
* All 3 Cathedral mirrors rotatable via interaction (`[E]`) in 15° increments underwater.
* Abyssal receptor accumulation triggers `solvePuzzle('PUZZLE_DROWNED_CITY_ALTAR')`.
* Stable 60 FPS maintained with aquatic volumetric fog, caustics, and bioluminescent corals.
