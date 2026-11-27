# TYNDALL — REALM 01: THE VEIL FOREST DETAILED SPECIFICATION
### REGIONS: E01 (The First Dawn) | E02 (Cathedral of Leaves) | E03 (The Forgotten Canopy)

---

## 1. ENVIRONMENTAL DESIGN BIBLE & LORE
The Veil Forest is the cradle of ancient optical memory. Millennia after the disappearance of the Architects, primeval nature has reclaimed their colossal photonic infrastructure. Massive crystalline redwoods draw energy from deep underground optical conduits, their moss-covered bark pulsing with faint spectral harmonics.

* **Emotional Arc:** Wonder, mystery, rebirth, transition from frail human explorer to optical manipulator.
* **Color Palette:**
  - Canopy Jade: `#1c3a27`
  - Emerald Moss: `#2e5c3e`
  - Solar Amber Dawn: `#f59e0b`
  - Ancient Wet Bark: `#451a03`
  - Quartz Glow: `#38bdf8`

---

## 2. GEOGRAPHIC & TERRAIN SPECIFICATION
* **Coordinates:** Contiguous World Center (`X: [-128, +128], Z: [-128, +128]`).
* **Base Elevation:** 0.0m (River canyon drops to -1.8m, tree canopies elevate to +45.0m).
* **Soil & Flora:** Damp loam, thick emerald moss patches, crystalline quartz gravel beds along riverbanks.

---

## 3. REGIONAL LEVEL LAYOUTS

### Region E01: The First Dawn
* **Awakening Dais (`TY_VF_PLATFORM_001`):** Ancient stone platform where the protagonist awakens.
* **River Rapids & Stream:** Emerald river with physical water vertex waves and buoyancy drag.
* **Fallen Redwood Log:** Low clearance obstacle requiring crouching (`[C]`).
* **The Aperture Shrine:** Elevated altar holding the handheld Aperture device.
* **The Ancient Gate Arch:** Stone gate powered by a dual-mirror optical circuit.

### Region E02: Cathedral of Leaves
* **Colossal Hollow Redwood (Tree 02):** Massive interior space (interior diameter 14m, height 45m).
* **Spiral Walkway:** Ancient stone ramps wrapping around the tree interior.
* **The Mirror Gallery:** Network of 4 rotatable mirrors guiding sunlight from high canopy windows down to the floor battery.
* **Light Eater Stalking Grounds:** Shadowy recesses where the creature disrupts light beams.

### Region E03: The Forgotten Canopy
* **Suspension Bridges:** Photonic and root bridges spanning between colossal trees 1, 2, 3, and 4.
* **Ancient Prism Array:** 3 dispersive prisms splitting white light into RGB channels.
* **The Colossal Tree Heart:** Central nexus receptor that unlocks the regional power grid.

---

## 4. ASSET & ARCHITECTURE KIT
* `TY_VF_REDWOOD_COLOSSAL_01` to `04`: 28m–45m procedural redwoods with root collision spurs.
* `TY_VF_STONE_ARCH_01`: Ancient weathered stone bridge with 2.5m clearance.
* `TY_VF_MIRROR_PEDESTAL_01`: 15°-increment rotatable stone mirror mounts.
* `TY_VF_CRYSTAL_PRISM_01`: Optical dispersive prism element.
* `TY_VF_SENSOR_RECEPTOR_01`: Photonic charging receiver with emissive gauge.

---

## 5. CREATURE AI SPECIFICATION: THE LIGHT EATER
* **Visual Form:** Shifting shadow arachnid with 6 undulating crystalline spires and inverted dark purple core.
* **States:** `IDLE -> STALK -> ABSORBING -> FLEEING -> BANISHED`.
* **Behavior:** Senses optical beam paths; attempts to position itself along active beams to drain energy.
* **Vulnerability:** Disrupted and banished by high-intensity coherent UV light (Lumen Sight beam).

---

## 6. QA ACCEPTANCE CRITERIA
* Seamless transition between ground and canopy walkways without physics hitching.
* >=60 FPS maintained with 300 ambient optical motes and 80 instanced falling leaves.
* Zero optical loop deadlocks between mirror networks.
