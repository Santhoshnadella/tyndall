# TYNDALL — SPECIFICATION CONFLICT & RESOLUTION REPORT

**Version:** 1.0.0  
**Phase:** 00 — Repository Audit & Reconciliation  
**Date:** 2026-11-27  
**Status:** Resolved & Documented

---

## 1. Overview

During the Phase 00 audit, all prompt files and documentation sources were systematically cross-referenced. Four primary conflicts and multiple secondary discrepancies were identified between the high-level summary prompt (`00_MASTER_GAME_PRODUCTION_PROMPT.txt`), the long-form prompt (`master prompt.txt`), the execution protocol (`01_PHASE_EXECUTION_PROTOCOL.txt`), and loose prompt snippets.

In accordance with our core production rules, no document has been silently discarded. All source files are preserved in `docs/ai-prompts/` and root, and all discrepancies are formally cataloged and resolved below.

---

## 2. Catalog of Conflicts & Resolutions

### Conflict 1: Immediate First Implementation vs. Strict Phase Gate Execution
* **Source A (`master prompt.txt`, lines 1681–1715):**  
  States under "25. THE FIRST EXECUTION INSTRUCTION": *"Begin immediately... Your first objective is to produce a working TYNDALL application with a functional WebGPU-first rendering setup, a beautiful first-person Veil Forest environment, a working player controller, visible hands, functional Aperture, mirror, beam, receiver, puzzle, and dramatic transformation."*
* **Source B (`01_PHASE_EXECUTION_PROTOCOL.txt`, lines 5–7, 40–43 & `00_MASTER_GAME_PRODUCTION_PROMPT.txt`, lines 208–210):**  
  States under "ABSOLUTE RULE": *"Work on ONE phase at a time. Do not start the next phase automatically... Start with PHASE 00 only. Inspect the repository and environment. Produce REPOSITORY_AUDIT.md, TECHNICAL_ARCHITECTURE.md and PRODUCTION_ROADMAP.md... Do not begin implementing later phases until the audit and proposed plan are reported. Then wait for approval to begin PHASE 01."*
* **Analysis:**  
  `master prompt.txt` Section 25 describes the final outcome of the vertical slice / initial milestone (combining what Phases 01, 02, 03, and 04 build up to in Phase 05) as if it were a single continuous task. Attempting to generate all of those systems at once violates the foundational rule against monolithic, untested code dumps.
* **Resolution:**  
  **`01_PHASE_EXECUTION_PROTOCOL.txt` takes precedence.** Phase 00 is strictly dedicated to repository audit, specification reconciliation, technical architecture, and project control system setup. No gameplay or engine code is to be generated in Phase 00. The features described in `master prompt.txt` Section 25 will be built systematically across Phases 01–05, culminating in the Phase 05 Vertical Slice.

---

### Conflict 2: Full Campaign Scope (~28 Hours, 15 Regions) vs. Vertical Production Reality
* **Source A (`master prompt.txt`, Section 10 & `00_MASTER_GAME_PRODUCTION_PROMPT.txt`, line 124):**  
  Specifies 28 hours of main-story campaign, 5 biomes, 15 regions, 15 side quests, 20 optical mysteries, 12 ancient monuments, 30 memory fragments, 5 optional major creature encounters.
* **Source B (`05_ANTIGRAVITY_WORKFLOW_README.txt`, line 58 & `01_PHASE_EXECUTION_PROTOCOL.txt`, line 76):**  
  Explicitly clarifies: *"The 28-hour campaign and five-biome scope are long-term goals, not a one-month promise."* Furthermore, Phase 07 requires: *"Do not create empty placeholder regions and claim completion."*
* **Analysis:**  
  Claiming that a web-based Three.js game immediately has a 28-hour campaign would be false advertising. The design must accommodate the full 28-hour macro-structure in data and lore, while physical implementation follows strict vertical gating.
* **Resolution:**  
  The 28-hour structure and 15 regions are documented in `docs/PROJECT_MASTER_SPECIFICATION.md` as the **Macro-Design Target**. Actual game development proceeds through vertical milestones:
  1. Phase 01–04: Foundational systems & Veil Forest environment sandbox.
  2. Phase 05: Complete playable 20–30 minute vertical slice (`E01 — The First Dawn`).
  3. Phase 06: Master geography and streaming architecture.
  4. Phase 07: Biome-by-biome expansion, gated with individual user approvals per biome.

---

### Conflict 3: Duplicate and Truncated Audit Files
* **Source A:** `02_IMPLEMENTATION_AUDIT_PROMPT.txt`, `03_GAMEPLAY_QUALITY_AUDIT_PROMPT.txt`, `04_VISUAL_RENDERING_AUDIT_PROMPT.txt`.
* **Source B:** `implementation  audit.txt`, `gameplay quality audit.txt`, `visual quality .txt`.
* **Analysis:**  
  The unnumbered files in root are preliminary, unformatted draft snippets (20–24 lines) lacking specific report deliverables. The numbered files (`02_`, `03_`, `04_`) define formal output files (`IMPLEMENTATION_AUDIT.md`, `GAMEPLAY_QA.md`, `VISUAL_QA.md`), ranked top-10 defect logs, and strict anti-fabrication standards.
* **Resolution:**  
  The numbered files are designated as the **Authoritative Audit Protocols**. The unnumbered draft files are archived and cataloged as historical drafts in `docs/PROJECT_DOCUMENT_INDEX.md`.

---

### Conflict 4: Hardware Ray Tracing Claims vs. WebGPU / WebGL 2 Reality
* **Source A (`master prompt.txt` title & Header):**  
  *"AAA-STYLE RAY-TRACING-FOCUSED OPEN-WORLD GAME"*
* **Source B (`00_MASTER_GAME_PRODUCTION_PROMPT.txt`, lines 23–32 & `04_VISUAL_RENDERING_AUDIT_PROMPT.txt`, lines 29):**  
  *"Important: WebGPU does not automatically mean hardware ray tracing. Do not claim hardware-accelerated ray tracing unless a verified supported API and implementation are actually used... Do not call a raster or screen-space effect hardware ray tracing."*
* **Analysis:**  
  WebGPU standard (W3C WebGPU specification) as currently implemented across Chromium / WebKit / Gecko provides compute and raster pipelines (`GPURenderPipeline`, `GPUComputePipeline`), but hardware ray-tracing extensions (e.g. Vulkan VK_KHR_ray_tracing equivalents in WebGPU) are experimental, non-standard, or behind experimental origin trial flags. Claiming native DXR/VK_KHR hardware RT in production web builds would violate our core rule against fabricating technical capabilities.
* **Resolution:**  
  Adopt a **hybrid rendering architecture**:
  1. Primary rasterization via Three.js `WebGPURenderer` (with automatic `WebGLRenderer` fallback).
  2. Verified screen-space and compute ray-marching techniques: Screen-Space Reflections (SSR), Screen-Space Ambient Occlusion (SSAO), compute-based ray-marched optical beam simulation, Signed Distance Field (SDF) ambient occlusion, and reflection probes.
  3. An optional progressive path-tracing compute pass for static cinematic previews and photography mode.
  4. Full transparency: All technical docs will explicitly differentiate between compute/screen-space ray-marching and native hardware ray-tracing.

---

### Conflict 5: Engine File and Module Naming Conventions
* **Source A (`master prompt.txt`, lines 262–324):**  
  Proposed a directory layout including `src/UI/` (capitalized) and `src/environments/veil-forest/` alongside `src/engine/rendering/`.
* **Source B (Standard TypeScript / Web Development Best Practices):**  
  Mixed casing (`src/UI/` vs `src/core/`) creates cross-platform path resolution defects between case-insensitive Windows and case-sensitive Linux/macOS deploy targets.
* **Resolution:**  
  Adopt strict lowercase kebab-case or camelCase conventions across `src/`:
  - `src/ui/` (standardized to lowercase).
  - Explicit module aliases in `vite.config.ts` (`@core`, `@engine`, `@gameplay`, `@world`, `@ui`, `@shaders`).

---

## 3. Summary of Authoritative Standards

1. **Building Approach:** `01_PHASE_EXECUTION_PROTOCOL.txt` is absolute law. Development proceeds phase-by-phase. No premature jumping to future phases.
2. **Quality & Audit Standard:** Audit prompts `02`, `03`, `04` govern all milestone verifications.
3. **Master Reference:** `docs/PROJECT_MASTER_SPECIFICATION.md` is the single source of truth for design, mechanics, and systems.
