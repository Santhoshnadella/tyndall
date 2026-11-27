# TYNDALL — MASTER PRODUCTION ROADMAP

**Version:** 1.0.0  
**Phase:** 00 — Repository Audit, Prompt Reconciliation & Production Architecture  
**Author:** Principal Game Director & Production Architect  
**Date:** 2026-11-27

---

## 1. PRODUCTION METHODOLOGY & PRINCIPLES

1. **Strict Gated Milestones:** Development advances strictly ONE phase at a time. No phase begins without explicit user approval.
2. **Vertical Integration Over Horizontal Bloat:** Rather than building 15 empty regions at once, systems are developed vertically (Engine -> Player -> Optical Sim -> Rendering -> Vertical Slice) before scaling out open-world geography.
3. **Continuous Playability:** Every phase must end with a working, runnable build.
4. **Transparent Auditing:** Every phase concludes with automated test runs, runtime verification, and an updated audit log.

---

## 2. PRODUCTION PHASE MASTER SCHEDULE

```
PHASE 00: REPOSITORY AUDIT & CONTROL ARCHITECTURE          [CURRENT PHASE]
   |
PHASE 01: ENGINE FOUNDATION & WebGPU BOOTSTRAP             [Ready for Approval]
   |
PHASE 02: FIRST-PERSON PROTAGONIST & KINEMATICS
   |
PHASE 03: THE APERTURE & OPTICAL SIMULATION ENGINE
   |
PHASE 04: HYBRID RENDERING & VEIL FOREST ENVIRONMENT
   ├── Subphase 04A: Materials, Lighting & Volumetrics
   └── Subphase 04B: Veil Forest Prototype Sandbox
   |
PHASE 05: FIRST DAWN PLAYABLE VERTICAL SLICE (20-30 min)
   |
PHASE 06: OPEN-WORLD GEOGRAPHY & REGION STREAMING
   |
PHASE 07: FIVE-BIOME & FIFTEEN-REGION PRODUCTION
   ├── Subphase 07A: Biome 01 — The Veil Forest (Full)
   ├── Subphase 07B: Biome 02 — The Glass Desert
   ├── Subphase 07C: Biome 03 — The Drowned City
   ├── Subphase 07D: Biome 04 — The Black Mountain
   └── Subphase 07E: Biome 05 — The Aether
   |
PHASE 08: CAMPAIGN, MISSIONS, CREATURE AI & PUZZLES
   |
PHASE 09: AUDIO IDENTITY, CINEMATICS & THREE ENDINGS
   |
PHASE 10: OPTIMISATION, ACCESSIBILITY & COMPLETE QA
   |
PHASE 11: RELEASE BUILD, PACKAGING & DEPLOYMENT
```

---

## 3. PHASE-BY-PHASE BREAKDOWN

### PHASE 00 — REPOSITORY AUDIT & PRODUCTION ARCHITECTURE
* **Objective:** Audit repository, reconcile all specification prompts, establish architecture and unified control documents.
* **Key Deliverables:** `PROJECT_MASTER_SPECIFICATION.md`, `PROJECT_DOCUMENT_INDEX.md`, `SPECIFICATION_CONFLICTS.md`, `REPOSITORY_AUDIT.md`, `TECHNICAL_ARCHITECTURE.md`, `PRODUCTION_ROADMAP.md`, `PHASE_TRACKER.md`, `ASSET_PRODUCTION_TRACKER.md`, `QA_TRACKER.md`.
* **Gate:** Stop and await user approval before Phase 01.

### PHASE 01 — ENGINE FOUNDATION & RENDERER
* **Objective:** Bootstrap package configuration, Vite build pipeline, Three.js WebGPU renderer with WebGL 2 fallback, game loop, scene manager, and test scene.
* **Key Tasks:**
  1. Initialize `package.json`, `tsconfig.json`, `vite.config.ts`.
  2. Install verified dependencies (`three`, `@types/three`, `@dimforge/rapier3d-compat`, `vitest`).
  3. Implement `createRenderer()` with runtime WebGPU detection and WebGL 2 fallback.
  4. Implement `GameLoop.ts`, `SceneManager.ts`, `EventBus.ts`, `Time.ts`.
  5. Implement `DebugOverlay.ts` reporting FPS, renderer backend (WebGPU vs WebGL 2), draw calls.
  6. Create interactive test scene with basic camera, lighting, and rotating geometric crystal.
* **Acceptance Criteria:** `npm run build` succeeds with zero errors; application launches in Chrome and Edge; WebGPU is selected when available; debug overlay renders live stats.

### PHASE 02 — FIRST-PERSON PROTAGONIST & KINEMATICS
* **Objective:** Implement immersive first-person player controller, Rapier physics, camera rig, visible hands, and basic interactions.
* **Key Tasks:**
  1. Integrate Rapier 3D WASM physics world.
  2. Implement `FirstPersonController.ts` with walking, running, crouching, jumping, slope sliding.
  3. Implement dual-camera setup (main camera + viewmodel camera for hands).
  4. Create visible first-person hand mesh rig with procedural IK positioning.
  5. Add physical footstep audio hooks modulated by ground contact.
  6. Build a collision test environment with steps, ramps, obstacles, and interactable objects.
* **Acceptance Criteria:** Smooth mouse-look and movement; player navigates test course without falling through geometry; hands render cleanly without wall clipping.

### PHASE 03 — APERTURE & OPTICAL SIMULATION ENGINE
* **Objective:** Implement the physical Aperture device, optical simulation framework, beam reflection, prism splitting, and a working data-driven optical puzzle.
* **Key Tasks:**
  1. Create the Aperture viewmodel with rotating rings and glowing crystal lens.
  2. Implement `OpticalSimulationManager.ts` with loop safety (max 16 bounces) and energy attenuation.
  3. Implement core components: `LightSource`, `Mirror`, `Prism`, `Receiver`, `OpticalGate`.
  4. Implement visual beam rendering (instanced cylinder glow or ribbon geometry).
  5. Implement `PuzzleGraph.ts` with initial state, target state, reset logic, and completion events.
  6. Build and verify a complete puzzle in the test sandbox: redirect a beam via two adjustable mirrors into a receiver to unlock a stone gate.
* **Acceptance Criteria:** Puzzle is fully solvable and resettable; ray loops terminate safely; headless unit tests verify beam math.

### PHASE 04 — HYBRID RENDERING & VEIL FOREST ENVIRONMENT
* **Objective:** Implement advanced lighting, TSL shaders, volumetric fog, water caustics, and a polished Veil Forest prototype region.
* **Subphase 04A (Rendering Systems):**
  - Implement Screen-Space Reflections (SSR) and Ambient Occlusion (SSAO).
  - Implement ray-marched volumetric fog and light shafts (Tyndall scattering).
  - Implement TSL water shader with surface motion and underwater tint.
  - Implement dynamic Day/Night cycle with sun trajectory.
* **Subphase 04B (Veil Forest Prototype):**
  - Assemble high-fidelity forest environment: colossal trees, moss-covered stone ruins, waterfalls, dynamic foliage.
  - Add wind-reactive vegetation using instanced meshes.
* **Acceptance Criteria:** Forest prototype runs at >=60 FPS on high-end profiles; volumetric godrays visible through canopy; visual quality audit completed.

### PHASE 05 — FIRST DAWN PLAYABLE VERTICAL SLICE
* **Objective:** Combine all prior systems into a complete, polished 20–30 minute playable opening slice (`E01 — The First Dawn`).
* **Key Tasks:**
  1. Implement opening cinematic / awakening sequence on ancient moss platform.
  2. Traversal tutorial (movement, jumping, crouching, climbing).
  3. Narrative discovery of the Aperture instrument.
  4. Unlock first core abilities: Lumen Sight and Beam Control.
  5. Three interconnected optical puzzles leading to the ancient tree heart.
  6. First encounter with the Light Eater (atmospheric stalking and light-driven evasion).
  7. Signature event: illuminating the ancient tree causes the forgotten temple to rise from the roots.
  8. IndexedDB save/checkpoint system integration.
* **Acceptance Criteria:** A new player can complete the vertical slice from start to finish without developer intervention or console errors.

### PHASE 06 — OPEN-WORLD GEOGRAPHY & STREAMING
* **Objective:** Establish the master world map, world coordinates, sector chunk streaming, and memory pooling for the entire 5-biome world.
* **Key Tasks:**
  1. Create master heightmap and geographical layout for the contiguous world.
  2. Implement `WorldStreamer.ts` managing \(256 \times 256\)m sector chunks.
  3. Implement hierarchical LOD system and memory disposal on sector unload.
  4. Benchmark streaming transitions between Veil Forest and Glass Desert borders.
* **Acceptance Criteria:** Seamless traversal between sectors without frame freezes or memory leaks.

### PHASE 07 — FIVE-BIOME & FIFTEEN-REGION PRODUCTION
* **Objective:** Full production of all 5 biomes and 15 regions, executed with separate review gates per biome.
* **Subphases:**
  - `07A`: Biome 01 — The Veil Forest (`E01`, `E02`, `E03`).
  - `07B`: Biome 02 — The Glass Desert (`E04`, `E05`, `E06`).
  - `07C`: Biome 03 — The Drowned City (`E07`, `E08`, `E09`).
  - `07D`: Biome 04 — The Black Mountain (`E10`, `E11`, `E12`).
  - `07E`: Biome 05 — The Aether (`E13`, `E14`, `E15`).
* **Acceptance Criteria:** Every region has distinct playable content, environmental identity, puzzles, and QA sign-off.

### PHASE 08 — CAMPAIGN, MISSIONS, CREATURE AI & PUZZLES
* **Objective:** Complete the 15 main campaign missions, side quests, optical mysteries, creature AI behaviors, and player progression.

### PHASE 09 — AUDIO, CINEMATICS & ENDINGS
* **Objective:** Implement full spatial audio, adaptive music, narrative memory projections, and all three cinematic endings (The Illumination, The Preservation, The Transcendence).

### PHASE 10 — OPTIMISATION, PERFORMANCE & ACCESSIBILITY
* **Objective:** Deep profiling across Low, Medium, High, Ultra profiles; GPU/CPU optimization; accessibility options; final QA bug clearing.

### PHASE 11 — PRODUCTION BUILD & RELEASE
* **Objective:** Production bundling, asset packaging, release documentation, user manuals, and deployment verification.
