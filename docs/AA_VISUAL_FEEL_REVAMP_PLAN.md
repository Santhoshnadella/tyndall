# TYNDALL — AA VISUAL, RENDERING & GAMEPLAY FEEL REVAMP PLAN

**Target Quality Bar:** Modern AA First-Person Adventure (*The Witness* / *Firewatch* / *Subnautica* / *Control* optical clarity & lighting)  
**Platform:** Three.js (WebGPU + WebGL 2 Fallback), Rapier 3D WASM, TypeScript, Vite  
**Baseline:** 30 test suites (112/112 unit tests passing), clean `tsc --noEmit` & `vite build`

---

## 1. Strategic Objective

Transform **TYNDALL** from primitive-block procedural geometry and flat lighting into a cohesive, atmospheric, silky-smooth AA-grade 3D experience by overhauling six pillars:

1. **World Hygiene & Scene Isolation** — Eliminate overlapping test scenes at `(0,0,0)` and unify the playable world.
2. **Physical Sky, IBL Reflections & Cascaded/Following Shadows** — Replace flat ambient lighting with `Sky` + `PMREMGenerator` environment lighting and crisp player-following shadows.
3. **Cinematic Post-Processing Pipeline** — Add Unreal Bloom, Screen-Space Ambient Occlusion (GTAO/SSAO), ACES Filmic color grading, Vignette, and SMAA/TAA antialiasing.
4. **Organic Sculpted Terrain, Procedural PBR Textures & Biome Aesthetics** — Replace flat boxes and grid textures with FBM/Simplex noise terrain, height/slope vertex blending, normal/roughness maps, sculpted foliage/trees, and custom water shaders.
5. **AAA First-Person Camera, Locomotion & Viewmodel Feel** — Exponentially damped mouse look, acceleration/deceleration momentum, sprint FOV kick, landing spring, strafe roll, and detailed Aperture viewmodel polish.
6. **AA HUD, Menus, Audio Feedback & Performance Scaling** — Glassmorphic minimal HUD, interactive pause/graphics settings menu, dynamic crosshair/hitmarkers, and quality tier scaling (Low -> Ultra).

---

## 2. Phased Execution Roadmap

### REVAMP-01: World Hygiene, Scene Isolation & Spawn Polish
- **Problem:** `Game.ts` currently spawns `CalibrationScene`, `TraversalEnvironment`, `OpticalPuzzleSanctuary`, `FirstDawnVerticalSlice`, `VeilForestEnvironment`, and `VeilForestExpansion` all overlapping around `(0, 0, 0)`.
- **Changes:**
  - Add a clean `GameMode` / `WorldMode` configuration (`CAMPAIGN` vs `SANDBOX_TEST`) in `Game.ts` so `CalibrationScene`, `TraversalEnvironment`, and `OpticalPuzzleSanctuary` are only loaded when explicitly requested (e.g. `?mode=test`), never cluttering the main Veil Forest spawn.
  - Align `VeilForestEnvironment`, `FirstDawnVerticalSlice`, and `VeilForestExpansion` coordinates so every landmark, bridge, river, and dais sits cleanly with zero Z-fighting or overlapping meshes.
  - Add a smooth initial loading/title overlay (`Click to Awaken`) so the player enters seamlessly.
- **Verification:** Boot in browser, inspect `(0,0,0)` spawn area, confirm zero overlapping test geometry, 112+ tests passing.

### REVAMP-02: Physical Sky, HDRI IBL & Player-Following Shadows
- **Problem:** Flat `AmbientLight`, no `scene.environment` IBL reflections, and a fixed 50m shadow box at `(0,0,0)` that cuts off shadows as soon as you walk away.
- **Changes:**
  - Integrate Three.js `Sky` shader (`three/addons/objects/Sky.js`) with physically-based Rayleigh/Mie scattering synced to `VolumetricAtmosphere.timeOfDay`.
  - Generate a live/periodic **PMREM Environment Map** (`THREE.PMREMGenerator`) from the sky dome and assign it to `scene.environment` so every metallic, glass, crystal, water, and stone surface reflects the actual sky and horizon.
  - Upgrade `DirectionalLight` shadow frustum in `VolumetricAtmosphere.ts` to **follow the player's world position** with texel-snapping (`shadowSize / mapSize`) to eliminate shadow swimming, or upgrade to Cascaded Shadow Maps (`CSM`) for 200m+ crisp shadows.
  - Replace hardcoded `ConeGeometry` godray cones with soft, radial-faded volumetric light shafts + Fresnel depth attenuation so they never show hard polygon edges.
- **Verification:** Walk 100m+ across realms and verify crisp shadows follow the player, PBR metals/crystals show sky reflections, 0 shadow-acne or clipping.

### REVAMP-03: Cinematic Post-Processing Pipeline
- **Problem:** Raw un-graded render output with jagged edges, no bloom on lasers/crystals, and no contact shadows in corners.
- **Changes:**
  - Create `src/engine/rendering/PostProcessingPipeline.ts` supporting `EffectComposer` (WebGL 2 path) and `PostProcessing` (WebGPU path) cleanly abstracted behind `Game.onRender`.
  - Add passes:
    1. `RenderPass`
    2. `N8AOPass` / `GTAOPass` (soft contact shadows in crevices, under trees, and around ruins)
    3. `UnrealBloomPass` (subtle thresholded bloom for Aperture lasers, crystals, and emissive runes)
    4. `SMAAPass` / `OutputPass` (ACES Filmic tone mapping + crisp edge antialiasing)
  - Connect to `QualityProfileManager` (`LOW` disables AO/Bloom for 60 FPS on iGPUs; `MEDIUM` enables Bloom + SMAA; `HIGH`/`ULTRA` enables full GTAO + Bloom + SMAA).
- **Verification:** Visual check of glowing Aperture beams, soft corner AO, zero jagged edges, and frame-time profiling across Quality Profiles.

### REVAMP-04: Organic Terrain, Procedural PBR Textures & Foliage/Water Overhaul
- **Problem:** Flat `BoxGeometry` ground planes, `createProceduralGridTexture` used on tree bark, and `Cylinder`+`Cone` trees.
- **Changes:**
  - Build `src/engine/assets/ProceduralPBRGenerator.ts` generating tileable 512x512 / 1024x1024 **Albedo + Normal + Roughness + AO** `CanvasTexture` sets for:
    - Mossy Forest Bark, Ancient Carved Stone, Specular Desert Salt, Submerged Basalt, Volcanic Obsidian, Celestial Marble.
  - Build `src/world/terrain/SculptedTerrain.ts` using multi-octave 2D Simplex/Perlin FBM noise with **height-field Rapier collider** (`RAPIER.ColliderDesc.heightfield`) and vertex-color blending (moss/dirt/stone/sand by slope & altitude).
  - Upgrade `VeilForestEnvironment` & Realm Expansions:
    - Multi-segment curved/tapered tree trunks with buttress roots and layered organic canopy clusters.
    - Instanced swaying grass blades & ferns with custom wind vertex sway.
    - Upgrade `WaterSystem.ts` with multi-wave Gerstner/sine normal perturbation, Fresnel sky reflection, and shoreline foam tinting.
  - Add `GLTFLoader` + `DRACOLoader` support in `AssetLoader.ts` so external `.glb` hero assets can be dropped into `public/assets/models/` seamlessly.
- **Verification:** Walk/sprint across sculpted heightfield terrain with Rapier physics, verify PBR normal maps catch sunlight, verify swaying grass and reflective water.

### REVAMP-05: GTA V / AA Camera, Locomotion & Aperture Feel
- **Problem:** Raw mouse delta jitter, instant velocity snapping, static FOV, and stiff viewmodel.
- **Changes:**
  - Upgrade `FirstPersonController.ts`:
    - **Exponential Mouse Smoothing:** Frame-rate independent damping (`1 - exp(-smoothness * dt)`) on yaw/pitch.
    - **Locomotion Momentum:** Smooth ground acceleration & deceleration curves, air control damping, and Coyote Time + Jump Buffering.
    - **Dynamic Camera Rig:** Smooth Sprint FOV kick (`75° -> 84°`), subtle strafe roll tilt (`±1.2°`), landing impact camera spring, and natural figure-8 head-bob.
  - Upgrade `ViewmodelHands.ts` & `ApertureDevice.ts`:
    - Add spring-damped weapon/tool sway, recoil kickback when firing the optical beam, pulsing core crystal light (`PointLight` illuminating nearby walls!), and muzzle/impact particle sparks.
- **Verification:** Playtest mouse look, sprinting, jumping, crouching, and firing the Aperture beam against surfaces; verify zero stutter and responsive feel.

### REVAMP-06: AA HUD, Settings Menu & Final Polish Pass
- **Problem:** Minimal debug overlay and raw text subtitles; no in-game graphics/sensitivity/audio menu.
- **Changes:**
  - Build a sleek, translucent glassmorphic **Pause & Settings Menu** (`[Esc]`):
    - Graphics Quality (`LOW`, `MEDIUM`, `HIGH`, `ULTRA`), FOV slider, Mouse Sensitivity slider, Colorblind mode, Audio Volume, and Realm Fast-Travel / Chapter Select for testing all 5 Realms.
  - Upgrade `CrosshairHUD.ts` with dynamic context-sensitive reticle (expands on sprint, highlights on interactable targets with `[E] Press to Interact` prompt, Aperture energy arc).
  - Final performance & memory audit (60 FPS target at 1080p Medium/High, full `dispose()` verification, full `pnpm test` + `pnpm run build` pass).

---

## 3. Governance & Safety
- Every phase preserves all existing 112+ unit tests and adds targeted tests for new subsystems.
- Executed one phase at a time with browser runtime verification between phases.
