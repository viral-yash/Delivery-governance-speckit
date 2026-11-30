# Requirements And Flow

## Requirements Overview

The Delivery Governance Platform is required to replace the manual 2026 Delivery Dashboard Excel workbook as the authoritative system of record for governing application development, modernization, managed capacity, managed service, and managed staffing engagements. Today, Delivery Managers (DMs) maintain separate workbook tabs across ~160 active engagements and ~60 customers, preventing leadership from identifying at-risk customers, root causes, corrective action owners, and gate approval states in under a minute, and leaving delivery fundamentals inconsistently verified.

This document establishes the approved capability boundary and solution obligations from the governed Project Intake specifications. It progresses through Artifact Control And Source Boundary to lock governing sources; Business Goals And Solution Intent to define measurable outcomes, participating actors, scope dispositions, and twelve business modules (`MOD-001`, `MOD-002`, `MOD-003`, `MOD-004`, `MOD-005`, `MOD-006`, `MOD-007`, `MOD-008`, `MOD-009`, `MOD-010`, `MOD-011`, `MOD-012`); Solution Requirements to specify every typed obligation (`REQ-*`), behavioral flow (`FLOW-*`), business rule (`RULE-*`), and acceptance outcome (`AC-*`); Quality Attributes (`QAR-*`); Non-Functional Requirements (`NFR-*`); and Open Items (`OPEN-REQ-*`) awaiting stakeholder confirmation.

## Artifact Control And Source Boundary

This artifact is governed by the ratified Delivery Governance Platform constitution and normative feature, business-rule, control-catalog, data-model, UX, import, API, planning-input, and acceptance-walkthrough documents staged in Project Intake. All obligations, constraints, and open matters trace directly to those sources; no external assumptions or downstream architecture choices are introduced here.

- Scope target: Delivery Governance Platform (Release 1 — production web application replacing the 2026 Delivery Dashboard workbook)
- Baseline or status: draft
- Last updated: 2026-11-26
- Accountable owner: Delivery Excellence / PMO (Business Analyst author)

| Source | Locator | Authority / Use |
|---|---|---|
| `stages/00-project-intake/sources/uploads/documents/constitution.md` | Core Principles I–IX; Quality Gates 1–4 | Binding governance principles, immutability, security, test-first mandate, accessibility, and configuration-over-code rules |
| `stages/00-project-intake/sources/uploads/documents/spec.md` | Context; Roles; User Scenarios US1–US12; Edge Cases; Functional Requirements; Non-Functional Requirements; Success Criteria; Out of Scope; Open Questions | Binding feature scope, actor definitions, user scenarios, functional/non-functional obligations, success criteria, and open questions |
| `stages/00-project-intake/sources/uploads/documents/business-rules.md` | Sections 1–9 (BR-1.1, BR-2.1 to BR-2.8, BR-3.1 to BR-3.4, BR-4.1 to BR-4.11, BR-5, Section 6 thresholds, BR-7, BR-8, Section 9 worked examples) | Binding classification order, phase lifecycle and state machine, validation, RAG health computation rules, thresholds, trend, and override rules |
| `stages/00-project-intake/sources/uploads/documents/control-catalog.md` | Summary; Project (`adm-standard-v1`); Managed Capacity (`capacity-v1`); Managed Service (`service-v1`); Managed Staffing (`staffing-v1`); Design notes | Binding v1.0 seed control sets, critical control markers, N/A eligibility, evidence recommendations, and methodology flags |
| `stages/00-project-intake/sources/uploads/documents/data-model.md` | Sections 1–10; Append-only entities | Binding domain entities, attributes, enumerations, append-only immutability boundaries, and field validation limits |
| `stages/00-project-intake/sources/uploads/documents/ux-spec.md` | Sections 1–14 | Supporting and binding interaction, screen capability, KPI filter, grouping, deep-link, and WCAG 2.1 AA presentation obligations |
| `stages/00-project-intake/sources/uploads/documents/import-spec.md` | Sections 1–8 | Binding workbook tab detection, column mapping, alias/people normalization, parsing quirks, idempotency, and reference acceptance counts |
| `stages/00-project-intake/sources/uploads/documents/api.md` | Conventions; Endpoints; Health object | Binding role-scope access enforcement, optimistic concurrency, error semantics, audit-per-mutation expectation, and shared Health payload shape |
| `stages/00-project-intake/sources/uploads/documents/plan-input.md` | Section 1 Fixed constraints; Section 4 Permission matrix; Section 6 Delivery slices; Section 7 Cut-over plan | Binding operating constraints (Entra ID SSO, M365/Teams embedding, no Power BI, scale targets) and authoritative permission matrix |
| `stages/00-project-intake/sources/uploads/documents/quickstart.md` | Test users; Sections A–L | Supporting end-to-end acceptance scenarios and release-gate verification journeys |
| `stages/00-project-intake/sources/uploads/documents/requirements.md` | Content quality; Requirement completeness; Feature readiness | Supporting checklist confirming 5 open questions require clarification resolution |

## Business Goals And Solution Intent

Delivery leadership currently lacks a fast, trustworthy view of which customers and engagements are at risk, why they are at risk, who owns remediation, and whether delivery gates have been verified. Meanwhile, DMs and PMs maintain fragmented spreadsheets with inconsistent validation and no tamper-proof governance history. The solution establishes a lightweight, rule-driven governance system of record that verifies delivery fundamentals at each gate, computes explainable Red/Amber/Green health from objective delivery evidence, and replaces the 2026 Delivery Dashboard workbook after an idempotent migration.

- Problem or opportunity: Today DMs maintain one Excel workbook with a tab per DM across ~160 engagements and ~60 customers; leadership cannot see in under a minute which customers and engagements are at risk, why, and what is being done, and delivery fundamentals are not verified consistently.
- Business context / why now: Productionize a validated prototype into a single governed web application for all DMs, PMs, Executives, Account Managers, and PMO Admins, replacing the 2026 Delivery Dashboard workbook as system of record.
- Solution intent: Deliver an executive-first, customer-drill-down portfolio view backed by engagement-type-specific phase/stage checklists, DM gate approvals, objective rule-based RAG computation, baseline and change control, a risk/issue/dependency/action register, periodic status/metric tracking, immutable auditability, and one-time workbook import.
- Beneficiaries and stakeholders: Delivery Heads / VPs / BU Heads (Executives), Delivery Managers (DMs), Project Managers (PMs), Account Managers, and PMO Admins across India and US delivery teams.

| Goal ID | Business Goal | Intended Outcome / Value | Success Measure | Priority | Source |
|---|---|---|---|---|---|
| `BG-001` | Enable rapid executive risk identification and root-cause drill-down | Leadership identifies at-risk customers and engagements, firing rules, corrective action owners, due dates, and DM gate approval status in seconds | `SC-001`: 9 of 10 executives in usability testing answer all 5 diagnostic questions within 30 seconds per customer; `SC-005`: 100% of Red/Amber statuses in leadership views link to at least one source record | must | `stages/00-project-intake/sources/uploads/documents/spec.md` (Context, US1, SC-001, SC-005) |
| `BG-002` | Enforce lightweight, consistent delivery gate governance across engagement types | PMs complete tailored phase/stage checklists and monthly steady-state reviews rapidly without narrative overhead; DMs review and decide gates promptly | `SC-002`: PMs complete a routine monthly review or clean phase in at most 5 min median and at most 10 min p90; `SC-003`: within 60 days of go-live, at least 90% of active engagements have current phase checklists started and at least 80% of submitted gates are decided by DMs within 3 business days | must | `stages/00-project-intake/sources/uploads/documents/spec.md` (US2, US3, SC-002, SC-003); `stages/00-project-intake/sources/uploads/documents/constitution.md` (Principle II) |
| `BG-003` | Replace the 2026 Delivery Dashboard Excel workbook as the sole system of record | All active engagements, customers, people, and baseline health records are migrated cleanly and maintained exclusively in the platform with immutable audit history | `SC-004`: Excel workbook retired within 30 days of go-live with 100% of active engagements maintained in-app; `SC-006`: zero audit events or approval records modified or deleted; `SC-007`: reference workbook import reproduces exact counts (159 engagements, 63 customers) and re-import yields zero changes | must | `stages/00-project-intake/sources/uploads/documents/spec.md` (US4, US9, US10, SC-004, SC-006, SC-007); `stages/00-project-intake/sources/uploads/documents/import-spec.md` (Section 8) |
| `BG-004` | Support enterprise scale and responsive multi-region adoption across India and US teams | Platform sustains peak month-end review concurrency and 3-year portfolio growth without degrading response times | `SC-008`: Meets NFR-001 load targets (at most 2s executive/group render p95, at most 500ms checklist answer save p95) at 1,000 engagements and 200 concurrent users | must | `stages/00-project-intake/sources/uploads/documents/spec.md` (NFR-001, SC-008); `stages/00-project-intake/sources/uploads/documents/plan-input.md` (Section 1) |

### Actors And Personas

Governance participation spans five distinct business roles, and a single person may hold multiple roles simultaneously (for example, DM on some engagements and PM on others). Access scope is strictly bound to assigned engagements, customers, or configured service lines, while corporate SSO authenticates all users without local passwords.

| Actor / Persona | Goal | Responsibilities / Access Need | Related Modules | Source |
|---|---|---|---|---|
| Project Manager (PM) | Complete phase/stage checklists, track milestones/metrics, and manage risks and changes efficiently | Assigned-project scope only: answer controls, log deviations and exception requests, submit phases, start recurring review periods, update milestones/forecasts/effort/capacity/quality, manage register items, raise change requests, submit periodic status updates, and view project audit trail | `MOD-001`, `MOD-002`, `MOD-003`, `MOD-006`, `MOD-007`, `MOD-008`, `MOD-011` | `stages/00-project-intake/sources/uploads/documents/spec.md` (Roles, US2, US5–US8); `stages/00-project-intake/sources/uploads/documents/plan-input.md` (Section 4) |
| Delivery Manager (DM) | Govern delivery quality across their book of engagements and decide phase gates promptly | Book-scoped (assigned as DM): view portfolio/book summary, create/edit engagements, reassign PM/DM, change engagement type with reason, authorize/decline critical exceptions, approve/reject submitted gates, approve baselines and change requests, close/cancel engagements, manage register items, submit status updates | `MOD-001`, `MOD-002`, `MOD-003`, `MOD-004`, `MOD-006`, `MOD-007`, `MOD-008`, `MOD-009`, `MOD-011` | `stages/00-project-intake/sources/uploads/documents/spec.md` (Roles, US3, US4, US7); `stages/00-project-intake/sources/uploads/documents/plan-input.md` (Section 4) |
| Executive (Delivery head, VP, BU head) | Identify at-risk customers and engagements rapidly, verify remediation ownership, and exercise time-boxed RAG overrides when warranted | All engagements (or configured service-line scope): view Executive summary, group pages, engagement details, global audit trail, and read-only settings; apply/clear time-boxed RAG overrides; reopen latest approved phase by exception | `MOD-001`, `MOD-004`, `MOD-005`, `MOD-009`, `MOD-011`, `MOD-012` | `stages/00-project-intake/sources/uploads/documents/spec.md` (Roles, US1, US5, US10, FR-029, FR-055); `stages/00-project-intake/sources/uploads/documents/plan-input.md` (Section 4) |
| Account Manager (Client partner) | Monitor delivery health and risks across their assigned customers | Customer-scoped read-only access (pending confirmation in `OPEN-REQ-002` on register item creation): view Executive summary, customer group pages, engagement health/details, and exports within customer scope | `MOD-001`, `MOD-005`, `MOD-009`, `MOD-011` | `stages/00-project-intake/sources/uploads/documents/spec.md` (Roles, FR-003, FR-090, Open Questions #2); `stages/00-project-intake/sources/uploads/documents/plan-input.md` (Section 4) |
| PMO Admin | Configure governance rules/templates, manage users/roles, execute workbook migration, and maintain system integrity | All engagements: manage users/role assignments/scopes, reference lists, classification rules, RAG thresholds, versioned control templates; run and disable workbook imports; apply data-correction edits; reassign gate approver; reopen approved phase by exception; view global audit; support "View as" | `MOD-001`, `MOD-002`, `MOD-003`, `MOD-004`, `MOD-006`, `MOD-007`, `MOD-010`, `MOD-011`, `MOD-012` | `stages/00-project-intake/sources/uploads/documents/spec.md` (Roles, US9, US10, US11, FR-005, FR-014, FR-033, FR-044, FR-120, FR-121, FR-122, FR-123); `stages/00-project-intake/sources/uploads/documents/plan-input.md` (Section 4) |

### Scope

Release 1 delivers the full governance, health-computation, executive reporting, migration, and administration lifecycle needed to retire the 2026 Delivery Dashboard workbook. Financial accounting, deep resourcing, external tool integrations, native mobile apps, and external customer logins are explicitly excluded from Release 1.

| Scope ID | Disposition | Boundary Item | Rationale / Goal References | Priority | Source |
|---|---|---|---|---|---|
| `SCP-001` | in-scope | Corporate SSO authentication, multi-role assignment, server-side scope enforcement, and PMO support impersonation ("View as") | Protects confidential customer/commercial data and enforces least-privilege governance (`BG-001`, `BG-002`, `BG-003`) | must | `stages/00-project-intake/sources/uploads/documents/spec.md` (Functional Requirements A: FR-001, FR-002, FR-003, FR-004, FR-005); `stages/00-project-intake/sources/uploads/documents/constitution.md` (Principle IV) |
| `SCP-002` | in-scope | Customer and Engagement master data management as system of record, including engagement-type auto-classification and lifecycle initialization | Replaces workbook tabs with normalized customer and SOW-level engagement records (`BG-003`) | must | `stages/00-project-intake/sources/uploads/documents/spec.md` (US4, Functional Requirements B); `stages/00-project-intake/sources/uploads/documents/business-rules.md` (Section 1) |
| `SCP-003` | in-scope | Engagement-type-specific phase/stage checklists, evidence links, deviations, critical control exceptions, recurring monthly reviews, and DM gate approvals | Core governance control loop verifying delivery fundamentals across Project, Managed Capacity, Managed Service, and Managed Staffing (`BG-002`) | must | `stages/00-project-intake/sources/uploads/documents/spec.md` (US2, US3, US8, Functional Requirements C and D); `stages/00-project-intake/sources/uploads/documents/control-catalog.md` |
| `SCP-004` | in-scope | Objective rule-based RAG health engine, dimension indicators, weekly trend snapshots, time-boxed Executive overrides, baseline/change control, milestones, register, and periodic status/metrics | Provides explainable, non-manipulable health diagnostics linked to source records (`BG-001`, `BG-002`) | must | `stages/00-project-intake/sources/uploads/documents/spec.md` (US5, US6, US7, US8, Functional Requirements E, F, G, H); `stages/00-project-intake/sources/uploads/documents/business-rules.md` (Sections 4–8) |
| `SCP-005` | in-scope | Executive summary portfolio dashboard, service-line toggle, grouped views (Customer, DM, BDL, Engagement type, Service line), and drill-down group pages | Delivers sub-30-second executive visibility into at-risk customers and root causes (`BG-001`) | must | `stages/00-project-intake/sources/uploads/documents/spec.md` (US1, Functional Requirements I); `stages/00-project-intake/sources/uploads/documents/ux-spec.md` (Sections 3–4) |
| `SCP-006` | in-scope | Idempotent 2026 Delivery Dashboard `.xlsx`/`.xlsm` import with preview, normalization, data-quality flagging, and post-cutover disable switch | Enables clean migration and workbook retirement within 30 days (`BG-003`) | must | `stages/00-project-intake/sources/uploads/documents/spec.md` (US9, Functional Requirements J); `stages/00-project-intake/sources/uploads/documents/import-spec.md` |
| `SCP-007` | in-scope | Immutable append-only audit trail, scoped `.xlsx`/`.csv` exports, notifications/reminders, and PMO Admin configuration (thresholds, versioned templates, reference lists, users) | Ensures 7-year compliance, configurability without code changes, and timely action reminders (`BG-002`, `BG-003`) | must | `stages/00-project-intake/sources/uploads/documents/spec.md` (US10, US11, US12, Functional Requirements K and L) |
| `SCP-008` | boundary-constraint | SOW/contract end dates must never drive RAG or appear as risks, KPIs, or highlights in leadership views (informational banner for PM/DM on engagement page only) | Explicit business decision (2026-11-02) preventing commercial date noise from distorting delivery health (`BG-001`) | must | `stages/00-project-intake/sources/uploads/documents/spec.md` (FR-053, Edge Cases); `stages/00-project-intake/sources/uploads/documents/business-rules.md` (BR-4.1.3) |
| `SCP-009` | boundary-constraint | Browser-accessible responsive web application embeddable as a Microsoft Teams tab or SharePoint page link, storing evidence as URLs to SharePoint/OneDrive with no Power BI dependency | Fits existing Microsoft 365 workplace tooling without duplicating document storage (`BG-004`) | must | `stages/00-project-intake/sources/uploads/documents/plan-input.md` (Section 1); `stages/00-project-intake/sources/uploads/documents/constitution.md` (Principle IV) |
| `SCP-010` | out-of-scope | Financial actuals, invoicing, margin, revenue recognition, and multi-currency FX conversion in Release 1 | SOW values are summed per currency only; financial accounting belongs to corporate finance systems (`BG-003`) | not-applicable | `stages/00-project-intake/sources/uploads/documents/spec.md` (Out of Scope, Edge Cases, Assumptions) |
| `SCP-011` | out-of-scope | Resource management/allocation beyond FTE counts and open roles, and live integrations with timesheets, ITSM, test management, or CRM in Release 1 | PMs enter effort, defect, and FTE figures manually in Release 1; integrations deferred to later releases (`BG-002`) | not-applicable | `stages/00-project-intake/sources/uploads/documents/spec.md` (Assumptions, Out of Scope) |
| `SCP-012` | out-of-scope | Native mobile apps and external customer-facing access | Responsive web covers read-only mobile consumption; governance is internal to delivery teams (`BG-004`) | not-applicable | `stages/00-project-intake/sources/uploads/documents/spec.md` (Out of Scope); `stages/00-project-intake/sources/uploads/documents/constitution.md` (Principle VII) |

### Module Catalog

Approved in-scope capability is organized into twelve cohesive business modules separating identity, master data, checklist execution, gate approvals, health rules, baseline/change control, register management, periodic metrics, executive views, workbook migration, audit/notifications/exports, and PMO administration.

| Module ID | Name | Business Responsibility | Related Scope IDs | Primary Actors | Related Modules / External Dependencies | Source |
|---|---|---|---|---|---|---|
| `MOD-001` | Identity, Access & Scope Governance | Corporate SSO authentication, multi-role and scope resolution, server-side authorization enforcement, and audited PMO "View as" impersonation | `SCP-001`, `SCP-009` | PM, DM, Executive, Account Manager, PMO Admin | Corporate SSO (Microsoft Entra ID); consumed by `MOD-002`, `MOD-003`, `MOD-004`, `MOD-005`, `MOD-006`, `MOD-007`, `MOD-008`, `MOD-009`, `MOD-010`, `MOD-011`, `MOD-012` | `stages/00-project-intake/sources/uploads/documents/spec.md` (Functional Requirements A); `stages/00-project-intake/sources/uploads/documents/plan-input.md` (Section 1, Section 4) |
| `MOD-002` | Customer & Engagement Master Data | Customer deduplication/aliases, engagement creation/maintenance, engagement-type suggestion and manual override, PM/DM assignment history, and closure/cancellation | `SCP-002` | DM, PM, PMO Admin | `MOD-001`, `MOD-003`, `MOD-006`, `MOD-011`, `MOD-012` | `stages/00-project-intake/sources/uploads/documents/spec.md` (US4, Functional Requirements B); `stages/00-project-intake/sources/uploads/documents/business-rules.md` (Section 1) |
| `MOD-003` | Lifecycle, Checklists & Deviations | Engagement-type phase/stage slots, proportional date planning, one-click control responses, evidence links, backfillable pre-onboarding phases, recurring monthly periods, and checklist deviations | `SCP-003`, `SCP-008` | PM, DM, PMO Admin | `MOD-001`, `MOD-002`, `MOD-004`, `MOD-005`, `MOD-007`, `MOD-011`, `MOD-012` | `stages/00-project-intake/sources/uploads/documents/spec.md` (US2, Functional Requirements C); `stages/00-project-intake/sources/uploads/documents/control-catalog.md` |
| `MOD-004` | Gate Approvals & Exceptions | DM approval queue, submission validation enforcement, critical-control exception decisions, gate approval/rejection, immutable phase snapshots, approver reassignment, and exception reopening | `SCP-003` | DM, PM, Executive, PMO Admin | `MOD-001`, `MOD-003`, `MOD-005`, `MOD-011` | `stages/00-project-intake/sources/uploads/documents/spec.md` (US3, Functional Requirements D); `stages/00-project-intake/sources/uploads/documents/business-rules.md` (Section 2, Section 3) |
| `MOD-005` | Health Rules, Trends & Overrides | Deterministic RAG computation across eight dimensions, linked root-cause reasons, weekly snapshot trends, SOW end-date exclusion rule, and time-boxed Executive overrides | `SCP-004`, `SCP-008` | Executive, DM, PM, Account Manager, PMO Admin | `MOD-002`, `MOD-003`, `MOD-004`, `MOD-006`, `MOD-007`, `MOD-008`, `MOD-011`, `MOD-012` | `stages/00-project-intake/sources/uploads/documents/spec.md` (US5, Functional Requirements E); `stages/00-project-intake/sources/uploads/documents/business-rules.md` (Sections 4, 7, 8) |
| `MOD-006` | Baseline, Change Control & Milestones | Original baseline capture and lock, change requests with customer approval recording, approved baseline calculation, decision log entries, and milestone forecast/actual tracking | `SCP-004`, `SCP-008` | PM, DM, PMO Admin | `MOD-001`, `MOD-002`, `MOD-004`, `MOD-005`, `MOD-011` | `stages/00-project-intake/sources/uploads/documents/spec.md` (US7, Functional Requirements F, FR-081); `stages/00-project-intake/sources/uploads/documents/data-model.md` (Section 3) |
| `MOD-007` | Risk, Issue, Dependency & Action Register | Material register item lifecycle, credible-mitigation validation for High/Critical items, unified display of checklist deviations, escalation, and closure | `SCP-004` | PM, DM, PMO Admin | `MOD-001`, `MOD-003`, `MOD-005`, `MOD-011` | `stages/00-project-intake/sources/uploads/documents/spec.md` (US6, Functional Requirements G); `stages/00-project-intake/sources/uploads/documents/business-rules.md` (BR-4.3, BR-4.4, BR-5) |
| `MOD-008` | Periodic Status Updates & Delivery Metrics | Cadence-driven PM status updates (overall health, budget, schedule, CSAT, escalations, post-prod defects, scope creep) and dated effort, capacity, and quality snapshots | `SCP-004` | PM, DM | `MOD-001`, `MOD-002`, `MOD-005`, `MOD-011` | `stages/00-project-intake/sources/uploads/documents/spec.md` (US8, Functional Requirements H); `stages/00-project-intake/sources/uploads/documents/business-rules.md` (BR-4.6, BR-4.7, BR-4.8) |
| `MOD-009` | Executive Portfolio & Group Views | Service-line toggle summary, interactive KPI filter tiles, multi-dimension grouped health table, worst-first group drill-down pages, My Work queue, and data-freshness header | `SCP-005`, `SCP-008`, `SCP-009` | Executive, Account Manager, DM, PM, PMO Admin | `MOD-001`, `MOD-005`, `MOD-007`, `MOD-010`, `MOD-011` | `stages/00-project-intake/sources/uploads/documents/spec.md` (US1, Functional Requirements I); `stages/00-project-intake/sources/uploads/documents/ux-spec.md` (Sections 2, 3, 4, 8, 9) |
| `MOD-010` | Workbook Migration & Import | `.xlsx`/`.xlsm` tab detection, regex column mapping, customer/people normalization, raw-value date/currency parsing, preview diffing, idempotent apply, and cut-over disable control | `SCP-006` | PMO Admin | `MOD-001`, `MOD-002`, `MOD-003`, `MOD-005`, `MOD-006`, `MOD-007`, `MOD-008`, `MOD-011`, `MOD-012` | `stages/00-project-intake/sources/uploads/documents/spec.md` (US9, Functional Requirements J); `stages/00-project-intake/sources/uploads/documents/import-spec.md` |
| `MOD-011` | Audit Trail, Exports & Notifications | Immutable append-only audit log with hash-chain integrity, scope-filtered `.xlsx`/`.csv` exports, and actionable in-app and email/Teams notifications with preferences | `SCP-007`, `SCP-009` | All authenticated roles (scoped); PMO Admin, Executive (global audit) | `MOD-001`, `MOD-002`, `MOD-003`, `MOD-004`, `MOD-005`, `MOD-006`, `MOD-007`, `MOD-008`, `MOD-009`, `MOD-010`, `MOD-012`; Corporate mail / Teams notification channel | `stages/00-project-intake/sources/uploads/documents/spec.md` (US10, US12, Functional Requirements K) |
| `MOD-012` | PMO Configuration & Administration | Management of users/roles/scopes, RAG threshold settings with cross-field validation, versioned control templates, reference lists, summary-group mappings, and classification rules | `SCP-007` | PMO Admin, Executive (read-only settings) | `MOD-001`, `MOD-002`, `MOD-003`, `MOD-005`, `MOD-009`, `MOD-011` | `stages/00-project-intake/sources/uploads/documents/spec.md` (US11, Functional Requirements L) |

## Solution Requirements

Each business obligation below is uniquely owned by its primary module (`MOD-001` through `MOD-012`) or placed under `Cross-Cutting` when it spans multiple modules. Behavioral obligations define ordered `FLOW-*` steps, decision points, validations, and recovery paths; non-behavioral data or constraint obligations mark flow applicability as `not-applicable` with rationale.

### `MOD-001` - Identity, Access & Scope Governance

#### `REQ-001` - Corporate SSO Authentication and Multi-Role Scope Enforcement

| Requirement Field | Definition |
|---|---|
| ID | `REQ-001` |
| Type | security-privacy-compliance |
| Name | Corporate SSO Authentication and Multi-Role Scope Enforcement |
| Owning Module(s) | `MOD-001` |
| Related Goal / Scope IDs | `BG-001`, `BG-002`, `BG-003`; `SCP-001`, `SCP-009` |
| Primary Actor(s) | PM, DM, Executive, Account Manager, PMO Admin |
| Requirement | The platform must authenticate all users exclusively via corporate single sign-on (Microsoft Entra ID; no local passwords), support multiple concurrent role assignments per user across PM, DM, Executive, Account Manager, and PMO Admin, enforce role and scope authorization server-side on every request, and mask out-of-scope resources as non-existent (HTTP 404) while providing an audited, clearly bannered "View as" support mode strictly for PMO Admin. |
| Acceptance Criteria | `AC-001`: Unauthenticated requests are rejected (HTTP 401) and no local password authentication path exists; `AC-002`: An Account Manager or PM/DM requesting an out-of-scope engagement receives HTTP 404 indistinguishable from a missing ID; `AC-003`: A user holding both DM and PM roles has DM permissions on their book and PM permissions on assigned PM engagements; `AC-004`: A user with no assigned role sees an empty state explaining how to request access; `AC-005`: PMO Admin "View as" displays a persistent impersonation banner and records `impersonatedBy` on every resulting audit event. |
| Flow Applicability | behavioral |
| Preconditions | User possesses an active corporate Entra ID identity. |
| Trigger | User navigates to the application (directly or via Microsoft Teams/SharePoint tab) or submits an API request with a corporate SSO bearer token. |
| Main Flow | `FLOW-001`: 1. User authenticates via corporate SSO and obtains a session/bearer token. 2. System resolves the User record by external identity ID and loads active `RoleAssignment` entries plus effective `Engagement.pmId`/`dmId` and `Customer.accountManagerUserIds` scopes. 3. System returns the user profile, roles, and scopes (`GET /me`) and routes the user to their role-appropriate landing view (Executive summary for Exec/Account Manager/DM/PMO; My Work for PM). 4. On every resource access or mutation, the centralized authorization policy checks `can(user, action, resource)` against the user's roles and scope before returning data or committing state. |
| Alternate And Exception Flows | `FLOW-001-A1`: If the authenticated user has no active role assignment, present an empty-state screen explaining how to request access and deny access to portfolio data. `FLOW-001-A2`: If the requested record exists outside the user's derived scope, return HTTP 404 (`NOT_FOUND`) rather than HTTP 403 (`FORBIDDEN`); return HTTP 403 only when the record is in scope but the action is not permitted for the user's role. `FLOW-001-A3`: If a PMO Admin activates "View as", render a persistent impersonation banner, apply the target user's read/view context, and record both actor and `impersonatedBy` in the audit trail; disable persona switching for all non-PMO Admin users. |
| Postconditions | Authenticated user session operates strictly within server-verified role and scope boundaries; any impersonation is visibly bannered and audited. |
| Business Rules | `RULE-001`: PM and DM scope derives from `Engagement.pmId` and `Engagement.dmId`; Account Manager scope derives from assigned `Customer` records; Executive scope is all projects or configured service lines; PMO Admin scope is all projects (`FR-003`). `RULE-002`: Out-of-scope records must return HTTP 404, while disallowed actions on in-scope records return HTTP 403 (`FR-004`, `api.md`). |
| Quality References | `QAR-003` |
| Open Item References | `OPEN-REQ-002`, `OPEN-REQ-004` |
| Priority | must |
| Applicability | Release 1 — all authenticated sessions and API requests |
| Classification | UI-bearing, browser-facing, critical-journey, E2E-candidate, UAT-critical |
| Source | `stages/00-project-intake/sources/uploads/documents/spec.md` (Roles, Edge Cases, Functional Requirements A, FR-090); `stages/00-project-intake/sources/uploads/documents/plan-input.md` (Section 1, Section 4); `stages/00-project-intake/sources/uploads/documents/api.md` (Conventions, Me) |

---

### `MOD-002` - Customer & Engagement Master Data

#### `REQ-002` - Customer Deduplication and First-Class Maintenance

| Requirement Field | Definition |
|---|---|
| ID | `REQ-002` |
| Type | data-information |
| Name | Customer Deduplication and First-Class Maintenance |
| Owning Module(s) | `MOD-002` |
| Related Goal / Scope IDs | `BG-003`; `SCP-002` |
| Primary Actor(s) | DM, PMO Admin |
| Requirement | The system must maintain Customers as first-class records containing name, unique normalized key (lowercase alphanumerics only), aliases, territory, BDL, and account managers, and prompt users to select an existing customer when an entered name closely matches an existing customer or alias. |
| Acceptance Criteria | `AC-006`: Entering a customer name whose normalized key matches an existing customer or alias triggers a near-duplicate prompt offering the existing customer; `AC-007`: Customer records preserve aliases so imported and manually entered engagements resolve to a single normalized customer record. |
| Flow Applicability | not-applicable: Data integrity and deduplication constraint applied during customer lookup/creation in `REQ-003` and workbook import in `REQ-015`. |
| Preconditions | not-applicable |
| Trigger | not-applicable |
| Main Flow | not-applicable |
| Alternate And Exception Flows | not-applicable |
| Postconditions | not-applicable |
| Business Rules | `RULE-003`: Customer `normalizedKey` strips non-alphanumeric characters and lowercases the name after alias resolution (`data-model.md` Section 3, `import-spec.md` Section 5). |
| Quality References | none |
| Open Item References | none |
| Priority | must |
| Applicability | Release 1 — all customers |
| Classification | UI-bearing |
| Source | `stages/00-project-intake/sources/uploads/documents/spec.md` (US4 Scenario 5, FR-011); `stages/00-project-intake/sources/uploads/documents/data-model.md` (Section 3 Customer) |

#### `REQ-003` - Engagement Creation, Classification, Master-Data Edits, Reassignment, and Closure

| Requirement Field | Definition |
|---|---|
| ID | `REQ-003` |
| Type | functional-behavioral |
| Name | Engagement Creation, Classification, Master-Data Edits, Reassignment, and Closure |
| Owning Module(s) | `MOD-002` |
| Related Goal / Scope IDs | `BG-002`, `BG-003`; `SCP-002` |
| Primary Actor(s) | DM, PMO Admin, PM |
| Requirement | DMs (for their book) and PMO Admins must be able to create engagements with required commercial, schedule, ownership, and governance fields, auto-suggest engagement type via classification rules, initialize the lifecycle and original baseline, edit master data with audit logging, change engagement type or reassign PM/DM with effective history, and close or cancel engagements with mandatory outcome details. |
| Acceptance Criteria | `AC-008`: Creating an engagement with all required FR-010 fields assigns a sequential immutable code (`PRJ-nnn`), suggests engagement type per `BR-1.1`, initializes Phase/Stage 1 as `not_started` (or mid-flight per `BR-2.3`), and captures the original baseline; `AC-009`: Editing baseline-locked fields (`startDate`, `endDate`, `sowValue`, `effortHours`) after baseline approval is blocked (`BASELINE_LOCKED` / HTTP 409) unless performed via Change Request or PMO Admin data-entry correction with a reason flagged "Correction"; `AC-010`: Reassigning a PM immediately grants edit rights to the new PM, revokes them from the prior PM, and appends an `AssignmentHistory` record; `AC-011`: Closing or cancelling an engagement requires closure date, reason, and outcome (`deliveredOnTimeScopeBudget`), marks the engagement read-only, excludes it from active KPIs, and lists it under closed engagements. |
| Flow Applicability | behavioral |
| Preconditions | User holds DM (within their book or creating a new engagement) or PMO Admin role (or assigned PM for limited non-baseline edits). |
| Trigger | User submits "New engagement", edits master data, changes engagement type, reassigns PM/DM, or initiates Close/Cancel on an engagement. |
| Main Flow | `FLOW-002`: 1. Creator selects or creates a Customer (with near-duplicate detection per `REQ-002`) and enters required fields (`name`, `serviceLineCode`, `engagementModelCode`, `customerExpectationCode`, `billingModelCode`, `currencyCode`, `sowValue`, `startDate`, `endDate`, `pmId`, `dmId`, `governanceCadenceCode`, `status`). 2. System evaluates `BR-1.1` classification rules and suggests the engagement type (`Project`, `Managed Capacity`, `Managed Service`, or `Managed Staffing`) with explanation. 3. Creator accepts the suggestion or selects a different type with a mandatory reason (`engagementTypeSource = MANUAL`). 4. System validates dates (year 2000–2100, `endDate` after `startDate`), creates the Engagement, initializes the 7 lifecycle slots and planned dates (`BR-2.2`, `BR-2.3`), creates the initial Baseline from SOW dates/value, writes an AuditEvent, and computes initial health. |
| Alternate And Exception Flows | `FLOW-002-A1`: When changing an existing engagement's type (`BR-2.4`), DM or PMO Admin provides a mandatory reason; system marks non-applicable untouched slots `na` (retaining any slots with answers/approvals in history), initializes newly applicable slots, adjusts `currentPhaseSlot` if needed, re-plans dates using the new type's weights, marks `engagementTypeSource = MANUAL`, and logs both an ApprovalRecord and AuditEvent. `FLOW-002-A2`: When reassigning PM or DM, system updates `pmId`/`dmId`, closes the prior `AssignmentHistory` row, opens a new row with reason and effective date, and recalculates access rights immediately. `FLOW-002-A3`: When closing/cancelling, system requires closure date, reason, and `deliveredOnTimeScopeBudget` (`YES`/`NO`/`NA`), sets `active = false`, renders the engagement read-only, and moves it to the customer/group closed list. |
| Postconditions | Engagement master data, lifecycle state, baseline, assignment history, audit log, and materialized health reflect the saved transaction. |
| Business Rules | `RULE-004`: `BR-1.1` classification order evaluates customer expectation and engagement model case-insensitively (first match wins) across 8 ordered rules; manual engagement type is never overwritten by import (`business-rules.md` Section 1). `RULE-005`: Assigned PM may edit limited master data (forecasts, milestones, metrics, scope lists before baseline lock), while DM/PMO own full master data (`plan-input.md` Section 4). |
| Quality References | `QAR-002` |
| Open Item References | none |
| Priority | must |
| Applicability | Release 1 — all engagements |
| Classification | UI-bearing, browser-facing, critical-journey, E2E-candidate |
| Source | `stages/00-project-intake/sources/uploads/documents/spec.md` (US4, US11 Scenario 3, Functional Requirements B); `stages/00-project-intake/sources/uploads/documents/business-rules.md` (Sections 1, 2.2, 2.3, 2.4); `stages/00-project-intake/sources/uploads/documents/data-model.md` (Section 3) |

---

### `MOD-003` - Lifecycle, Checklists & Deviations

#### `REQ-004` - Engagement-Type Lifecycles, Phase Gating, and One-Click Checklist Capture

| Requirement Field | Definition |
|---|---|
| ID | `REQ-004` |
| Type | functional-behavioral |
| Name | Engagement-Type Lifecycles, Phase Gating, and One-Click Checklist Capture |
| Owning Module(s) | `MOD-003` |
| Related Goal / Scope IDs | `BG-002`; `SCP-003` |
| Primary Actor(s) | PM, PMO Admin |
| Requirement | Each engagement must display only the applicable phases/stages and controls for its engagement type (and Project methodology if set), enforce sequential gating where locked phases remain read-only until the preceding applicable phase is approved or marked "Not assessed", support backfilling pre-onboarding phases and starting recurring monthly periods, allow one-click `Yes`/`No`/`N/A`/`Later` answers with immediate save and attribution, support HTTPS evidence links and PMO control exclusions, and block submission until all `BR-2.7` rules pass. |
| Acceptance Criteria | `AC-012`: A Managed Staffing engagement displays only Stage 1 Handover, Stage 2 Onboarding, and Stage 3 Steady state (monthly) with its 17 controls; a Project displays Phases 0–6 with its 83 base controls plus applicable Agile/Waterfall/Hybrid methodology controls; `AC-013`: Selecting an answer saves immediately, attributes actor and timestamp, transitions a `not_started` phase (or `imported` phase during backfill) to `in_progress`, and writes an AuditEvent; `AC-014`: N/A is unavailable on critical controls not flagged N/A-allowed and requires justification when selected; Later requires a planned completion date; `AC-015`: Clicking Submit with unanswered controls, Later items, missing N/A justifications, or incomplete deviations blocks submission and lists each blocking item linked to its control; `AC-016`: Valid submission transitions the phase to `submitted`, locks answers, and notifies the DM; `AC-017`: PMO Admin can exclude a specific control for an engagement with a reason, displaying it struck-through and excluding it from submission/health checks. |
| Flow Applicability | behavioral |
| Preconditions | Engagement is active, phase status is `not_started`, `in_progress`, `changes_required`, or `imported` (for backfill), and user is the assigned PM. |
| Trigger | PM opens a phase/stage checklist, records an answer or evidence link, or submits the phase for DM approval. |
| Main Flow | `FLOW-003`: 1. System renders the phase/stage header, exit criteria, filter chips, and active template-version controls (excluding `na` slots and PMO-excluded controls). 2. PM clicks `Yes`, `No`, `N/A`, or `Later` on a control and optionally attaches an HTTPS evidence URL and evidence type. 3. System validates the input, persists the `Response` immediately with `answeredBy` and `answeredAt`, updates phase status (`not_started` or `imported` to `in_progress`), updates the phase result label (`BR-2.8`), recalculates engagement health, and writes an AuditEvent. 4. When ready, PM clicks Submit with an optional note. 5. System evaluates all `BR-2.7` blocking rules; if clear, sets phase status to `submitted`, locks answers, writes an ApprovalRecord and AuditEvent, and sends a notification to the DM. |
| Alternate And Exception Flows | `FLOW-003-A1`: If PM selects `N/A` on an eligible control, require justification text; hide `N/A` on critical controls not flagged N/A-allowed. `FLOW-003-A2`: If PM selects `Later`, require a planned date; allow saving while blocking phase submission until resolved. `FLOW-003-A3`: If submission fails `BR-2.7` validation, reject submission (HTTP 400) and display a clickable checklist of every blocking control issue. `FLOW-003-A4`: If the phase is `imported` ("Not assessed" pre-onboarding), PM may backfill answers and submit for DM approval without altering `currentPhaseSlot` (`BR-2.6`). `FLOW-003-A5`: For a recurring Stage 3 whose current period is `approved`, PM or DM invokes "Start next monthly review", archiving the prior period to history, incrementing `currentPeriod`, opening empty answers in `in_progress`, and keeping the engagement active. |
| Postconditions | Control responses, phase state, and notifications are persisted consistently; submitted gates await DM action with answers locked. |
| Business Rules | `RULE-006`: `BR-2.1` maps 7 storage slots (0–6) per engagement type with date weights (`Project`: 14,10,50,25,15,10,30; `Capacity`/`Staffing`: 5,5,90; `Service`: 5,10,85) and recurring Monthly on slot 6 for non-Project types. `RULE-007`: `BR-2.5` phase status state machine governs transitions among `locked`, `not_started`, `in_progress`, `submitted`, `changes_required`, `approved`, `imported`, and `na`; derived display status "At Risk" applies when active `in_progress`/`not_started` has an unapproved critical failure or non-backfill `plannedEnd` before today. `RULE-008`: `BR-2.7` blocks submission on unanswered controls, `Later`, unjustified `N/A`, incomplete deviations, or critical `No` without exception request; `Yes` without evidence on evidence-recommended controls is non-blocking and surfaced to the DM. |
| Quality References | `QAR-001`, `QAR-002` |
| Open Item References | none |
| Priority | must |
| Applicability | Release 1 — all four engagement types and optional Project methodologies (Agile, Waterfall, Hybrid) |
| Classification | UI-bearing, browser-facing, critical-journey, E2E-candidate, UAT-critical |
| Source | `stages/00-project-intake/sources/uploads/documents/spec.md` (US2, US8 Scenario 1, Functional Requirements C); `stages/00-project-intake/sources/uploads/documents/business-rules.md` (Sections 2.1–2.8); `stages/00-project-intake/sources/uploads/documents/control-catalog.md` (all sections) |

#### `REQ-005` - Checklist Deviation Lifecycle

| Requirement Field | Definition |
|---|---|
| ID | `REQ-005` |
| Type | functional-behavioral |
| Name | Checklist Deviation Lifecycle |
| Owning Module(s) | `MOD-003` |
| Related Goal / Scope IDs | `BG-002`; `SCP-003` |
| Primary Actor(s) | PM, DM |
| Requirement | Answering `No` to any control must create a tracked Deviation with a sequential project-scoped ID (`PRJ-nnn-Dnn`), requiring description, impact category, severity, corrective action, owner, target date, and escalation status (defaulting to "Escalated to DM" on critical controls), plus an exception request on critical controls; changing a `No` answer back to `Yes` or `N/A` must automatically discard or close the linked deviation. |
| Acceptance Criteria | `AC-018`: Selecting `No` opens an inline deviation form and assigns sequential ID `PRJ-nnn-Dnn`; `AC-019`: A `No` on a critical control defaults escalation to "Escalated to DM" and requires an exception request before submission; `AC-020`: Changing a previously answered `No` to `Yes` or `N/A` deletes the deviation if it has no description and no action, or closes it with automatic note `"Control re-answered {answer} by {user}"`. |
| Flow Applicability | behavioral |
| Preconditions | Phase is editable by the assigned PM (`REQ-004`). |
| Trigger | PM answers `No` on a control, edits deviation fields, or changes a `No` answer to another value. |
| Main Flow | `FLOW-004`: 1. PM selects `No` on a control. 2. System creates a `Deviation` record with sequential code (`BR-3.1`), sets `critical` from the control definition, sets default escalation (`TO_DM` if critical, else `NOT_ESCALATED` per `BR-3.4`), and sets `exceptionStatus = REQUESTED` if critical. 3. PM completes title/description, impact (`SCOPE`, `SCHEDULE`, `QUALITY`, `ARCHITECTURE`, `SECURITY`, `DEPENDENCY`, `OTHER`), severity (`LOW`, `MEDIUM`, `HIGH`, `CRITICAL`), corrective action, owner, target date, escalation, and exception request (if critical). 4. System validates fields, saves the deviation, surfaces it in the Register (`MOD-007`), and recalculates health (`MOD-005`). |
| Alternate And Exception Flows | `FLOW-004-A1`: When PM changes a `No` response to `Yes` or `N/A` (or `Later`), check whether the linked deviation has empty description and empty corrective action; if both are empty, delete the draft deviation; otherwise set status to `CLOSED` with close note recording the re-answer actor and new answer (`BR-3.2`). |
| Postconditions | Deviation state stays synchronized with control response and immediately updates register visibility and RAG calculation. |
| Business Rules | `RULE-009`: `BR-3.1` through `BR-3.4` govern sequential deviation IDs, automatic close/delete on re-answering, exception statuses, and default escalation. |
| Quality References | `QAR-001`, `QAR-002` |
| Open Item References | none |
| Priority | must |
| Applicability | Release 1 — all checklist deviations |
| Classification | UI-bearing, browser-facing, critical-journey |
| Source | `stages/00-project-intake/sources/uploads/documents/spec.md` (US2 Scenarios 3 & 7, FR-025, FR-072); `stages/00-project-intake/sources/uploads/documents/business-rules.md` (Section 3); `stages/00-project-intake/sources/uploads/documents/data-model.md` (Section 5 Deviation) |

---

### `MOD-004` - Gate Approvals & Exceptions

#### `REQ-006` - DM Approval Queue, Exception Authorization, Gate Approval/Rejection, and Reopen

| Requirement Field | Definition |
|---|---|
| ID | `REQ-006` |
| Type | functional-behavioral |
| Name | DM Approval Queue, Exception Authorization, Gate Approval/Rejection, and Reopen |
| Owning Module(s) | `MOD-004` |
| Related Goal / Scope IDs | `BG-001`, `BG-002`, `BG-003`; `SCP-003` |
| Primary Actor(s) | DM, PMO Admin, Executive |
| Requirement | DMs must see a queue of submitted phases for their book with waiting days and review summaries (controls met, critical failures needing decision, authorized exceptions, open deviations, Yes without evidence), authorize or decline critical-control exceptions (with required note on decline), approve gates only after all open critical exceptions are authorized, reject gates with a mandatory comment of at least 10 characters, create immutable PhaseSnapshots and ApprovalRecords on decision, allow PMO Admin approver reassignment, and allow Executive/PMO Admin reopening of the latest approved phase by exception. |
| Acceptance Criteria | `AC-021`: Attempting to approve a submitted phase containing an unauthorized critical exception is blocked (HTTP 400); `AC-022`: Approving a gate freezes an immutable `PhaseSnapshot`, writes an `ApprovalRecord`, unlocks the next applicable phase (`not_started`) unless backfilling or recurring, notifies the PM, and recalculates health; `AC-023`: Rejecting without a comment of at least 10 characters is blocked; valid rejection sets phase status to `changes_required`, unlocks answers for the PM, and notifies the PM with the comment; `AC-024`: PMO Admin can reassign the pending phase approver with a reason, audited; `AC-025`: Only Executive or PMO Admin can reopen the most recently approved phase (provided the next phase is not submitted), requiring an exception reference and reason, retaining the prior snapshot in history, re-locking the next phase, and triggering Amber "Approved phase gate reopened by exception". |
| Flow Applicability | behavioral |
| Preconditions | Phase is in `submitted` status (or `approved` for reopen, or `in_progress`/`changes_required`/`submitted` for pre-submission exception decision). |
| Trigger | DM opens Approvals queue and decides an exception or approves/rejects a phase; PMO reassigns approver; Executive or PMO Admin reopens an approved phase. |
| Main Flow | `FLOW-005`: 1. DM opens "Approvals" and selects a submitted phase showing review summary counts and waiting days. 2. For any open critical exception, DM selects Authorize or Decline (note required on Decline) and optionally approves remaining open exceptions during final approval. 3. DM clicks Approve with optional comment. 4. System verifies zero unauthorized critical exceptions remain, writes an immutable `PhaseSnapshot` of all responses/evidence/deviations/exceptions, writes an `ApprovalRecord` (`APPROVED`) and `AuditEvent`, marks the phase `approved`, unlocks the next applicable phase (`not_started`) and advances `currentPhaseSlot` (for non-recurring, non-backfill phases), updates `lastReviewApprovedAt` (for recurring phases), notifies the PM, and recalculates engagement health. |
| Alternate And Exception Flows | `FLOW-005-A1`: If DM clicks Reject with comment fewer than 10 characters, block action; once valid comment is supplied, transition phase to `changes_required`, unlock responses, write `ApprovalRecord` (`REJECTED`) and `AuditEvent`, and notify PM with the comment. `FLOW-005-A2`: If DM is unavailable, PMO Admin reassigns `PhaseInstance.approverUserId` with a mandatory reason, creating an `ApprovalRecord` (`APPROVER_REASSIGNED`) and `AuditEvent`. `FLOW-005-A3`: If an approved gate requires correction, Executive or PMO Admin verifies it is the latest approved phase and the next phase is not `submitted`, enters `exceptionRef` and `reason`, retains the prior `PhaseSnapshot` in history, sets the phase back to `in_progress`, re-locks the next phase, records `reopenException` on the Engagement, writes `ApprovalRecord` (`REOPENED`), and triggers `BR-4.9.6` Amber. `FLOW-005-A4`: On approval of the final non-recurring phase (Phase 6), mark the engagement lifecycle-complete and prompt the DM to close it. |
| Postconditions | Immutable `PhaseSnapshot` and `ApprovalRecord` exist; phase state, next-phase lock state, health, and notifications reflect the decision. |
| Business Rules | `RULE-010`: Approved exceptions remain valid for that phase's snapshot (`BR-3.3`). `RULE-011`: Approving a backfilled earlier phase never alters `currentPhaseSlot` (`BR-2.6`). `RULE-012`: `PhaseSnapshot` and `ApprovalRecord` are append-only and immutable at API and storage layers (Constitution Principle III). |
| Quality References | `QAR-001`, `QAR-002` |
| Open Item References | none |
| Priority | must |
| Applicability | Release 1 — all gate approvals and exceptions |
| Classification | UI-bearing, browser-facing, critical-journey, E2E-candidate, UAT-critical, regulated-evidence |
| Source | `stages/00-project-intake/sources/uploads/documents/spec.md` (US3, FR-028, FR-029, FR-030, FR-031, Functional Requirements D); `stages/00-project-intake/sources/uploads/documents/business-rules.md` (Sections 2.5, 2.6, 3.3, 4.9.6); `stages/00-project-intake/sources/uploads/documents/constitution.md` (Principle III) |

---

### `MOD-005` - Health Rules, Trends & Overrides

#### `REQ-007` - Objective Rule-Based Health Engine, Dimension Indicators, and SOW End-Date Exclusion

| Requirement Field | Definition |
|---|---|
| ID | `REQ-007` |
| Type | functional-behavioral |
| Name | Objective Rule-Based Health Engine, Dimension Indicators, and SOW End-Date Exclusion |
| Owning Module(s) | `MOD-005` |
| Related Goal / Scope IDs | `BG-001`, `BG-002`; `SCP-004`, `SCP-008` |
| Primary Actor(s) | Executive, DM, PM, Account Manager, PMO Admin |
| Requirement | The platform must compute each engagement's RAG status (`R`, `A`, or `G`), eight dimension indicators (`Scope`, `Schedule`, `Quality`, `Risk`, `Dependency`, `Resources`, `Effort`, `Governance`), and ordered list of source-linked firing reasons strictly from objective rules (`BR-4.1` through `BR-4.10`)—never from checklist completion percentage and never from SOW/contract end dates—recalculating synchronously on relevant mutations and daily for time-based rules, while showing an informational-only banner to PM/DM on the project page when the SOW end date has passed on an active engagement. |
| Acceptance Criteria | `AC-026`: Every Red or Amber status returns at least one reason containing `{level, dimension, rule, text, ref}` linking directly to the offending control, deviation, register item, change request, milestone, status update, or metric; `AC-027`: All 24 worked test cases (`T1` through `T24` in `business-rules.md` Section 9) evaluate to their exact expected RAG, reasons, and counts; `AC-028`: Checklist completion percentage has zero effect on computed RAG (`FR-052`); `AC-029`: An active engagement whose SOW/contract end date has passed (`T13`) remains Green when no other rule fires, shows no SOW-end reason or leadership KPI, and displays the informational banner only to PM/DM on the engagement page (`FR-053`, `BR-4.1.3`). |
| Flow Applicability | behavioral |
| Preconditions | Engagement record exists with associated baseline, milestones, phases/deviations, register items, change requests, status updates, metrics, and active threshold settings. |
| Trigger | Any mutation affecting engagement state, checklist responses/approvals, deviations, register items, CRs, milestones, status updates, metrics, thresholds, or the daily scheduled time-based evaluation job. |
| Main Flow | `FLOW-006`: 1. Rules engine evaluates `BR-4.1` (Schedule slip and non-contract-end overdue milestones), `BR-4.2` (Open deviations), `BR-4.3` (Open High/Critical register items and credible mitigation `BR-5`), `BR-4.4` (Overdue actions), `BR-4.5` (Unapproved/material CRs and scope creep), `BR-4.6` (Latest PM status update, escalations, post-prod defects, CSAT), `BR-4.7` (Open critical defects), `BR-4.8` (EAC effort variance and FTE capacity gap), and `BR-4.9` (Data-quality flags, returned/overdue/reopened gates, overdue `Later` items, overdue monthly review). 2. Engine orders reasons `R` before `A`, computes overall `computedRag` (`R` if any R, else `A` if any A, else `G`), computes per-dimension worst status and display summary (`BR-4.10`), and resolves effective `rag` (`override` if active and not expired, else `computedRag`). 3. System persists the updated materialized `EngagementHealth` read model. |
| Alternate And Exception Flows | `FLOW-006-A1`: For closed/cancelled engagements, skip active governance/data-quality rules (`BR-4.9`); evaluate `BR-4.6.7` ("delivered on time, scope and budget = No") for closed-list display only. `FLOW-006-A2`: If `forecastEndDate`, `baseline.effortHours`, or `plannedFte` is null, skip the corresponding variance calculation rather than fabricating defaults (`BR-4.8`). |
| Postconditions | Materialized `EngagementHealth` holds deterministic `rag`, `computedRag`, `dimensions`, `reasons`, and `counts` consistent with server reference date. |
| Business Rules | `RULE-013`: `BR-4.1` through `BR-4.10`, `BR-5` (credible mitigation: plan at least 12 chars, non-empty owner, target date set, target date not more than `overdueDaysRed` days past), and Section 6 configurable thresholds govern every calculation (`business-rules.md`). `RULE-014`: Server reference time zone defaults to `America/Chicago` for "Today" calendar comparisons (`business-rules.md` preamble). |
| Quality References | `QAR-001`, `QAR-002` |
| Open Item References | none |
| Priority | must |
| Applicability | Release 1 — all engagements |
| Classification | critical-journey, E2E-candidate, UAT-critical, quality-sensitive |
| Source | `stages/00-project-intake/sources/uploads/documents/spec.md` (US1, US5, FR-050, FR-051, FR-052, FR-053); `stages/00-project-intake/sources/uploads/documents/business-rules.md` (Sections 4, 5, 6, 9); `stages/00-project-intake/sources/uploads/documents/api.md` (Health object) |

#### `REQ-008` - Weekly Health Snapshots, Trend Calculation, and Time-Boxed Executive Overrides

| Requirement Field | Definition |
|---|---|
| ID | `REQ-008` |
| Type | functional-behavioral |
| Name | Weekly Health Snapshots, Trend Calculation, and Time-Boxed Executive Overrides |
| Owning Module(s) | `MOD-005` |
| Related Goal / Scope IDs | `BG-001`, `BG-003`; `SCP-004` |
| Primary Actor(s) | Executive, Scheduled System Job |
| Requirement | The system must capture an immutable weekly `HealthSnapshot` for every active engagement to compute trend (`Improving`, `Stable`, `Deteriorating`, or `New`) against the configured look-back window (default 3 weeks), and allow only Executives to apply or clear time-boxed RAG overrides (expiry at most configured `overrideMaxDays`, default 30 days) with mandatory reason, explicit authorization tick when overriding Red to a better status, auto-expiry via daily job, and side-by-side display of computed status. |
| Acceptance Criteria | `AC-030`: Weekly Monday 00:00 job writes immutable `HealthSnapshot` rows; comparing current `computedRag` to `trendLookbackWeeks` ago assigns `Deteriorating`, `Improving`, `Stable`, or `New`; `AC-031`: Attempting to override a `computedRag = R` engagement to `A` or `G` without `authorizeRedOverride = true` or with expiry beyond `overrideMaxDays` is rejected; `AC-032`: Active overrides display both override and computed RAG; expired overrides revert effective RAG to `computedRag` and record an `"Override expired"` AuditEvent; `AC-033`: Clearing an override manually requires a reason and records an ApprovalRecord and AuditEvent. |
| Flow Applicability | behavioral |
| Preconditions | User holds Executive role (for override) or scheduled job executes at Monday 00:00 / daily schedule. |
| Trigger | Executive submits or clears an override; weekly snapshot job runs; daily override-expiry job runs. |
| Main Flow | `FLOW-007`: 1. Executive selects override RAG, enters reason, selects `expiresOn` (after today and at most `today + overrideMaxDays`), and checks `authorizeRedOverride` if `computedRag == R` and target RAG is `A` or `G`. 2. System validates rules (`BR-8`), saves the `Override`, writes `ApprovalRecord` (`OVERRIDE_SET`) and `AuditEvent`, and updates `EngagementHealth.rag` while retaining `computedRag`. 3. Daily job checks overrides where `today > expiresOn`, clears effective override back to `computedRag`, and writes `"Override expired"` AuditEvent. 4. Weekly job records `HealthSnapshot` for active engagements and recomputes `trend`. |
| Alternate And Exception Flows | `FLOW-007-A1`: If Executive clears an override early (`DELETE /override`), require a reason, set `clearedBy`/`clearedAt`/`clearReason`, write `ApprovalRecord` (`OVERRIDE_CLEARED`) and `AuditEvent`, and revert effective `rag` to `computedRag`. `FLOW-007-A2`: If non-Executive attempts to set/clear an override, refuse with HTTP 403 (`FORBIDDEN`). |
| Postconditions | Override or snapshot state is audited and `EngagementHealth` displays accurate effective RAG, computed RAG, and trend. |
| Business Rules | `RULE-015`: `BR-7` rank order `G=0, A=1, R=2` defines trend direction; `BR-8` constrains override expiry to `(today, today + overrideMaxDays]` and mandates explicit authorization for Red-to-better overrides (`business-rules.md` Sections 7–8). |
| Quality References | `QAR-001`, `QAR-002` |
| Open Item References | none |
| Priority | must |
| Applicability | Release 1 — all active engagements |
| Classification | UI-bearing, browser-facing, critical-journey |
| Source | `stages/00-project-intake/sources/uploads/documents/spec.md` (US5 Scenario 4, FR-054, FR-055); `stages/00-project-intake/sources/uploads/documents/business-rules.md` (Sections 7, 8, 9 T18); `stages/00-project-intake/sources/uploads/documents/data-model.md` (Section 6) |

---

### `MOD-006` - Baseline, Change Control & Milestones

#### `REQ-009` - Baseline Locking, Change Requests, Decision Log, and Milestone Tracking

| Requirement Field | Definition |
|---|---|
| ID | `REQ-009` |
| Type | functional-behavioral |
| Name | Baseline Locking, Change Requests, Decision Log, and Milestone Tracking |
| Owning Module(s) | `MOD-006` |
| Related Goal / Scope IDs | `BG-002`, `BG-003`; `SCP-004`, `SCP-008` |
| Primary Actor(s) | PM, DM, PMO Admin |
| Requirement | The platform must capture each engagement's original baseline (dates, go-live, effort, SOW value, in-scope/out-of-scope/deliverables), lock it upon customer baseline approval by the DM, support Change Requests (CRs) capturing scope, schedule, effort, cost/value impact, material flag, and `workStarted` flag, adjust the approved baseline exclusively by summing approved CRs (never mutating the original baseline), maintain a separate Decision Log (`DECISION`, `RISK_ACCEPTANCE`), and track milestones (planned, forecast, actual, major, `isContractEnd`). |
| Acceptance Criteria | `AC-034`: Raising a CR with `workStarted = true` while unapproved turns the engagement Red `"Unapproved change being delivered"` (`T10`); raising a material unapproved CR with `workStarted = false` turns it Amber (`T9`) and leaves approved baseline unchanged; `AC-035`: DM approving a CR requires `customerApprover` and `approvalDate` not in the future, writes an `ApprovalRecord` (`CR_APPROVED`), and updates approved baseline end date and effort (`T8`); `AC-036`: Baseline tab displays Original, Approved changes, Current approved baseline, Pending changes, Forecast, and Variance; `AC-037`: Overdue non-contract-end milestones turn Schedule Red (major) or Amber (non-major), while `isContractEnd = true` milestones show an "Info" tag and never drive RAG. |
| Flow Applicability | behavioral |
| Preconditions | Engagement exists and user has PM (assigned), DM (book), or PMO Admin scope. |
| Trigger | PM/DM edits unlocked baseline, DM locks baseline, PM/DM creates CR, DM approves/rejects CR, or PM/DM updates milestones or decision log. |
| Main Flow | `FLOW-008`: 1. Prior to baseline lock, PM/DM maintains scope lists, effort, and milestones; DM records `customerApprovedOn` to lock `Baseline`. 2. When baseline changes arise, PM or DM creates a `ChangeRequest` (`CR-nn`) with title, scope impact, schedule days, effort hours, optional value impact, `material`, and `workStarted`. 3. DM records customer approval (`customerApprover`, non-future `approvalDate`, optional `approvalRef`) or rejects with reason. 4. On CR approval, system writes `ApprovalRecord` (`CR_APPROVED`) and `AuditEvent`, recomputes approved baseline (`original + sum of approved CR impacts`), and recalculates health (`MOD-005`). 5. PM/DM updates milestone forecast/actual dates and marks milestones achieved. |
| Alternate And Exception Flows | `FLOW-008-A1`: Attempting to PATCH the original `Baseline` after `locked = true` fails (`BASELINE_LOCKED` / HTTP 409) except for PMO Admin error corrections with mandatory reason flagged "Correction". `FLOW-008-A2`: If CR `approvalDate` is in the future, reject with HTTP 400 validation error. |
| Postconditions | Original baseline remains immutable after lock; approved baseline, CR history, milestones, decision log, and schedule/scope RAG indicators stay consistent. |
| Business Rules | `RULE-016`: Approved baseline equals original baseline plus the sum of approved CR impacts (`FR-061`, `BR-4.1.1`, `BR-4.8.1`). `RULE-017`: `BR-4.5.1` turns unapproved CRs with `workStarted = true` Red (Scope); `BR-4.5.2` turns unapproved material CRs without work started Amber (Schedule if schedule-only/no scope change, else Scope). |
| Quality References | `QAR-001`, `QAR-002` |
| Open Item References | none |
| Priority | must |
| Applicability | Release 1 — all engagements |
| Classification | UI-bearing, browser-facing, critical-journey, E2E-candidate |
| Source | `stages/00-project-intake/sources/uploads/documents/spec.md` (US7, FR-014, FR-060, FR-061, FR-062, FR-081); `stages/00-project-intake/sources/uploads/documents/business-rules.md` (Sections 4.1, 4.5, 9); `stages/00-project-intake/sources/uploads/documents/data-model.md` (Section 3) |

---

### `MOD-007` - Risk, Issue, Dependency & Action Register

#### `REQ-010` - Unified Register Management and Credible Mitigation Enforcement

| Requirement Field | Definition |
|---|---|
| ID | `REQ-010` |
| Type | functional-behavioral |
| Name | Unified Register Management and Credible Mitigation Enforcement |
| Owning Module(s) | `MOD-007` |
| Related Goal / Scope IDs | `BG-001`, `BG-002`; `SCP-004` |
| Primary Actor(s) | PM, DM, PMO Admin |
| Requirement | PMs and DMs must be able to create, filter, update, escalate, and close Risks, Issues, Dependencies, and Actions (`PRJ-nnn-Rnn`/`-I`/`-D`/`-A`), enforce a mitigation/resolution plan of at least 12 characters at save time for High and Critical items, display checklist Deviations uniformly inside the same register with links to their controls and editable escalation, and require a resolution note upon closure. |
| Acceptance Criteria | `AC-038`: Saving a new or updated High or Critical register item without a plan of at least 12 characters is blocked with a specific validation error; `AC-039`: Open High/Critical items failing `BR-5` credible-mitigation criteria (missing owner/date or target date more than `overdueDaysRed` days past, e.g., imported High items without plans) trigger Red `"without credible mitigation"` and increment the Executive "Overdue or unmitigated" count (`T4`, `T6`); `AC-040`: Checklist deviations appear in the register as type "Deviation" linked to their source control, and escalation can be updated from the register; `AC-041`: Closing any register item requires a closure note and records `closedAt`. |
| Flow Applicability | behavioral |
| Preconditions | User has PM (assigned), DM (book), or PMO Admin scope on the engagement. |
| Trigger | User adds, edits, filters, escalates, or closes a register item (or changes deviation escalation in the register). |
| Main Flow | `FLOW-009`: 1. User opens the engagement's "Risks, issues & actions" tab, filters by type/status/flag (`overdue`, `no credible mitigation`, `escalated`), or selects "Add item". 2. User enters type (`RISK`, `ISSUE`, `DEPENDENCY`, `ACTION`), category (`GENERAL`, `RESOURCES`, `TECHNICAL`, `COMMERCIAL`, `CUSTOMER`), title, severity, owner (user or external name), target date, mitigation/resolution plan, and escalation status. 3. System validates that High/Critical items have a plan of at least 12 characters, assigns sequential typed code, writes an `AuditEvent`, and triggers `MOD-005` health recalculation. 4. On Close, user supplies a non-empty resolution note and system sets status `CLOSED` with `closedAt`. |
| Alternate And Exception Flows | `FLOW-009-A1`: When an imported High-severity item has an empty plan (`import-spec.md` Section 7.4), allow import persistence while flagging `no credible mitigation` (Red) until the PM enters a valid plan of at least 12 characters (`BR-5`). `FLOW-009-A2`: If High/Critical item is edited or created via UI/API with plan fewer than 12 characters, reject with HTTP 400 `VALIDATION_FAILED`. |
| Postconditions | Register item state, audit log, and computed RAG / KPI counts remain synchronized. |
| Business Rules | `RULE-018`: `BR-5` credible mitigation requires plan at least 12 chars, non-empty owner, target date set, and target date not more than `overdueDaysRed` (default 7) days in the past (`business-rules.md` Section 5). `RULE-019`: `BR-4.3` maps register items to Dependency/Resources/Governance/Risk dimensions and Red/Amber severity; `BR-4.4` triggers Red at `overdueActionsRed` (3) or any High/Critical overdue by `overdueDaysRed` (7) days, else Amber at `overdueActionsAmber` (1). |
| Quality References | `QAR-001`, `QAR-002` |
| Open Item References | `OPEN-REQ-002` |
| Priority | must |
| Applicability | Release 1 — all engagements |
| Classification | UI-bearing, browser-facing, critical-journey, E2E-candidate |
| Source | `stages/00-project-intake/sources/uploads/documents/spec.md` (US6, FR-070, FR-071, FR-072); `stages/00-project-intake/sources/uploads/documents/business-rules.md` (Sections 4.3, 4.4, 5, 9); `stages/00-project-intake/sources/uploads/documents/data-model.md` (Section 6) |

---

### `MOD-008` - Periodic Status Updates & Delivery Metrics

#### `REQ-011` - Append-Only Periodic Status Updates and Effort, Capacity & Quality Snapshots

| Requirement Field | Definition |
|---|---|
| ID | `REQ-011` |
| Type | functional-behavioral |
| Name | Append-Only Periodic Status Updates and Effort, Capacity & Quality Snapshots |
| Owning Module(s) | `MOD-008` |
| Related Goal / Scope IDs | `BG-001`, `BG-002`; `SCP-004` |
| Primary Actor(s) | PM, DM |
| Requirement | PMs (and DMs for status updates) must be able to submit append-only periodic status updates (overall health, budget status, schedule status, top risks/issues, CSAT value/scale/state, customer escalations, post-production defects, scope creep without CR, comments) aligned with governance cadence, plus append-only dated snapshots for effort (actual + ETC hours), capacity (planned FTE, current FTE, open roles), and quality (open critical/high defects, test pass rate), preserving full history and feeding health rules solely from the latest records. |
| Acceptance Criteria | `AC-042`: Submitting a StatusUpdate, EffortSnapshot, CapacitySnapshot, or QualitySnapshot appends a new dated record without overwriting prior records and triggers immediate health recalculation (`T11`, `T12`, `T16`, `T17`, `T24`); `AC-043`: A status update overdue beyond governance cadence plus `statusUpdateGraceDays` (default 3 days) appears in PM "My work" and DM queue without altering computed RAG; `AC-044`: Status update form pre-fills from the previous update and supports a "No change" quick action. |
| Flow Applicability | behavioral |
| Preconditions | Engagement is active and user is assigned PM or DM of the book. |
| Trigger | PM/DM submits a periodic status update or PM records updated effort, capacity, or quality figures. |
| Main Flow | `FLOW-010`: 1. PM opens "Submit status update" (pre-filled from prior update) or the Effort/Capacity/Quality update dialog. 2. PM enters non-negative numeric values, pass rate 0–100%, CSAT (`n`, `x/y`, or text state), and status selections matching workbook lists. 3. System validates inputs, inserts an append-only snapshot (`StatusUpdate`, `EffortSnapshot`, `CapacitySnapshot`, or `QualitySnapshot`), writes an `AuditEvent`, and invokes `MOD-005` to recalculate RAG using the latest record. |
| Alternate And Exception Flows | `FLOW-010-A1`: If governance cadence is `Adhoc` or `N/A`, apply the default status-update cadence (`Monthly` unless overridden in `OPEN-REQ-003`) or mark non-recurring tracking per configuration. `FLOW-010-A2`: If CSAT is non-numeric text (e.g., "Yet to be initiated"), store `csatText` and do not trigger numeric CSAT threshold `BR-4.6.6`. |
| Postconditions | Dated snapshot history is preserved immutably and latest values update computed RAG and My Work overdue indicators. |
| Business Rules | `RULE-020`: `BR-4.6`, `BR-4.7`, and `BR-4.8` evaluate only the latest `StatusUpdate`, `QualitySnapshot`, `EffortSnapshot`, and `CapacitySnapshot` (`business-rules.md`). `RULE-021`: Overdue status update beyond cadence plus `statusUpdateGraceDays` (default 3) surfaces in My Work / DM queue and does not alter RAG (`spec.md` US8 Scenario 3). |
| Quality References | `QAR-001`, `QAR-002` |
| Open Item References | `OPEN-REQ-003` |
| Priority | must |
| Applicability | Release 1 — all active engagements |
| Classification | UI-bearing, browser-facing, critical-journey, E2E-candidate |
| Source | `stages/00-project-intake/sources/uploads/documents/spec.md` (US8, FR-080, FR-081, FR-082, Open Questions #3); `stages/00-project-intake/sources/uploads/documents/business-rules.md` (Sections 4.6, 4.7, 4.8, 9); `stages/00-project-intake/sources/uploads/documents/data-model.md` (Section 6); `stages/00-project-intake/sources/uploads/documents/ux-spec.md` (Section 10) |

---

### `MOD-009` - Executive Portfolio & Group Views

#### `REQ-012` - Executive Summary, Service-Line Toggle, KPI Filters, and Grouped Drill-Down

| Requirement Field | Definition |
|---|---|
| ID | `REQ-012` |
| Type | functional-behavioral |
| Name | Executive Summary, Service-Line Toggle, KPI Filters, and Grouped Drill-Down |
| Owning Module(s) | `MOD-009` |
| Related Goal / Scope IDs | `BG-001`, `BG-004`; `SCP-005`, `SCP-008`, `SCP-009` |
| Primary Actor(s) | Executive, Account Manager, DM, PMO Admin |
| Requirement | The platform must provide an Executive summary landing page (filtered to the DM's book by default for DMs with an "All" toggle if they also hold Executive scope) featuring a configurable service-line segmented toggle (defaulting to the first option, `Data`), interactive KPI tiles that filter the table with removable filter chips, a grouped health table supporting grouping by Customer, Delivery Manager, BDL, Engagement type, or Service line sorted worst-first with Green no-issue groups collapsed by default, a data-freshness header, and deep-linking group and engagement drill-down pages. |
| Acceptance Criteria | `AC-045`: Loading Executive summary defaults to the `Data` service line, displays active engagements, customer count, G/A/R split with shape+text, SOW value summed per currency (never converted), Customers with Red, Overdue or unmitigated, Unapproved changes, Awaiting DM approval, and Deteriorating—and displays zero SOW-end KPIs (`FR-053`); `AC-046`: Switching the service-line toggle (`Data`, `Digital`, `Combined`) or grouping dimension (`Customer`, `Delivery Manager`, `BDL`, `Engagement type`, `Service line`) recalculates KPIs and rows without a page reload; `AC-047`: Selecting a KPI tile filters the grouped table and shows a removable active filter chip; `AC-048`: Green groups with no issues are collapsed behind `"Show N Green {groups} with no issues"` by default; `AC-049`: Selecting a group row opens the group page showing worst-first active engagements, top 3 clickable reasons deep-linking directly to the causing control/item/CR, lead action with owner/due date, DM approval state, High/Critical/overdue/unmitigated register panel, and separate closed/cancelled outcomes. |
| Flow Applicability | behavioral |
| Preconditions | User holds Executive, Account Manager, DM, or PMO Admin role (`REQ-001`); materialized `EngagementHealth` read models exist. |
| Trigger | User lands on Executive summary, changes service-line toggle or grouping selector, clicks a KPI filter tile, or drills down into a group or reason link. |
| Main Flow | `FLOW-011`: 1. System queries scoped materialized `EngagementHealth` summaries for the selected `SummaryGroup` (default `data`). 2. System renders header freshness ("Updated HH:MM by user" and during migration "Workbook saved time"), KPI band, and grouped rows sorted per `BR-4.11` (worst status desc, R count desc, A count desc, engagement count desc, name asc) with Green groups collapsed. 3. User optionally switches toggle (`Digital`, `Combined`), clicks a KPI tile to filter, or regroups by `DM`, `BDL`, `Engagement type`, or `Service line`. 4. User clicks a group row to open `/groups/{by}/{key}` and clicks a deep-linked reason to jump directly to the exact engagement tab, phase, control, register item, or CR. |
| Alternate And Exception Flows | `FLOW-011-A1`: When `Combined` includes engagements outside the primary Data/Digital service lines, display an explanatory note beneath the portfolio summary panel (`ux-spec.md` Section 3.2). `FLOW-011-A2`: When a customer has more than 50 engagements, paginate or virtualize the engagement list (`spec.md` Edge Cases). `FLOW-011-A3`: If the user is a PM without Executive/DM/Account Manager/PMO roles, land on "My work" (`ux-spec.md` Section 8) instead of Executive summary. |
| Postconditions | User locates any at-risk customer, firing rule, remediation owner/due date, and DM approval state within three screens. |
| Business Rules | `RULE-022`: `BR-4.11` defines group worst status, counts, `"Main issue"` selection (top reason of worst engagement), and worst-first sort order; currencies are summed per currency without FX conversion (`spec.md` Edge Cases). |
| Quality References | `QAR-001`, `QAR-004` |
| Open Item References | `OPEN-REQ-004` |
| Priority | must |
| Applicability | Release 1 — all leadership and portfolio views |
| Classification | UI-bearing, browser-facing, critical-journey, E2E-candidate, UAT-critical |
| Source | `stages/00-project-intake/sources/uploads/documents/spec.md` (US1, Functional Requirements I, SC-001); `stages/00-project-intake/sources/uploads/documents/business-rules.md` (Section 4.11); `stages/00-project-intake/sources/uploads/documents/ux-spec.md` (Sections 2, 3, 4, 5, 8, 9) |

#### `REQ-013` - PM "My Work" and DM/PMO "Engagements" Operational Queues

| Requirement Field | Definition |
|---|---|
| ID | `REQ-013` |
| Type | functional-behavioral |
| Name | PM "My Work" and DM/PMO "Engagements" Operational Queues |
| Owning Module(s) | `MOD-009` |
| Related Goal / Scope IDs | `BG-002`, `BG-003`; `SCP-005` |
| Primary Actor(s) | PM, DM, PMO Admin |
| Requirement | The platform must provide a "My work" view for PMs and DMs surfacing assigned engagements' current phase/stage, progress, result chip, planned gate date, RAG, next action, due/overdue register items, rejections, monthly reviews due, and overdue status updates (plus SOW end-date info prompts), and provide a searchable, multi-filter "Engagements" directory for DMs and PMO Admins with "New engagement" and export actions. |
| Acceptance Criteria | `AC-050`: Signing in as a PM defaults to "My work" showing their assigned engagements, items due within 14 days, rejections, and overdue status updates; `AC-051`: DMs and PMO Admins can search engagements by name, code, customer, PM, or DM and filter by customer, PM, DM, BDL, territory, service line, engagement type, phase, RAG, status, overdue only, and include closed. |
| Flow Applicability | behavioral |
| Preconditions | User holds PM, DM, or PMO Admin role. |
| Trigger | User navigates to "My work" or "Engagements". |
| Main Flow | `FLOW-012`: 1. System queries scoped active engagements, phase statuses, register items due within 14 days, rejections, and cadence-due status updates. 2. System renders actionable next-step prompts ("Answer N controls", "Submit status update", "Start next monthly review") and direct links to the target engagement screen. |
| Alternate And Exception Flows | `FLOW-012-A1`: When no engagements exist in scope, render an empty state guiding the user to create an engagement or run workbook import (`ux-spec.md` Section 13). |
| Postconditions | PMs and DMs have direct one-click navigation to pending governance work. |
| Business Rules | `RULE-023`: SOW end-date reminders may appear in PM's own work list and on the engagement page for PM/DM only, never in leadership views (`FR-053`). |
| Quality References | `QAR-001`, `QAR-004` |
| Open Item References | none |
| Priority | must |
| Applicability | Release 1 — operational worklists |
| Classification | UI-bearing, browser-facing |
| Source | `stages/00-project-intake/sources/uploads/documents/spec.md` (FR-053, FR-090); `stages/00-project-intake/sources/uploads/documents/ux-spec.md` (Sections 2, 8, 9, 13) |

---

### `MOD-010` - Workbook Migration & Import

#### `REQ-014` - Idempotent 2026 Delivery Dashboard Workbook Import, Preview, and Cut-Over Lock

| Requirement Field | Definition |
|---|---|
| ID | `REQ-014` |
| Type | functional-behavioral |
| Name | Idempotent 2026 Delivery Dashboard Workbook Import, Preview, and Cut-Over Lock |
| Owning Module(s) | `MOD-010` |
| Related Goal / Scope IDs | `BG-003`; `SCP-006` |
| Primary Actor(s) | PMO Admin |
| Requirement | The platform must allow PMO Admins to upload `.xlsx`/`.xlsm` workbooks (up to 25 MB, never executing macros), detect DM project tabs while listing ignored summary tabs, map columns case-insensitively, normalize customer aliases and people, read raw numeric cell values and cached formula values (handling date-formatted SOW amounts, 1900 Excel serial dates, and invalid years/end-before-start dates), display a full preview before applying, apply idempotently without ever overwriting governance records or in-app `fieldCorrections` or `MANUAL` engagement types, record an immutable `ImportBatch` and per-project `AuditEvent`s, and allow disabling import permanently after cut-over. |
| Acceptance Criteria | `AC-052`: Uploading the reference 2026 workbook reproduces exact preview/apply counts (`import-spec.md` Section 8): 159 engagements imported, 63 normalized customers, 8 DMs, 45 distinct PMs (+1 Unassigned PM placeholder), 122 active / 36 closed / 1 cancelled, Project 57 / Managed Staffing 73 / Managed Capacity 22 / Managed Service 7, 17 register items from Risks/Issues text, 0 duplicate rows skipped, and 12+ flagged data-quality rows including PRJ-081 end-before-start; `AC-053`: Re-importing the exact same workbook reports 0 new, 0 updated, and 159 unchanged; `AC-054`: Re-importing after an in-app field correction or manual engagement type override preserves the app's corrected value and manual type; `AC-055`: Import never modifies checklist responses, approvals, exceptions, app-created register items, change requests, or overrides; `AC-056`: Once PMO Admin disables import (`FR-103`), upload/apply endpoints reject import requests and the UI hides the Data Import navigation item. |
| Flow Applicability | behavioral |
| Preconditions | User holds PMO Admin role and import is currently enabled. |
| Trigger | PMO Admin uploads a `.xlsx` or `.xlsm` workbook on the Data Import screen, reviews the preview, and clicks Apply (or toggles import enabled/disabled). |
| Main Flow | `FLOW-013`: 1. PMO Admin uploads `.xlsx`/`.xlsm` (at most 25 MB). 2. Server parses raw cell values and cached formula results without executing macros, selects DM project tabs (`Account` + `Project/Operation` or `Project Name`, lacking `Delivery Manager`) while recording ignored summary tabs. 3. System normalizes customer names via alias table and match key, resolves DMs/PMs (creating pending user placeholders where unmatched and flagging blank PMs), classifies engagement type (`BR-1.1`), parses dates (rejecting years outside 2000–2100 or end on/before start), and matches existing records on `(customerKey, nameKey)` disambiguated by `(startDate, endDate)` and source tab/row. 4. System saves a `PREVIEWED` `ImportBatch` showing counts, field diffs, duplicates, invalid values, and new pending users. 5. PMO Admin clicks Apply. 6. System atomically creates/updates non-corrected master data, initializes mid-flight lifecycles (`BR-2.3`), creates future/contract-end milestones, appends dated `StatusUpdate` and imported `RegisterItem` rows (`source = IMPORT`), marks `ImportBatch` as `APPLIED`, writes per-project `AuditEvent`s, and recalculates health. |
| Alternate And Exception Flows | `FLOW-013-A1`: If an engagement field exists in `fieldCorrections` or `engagementTypeSource == MANUAL`, skip overwriting that field during apply (`FR-101`). `FLOW-013-A2`: If rows are duplicated on `(customer, name, start, end)`, skip duplicates and list them in preview and `ImportBatch.duplicatesSkipped`. `FLOW-013-A3`: If import has been disabled post-cutover, hide the Data Import screen and reject `POST /admin/imports` requests. |
| Postconditions | Workbook records are migrated idempotently with full lineage, data-quality flags surfaced, and zero corruption of app governance state. |
| Business Rules | `RULE-024`: `import-spec.md` Sections 2–7 govern tab selection, regex header mapping, alias normalization, raw numeric SOW extraction, 1900-epoch date serials, CSAT parsing, and Risk/Issue text severity/category inference. |
| Quality References | `QAR-002` |
| Open Item References | none |
| Priority | must |
| Applicability | Release 1 — pre-cutover migration and optional onboarding until disabled |
| Classification | UI-bearing, browser-facing, critical-journey, E2E-candidate |
| Source | `stages/00-project-intake/sources/uploads/documents/spec.md` (US9, FR-100, FR-101, FR-102, FR-103, SC-007); `stages/00-project-intake/sources/uploads/documents/import-spec.md` (Sections 1–8); `stages/00-project-intake/sources/uploads/documents/constitution.md` (Principle V) |

---

### `MOD-011` - Audit Trail, Exports & Notifications

#### `REQ-015` - Immutable Append-Only Audit Trail and Scoped Exports

| Requirement Field | Definition |
|---|---|
| ID | `REQ-015` |
| Type | security-privacy-compliance |
| Name | Immutable Append-Only Audit Trail and Scoped Exports |
| Owning Module(s) | `MOD-011` |
| Related Goal / Scope IDs | `BG-003`; `SCP-007` |
| Primary Actor(s) | Executive, PMO Admin, DM, PM, Account Manager |
| Requirement | Every state-changing operation (create, update, submit, approve, reject, exception decision, override, reopen, import, configuration change) must atomically record an immutable append-only `AuditEvent` (timestamp, actor, role, optional impersonator, engagement, entity, action, human-readable detail, before/after JSON, trace request ID) protected by storage/API immutability and hash-chain verification, viewable globally by Executives and PMO Admins and engagement-scoped for others, with scope-filtered `.xlsx` and `.csv` exports for grouped views, engagements, register, and audit trail. |
| Acceptance Criteria | `AC-057`: Any mutating action writes an `AuditEvent` visible in the audit trail within 5 seconds; `AC-058`: Attempting to update or delete an `AuditEvent` or `ApprovalRecord` via UI, API, or storage layer is refused (`SC-006`); `AC-059`: Daily integrity verification confirms zero gaps in the daily audit hash chain; `AC-060`: Exporting a table or audit trail produces an `.xlsx` or `.csv` file matching the exact rows visible under active filters and the requester's scope, stamped with generation time. |
| Flow Applicability | behavioral |
| Preconditions | User is authenticated and authorized within scope (`REQ-001`). |
| Trigger | Any mutating command completes, user queries `/audit`, or user requests an export (`POST /exports`). |
| Main Flow | `FLOW-014`: 1. Mutating command writes domain changes and appends `AuditEvent` (with hash chain linkage) in the same atomic transaction. 2. Authorized user opens Audit Trail (global for Exec/PMO; engagement tab for PM/DM/Account Manager), filters by engagement, actor, action, or date range, or initiates Export (`.xlsx`/`.csv`). 3. Server executes the query strictly filtered by the user's scope and active filters and returns the audit page or generated export download URL. |
| Alternate And Exception Flows | `FLOW-014-A1`: Any update/delete attempt against append-only entities (`AuditEvent`, `ApprovalRecord`, `PhaseSnapshot`, `HealthSnapshot`, `StatusUpdate`, `EffortSnapshot`, `CapacitySnapshot`, `QualitySnapshot`, `ImportBatch`) is rejected by both API and storage layers. `FLOW-014-A2`: Non-Executive/non-PMO users requesting global `/audit` without an in-scope `engagementId` are restricted to their scoped engagements only. |
| Postconditions | Complete, tamper-evident audit history and scope-compliant exports are preserved for at least 7 years. |
| Business Rules | `RULE-025`: Append-only immutability applies across 9 entities (`data-model.md` preamble) enforced at storage and API layers (Constitution Principle III). |
| Quality References | `QAR-003` |
| Open Item References | `OPEN-REQ-005` |
| Priority | must |
| Applicability | Release 1 — all state mutations and exportable views |
| Classification | UI-bearing, browser-facing, regulated-evidence, E2E-candidate |
| Source | `stages/00-project-intake/sources/uploads/documents/spec.md` (US10, FR-110, FR-111, NFR-007, SC-006); `stages/00-project-intake/sources/uploads/documents/constitution.md` (Principle III); `stages/00-project-intake/sources/uploads/documents/data-model.md` (Preamble, Section 7) |

#### `REQ-016` - Actionable Notifications and Delivery Reminders

| Requirement Field | Definition |
|---|---|
| ID | `REQ-016` |
| Type | functional-behavioral |
| Name | Actionable Notifications and Delivery Reminders |
| Owning Module(s) | `MOD-011` |
| Related Goal / Scope IDs | `BG-002`; `SCP-007` |
| Primary Actor(s) | DM, PM, Executive |
| Requirement | The platform must generate immediate in-app notifications and dispatch external notifications (email and/or Microsoft Teams per `OPEN-REQ-001`) within 5 minutes containing deep links for key governance events—phase submitted (DM), gate approved/rejected (PM), exception decided (PM), monthly review due/overdue (PM, DM), status update overdue (PM), register item due in 3 days or overdue (owner if user, PM), and override expiring (Executive)—while allowing users to mute email per event type without muting in-app approval notifications. |
| Acceptance Criteria | `AC-061`: Submitting a phase creates an immediate in-app notification for the DM and dispatches an email/Teams notification with a deep link to the review within 5 minutes; `AC-062`: Users can toggle email preferences per event type (`PATCH /me/preferences`), while in-app notifications for assigned approvals cannot be muted. |
| Flow Applicability | behavioral |
| Preconditions | Relevant governance event occurs or daily reminder scheduler runs; recipient user has valid email/SSO identity. |
| Trigger | Phase submission/approval/rejection, exception decision, or daily scheduled reminder evaluation. |
| Main Flow | `FLOW-015`: 1. Event or daily job determines notification recipients, title, body, and deep link (`ux-spec.md` Section 2). 2. System writes `Notification` record immediately for the in-app bell UI. 3. Notification dispatcher checks user's `notificationPrefs` and sends email/Teams message within 5 minutes unless muted for that event type, recording `emailSentAt`. 4. User clicks notification in-app or in email/Teams to navigate directly to the target screen and mark read (`POST /notifications/{id}/read`). |
| Alternate And Exception Flows | `FLOW-015-A1`: If user attempts to mute in-app notifications for assigned gate approvals, reject or disallow the preference change (`spec.md` US12 Scenario 2). |
| Postconditions | Recipients receive timely deep-linked alerts matching their allowed notification preferences. |
| Business Rules | `RULE-026`: Register item reminders trigger 3 days prior to `targetDate` and when overdue (`US12`); status update overdue reminders fire after cadence plus `statusUpdateGraceDays` (`BR-6`). |
| Quality References | `QAR-001` |
| Open Item References | `OPEN-REQ-001` |
| Priority | should |
| Applicability | Release 1 — all governance reminders and approvals |
| Classification | UI-bearing, browser-facing |
| Source | `stages/00-project-intake/sources/uploads/documents/spec.md` (US12, FR-112, Open Questions #1); `stages/00-project-intake/sources/uploads/documents/data-model.md` (Section 7 Notification); `stages/00-project-intake/sources/uploads/documents/plan-input.md` (Section 2) |

---

### `MOD-012` - PMO Configuration & Administration

#### `REQ-017` - Configuration-Over-Code Management of Users, Thresholds, Versioned Templates, and Reference Data

| Requirement Field | Definition |
|---|---|
| ID | `REQ-017` |
| Type | functional-behavioral |
| Name | Configuration-Over-Code Management of Users, Thresholds, Versioned Templates, and Reference Data |
| Owning Module(s) | `MOD-012` |
| Related Goal / Scope IDs | `BG-002`, `BG-003`; `SCP-007` |
| Primary Actor(s) | PMO Admin, Executive (read-only) |
| Requirement | PMO Admins must be able to manage users, role assignments, and scopes (deactivating rather than deleting users to preserve history), update RAG thresholds with cross-field validation (`Red > Amber`) triggering portfolio health recalculation, manage versioned control templates per engagement type (ensuring active in-progress phases stay on their starting template version until approved or migrated), and maintain reference lists, summary-group mappings, and engagement-type classification rules, with every change versioned and audited. |
| Acceptance Criteria | `AC-063`: Updating a RAG threshold enforces validation (`business-rules.md` Section 6, e.g., `redSlipDays > amberSlipDays`), logs old-to-new diff in `AuditEvent`, and triggers recalculation across active engagements; `AC-064`: Publishing an edited control template creates a new `ControlTemplate` version while existing in-progress phases retain their prior `templateVersion` until approved (`Constitution VIII`); `AC-065`: Deactivating a user disables access while retaining all historical assignments, responses, and audit references; `AC-066`: Executives can view Settings read-only but cannot mutate configuration. |
| Flow Applicability | behavioral |
| Preconditions | User holds PMO Admin role (for writes) or Executive role (for read-only view). |
| Trigger | PMO Admin creates/updates user roles, edits RAG thresholds, drafts/publishes a template version, updates reference lists, or edits classification rules. |
| Main Flow | `FLOW-016`: 1. PMO Admin opens Settings and modifies users/roles, threshold settings, draft template version, reference values, summary groups, or classification rules. 2. System validates constraints (threshold inequalities and bounds, active reference codes, unique template version), persists the change, writes an `AuditEvent` with before/after diff, and invalidates cached configuration. 3. For threshold or summary-group changes, system triggers portfolio health/read-model recalculation. |
| Alternate And Exception Flows | `FLOW-016-A1`: If threshold validation fails (e.g., `redSlipDays <= amberSlipDays`), reject with HTTP 400 and field-specific validation details. `FLOW-016-A2`: If a reference value is deactivated, retain it on historical records while blocking selection on newly created records (`data-model.md` Section 10). |
| Postconditions | Configuration updates take effect cleanly without code deployment, preserving historical template fidelity and full audit provenance. |
| Business Rules | `RULE-027`: `business-rules.md` Section 6 defines the 17 configurable threshold defaults and validation inequalities; `Constitution Principle VIII` forbids altering answers already recorded under a prior template version. |
| Quality References | `QAR-001`, `QAR-002` |
| Open Item References | `OPEN-REQ-004` |
| Priority | must |
| Applicability | Release 1 — all PMO administration functions |
| Classification | UI-bearing, browser-facing, E2E-candidate |
| Source | `stages/00-project-intake/sources/uploads/documents/spec.md` (US11, FR-120, FR-121, FR-122, FR-123); `stages/00-project-intake/sources/uploads/documents/constitution.md` (Principle VIII); `stages/00-project-intake/sources/uploads/documents/business-rules.md` (Section 6); `stages/00-project-intake/sources/uploads/documents/data-model.md` (Sections 1, 2, 4, 10) |

---

### Cross-Cutting

#### `REQ-018` - Optimistic Concurrency, Shared Client-Server Validation, and Edge Data-Quality Flagging

| Requirement Field | Definition |
|---|---|
| ID | `REQ-018` |
| Type | operational-supportability-observability |
| Name | Optimistic Concurrency, Shared Client-Server Validation, and Edge Data-Quality Flagging |
| Owning Module(s) | `MOD-002`, `MOD-003`, `MOD-006`, `MOD-007`, `MOD-010` |
| Related Goal / Scope IDs | `BG-002`, `BG-003`; `SCP-002`, `SCP-003`, `SCP-004`, `SCP-006` |
| Primary Actor(s) | PM, DM, PMO Admin |
| Requirement | Mutable resources must enforce optimistic concurrency (`rowVersion` / `ETag` / `If-Match`, returning HTTP 412 on conflict) while checklist responses remain keyed per control so concurrent PM edits on separate controls do not collide; inputs must apply identical validation rules on client and server; and missing or invalid source data must surface visibly as engagement `dataQualityFlags` rather than being silently defaulted. |
| Acceptance Criteria | `AC-067`: Concurrent conflicting edits to the same mutable engagement/register/CR entity return HTTP 412 (`PRECONDITION_FAILED`) and notify the user; `AC-068`: Two users answering different controls in the same phase concurrently succeed without conflict; `AC-069`: Invalid dates (e.g., year 0206, end before start), negative metrics, non-HTTPS evidence URLs, or missing required fields produce identical specific field error messages on client and server (`data-model.md` Section 10). |
| Flow Applicability | not-applicable: Cross-cutting data validation and concurrency invariant enforced across all mutable modules. |
| Preconditions | not-applicable |
| Trigger | not-applicable |
| Main Flow | not-applicable |
| Alternate And Exception Flows | not-applicable |
| Postconditions | not-applicable |
| Business Rules | `RULE-028`: Dates must be valid calendar dates in years 2000–2100 with `endDate > startDate`; evidence URLs must use `https://`; numeric hours, FTE, counts, and SOW values must be non-negative; pass rate must be 0–100 (`data-model.md` Section 10). |
| Quality References | `QAR-002` |
| Open Item References | none |
| Priority | must |
| Applicability | Release 1 — all mutable endpoints and forms |
| Classification | UI-bearing, browser-facing, quality-sensitive |
| Source | `stages/00-project-intake/sources/uploads/documents/constitution.md` (Principle V); `stages/00-project-intake/sources/uploads/documents/spec.md` (Edge Cases); `stages/00-project-intake/sources/uploads/documents/data-model.md` (Preamble, Section 10); `stages/00-project-intake/sources/uploads/documents/api.md` (Conventions) |

## Quality Attributes

Cross-cutting, architecture-significant, and independently verifiable quality obligations are defined below without prescribing technology stacks, infrastructure products, or testing mechanics.

| Quality Attribute ID | Quality Obligation | Scope / Applicability | Metric | Target / Tolerance | Verification Class | Accountable Owner | Source |
|---|---|---|---|---|---|---|---|
| `QAR-001` | Performance and responsiveness under peak load | `MOD-003`, `MOD-004`, `MOD-005`, `MOD-006`, `MOD-007`, `MOD-008`, `MOD-009`, `MOD-011`, `MOD-012` at 1,000 active engagements and 200 concurrent users | p95 page/API render latency for Executive summary & group pages; p95 save latency for checklist answers | Executive summary and group pages at most 2 seconds (p95); checklist answer save at most 500 ms (p95) | test | Engineering Lead | `stages/00-project-intake/sources/uploads/documents/spec.md` (NFR-001, SC-008); `stages/00-project-intake/sources/uploads/documents/plan-input.md` (Section 1) |
| `QAR-002` | Business-hours availability and deterministic rule reliability | Entire platform (`MOD-001`, `MOD-002`, `MOD-003`, `MOD-004`, `MOD-005`, `MOD-006`, `MOD-007`, `MOD-008`, `MOD-009`, `MOD-010`, `MOD-011`, `MOD-012`) | Uptime during business hours (08:00–20:00 US Central and IST); automated rules-engine line coverage and worked-example pass rate | At least 99.5% availability during business hours; at least 90% rules-engine line coverage; 100% pass across `T1`–`T24` and `import-spec.md` Section 8 | test | Engineering Lead / PMO | `stages/00-project-intake/sources/uploads/documents/spec.md` (NFR-002); `stages/00-project-intake/sources/uploads/documents/constitution.md` (Principle VI, Merge Gate) |
| `QAR-003` | Application security, confidentiality, and audit integrity | `MOD-001`, `MOD-011`, and all platform APIs and data stores | Compliance with OWASP ASVS Level 2; encryption in transit and at rest; zero plain-text commercial data in client logs; zero unauthorized access or audit tampering | OWASP ASVS Level 2; TLS 1.2+ in transit and encryption at rest; zero critical/high security findings; zero modified/deleted audit or approval records (`SC-006`) | test | Security / Engineering Lead | `stages/00-project-intake/sources/uploads/documents/spec.md` (NFR-003, SC-006); `stages/00-project-intake/sources/uploads/documents/constitution.md` (Principles III, IV) |
| `QAR-004` | Accessibility, non-color status clarity, and responsive usability | All UI-bearing screens (`MOD-009`, `MOD-003`, `MOD-004`, `MOD-006`, `MOD-007`, `MOD-008`, `MOD-010`, `MOD-012`) | WCAG 2.1 AA conformance; keyboard navigation; shape+text RAG encoding; supported viewports and browsers | WCAG 2.1 AA with zero accessibility errors; 100% RAG displays include shape + word + color; full desktop/tablet (at least 768 px) and phone read-only (at least 360 px); latest 2 versions of Edge, Chrome, Safari and Microsoft Teams tab | inspection / test | UX / Frontend Lead | `stages/00-project-intake/sources/uploads/documents/spec.md` (NFR-005, NFR-006); `stages/00-project-intake/sources/uploads/documents/constitution.md` (Principle VII); `stages/00-project-intake/sources/uploads/documents/ux-spec.md` (Sections 1, 14) |
| `QAR-005` | Operational observability | Platform API, background jobs, and health endpoints | Presence of structured logging, distributed request tracing (`X-Request-Id`), health check endpoint, and error alerting | 100% of API responses include `X-Request-Id`; structured logs exclude personal/confidential commercial fields beyond user ID | demonstration | Engineering Lead | `stages/00-project-intake/sources/uploads/documents/spec.md` (NFR-004, NFR-008); `stages/00-project-intake/sources/uploads/documents/api.md` (Conventions) |

## Non-Functional Requirements

Externally imposed mandates, retention policies, localization rules, and fixed operating boundaries not owned solely by a single functional requirement or quality attribute are captured below.

| NFR ID | Constraint / Mandate | Scope / Applicability | Measure / Compliance Indicator | Pass Boundary / Required Condition | Verification Class | Accountable Owner | Source |
|---|---|---|---|---|---|---|---|
| `NFR-001` | Data privacy and link-only customer evidence | Entire platform (`MOD-001`, `MOD-003`, `MOD-011`) | Personal data stored and logged; document storage footprint | Store only business contact data (name, email, role); no personal or commercial SOW data in logs beyond user ID; store evidence strictly as external corporate repository links (SharePoint/OneDrive), never uploaded customer documents | analysis | PMO / Security Lead | `stages/00-project-intake/sources/uploads/documents/spec.md` (NFR-004, Assumptions); `stages/00-project-intake/sources/uploads/documents/constitution.md` (Principle IV) |
| `NFR-002` | Seven-year audit, approval, and closed-engagement retention | `MOD-002`, `MOD-004`, `MOD-011` | Retention duration and immutability of `AuditEvent`, `ApprovalRecord`, `PhaseSnapshot`, and closed engagements | Retained at least 7 years (7 years post-closure for closed engagements); subject to confirmation of any extended requirement in `OPEN-REQ-005` | analysis | PMO Lead | `stages/00-project-intake/sources/uploads/documents/spec.md` (NFR-007, Open Questions #5) |
| `NFR-003` | UTC timestamp storage and calendar-date zone isolation | All modules storing timestamps and dates (`MOD-002` through `MOD-012`) | Storage format and display conversion | Store all timestamps in UTC and render in the user's local time zone; treat date-only fields (SOW dates, due dates, milestone dates) as calendar dates without time-zone shift; evaluate "Today" rules in configurable server reference zone (default `America/Chicago`) | test | Engineering Lead | `stages/00-project-intake/sources/uploads/documents/spec.md` (NFR-009, NFR-010); `stages/00-project-intake/sources/uploads/documents/business-rules.md` (Preamble) |
| `NFR-004` | English UI, locale formatting, and per-currency display | All UI and export outputs (`MOD-009`, `MOD-011`) | UI language, locale rendering, and currency display | English UI; number and date formatting follow browser locale; SOW values display with currency code/symbol and are summed per currency without FX conversion in Release 1 | demonstration | PMO / Product Lead | `stages/00-project-intake/sources/uploads/documents/spec.md` (NFR-010, Edge Cases, Assumptions) |
| `NFR-005` | Microsoft 365 ecosystem compatibility and no Power BI dependency | Entire platform (`MOD-001`, `MOD-009`, `MOD-011`) | Identity provider, embedding support, and analytics independence | Authenticate via Microsoft Entra ID; reachable in standard browsers and embeddable as a Microsoft Teams tab or SharePoint page link; zero dependency on Power BI for any feature | demonstration | PMO / Architecture Lead | `stages/00-project-intake/sources/uploads/documents/plan-input.md` (Section 1 Fixed constraints) |
| `NFR-006` | Three-year portfolio capacity headroom | Entire platform (`MOD-001` through `MOD-012`) | Supported data volume and named user capacity | Sustain 1,000 active engagements, 5,000 total engagements, 300 named users, 200 concurrent peak users, and 2 million audit events without architectural redesign | analysis | Engineering Lead | `stages/00-project-intake/sources/uploads/documents/plan-input.md` (Section 1 Fixed constraints) |

## Open Items

The following five unresolved product-intent and policy questions originate directly from `spec.md` Open Questions (flagged in `requirements.md` as requiring clarification resolution). Each already carries a documented default in `spec.md` and is recorded as non-blocking so downstream planning may proceed on the documented defaults while PMO confirms final sign-off.

| Open ID | Unresolved Matter | Why It Belongs Here | Resolution Path | Closure Evidence | Approval Authority | Blocking Effect | Status |
|---|---|---|---|---|---|---|---|
| `OPEN-REQ-001` | Notification delivery channel selection: email, Microsoft Teams, or both (documented default: Both; Teams if available, else email) | Defines required user notification channel behavior (`REQ-016`) before integration commitments | `PMO / Product Lead confirms notification channel choice -> decision recorded in updated spec/decision log -> 01.01 reconciles` | Confirmed notification channel decision recorded by PMO Lead | PMO Lead | non-blocking (documented default applies unless overridden) | open |
| `OPEN-REQ-002` | Account Manager register write rights: whether Account Managers may log commercial risks/register items or remain strictly read-only (documented default: Read-only) | Determines actor permissions and authorization rules in `REQ-001` and `REQ-010` | `PMO / Account Leadership confirms Account Manager write vs read-only scope -> permission matrix updated -> 01.01 reconciles` | Confirmed Account Manager permission disposition | PMO Lead | non-blocking (documented default applies unless overridden) | open |
| `OPEN-REQ-003` | Default periodic status-update cadence when an engagement's governance cadence is `Adhoc` or `N/A` (documented default: Monthly) | Governs overdue status-update calculation and My Work reminders in `REQ-011` | `PMO Lead confirms default cadence for Adhoc/N/A engagements -> rule threshold confirmed -> 01.01 reconciles` | Confirmed cadence rule documented for PMO settings | PMO Lead | non-blocking (documented default applies unless overridden) | open |
| `OPEN-REQ-004` | Whether Executive scope should be restricted by service line for specific executive users (documented default: Yes, configurable per user) | Defines Executive scope boundaries in `REQ-001`, `REQ-012`, and `REQ-017` | `Delivery Leadership / PMO confirms per-user service-line scoping for Executives -> role assignment rule confirmed -> 01.01 reconciles` | Confirmed Executive scope rule | PMO Lead / Delivery Head | non-blocking (documented default applies unless overridden) | open |
| `OPEN-REQ-005` | Retention period for closed engagements and audit records beyond 7 years (documented default: 7 years) | Establishes compliance retention mandate boundary in `REQ-015` and `NFR-002` | `Compliance / PMO Lead confirms whether retention stops at 7 years or requires a longer period -> retention policy recorded -> 01.01 reconciles` | Signed-off retention duration confirmation | PMO Lead / Compliance | non-blocking (documented default applies unless overridden) | open |
