TYNDALL PROMPT PACK — HOW TO USE THESE FILES

FILES
00_MASTER_GAME_PRODUCTION_PROMPT.txt
The permanent game vision, technical specification, gameplay systems, world design and required deliverables.

01_PHASE_EXECUTION_PROTOCOL.txt
The execution rules. This is what prevents the coding agent from trying to build the entire game in one uncontrolled pass.

02_IMPLEMENTATION_AUDIT_PROMPT.txt
Use this to inspect whether the implemented game really matches the specification.

03_GAMEPLAY_QUALITY_AUDIT_PROMPT.txt
Use this to evaluate the actual player experience.

04_VISUAL_RENDERING_AUDIT_PROMPT.txt
Use this to evaluate the actual rendered image, rendering techniques and performance.

RECOMMENDED ANTIGRAVITY SETUP

1. Open the existing TYNDALL project folder in Antigravity.
2. Create a folder named docs/ai-prompts/ in the project.
3. Copy all six files into docs/ai-prompts/.
4. Open the master prompt and provide it to the agent as the permanent project specification. If the environment supports project rules or persistent instructions, reference this file there.
5. Provide the phase execution protocol as the active execution instruction.
6. Tell the agent to execute PHASE 00 only.
7. Review its repository audit and architecture proposal.
8. Approve PHASE 01 explicitly.
9. Continue one phase at a time.
10. Run the implementation audit at the end of each major phase.
11. Run gameplay and visual audits at relevant milestones.
12. Keep the prompt files in version control so the project direction is preserved.

THE MOST IMPORTANT COMMAND TO GIVE THE AGENT

"Read docs/ai-prompts/00_MASTER_GAME_PRODUCTION_PROMPT.txt and docs/ai-prompts/01_PHASE_EXECUTION_PROTOCOL.txt completely. Treat them as the project specification and execution contract. Work on PHASE 00 only. Inspect the existing repository and environment, produce the required audit and architecture documents, report evidence and stop. Do not implement PHASE 01 or later until I explicitly approve."

HOW TO CONTINUE AFTER EACH PHASE

After reviewing the report, send:

" I approve PHASE [number]. Execute only the next phase according to the phase execution protocol. First inspect the current repository state, preserve working code, implement the phase, run the project and relevant tests, update documentation, report evidence and stop for approval."

If the phase fails acceptance, send:

"Do not advance. Fix the failed acceptance criteria for PHASE [number], run the relevant tests again, document the evidence and stop."

IMPORTANT PRODUCTION RULES

- Do not ask the agent to build all 11 phases in one run.
- Do not accept files created as proof of working gameplay.
- Do not accept a successful TypeScript build as proof of a working game.
- Require actual runtime testing.
- Require evidence for ray tracing claims.
- Keep a playable build at each milestone.
- Use subphases when a phase is too large.
- Commit or back up working milestones before risky changes.
- The 28-hour campaign and five-biome scope are long-term goals, not a one-month promise.
