# TYNDALL — AAA GRAPHICS PROGRAMMING & FULL PROGRESSION MASTER PLAN

**Role Perspective:** Principal Graphics Programmer & Gameplay Systems Architect  
**Target Fidelity:** Modern AAA Open-World Polish (Crisp TAA/SMAA edges, Cascaded Shadows, Triplanar PBR Terrain, Volumetric Lighting, Physical Reflections, Locked 60 FPS)  
**Target Compatibility:** 100% Browser-Agnostic (Chrome, Edge, Firefox, Safari) via WebGPU + WebGL 2 Dual-Path  

---

## PART I — GRAPHICS PROGRAMMING ARCHITECTURE (HOW TO REACH AAA / GTA V FIDELITY IN-BROWSER)

To look like a modern AAA title rather than a WebGL tech demo, **five specific rendering bottlenecks** must be solved at the shader and asset pipeline level:

### 1. Browser-Agnostic GPU Asset Pipeline (VRAM & Bandwidth)
Raw PNG/JPG textures decompress into huge uncompressed RGBA8 buffers in GPU memory (a single 2K PNG set = 64 MB VRAM), causing browser tab crashes and frame hitches.
- **KTX2 / Basis Universal (`KTX2Loader`):** Transcode textures on-the-fly to native GPU formats (`BC7` on Desktop, `ASTC` on Mobile/Apple Silicon, `ETC2` fallback). Cuts VRAM by **4–6×** and eliminates texture upload stutter.
- **Draco + Meshopt `.glb` Streaming (`GLTFLoader` + `DRACOLoader` + `MeshoptDecoder`):** Compress sculpted 3D ruins, gnarled trees, statues, and the Aperture rig by **80–90%**.
- **Texture Atlasing & `InstancedMesh`:** Batch all foliage, rocks, and architectural pillars into instanced draw calls so total scene draw calls stay **< 150 per frame**.

### 2. Cascaded Shadow Maps (CSM) & Contact Shadows
A single directional shadow map stretched over 100m has blurry, pixelated shadows up close. GTA V uses **Cascaded Shadow Maps (CSM)**:
- **4 Shadow Cascades:**
  - Cascade 0 (`0m – 12m`): Razor-sharp blade-of-grass & weapon shadows.
  - Cascade 1 (`12m – 36m`): Crisp building & tree shadows.
  - Cascade 2 (`36m – 95m`): Midground landscape shadows.
  - Cascade 3 (`95m – 240m`): Distant mountain & monolith shadows.
- **Texel Snapping + `GTAOPass`:** Snap each cascade to world-space texel increments to eliminate shadow-edge crawling, paired with **Ground-Truth Ambient Occlusion (GTAO)** for soft contact shadows under rocks, roots, and walls.

### 3. Triplanar Multi-Layer Terrain & Distance-Dithered Foliage
Flat boxes and stretched UV cliffs immediately break immersion.
- **Triplanar / Slope-Blended Terrain Shader:** Blend 4 PBR material layers (Lush Moss, Forest Soil, Wet Riverbank Rock, Cliff Granite) dynamically using world-space slope (`dot(worldNormal, UP)`) and FBM height noise. Steep cliffs automatically use triplanar projection so textures **never stretch**.
- **GPU-Instanced Swaying Grass & Leaf Cards:** Render **10,000+ grass blades** in a single `InstancedMesh` with a custom vertex shader (`sin(time + worldPos) * heightMask`) and **screen-door dithering** at distance so foliage fades seamlessly with zero pop-in.

### 4. Screen-Space Reflections (SSR), Physical Water & Volumetric Scattering
- **SSR / Planar Reflections:** Essential for *The Mirror Sea* (Glass Desert salt flats), *The Veil Forest* river, and *The Drowned City* wet basalt.
- **Physical Water Shader:** Depth-based water absorption (clear shallow edges -> deep emerald-teal center), animated dual-scroll normal maps, shoreline foam (`depthBuffer - fragDepth`), and Fresnel sky reflections.
- **Screen-Space Volumetric Light Shafts (True Godrays):** Replace geometry cones with a half-resolution radial sun-occlusion pass (or raymarched depth-aware volumetric fog) so tree trunks and ruins cast real light shafts through mist.

### 5. Temporal Anti-Aliasing (TAA) & AgX / ACES Color Pipeline
- **Why GTA V Looks "Silky":** Shimmering pixels on grass, thin wires, and distant edges ruin realism. Adding **TAA (Temporal Anti-Aliasing)** or **SMAA + Mipmap Biasing** eliminates subpixel shimmer.
- **Color Pipeline:** Linear HDR render target (`HalfFloatType`) -> Tight-threshold **Unreal Bloom** -> **AgX / ACES Filmic Tone Mapping** -> Subtle **Vignette & Lens Dirt** on bright laser impacts.

---

## PART II — GAMEPLAY PROGRESSION ARCHITECTURE (FULL CAMPAIGN LOOP)

Visuals hook the player in 5 seconds; **deep progression** keeps them playing for hours:

### 1. All 12 Optical Abilities Wired to Live Mechanics (`[1]`–`[0]` Hotbar)
- **Interactive Ability Hotbar HUD:** Bottom-center 12-slot bar showing unlocked abilities, active selection, and Aperture energy bar.
- **Real Physical Effects:**
  - `[1] LUMEN_SIGHT (F)`: Reveals hidden runes, invisible paths, and Light Eater weak spots.
  - `[2] BEAM_CONTROL (RMB+LMB)`: Fires coherent beam and locks onto mirrors.
  - `[3] PRISM_SPLIT`: Splits beam into RGB/UV triple rays on command.
  - `[4] SPECTRUM_SHIFT`: Cycles Aperture wavelength (`WHITE` -> `RED` -> `BLUE` -> `UV`) to power color-locked receivers across all 5 realms.
  - `[5] PHOTONIC_BRIDGE`: Solidifies light bridges across gaps between pylons.
  - `[6] SHADOW_PASSAGE`: Phases through dark barriers & stuns Light Eaters.

### 2. Realm-to-Realm Portal Progression & Discovery
- **Sealed Realm Gateways:** Each realm's climax (`E03`, `E06`, `E09`, `E12`) houses a monumental **Portal Gate** linked to `RegionalPuzzleNetwork`.
- **Earned Traversal:** Solving a realm's optical puzzle ignites its portal, seamlessly transitioning the player to the next realm, shifting `AudioManager` biome stems, and unlocking that realm in the Fast-Travel map.

### 3. Live 15-Mission Campaign & Interactive 3-Ending Sanctum
- **Mission Journal (`[J]`):** Track Act I–V (`M01`–`M15`), solved regional puzzles (`0/5`), and Memory Echoes.
- **Interactive Climax in E15 (*The Last Spectrum*):** Solving `PUZZLE_AETHER_SPECTRUM` spawns 3 physical resonance altars in the Apex Nexus (`[E] Harmonize — The Illumination`, `[E] Seal — The Preservation`, `[E] Ascend — The Transcendence`), triggering `MasterCampaignOrchestrator.triggerEnding()`.

### 4. Spatial Audio & Tactile Feedback
- Wire `FirstPersonController.onFootstep` to surface-aware footsteps (grass, stone, shallow water splash, obsidian crunch).
- Wire `OpticalMirror.onAngleChanged` and `OpticalReceiver` charging to harmonic Web Audio synth chimes and laser hums.

---

## PART III — PHASED EXECUTION PLAN (`AAA-01` to `AAA-05`)

| Phase | Scope | Key Deliverables | Performance Target |
|:---|:---|:---|:---|
| **AAA-01** | **CSM Shadows, TAA/SMAA & Triplanar Terrain** | 4-cascade `CSM` shadows, slope-blended triplanar PBR terrain across all 5 realms, 10,000+ vertex-wind instanced grass. | >= 60 FPS @ 1080p |
| **AAA-02** | **KTX2/Draco `.glb` Pipeline & Reflections** | `KTX2Loader` + `MeshoptDecoder`, SSR/Planar water & salt-flat reflections, depth-based shoreline water foam. | < 450 MB VRAM |
| **AAA-03** | **All 12 Abilities & Ability Hotbar HUD** | Live `SPECTRUM_SHIFT`, `PRISM_SPLIT`, `PHOTONIC_BRIDGE`, `SHADOW_PASSAGE`, bottom-center hotbar & unlock toasts. | < 150 draw calls |
| **AAA-04** | **Realm Portals, 15 Missions & 3-Ending Altars** | Physical portals linking Realms 01->05, `[J]` Mission Journal, interactive E15 Ending Altars. | 0 memory leaks |
| **AAA-05** | **Spatial Audio & Final Cross-Browser QA** | Surface-aware footsteps, laser/mirror SFX, Chrome/Edge/Firefox/Safari WebGPU+WebGL2 verification. | 60 FPS locked |
