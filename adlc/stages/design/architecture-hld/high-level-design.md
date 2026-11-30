# High-Level Architecture

This HLD is ISO/IEC/IEEE 42010-aligned and uses C4 view semantics without claiming formal certification. It owns the architectural WHAT and WHY. It screens the complete approved Requirements And Flow baseline (`stages/plan/requirements-and-flow/requirements-and-flow.md`) and records only architecture-significant drivers, boundaries, foundation choices, technical capabilities, C4 structures, cross-cutting guardrails, and downstream realization obligations.

The document progresses through six authorities: **Architecture Drivers** selects the requirements and quality scenarios that shape boundaries, runtime, persistence, security, and integration; **System Context And Boundaries** frames external actors, Microsoft 365 dependencies, and trust boundaries; **Architectural Foundation** establishes the modular monolith / single-deployable foundation and key patterns; **Architecture Structure** maps drivers to accountable technical capabilities and C4 Containers; **Cross-Cutting Guardrails** consolidates binding data, integration, security, runtime, deployment, resilience, and operability rules; and **Decisions And Traceability** closes driver coverage, records the `02.02` Decision Checkpoint, and surfaces open architecture matters.

## Architecture Drivers

From the 18 requirements, 5 quality attributes, and 6 non-functional requirements in Requirements And Flow, only concerns that materially constrain system boundaries, stack selection, persistence guarantees, read-model latency, security isolation, or scheduled execution are retained below as architecture drivers. Routine CRUD forms and UI copy stay in upstream requirements and downstream Solution Blueprint realization.

| Driver ID | Source IDs | Concern Or Constraint | Architecture Significance | Required Outcome Or Measure | Status / Owner / Resolution Trigger |
|---|---|---|---|---|---|
| `ARCH-DRV-001` | `BG-001`, `SCP-005`, `REQ-012`, `QAR-001`, `NFR-006` | Sub-2s Executive Portfolio Aggregation Under Peak Concurrency | Prohibits per-request full-portfolio RAG recalculation across 1,000 active engagements and 200 concurrent users; requires materialized read models and indexed group aggregation | Executive summary and group pages render in at most 2s (p95); checklist save in at most 500ms (p95) | defined; Solution Architect; closed in `02.02` via `PAT-001` and `TCAP-004` |
| `ARCH-DRV-002` | `BG-002`, `SCP-003`, `SCP-004`, `REQ-004`, `REQ-007`, `REQ-018`, `QAR-002` | Deterministic Pure Rules Engine and Client/Server Validation Parity | Forces isolation of RAG rules, classification, date-planning, and validation logic into a pure no-I/O shared module executable identically by API and UI | 100% pass on `T1`–`T24`, at least 90% rules-engine line coverage, identical client/server validation errors | defined; Engineering Lead; TypeScript shared-runtime stack confirmed in `CP-02.02-ARCH-001` |
| `ARCH-DRV-003` | `BG-003`, `SCP-007`, `REQ-006`, `REQ-008`, `REQ-011`, `REQ-015`, `QAR-003`, `NFR-002` | Storage-Enforced Immutability, Hash-Chained Audit, and 7-Year Retention | Drives relational ACID transactions pairing domain mutations with append-only `AuditEvent`, `ApprovalRecord`, `PhaseSnapshot`, and dated snapshots enforced at storage/API layers | Zero modified or deleted audit/approval records (`SC-006`); daily hash-chain verification; at least 7-year retention | defined; Engineering Lead; PostgreSQL relational store confirmed in `CP-02.02-ARCH-001` |
| `ARCH-DRV-004` | `SCP-001`, `SCP-009`, `REQ-001`, `QAR-003`, `NFR-001`, `NFR-005` | Corporate Microsoft Entra ID SSO, Server-Side Scope Masking (404), and M365 Embedding | Eliminates local passwords, requires OIDC/JWT token validation, centralized `can(user, action, resource)` scope policy, Teams/SharePoint iframe compatibility, and link-only SharePoint evidence | 100% requests authorized server-side; out-of-scope records return HTTP 404; embeddable in Microsoft Teams tab | defined; Security Lead; Azure hosting & Entra ID SSO posture confirmed in `CP-02.02-ARCH-001` |
| `ARCH-DRV-005` | `BG-003`, `SCP-006`, `REQ-014`, `QAR-002` | Macro-Free `.xlsx`/`.xlsm` Workbook Ingestion and Idempotent Merge | Requires safe server-side binary spreadsheet parsing reading raw numeric cell values and cached formulas without macro execution, plus non-destructive diff preview/apply | Reference workbook produces exact `import-spec.md` §8 counts; re-import yields 0 changes; `fieldCorrections` and `MANUAL` types preserved | defined; Solution Architect; realized via `TCAP-006` |
| `ARCH-DRV-006` | `SCP-004`, `SCP-007`, `REQ-007`, `REQ-008`, `REQ-016`, `QAR-002`, `NFR-003` | Time-Based Governance Jobs and Multi-Channel Notifications | Requires reliable idempotent background execution (daily RAG/override expiry/reminders, Monday 00:00 health snapshots) in `America/Chicago` reference zone and async email/Teams dispatch within 5 min | Daily and weekly jobs execute idempotently; notifications dispatched within 5 minutes | defined; PMO Lead; scheduler & Email/Teams channel confirmed in `CP-02.02-ARCH-001` |
| `ARCH-DRV-007` | `SCP-009`, `REQ-004`, `REQ-012`, `QAR-004`, `NFR-004` | Accessible Executive-First SPA UI Inside M365 Ecosystem | Drives single-page React UI with accessible high-density tables, virtualization beyond 50 rows, shape+word+color RAG indicators, and browser-locale formatting | WCAG 2.1 AA; desktop/tablet at least 768px and phone read-only at least 360px; Edge/Chrome/Safari/Teams | defined; UX Lead; React + Fluent UI frontend confirmed in `CP-02.02-ARCH-001` |
| `ARCH-DRV-008` | `SCP-008`, `SCP-009`, `NFR-005`, `QAR-002` | Operational Simplicity and Zero Power BI Dependency | Constrains topology to one deployable web application, one API, and one database (`Constitution Principle IX`) with zero Power BI runtime dependency | Single deployable web+API topology + one database; 99.5% business-hours uptime across US Central and IST | defined; Engineering Lead; single-app Azure topology confirmed in `CP-02.02-ARCH-001` |

### Architecture Quality Scenarios

Specific architecture quality scenarios (`QAS-*`) are defined below to quantify how the architecture satisfies `QAR-001`, `QAR-002`, and `QAR-003` under peak load and adversarial conditions.

| QAS ID | Driver / Source IDs | Stimulus / Condition | Environment / Affected Scope | Required Response And Measure | Architecture Tactic | Status / Owner / Resolution Trigger |
|---|---|---|---|---|---|---|
| `QAS-001` | `ARCH-DRV-001`; `QAR-001`, `NFR-006` | 200 concurrent users open Executive summary and group pages at month-end across 1,000 active engagements | Production runtime (`ARCH-ELEM-002`, `ARCH-ELEM-003`, `ARCH-ELEM-005`) | Portfolio KPIs and grouped worst-first tables render in at most 2 seconds (p95) without per-request rule recomputation | Materialized `EngagementHealth` read model (`PAT-001`) + indexed relational queries | defined; Engineering Lead; verified in staging load test (`SC-008`) |
| `QAS-002` | `ARCH-DRV-001`, `ARCH-DRV-002`; `QAR-001` | PM clicks one-click checklist answer (`Yes`/`No`/`N/A`/`Later`) on a phase with 15 controls | Production runtime (`ARCH-ELEM-002`, `ARCH-ELEM-003`, `ARCH-ELEM-005`) | API validates response, updates `PhaseInstance`/`Deviation`, appends `AuditEvent`, refreshes `EngagementHealth`, and responds in at most 500 ms (p95) | Single-engagement ACID transaction + synchronous scoped health recompute (`PAT-002`) | defined; Engineering Lead; verified via API latency tests |
| `QAS-003` | `ARCH-DRV-003`, `ARCH-DRV-004`; `QAR-003` | Out-of-scope user queries an engagement URL or an actor attempts to PATCH/DELETE an `AuditEvent` or `ApprovalRecord` | API policy layer and Datastore (`ARCH-ELEM-003`, `ARCH-ELEM-005`) | Out-of-scope request returns HTTP 404; append-only mutation is refused at both API and DB permission/trigger layer (`SC-006`) | Centralized `can(user, action, resource)` policy (`PAT-003`) + DB append-only enforcement (`ADR-002`) | defined; Security / Engineering Lead; verified in permission matrix & immutability tests |

## System Context And Boundaries

The Delivery Governance Platform operates as the internal enterprise governance system of record within the corporate Microsoft 365 and Microsoft Entra ID boundary. Users access the platform directly in modern browsers or embedded inside Microsoft Teams and SharePoint links, while external document artifacts remain in SharePoint/OneDrive (referenced strictly by HTTPS URL) and historical workbook data enters via PMO-uploaded `.xlsx`/`.xlsm` files until cut-over disablement.

- Business and system purpose: Provide executive customer-first delivery health visibility, enforce engagement-specific phase-gate checklists and DM approvals, and replace the 2026 Delivery Dashboard workbook as system of record.
- System of interest and lifecycle scope: Delivery Governance Platform (`Release 1`) covering `MOD-001` through `MOD-012` for ~160 current engagements scaling to 1,000 active / 5,000 total engagements and 300 named users.
- In-scope responsibilities: Entra ID SSO authentication and role-scope enforcement, customer/engagement master data, lifecycle checklists/deviations/approvals, deterministic RAG rules and weekly trends, baseline/change control, register, status/metrics, executive/group views, workbook migration, immutable audit/exports, and notifications.
- External actors and systems: Corporate users (PM, DM, Executive, Account Manager, PMO Admin); Microsoft Entra ID (identity provider); Microsoft Teams / SharePoint Online (embedding host and evidence repository target); Corporate Email / Teams Notification Channel (outbound delivery); Legacy 2026 Delivery Dashboard `.xlsx`/`.xlsm` workbooks (one-time/pre-cutover import input).
- Trust boundaries and material information exchanges: Browser/Teams client to Platform Boundary crosses corporate HTTPS/TLS 1.2+ carrying Entra ID OIDC/JWT bearer tokens; Platform to Entra ID verifies identity and directory group claims; Platform to Email/Teams dispatches deep-linked notifications without leaking full SOW commercial details; Platform to SharePoint/OneDrive exchanges user-authored HTTPS links only (never downloading/storing customer documents); Platform to Legacy Workbook accepts macro-free spreadsheet uploads up to 25 MB from PMO Admin only.
- Explicit non-goals: Financial actuals, invoicing, margin, revenue recognition, FX conversion, resource allocation beyond FTE/open roles, live timesheet/ITSM/test/CRM integrations, native mobile apps, external customer access, and Power BI dependency.
- Material organizational, regulatory, technical, or delivery constraints: Microsoft Entra ID SSO for India and US staff; M365 Teams/SharePoint embeddability; SOW/contract end dates excluded from RAG and leadership highlights; 7-year audit/approval/closed-engagement retention; OWASP ASVS Level 2; WCAG 2.1 AA; single-app/API/DB simplicity (`Constitution IX`).
- Approved Requirements And Flow baseline: `stages/plan/requirements-and-flow/requirements-and-flow.md` (`BG-001` to `BG-004`, `SCP-001` to `SCP-012`, `MOD-001` to `MOD-012`, `REQ-001` to `REQ-018`, `QAR-001` to `QAR-005`, `NFR-001` to `NFR-006`, `OPEN-REQ-001` to `OPEN-REQ-005`).

### C4 System Context Diagram

```mermaid
flowchart LR
  subgraph ExternalUsers["Corporate Users (US & India)"]
    ARCH_ELEM_USR_EXEC["ARCH-ELEM-U01: Executive / Account Mgr\n[Person]\nReviews portfolio & customer health"]
    ARCH_ELEM_USR_DM["ARCH-ELEM-U02: Delivery Manager\n[Person]\nGoverns book, approves gates & CRs"]
    ARCH_ELEM_USR_PM["ARCH-ELEM-U03: Project Manager\n[Person]\nCompletes checklists, register, status"]
    ARCH_ELEM_USR_PMO["ARCH-ELEM-U04: PMO Admin\n[Person]\nConfigures rules, templates & imports"]
  end

  subgraph PlatformBoundary["System of Interest Boundary"]
    ARCH_ELEM_SYS["ARCH-ELEM-001: Delivery Governance Platform\n[Software System]\nGovernance system of record, rule-based RAG,\ngate approvals, executive views & audit"]
  end

  subgraph ExternalSystems["Corporate M365 & Legacy Inputs"]
    ARCH_ELEM_ENTRA["ARCH-ELEM-EXT01: Microsoft Entra ID\n[External System]\nCorporate SSO & directory groups"]
    ARCH_ELEM_M365["ARCH-ELEM-EXT02: Microsoft Teams & SharePoint\n[External System]\nTab/link host & customer evidence repository"]
    ARCH_ELEM_NOTIFY["ARCH-ELEM-EXT03: Corporate Mail / Teams Channel\n[External System]\nNotification delivery"]
    ARCH_ELEM_XLSX["ARCH-ELEM-EXT04: 2026 Delivery Dashboard Workbook\n[External File Input]\nLegacy .xlsx/.xlsm source pre-cutover"]
  end

  ARCH_ELEM_USR_EXEC -->|"ARCH-REL-001: Views portfolio, drills to causes, overrides RAG [HTTPS/TLS]"| ARCH_ELEM_SYS
  ARCH_ELEM_USR_DM -->|"ARCH-REL-002: Approves gates, CRs, exceptions; maintains book [HTTPS/TLS]"| ARCH_ELEM_SYS
  ARCH_ELEM_USR_PM -->|"ARCH-REL-003: Answers controls, logs register/metrics/status [HTTPS/TLS]"| ARCH_ELEM_SYS
  ARCH_ELEM_USR_PMO -->|"ARCH-REL-004: Configures thresholds/templates, imports workbooks [HTTPS/TLS]"| ARCH_ELEM_SYS

  ARCH_ELEM_SYS -->|"ARCH-REL-005: Authenticates tokens & resolves group claims [OIDC/JWT]"| ARCH_ELEM_ENTRA
  ARCH_ELEM_M365 -->|"ARCH-REL-006: Embeds app UI as Teams tab / SharePoint link [HTTPS iframe]"| ARCH_ELEM_SYS
  ARCH_ELEM_SYS -.->|"ARCH-REL-007: Stores & opens evidence hyperlinks only [HTTPS URL]"| ARCH_ELEM_M365
  ARCH_ELEM_SYS -->|"ARCH-REL-008: Dispatches approval/overdue reminders [SMTP / Graph / Webhook]"| ARCH_ELEM_NOTIFY
  ARCH_ELEM_XLSX -->|"ARCH-REL-009: One-time & pre-cutover workbook upload [Binary .xlsx/.xlsm]"| ARCH_ELEM_SYS
```

**Diagram key:** Solid arrows indicate active runtime requests or data flows; dashed arrows indicate URL-only evidence navigation; `ARCH-ELEM-*` identifies persons, software systems, and external boundaries; `ARCH-REL-*` identifies directional trust-boundary exchanges.

### Context Explanation

The System Context diagram establishes a single governed platform boundary (`ARCH-ELEM-001`) separating internal delivery governance from external corporate identity, workplace collaboration, notification channels, and legacy spreadsheet files. Placing Microsoft Entra ID (`ARCH-ELEM-EXT01`) outside the boundary ensures zero local password storage (`REQ-001`), while treating SharePoint/OneDrive (`ARCH-ELEM-EXT02`) purely as an external hyperlink target prevents customer documents from entering the platform's storage or compliance footprint (`NFR-001`).

Three trust-boundary consequences govern downstream design. First, because the UI is embedded inside Microsoft Teams and SharePoint (`ARCH-REL-006`), Content Security Policy (`frame-ancestors`) and SSO silent/popup auth flows must explicitly permit corporate Teams/SharePoint origins without weakening clickjacking protection. Second, commercial SOW values remain protected inside the platform boundary: outbound notifications (`ARCH-REL-008`) carry deep links and event titles rather than confidential commercial payloads. Third, the legacy Excel workbook (`ARCH-REL-009`) enters strictly as untrusted binary data through a PMO-only ingestion path that can be permanently disabled after cut-over.

## Architectural Foundation

The platform adopts a **Single-Deployable Modular Monolith with Materialized Read Models and Shared Pure Domain Logic** (`Constitution Principle IX`, `plan-input.md` §3). Evaluating complexity against the 3-year scale envelope (1,000 active engagements, 200 concurrent users, 2M audit events) shows that distributed microservices or separate analytics pipelines (such as Power BI) would introduce unnecessary operational latency, network serialization overhead, and eventual-consistency hazards for transactional audit and gate approvals.

### Reference Architecture Decision

No external enterprise reference-architecture pack was supplied in Project Intake; instead, the design aligns directly with the modular single-application architecture pattern prescribed by `Constitution Principle IX` and `plan-input.md` §3.

| Foundation Decision | Source / Version | Applicability And Driver IDs | Constraints / Required Elements | Tailoring Boundaries / Deviations | Status / ADR |
|---|---|---|---|---|---|
| `REFARCH-001`: Single-Deployable Modular Monolith + Materialized Read Models | `stages/00-project-intake/sources/uploads/documents/constitution.md` (Principle IX); `plan-input.md` (Sections 2–3) | Applies to entire platform; addresses `ARCH-DRV-001`, `ARCH-DRV-002`, `ARCH-DRV-003`, `ARCH-DRV-008` | One web frontend, one typed API/worker process boundary (or single deployable host + background job runner), and one ACID relational database; modular domain boundaries (`MOD-001` through `MOD-012`) | Rejects microservices split and rejects Power BI dependency (`NFR-005`); allows separating background worker execution within the same deployable codebase if hosting requires a separate timer/worker process | user-confirmed; `ADR-001`; confirmed in `CP-02.02-ARCH-001` |

### Architecture Tactics And Significant Patterns

Only patterns and tactics that directly resolve the retained architecture drivers and quality scenarios (`QAS-001` to `QAS-003`) are retained below.

| Pattern / Tactic Decision ID | Type | Driver / QAS IDs | Selected Pattern Or Tactic | Applies To | Constraints / Trade-offs | Status / ADR |
|---|---|---|---|---|---|---|
| `PAT-001` | quality tactic | `ARCH-DRV-001`; `QAS-001` | **Materialized Read Model (`EngagementHealth`)**: Synchronously recompute and persist each engagement's `rag`, `computedRag`, `dimensions`, `reasons`, and `counts` inside mutating transactions and daily time-rule sweeps; serve Executive summary and group tables strictly from indexed aggregations | `ARCH-ELEM-003`, `ARCH-ELEM-005`, `ARCH-REL-012`, `ARCH-REL-014` | Eliminates O(N) rule evaluation on dashboard loads; adds small write-path recomputation inside engagement mutations (kept fast by single-engagement scope) | selected; `ADR-002` |
| `PAT-002` | architecture pattern | `ARCH-DRV-002`; `QAS-002` | **Pure Shared Rules & Validation Kernel**: Isolate RAG computation, classification (`BR-1.1`), date planning (`BR-2.2`), credible mitigation (`BR-5`), and input validation into a zero-I/O deterministic module executed server-side as authority and imported by the browser SPA for instant preview | `ARCH-ELEM-002`, `ARCH-ELEM-003`, `ARCH-ELEM-006` | Requires compatible runtime across frontend and backend (strongly favors TypeScript on both SPA and API); prevents rule drift between UI preview and API enforcement | user-confirmed; `ADR-001` |
| `PAT-003` | quality tactic | `ARCH-DRV-004`; `QAS-003` | **Centralized Policy & 404 Scope Masking**: Enforce `can(user, action, resource)` in one server-side authorization middleware/policy layer; return HTTP 404 for out-of-scope records and HTTP 403 only for unauthorized actions on in-scope records | `ARCH-ELEM-003`, `ARCH-REL-011` | Prevents existence leakage across customers/books; requires every query and mutation handler to pass through scope resolution | selected; `ADR-003` |
| `PAT-004` | quality tactic | `ARCH-DRV-003`; `QAS-003` | **Transactional Append-Only & Daily Hash-Chain Integrity**: Write `AuditEvent` and immutable records (`ApprovalRecord`, `PhaseSnapshot`, snapshots) in the same DB transaction as domain mutations; enforce `INSERT`-only permissions/triggers in the datastore and verify daily hash chains | `ARCH-ELEM-003`, `ARCH-ELEM-004`, `ARCH-ELEM-005`, `ARCH-REL-014` | Enforces Constitution Principle III at storage level; requires separate append-only migration/remediation discipline (corrections are new records, never `UPDATE`/`DELETE`) | selected; `ADR-004` |
| `PAT-005` | architecture pattern | `ARCH-DRV-006`; `QAS-001` | **Idempotent Command & Scheduled Sweep Pattern**: Require client idempotency keys on submit/approve/reject/import commands, optimistic concurrency (`ETag`/`If-Match`/`rowVersion`) on mutable entities, and idempotent daily/weekly scheduled jobs in `America/Chicago` reference time | `ARCH-ELEM-003`, `ARCH-ELEM-004`, `ARCH-REL-015` | Prevents duplicate gate approvals/imports on double-clicks or retries; requires scheduled job locking so multiple instances do not double-fire weekly snapshots | selected; `ADR-005` |

## Architecture Structure

The platform realizes its twelve business modules through six cohesive technical capabilities mapped onto five deployable/runnable C4 Containers plus the shared pure domain kernel. Technology selection is driven directly by `plan-input.md` §2 criteria: parity for the shared pure rules engine, relational integrity and append-only enforcement, WCAG 2.1 AA / Fluent UI M365 parity, macro-free spreadsheet parsing, and operational simplicity.

### Technical Capability And Technology Decisions

Each retained architecture driver maps to a bounded technical capability below, pairing neutral capability requirements with technology selections confirmed by the user in `CP-02.02-ARCH-001`.

| Technical Capability ID | Capability And Purpose | Driver / QAS IDs | Realization Mode And Selected Technology | Material Alternatives And Rationale | Responsible C4 Container IDs | Status / Owner / Resolution Trigger |
|---|---|---|---|---|---|---|
| `TCAP-001` | **Executive & Governance Web SPA**: Accessible, keyboard-operable SPA supporting Executive summary, group pages, 6-tab engagement workspace, inline checklists, and Teams/SharePoint tab embedding | `ARCH-DRV-004`, `ARCH-DRV-007`; `QAS-001`, `QAS-002` | custom (`frontend-react`); **React + TypeScript + Fluent UI** (with table virtualization and accessible SVG+text charts) | Alternative: Angular (`frontend-angular`). React + Fluent UI aligns directly with M365/Teams look-and-feel (`plan-input.md` §2), WCAG 2.1 AA, and shares TypeScript validation/rules directly | `ARCH-ELEM-002`, `ARCH-ELEM-006` | user-confirmed; Engineering Lead; confirmed in `CP-02.02-ARCH-001` |
| `TCAP-002` | **Governance REST API & Policy Engine**: Authenticated HTTPS JSON API (`/api/v1`), Entra ID JWT validation, centralized `can()` authorization, ETag concurrency, idempotent commands, and transactional orchestration | `ARCH-DRV-002`, `ARCH-DRV-004`, `ARCH-DRV-008`; `QAS-001`, `QAS-002`, `QAS-003` | custom (`backend-node-typescript`); **Node.js + TypeScript** (Fastify or NestJS REST API) | Alternatives: `.NET` (`backend-dotnet`), Python (`backend-python`), Java (`backend-java`). Node/TypeScript enables zero-translation sharing of the pure rules & validation kernel (`TCAP-003`) with the React SPA (`plan-input.md` §2) | `ARCH-ELEM-003`, `ARCH-ELEM-006` | user-confirmed; Engineering Lead; confirmed in `CP-02.02-ARCH-001` |
| `TCAP-003` | **Pure Rules, Classification & Validation Kernel**: Zero-I/O deterministic engine computing RAG, dimensions, reasons, classification (`BR-1.1`), date planning (`BR-2.2`), phase gating (`BR-2.5`–`2.8`), and schema validation | `ARCH-DRV-002`; `QAS-002` | custom; **Shared TypeScript Pure Package** consumed by API (authoritative) and SPA (preview) | Alternative: Duplicate rules in C#/Python + TypeScript. Rejected because `plan-input.md` §2 and `Constitution VI` favor one shared pure module ensuring identical client/server behavior | `ARCH-ELEM-006` (embedded in `ARCH-ELEM-002` and `ARCH-ELEM-003`) | user-confirmed; Engineering Lead; confirmed in `CP-02.02-ARCH-001` |
| `TCAP-004` | **Transactional System of Record & Materialized Read Store**: Relational persistence for master data, baselines, CRs, checklists, materialized `EngagementHealth`, and storage-locked append-only audit/snapshot tables | `ARCH-DRV-001`, `ARCH-DRV-003`; `QAS-001`, `QAS-003` | platform (`datastore-postgres`); **PostgreSQL** (with relational FKs, composite indexes, JSONB for snapshots/templates, and DB-enforced append-only triggers/grants) | Alternatives: Microsoft SQL / Azure SQL (`datastore-mssql`), MongoDB (`datastore-mongodb`). Relational DB recommended in `plan-input.md` §2 over document store for strict integrity, group reporting, and append-only audit enforcement; PostgreSQL chosen for open portability + JSONB snapshot flexibility | `ARCH-ELEM-005` | user-confirmed; Engineering Lead; confirmed in `CP-02.02-ARCH-001` |
| `TCAP-005` | **Scheduled Governance Jobs & Notification Dispatcher**: Daily time-rule evaluation (overdue milestones/actions/reviews, override expiry, audit hash-chain verify), Monday 00:00 `HealthSnapshot` job, and async Email/Teams dispatch | `ARCH-DRV-006`; `QAS-001` | custom + platform; **TypeScript Background Worker / Platform Scheduler** + Corporate Email (SMTP/Graph) & Teams Webhook/Bot | Alternatives: External message broker / separate microservices. Unnecessary at 1,000 engagements; in-platform job scheduler + DB outbox/queue keeps deployment simple (`Constitution IX`) | `ARCH-ELEM-004` | user-confirmed; PMO Lead; confirmed in `CP-02.02-ARCH-001` |
| `TCAP-006` | **Macro-Free Workbook Parser & Scoped Exporter**: Reads raw cell values and cached formulas from `.xlsx`/`.xlsm` without executing macros; generates scope-filtered `.xlsx`/`.csv` exports | `ARCH-DRV-005`; `QAS-001` | reuse (TypeScript spreadsheet library); **Server-side `.xlsx`/`.xlsm` parser & `.xlsx`/`.csv` generator** inside API/worker | Alternative: Client-side-only parsing. Server-side authoritative parsing ensures security, 25 MB limit enforcement, macro non-execution, and scope-verified exports | `ARCH-ELEM-003` | defined; Solution Architect; library selection finalized in `02.05` |

### C4 Container Diagrams

```mermaid
flowchart TB
  USR["ARCH-ELEM-U05: Authenticated Delivery Users\n(PM, DM, Exec, Account Mgr, PMO Admin)"]
  ENTRA["ARCH-ELEM-EXT01: Microsoft Entra ID\n[External IdP]"]
  NOTIFY["ARCH-ELEM-EXT03: Corporate Mail & Teams\n[External Messaging]"]
  SP["ARCH-ELEM-EXT02: SharePoint / OneDrive\n[External Evidence Links]"]

  subgraph HostingBoundary["ARCH-ELEM-SYS01: Azure App Service / Single Deployable Host Boundary"]
    SPA["ARCH-ELEM-002: Web Application SPA\n[Container: React + TypeScript + Fluent UI]\nExecutive views, checklists, register, import UI"]
    API["ARCH-ELEM-003: Governance REST API\n[Container: Node.js + TypeScript]\nAuthZ policy, workflow state machine, workbook\nparser, exports, EngagementHealth updates"]
    WORKER["ARCH-ELEM-004: Governance Scheduler & Worker\n[Container: Node.js Timer / Job Runner]\nDaily RAG/expiry/reminders, Monday 00:00\nHealthSnapshots, async notification dispatch"]
    KERNEL["ARCH-ELEM-006: Shared Pure Rules & Validation Kernel\n[Shared Package: Zero-I/O TypeScript]\nRAG rules, BR-1.1 classification, BR-2.2 dates, validation"]
    DB[("ARCH-ELEM-005: Relational Governance Database\n[Container: PostgreSQL]\nMaster data, EngagementHealth read model,\nappend-only AuditEvent & PhaseSnapshots")]
  end

  USR -->|"ARCH-REL-010: Uses UI in browser or Teams tab [HTTPS/TLS]"| SPA
  SPA -.->|"ARCH-REL-011a: Imports pure preview & validation [In-browser JS]"| KERNEL
  SPA -->|"ARCH-REL-011: Calls REST API with bearer JWT & If-Match [HTTPS JSON /api/v1]"| API
  API -->|"ARCH-REL-012: Executes authoritative rules & validation [In-process call]"| KERNEL
  API -->|"ARCH-REL-013: Validates JWT / OIDC claims [HTTPS OIDC/JWKS]"| ENTRA
  API -->|"ARCH-REL-014: Transactional R/W, append-only INSERTs, EngagementHealth reads [SQL/TLS]"| DB
  WORKER -->|"ARCH-REL-015: Daily/weekly sweeps, reads pending notifications, writes snapshots [SQL/TLS]"| DB
  WORKER -->|"ARCH-REL-016: Evaluates time-based RAG rules [In-process call]"| KERNEL
  WORKER -->|"ARCH-REL-017: Sends deep-linked reminders within 5 min [SMTP / Graph / Teams API]"| NOTIFY
  SPA -.->|"ARCH-REL-018: Opens evidence URLs in new tab [HTTPS URL]"| SP
```

**Diagram key:** Solid arrows show runtime network, SQL, or in-process calls; dashed arrows show shared in-browser kernel packaging or external hyperlink navigation; `ARCH-ELEM-002` through `ARCH-ELEM-006` are the C4 Containers/shared deployable units inside `ARCH-ELEM-SYS01` (Azure App Service + Azure Database for PostgreSQL, user-confirmed).

### Container Architecture Explanation

Separating the deployable system into the Web SPA (`ARCH-ELEM-002`), Governance REST API (`ARCH-ELEM-003`), Scheduler/Worker (`ARCH-ELEM-004`), and PostgreSQL Database (`ARCH-ELEM-005`)—while sharing the zero-I/O Rules & Validation Kernel (`ARCH-ELEM-006`) across both browser and server—satisfies `Constitution Principle IX` (one deployable web+API application and one database) without duplicating business rules. Because `ARCH-ELEM-003` and `ARCH-ELEM-004` share the exact domain codebase and database, daily time-based evaluations, weekly `HealthSnapshot` generation, and synchronous mutation-driven `EngagementHealth` updates execute identical rule logic.

The primary operational trade-off is running `ARCH-ELEM-003` (interactive API) alongside `ARCH-ELEM-004` (scheduled sweeps and `.xlsx` export/import parsing) against a single relational database (`ARCH-ELEM-005`). Downstream `02.05 Solution Blueprint` and `02.06 Data Architecture` must protect interactive p95 checklist latency (at most 500 ms) by keeping workbook parsing/export generation bounded, indexing `EngagementHealth`, `PhaseInstance`, `RegisterItem`, and `AuditEvent` query paths, and ensuring daily/weekly batch jobs process active engagements in bounded batches with distributed job locking.

## Cross-Cutting Guardrails

Downstream `02.05 Solution Blueprint`, `02.06 Data Architecture`, `02.04 Experience Design`, and `02.03 QA Strategy` must enforce the following architecture-level guardrails without exception.

| Decision / Rule ID | Domain | Driver / Source IDs | Direction Or Guardrail | Applies To ARCH Elements / Relationships | Consequence / Prohibited Approach | Evidence / Downstream Obligation | Status / Owner |
|---|---|---|---|---|---|---|---|
| `ADR-001` | runtime | `ARCH-DRV-002`, `ARCH-DRV-007`, `ARCH-DRV-008`; `REQ-007`, `REQ-018` | Adopt single-deployable TypeScript full-stack (`React + Fluent UI` SPA, `Node.js + TypeScript` API/worker, shared zero-I/O domain kernel) hosted on corporate cloud (Azure App Service) with zero Power BI dependency | `ARCH-ELEM-002`, `ARCH-ELEM-003`, `ARCH-ELEM-004`, `ARCH-ELEM-006` | Prohibits microservices proliferation, Power BI dependencies, and re-implementing RAG rules separately in client vs server | `02.05` defines exact module structure and package layout | user-confirmed; Engineering Lead |
| `ADR-002` | data | `ARCH-DRV-001`, `ARCH-DRV-003`; `REQ-007`, `REQ-015`, `QAS-001`, `QAS-003` | Use PostgreSQL as relational system of record with materialized `EngagementHealth` read model, `rowVersion`/`ETag` optimistic concurrency, and DB-enforced append-only immutability (triggers/revoked UPDATE-DELETE) + daily hash-chain verification for `AuditEvent` and immutable snapshots | `ARCH-ELEM-005`, `ARCH-REL-014`, `ARCH-REL-015` | Prohibits soft/hard deletes or updates on `AuditEvent`, `ApprovalRecord`, `PhaseSnapshot`, `HealthSnapshot`, `StatusUpdate`, `EffortSnapshot`, `CapacitySnapshot`, `QualitySnapshot`, `ImportBatch`; prohibits N+1 per-request portfolio RAG recomputation | `02.06` defines physical schema, triggers, and indexes | user-confirmed; Data Architect |
| `ADR-003` | security | `ARCH-DRV-004`; `REQ-001`, `QAR-003`, `NFR-001`, `NFR-005` | Enforce corporate Entra ID SSO (no local passwords), single server-side `can(user, action, resource)` authorization policy returning HTTP 404 for out-of-scope resources, TLS 1.2+ and encryption at rest, Teams/SharePoint CSP `frame-ancestors`, and HTTPS URL-only evidence links | `ARCH-ELEM-002`, `ARCH-ELEM-003`, `ARCH-REL-011`, `ARCH-REL-013`, `ARCH-REL-018` | Prohibits client-only authorization hiding, HTTP 403 existence leaks on out-of-scope IDs, storing uploaded customer files, and logging confidential SOW amounts/PII in plain-text logs | `02.05` specifies Entra ID token validation, CSP headers, and permission matrix tests | user-confirmed; Security Lead |
| `ADR-004` | integration | `ARCH-DRV-005`, `ARCH-DRV-006`; `REQ-014`, `REQ-016`, `NFR-004` | Parse `.xlsx`/`.xlsm` uploads (at most 25 MB) strictly server-side using raw numeric values and cached formula values with macro execution disabled; keep SOW values per-currency (no FX conversion); dispatch notifications via Email + Teams within 5 minutes | `ARCH-ELEM-003`, `ARCH-ELEM-004`, `ARCH-REL-009`, `ARCH-REL-017` | Prohibits macro execution, formatted-text currency parsing, silent overwriting of `fieldCorrections` or `MANUAL` engagement types, and automatic FX conversion | `02.05` defines importer pipeline and Email/Teams outbox dispatcher | user-confirmed; Integration Architect |
| `ADR-005` | resilience | `ARCH-DRV-006`, `ARCH-DRV-008`; `REQ-008`, `REQ-011`, `NFR-003` | Require idempotency keys on submit/approve/reject/import mutations; evaluate calendar "Today" rules in configurable server time zone (default `America/Chicago`) while storing timestamps in UTC and calendar dates zone-free; run daily/weekly jobs idempotently with distributed lock | `ARCH-ELEM-003`, `ARCH-ELEM-004`, `ARCH-REL-014`, `ARCH-REL-015` | Prohibits time-zone shifting of SOW/milestone/due `date` fields and prohibits unguarded non-idempotent cron jobs | `02.05` and `02.06` enforce UTC vs calendar `date` types and job lease locking | resolved; Engineering Lead |
| `ADR-006` | operability | `ARCH-DRV-001`, `ARCH-DRV-007`; `QAR-004`, `QAR-005`, `NFR-002` | Emit structured JSON logs with `X-Request-Id` correlation, expose health check endpoint, enforce WCAG 2.1 AA with shape+word+color RAG indicators and keyboard navigation, and retain audit/approval/closed data for at least 7 years (`OPEN-REQ-005`) | `ARCH-ELEM-002`, `ARCH-ELEM-003`, `ARCH-ELEM-004`, `ARCH-ELEM-005` | Prohibits color-only RAG indicators, SOW/contract end dates driving RAG or leadership KPIs (`FR-053`), and logging sensitive commercial data | `02.03` enforces WCAG and telemetry checks; `02.04` enforces shape+word+color tokens | resolved; Engineering & UX Leads |
| `ADR-007` | deployment | `ARCH-DRV-008`; `QAR-002`, `NFR-006` | Provision Dev, Test/Staging (production-like 500+ projects, 100+ users), and Production via Infrastructure as Code with CI quality/security gates and manual approval CD | `ARCH-ELEM-SYS01` | Prohibits manual snowflake production environments or unvalidated threshold/rule changes bypassing test suites (`Constitution VI`) | `02.05` details Azure App Service + managed PostgreSQL IaC topology | user-confirmed; Engineering Lead |

## Decisions And Traceability

Every retained architecture driver (`ARCH-DRV-001` through `ARCH-DRV-008`) and quality scenario (`QAS-001` through `QAS-003`) traces below to foundation choices, technical capabilities, C4 Containers, guardrails, and downstream realization obligations.

### Architecture Realization Traceability

This traceability view verifies complete architectural coverage of every retained driver without duplicating requirement-level design details owned by `02.05 Solution Blueprint`.

| Driver / QAS IDs | Foundation / Pattern / Tactic IDs | Technical Capability IDs | Responsible ARCH Elements | Guardrail / ADR IDs | Downstream Realization Obligation | Coverage Status / Gap |
|---|---|---|---|---|---|---|
| `ARCH-DRV-001`, `QAS-001` | `REFARCH-001`, `PAT-001` | `TCAP-001`, `TCAP-004` | `ARCH-ELEM-002`, `ARCH-ELEM-003`, `ARCH-ELEM-005`, `ARCH-REL-012`, `ARCH-REL-014` | `ADR-001`, `ADR-002`, `ADR-006` | `02.05` defines `EngagementHealth` refresh triggers and query endpoints; `02.06` defines indexes; `02.03` defines 1,000-engagement load test | covered; stack confirmed in `CP-02.02-ARCH-001` |
| `ARCH-DRV-002`, `QAS-002` | `REFARCH-001`, `PAT-002` | `TCAP-002`, `TCAP-003` | `ARCH-ELEM-002`, `ARCH-ELEM-003`, `ARCH-ELEM-006`, `ARCH-REL-011a`, `ARCH-REL-012` | `ADR-001` | `02.05` packages the shared pure domain kernel and validation schemas; `02.03` enforces test-first coverage of `T1`–`T24` at >=90% | covered; TypeScript stack confirmed in `CP-02.02-ARCH-001` |
| `ARCH-DRV-003`, `QAS-003` | `REFARCH-001`, `PAT-004` | `TCAP-004` | `ARCH-ELEM-003`, `ARCH-ELEM-005`, `ARCH-REL-014` | `ADR-002`, `ADR-006` | `02.06` defines append-only tables, DB triggers/grants, daily hash-chain table, and 7-year retention; `02.03` tests immutability refusal | covered; PostgreSQL confirmed in `CP-02.02-ARCH-001` |
| `ARCH-DRV-004`, `QAS-003` | `PAT-003` | `TCAP-001`, `TCAP-002` | `ARCH-ELEM-002`, `ARCH-ELEM-003`, `ARCH-ELEM-EXT01`, `ARCH-ELEM-EXT02`, `ARCH-REL-005`, `ARCH-REL-006`, `ARCH-REL-013`, `ARCH-REL-018` | `ADR-003` | `02.05` implements Entra ID token verification, `can()` policy layer, 404 masking, and Teams CSP; `02.03` runs permission-matrix tests | covered; Azure hosting/SSO confirmed in `CP-02.02-ARCH-001` |
| `ARCH-DRV-005` | `REFARCH-001`, `PAT-005` | `TCAP-006` | `ARCH-ELEM-003`, `ARCH-ELEM-005`, `ARCH-REL-009` | `ADR-004`, `ADR-005` | `02.05` implements macro-free `.xlsx`/`.xlsm` parser, preview diff, and idempotent apply; `02.03` tests golden-file 159-row reconciliation | covered; library choice finalized in `02.05` |
| `ARCH-DRV-006` | `PAT-005` | `TCAP-005` | `ARCH-ELEM-004`, `ARCH-ELEM-005`, `ARCH-ELEM-EXT03`, `ARCH-REL-015`, `ARCH-REL-016`, `ARCH-REL-017` | `ADR-004`, `ADR-005` | `02.05` designs idempotent daily/weekly job runner and Email/Teams notification dispatcher | covered; Email/Teams & scheduler confirmed in `CP-02.02-ARCH-001` |
| `ARCH-DRV-007` | `PAT-002` | `TCAP-001` | `ARCH-ELEM-002`, `ARCH-REL-010` | `ADR-001`, `ADR-006` | `02.04` designs Fluent UI components, shape+word+color tokens, keyboard flows, and responsive layouts | covered; React + Fluent UI confirmed in `CP-02.02-ARCH-001` |
| `ARCH-DRV-008` | `REFARCH-001` | `TCAP-001`, `TCAP-002`, `TCAP-004`, `TCAP-005` | `ARCH-ELEM-SYS01` | `ADR-001`, `ADR-007` | `02.05` defines single-app IaC deployment topology across Dev/Staging/Prod | covered; Azure App Service hosting confirmed in `CP-02.02-ARCH-001` |

### Architecture Decision Checkpoint

This checkpoint captures the confirmed approval state of the foundational technology, datastore, hosting, and notification decisions in `02.02`, unlocking downstream `02.03`, `02.04`, `02.05`, and `02.06` artifacts.

- Checkpoint ID: `CP-02.02-ARCH-001`
- Scope: foundation, architecture-significant pattern, capability, technology, boundary, and guardrail decisions in this HLD
- Status: user-confirmed
- Approver and date: User (`2026-11-26`)
- Accepted Decision IDs: `REFARCH-001`, `PAT-001`, `PAT-002`, `PAT-003`, `PAT-004`, `PAT-005`, `TCAP-001`, `TCAP-002`, `TCAP-003`, `TCAP-004`, `TCAP-005`, `TCAP-006`, `ADR-001`, `ADR-002`, `ADR-003`, `ADR-004`, `ADR-005`, `ADR-006`, `ADR-007`
- Unresolved Decision IDs and resolution triggers: none

### Architecture Decision Log

All foundational technology, boundary, and cross-cutting decisions are captured directly in the Foundation, Technical Capability, and Cross-Cutting Guardrails tables above (`REFARCH-001`, `PAT-001` through `PAT-005`, `TCAP-001` through `TCAP-006`, and `ADR-001` through `ADR-007`). No separate additional decision rows are required.

### Open Items

All `02.02` architecture stack, datastore, hosting, and notification decisions have been confirmed by the user in `CP-02.02-ARCH-001`. Upstream product-intent open items (`OPEN-REQ-001` through `OPEN-REQ-005`) remain in `stages/plan/requirements-and-flow/requirements-and-flow.md`.

| Open ID | Unresolved Matter | Why It Belongs Here | Resolution Path | Closure Evidence | Approval Authority | Blocking Effect | Status |
|---|---|---|---|---|---|---|---|
None.
