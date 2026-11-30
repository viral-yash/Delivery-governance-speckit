---
sourceKey: INGEST-63992AD738A9
originalPath: "stages/00-project-intake/sources/uploads/documents/constitution.md"
originalSha256: ca82c00bee31de66411cc321c56dd3e9c1ae04c3c638cdad8009e9d407585c6c
extractionTool: code-studio-source-ingestion@1.0.0
authority: derived-cache-only
---

# Normalized source: constitution.md

# Delivery Governance Platform — Constitution

Version: 1.0.0 · Ratified: 2026-11-02 · Owner: Delivery Excellence / PMO

This constitution governs every specification, plan, task and line of code for the Delivery Governance Platform. When a plan or task conflicts with a principle below, the principle wins; any exception must be written into the plan's *Complexity Tracking* table with a justification and an approver.

## Core Principles

### I. Governance over status reporting
The product exists to show whether each engagement is being delivered according to its approved baseline and controls, not to collect status narratives.
- Health MUST be computed from objective rules over recorded data (baseline, forecasts, controls, register items, defects, capacity, effort). Health MUST NOT be derived from checklist completion percentage.
- Every Red or Amber status MUST be explainable: the UI and API return the list of rules that fired, each linked to the record that caused it (control, register item, change request, milestone).
- A user can never set a project to Green when the rules say Red except through an Executive override that is time-boxed, justified and audited. The computed status always remains visible next to an override.

### II. Lightweight for the people doing the work
- Checklists use one-click answers (Yes / No / N/A / Later). Free text is required only when an answer is No, N/A, a deviation, an exception, a rejection or an override.
- Each engagement type has its own control set sized to 5–7 controls per stage (projects up to ~13 per phase). Adding a control to a template requires a stated failure mode it prevents.
- A routine phase or monthly review MUST be completable by a PM in under 10 minutes when nothing is wrong.

### III. Auditability and immutability
- Every create, update, submit, approve, reject, exception decision, override, reopen, import and configuration change writes an append-only audit event (who, role, when, what, before/after).
- Approved phase snapshots, approval records and audit events are immutable. Corrections are new records that reference the original; nothing is deleted or overwritten.
- Audit immutability MUST be enforced by the storage/API layer, not only by the UI.

### IV. Security and least privilege
- All access requires corporate single sign-on. No local passwords.
- Authorization is enforced server-side on every request using role + scope (which projects a user may see or act on). The UI only hides what the server would refuse anyway.
- Customer and commercial data (SOW values, rates) is confidential: never logged in plain text to client-side analytics, never exposed to users outside their scope, encrypted at rest and in transit.
- Evidence is stored as links to the corporate document repository; the platform does not store customer documents.

### V. Data quality at the edge
- Inputs are validated on both client and server with the same rules and clear, specific error messages.
- Missing or invalid source data is surfaced as a visible data-quality flag on the project, never silently defaulted.
- Imports are previewed before they are applied, are idempotent, and never overwrite governance records (answers, approvals, exceptions, register items, change requests, overrides).

### VI. Test-first for rules and workflows (NON-NEGOTIABLE)
- The health rules engine, phase gating, approval workflow, permission checks and import merge logic MUST have automated tests written before implementation, using the acceptance scenarios in `spec.md` and the worked examples in `business-rules.md`.
- Every user story has at least one end-to-end test covering its primary acceptance scenario.
- A change to a rule threshold default or rule logic requires an updated test and a changelog entry.

### VII. Accessible, consistent, executive-first UI
- WCAG 2.1 AA. Red/Amber/Green is always shown with shape + text, never color alone. Full keyboard operation.
- Summary before detail: every executive view leads with KPIs, then a ranked list, then drill-down.
- Works on desktop and tablet (≥ 768 px) and remains usable on phone width (≥ 360 px) for read-only views.

### VIII. Configuration over code
- RAG thresholds, control templates, engagement-type lifecycles, review cadence, evidence types and classification rules are configuration managed by the PMO Admin, versioned, and audited.
- Template changes never alter answers already recorded; projects stay on the template version they started a phase with until the phase is approved or the PMO migrates them explicitly.

### IX. Simplicity
- One deployable web application plus one API and one database unless the plan documents why more are needed.
- No new third-party dependency without a stated reason in `research.md`.
- Prefer platform capabilities of the chosen hosting environment (identity, storage, scheduling) over custom code.

## Quality Gates
1. **Spec gate**: no `[NEEDS CLARIFICATION]` markers remain in `spec.md` before `/speckit.plan`.
2. **Plan gate**: the plan's Constitution Check passes or every violation is listed in Complexity Tracking.
3. **Merge gate**: all tests green; rules-engine coverage ≥ 90% lines; no critical/high security findings; accessibility checks pass on changed screens.
4. **Release gate**: quickstart walkthrough (`quickstart.md`) passes end-to-end in a staging environment with production-like data volume (≥ 500 projects, ≥ 100 users).

## Governance
- Amendments require a pull request that updates this file, bumps the version (MAJOR for removed/redefined principles, MINOR for added principles, PATCH for wording) and is approved by the PMO lead and the engineering lead.
- All reviews must verify compliance with these principles.
