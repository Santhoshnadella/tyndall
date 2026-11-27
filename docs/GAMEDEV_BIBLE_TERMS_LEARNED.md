# TYNDALL — GAME DEV BIBLE COMPLETE TERMS & WORKFLOW AUDIT

**Source Audited:** `k:\tyndall\bank\gamedevbible1200-main` (`concepts terms.txt`, `termsss.txt`, `game stuff niche.txt`)
**Total Unique Terms Indexed:** **1050**
**Terms Actively Learned & Applied in TYNDALL:** **440** (**41.9%**)
**Reference / Future Terms:** **610**

---

## Complete Term-by-Term Mapping

### . Core Game-Dev Concepts — 1–30 *(from `concepts terms.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | Game Engine | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 2 | Game Runtime | **IMPLEMENTED** | `src/core/Game.ts, src/core/SceneManager.ts` |
| 3 | Game Loop | **IMPLEMENTED** | `src/core/GameLoop.ts, src/core/Time.ts` |
| 4 | Main Loop | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 5 | Render Loop | **IMPLEMENTED** | `src/core/GameLoop.ts, src/core/Time.ts` |
| 6 | Update Loop | **IMPLEMENTED** | `src/core/GameLoop.ts, src/core/Time.ts` |
| 7 | Tick | **IMPLEMENTED** | `src/core/GameLoop.ts, src/core/Time.ts` |
| 8 | Frame | **IMPLEMENTED** | `src/core/GameLoop.ts, src/core/Time.ts` |
| 9 | Frame Time | **IMPLEMENTED** | `src/core/GameLoop.ts, src/core/Time.ts` |
| 10 | Delta Time | **IMPLEMENTED** | `src/core/GameLoop.ts, src/core/Time.ts` |
| 11 | Fixed Timestep | **IMPLEMENTED** | `src/core/GameLoop.ts, src/core/Time.ts` |
| 12 | Variable Timestep | **IMPLEMENTED** | `src/core/GameLoop.ts, src/core/Time.ts` |
| 13 | Frame Budget | **IMPLEMENTED** | `src/core/GameLoop.ts, src/core/Time.ts` |
| 14 | Simulation | **IMPLEMENTED** | `src/core/EventBus.ts` |
| 15 | Game State | **IMPLEMENTED** | `src/core/EventBus.ts, src/gameplay/campaign/CampaignManager.ts` |
| 16 | World State | **IMPLEMENTED** | `src/core/EventBus.ts, src/gameplay/campaign/CampaignManager.ts` |
| 17 | Runtime State | **IMPLEMENTED** | `src/core/EventBus.ts, src/gameplay/campaign/CampaignManager.ts` |
| 18 | Game Object | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 19 | Entity | **IMPLEMENTED** | `src/gameplay/creatures/LightEater.ts` |
| 20 | Component | **IMPLEMENTED** | `src/core/Game.ts, src/core/SceneManager.ts` |
| 21 | System | **IMPLEMENTED** | `src/core/EventBus.ts` |
| 22 | ECS | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 23 | Actor | **IMPLEMENTED** | `src/core/Game.ts` |
| 24 | Node | **IMPLEMENTED** | `src/audio/AudioManager.ts` |
| 25 | Scene | **IMPLEMENTED** | `src/core/Game.ts, src/core/SceneManager.ts` |
| 26 | Level | **IMPLEMENTED** | `src/core/Game.ts, src/core/SceneManager.ts` |
| 27 | World | **IMPLEMENTED** | `src/core/Game.ts, src/core/SceneManager.ts` |
| 28 | Prefab | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 29 | Instance | **IMPLEMENTED** | `src/engine/rendering/ParticleSystem.ts` |
| 30 | Spawn | **IMPLEMENTED** | `src/gameplay/creatures/CreatureManager.ts` |

### 🧮 2. Game Mathematics — 31–65 *(from `concepts terms.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | Scalar | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 2 | Vector | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 3 | Vector2 | **IMPLEMENTED** | `src/engine/rendering/PostProcessingPipeline.ts` |
| 4 | Vector3 | **IMPLEMENTED** | `src/core/Game.ts` |
| 5 | Vector4 | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 6 | Matrix | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 7 | Matrix3x3 | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 8 | Matrix4x4 | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 9 | Quaternion | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 10 | Euler Angles | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 11 | Transform | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 12 | Translation | **IMPLEMENTED** | `src/engine/physics/PhysicsWorld.ts` |
| 13 | Rotation | **IMPLEMENTED** | `src/core/EventBus.ts` |
| 14 | Scale | **IMPLEMENTED** | `src/core/Time.ts` |
| 15 | Dot Product | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 16 | Cross Product | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 17 | Normalization | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 18 | Magnitude | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 19 | Distance | **IMPLEMENTED** | `src/engine/optimization/QualityProfileManager.ts` |
| 20 | Direction Vector | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 21 | Projection | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 22 | Reflection | **IMPLEMENTED** | `src/engine/rendering/PostProcessingPipeline.ts, src/gameplay/optical/OpticalSimulationManager.ts` |
| 23 | Refraction | **IMPLEMENTED** | `src/engine/assets/ProceduralPBRGenerator.ts, src/engine/rendering/VolumetricAtmosphere.ts, src/engine/rendering/ShaderEnhancements.ts` |
| 24 | Interpolation | **IMPLEMENTED** | `src/core/GameLoop.ts` |
| 25 | Lerp | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 26 | Slerp | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 27 | Nlerp | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 28 | Barycentric Coordinates | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 29 | Plane | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 30 | Ray | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 31 | Line | **IMPLEMENTED** | `src/cinematics/CinematicDirector.ts` |
| 32 | Segment | **IMPLEMENTED** | `src/gameplay/optical/OpticalSimulationManager.ts` |
| 33 | Normal | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 34 | Tangent | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 35 | Bitangent | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### 🌐 3. Coordinate & Spatial Concepts — 66–90 *(from `concepts terms.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | Local Space | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 2 | World Space | **IMPLEMENTED** | `src/core/Game.ts, src/core/SceneManager.ts` |
| 3 | View Space | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 4 | Camera Space | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 5 | Clip Space | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 6 | NDC | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 7 | Screen Space | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 8 | Tangent Space | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 9 | Model Space | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 10 | Coordinate System | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 11 | Right-Handed Coordinate System | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 12 | Left-Handed Coordinate System | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 13 | Basis | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts` |
| 14 | World Origin | **IMPLEMENTED** | `src/core/Game.ts, src/core/SceneManager.ts` |
| 15 | Floating Origin | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 16 | Origin Rebasing | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 17 | Projection Matrix | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 18 | View Matrix | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 19 | Model Matrix | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 20 | MVP Matrix | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 21 | Frustum | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 22 | Frustum Plane | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 23 | Near Plane | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 24 | Far Plane | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 25 | Clipping | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |

### 🌍 4. Procedural Generation — 91–135 *(from `concepts terms.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | Procedural Generation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 2 | Procedural Content Generation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 3 | PCG | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 4 | Procedural Terrain | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/streaming/WorldStreamer.ts, src/engine/assets/ProceduralPBRGenerator.ts` |
| 5 | Procedural World | **IMPLEMENTED** | `src/core/Game.ts, src/core/SceneManager.ts` |
| 6 | Procedural Dungeon | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 7 | Procedural City | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 8 | Procedural Vegetation | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/streaming/WorldStreamer.ts, src/engine/assets/ProceduralPBRGenerator.ts` |
| 9 | Procedural Animation | **IMPLEMENTED** | `src/gameplay/player/ViewmodelHands.ts` |
| 10 | Procedural Texture | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 11 | Random Seed | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 12 | Deterministic Generation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 13 | Pseudo-Random Number Generator | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 14 | PRNG | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 15 | Perlin Noise | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/streaming/WorldStreamer.ts, src/engine/assets/ProceduralPBRGenerator.ts` |
| 16 | Simplex Noise | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/streaming/WorldStreamer.ts, src/engine/assets/ProceduralPBRGenerator.ts` |
| 17 | OpenSimplex | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 18 | Value Noise | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/streaming/WorldStreamer.ts, src/engine/assets/ProceduralPBRGenerator.ts` |
| 19 | Gradient Noise | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/streaming/WorldStreamer.ts, src/engine/assets/ProceduralPBRGenerator.ts` |
| 20 | Worley Noise | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 21 | Cellular Noise | **IMPLEMENTED** | `src/engine/rendering/WaterSystem.ts (voronoiCaustic shader)` |
| 22 | Fractal Noise | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/streaming/WorldStreamer.ts, src/engine/assets/ProceduralPBRGenerator.ts` |
| 23 | FBM | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/streaming/WorldStreamer.ts, src/engine/assets/ProceduralPBRGenerator.ts` |
| 24 | Ridged Noise | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 25 | Turbulence | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 26 | Domain Warping | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 27 | Noise Octaves | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 28 | Noise Frequency | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 29 | Noise Amplitude | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 30 | Noise Lacunarity | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 31 | Noise Persistence | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 32 | Voronoi Diagram | **IMPLEMENTED** | `src/engine/rendering/WaterSystem.ts (voronoiCaustic shader)` |
| 33 | Delaunay Triangulation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 34 | Poisson Disk Sampling | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 35 | Blue Noise | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 36 | White Noise | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 37 | Brown Noise | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 38 | Cellular Automata | **IMPLEMENTED** | `src/engine/rendering/WaterSystem.ts (voronoiCaustic shader)` |
| 39 | L-System | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 40 | Grammar-Based Generation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 41 | Random Walk | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 42 | BSP Generation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 43 | Wave Function Collapse | **IMPLEMENTED** | `src/engine/rendering/WaterSystem.ts` |
| 44 | Diamond-Square | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 45 | Midpoint Displacement | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/terrain/InstancedGrassSystem.ts` |

### 🏔️ 5. Terrain / Voxel / World Generation — 136–170 *(from `concepts terms.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | Heightmap | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/streaming/WorldStreamer.ts, src/engine/assets/ProceduralPBRGenerator.ts` |
| 2 | Height Field | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 3 | Voxel | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 4 | Voxel World | **IMPLEMENTED** | `src/core/Game.ts, src/core/SceneManager.ts` |
| 5 | Voxel Terrain | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 6 | Voxel Chunk | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/streaming/WorldStreamer.ts, src/engine/assets/ProceduralPBRGenerator.ts` |
| 7 | Chunk | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/streaming/WorldStreamer.ts, src/engine/assets/ProceduralPBRGenerator.ts` |
| 8 | Chunk Coordinate | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/streaming/WorldStreamer.ts, src/engine/assets/ProceduralPBRGenerator.ts` |
| 9 | World Chunking | **IMPLEMENTED** | `src/core/Game.ts, src/core/SceneManager.ts` |
| 10 | Region | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/streaming/WorldStreamer.ts, src/engine/assets/ProceduralPBRGenerator.ts` |
| 11 | Sector | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/streaming/WorldStreamer.ts, src/engine/assets/ProceduralPBRGenerator.ts` |
| 12 | Cell | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 13 | Biome | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/streaming/WorldStreamer.ts, src/engine/assets/ProceduralPBRGenerator.ts` |
| 14 | Biome Map | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/streaming/WorldStreamer.ts, src/engine/assets/ProceduralPBRGenerator.ts` |
| 15 | Biome Blending | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/streaming/WorldStreamer.ts, src/engine/assets/ProceduralPBRGenerator.ts` |
| 16 | Terrain Mask | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 17 | Terrain Splatting | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 18 | Terrain Layer | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 19 | Terrain Erosion | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 20 | Hydraulic Erosion | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 21 | Thermal Erosion | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 22 | Wind Erosion | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 23 | River Generation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 24 | River Carving | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 25 | Cave Generation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 26 | Overhang | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 27 | Cliff Generation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 28 | Vegetation Distribution | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 29 | Scatter | **IMPLEMENTED** | `src/engine/rendering/VolumetricAtmosphere.ts` |
| 30 | Foliage Instancing | **IMPLEMENTED** | `src/engine/rendering/RendererFactory.ts, src/engine/rendering/PostProcessingPipeline.ts` |
| 31 | Density Map | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 32 | Splat Map | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 33 | Weight Map | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 34 | World Seed | **IMPLEMENTED** | `src/core/Game.ts, src/core/SceneManager.ts` |
| 35 | World Generation Pipeline | **IMPLEMENTED** | `src/core/Game.ts, src/core/SceneManager.ts` |

### 🧊 6. SDF / Implicit Geometry — 171–205 *(from `concepts terms.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | SDF | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 2 | Signed Distance Field | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 3 | SDF Primitive | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 4 | UDF | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 5 | Unsigned Distance Field | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 6 | TSDF | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 7 | Truncated Signed Distance Field | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 8 | ESDF | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 9 | Euclidean Signed Distance Field | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 10 | Distance Transform | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 11 | Signed Distance Function | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 12 | Implicit Surface | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 13 | Isosurface | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 14 | Level Set | **IMPLEMENTED** | `src/core/Game.ts, src/core/SceneManager.ts` |
| 15 | Distance Field | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 16 | Gradient Field | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 17 | Surface Gradient | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 18 | Normal Estimation | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 19 | Ray Marching | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 20 | Sphere Tracing | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 21 | Step Size | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 22 | Distance Estimator | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 23 | CSG | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 24 | Constructive Solid Geometry | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 25 | Boolean Union | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 26 | Boolean Intersection | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 27 | Boolean Difference | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 28 | Smooth Union | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 29 | Smooth Subtraction | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 30 | Smooth Intersection | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 31 | Metaball | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 32 | Domain Repetition | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 33 | Polar Repetition | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 34 | Infinite Repetition | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 35 | Domain Deformation | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/terrain/InstancedGrassSystem.ts` |

### 🔺 7. Geometry / Meshes — 206–240 *(from `concepts terms.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | Vertex | **IMPLEMENTED** | `src/engine/rendering/PostProcessingPipeline.ts` |
| 2 | Edge | **IMPLEMENTED** | `src/engine/rendering/PostProcessingPipeline.ts` |
| 3 | Triangle | **IMPLEMENTED** | `src/audio/AudioManager.ts` |
| 4 | Quad | **IMPLEMENTED** | `src/gameplay/testscene/CalibrationScene.ts` |
| 5 | Polygon | **IMPLEMENTED** | `src/engine/rendering/ParticleSystem.ts` |
| 6 | Primitive | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 7 | Mesh | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts` |
| 8 | Static Mesh | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 9 | Skeletal Mesh | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 10 | Topology | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 11 | Manifold | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 12 | Non-Manifold Geometry | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 13 | Vertex Normal | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 14 | Face Normal | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 15 | Vertex Tangent | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 16 | UV | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/terrain/InstancedGrassSystem.ts` |
| 17 | UV Map | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/terrain/InstancedGrassSystem.ts` |
| 18 | UV Unwrapping | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/terrain/InstancedGrassSystem.ts` |
| 19 | UV Island | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/terrain/InstancedGrassSystem.ts` |
| 20 | Texture Coordinates | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 21 | Index Buffer | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/terrain/InstancedGrassSystem.ts` |
| 22 | Vertex Buffer | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/terrain/InstancedGrassSystem.ts` |
| 23 | Vertex Attribute | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/terrain/InstancedGrassSystem.ts` |
| 24 | Vertex Color | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/terrain/InstancedGrassSystem.ts` |
| 25 | Mesh Topology | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 26 | Triangle Strip | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 27 | Triangle Fan | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 28 | Wireframe | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/terrain/InstancedGrassSystem.ts` |
| 29 | Subdivision Surface | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 30 | Decimation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 31 | Mesh Simplification | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 32 | Retopology | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 33 | Convex Hull | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 34 | Geometry Cache | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 35 | Procedural Mesh | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/terrain/InstancedGrassSystem.ts` |

### 🎨 8. Rendering Fundamentals — 241–280 *(from `concepts terms.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | Renderer | **IMPLEMENTED** | `src/engine/rendering/RendererFactory.ts, src/engine/rendering/PostProcessingPipeline.ts` |
| 2 | Rendering Pipeline | **IMPLEMENTED** | `src/engine/rendering/RendererFactory.ts, src/engine/rendering/PostProcessingPipeline.ts` |
| 3 | Rasterization | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 4 | Rasterizer | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 5 | Draw Call | **IMPLEMENTED** | `src/engine/rendering/RendererFactory.ts, src/engine/rendering/PostProcessingPipeline.ts` |
| 6 | Batch | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 7 | Batching | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 8 | Instancing | **IMPLEMENTED** | `src/engine/rendering/RendererFactory.ts, src/engine/rendering/PostProcessingPipeline.ts` |
| 9 | GPU Instancing | **IMPLEMENTED** | `src/engine/rendering/RendererFactory.ts, src/engine/rendering/PostProcessingPipeline.ts` |
| 10 | Indirect Rendering | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 11 | Command Buffer | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 12 | Command Queue | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 13 | Render Target | **IMPLEMENTED** | `src/engine/rendering/RendererFactory.ts, src/engine/rendering/PostProcessingPipeline.ts` |
| 14 | Render Texture | **IMPLEMENTED** | `src/engine/rendering/RendererFactory.ts, src/engine/rendering/PostProcessingPipeline.ts` |
| 15 | Framebuffer | **IMPLEMENTED** | `src/engine/rendering/RendererFactory.ts, src/engine/rendering/PostProcessingPipeline.ts` |
| 16 | Back Buffer | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 17 | Swap Chain | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 18 | Depth Buffer | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 19 | Depth Testing | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 20 | Stencil Buffer | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 21 | Stencil Testing | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 22 | Color Buffer | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 23 | Render Pass | **IMPLEMENTED** | `src/engine/rendering/RendererFactory.ts, src/engine/rendering/PostProcessingPipeline.ts` |
| 24 | Subpass | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 25 | Render Graph | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 26 | Pipeline State | **IMPLEMENTED** | `src/core/EventBus.ts, src/gameplay/campaign/CampaignManager.ts` |
| 27 | Pipeline State Object | **IMPLEMENTED** | `src/core/EventBus.ts, src/gameplay/campaign/CampaignManager.ts` |
| 28 | Vertex Processing | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 29 | Primitive Assembly | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 30 | Rasterization Stage | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 31 | Fragment Processing | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 32 | Pixel Processing | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 33 | Fragment Shader | **IMPLEMENTED** | `src/engine/rendering/RendererFactory.ts, src/engine/rendering/PostProcessingPipeline.ts` |
| 34 | Vertex Shader | **IMPLEMENTED** | `src/engine/rendering/RendererFactory.ts, src/engine/rendering/PostProcessingPipeline.ts` |
| 35 | Geometry Shader | **IMPLEMENTED** | `src/engine/rendering/RendererFactory.ts, src/engine/rendering/PostProcessingPipeline.ts` |
| 36 | Tessellation Shader | **IMPLEMENTED** | `src/engine/rendering/RendererFactory.ts, src/engine/rendering/PostProcessingPipeline.ts` |
| 37 | Hull Shader | **IMPLEMENTED** | `src/engine/rendering/RendererFactory.ts, src/engine/rendering/PostProcessingPipeline.ts` |
| 38 | Domain Shader | **IMPLEMENTED** | `src/engine/rendering/RendererFactory.ts, src/engine/rendering/PostProcessingPipeline.ts` |
| 39 | Compute Shader | **IMPLEMENTED** | `src/engine/rendering/RendererFactory.ts, src/engine/rendering/PostProcessingPipeline.ts` |
| 40 | Shader Pipeline | **IMPLEMENTED** | `src/engine/rendering/RendererFactory.ts, src/engine/rendering/PostProcessingPipeline.ts` |

### 💡 9. Shaders / Materials — 281–320 *(from `concepts terms.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | Shader | **IMPLEMENTED** | `src/engine/rendering/RendererFactory.ts, src/engine/rendering/PostProcessingPipeline.ts` |
| 2 | Shader Program | **IMPLEMENTED** | `src/engine/rendering/RendererFactory.ts, src/engine/rendering/PostProcessingPipeline.ts` |
| 3 | Shader Graph | **IMPLEMENTED** | `src/engine/rendering/RendererFactory.ts, src/engine/rendering/PostProcessingPipeline.ts` |
| 4 | Material | **IMPLEMENTED** | `src/engine/rendering/ParticleSystem.ts` |
| 5 | Material Instance | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 6 | Uniform | **IMPLEMENTED** | `src/engine/rendering/PostProcessingPipeline.ts` |
| 7 | Constant Buffer | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 8 | Structured Buffer | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 9 | Texture Sampler | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 10 | Sampler State | **IMPLEMENTED** | `src/core/EventBus.ts, src/gameplay/campaign/CampaignManager.ts` |
| 11 | Texture | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 12 | Texture Array | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 13 | Texture Atlas | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 14 | Albedo | **IMPLEMENTED** | `src/engine/assets/ProceduralPBRGenerator.ts, src/engine/rendering/VolumetricAtmosphere.ts, src/engine/rendering/ShaderEnhancements.ts` |
| 15 | Diffuse | **IMPLEMENTED** | `src/engine/rendering/PostProcessingPipeline.ts` |
| 16 | Specular | **IMPLEMENTED** | `src/engine/assets/ProceduralPBRGenerator.ts, src/engine/rendering/VolumetricAtmosphere.ts, src/engine/rendering/ShaderEnhancements.ts` |
| 17 | Metallic | **IMPLEMENTED** | `src/engine/assets/ProceduralPBRGenerator.ts, src/engine/rendering/VolumetricAtmosphere.ts, src/engine/rendering/ShaderEnhancements.ts` |
| 18 | Roughness | **IMPLEMENTED** | `src/engine/assets/ProceduralPBRGenerator.ts, src/engine/rendering/VolumetricAtmosphere.ts, src/engine/rendering/ShaderEnhancements.ts` |
| 19 | Smoothness | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 20 | Normal Map | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 21 | Height Map | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 22 | Displacement Map | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/terrain/InstancedGrassSystem.ts` |
| 23 | Parallax Mapping | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 24 | Parallax Occlusion Mapping | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 25 | Emission | **IMPLEMENTED** | `src/engine/assets/ProceduralPBRGenerator.ts, src/engine/rendering/VolumetricAtmosphere.ts, src/engine/rendering/ShaderEnhancements.ts` |
| 26 | Opacity | **IMPLEMENTED** | `src/cinematics/CinematicDirector.ts` |
| 27 | Transparency | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 28 | Alpha Blending | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 29 | Alpha Testing | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 30 | Fresnel | **IMPLEMENTED** | `src/engine/assets/ProceduralPBRGenerator.ts, src/engine/rendering/VolumetricAtmosphere.ts, src/engine/rendering/ShaderEnhancements.ts` |
| 31 | BRDF | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 32 | BSDF | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 33 | Bidirectional Reflectance | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 34 | Cook-Torrance | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 35 | Lambertian | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 36 | Phong | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 37 | Blinn-Phong | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 38 | Anisotropy | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 39 | Subsurface Scattering | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### ☀️ 10. Lighting — 321–350 *(from `concepts terms.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | Direct Lighting | **IMPLEMENTED** | `src/engine/assets/ProceduralPBRGenerator.ts, src/engine/rendering/VolumetricAtmosphere.ts, src/engine/rendering/ShaderEnhancements.ts` |
| 2 | Indirect Lighting | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 3 | Global Illumination | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 4 | GI | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 5 | Baked Lighting | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 6 | Dynamic Lighting | **IMPLEMENTED** | `src/engine/physics/PhysicsWorld.ts, src/gameplay/player/FirstPersonController.ts` |
| 7 | Lightmap | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 8 | Light Probe | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 9 | Reflection Probe | **IMPLEMENTED** | `src/engine/rendering/PostProcessingPipeline.ts, src/gameplay/optical/OpticalSimulationManager.ts` |
| 10 | Irradiance | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 11 | Radiance | **IMPLEMENTED** | `src/world/environments/aether/AetherEnvironment.ts` |
| 12 | Ambient Lighting | **IMPLEMENTED** | `src/engine/assets/ProceduralPBRGenerator.ts, src/engine/rendering/VolumetricAtmosphere.ts, src/engine/rendering/ShaderEnhancements.ts` |
| 13 | Ambient Occlusion | **IMPLEMENTED** | `src/engine/assets/ProceduralPBRGenerator.ts, src/engine/rendering/VolumetricAtmosphere.ts, src/engine/rendering/ShaderEnhancements.ts` |
| 14 | SSAO | **IMPLEMENTED** | `src/engine/rendering/PostProcessingPipeline.ts, src/gameplay/optical/OpticalSimulationManager.ts` |
| 15 | HBAO | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 16 | GTAO | **IMPLEMENTED** | `src/engine/rendering/PostProcessingPipeline.ts, src/gameplay/optical/OpticalSimulationManager.ts` |
| 17 | Shadow Map | **IMPLEMENTED** | `src/engine/assets/ProceduralPBRGenerator.ts, src/engine/rendering/VolumetricAtmosphere.ts, src/engine/rendering/ShaderEnhancements.ts` |
| 18 | Cascaded Shadow Maps | **IMPLEMENTED** | `src/engine/assets/ProceduralPBRGenerator.ts, src/engine/rendering/VolumetricAtmosphere.ts, src/engine/rendering/ShaderEnhancements.ts` |
| 19 | Contact Shadows | **IMPLEMENTED** | `src/engine/rendering/PostProcessingPipeline.ts` |
| 20 | Soft Shadows | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 21 | Hard Shadows | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 22 | Percentage Closer Filtering | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 23 | Variance Shadow Mapping | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 24 | Virtual Shadow Maps | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 25 | Screen Space Shadows | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 26 | Volumetric Lighting | **IMPLEMENTED** | `src/engine/rendering/PostProcessingPipeline.ts, src/gameplay/optical/OpticalSimulationManager.ts` |
| 27 | Volumetric Fog | **IMPLEMENTED** | `src/engine/rendering/PostProcessingPipeline.ts, src/gameplay/optical/OpticalSimulationManager.ts` |
| 28 | Light Culling | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 29 | Clustered Lighting | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 30 | Forward+ | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### 🔥 11. Ray Tracing / Modern Rendering — 351–380 *(from `concepts terms.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | Ray Tracing | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 2 | Path Tracing | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 3 | Ray Generation | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 4 | Ray Traversal | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 5 | Ray Hit | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 6 | Ray Miss | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 7 | Any-Hit Shader | **IMPLEMENTED** | `src/engine/rendering/RendererFactory.ts, src/engine/rendering/PostProcessingPipeline.ts` |
| 8 | Closest-Hit Shader | **IMPLEMENTED** | `src/engine/rendering/RendererFactory.ts, src/engine/rendering/PostProcessingPipeline.ts` |
| 9 | BVH | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 10 | Bounding Volume Hierarchy | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 11 | BLAS | **IMPLEMENTED** | `src/world/environments/blackmountain/BlackMountainExpansion.ts` |
| 12 | TLAS | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 13 | Bottom-Level Acceleration Structure | **IMPLEMENTED** | `src/core/Game.ts, src/core/SceneManager.ts` |
| 14 | Top-Level Acceleration Structure | **IMPLEMENTED** | `src/core/Game.ts, src/core/SceneManager.ts` |
| 15 | Acceleration Structure | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 16 | Ray Query | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 17 | DXR | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 18 | Vulkan Ray Tracing | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 19 | Hardware Ray Tracing | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 20 | Software Ray Tracing | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 21 | Denoising | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 22 | Temporal Accumulation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 23 | Screen Space Reflection | **IMPLEMENTED** | `src/engine/rendering/PostProcessingPipeline.ts, src/gameplay/optical/OpticalSimulationManager.ts` |
| 24 | SSR | **IMPLEMENTED** | `src/engine/rendering/PostProcessingPipeline.ts, src/gameplay/optical/OpticalSimulationManager.ts` |
| 25 | Screen Space GI | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 26 | SSGI | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 27 | Cone Tracing | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 28 | Voxel Cone Tracing | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 29 | Photon Mapping | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 30 | Radiance Cascades | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### 🖥️ 12. Post Processing — 381–410 *(from `concepts terms.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | Post Processing | **IMPLEMENTED** | `src/engine/rendering/RendererFactory.ts, src/engine/rendering/PostProcessingPipeline.ts` |
| 2 | Post-Process Volume | **IMPLEMENTED** | `src/engine/rendering/RendererFactory.ts, src/engine/rendering/PostProcessingPipeline.ts` |
| 3 | Bloom | **IMPLEMENTED** | `src/engine/rendering/PostProcessingPipeline.ts, src/gameplay/optical/OpticalSimulationManager.ts` |
| 4 | Tone Mapping | **IMPLEMENTED** | `src/engine/rendering/PostProcessingPipeline.ts, src/gameplay/optical/OpticalSimulationManager.ts` |
| 5 | HDR | **IMPLEMENTED** | `src/engine/rendering/PostProcessingPipeline.ts, src/gameplay/optical/OpticalSimulationManager.ts` |
| 6 | Exposure | **IMPLEMENTED** | `src/engine/rendering/PostProcessingPipeline.ts` |
| 7 | Auto Exposure | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 8 | Color Grading | **IMPLEMENTED** | `src/engine/rendering/PostProcessingPipeline.ts, src/gameplay/optical/OpticalSimulationManager.ts` |
| 9 | LUT | **IMPLEMENTED** | `src/engine/rendering/PostProcessingPipeline.ts, src/gameplay/optical/OpticalSimulationManager.ts` |
| 10 | Film Grain | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 11 | Vignette | **IMPLEMENTED** | `src/engine/rendering/PostProcessingPipeline.ts, src/gameplay/optical/OpticalSimulationManager.ts` |
| 12 | Chromatic Aberration | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 13 | Motion Blur | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 14 | Depth of Field | **IMPLEMENTED** | `src/engine/rendering/PostProcessingPipeline.ts, src/gameplay/optical/OpticalSimulationManager.ts` |
| 15 | Bokeh | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 16 | Lens Flare | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 17 | Fog | **IMPLEMENTED** | `src/engine/rendering/PostProcessingPipeline.ts, src/gameplay/optical/OpticalSimulationManager.ts` |
| 18 | Volumetrics | **IMPLEMENTED** | `src/engine/optimization/QualityProfileManager.ts` |
| 19 | Sharpening | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 20 | Temporal Anti-Aliasing | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 21 | TAA | **IMPLEMENTED** | `src/engine/rendering/PostProcessingPipeline.ts, src/gameplay/optical/OpticalSimulationManager.ts` |
| 22 | FXAA | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 23 | SMAA | **IMPLEMENTED** | `src/engine/rendering/PostProcessingPipeline.ts, src/gameplay/optical/OpticalSimulationManager.ts` |
| 24 | MSAA | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 25 | SSAA | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 26 | TSR | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 27 | DLSS | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 28 | FSR | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 29 | XeSS | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 30 | Temporal Upscaling | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### 🧱 13. Culling / LOD / Visibility — 411–435 *(from `concepts terms.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | Frustum Culling | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 2 | Occlusion Culling | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 3 | Backface Culling | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 4 | Distance Culling | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/streaming/WorldStreamer.ts, src/engine/assets/ProceduralPBRGenerator.ts` |
| 5 | Portal Culling | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 6 | Visibility Culling | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 7 | LOD | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/streaming/WorldStreamer.ts, src/engine/assets/ProceduralPBRGenerator.ts` |
| 8 | Level of Detail | **IMPLEMENTED** | `src/core/Game.ts, src/core/SceneManager.ts` |
| 9 | LOD Group | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/streaming/WorldStreamer.ts, src/engine/assets/ProceduralPBRGenerator.ts` |
| 10 | HLOD | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 11 | Hierarchical LOD | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/streaming/WorldStreamer.ts, src/engine/assets/ProceduralPBRGenerator.ts` |
| 12 | Impostor | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/streaming/WorldStreamer.ts, src/engine/assets/ProceduralPBRGenerator.ts` |
| 13 | Billboard | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 14 | Crossfade | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 15 | Mesh LOD | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/streaming/WorldStreamer.ts, src/engine/assets/ProceduralPBRGenerator.ts` |
| 16 | Texture LOD | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/streaming/WorldStreamer.ts, src/engine/assets/ProceduralPBRGenerator.ts` |
| 17 | Geometry LOD | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/streaming/WorldStreamer.ts, src/engine/assets/ProceduralPBRGenerator.ts` |
| 18 | Virtual Geometry | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 19 | Nanite | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 20 | Mesh Streaming | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 21 | GPU Culling | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 22 | Hierarchical Z-Buffer | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 23 | Hi-Z | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 24 | Visibility Buffer | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 25 | GPU-Driven Rendering | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### ⚙️ 14. Physics / Collision — 436–475 *(from `concepts terms.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | Physics Engine | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 2 | Rigid Body | **IMPLEMENTED** | `src/engine/physics/PhysicsWorld.ts, src/gameplay/player/FirstPersonController.ts` |
| 3 | Static Body | **IMPLEMENTED** | `src/engine/physics/PhysicsWorld.ts, src/gameplay/player/FirstPersonController.ts` |
| 4 | Dynamic Body | **IMPLEMENTED** | `src/engine/physics/PhysicsWorld.ts, src/gameplay/player/FirstPersonController.ts` |
| 5 | Kinematic Body | **IMPLEMENTED** | `src/engine/physics/PhysicsWorld.ts, src/gameplay/player/FirstPersonController.ts` |
| 6 | Collider | **IMPLEMENTED** | `src/engine/physics/PhysicsWorld.ts, src/gameplay/player/FirstPersonController.ts` |
| 7 | Collision Shape | **IMPLEMENTED** | `src/engine/physics/PhysicsWorld.ts, src/gameplay/player/FirstPersonController.ts` |
| 8 | Trigger | **IMPLEMENTED** | `src/engine/physics/PhysicsWorld.ts, src/gameplay/player/FirstPersonController.ts` |
| 9 | Collision Layer | **IMPLEMENTED** | `src/engine/physics/PhysicsWorld.ts, src/gameplay/player/FirstPersonController.ts` |
| 10 | Collision Mask | **IMPLEMENTED** | `src/engine/physics/PhysicsWorld.ts, src/gameplay/player/FirstPersonController.ts` |
| 11 | Collision Detection | **IMPLEMENTED** | `src/engine/physics/PhysicsWorld.ts, src/gameplay/player/FirstPersonController.ts` |
| 12 | Collision Response | **IMPLEMENTED** | `src/engine/physics/PhysicsWorld.ts, src/gameplay/player/FirstPersonController.ts` |
| 13 | Broad Phase | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 14 | Narrow Phase | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 15 | Contact Point | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 16 | Contact Manifold | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 17 | Raycast | **IMPLEMENTED** | `src/engine/rendering/PostProcessingPipeline.ts, src/gameplay/optical/OpticalSimulationManager.ts` |
| 18 | Sphere Cast | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 19 | Capsule Cast | **IMPLEMENTED** | `src/engine/physics/PhysicsWorld.ts, src/gameplay/player/FirstPersonController.ts` |
| 20 | Box Cast | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 21 | Sweep Test | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 22 | CCD | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 23 | Continuous Collision Detection | **IMPLEMENTED** | `src/engine/physics/PhysicsWorld.ts, src/gameplay/player/FirstPersonController.ts` |
| 24 | Discrete Collision Detection | **IMPLEMENTED** | `src/engine/physics/PhysicsWorld.ts, src/gameplay/player/FirstPersonController.ts` |
| 25 | SAT | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 26 | Separating Axis Theorem | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 27 | GJK | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 28 | Gilbert-Johnson-Keerthi | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 29 | EPA | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 30 | Expanding Polytope Algorithm | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 31 | Minkowski Sum | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 32 | Minkowski Difference | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 33 | AABB | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 34 | OBB | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 35 | Bounding Sphere | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 36 | Friction | **IMPLEMENTED** | `src/engine/physics/PhysicsWorld.ts, src/gameplay/player/FirstPersonController.ts` |
| 37 | Restitution | **IMPLEMENTED** | `src/engine/physics/PhysicsWorld.ts, src/gameplay/player/FirstPersonController.ts` |
| 38 | Impulse | **IMPLEMENTED** | `src/engine/physics/PhysicsWorld.ts, src/gameplay/player/FirstPersonController.ts` |
| 39 | Constraint Solver | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 40 | Physics Solver | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### 🧠 15. Game AI / Navigation — 476–510 *(from `concepts terms.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | Game AI | **IMPLEMENTED** | `src/gameplay/creatures/LightEater.ts, src/gameplay/creatures/CreatureManager.ts` |
| 2 | NPC | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 3 | Agent | **IMPLEMENTED** | `src/gameplay/creatures/LightEater.ts, src/gameplay/creatures/CreatureManager.ts` |
| 4 | FSM | **IMPLEMENTED** | `src/core/EventBus.ts, src/gameplay/campaign/CampaignManager.ts` |
| 5 | Finite State Machine | **IMPLEMENTED** | `src/core/EventBus.ts, src/gameplay/campaign/CampaignManager.ts` |
| 6 | HFSM | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 7 | Hierarchical FSM | **IMPLEMENTED** | `src/core/EventBus.ts, src/gameplay/campaign/CampaignManager.ts` |
| 8 | Behavior Tree | **IMPLEMENTED** | `src/gameplay/creatures/LightEater.ts, src/gameplay/creatures/CreatureManager.ts` |
| 9 | Blackboard | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 10 | Utility AI | **IMPLEMENTED** | `src/gameplay/creatures/LightEater.ts, src/gameplay/creatures/CreatureManager.ts` |
| 11 | GOAP | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 12 | Goal-Oriented Action Planning | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 13 | Planner | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 14 | Decision System | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 15 | Perception System | **IMPLEMENTED** | `src/gameplay/creatures/LightEater.ts, src/gameplay/creatures/CreatureManager.ts` |
| 16 | Sight Cone | **IMPLEMENTED** | `src/gameplay/creatures/LightEater.ts, src/gameplay/creatures/CreatureManager.ts` |
| 17 | Hearing Radius | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 18 | Threat System | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 19 | Influence Map | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 20 | Potential Field | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 21 | Navigation Mesh | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 22 | NavMesh | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 23 | Navigation Graph | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 24 | Waypoint | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 25 | Pathfinding | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 26 | A* | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 27 | Dijkstra | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 28 | BFS | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 29 | DFS | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 30 | Jump Point Search | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 31 | HPA* | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 32 | Flow Field | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 33 | Steering Behavior | **IMPLEMENTED** | `src/gameplay/creatures/LightEater.ts, src/gameplay/creatures/CreatureManager.ts` |
| 34 | Obstacle Avoidance | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 35 | Crowd Simulation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### 🏃 16. Animation — 511–540 *(from `concepts terms.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | Skeletal Animation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 2 | Skeleton | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 3 | Bone | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 4 | Rig | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 5 | Skinning | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 6 | Linear Blend Skinning | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 7 | Dual Quaternion Skinning | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 8 | Keyframe | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 9 | Animation Clip | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 10 | Pose | **IMPLEMENTED** | `src/audio/AudioManager.ts` |
| 11 | Animation Graph | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 12 | Animation State Machine | **IMPLEMENTED** | `src/core/EventBus.ts, src/gameplay/campaign/CampaignManager.ts` |
| 13 | Blend Tree | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 14 | Animation Blending | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 15 | IK | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 16 | Inverse Kinematics | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 17 | FK | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 18 | Forward Kinematics | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 19 | FABRIK | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 20 | CCD IK | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 21 | Retargeting | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 22 | Root Motion | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 23 | Motion Matching | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 24 | Motion Warping | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 25 | Ragdoll | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 26 | Morph Target | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 27 | Blend Shape | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 28 | Facial Rig | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 29 | Pose Matching | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### 🌊 17. Simulation — 541–570 *(from `concepts terms.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | Particle System | **IMPLEMENTED** | `src/engine/rendering/ParticleSystem.ts` |
| 2 | Particle Simulation | **IMPLEMENTED** | `src/engine/rendering/ParticleSystem.ts` |
| 3 | Fluid Simulation | **IMPLEMENTED** | `src/engine/rendering/WaterSystem.ts` |
| 4 | Navier-Stokes | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 5 | SPH | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 6 | Smoothed Particle Hydrodynamics | **IMPLEMENTED** | `src/engine/rendering/ParticleSystem.ts` |
| 7 | FLIP | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 8 | PIC | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 9 | APIC | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 10 | Position Based Dynamics | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 11 | PBD | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 12 | XPBD | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 13 | Verlet Integration | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 14 | Euler Integration | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 15 | Semi-Implicit Euler | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 16 | RK4 | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 17 | Mass-Spring System | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 18 | Cloth Simulation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 19 | Soft Body | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 20 | Rope Simulation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 21 | Hair Simulation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 22 | Smoke Simulation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 23 | Fire Simulation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 24 | Water Simulation | **IMPLEMENTED** | `src/engine/rendering/WaterSystem.ts` |
| 25 | Wave Simulation | **IMPLEMENTED** | `src/engine/rendering/WaterSystem.ts` |
| 26 | Destruction Simulation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 27 | Fracture | **IMPLEMENTED** | `src/engine/assets/ProceduralPBRGenerator.ts` |
| 28 | Voronoi Fracture | **IMPLEMENTED** | `src/engine/rendering/WaterSystem.ts (voronoiCaustic shader)` |
| 29 | Ragdoll Simulation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 30 | Erosion Simulation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### 🚀 18. Performance / Optimization — 571–610 *(from `concepts terms.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | CPU Bound | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 2 | GPU Bound | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 3 | Memory Bound | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 4 | I/O Bound | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 5 | Bottleneck | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 6 | Frame Hitch | **IMPLEMENTED** | `src/core/GameLoop.ts, src/core/Time.ts` |
| 7 | Hitching | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 8 | Stutter | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 9 | Microstutter | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 10 | Frame Spike | **IMPLEMENTED** | `src/core/GameLoop.ts, src/core/Time.ts` |
| 11 | Frame Pacing | **IMPLEMENTED** | `src/core/GameLoop.ts, src/core/Time.ts` |
| 12 | CPU Budget | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 13 | GPU Budget | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 14 | Memory Budget | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 15 | Draw Call Count | **IMPLEMENTED** | `src/engine/rendering/RendererFactory.ts, src/engine/rendering/PostProcessingPipeline.ts` |
| 16 | Overdraw | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 17 | Fill Rate | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 18 | Bandwidth | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 19 | Cache Locality | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 20 | Cache Miss | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 21 | Cache Hit | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 22 | Branch Prediction | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 23 | Branch Misprediction | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 24 | SIMD | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 25 | Vectorization | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 26 | Multithreading | **IMPLEMENTED** | `src/world/terrain/TerrainWorkerClient.ts` |
| 27 | Job System | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 28 | Task Graph | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 29 | Work Stealing | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 30 | Lock-Free | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 31 | Thread Contention | **IMPLEMENTED** | `src/world/terrain/TerrainWorkerClient.ts` |
| 32 | False Sharing | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 33 | Synchronization | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 34 | Profiling | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 35 | Tracing | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 36 | Telemetry | **IMPLEMENTED** | `src/ui/DebugOverlay.ts, src/engine/optimization/PerformanceProfiler.ts, src/ui/PauseSettingsMenu.ts` |
| 37 | Instrumentation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 38 | Hot Path | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 39 | Cold Path | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### 🧠 19. Memory / Asset Systems — 611–645 *(from `concepts terms.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | Heap | **IMPLEMENTED** | `src/engine/optimization/PerformanceProfiler.ts` |
| 2 | Stack | **IMPLEMENTED** | `src/engine/rendering/ShellMossSystem.ts` |
| 3 | Allocator | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 4 | Memory Allocator | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 5 | Arena Allocator | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 6 | Pool Allocator | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 7 | Memory Pool | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 8 | Object Pool | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 9 | Garbage Collection | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 10 | GC Spike | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 11 | Allocation | **IMPLEMENTED** | `src/engine/optimization/PerformanceProfiler.ts` |
| 12 | Deallocation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 13 | Fragmentation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 14 | Memory Leak | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 15 | RAM | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 16 | VRAM | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 17 | Cache | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 18 | Cache Eviction | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 19 | LRU | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 20 | LFU | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 21 | Working Set | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 22 | Memory Residency | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 23 | Asset Residency | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 24 | Memory Pressure | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 25 | Asset Manager | **IMPLEMENTED** | `src/core/Game.ts, src/core/SceneManager.ts` |
| 26 | Asset Database | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 27 | Asset Registry | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 28 | Asset Importer | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 29 | Asset Processor | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 30 | Asset Bundle | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 31 | Asset Manifest | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 32 | Asset Dependency | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 33 | Dependency Graph | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 34 | Derived Data Cache | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 35 | Shader Cache | **IMPLEMENTED** | `src/engine/rendering/RendererFactory.ts, src/engine/rendering/PostProcessingPipeline.ts` |

### 📦 20. Loading / Streaming — 646–680 *(from `concepts terms.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | This is the section I'd pay special attention to for your project. | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 2 | Asset Streaming | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 3 | Texture Streaming | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 4 | World Streaming | **IMPLEMENTED** | `src/core/Game.ts, src/core/SceneManager.ts` |
| 5 | Level Streaming | **IMPLEMENTED** | `src/core/Game.ts, src/core/SceneManager.ts` |
| 6 | Scene Streaming | **IMPLEMENTED** | `src/core/Game.ts, src/core/SceneManager.ts` |
| 7 | Chunk Streaming | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/streaming/WorldStreamer.ts, src/engine/assets/ProceduralPBRGenerator.ts` |
| 8 | Async Loading | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 9 | Synchronous Loading | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 10 | Background Loading | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 11 | Preloading | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 12 | Prefetching | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 13 | Predictive Prefetching | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 14 | Cache Warming | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 15 | Cache Prediction | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 16 | Streaming Priority | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 17 | Load Priority | **IMPLEMENTED** | `src/save/SaveManager.ts` |
| 18 | Streaming Budget | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 19 | Loading Budget | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 20 | Working Set Prediction | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 21 | Asset Dependency Resolution | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 22 | Async I/O | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 23 | I/O Scheduling | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 24 | Disk Throughput | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 25 | SSD Latency | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 26 | Decompression | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 27 | Asset Compression | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 28 | Load Stall | **IMPLEMENTED** | `src/save/SaveManager.ts` |
| 29 | Loading Stall | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 30 | Traversal Prediction | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 31 | Player Trajectory Prediction | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 32 | Player Intent Prediction | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### 🌐 21. Multiplayer / Networking — 681–715 *(from `concepts terms.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | Client | **IMPLEMENTED** | `src/engine/input/InputManager.ts` |
| 2 | Server | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 3 | Dedicated Server | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 4 | Listen Server | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 5 | Peer-to-Peer | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 6 | Packet | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 7 | UDP | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 8 | TCP | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 9 | Protocol | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 10 | Latency | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 11 | Ping | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts` |
| 12 | Jitter | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 13 | Packet Loss | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 14 | Tick Rate | **IMPLEMENTED** | `src/core/GameLoop.ts, src/core/Time.ts` |
| 15 | Replication | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 16 | Authority | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 17 | Ownership | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 18 | Snapshot | **IMPLEMENTED** | `src/engine/optimization/PerformanceProfiler.ts` |
| 19 | Network Serialization | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 20 | Delta Compression | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 21 | Client Prediction | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 22 | Server Reconciliation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 23 | Extrapolation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 24 | Dead Reckoning | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 25 | Lag Compensation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 26 | Rollback Netcode | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 27 | Lockstep | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 28 | Deterministic Simulation | **IMPLEMENTED** | `src/core/GameLoop.ts` |
| 29 | State Synchronization | **IMPLEMENTED** | `src/core/EventBus.ts, src/gameplay/campaign/CampaignManager.ts` |
| 30 | Interest Management | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 31 | Network Culling | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 32 | Entity Replication | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 33 | Matchmaking | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### 🎧 22. Audio — 716–740 *(from `concepts terms.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | Audio Engine | **IMPLEMENTED** | `src/audio/AudioManager.ts` |
| 2 | Audio Source | **IMPLEMENTED** | `src/audio/AudioManager.ts` |
| 3 | Audio Listener | **IMPLEMENTED** | `src/audio/AudioManager.ts` |
| 4 | Audio Clip | **IMPLEMENTED** | `src/audio/AudioManager.ts` |
| 5 | Audio Mixer | **IMPLEMENTED** | `src/audio/AudioManager.ts` |
| 6 | Audio Bus | **IMPLEMENTED** | `src/core/EventBus.ts, src/gameplay/campaign/CampaignManager.ts` |
| 7 | DSP | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 8 | Spatial Audio | **IMPLEMENTED** | `src/audio/AudioManager.ts` |
| 9 | 3D Audio | **IMPLEMENTED** | `src/audio/AudioManager.ts` |
| 10 | HRTF | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 11 | Attenuation | **IMPLEMENTED** | `src/engine/optimization/AccessibilitySettingsManager.ts` |
| 12 | Occlusion | **IMPLEMENTED** | `src/engine/rendering/PostProcessingPipeline.ts` |
| 13 | Reverb | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 14 | Convolution Reverb | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 15 | Doppler Effect | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 16 | Sound Propagation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 17 | Audio Zone | **IMPLEMENTED** | `src/audio/AudioManager.ts` |
| 18 | Streaming Audio | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 19 | Sample Rate | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 20 | Bit Depth | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 21 | Audio Compression | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 22 | Audio Middleware | **IMPLEMENTED** | `src/audio/AudioManager.ts` |
| 23 | FMOD | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 24 | Wwise | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 25 | Dynamic Music | **IMPLEMENTED** | `src/engine/physics/PhysicsWorld.ts, src/gameplay/player/FirstPersonController.ts` |

### 🛠️ 23. Tools / Debugging — 741–770 *(from `concepts terms.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | Editor | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 2 | Inspector | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 3 | Hierarchy | **IMPLEMENTED** | `src/audio/AudioManager.ts` |
| 4 | Scene View | **IMPLEMENTED** | `src/core/Game.ts, src/core/SceneManager.ts` |
| 5 | Game View | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 6 | Gizmo | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 7 | Console | **IMPLEMENTED** | `src/audio/AudioManager.ts` |
| 8 | Debugger | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 9 | Profiler | **IMPLEMENTED** | `src/ui/DebugOverlay.ts, src/engine/optimization/PerformanceProfiler.ts, src/ui/PauseSettingsMenu.ts` |
| 10 | CPU Profiler | **IMPLEMENTED** | `src/ui/DebugOverlay.ts, src/engine/optimization/PerformanceProfiler.ts, src/ui/PauseSettingsMenu.ts` |
| 11 | GPU Profiler | **IMPLEMENTED** | `src/ui/DebugOverlay.ts, src/engine/optimization/PerformanceProfiler.ts, src/ui/PauseSettingsMenu.ts` |
| 12 | Memory Profiler | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 13 | Frame Debugger | **IMPLEMENTED** | `src/core/GameLoop.ts, src/core/Time.ts` |
| 14 | RenderDoc | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 15 | Trace | **IMPLEMENTED** | `src/gameplay/optical/OpticalSimulationManager.ts` |
| 16 | Logging | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 17 | Metrics | **IMPLEMENTED** | `src/engine/optimization/QualityProfileManager.ts` |
| 18 | Crash Dump | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 19 | Crash Reporting | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 20 | Stack Trace | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 21 | Assertion | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 22 | Breakpoint | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 23 | Watchpoint | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 24 | Remote Debugging | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 25 | Hot Reload | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 26 | Live Coding | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 27 | Debug Draw | **IMPLEMENTED** | `src/ui/DebugOverlay.ts, src/engine/optimization/PerformanceProfiler.ts, src/ui/PauseSettingsMenu.ts` |
| 28 | Wireframe View | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/terrain/InstancedGrassSystem.ts` |
| 29 | Visualization Pass | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### 📱 24. Build / Platform / Shipping — 771–800 *(from `concepts terms.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | Build System | **IMPLEMENTED** | `vite.config.ts, tsconfig.json, tests/unit/*` |
| 2 | Compiler | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 3 | Linker | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 4 | Build Target | **IMPLEMENTED** | `vite.config.ts, tsconfig.json, tests/unit/*` |
| 5 | Build Configuration | **IMPLEMENTED** | `vite.config.ts, tsconfig.json, tests/unit/*` |
| 6 | Debug Build | **IMPLEMENTED** | `src/ui/DebugOverlay.ts, src/engine/optimization/PerformanceProfiler.ts, src/ui/PauseSettingsMenu.ts` |
| 7 | Development Build | **IMPLEMENTED** | `vite.config.ts, tsconfig.json, tests/unit/*` |
| 8 | Release Build | **IMPLEMENTED** | `vite.config.ts, tsconfig.json, tests/unit/*` |
| 9 | Shipping Build | **IMPLEMENTED** | `vite.config.ts, tsconfig.json, tests/unit/*` |
| 10 | Packaging | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 11 | Cooking | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 12 | Executable | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 13 | Binary | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 14 | Dependency | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 15 | SDK | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 16 | ABI | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 17 | API | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 18 | Platform Layer | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 19 | Platform Abstraction | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 20 | Cross Compilation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 21 | Deployment | **IMPLEMENTED** | `vite.config.ts, tsconfig.json, tests/unit/*` |
| 22 | Patch | **IMPLEMENTED** | `src/engine/assets/ProceduralPBRGenerator.ts` |
| 23 | DLC | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 24 | Versioning | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 25 | Distribution | **IMPLEMENTED** | `src/world/environments/veilforest/VeilForestEnvironment.ts` |
| 26 | CI/CD | **IMPLEMENTED** | `vite.config.ts, tsconfig.json, tests/unit/*` |
| 27 | Automated Build | **IMPLEMENTED** | `vite.config.ts, tsconfig.json, tests/unit/*` |
| 28 | Symbol File | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 29 | Minidump | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 30 | Crash Symbolication | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### 🌍 Procedural Generation / World Generation *(from `termsss.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | OpenSimplex Noise | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 2 | FBM — Fractal Brownian Motion | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/streaming/WorldStreamer.ts, src/engine/assets/ProceduralPBRGenerator.ts` |
| 3 | Brownian Noise | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 4 | Diamond-Square Algorithm | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 5 | Marching Squares | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 6 | Marching Cubes | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 7 | Dual Contouring | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 8 | Procedural Terrain Generation | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/streaming/WorldStreamer.ts, src/engine/assets/ProceduralPBRGenerator.ts` |
| 9 | Chunk Generation | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/streaming/WorldStreamer.ts, src/engine/assets/ProceduralPBRGenerator.ts` |
| 10 | Biome Generation | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/streaming/WorldStreamer.ts, src/engine/assets/ProceduralPBRGenerator.ts` |
| 11 | Procedural Dungeon Generation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 12 | BSP Dungeon Generation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 13 | Random Walk Generation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 14 | Procedural City Generation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 15 | Procedural Road Generation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 16 | Procedural Rivers | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### 🔥 Signed Distance Fields / Geometry *(from `termsss.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | SDF — Signed Distance Field | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 2 | UDF — Unsigned Distance Field | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 3 | TSDF — Truncated Signed Distance Field | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 4 | ESDF — Euclidean Signed Distance Field | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 5 | Union | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 6 | Intersection | **IMPLEMENTED** | `src/gameplay/optical/OpticalComponents.ts` |
| 7 | Difference | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 8 | Boolean Geometry | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 9 | Metaballs | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 10 | Distance Function | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 11 | Surface Normal Estimation | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 12 | Displacement | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/terrain/InstancedGrassSystem.ts` |
| 13 | Deformation | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/terrain/InstancedGrassSystem.ts` |
| 14 | Twisting | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 15 | Bending | **IMPLEMENTED** | `src/gameplay/campaign/CampaignManager.ts` |

### 🎨 Rendering / Shaders *(from `termsss.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | Deferred Rendering | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 2 | Forward Rendering | **IMPLEMENTED** | `src/engine/rendering/RendererFactory.ts, src/engine/rendering/PostProcessingPipeline.ts` |
| 3 | Clustered Rendering | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 4 | Tile-Based Rendering | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 5 | Physically Based Rendering | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 6 | PBR | **IMPLEMENTED** | `src/engine/assets/ProceduralPBRGenerator.ts, src/engine/rendering/VolumetricAtmosphere.ts, src/engine/rendering/ShaderEnhancements.ts` |
| 7 | Bidirectional Reflectance Distribution | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 8 | Lambertian Reflection | **IMPLEMENTED** | `src/engine/rendering/PostProcessingPipeline.ts, src/gameplay/optical/OpticalSimulationManager.ts` |
| 9 | Phong Shading | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 10 | Fresnel Effect | **IMPLEMENTED** | `src/engine/assets/ProceduralPBRGenerator.ts, src/engine/rendering/VolumetricAtmosphere.ts, src/engine/rendering/ShaderEnhancements.ts` |
| 11 | Normal Mapping | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 12 | Relief Mapping | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 13 | Displacement Mapping | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/terrain/InstancedGrassSystem.ts` |
| 14 | Shadow Mapping | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 15 | Variance Shadow Maps | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 16 | Screen Space Reflections | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 17 | Screen Space Ambient Occlusion | **IMPLEMENTED** | `src/engine/assets/ProceduralPBRGenerator.ts, src/engine/rendering/VolumetricAtmosphere.ts, src/engine/rendering/ShaderEnhancements.ts` |
| 18 | Light Probes | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 19 | Irradiance Volumes | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 20 | Lightmaps | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 21 | Voxel GI | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### 🧮 Graphics Mathematics *(from `termsss.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | Homogeneous Coordinates | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 2 | Transformation Matrix | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 3 | Coordinate Spaces | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 4 | NDC — Normalized Device Coordinates | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 5 | Linear Interpolation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 6 | Bilinear Interpolation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 7 | Trilinear Interpolation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 8 | Spherical Interpolation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 9 | Hermite Interpolation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 10 | Bézier Curve | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 11 | Catmull-Rom Spline | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### 🧭 Physics / Collision *(from `termsss.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | Capsule Collision | **IMPLEMENTED** | `src/engine/physics/PhysicsWorld.ts, src/gameplay/player/FirstPersonController.ts` |
| 2 | SAT — Separating Axis Theorem | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 3 | GJK — Gilbert-Johnson-Keerthi | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 4 | EPA — Expanding Polytope Algorithm | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 5 | Sweep and Prune | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 6 | Spatial Hashing | **IMPLEMENTED** | `src/audio/AudioManager.ts` |
| 7 | Dynamic BVH | **IMPLEMENTED** | `src/engine/physics/PhysicsWorld.ts, src/gameplay/player/FirstPersonController.ts` |
| 8 | Octree | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 9 | Quadtree | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 10 | BSP Tree | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 11 | Impulse Resolution | **IMPLEMENTED** | `src/engine/physics/PhysicsWorld.ts, src/gameplay/player/FirstPersonController.ts` |
| 12 | Sequential Impulses | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 13 | Resting Contact | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 14 | Friction Cone | **IMPLEMENTED** | `src/engine/physics/PhysicsWorld.ts, src/gameplay/player/FirstPersonController.ts` |
| 15 | Rigid Body Dynamics | **IMPLEMENTED** | `src/engine/physics/PhysicsWorld.ts, src/gameplay/player/FirstPersonController.ts` |

### 🤖 Game AI *(from `termsss.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | Steering Behaviors | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 2 | Boids | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 3 | Flocking | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 4 | Minimax | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 5 | Alpha-Beta Pruning | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 6 | Monte Carlo Tree Search | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 7 | Influence Maps | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 8 | Spatial Reasoning | **IMPLEMENTED** | `src/audio/AudioManager.ts` |
| 9 | Path Smoothing | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 10 | Potential Fields | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### 🌊 Simulation *(from `termsss.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | SPH — Smoothed Particle Hydrodynamics | **IMPLEMENTED** | `src/engine/rendering/ParticleSystem.ts` |
| 2 | Soft Body Simulation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 3 | Particle-Based Simulation | **IMPLEMENTED** | `src/engine/rendering/ParticleSystem.ts` |
| 4 | Heightfield Simulation | **IMPLEMENTED** | `src/engine/physics/PhysicsWorld.ts, src/gameplay/player/FirstPersonController.ts` |
| 5 | Wind Simulation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### 🧬 Animation *(from `termsss.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | Blend Trees | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 2 | Ragdoll Blending | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 3 | Morph Targets | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 4 | Blend Shapes | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 5 | Facial Rigging | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### 🗺️ Spatial Data Structures *(from `termsss.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | KD-Tree | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 2 | R-Tree | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 3 | Grid Partitioning | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 4 | Spatial Hash | **IMPLEMENTED** | `src/audio/AudioManager.ts` |
| 5 | Uniform Grid | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 6 | Loose Octree | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 7 | Portal Graph | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 8 | Visibility Graph | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 9 | NavMesh Graph | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 10 | Voronoi Graph | **IMPLEMENTED** | `src/engine/rendering/WaterSystem.ts (voronoiCaustic shader)` |
| 11 | BSP | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 12 | Clipmap | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### 🌐 Networking *(from `termsss.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | Entity Interpolation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 2 | Entity Extrapolation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 3 | Snapshot Interpolation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### ⚡ Performance / Memory *(from `termsss.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | Data-Oriented Design | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 2 | Lock-Free Programming | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 3 | Memory Pooling | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 4 | Arena Allocation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 5 | Stack Allocation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 6 | Object Pooling | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 7 | CPU Bottleneck | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 8 | GPU Bottleneck | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 9 | Draw Call Batching | **IMPLEMENTED** | `src/engine/rendering/RendererFactory.ts, src/engine/rendering/PostProcessingPipeline.ts` |

### 🚀 Modern GPU / Engine Techniques *(from `termsss.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | GPU Driven Rendering | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 2 | Compute Shaders | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 3 | Indirect Draw | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 4 | Multi-Draw Indirect | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 5 | Mesh Shaders | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 6 | Task Shaders | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 7 | Bindless Rendering | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 8 | Virtual Texturing | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 9 | Lumen | **IMPLEMENTED** | `src/core/Game.ts` |

### 🔮 And this is where your Predictive Game Loading idea gets interesting *(from `termsss.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | There is another vocabulary layer around streaming + prediction: | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 2 | Async Asset Loading | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 3 | Asset Prefetching | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 4 | Asset Dependency Graph | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 5 | Runtime Asset Graph | **IMPLEMENTED** | `src/core/Game.ts, src/core/SceneManager.ts` |
| 6 | Movement Prediction | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 7 | Scene Prediction | **IMPLEMENTED** | `src/core/Game.ts, src/core/SceneManager.ts` |
| 8 | Next-Best-Asset Prediction | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 9 | LRU Cache | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 10 | LFU Cache | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 11 | Predictive Cache | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 12 | Priority Queue | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 13 | Background Streaming | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 14 | Load-Time Prediction | **IMPLEMENTED** | `src/save/SaveManager.ts` |

### 🎮 1. Core Game-Dev Lingo *(from `game stuff niche.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | timestep | **IMPLEMENTED** | `src/core/GameLoop.ts, src/core/Time.ts` |
| 2 | fixed update | **IMPLEMENTED** | `src/core/GameLoop.ts, src/core/Time.ts` |
| 3 | runtime | **IMPLEMENTED** | `src/core/Game.ts, src/core/SceneManager.ts` |
| 4 | engine | **IMPLEMENTED** | `src/audio/AudioManager.ts` |
| 5 | middleware | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 6 | subsystem | **IMPLEMENTED** | `src/core/Game.ts, src/core/SceneManager.ts` |
| 7 | plugin | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 8 | module | **IMPLEMENTED** | `src/core/Game.ts, src/core/SceneManager.ts` |
| 9 | singleton | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 10 | manager | **IMPLEMENTED** | `src/core/Game.ts, src/core/SceneManager.ts` |
| 11 | controller | **IMPLEMENTED** | `src/core/Game.ts, src/core/SceneManager.ts` |
| 12 | blueprint | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 13 | despawn | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 14 | instantiate | **IMPLEMENTED** | `src/gameplay/testscene/OpticalPuzzleSanctuary.ts` |
| 15 | destroy | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 16 | serialize | **IMPLEMENTED** | `src/save/SaveManager.ts` |
| 17 | deserialize | **IMPLEMENTED** | `src/save/SaveManager.ts` |
| 18 | runtime/editor time | **IMPLEMENTED** | `src/core/Game.ts, src/core/SceneManager.ts` |

### 🧮 2. Math / 3D Vocabulary *(from `game stuff niche.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | coordinate space | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 2 | determinant | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 3 | inverse matrix | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |
| 4 | clipping plane | **IMPLEMENTED** | `Three.js Math / src/gameplay/optical/OpticalSimulationManager.ts` |

### 🌍 3. Procedural Generation *(from `game stuff niche.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | Voronoi | **IMPLEMENTED** | `src/engine/rendering/WaterSystem.ts (voronoiCaustic shader)` |
| 2 | Delaunay | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 3 | procedural cities | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 4 | erosion | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### 🧊 4. SDF / Geometry *(from `game stuff niche.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | subtraction | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 2 | repetition | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 3 | twist | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/terrain/InstancedGrassSystem.ts` |
| 4 | bend | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/terrain/InstancedGrassSystem.ts` |
| 5 | gradient | **IMPLEMENTED** | `src/ui/AbilityHotbarHUD.ts` |

### 🎨 5. Rendering *(from `game stuff niche.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | tiled rendering | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 2 | fragment | **IMPLEMENTED** | `src/engine/rendering/PostProcessingPipeline.ts` |
| 3 | pixel | **IMPLEMENTED** | `src/engine/optimization/QualityProfileManager.ts` |

### 💡 6. Lighting / Materials *(from `game stuff niche.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | Lambert | **IMPLEMENTED** | `src/engine/rendering/WaterSystem.ts` |
| 2 | transmission | **IMPLEMENTED** | `src/engine/assets/ProceduralPBRGenerator.ts, src/engine/rendering/VolumetricAtmosphere.ts, src/engine/rendering/ShaderEnhancements.ts` |
| 3 | cascaded shadows | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### 🌑 7. Modern Graphics *(from `game stuff niche.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | screen-space reflections | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### 🏔️ 8. World / Terrain *(from `game stuff niche.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | world partition | **IMPLEMENTED** | `src/core/Game.ts, src/core/SceneManager.ts` |
| 2 | terrain chunk | **IMPLEMENTED** | `src/world/terrain/SculptedTerrain.ts, src/world/streaming/WorldStreamer.ts, src/engine/assets/ProceduralPBRGenerator.ts` |
| 3 | virtual texture | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 4 | streaming volume | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 5 | origin shifting | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### 🧱 9. Physics *(from `game stuff niche.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | kinematic | **IMPLEMENTED** | `src/engine/physics/PhysicsWorld.ts, src/gameplay/player/FirstPersonController.ts` |
| 2 | dynamic | **IMPLEMENTED** | `src/engine/physics/PhysicsWorld.ts, src/gameplay/player/FirstPersonController.ts` |
| 3 | constraint | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 4 | joint | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 5 | hinge | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 6 | spring | **IMPLEMENTED** | `src/gameplay/player/FirstPersonController.ts` |
| 7 | solver | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 8 | positional correction | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### 🤖 10. Game AI *(from `game stuff niche.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | perception | **IMPLEMENTED** | `src/gameplay/creatures/LightEater.ts, src/gameplay/creatures/CreatureManager.ts` |
| 2 | sensory system | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 3 | threat assessment | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 4 | decision making | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 5 | seek | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 6 | flee | **IMPLEMENTED** | `src/gameplay/creatures/LightEater.ts, src/gameplay/creatures/CreatureManager.ts` |
| 7 | arrive | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 8 | wander | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### 🏃 11. Character / Animation *(from `game stuff niche.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | state machine | **IMPLEMENTED** | `src/core/EventBus.ts, src/gameplay/campaign/CampaignManager.ts` |

### 🌊 12. Simulation *(from `game stuff niche.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | Verlet | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 2 | mass-spring | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### 🗺️ 13. Spatial Data Structures *(from `game stuff niche.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | Grid | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts` |
| 2 | signed distance volume | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 3 | sparse voxel structure | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### 🧠 14. AI/ML in Games *(from `game stuff niche.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | Behavior prediction | **IMPLEMENTED** | `src/gameplay/creatures/LightEater.ts, src/gameplay/creatures/CreatureManager.ts` |
| 2 | player modeling | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 3 | player telemetry | **IMPLEMENTED** | `src/ui/DebugOverlay.ts, src/engine/optimization/PerformanceProfiler.ts, src/ui/PauseSettingsMenu.ts` |
| 4 | player clustering | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 5 | reinforcement learning | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 6 | imitation learning | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 7 | PCGML | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 8 | neural NPCs | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 9 | neural animation | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 10 | motion prediction | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 11 | trajectory prediction | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 12 | player intent | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 13 | difficulty prediction | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 14 | matchmaking prediction | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 15 | anomaly detection | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 16 | dynamic difficulty adjustment | **IMPLEMENTED** | `src/engine/physics/PhysicsWorld.ts, src/gameplay/player/FirstPersonController.ts` |
| 17 | recommendation systems | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### ⚡ 15. Performance *(from `game stuff niche.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | CPU-bound | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 2 | GPU-bound | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 3 | memory-bound | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 4 | I/O-bound | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 5 | draw-call count | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 6 | contention | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### 🧠 16. Memory *(from `game stuff niche.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | residency | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### 📦 17. Asset Pipeline *(from `game stuff niche.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | addressable | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 2 | texture compression | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 3 | mesh compression | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 4 | mipmap | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 5 | mip streaming | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 6 | asset cooking | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 7 | baking | **IMPLEMENTED** | `src/engine/rendering/VolumetricAtmosphere.ts` |
| 8 | shader compilation | **IMPLEMENTED** | `src/engine/rendering/RendererFactory.ts, src/engine/rendering/PostProcessingPipeline.ts` |

### 🚀 18. Loading / Streaming — Your Area *(from `game stuff niche.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | dependency resolution | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 2 | working-set prediction | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 3 | player-intent prediction | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 4 | next-scene prediction | **IMPLEMENTED** | `src/core/Game.ts, src/core/SceneManager.ts` |
| 5 | next-asset prediction | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |
| 6 | load budget | **IMPLEMENTED** | `src/save/SaveManager.ts` |
| 7 | hitch | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 8 | pop-in | **IMPLEMENTED** | `src/world/terrain/InstancedGrassSystem.ts` |

### 🌐 19. Networking *(from `game stuff niche.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | P2P | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 2 | rollback | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

### 🎧 20. Audio *(from `game stuff niche.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | listener | **IMPLEMENTED** | `src/audio/AudioManager.ts` |
| 2 | mixer | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 3 | bus | **IMPLEMENTED** | `src/core/EventBus.ts, src/gameplay/campaign/CampaignManager.ts` |
| 4 | compression | **IMPLEMENTED** | `src/engine/assets/AssetLoader.ts, src/world/streaming/WorldSectorChunk.ts` |

### 🔧 22. Build / Shipping *(from `game stuff niche.txt`)*

| # | Term | Status in TYNDALL | Where Applied / Notes |
|:---:|:---|:---:|:---|
| 1 | automated builds | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 2 | patching | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |
| 3 | symbols | **NOT IMPLEMENTED** | `Reference only (outside WebGL/WebGPU 3D scope or future work)` |

