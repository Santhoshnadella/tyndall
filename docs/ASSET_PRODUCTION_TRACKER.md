# TYNDALL — ASSET PRODUCTION TRACKER

**Version:** 1.0.0  
**Phase:** 00 — Repository Audit, Prompt Reconciliation & Production Architecture  
**Author:** Technical Art Director & Production Architect  
**Last Updated:** 2026-11-27

---

## 1. ASSET CLASSIFICATION & NOMENCLATURE

### 1.1 Asset Status Categories
To maintain complete integrity throughout development, every asset must be strictly categorized with one of the following statuses. Primitives or placeholders must never be described as final AAA assets:
* **PROTOTYPE:** Basic geometric mesh (cube, sphere, cylinder) used strictly for functional gameplay validation.
* **GREYBOX:** Blockout model with approximate dimensions, pivot points, and basic collision for level design.
* **PLACEHOLDER:** Temporary third-party or procedural asset standing in for custom production art.
* **PRODUCTION:** Custom model with UV unwrapping, PBR materials, LODs, and proper collision hulls.
* **FINAL:** Fully optimized, textured, animated, tested in-engine, and approved by the Art Director.

### 1.2 Naming Conventions
All asset IDs follow a standardized syntax: `TY_[BIOME/SYS]_[CATEGORY]_[NAME]_[INDEX]`

**Biome / System Codes:**
* `TY_GEN_`: General / Global (UI, common props, tools)
* `TY_PL_`: Player / Viewmodel
* `TY_OPT_`: Optical components (Mirrors, Prisms, LightSources)
* `TY_VF_`: Biome 01 — The Veil Forest
* `TY_GD_`: Biome 02 — The Glass Desert
* `TY_DC_`: Biome 03 — The Drowned City
* `TY_BM_`: Biome 04 — The Black Mountain
* `TY_AE_`: Biome 05 — The Aether

---

## 2. FOUNDATIONAL ASSET CATALOG (PHASES 01–05)

| Asset ID | Asset Name | Category | Biome | Description & Dimensions | Materials / Shaders | LODs | Collision Hull | Target Phase | Status |
|:---|:---|:---|:---|:---|:---|:---|:---|:---:|:---:|
| `TY_GEN_TEST_CUBE_001` | Calibration Cube | Test / Debug | Global | 1m x 1m x 1m calibration mesh with normal & UV grid. | Standard PBR Grid Material | None | Box | Phase 01 | **PROTOTYPE** |
| `TY_GEN_TEST_SPHERE_001` | PBR Sphere | Test / Debug | Global | 1m diameter sphere for specular & reflection testing. | Roughness/Metallic gradient | None | Sphere | Phase 01 | **PROTOTYPE** |
| `TY_PL_VIEWMODEL_HANDS_001` | Protagonist Hands | Character | Global | First-person arms and hands with rigged fingers and sleeves. | PBR Skin & Matte Cloth | LOD0 | None (Visual only) | Phase 02 | **PROTOTYPE** |
| `TY_PL_VIEWMODEL_APERTURE_001` | The Aperture Device | Viewmodel Tool | Global | Circular optical instrument with 3 rotating rings & central crystal lens. | Brushed dark alloy, refractive glass, emissive core | LOD0 | None (Visual only) | Phase 03 | **PROTOTYPE** |
| `TY_OPT_SOURCE_PYLON_001` | Light Source Pylon | Optical Component | Global | Ancient stone pedestal emitting a concentrated coherent beam. | Carved basalt stone, brass inlay, intense point source | LOD0/1 | Convex Hull | Phase 03 | **PROTOTYPE** |
| `TY_OPT_MIRROR_STAND_001` | Adjustable Mirror | Optical Component | Global | Rotating optical mirror with 2-axis angle calibration dial. | High-specular reflective surface (\(R=0.98\)), stone base | LOD0/1 | Convex Hull | Phase 03 | **PROTOTYPE** |
| `TY_OPT_PRISM_STAND_001` | Dispersive Prism | Optical Component | Global | Triangular crystal prism that splits white light into spectral channels. | Dispersive transparent crystal (Snell/Cauchy) | LOD0/1 | Convex Hull | Phase 03 | **PROTOTYPE** |
| `TY_OPT_RECEIVER_GATE_001` | Photonic Receiver | Optical Component | Global | Optical sensor ring that activates downstream mechanics when energized. | Photovoltaic crystal, engraved glyphs (emissive) | LOD0/1 | Box | Phase 03 | **PROTOTYPE** |
| `TY_VF_TREE_COLOSSAL_001` | Ancient Veil Tree | Vegetation | Veil Forest | Gigantic hollow redwood trunk with walkable interior and root branches. | Mossy bark, detailed normal map, canopy foliage | LOD0/1/2 | Trimesh / Compound | Phase 04 | **GREYBOX** |
| `TY_VF_ROCK_MOSS_001` | Mossy Boulder | Terrain Prop | Veil Forest | Large ancient granite boulder covered in damp forest moss. | Dual-layer PBR moss-blend shader (TSL) | LOD0/1/2 | Convex Hull | Phase 04 | **GREYBOX** |
| `TY_VF_PLATFORM_AWAKEN_001` | Awakening Platform | Architecture | Veil Forest | Raised circular stone dais with engraved optical glyphs where game begins. | Weathered carved limestone with runic channels | LOD0/1 | Trimesh | Phase 05 | **GREYBOX** |
| `TY_VF_CREATURE_EATER_001` | The Light Eater | Creature / Threat | Veil Forest | Shifting shadowy quadruped/arachnid silhouette with light-distorting aura. | Dark translucent noise shader, edge refraction | LOD0/1 | Capsule | Phase 05 | **PROTOTYPE** |

---

## 3. ASSET PRODUCTION PIPELINE WORKFLOW

```
+------------------+      +------------------+      +------------------+      +------------------+
|    BLENDER 3D    | ---> |   GLTF/GLB EXPORT| ---> | THREE.JS LOADER  | ---> | IN-ENGINE VERIFY |
| High/Low Poly    |      | Draco/Meshopt    |      | GLTFLoader       |      | Collision Bounds |
| PBR Materials    |      | Embedded Textures|      | Material Bindings|      | LOD Distance     |
| Rig & Animations |      | Custom Extras    |      | Memory Pooling   |      | Performance Cost |
+------------------+      +------------------+      +------------------+      +------------------+
```

1. **Draco & Meshopt Compression:** Production GLB models will utilize meshopt or Draco compression to minimize download size and GPU memory footprint.
2. **Texture Atlasing:** Environmental props share texture atlases (\(2048 \times 2048\) or \(4096 \times 4096\) BC7/Basis Universal) to minimize draw calls.
3. **Instancing:** Foliage, grass clumps, crystals, and small rocks must support `InstancedMesh` rendering for dense biomes.
