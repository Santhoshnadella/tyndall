# TYNDALL — TECHNICAL ARCHITECTURE SPECIFICATION

**Version:** 1.0.0  
**Phase:** 00 — Repository Audit, Prompt Reconciliation & Production Architecture  
**Author:** Principal Technical Architect & Graphics Programmer  
**Last Updated:** 2026-11-27

---

## 1. ARCHITECTURAL OBJECTIVES & PHILOSOPHY

1. **Strict Modularity & Separation of Concerns:**
   Simulation logic (physics, puzzle graph state, optical ray calculations) must be strictly decoupled from visual rendering (mesh instances, shaders, particle systems). A puzzle must be capable of computing and solving in headless tests without instantiating a WebGPU context.
2. **WebGPU-First with Graceful Fallback:**
   Harness modern WebGPU compute pipelines and TSL (Three Shading Language) node materials for next-generation rendering, while maintaining a clean, performant WebGL 2 path.
3. **Deterministic & Loop-Safe Simulation:**
   The optical simulation framework must never hang or crash due to recursive mirror arrangements. Iteration depth, cycle detection, and energy conservation laws must be enforced.
4. **Zero-Garbage-Collection Hot Loops:**
   Game loops, vector calculations, ray tracing passes, and physics step cycles must allocate zero memory per frame, reusing pooled objects (`Vector3`, `Matrix4`, `Ray`) to prevent frame hitching.

---

## 2. SYSTEM ARCHITECTURE DIAGRAM

```
+---------------------------------------------------------------------------------------+
|                                    APPLICATION ENTRY                                  |
|                                     (main.ts / index.html)                            |
+---------------------------------------------------------------------------------------+
                                           |
                                           v
+---------------------------------------------------------------------------------------+
|                                      GAME INSTANCE                                    |
|                                       (src/core/Game.ts)                              |
|  +--------------------+  +--------------------+  +--------------------+  +---------+  |
|  |     GameLoop       |  |     EventBus       |  |    SceneManager    |  |  Time   |  |
|  +--------------------+  +--------------------+  +--------------------+  +---------+  |
+---------------------------------------------------------------------------------------+
        |                         |                         |                  |
        v                         v                         v                  v
+----------------+      +------------------+      +------------------+  +---------------+
| RENDER ENGINE  |      |  PHYSICS ENGINE  |      | GAMEPLAY SYSTEMS |  | WORLD STREAM  |
| (WebGPU/WebGL) |      | (Rapier 3D WASM) |      |                  |  |               |
| - Pipeline Mgr |      | - RigidBodies    |      | - Player / Hands |  | - WorldSector |
| - TSL Shaders  |      | - Colliders      |      | - Camera Rig     |  | - LOD Manager |
| - Lighting     |      | - Raycasting     |      | - Aperture (12)  |  | - Chunk Stream|
| - SSR / SSAO   |      | - Kinematic Chars|      | - Optical Sim    |  | - Memory Pool |
| - Volumetrics  |      | - Trigger Volumes|      | - Puzzle Graph   |  | - Day / Night |
| - Post-Process |      +------------------+      | - Creature AI    |  | - Weather     |
+----------------+                                +------------------+  +---------------+
        |                                                   |                  |
        +-------------------------+-------------------------+------------------+
                                  |
                                  v
+---------------------------------------------------------------------------------------+
|                              SERVICE & PERSISTENCE LAYER                              |
|  +----------------------+   +----------------------+   +---------------------------+  |
|  |     AudioManager     |   |     SaveManager      |   |        DebugManager       |  |
|  |   (Web Audio API)    |   |     (IndexedDB)      |   |    (Stats, GUI, Ray Vis)  |  |
|  +----------------------+   +----------------------+   +---------------------------+  |
+---------------------------------------------------------------------------------------+
```

---

## 3. CORE SUBSYSTEM SPECIFICATIONS

### 3.1 Core Bootstrap & Game Loop (`src/core/`)
* **`Game.ts`:** Master orchestrator. Initializes sub-modules asynchronously, handles browser lifecycle (focus/blur, resize, WebGPU context loss), and shuts down cleanly.
* **`GameLoop.ts`:** Implements a fixed-timestep physics/simulation tick (60Hz or 120Hz) decoupled from a variable render refresh rate (`requestAnimationFrame`), using accumulator delta timing to prevent spiral-of-death slowdowns.
* **`SceneManager.ts`:** Maintains scene graphs: Active World Scene, Screen-Space Viewmodel Scene (protagonist hands & Aperture device), UI Overlay Scene.
* **`EventBus.ts`:** Type-safe publish/subscribe event dispatcher for cross-system events (`OPTICAL_BEAM_HIT`, `PUZZLE_SOLVED`, `REGION_ENTERED`, `ABILITY_UNLOCKED`).

### 3.2 Rendering Subsystem (`src/engine/rendering/`)
* **Renderer Selection:**
  ```typescript
  export async function createRenderer(): Promise<ThreeRenderer> {
    if ('gpu' in navigator) {
      try {
        const adapter = await navigator.gpu.requestAdapter();
        if (adapter) {
          const renderer = new WebGPURenderer({ antialias: true, powerPreference: 'high-performance' });
          await renderer.init();
          return renderer;
        }
      } catch (err) {
        console.warn('WebGPU init failed, falling back to WebGL 2', err);
      }
    }
    return new WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  }
  ```
* **Materials & TSL (Three Shading Language):**
  Materials for terrain, water, crystals, and atmospheric volumetrics use node-based TSL, enabling seamless compilation to WGSL for WebGPU and GLSL for WebGL 2 fallback.
* **Hybrid Ray-Based Pipeline:**
  - Raster geometry pass writes Depth, Normal, and Roughness to render buffers.
  - Compute pass computes screen-space ray intersections for reflections and ambient occlusion.
  - Volumetric pass uses ray-marched shadow frustums to render godrays and light shafts with zero CPU cost.
  - Progressive path-tracing mode: compute shader activated when game is paused or in photo mode.

### 3.3 Physics Subsystem (`src/engine/physics/`)
* **Engine:** `@dimforge/rapier3d-compat` (WebAssembly Rapier physics).
* **Character Controller:** `KinematicCharacterController` configured with step offsets, slope limits (up to 45 degrees), slide friction, and custom vertical velocity integration for jumping/swimming.
* **Object Interaction:** Triggers and sensors for optical nodes, interactable ancient switches, water volumes, and creature perception cones.

### 3.4 Protagonist & Viewmodel Subsystem (`src/gameplay/player/`)
* **Camera Rig:** Dual-layer camera setup:
  1. Main Camera (`depth: 0.1` to `5000.0`): renders the vast world.
  2. Viewmodel Camera (`depth: 0.01` to `5.0`): renders the player hands and the Aperture at fixed FOV, completely eliminating environment clipping through walls.
* **Input Controller:** Pointer Lock API for smooth mouse control; keyboard and gamepad mapping; sensitivity curves; accessibility dampening.

### 3.5 Optical Simulation Subsystem (`src/gameplay/optical/`)
* **Architecture:**
  - `OpticalSimulationManager`: Maintains the active optical graph.
  - `OpticalRay`: Immutable ray descriptor containing `{ origin, direction, wavelength, intensity, generation }`.
  - `RayCaster`: Uses fast spatial partitioning (BVH or Octree) to trace optical rays against optical components.
  - `PuzzleGraph`: Directed acyclic graph (DAG) representing puzzle state transitions.
* **Loop Clamping & Conservation:**
  - Max ray depth: 16 bounces.
  - Energy attenuation: each mirror reflection deducts surface absorption loss (\(I_{out} = I_{in} \times R\)).
  - Cycle detection stops calculation if an identical ray passes the same optical node with identical state.

### 3.6 World Sector & Streaming Subsystem (`src/world/`)
* **Chunk Sizing:** The world is partitioned into \(256 \times 256\) meter grid sectors.
* **Streaming Ring:**
  - Inner Ring (Radius 1 sector): Fully loaded geometry, active physics colliders, high-LOD vegetation, active creature AI.
  - Middle Ring (Radius 2 sectors): Medium LOD, visual meshes only, simplified collision proxies.
  - Outer Ring (Radius 3+ sectors): Low-poly imposter meshes, baked heightmaps, no physics.
* **Memory Lifecycle:** When a sector exits the active radius, its geometry buffers, materials, and textures are explicitly disposed of (`geometry.dispose()`, `material.dispose()`) to guarantee zero memory leaks.

### 3.7 UI & HUD Subsystem (`src/ui/`)
* **Diegetic HUD:** Most gameplay information is displayed directly on the Aperture device (stored energy glow, active wavelength glyph, alignment indicators).
* **DOM / Canvas Overlay:** Lightweight HTML5/CSS overlay for menus, settings, subtitle text, and accessibility prompts. Zero heavy UI frameworks in hot rendering loops.

### 3.8 Save & Persistence Subsystem (`src/save/`)
* **Database:** IndexedDB wrapped with a clean async interface.
* **Serialization Schema:**
  ```typescript
  interface TyndallSaveFile {
    version: string;
    timestamp: number;
    player: {
      position: [number, number, number];
      rotation: [number, number, number];
      unlockedAbilities: string[];
      activeAbility: string;
      energyLevel: number;
    };
    world: {
      currentBiome: string;
      currentRegion: string;
      solvedPuzzleIds: string[];
      activatedMonuments: string[];
      worldFlags: Record<string, boolean>;
    };
    stats: {
      playtimeSeconds: number;
      opticalDiscoveries: number;
    };
  }
  ```

---

## 4. PROPOSED REPOSITORY DIRECTORY LAYOUT

```
tyndall/
├── docs/
│   ├── ai-prompts/                 # Canonical prompt files
│   ├── PROJECT_MASTER_SPECIFICATION.md
│   ├── PROJECT_DOCUMENT_INDEX.md
│   ├── SPECIFICATION_CONFLICTS.md
│   ├── REPOSITORY_AUDIT.md
│   ├── TECHNICAL_ARCHITECTURE.md
│   ├── PRODUCTION_ROADMAP.md
│   ├── PHASE_TRACKER.md
│   ├── ASSET_PRODUCTION_TRACKER.md
│   └── QA_TRACKER.md
├── public/
│   ├── assets/
│   │   ├── audio/
│   │   ├── textures/
│   │   └── models/
│   └── favicon.ico
├── src/
│   ├── core/                       # Game bootstrap, loop, events, time
│   │   ├── Game.ts
│   │   ├── GameLoop.ts
│   │   ├── SceneManager.ts
│   │   ├── EventBus.ts
│   │   └── Time.ts
│   ├── engine/
│   │   ├── rendering/              # WebGPU/WebGL setup, shaders, postprocess
│   │   ├── physics/                # Rapier character & rigid body physics
│   │   ├── audio/                  # Web Audio API spatial sound
│   │   └── input/                  # PointerLock & keyboard/gamepad
│   ├── gameplay/
│   │   ├── player/                 # First-person controller & hands
│   │   ├── aperture/               # Optical device model & 12 abilities
│   │   ├── optical/                # Beam simulation, components & graph
│   │   ├── puzzles/                # Puzzle definitions & state machines
│   │   └── creatures/              # AI behavior trees & Light Eater
│   ├── world/                      # Open-world streaming, terrain, weather
│   │   ├── WorldManager.ts
│   │   ├── WorldStreamer.ts
│   │   ├── Sector.ts
│   │   ├── WeatherManager.ts
│   │   └── DayNightCycle.ts
│   ├── ui/                         # Title lobby, HUD, settings, debug
│   │   ├── TitleScreen.ts
│   │   ├── HUD.ts
│   │   ├── SettingsMenu.ts
│   │   └── DebugOverlay.ts
│   ├── save/                       # IndexedDB save & progression
│   │   ├── SaveManager.ts
│   │   └── Migration.ts
│   └── main.ts                     # Application entry point
├── tests/
│   ├── unit/                       # Unit tests (optical sim, math, save)
│   └── integration/                # Integration tests (loop, engine bootstrap)
├── index.html                      # Canvas container & DOM root
├── package.json                    # Dependencies & scripts
├── tsconfig.json                   # Strict TypeScript compiler configuration
├── vite.config.ts                  # Vite build tool configuration
└── README.md                       # Project overview & quickstart
```

---

## 5. DEPENDENCY SPECIFICATION (FOR PHASE 01)

| Package | Recommended Version | Purpose |
|:---|:---|:---|
| `three` | `^0.174.0` | 3D Engine with latest WebGPU & TSL support |
| `@types/three` | `^0.174.0` | TypeScript definitions for Three.js |
| `@dimforge/rapier3d-compat` | `^0.14.0` | WebAssembly fast 3D physics engine |
| `vite` | `^6.2.0` | Ultra-fast development server & bundler |
| `typescript` | `^5.7.0` | Strict static typing |
| `vitest` | `^3.0.0` | High-speed unit testing framework |

---

## 6. VERIFICATION & QUALITY GATES

* **Zero-Error Compile:** `tsc --noEmit` must pass with zero errors in strict mode.
* **Deterministic Simulation:** Automated Vitest suites will verify that 100 random beam arrangements terminate within 16 iterations and never throw memory exceptions.
* **Browser Testability:** Headless and live browser execution in Google Chrome and Microsoft Edge must launch and render without unhandled console errors.
