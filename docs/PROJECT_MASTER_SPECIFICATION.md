# TYNDALL — PROJECT MASTER SPECIFICATION
### AAA-STYLE RAY-TRACING-FOCUSED OPEN-WORLD GAME
**Three.js | TypeScript | WebGPU | TSL | Rapier | Vite**

---

## 1. GAME IDENTITY & CREATIVE VISION

### 1.1 Title & Premise
* **Title:** TYNDALL
* **Tagline:** *A WORLD SHAPED BY LIGHT.*
* **Genre:** First-person open-world action-adventure, optical puzzle exploration, atmospheric survival, narrative mystery.
* **Core Philosophy:** In TYNDALL, light is not a cosmetic visual pass. Light is a physical environmental substance, a method of traversal, a sensory language, an energy source, a puzzle mechanism, and the central mystery of an extinct civilization.
* **Emotional Arc:** The player begins as an ordinary explorer, becomes an observer, then an optical manipulator, then an architect, and ultimately discovers that the entire world is a living optical super-structure.

### 1.2 Creative Direction
* **Scale & Atmosphere:** Enormous, monumental ancient architecture contrasting with wild, primeval nature.
* **Visual Direction:** Physically believable materials, natural lighting, cinematic composition, tangible atmospheric depth (volumetrics, dust motes, humidity, heat distortion, light shafts).
* **World Coherence:** No arbitrary "video game puzzles" disconnected from reality. Optical mechanisms are ancient instruments, power conduits, memory vaults, and navigational infrastructure left behind by an extinct culture.
* **Perspective:** Strictly **First-Person**. The player embodies the protagonist through visible hands, arms, clothing, cast shadows, specular reflections in glass and water, surface-dependent footsteps, physical breathing, and realistic eye adaptation. Third-person cameras are strictly reserved for rare narrative cinematics.

---

## 2. THE PROTAGONIST & FIRST-PERSON IMMERSION

### 2.1 Locomotion & Physics Integration
* **Locomotion States:** Walking (grounded), Running, Sprinting, Crouching, Jumping, Falling, Landing with dynamic impact absorption, Swimming (surface & submerged), Ledge grabbing / contextual climbing, Slope sliding.
* **Camera Rig:** Dynamic first-person head rig with subtle, physically grounded head-bob (disabled or adjusted via accessibility options), natural lean on turns, mouse look with smoothed delta tracking, and responsive height adjustments during crouch/slide.
* **Physical Presence:**
  - True first-person mesh: visible forearms, hands, torso, and legs when looking down.
  - Contextual hand IK: hands rest naturally against walls when close, reach out toward interactable optical devices, steady the camera during sprint, and shield the player's eyes from intense blinding beams.
  - Dynamic surface footstep audio linked to physical surface materials (stone, moss, glass, salt, water, ash, metal).
  - Physical breathing and exhaustion audio modulated by stamina, altitude, and water submersion.

---

## 3. THE APERTURE & THE 12 LIGHT ABILITIES

### 3.1 The Device: Physical Architecture
The **Aperture** is an ancient circular handheld optical instrument forged from dark matte alloy and refractive crystalline rings. It features:
* Concentric counter-rotating mechanical rings calibrated to optical wavelengths.
* A central luminescent crystalline core that pulses according to stored photonic charge.
* Engraved geometric glyphs that illuminate dynamically when specific optical harmonics are achieved.
* Internal mechanical shutters and optical prisms that physically reconfigure based on the active ability.

### 3.2 The Twelve Light Abilities
The player progressively uncovers and masters twelve distinct optical powers:

```
[01. Lumen Sight]       Reveals hidden optical traces, invisible glyphs, and historical energy flows.
       |
[02. Beam Control]      Redirects, focuses, and aims persistent coherent light beams into the world.
       |
[03. Prism Split]       Divides polychromatic white light into discrete discrete wavelength channels (RGB/UV).
       |
[04. Reflection]        Calibrates reflective mirrors and dynamic angle alignment for long-distance beam routing.
       |
[05. Absorption]        Draws high-intensity photon energy into the Aperture core; acts as portable power storage.
       |
[06. Resonance]         Harmonizes light frequency with ancient crystalline machinery to awaken slumbering mechanisms.
       |
[07. Memory Projection] Projects spatial holograms and temporal echoes preserved within the photonic network.
       |
[08. Spectrum Shift]    Switches interaction modes between Infrared (thermal/weight), Visible, and Ultraviolet (structural).
       |
[09. Shadow Passage]    Inverts optical logic: solidifies darkness and traverses negative space cast by extreme shadows.
       |
[10. Photonic Bridge]   Coagulates high-density coherent light between optical pylons to form temporary walkable bridges.
       |
[11. Spatial Refraction] Bends light trajectories through extreme gravitational/crystalline fields, altering apparent distance.
       |
[12. Spectrum Synthesis] Final mastery: combines all wavelengths and modes simultaneously to manipulate planetary optical infrastructure.
```

---

## 4. THE OPTICAL SIMULATION ENGINE

### 4.1 Modular Component Architecture
The optical framework is decoupled from visual graphics and operates as a deterministic, data-driven simulation graph:
1. **LightSource:** Emits photons with defined origin, direction, intensity, and spectral channel (White, Red, Green, Blue, UV, IR).
2. **Mirror / Reflector:** Calculates specular law of reflection (\(\vec{r} = \vec{d} - 2(\vec{d}\cdot\vec{n})\vec{n}\)) with angular tolerance and surface roughness loss.
3. **Prism:** Refracts polychromatic beams into constituent wavelengths using Snell's Law and Cauchy dispersion approximations.
4. **Refractor / Lens:** Converges or diverges beam trajectories, altering focal points and beam intensity.
5. **Absorber:** Depletes beam energy to charge mechanical batteries or thermal switches.
6. **Receiver / Sensor:** Detects incoming beams; verifies wavelength, angle, and intensity thresholds; triggers downstream game events.
7. **Resonator:** Requires sustained harmonic frequency matching over a duration to activate crystalline locks.
8. **OpticalGate:** Physical apertures that open or close based on power state or puzzle graph logic.
9. **EnergyStorage:** Capacitors that store optical charge and discharge it continuously or in high-energy bursts.
10. **BeamSplitter:** Partially reflects and partially transmits incoming beams (50/50 or custom ratio).
11. **SpectralFilter:** Absorbs specific wavelengths while permitting others to pass unimpeded.
12. **PhotonicBridgeNode:** Emits solid collision volumes when energized by a coherent beam of matching frequency.
13. **SpectrumController:** Master terminal altering regional optical infrastructure.

### 4.2 Simulation Constraints & Safety
* **Max Ray Depth:** Recursion clamped to a maximum depth of 16 bounces to guarantee deterministic frame budgets and prevent infinite internal reflection loops.
* **Cycle Detection:** Visited component registry detects closed optical loops and resolves them to steady-state resonance without stack overflow.
* **Decoupled Visual Representation:** The simulation evaluates on physics/logic ticks; visual beams are rendered via high-performance instanced cylinder meshes or GPU compute line ribbons with volumetric glow and dust particle scattering.

---

## 5. OPEN-WORLD GEOGRAPHY & THE FIVE BIOMES

TYNDALL features one vast, contiguous, seamlessly streamed open world partitioned into 5 major biomes and 15 distinct regions:

```
                                   [BIOME 05: THE AETHER]
                             Floating islands, celestial rings
                              (E13: Floating Meridian)
                              (E14: Infinite Observatory)
                              (E15: The Last Spectrum)
                                         ^
                                         | Ascent
                                         |
     [BIOME 02: GLASS DESERT]     [BIOME 01: VEIL FOREST]     [BIOME 04: BLACK MOUNTAIN]
   Crystalline dunes, salt seas   Colossal trees, moss, ruins  Volcanic peaks, ash, obsidian
   (E04: The Mirror Sea)          (E01: The First Dawn)        (E10: Ashen Valley)
   (E05: Cathedral of Glass)      (E02: Cathedral of Leaves)   (E11: Ember Labyrinth)
   (E06: Burning Meridian)        (E03: Forgotten Canopy)      (E12: Hollow Core)
                                         |
                                         | Descent
                                         v
                             [BIOME 03: THE DROWNED CITY]
                             Sunken temples, coral, abyssal blue
                              (E07: Sunken District)
                              (E08: Blue Cathedral)
                              (E09: Abyssal Observatory)
```

### 5.1 Biome 01: The Veil Forest (Prologue & Act I)
* **Identity:** Life, nature reclaiming ancient technology, emerald canopy, primeval memory.
* **Palette:** Deep emerald green, moss jade, warm amber sunlight, damp bark brown, luminescent quartz.
* **Regions:**
  - `E01 — The First Dawn`: Awakening platform, tutorial traversal, Aperture recovery, Lumen Sight, first mirror puzzle.
  - `E02 — Cathedral of Leaves`: Gigantic hollow redwood canopy, mirror networks, first encounter with the Light Eater.
  - `E03 — The Forgotten Canopy`: Sky-high rope and root bridges, memory projections, regional power awakening.
* **Signature Spectacle:** Directing sunlight into the heart of the Colossal Tree, causing an entire forgotten stone complex to emerge from the living root network.

### 5.2 Biome 02: The Glass Desert (Act II)
* **Identity:** Extreme heat, blinding specular reflection, mirages, perceptual distortion.
* **Palette:** Bleached bone white, pale gold, amber heat, crystalline cyan, polished silver.
* **Regions:** `E04 — The Mirror Sea`, `E05 — Cathedral of Glass`, `E06 — The Burning Meridian`.
* **Signature Spectacle:** Reconstructing a massive desert prism array to reveal a refractive mirage city suspended in the sky.

### 5.3 Biome 03: The Drowned City (Act III)
* **Identity:** Silence, ancient inundation, bioluminescence, aquatic light scattering.
* **Palette:** Deep ocean blue, turquoise caustics, spectral seafoam, dark basalt, luminescent coral.
* **Regions:** `E07 — The Sunken District`, `E08 — The Blue Cathedral`, `E09 — The Abyssal Observatory`.
* **Signature Spectacle:** Illuminating the submerged cathedral, projecting light miles through crystal water to banish the abyssal shadow.

### 5.4 Biome 04: The Black Mountain (Act IV)
* **Identity:** Volcanic ash, absolute darkness, extreme hazard, predatory light-hunting entities.
* **Palette:** Obsidian black, molten crimson, volcanic sulfur orange, ash slate grey, glowing embers.
* **Regions:** `E10 — The Ashen Valley`, `E11 — The Ember Labyrinth`, `E12 — The Hollow Core`.
* **Signature Spectacle:** Plunging into subterranean darkness where natural light ceases to exist, forcing total survival dependence on the Aperture's optical emissions.

### 5.5 Biome 05: The Aether (Act V & Climax)
* **Identity:** Transcendence, anti-gravity architecture, cosmic optical rings, planetary alignment.
* **Palette:** Radiant violet, celestial deep blue, pristine platinum, solar gold, incandescent white.
* **Regions:** `E13 — The Floating Meridian`, `E14 — The Infinite Observatory`, `E15 — The Last Spectrum`.
* **Signature Spectacle:** Activating the planetary optical ring network, synchronizing beams across all five biomes simultaneously.

---

## 6. CREATURE & AI FRAMEWORK

### 6.1 The Light Eater (Apex Threat)
* **Biology & Nature:** An ancient entity born of entropy that feeds on coherent light. It cannot be harmed with conventional firearms.
* **Behavior:**
  - Moves invisibly within deep shadows and occluded volumes.
  - Detects optical beams; creeps toward active light paths to disrupt and consume them.
  - Flees or stuns when hit by concentrated, resonant UV beams or synchronized multi-mirror focus.
* **AI Architecture:** Hierarchical State Machine with Sensory Perception:
  `IDLE -> PATROL -> LIGHT_DETECTED -> STALK -> DISRUPT_BEAM -> HUNT_PLAYER -> FLEE_OVERCHARGE`.

### 6.2 Environmental Wildlife
* Region-specific fauna (e.g. canopy gliders, glass crabs, abyssal bioluminescent cephalopods, magma worms) responding dynamically to light levels, player proximity, and day/night cycles.

---

## 7. HYBRID RENDERING & GRAPHICS ARCHITECTURE

```
                                  +-----------------------+
                                  | THREE.JS RENDER LOOP  |
                                  +-----------------------+
                                              |
                   +--------------------------+--------------------------+
                   |                                                     |
                   v                                                     v
        +---------------------+                               +---------------------+
        |  WebGPU RENDERER    |                               |  WebGL 2 FALLBACK   |
        | (TSL Node Materials)|                               | (Standard Materials)|
        +---------------------+                               +---------------------+
                   |                                                     |
                   +--------------------------+--------------------------+
                                              |
                                              v
                                  +-----------------------+
                                  |  RASTERIZATION PASS   |
                                  |  - G-Buffer / Depth   |
                                  |  - Geometry & Shadow  |
                                  |  - Forward+ Lighting  |
                                  +-----------------------+
                                              |
                                              v
                                  +-----------------------+
                                  | RAY-BASED SCREEN EFF. |
                                  |  - Screen-Space Refl. |
                                  |  - Screen-Space AO    |
                                  |  - Ray-Marched Beams  |
                                  |  - Reflection Probes  |
                                  +-----------------------+
                                              |
                                              v
                                  +-----------------------+
                                  | VOLUMETRIC ATMOSPHERE |
                                  |  - Ray-Marched Fog    |
                                  |  - Sun Shafts/Godrays |
                                  |  - Dust Particle Sim  |
                                  +-----------------------+
                                              |
                                              v
                                  +-----------------------+
                                  |   POST-PROCESSING     |
                                  |  - ACES Tone Mapping  |
                                  |  - Bloom & Exposure   |
                                  |  - Restrained Grading |
                                  +-----------------------+
```

### 7.1 WebGPU First & WebGL 2 Fallback
* Engine initialises using Three.js `WebGPURenderer` leveraging modern compute shaders and TSL (Three Shading Language).
* Robust runtime detection: If `navigator.gpu` is unavailable or adapter creation fails, cleanly instantiate `WebGLRenderer` with reduced feature profiles without crashing or stalling.

### 7.2 Verified Ray-Based Effects (No Fabricated DXR)
* **Screen-Space Reflections (SSR):** High-frequency specular reflections on wet stone, glass, and calm water surfaces.
* **Screen-Space Ambient Occlusion (SSAO):** High-performance contact shadowing in crevices and foliage.
* **Ray-Marched Volumetric Light Shafts:** GPU compute or fragment ray-marching through shadow maps to create authentic Tyndall scattering.
* **Compute Ray-Marched Beams:** High-speed path evaluation for 100+ optical bounces in real time.
* **Progressive Path-Tracing Preview:** Standalone compute shader pass activated in photomode or pause for photorealistic static image capture.

---

## 8. CAMPAIGN, NARRATIVE & THE THREE ENDINGS

### 8.1 Narrative Mystery
Long ago, the ancient civilization encoded their collective consciousness, knowledge, and historical records into **The Spectrum**—an omnipresent optical super-network. However, the system immobilized the world in a state of eternal static preservation, freezing evolution. The architects disconnected the nodes. The protagonist’s journey to rekindle the light risks trading dynamic evolution for preserved memory.

### 8.2 The Three Final Endings
1. **The Illumination:** The player fully reconnects The Spectrum. The lost civilization’s memories and knowledge flood back into the world, but natural biological history is forever frozen in crystal harmony.
2. **The Preservation:** The player permanently shatters the central crystal in The Aether. Preserved memories vanish forever into the dark, but the organic world is freed to evolve naturally.
3. **The Transcendence (Secret / Mastery Ending):** The player solves all 20 optional optical mysteries and unites the 5 regional harmonic arrays. The Spectrum is decentralized into the atmosphere itself; the protagonist merges with the light network as an eternal guardian, achieving harmony between memory and evolution.

---

## 9. SAVE, PROGRESSION & PERSISTENCE

* **Storage Engine:** IndexedDB with LocalStorage fallback.
* **Data Granularity:** Differential state saving (player transform, inventory/abilities, puzzle graph node states, region completion flags, discovered lore fragments).
* **Versioned Migration:** Save files include schema version tags (`saveVersion: 1.0.0`) with automated migration handlers to prevent save corruption across updates.

---

## 10. SYSTEM PRODUCTION PHASES (00–11)

* **PHASE 00:** Repository Audit, Prompt Reconciliation & Production Architecture. *(Current)*
* **PHASE 01:** Engine Foundation, WebGPU Bootstrap, Game Loop & Test Scene.
* **PHASE 02:** First-Person Protagonist, Locomotion, Physics, Hands & Interaction.
* **PHASE 03:** The Aperture Device & Optical Simulation Engine.
* **PHASE 04:** Hybrid Rendering, Volumetrics & Veil Forest Environment.
* **PHASE 05:** First Dawn Playable Vertical Slice (20–30 Minute Polished Slice).
* **PHASE 06:** Open-World Geography, Master Map & Sector Streaming.
* **PHASE 07:** Five-Biome & Fifteen-Region World Production (5 Gated Subphases).
* **PHASE 08:** Campaign, Missions, Creature AI & Full Gameplay Systems.
* **PHASE 09:** Positional Audio, Adaptive Music, Cinematics & Endings.
* **PHASE 10:** Performance Profiling, Memory Optimization, Accessibility & QA.
* **PHASE 11:** Production Release Build, Documentation & Deployment.
