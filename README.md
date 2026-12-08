# Delivery Governance Platform — Spec Kit pack

Spec-driven development pack for GitHub Spec Kit. It turns the working prototype (Executive summary, engagement-specific control sets, DM approvals, rule-based RAG, workbook import) into a production web app for all DMs and PMs, with the app replacing the 2026 Delivery Dashboard workbook as system of record.

## Contents
```
.specify/memory/constitution.md                      ← principles and quality gates
specs/001-delivery-governance-platform/
  spec.md               ← feature spec: 12 user stories, FR/NFR, success criteria   (/speckit.specify, /speckit.clarify)
  business-rules.md     ← classification, lifecycle, gating, RAG rules, thresholds, 24 worked test cases
  control-catalog.md    ← all control sets: Project (83), Managed Capacity (18), Managed Service (18), Managed Staffing (17)
  data-model.md         ← entities, fields, append-only tables, indexes, validation
  ux-spec.md            ← screens, navigation, components, states, accessibility
  import-spec.md        ← workbook migration: tab detection, column mapping, quirks, expected counts
  contracts/api.md      ← REST contract (stack-neutral) incl. shared Health object
  plan-input.md         ← constraints, stack decisions to make, permission matrix, test strategy, slices, cut-over
  quickstart.md         ← end-to-end acceptance walkthrough with reference data
  checklists/requirements.md ← spec quality checklist
```

## How to use with Spec Kit
1. Initialise a repo: `uvx --from git+https://github.com/github/spec-kit.git specify init delivery-governance --ai <your agent>` (or `specify init --here` in an existing repo).
2. Copy `.specify/memory/constitution.md` over the generated one (or run `/speckit.constitution` and paste its content).
3. Create the feature: run `/speckit.specify` with the **Input** line from `spec.md`, then replace the generated `specs/001-…/spec.md` with this `spec.md` and copy the companion files into the same folder. Keep the folder name `001-delivery-governance-platform` (or rename consistently).
4. Run `/speckit.clarify` to resolve the five Open Questions (defaults are given).
5. Run `/speckit.plan` and paste: *"Use plan-input.md for constraints, the permission matrix, testing strategy, delivery slices and cut-over. Choose the stack per section 2 and record the rationale in research.md. Treat business-rules.md, control-catalog.md, data-model.md, ux-spec.md, import-spec.md and contracts/api.md as binding."*
6. Run `/speckit.tasks` (tasks are generated per user story; MVP = US1–US4 plus foundation).
7. Optional: `/speckit.analyze` to check consistency across spec, plan and tasks.
8. Run `/speckit.implement`, then validate with `quickstart.md`.

Tip: if your agent struggles with the size, implement by slice (plan-input.md §6) — run `/speckit.tasks` and `/speckit.implement` per user-story phase.

## Key decisions captured
- Engagement types and control sets: Project, Managed Capacity, Managed Service, Managed Staffing; steady-state stages are monthly reviews.
- N/A allowed on non-critical controls (with justification) and only on flagged critical controls.
- Health is rule-based, never checklist-completion-based; every Red/Amber links to its cause.
- Contract/SOW end dates never drive RAG or leadership highlights (information on the project page only).
- App becomes source of record after a one-time import; import can be disabled after cut-over.
- Stack left open; constraints and evaluation criteria in `plan-input.md`.

hello dost

<!-- Webhook sync verification 5 -->
