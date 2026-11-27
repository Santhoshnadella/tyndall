# TYNDALL — COMPLETE HIERARCHICAL PRODUCTION ROADMAP & EXPANSION DIRECTIVE

```
  _______     __ _   _ _____          _      _      
 |__   __|   / _\ \ | |  __ \   /\   | |    | |     
    | |   \ \/ / \ \| | |  | | /  \  | |    | |     
    | |    \  /   \ ` | |  | |/ /\ \ | |    | |     
    | |     | |    \  | |__| / ____ \| |____| |____ 
    |_|     |_|     \_|_____/_/    \_\______|______|
                A WORLD SHAPED BY LIGHT
```

**Document Version:** 2.0.0 (Master World & Campaign Expansion)  
**Standard Compliance:** `01_PHASE_EXECUTION_PROTOCOL.txt` & `00_MASTER_GAME_PRODUCTION_PROMPT.txt`  
**Target Completion:** Full Production of 5 Realms, 15 Regions, 15 Missions, 12 Abilities, Creature Ecosystems, and 3 Endings.  

---

## 1. PRODUCTION STRUCTURE & HIERARCHY

The full development lifecycle is structured hierarchically to guarantee maintainability, zero code duplication, deterministic physics, verified rendering budgets, and playable stability at every milestone:

```
[MASTER PRODUCTION PROGRAM]
  ├── [STAGE A: CORE PLATFORM & RECONCILIATION] (Phases 00 - 05: COMPLETE & VERIFIED)
  │     ├── Engine Foundation & WebGPU/WebGL2 Hybrid Pipeline
  │     ├── Protagonist Kinematics & First-Person Immersion Viewmodel
  │     ├── Aperture Instrument & Optical Simulation Graph
  │     ├── Volumetric Atmosphere, Physical Water & Foliage
  │     └── The First Dawn Vertical Slice (E01) & Save Persistence
  │
  ├── [STAGE B: OPEN WORLD ARCHITECTURE & REGIONAL BLUEPRINTS]
  │     ├── Master Contiguous World Map & Streaming Engine (Phase 06: COMPLETE & VERIFIED)
  │     └── Five-Realm Foundation Layouts & Regional Kits (Phase 07: COMPLETE & VERIFIED)
  │
  └── [STAGE C: DEEP REALM EXPANSION & REGIONAL PRODUCTION]
        ├── EXPANSION PROGRAM 01: REALM 01 — THE VEIL FOREST
        │     ├── Region E01: The First Dawn (Deep Expansion)
        │     ├── Region E02: Cathedral of Leaves
        │     └── Region E03: The Forgotten Canopy
        │
        ├── EXPANSION PROGRAM 02: REALM 02 — THE GLASS DESERT
        │     ├── Region E04: The Mirror Sea
        │     ├── Region E05: Cathedral of Glass
        │     └── Region E06: The Burning Meridian
        │
        ├── EXPANSION PROGRAM 03: REALM 03 — THE DROWNED CITY
        │     ├── Region E07: The Sunken District
        │     ├── Region E08: The Blue Cathedral
        │     └── Region E09: The Abyssal Observatory
        │
        ├── EXPANSION PROGRAM 04: REALM 04 — THE BLACK MOUNTAIN
        │     ├── Region E10: The Ashen Valley
        │     ├── Region E11: The Ember Labyrinth
        │     └── Region E12: The Hollow Core
        │
        ├── EXPANSION PROGRAM 05: REALM 05 — THE AETHER
        │     ├── Region E13: The Floating Meridian
        │     ├── Region E14: The Infinite Observatory
        │     └── Region E15: The Last Spectrum
        │
        └── [STAGE D: MASTER CAMPAIGN INTEGRATION, QA & RELEASE]
              ├── Cross-Realm Optical Power Grid & 15 Missions Integration
              ├── Comprehensive Audio, Narrative & 3 Endings Polish
              ├── Performance Optimization & Accessibility
              └── Gold Master Release & Global Deployment
```

---

## 2. REUSABLE SHARED SYSTEMS (ANTI-DUPLICATION ARCHITECTURE)

To prevent code duplication, all realm-specific regions build upon shared, production-tested modules located in `src/`:

1. **`OpticalSimulationManager` (`src/gameplay/optical/`):**
   - Universal photon raycaster handling reflection, refraction, dispersion (RGB/UV), absorption, and resonance.
   - Deterministic cycle detection and bounce-clamping (`MAX_RAY_DEPTH = 16`).
2. **`WorldStreamer` & `WorldSectorChunk` (`src/world/streaming/`):**
   - 256m x 256m sector chunk manager dynamically streaming chunks around the player.
   - 3-tier hierarchical LOD meshes with strict GPU geometry/material disposal upon unmount.
3. **`PhysicsWorld` (`src/engine/physics/`):**
   - Rapier 3D WebAssembly physics simulation running at fixed 60Hz delta.
   - Kinematic character controller with autostep (0.35m), 45° slope navigation, dynamic raycasts, and rigid-body interactions.
4. **`AbilityManager` (`src/gameplay/progression/`):**
   - Central authority for unlocking and executing all twelve optical abilities.
5. **`CampaignManager` (`src/gameplay/campaign/`):**
   - State machine governing 15 campaign missions, active objectives, and checkpoint persistence.
6. **`SaveManager` (`src/save/`):**
   - IndexedDB multi-tier storage with localStorage and memory fallback.
7. **`AudioManager` (`src/audio/`):**
   - Web Audio API 3D spatial listener, multi-bus gain control, and procedural resonance synthesis.

---

## 3. COMPREHENSIVE 15-REGION PRODUCTION SPECIFICATION MATRIX

Every region is designed with a dedicated 18-point specification standard:
*(1. Environmental Bible, 2. Geography, 3. Level Layout, 4. Landmarks, 5. Asset Catalogue, 6. Architecture Kit, 7. Vegetation, 8. Material Library, 9. Lighting, 10. Weather, 11. Audio Identity, 12. Mechanics, 13. Mission Script, 14. Puzzle Script, 15. Creature AI, 16. Storytelling, 17. Traversal, 18. QA Acceptance).*

### 3.1 REALM 01 — THE VEIL FOREST (Primeval Memory & Nature)
* **Palette:** Deep emerald green (`#1c3a27`), jade moss (`#2e5c3e`), warm amber sunlight (`#f59e0b`), damp bark brown (`#451a03`).
* **Regions:**
  - **`E01 — The First Dawn`:** Awakening dais, stream traversal, fallen log crouch tunnel, Aperture recovery shrine, Lumen Sight discovery, first mirror gate.
  - **`E02 — Cathedral of Leaves`:** Giant hollow redwood canopy (height 45m), aerial walkways, multi-angle solar mirror routing, Light Eater stalking encounter.
  - **`E03 — The Forgotten Canopy`:** Ancient rope and root suspension bridges, crystalline focus nodes, prism split puzzle opening the Colossal Tree Heart.

### 3.2 REALM 02 — THE GLASS DESERT (Blinding Specular Heat)
* **Palette:** Bleached bone white (`#f8fafc`), pale gold (`#d9c5a0`), specular silver (`#e2e8f0`), blinding cyan sky (`#38bdf8`).
* **Regions:**
  - **`E04 — The Mirror Sea`:** Vast specular salt flats with high reflection obelisks; mirage navigation where false paths disappear without Lumen Sight.
  - **`E05 — Cathedral of Glass`:** Monumental prismatic glass columns; solar energy absorption mechanics charging the Aperture core.
  - **`E06 — The Burning Meridian`:** High-noon alignment puzzle; multi-mirror convergence array projecting light miles into the southern sea.

### 3.3 REALM 03 — THE DROWNED CITY (Abyssal Bioluminescence)
* **Palette:** Submerged basalt black (`#0f172a`), deep ocean blue (`#0f2d42`), bioluminescent cyan (`#06b6d4`), turquoise caustics (`#22d3ee`).
* **Regions:**
  - **`E07 — The Sunken District`:** Monolithic basalt portals emerging from flooded ruins; aquatic buoyancy swimming traversal.
  - **`E08 — The Blue Cathedral`:** Submerged altar dome; UV Spectrum Shift revealing invisible architectural bridges.
  - **`E09 — The Abyssal Observatory`:** Pitch-black deep-sea trench; negative space traversal (Shadow Passage) dodging deep cephalopod predators.

### 3.4 REALM 04 — THE BLACK MOUNTAIN (Volcanic Hazard & Absolute Darkness)
* **Palette:** Obsidian black (`#18181b`), molten crimson (`#ef4444`), volcanic sulfur amber (`#d97706`), ash slate (`#3f3f46`).
* **Regions:**
  - **`E10 — The Ashen Valley`:** Jagged 24m obsidian spires, toxic ash clouds, Photonic Bridge creation across volcanic chasms.
  - **`E11 — The Ember Labyrinth`:** Molten lava fissures; pitch-black tunnels requiring focused coherent beam projection to survive magma crawler ambushes.
  - **`E12 — The Hollow Core`:** Massive subterranean caldera; igniting the ancient core thermal beacon to activate the planetary lift.

### 3.5 REALM 05 — THE AETHER (Celestial Anti-Gravity & Climax)
* **Palette:** Celestial violet (`#581c87`), radiant cyan (`#38bdf8`), platinum white (`#ffffff`), incandescent solar gold (`#fbbf24`).
* **Regions:**
  - **`E13 — The Floating Meridian`:** Inverted floating islands with anti-gravity physics; spatial light refraction altering apparent distances.
  - **`E14 — The Infinite Observatory`:** Concentric rotating planetary optical rings; multi-axis mirror synchronization.
  - **`E15 — The Last Spectrum`:** The planetary apex nexus; execution of Spectrum Synthesis and triggering the three branching endings.

---

## 4. DETAILED EXPANSION PROGRAM WORK BREAKDOWN

```
===================================================================================================
PHASE / PROGRAM       OBJECTIVE & ACTIONABLE SCOPE                                STATUS
===================================================================================================
EXP-01 (VEIL FOREST)  Deep region production: E01, E02, E03 environments,         READY TO EXECUTE
                      canopy traversal, multi-tiered puzzles, Light Eater lair.   (First Active Gate)

EXP-02 (GLASS DESERT) Deep region production: E04, E05, E06 specular obelisks,   PENDING APPROVAL
                      heat distortion, mirage arrays, solar absorption puzzles.

EXP-03 (DROWNED CITY) Deep region production: E07, E08, E09 submerged temples,    PENDING APPROVAL
                      water caustics, UV spectrum shift, abyssal trench puzzles.

EXP-04 (BLACK MOUNT)  Deep region production: E10, E11, E12 obsidian spires,      PENDING APPROVAL
                      lava hazards, photonic bridges, magma creature encounters.

EXP-05 (THE AETHER)   Deep region production: E13, E14, E15 floating islands,     PENDING APPROVAL
                      planetary rings, climax arena, three cinematic endings.

EXP-06 (FINAL POLISH) Cross-realm performance pass, audio spatialization, QA      PENDING APPROVAL
                      audits, and final Gold Master deployment verification.
===================================================================================================
```

---

## 5. RISK ASSESSMENT & MITIGATION STRATEGY

| Risk Category | Identified Technical / Creative Risk | Proven Mitigation Architecture |
|:---|:---|:---|
| **GPU Memory Leaks** | 15 regions generating high geometry counts in WebGL/WebGPU context. | Strict `dispose()` protocol in `WorldSectorChunk` and `WorldStreamer` unmounting out-of-range chunks. |
| **Physics Drift** | Rapier 3D WASM desync on low frame rate spikes. | Fixed 60Hz delta accumulator in `GameLoop.ts` completely decoupled from variable render delta. |
| **Optical Loop Freeze** | Infinite reflections between opposing mirrors in complex puzzle networks. | Clamped recursion depth at `MAX_RAY_DEPTH = 16` with visited node cycle detection in `OpticalSimulationManager`. |
| **WebGPU Compatibility** | End-user devices lacking WebGPU hardware adapter. | Asynchronous capability probe in `RendererFactory` with graceful, automatic fallback to `WebGLRenderer`. |
| **Audio Block Policy** | Modern browsers preventing audio playback prior to user interaction. | Context resume hooked directly to first canvas click / pointer-lock engagement in `Game.ts`. |

---

## 6. PHASE EXECUTION GOVERNANCE & APPROVAL GATES

As dictated by `01_PHASE_EXECUTION_PROTOCOL.txt`:
1. Work is executed **ONE PROGRAM AT A TIME**.
2. No automated jumping between programs or realms.
3. Every completed expansion program must pass automated tests (`pnpm test`), production build compilation (`pnpm build`), and browser runtime verification before presenting the Phase Report.
4. Development stops at the end of each program to await explicit User review and approval.
