# TYNDALL — PROJECT DOCUMENT INDEX

**Version:** 1.0.0  
**Status:** Authoritative Document Registry  
**Last Updated:** Phase 00 (Repository Audit & Reconciliation)

---

## 1. Document Index Purpose

This document provides a single, unambiguous index of all project specifications, execution protocols, audit templates, technical architectures, and tracking frameworks for **TYNDALL**. Every file in the repository is cataloged here with its authoritative status, purpose, and relationship to other project documents.

---

## 2. Specification & AI Prompt Files (`docs/ai-prompts/`)

| File Path | Version / Size | Role & Purpose | Authoritative Status | Relationships / Precedence |
|:---|:---|:---|:---|:---|
| `docs/ai-prompts/00_MASTER_GAME_PRODUCTION_PROMPT.txt` | 214 lines (17.6 KB) | Concise executive master prompt defining project identity, creative direction, core systems, biomes, and rules. | **Authoritative (Core Charter)** | High-level summary of `master prompt.txt`; informs `PROJECT_MASTER_SPECIFICATION.md`. |
| `docs/ai-prompts/master prompt.txt` | 1745 lines (37.4 KB) | Full uncompressed master design specification with deep mechanics, level templates, AI state specs, and lore. | **Authoritative (Deep Design Bible)** | Deepens `00_MASTER_GAME_PRODUCTION_PROMPT.txt`; forms baseline for all level and system designs. |
| `docs/ai-prompts/01_PHASE_EXECUTION_PROTOCOL.txt` | 108 lines (5.5 KB) | Mandatory phased execution rules, phase gates, acceptance criteria, and stopping protocols. | **Absolute Operational Rule** | Takes precedence over all timing/scheduling instructions. Dictates **HOW** we build. |
| `docs/ai-prompts/02_IMPLEMENTATION_AUDIT_PROMPT.txt` | 38 lines (1.2 KB) | Independent technical verification protocol; prevents placeholder/mock reporting. | **Authoritative (Audit Standard)** | Governs code quality, API verification, and `IMPLEMENTATION_AUDIT.md`. |
| `docs/ai-prompts/03_GAMEPLAY_QUALITY_AUDIT_PROMPT.txt` | 32 lines (1.0 KB) | Lead gameplay director play-testing evaluation protocol. | **Authoritative (Audit Standard)** | Evaluates feel, immersion, controls, and puzzle fairness; governs `GAMEPLAY_QA.md`. |
| `docs/ai-prompts/04_VISUAL_RENDERING_AUDIT_PROMPT.txt` | 32 lines (1.2 KB) | Principal rendering engineer visual quality and ray-tracing evaluation protocol. | **Authoritative (Audit Standard)** | Evaluates materials, lighting, shaders, performance; governs `VISUAL_QA.md`. |
| `docs/ai-prompts/05_ANTIGRAVITY_WORKFLOW_README.txt` | 58 lines (3.0 KB) | Orchestration instructions for Antigravity AI agent setup and workflow commands. | **Operational Guide** | Directs directory structure, prompt injection, and human-in-the-loop gates. |
| `docs/ai-prompts/implementation  audit.txt` | 20 lines (603 B) | Unnumbered initial draft of technical audit prompt. | *Preserved Reference (Draft)* | Superseded by `02_IMPLEMENTATION_AUDIT_PROMPT.txt`. |
| `docs/ai-prompts/gameplay quality audit.txt` | 23 lines (601 B) | Unnumbered initial draft of gameplay quality audit prompt. | *Preserved Reference (Draft)* | Superseded by `03_GAMEPLAY_QUALITY_AUDIT_PROMPT.txt`. |
| `docs/ai-prompts/visual quality .txt` | 24 lines (753 B) | Unnumbered initial draft of visual quality audit prompt. | *Preserved Reference (Draft)* | Superseded by `04_VISUAL_RENDERING_AUDIT_PROMPT.txt`. |

---

## 3. Project Control Documents (`docs/`)

| Document | Purpose | Authority Level | Primary Consumer |
|:---|:---|:---|:---|
| [`docs/PROJECT_MASTER_SPECIFICATION.md`](file:///k:/tyndall/docs/PROJECT_MASTER_SPECIFICATION.md) | Unified reconciled master game specification (creative, technical, gameplay, world, narrative). | **Primary System Specification** | All engineering, design, and audio disciplines. |
| [`docs/PROJECT_DOCUMENT_INDEX.md`](file:///k:/tyndall/docs/PROJECT_DOCUMENT_INDEX.md) | This document: authoritative catalog of all specifications and trackers. | **Governance Index** | Project Lead & Autonomous Agents. |
| [`docs/SPECIFICATION_CONFLICTS.md`](file:///k:/tyndall/docs/SPECIFICATION_CONFLICTS.md) | Formally logged discrepancies across prompt files and their resolutions. | **Discrepancy Log** | Engineering & Direction. |
| [`docs/REPOSITORY_AUDIT.md`](file:///k:/tyndall/docs/REPOSITORY_AUDIT.md) | Comprehensive audit of environment, toolchains, files, runtime capabilities, and risks. | **Technical Baseline** | Engineering. |
| [`docs/TECHNICAL_ARCHITECTURE.md`](file:///k:/tyndall/docs/TECHNICAL_ARCHITECTURE.md) | Complete software architecture (WebGPU/Three.js, TSL, Rapier, optical sim, streaming, ECS/modular). | **Architectural Blueprint** | Engine & Gameplay Programmers. |
| [`docs/PRODUCTION_ROADMAP.md`](file:///k:/tyndall/docs/PRODUCTION_ROADMAP.md) | Milestone roadmap from Phase 00 through Phase 11 with delivery schedules and subphases. | **Production Schedule** | Game Director & Production Architect. |
| [`docs/PHASE_TRACKER.md`](file:///k:/tyndall/docs/PHASE_TRACKER.md) | Live state of each phase: status, tasks, criteria, test gates, approval status. | **Operational Control Board** | Development Studio & User (Approval Gatekeeper). |
| [`docs/ASSET_PRODUCTION_TRACKER.md`](file:///k:/tyndall/docs/ASSET_PRODUCTION_TRACKER.md) | Asset catalog with naming conventions, categories, LOD/collision states, and statuses. | **Asset Management** | Technical Art & Environment Design. |
| [`docs/QA_TRACKER.md`](file:///k:/tyndall/docs/QA_TRACKER.md) | Test suites, performance benchmarks, device profiles, known defects, and test logs. | **Quality Assurance** | QA Engineers & Auditors. |

---

## 4. Hierarchy of Authority

To eliminate ambiguity during development, the following hierarchy of authority is established:

```
                      +------------------------------------------+
                      |               USER DIRECTIVE             |
                      |     (Human-in-the-Loop Explicit Gate)    |
                      +------------------------------------------+
                                           |
                                           v
                      +------------------------------------------+
                      |       01_PHASE_EXECUTION_PROTOCOL        |
                      |   (HOW WE BUILD: Strict Phased Gates)    |
                      +------------------------------------------+
                                           |
                                           v
                      +------------------------------------------+
                      |      PROJECT_MASTER_SPECIFICATION        |
                      |      (WHAT WE BUILD: Reconciled Spec)    |
                      +------------------------------------------+
                                           |
                                           v
                      +------------------------------------------+
                      |       TECHNICAL_ARCHITECTURE & TRACKERS  |
                      |   (BLUEPRINT & MEASURED PERFORMANCE)     |
                      +------------------------------------------+
                                           |
                                           v
                      +------------------------------------------+
                      |            02 - 04 AUDIT PROMPTS         |
                      |      (HOW WE VERIFY: Independent QA)     |
                      +------------------------------------------+
```

1. **User Approvals:** No phase transitions without explicit user sign-off.
2. **Phase Execution Protocol:** Supersedes all eager execution instructions. Prevents uncontrolled monolithic code generation.
3. **Master Specification:** Supersedes partial or fragmented file descriptions.
4. **Technical Architecture:** Must reflect verified runtime APIs (no fabricated ray-tracing or unsupported WebGPU features).
