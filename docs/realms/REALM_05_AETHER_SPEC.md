# TYNDALL REGIONAL SPECIFICATION — REALM 05: THE AETHER
## EXPANSION PROGRAM 05 — REGIONS E13, E14, E15

---

### 1. Environmental Design Bible
- **Theme & Atmosphere:** The skyward apex of Tyndall, suspended at an altitude of 50 meters above the central void at coordinate `(0.0, 50.0, -256.0)`. A pristine, celestial realm composed of fractured floating crystalline islands, luminescent cloud banks, zero-gravity updrafts, and monumental celestial orreries that harness raw starlight.
- **Visual Tone & Palette:** Prismatic white (#F8FAFC), celestial azure (#38BDF8), deep void indigo (#0F172A), solar gold (#FBBF24), and spectral iridescence.
- **Narrative Anchor:** The pinnacle of ancient optical engineering where the Tyndall array converges. Here, the ancestral constructors observed the cosmos and concentrated the fundamental wavelengths of light into the Apex Spectrum.

---

### 2. Geographic & Terrain Specification
- **World Coordinate Bounds:**
  - `X`: `[-128.0, +128.0]`
  - `Y`: `[+30.0, +90.0]` (Central datum at Y = +50.0m)
  - `Z`: `[-384.0, -128.0]` (Centered at Z = -256.0m)
- **Topography:**
  - **Region E13 (The Floating Meridian):** Fractured archipelago of levitating crystalline sky-islands connected by photonic energy bridges and updraft traversal air-currents.
  - **Region E14 (The Infinite Observatory):** Concentric rotating celestial orrery rings, multi-axis mirror tracking gimbals, celestial beam pylons, and the monumental Celestial Gate.
  - **Region E15 (The Last Spectrum):** The Apex Nexus dais elevated at Y = +65.0m, housing the primary spectrum synthesis prisms and the ultimate chromatic convergence receptor.

---

### 3. Level Layout & Spatial Flow
1. **Approach & Ascendance (E13):** Arrive via the Northern Void Ascent at `(0.0, 50.0, -140.0)` onto the Floating Meridian's lower sky-shelf. Traversal through a low-clearance cloud-root tunnel (1.2m ceiling) requiring crouch navigation.
2. **The Observatory Concourse (E14):** Advance northwards across a suspended photonic ribbon bridge into the concentric orrery rings of the Infinite Observatory at `(0.0, 52.0, -256.0)`. Synchronize 4 equatorial gimbal mirrors to align the celestial laser beam.
3. **The Celestial Gate Transition (E14 -> E15):** Unlocking the Celestial Gate lowers the ascending beam lift, elevating the player to the Apex Nexus at Y = +65.0m.
4. **Apex Synthesis Chamber (E15):** The ultimate optical puzzle chamber at `(0.0, 65.0, -350.0)` featuring 3 synthesis prisms splitting and focusing white starlight into discrete chromatic wavelengths to illuminate the Master Apex Receptor, unlocking campaign conclusion readiness.

---

### 4. Landmark Catalogue
- **LM-AE-01: The Meridian Sky-Islands (E13):** Cluster of 5 levitating crystalline rock masses suspended in equilibrium by gravitational flux.
- **LM-AE-02: The Cloud-Root Tunnel (E13):** Ancient calcified cloud formation forming a winding crawlway at `(0.0, 50.0, -180.0)`.
- **LM-AE-03: The Infinite Orrery (E14):** Massive tri-ring kinetic brass and crystal structure rotating continuously on three cardinal axes at `(0.0, 55.0, -256.0)`.
- **LM-AE-04: The Celestial Gate (E14):** Giant photonic diaphragm gate blocking access to the Apex Nexus until mirror synchronization is attained.
- **LM-AE-05: The Apex Nexus Dais (E15):** High-altitude octagonal altar with floating prismatic obelisks at `(0.0, 65.0, -350.0)`.

---

### 5. Asset Catalogue & Static Geometry
- **Sky-Islands:** 5 procedural inverted cones/polyhedra with crystalline top-plates and hanging stalactite underbellies.
- **Photonic Bridges:** Semi-transparent emissive skyways with Rapier static box colliders.
- **Orrery Rings:** 3 concentric torus meshes with animated continuous rotation.
- **Prismatic Obelisks:** 4 tall crystalline pillars with refractive surface materials.
- **Gimbal Optical Mirrors:** 4 rotating optical mirror assemblies with interactable pitch/yaw controls.
- **Apex Synthesis Prisms:** 3 heavy equilateral optical glass prisms with wavelength dispersion shaders.
- **Master Apex Receiver:** Dual-ring photonic accumulator with pulsing progress core.

---

### 6. Architecture Kit
- **Style:** Celestial Tyndall High-Construct — minimalist, monolithic crystal, brass trim, levitating geometry, zero ground anchoring.
- **Materials:** White Celestial Marble, Polarized Glass, Emissive Photonic Neon, Brushed Brass Orrery Rings.

---

### 7. Vegetation & Ecosystem Specification
- **Flora:** Cloud-lichens, levitating spore-clusters (Aether Drifters) emitting faint violet bioluminescence, crystalline blossom clusters growing along island edges.
- **Atmosphere:** High-altitude cirrus clouds, drifting prismatic dust motes, solar wind trails.

---

### 8. Material Library & Shaders
- `mat_celestial_marble`: PBR rough 0.15, metalness 0.05, albedo #F8FAFC.
- `mat_photonic_glass`: Translucent refractive index 1.52, roughness 0.02, transmission 0.92, emissive #38BDF8.
- `mat_brass_orrery`: Metallic 0.95, roughness 0.22, albedo #D97706.
- `mat_spectral_dispersion`: Custom vertex/fragment iridescent Fresnel glow.

---

### 9. Lighting Design
- **Directional Light:** Zenith solar illumination at high intensity (2.2 lux), warm white (#FFFBEB).
- **Ambient Light:** Sky-scattered celestial cyan (#E0F2FE) at 0.6 lux.
- **Point Lights:** Pulsing blue/cyan accent lights on orrery nodes and apex prism pedestals.

---

### 10. Weather & Atmospheric Specification
- **System:** High-Altitude Cirrus & Solar Wind.
- **Fog Density:** Light exponential fog (density 0.002) preserving deep sky visibility while lending depth to the void below.
- **Wind:** Continuous calm high-altitude breeze (2.0 m/s north-northeast), causing gentle sway of spore clusters and particle drifting.

---

### 11. Audio Identity
- **Music:** Ethereal glass harmonica, bowing chimes, suspended string drones in high registers, crystalline resonance pulses.
- **SFX:** Ambient wind rush, humming anti-gravity hum, mechanical brass clicking of orrery gears, laser harmonic hums, glass chime when receivers charge.

---

### 12. Gameplay Mechanics
- **Anti-Gravity Traversal:** Updraft columns elevating the player across island chasms.
- **Crouch Exploration:** Cloud-root crawlway requiring crouch input (height 1.1m).
- **Multi-Axis Beam Redirection:** Aligning the 4 orrery gimbal mirrors to form a closed optical circuit.
- **Prismatic Synthesis:** Directing the concentrated beam through 3 consecutive prisms to synthesize the final triple-band spectrum.

---

### 13. Mission Scripts
- **M13: The Floating Meridian (E13):** Traverse the levitating archipelago, navigate the cloud crawlway, and reactivate the lower updraft pylon.
- **M14: The Infinite Observatory (E14):** Calibrate the tri-ring orrery mirrors, pierce the celestial fog, and open the Celestial Gate.
- **M15: The Last Spectrum (E15):** Align the 3 Apex Synthesis Prisms, illuminate the Master Apex Receiver, solve `PUZZLE_AETHER_SPECTRUM`, and unlock the Gateway to the Endings.

---

### 14. Puzzle Scripts (`PUZZLE_AETHER_SPECTRUM`)
- **Objective:** Route the celestial beam from the Observatory laser pylon through the 4 orrery mirrors, unlock the Celestial Gate, pass the beam into the Apex Synthesis Prisms, and charge the Master Apex Receiver to 100%.
- **Conditions:**
  - Mirror 01 yaw: 45°
  - Mirror 02 yaw: 135°
  - Mirror 03 yaw: 225°
  - Mirror 04 yaw: 315°
  - Apex Prisms in synthesis alignment.
  - Receiver charge threshold: 100%.

---

### 15. Creature Encounters
- **Aether Weavers:** Spectral, non-hostile photonic manta-like entities gliding between floating islands.
- **Void Sentinels:** Ancient defense prisms that refract defensive blinding glare if approached without beam redirection.

---

### 16. Traversal Design
- Inverted island perimeter ledges.
- Photonic bridges with glowing navigation guide strips.
- Cloud-root tunnel with 1.2m vertical clearance.
- Gravitational updraft lift taking the player up +15m to the Apex Nexus.

---

### 17. Performance Budgets
- Draw calls: <= 65 calls in Realm 05 view frustum.
- Geometry: <= 140,000 triangles total across all 3 aether regions.
- Frame budget: >= 60 FPS at 1080p target.
- Physics: Dynamic updraft and static island colliders within Rapier 3D WASM budget (< 2ms per step).

---

### 18. QA Acceptance Criteria
- [x] All 3 regions (E13, E14, E15) instantiate with correct world coordinates centered at `(0, 50, -256)`.
- [x] Static Rapier colliders present on all walkable island decks, bridges, and crawlways.
- [x] Cloud-root crawlway restricts standing player and allows crouched traversal.
- [x] 4 Orrery mirrors interactive and redirect optical beams.
- [x] Celestial Gate colliders block passage until opened.
- [x] Apex Receiver accumulates photonic charge and triggers puzzle completion on 100%.
- [x] Clean disposal with zero memory leaks.
