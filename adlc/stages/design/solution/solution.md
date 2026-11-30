# Solution Blueprint

This Solution Blueprint translates the confirmed High-Level Architecture (`stages/design/architecture-hld/high-level-design.md`) into an unambiguous, construction-ready system design for the Delivery Governance Platform before Data Architecture physical modeling (`02.06`) and Product Backlog synthesis (`03.01`).

## 1.0 Solution Overview

This Blueprint is the construction authority between High-Level Architecture and Product Backlog. High-Level Architecture owns why the containers and boundaries exist; this Blueprint owns how every developed container is internally structured and how all containers collaborate; `02.06 Data Architecture` (`stages/design/data-architecture/data-architecture.md`) owns canonical physical data design; and downstream backlog-item LLDs specialize only item-local implementation deltas without reopening shared choices.

How to read this document: **Section 1.0** (`1.1` through `1.4`) binds governing baselines, traces the HLD transition, realizes `REFARCH-001` and `PAT-001` through `PAT-005`, and classifies every HLD container. **Section 2.0** (`2.1` through `2.5`) settles shared technology pins, workspace layout, capability placement, wire/logging/security conventions, exact configuration keys, and bootstrap order. **Section 3.0** (`3.1` through `3.4`) serves as the sole internal construction authority for each developed container (`ARCH-ELEM-006`, `ARCH-ELEM-003`, `ARCH-ELEM-004`, `ARCH-ELEM-002`). **Section 4.0** fixes managed and external boundary adapters without inventing provider internals. **Section 5.0** owns end-to-end multi-container runtime scenarios (`SOL-SCEN-*`). **Section 6.0** separates logical contracts (`SOL-CONTRACT-*`) from physical integration bindings (`SOL-INT-*`). **Section 7.0** defines logical data ownership (`SOL-DATA-*`) and hands off physical schema, triggers, and indexes to `02.06`. **Section 8.0** maps deployable units (`SOL-DEPLOY-*`) across Dev, Staging, and Production. **Section 9.0** closes Blueprint decisions (`SOL-DEC-*`, `SOL-CTRL-*`), confirms zero Blueprint open items, and establishes construction readiness. **Section 10.0** (`10.1` through `10.3`) supplies derived traceability across requirements, C4 Component views (`SOL-VIEW-CMP-*`), and cross-cutting controls.

- Project or scope: Delivery Governance Platform (Release 1 — `MOD-001` through `MOD-012`, `REQ-001` through `REQ-018`)
- Engagement type: Internal Enterprise Governance Web Platform (greenfield build replacing legacy workbook)
- Approved architecture baseline: `stages/design/architecture-hld/high-level-design.md` (`CP-02.02-ARCH-001`)
- Approved stack decision source: `stages/design/architecture-hld/high-level-design.md` (`ADR-001`, `ADR-002`, `ADR-003`, `ADR-004`, `ADR-007`) and `stages/design/qa-strategy/qa-strategy.md` (`CP-02.03-QA-001`)
- Construction readiness: `construction-defined`
- Product Backlog entry: `permitted-after-02.06`
- Last updated: 2026-11-26
- Maintained by: `agents/solution-architect.md`

### 1.1 Governing Baselines

All solution construction choices derive strictly from approved upstream artifacts without altering product intent, quality targets, or UX design tokens.

| Authority | Artifact / Checkpoint | Status | Solution Usage |
|---|---|---|---|
| Requirements and Flow | `stages/plan/requirements-and-flow/requirements-and-flow.md` (`BG-001`, `BG-002`, `BG-003`, `BG-004`, `SCP-001` through `SCP-012`, `MOD-001` through `MOD-012`, `REQ-001` through `REQ-018`, `QAR-001` through `QAR-005`, `NFR-001` through `NFR-006`, `OPEN-REQ-001` through `OPEN-REQ-005`) | approved | Defines authoritative actors, behavioral flows, acceptance criteria, rule obligations, data retention, timezone constraints, and documented open-question defaults |
| High-Level Architecture | `stages/design/architecture-hld/high-level-design.md` (`CP-02.02-ARCH-001`; `ARCH-DRV-001` through `ARCH-DRV-008`; `QAS-001`, `QAS-002`, `QAS-003`; `REFARCH-001`; `PAT-001` through `PAT-005`; `TCAP-001` through `TCAP-006`; `ADR-001` through `ADR-007`) | approved | Fixes system boundaries, C4 Containers, confirmed TypeScript/React/Node/PostgreSQL/Azure stack, and binding architectural guardrails |
| QA Strategy | `stages/design/qa-strategy/qa-strategy.md` (`CP-02.03-QA-001`; `QA-STRAT-DGP-001`; `QA-DEC-001` through `QA-DEC-005`; `QR-001` through `QR-006`; `QG-001` through `QG-004`; `QA-TOOL-001` through `QA-TOOL-010`) | approved | Defines required validation capabilities, toolchain (`Vitest`, `React Testing Library`, `Playwright`, `@axe-core/playwright`, `Testcontainers`, `k6`), test-first seams, and gate blocking criteria |
| Experience Design | `stages/design/ui-design/DESIGN.md` and `stages/design/ui-design/global-shell.html` (`UX-LAYOUT-001` through `UX-LAYOUT-004`; `UX-IA-001` through `UX-IA-004`; `UX-COMP-001` through `UX-COMP-007`; `UX-SHELL-001` through `UX-SHELL-004`) | approved | Fixes `--dgp-*` semantic palette/typography/spacing tokens, sticky header chrome, role nav, accessibility contracts, and responsive rules for `ARCH-ELEM-002` |

### 1.2 Architecture-To-Solution Transition

High-Level Architecture frames a single governed platform (`ARCH-ELEM-001`) hosted inside Azure App Service and managed PostgreSQL (`ARCH-ELEM-SYS01`), mediating corporate users (`ARCH-ELEM-U01` through `ARCH-ELEM-U05` via `ARCH-REL-001` through `ARCH-REL-004` and `ARCH-REL-010`) against Microsoft Entra ID (`ARCH-ELEM-EXT01`), Microsoft Teams and SharePoint Online (`ARCH-ELEM-EXT02`), outbound Corporate Mail and Teams messaging (`ARCH-ELEM-EXT03`), and pre-cutover 2026 Excel workbooks (`ARCH-ELEM-EXT04`).

Within that established HLD boundary, this Solution Blueprint turns every developed container and architectural relationship (`ARCH-REL-005` through `ARCH-REL-018`) into concrete construction elements:
- `ARCH-ELEM-006` (Shared Pure Rules & Validation Kernel), `ARCH-ELEM-003` (Governance REST API), `ARCH-ELEM-004` (Governance Scheduler & Worker), and `ARCH-ELEM-002` (Web Application SPA) are realized as `SOL-COMP-001` through `SOL-COMP-021` inside Section `3.0` (`3.1` through `3.4`).
- `ARCH-ELEM-005` (PostgreSQL) and `ARCH-ELEM-SYS01` (Azure hosting) remain `managed-opaque` boundaries integrated through `SOL-INT-002`, `SOL-DEPLOY-001` through `SOL-DEPLOY-003`, and logical data ownership records (`SOL-DATA-001` through `SOL-DATA-011`) handed to `02.06`.
- `ARCH-ELEM-EXT01` through `ARCH-ELEM-EXT04` remain `external` boundaries bound strictly through `SOL-CONTRACT-002`, `SOL-CONTRACT-003`, `SOL-CONTRACT-006`, `SOL-CONTRACT-009` and `SOL-INT-001`, `SOL-INT-003`, `SOL-INT-004`, `SOL-INT-005`, `SOL-INT-006`, orchestrated via runtime scenarios (`SOL-SCEN-001` through `SOL-SCEN-008`) and security/concurrency controls (`SOL-CTRL-001` through `SOL-CTRL-007`).

### 1.3 Reference Architecture And Pattern Realization

Each HLD foundation constraint (`REFARCH-001`) and quality tactic (`PAT-001` through `PAT-005`) is bound below to concrete Blueprint components, contracts, runtime scenarios, controls, and deployment units.

| Foundation / Pattern ID | HLD Constraint / Obligation | Realized By SOL IDs | Project Tailoring / Construction Consequence | Deviation / Status / Owner |
|---|---|---|---|---|
| `REFARCH-001` | Single-deployable modular monolith (`web` + `api` + `worker` + `shared kernel`) and single PostgreSQL database (`Constitution IX`), zero Power BI | `SOL-COMP-001` through `SOL-COMP-021`; `SOL-DEPLOY-001`, `SOL-DEPLOY-002`; `SOL-DEC-001`, `SOL-DEC-002` | Single TypeScript npm-workspaces monorepo producing one Fastify HTTP bundle (serving static Vite SPA assets + `/api/v1`) and one worker entrypoint from the same release image/package | conforms; Engineering Lead |
| `PAT-001` | Synchronously recompute materialized `EngagementHealth` inside engagement mutations and daily sweeps; serve Executive summary and group tables solely from indexed SQL reads | `SOL-COMP-002`, `SOL-COMP-010`, `SOL-COMP-014`; `SOL-SCEN-002`, `SOL-SCEN-004`, `SOL-SCEN-007`; `SOL-CONTRACT-002`, `SOL-CONTRACT-008`; `SOL-DATA-004`, `SOL-DATA-009` | Every mutating domain service invokes `EngagementHealthCoordinator` (`SOL-COMP-010`) inside the same PostgreSQL ACID transaction before commit; summary endpoints query `engagement_health` + `engagement` via SQL joins only | conforms; Engineering Lead |
| `PAT-002` | Zero-I/O pure rules, classification, date planning, and schema validation module shared identically by API and SPA | `SOL-COMP-001`, `SOL-COMP-002`, `SOL-COMP-003`, `SOL-COMP-004`, `SOL-COMP-017`, `SOL-COMP-018`; `SOL-CONTRACT-001`, `SOL-CONTRACT-002` | `@dgp/domain-kernel` compiles with strict browser and Node ES2022 compatibility and zero Node built-in or I/O imports; `Date`/`Clock` and threshold snapshots are passed explicitly as pure arguments | conforms; Engineering Lead |
| `PAT-003` | Centralized server-side `can(user, action, resource)` authorization returning HTTP `404` for out-of-scope resources and HTTP `403` for unauthorized actions on in-scope resources | `SOL-COMP-007`; `SOL-CTRL-002`; `SOL-SCEN-001`, `SOL-SCEN-002`; `SOL-CONTRACT-003`, `SOL-CONTRACT-004` | Fastify preHandler and resource policy loader resolve effective actor scope (including `X-View-As-User-Id` PMO impersonation) before any domain read/write; SPA `ScopeGuard` (`SOL-COMP-019`) mirrors visibility for UX only | conforms; Security Lead |
| `PAT-004` | Relational ACID writes pairing domain mutations with append-only `AuditEvent` / immutable snapshot inserts, PostgreSQL triggers/grants, and daily hash-chain verification | `SOL-COMP-011`, `SOL-COMP-014`; `SOL-CTRL-004`, `SOL-CTRL-005`; `SOL-DATA-008`, `SOL-DATA-009`; `SOL-SCEN-002`, `SOL-SCEN-007` | API application role has `INSERT` and `SELECT` privileges only on all 9 append-only tables (`02.06` enforces `BEFORE UPDATE OR DELETE` trigger denial); daily worker job verifies SHA-256 hash continuity | conforms; Data / Security Lead |
| `PAT-005` | Idempotency keys (`Idempotency-Key` header) on submit/approve/reject/import commands, `ETag`/`If-Match` optimistic concurrency (`rowVersion`), `America/Chicago` reference calendar evaluation, and PostgreSQL lease locking on worker jobs | `SOL-COMP-008`, `SOL-COMP-009`, `SOL-COMP-013`, `SOL-COMP-014`; `SOL-CTRL-003`, `SOL-CTRL-006`; `SOL-SCEN-003`, `SOL-SCEN-005`, `SOL-SCEN-007`, `SOL-SCEN-008`; `SOL-DATA-010`, `SOL-DATA-011` | `idempotency_record` stores key, actor, request hash, and serialized response within transaction; scheduled worker acquires lease lock in `job_lease` before running daily sweep or Monday `HealthSnapshot` batch | conforms; Engineering Lead |

### 1.4 Developed Container Classification

Every HLD element is classified exactly once below. All four custom software containers (`ARCH-ELEM-006`, `ARCH-ELEM-003`, `ARCH-ELEM-004`, `ARCH-ELEM-002`) are marked `developed` and receive dedicated internal construction specifications in Section `3.0`; managed platform infrastructure and external systems receive boundary integration contracts in Section `4.0`.

| HLD Container ID | Container / Runtime | Classification | Blueprint Construction Location | Reason / Internal-Design Authority |
|---|---|---|---|---|
| `ARCH-ELEM-006` | Shared Pure Rules & Validation Kernel (`packages/domain-kernel`, TypeScript library) | developed | Section `3.1` | Custom deterministic RAG engine, `BR-1.1` classifier, `BR-2.2` date planner, `BR-2.5` phase gate validator, `BR-5` credible mitigation check, and Zod schemas shared by API, worker, and SPA |
| `ARCH-ELEM-003` | Governance REST API (`apps/api`, Node.js + TypeScript + Fastify) | developed | Section `3.2` | Custom `/api/v1` HTTP boundary, Entra ID JWT verification, `can()` `404`/`403` policy, domain workflows, macro-free `.xlsx`/`.xlsm` importer, and exporter; also serves built SPA static assets in single-app deployment |
| `ARCH-ELEM-004` | Governance Scheduler & Worker (`apps/worker`, Node.js + TypeScript job runner) | developed | Section `3.3` | Custom time-based RAG evaluator, daily override-expiry/reminder/hash-chain jobs, Monday `00:00` `HealthSnapshot` generator, and Email/Teams notification dispatcher |
| `ARCH-ELEM-002` | Web Application SPA (`apps/web`, React + TypeScript + Fluent UI) | developed | Section `3.4` | Custom executive summary, grouped drill-down pages, 6-tab engagement workspace, one-click checklists, PMO import/settings UI, and Teams tab embedding |
| `ARCH-ELEM-005` | Relational Governance Database (`PostgreSQL`) | managed-opaque | Section `4.0` and `stages/design/data-architecture/data-architecture.md` | Managed Azure Database for PostgreSQL Flexible Server; logical ownership in Section `7.0`, physical schema/triggers/indexes owned by `02.06 Data Architecture` |
| `ARCH-ELEM-SYS01` | Azure App Service Hosting Boundary | managed-opaque | Section `4.0` and Section `8.0` | Managed Azure App Service (Linux Node.js runtime), Azure Key Vault, and VNet/TLS termination; cloud internals are Azure-managed |
| `ARCH-ELEM-EXT01` | Microsoft Entra ID | external | Section `4.0` | External corporate OIDC/JWT identity provider and JWKS key authority |
| `ARCH-ELEM-EXT02` | Microsoft Teams & SharePoint Online | external | Section `4.0` | External M365 tab/iframe embedding host (`@microsoft/teams-js`) and external HTTPS document link target |
| `ARCH-ELEM-EXT03` | Corporate Mail / Teams Notification Channel | external | Section `4.0` | External outbound SMTP/Microsoft Graph mail relay and Microsoft Teams webhook/bot endpoint |
| `ARCH-ELEM-EXT04` | Legacy 2026 Delivery Dashboard Workbook (`.xlsx`/`.xlsm`) | external | Section `4.0` | External PMO-uploaded binary spreadsheet input consumed read-only until cut-over disablement |

## 2.0 Shared Construction Foundation

This section fixes every cross-container engineering decision that spans two or more developed containers so downstream database design (`02.06`), Product Backlog (`03.01`), and implementation teams share one unambiguous runtime, workspace, schema, error, telemetry, security, and configuration baseline.

### 2.1 Shared Construction Decision Baseline

All shared framework versions, security controls, serialization standards, concurrency protocols, test seams, and UI/worker conventions are resolved below.

| Construction Decision ID | Decision Domain | Exact Project Decision | Enforcement Point / Owning Asset | Failure / Recovery Behavior | Verification / Observable Proof | Governing IDs | Status |
|---|---|---|---|---|---|---|---|
| `SOL-DEC-001` | Runtime, Language, Package Manager & Version Baseline | Standardize on **Node.js `22.12 LTS`** (`22.12.x` within major `22`), **npm `10.9.x` workspaces** with committed `package-lock.json` (`npm ci` mandatory in CI), **TypeScript `5.7.x`** (`strict: true`, `noUncheckedIndexedAccess: true`), **ES2022** target; exact minor/patch pins live in root `package.json` and `package-lock.json` updated via Dependabot/Renovate PRs passing `QG-001` and `QG-003` | Root `package.json`, `tsconfig.base.json`, `.nvmrc`, CI workflow | Unpinned ranges or missing lockfile fails CI `npm ci`; TypeScript compiler errors prevent PR merge | `node -v`, `npm ci`, `tsc -b --noEmit` in CI (`QG-001`) | `ADR-001`, `ADR-007`; `QG-001`, `QG-003` | resolved |
| `SOL-DEC-002` | Web SPA, HTTP API & Shared Validation Framework Pins | Use **React `18.3.x`**, **Vite `6.0.x`**, **Fluent UI v9 (`@fluentui/react-components` `9.56.x`)**, **React Router `6.28.x`**, **TanStack Query `5.62.x`** in `apps/web`; **Fastify `5.2.x`** with **`fastify-type-provider-zod`** and **`@fastify/helmet`** plus **`@fastify/multipart`** in `apps/api`; **Zod `3.24.x`** in `packages/domain-kernel` | `apps/web/package.json`, `apps/api/package.json`, `packages/domain-kernel/package.json` | Incompatible major React/Fluent/Fastify upgrades rejected in code review and type-check | `QG-001` build, Vite bundle check, and OpenAPI schema sync check | `ADR-001`, `TCAP-001`, `TCAP-002`, `TCAP-003` | resolved |
| `SOL-DEC-003` | Database Driver, Migration Tool & Spreadsheet Parsing Pins | Use **`pg` (`node-postgres` `8.13.x`)** with parameterized SQL repositories and **`node-pg-migrate` `7.8.x`** SQL-first forward migrations; use **`exceljs` `4.4.x`** plus **`yauzl` `3.2.x`** zip-entry pre-inspection (enforcing `≤25 MB` upload and `≤50 MB` decompressed XML bound, ignoring `vbaProject.bin`, reading raw numeric/cached formula values) for `.xlsx`/`.xlsm` import and `.xlsx` export | `apps/api/package.json`, `apps/worker/package.json`, `db/migrations/` | Malformed, zip-bomb, or macro-relying files rejected with HTTP `400 VALIDATION_FAILED`; migration checksum mismatch aborts startup | `QA-TOOL-008` Testcontainers migration suite and `QA-TOOL-009` 159-row golden workbook test | `ADR-002`, `ADR-004`, `TCAP-004`, `TCAP-006`, `QR-004` | resolved |
| `SOL-DEC-004` | Contract, Schema & API Versioning Conventions | Publish authoritative OpenAPI `3.1.0` contract generated and verified from Zod schemas (`SOL-CONTRACT-002`); all routes prefixed with `/api/v1`; additive backward-compatible field additions only within `v1` | `packages/domain-kernel/src/validation/`, `packages/contracts/openapi/openapi-v1.yaml` | Schema drift between Zod validators and OpenAPI spec fails `QG-002` contract build check | `QA-TOOL-003` OpenAPI validator against live Fastify `.inject()` routes | `ARCH-DRV-002`, `REQ-018`, `QG-002` | resolved |
| `SOL-DEC-005` | Identity Verification & Credential Posture | Verify Microsoft Entra ID RS256 OIDC ID/access JWTs server-side via **`jose` `5.9.x`** JWKS cache (issuer, audience, expiry, `oid`/`preferred_username` claims); zero local passwords or password hashes; SPA authenticates via **`@azure/msal-browser` `3.27.x`** and **`@azure/msal-react` `2.1.x`** using Authorization Code and PKCE in memory/sessionStorage (popup fallback when inside Teams/SharePoint iframe via **`@microsoft/teams-js` `2.31.x`**) | `apps/api/src/platform/auth/`, `apps/web/src/platform/auth/` | Expired/untrusted token returns HTTP `401 AUTH_REQUIRED`; Teams iframe silent-auth refusal automatically invokes MSAL/Teams popup without full-page reload | `QA-TOOL-003` auth negative tests; Teams profile Playwright check (`QA-TOOL-004`) | `ADR-003`, `REQ-001`, `NFR-005` | resolved |
| `SOL-DEC-006` | Session/Token Refresh, Revocation & CSRF Posture | Use stateless short-lived Entra ID Bearer tokens (`Authorization: Bearer {jwt}`) held in MSAL memory/per-tab `sessionStorage` with silent refresh before expiry; zero auth cookies, so browser CSRF cookies do not apply; user deactivation (`User.active = false`) in PostgreSQL immediately denies API requests on DB user lookup even before JWT expiry (no stale active-status cache) | `apps/api/src/platform/auth/`, `apps/web/src/platform/api-client/` | Deactivated user receives HTTP `403 FORBIDDEN` on every endpoint immediately after `User.active` becomes `false` | `SOL-CTRL-001`, `SOL-CTRL-002` integration tests | `ADR-003`, `REQ-001`, `REQ-017` | resolved |
| `SOL-DEC-007` | Centralized Authorization, Scope Masking (`404`) & PMO Impersonation (`X-View-As-User-Id`) | All API handlers invoke `can(actorContext, action, resource)` in `SOL-COMP-007`: out-of-scope engagement/customer/register/CR reads or writes ALWAYS return HTTP `404 RESOURCE_NOT_FOUND` (no existence leak); in-scope unauthorized actions return HTTP `403 FORBIDDEN`. PMO Admin impersonation passes `X-View-As-User-Id` header verified server-side: effective scope switches to target user while every write audits both `actorUserId` and `impersonatedUserId`, and admin/impersonation chaining is denied | `apps/api/src/platform/authz/` | Missing scope returns HTTP `404`; unauthorized role action returns HTTP `403`; non-PMO sending `X-View-As-User-Id` returns HTTP `403` and logs security event | Full role-by-action permission matrix in `QA-TOOL-003` (`QAS-003`, `QR-003`) | `PAT-003`, `ADR-003`, `QAS-003`, `REQ-001`, `REQ-015` | resolved |
| `SOL-DEC-008` | Timezone, Calendar Dates & Test Seam Isolation | Store all event/audit timestamps (`createdAt`, `updatedAt`, `approvedAt`, `snapshotAt`) in PostgreSQL `timestamptz` UTC and render in browser local timezone; store due/milestone/SOW dates as timezone-free PostgreSQL `date` (`YYYY-MM-DD` strings in JSON/TS); evaluate "Today" time rules in configurable server zone `APP_REFERENCE_TIMEZONE` (`America/Chicago` default) via injected `ClockProvider` port (`nowUtc()`, `todayInReferenceZone()`) rather than raw `new Date()` | `packages/domain-kernel/src/time/`, `apps/api/src/platform/clock/`, `apps/worker/src/platform/clock/` | Invalid calendar date (`year below 2000`, `year above 2100`, `endDate ≤ startDate`) fails shared Zod schema with HTTP `400 VALIDATION_FAILED` | Deterministic fixed-clock unit and worker sweep tests (`QA-TOOL-001`, `QR-001`) | `ADR-005`, `NFR-003`, `REQ-007`, `REQ-018` | resolved |
| `SOL-DEC-009` | Concurrency (`ETag`/`If-Match`), Idempotency (`Idempotency-Key`) & Lease Locking | Mutable entities (`Engagement`, `ChangeRequest`, `RegisterItem`, `Override`, `Config`, `Template`) return `ETag: "{rowVersion}"` and require `If-Match` returning HTTP `412 PRECONDITION_FAILED` on mismatch; `ControlResponse` writes lock per `(phaseInstanceId, controlId)` row so concurrent answers on distinct controls succeed without collision. Gate submit/approve/reject, CR approve/reject, and import apply require `Idempotency-Key` header persisted in PostgreSQL `idempotency_record`. Worker runs acquire PostgreSQL lease lock in `job_lease` table | `apps/api/src/platform/concurrency/`, `apps/worker/src/platform/lease/` | `If-Match` mismatch returns HTTP `412`; duplicate `Idempotency-Key` within 24h returns stored prior HTTP status and body (HTTP `409` if payload hash differs); unacquired worker lease skips run safely | Concurrency collision and double-submit integration tests (`QA-TOOL-003`, `QAS-002`, `QR-002`) | `PAT-005`, `ADR-005`, `REQ-005`, `REQ-018` | resolved |
| `SOL-DEC-010` | Audit Immutability, Daily Hash Chain & Log Redaction | Single transaction wrapper writes domain state, refreshed `EngagementHealth`, and append-only `AuditEvent` (linked to previous event SHA-256 `prevHash`/`eventHash`) together. Structured logger (`pino` `9.6.x`) attaches `X-Request-Id` and strips bearer tokens, emails, display names, free-text notes, and SOW numeric values (`sowValue`, `amount`, `comments`) from logs | `apps/api/src/platform/audit/`, `apps/api/src/platform/logging/`, `apps/worker/src/platform/logging/` | Failed `AuditEvent` write rolls back entire domain mutation; log redaction guard verifies zero PII/SOW fields in structured output | PostgreSQL immutability trigger refusal tests (`SC-006`) and log redaction unit tests (`QAR-005`, `NFR-001`) | `PAT-004`, `ADR-002`, `ADR-006`, `QAS-003`, `QR-003` | resolved |
| `SOL-DEC-011` | Frontend Routing, Server-State Caching, Form Validation & Teams Host Integration | SPA uses React Router `6.28.x` URL routes (`/`, `/groups/:by/:key`, `/my-work`, `/approvals`, `/engagements`, `/engagements/:code/:tab?`, `/audit`, `/import`, `/settings`), TanStack Query `5.62.x` (`staleTime: 30s`, query invalidation on mutation, ETag caching), React Hook Form with Zod resolver importing `@dgp/domain-kernel` schemas (`SOL-COMP-004`), and `?embed=teams` / `microsoftTeams.app.initialize()` detection tightening shell margins | `apps/web/src/app/`, `apps/web/src/platform/` | API validation errors (`400`/`409`/`412`) map to top form summary and field error text; unauthorized route redirects/renders safe `404` or `403` state | `QA-TOOL-002` RTL tests, `QA-TOOL-004` Playwright E2E, and `QA-TOOL-006` Axe scan | `ADR-001`, `ADR-003`, `UX-LAYOUT-001`, `UX-IA-001`, `UX-IA-002` | resolved |
| `SOL-DEC-012` | Test-First Isolation & External Seams (`Clock`, `Identity`, `Notifier`, `WorkbookFs`) | Pure kernel (`ARCH-ELEM-006`) has zero I/O; API and Worker inject `ClockProvider`, `JwtVerifier`, `NotificationTransport` (SMTP/Graph/Teams adapter vs in-memory test double), and `ExportStorage` seams via constructor composition root; PostgreSQL integration tests run against ephemeral Testcontainers PostgreSQL running exact `db/migrations/` | `apps/api/src/bootstrap/`, `apps/worker/src/bootstrap/`, `tests/` | Unmocked external dependencies replaced cleanly by injected test doubles; failing test assertion stops CI stage before build promotion | Zero unmocked external network calls during CI `Vitest` / `Testcontainers` runs (`QG-001`, `QG-002`); real Entra/SMTP/Teams tested in staging smoke | `QG-001`, `QG-002`, `QA-TOOL-001`, `QA-TOOL-008` | resolved |

### 2.2 Workspace And Repository Topology

The repository uses a single npm-workspaces monorepo isolating the zero-I/O shared domain kernel, OpenAPI/type contracts, HTTP API, background worker, React SPA, SQL migrations, infrastructure-as-code templates, and multi-tier tests. No circular package imports are permitted (`domain-kernel` has zero internal dependencies; `api`, `worker`, and `web` import `domain-kernel`, and only `api` and `worker` connect to PostgreSQL).

```text
delivery-governance-platform/
  package.json
  package-lock.json
  tsconfig.base.json
  .nvmrc
  packages/
    domain-kernel/
      package.json
      tsconfig.json
      src/
        classification/
        lifecycle/
        rag/
        health-summary/
        mitigation/
        import-rules/
        validation/
        time/
        permissions/
      tests/
    contracts/
      package.json
      openapi/
      src/
        dto/
        errors/
        events/
  apps/
    api/
      package.json
      tsconfig.json
      src/
        bootstrap/
        config/
        platform/
          auth/
          authz/
          audit/
          concurrency/
          db/
          errors/
          logging/
          observability/
          security/
        modules/
          identity/
          customers-engagements/
          lifecycle-checklists/
          gate-approvals/
          health/
          baselines-changes/
          register/
          status-metrics/
          executive-views/
          workbook-import/
          audit-exports/
          admin-settings/
        adapters/
          entra-jwks/
          workbook-ooxml/
          export-writer/
      tests/
    worker/
      package.json
      tsconfig.json
      src/
        bootstrap/
        config/
        platform/
          clock/
          db/
          lease/
          logging/
        jobs/
          daily-sweep/
          weekly-health-snapshot/
          audit-chain-verify/
          notification-dispatch/
        adapters/
          smtp-graph-mailer/
          teams-webhook/
      tests/
    web/
      package.json
      tsconfig.json
      index.html
      src/
        app/
        platform/
          auth/
          api-client/
          teams-host/
          theme/
          telemetry/
          query/
        shared-ui/
          shell/
          rag/
          kpi/
          stepper/
          tables/
          modals/
        features/
          executive-summary/
          group-drilldown/
          my-work/
          approvals/
          engagements/
          engagement-workspace/
          audit-trail/
          data-import/
          settings/
      tests/
  db/
    migrations/
    seeds/
    verification/
  infra/
    bicep/
    scripts/
  tests/
    integration/
    contract/
    e2e/
    accessibility/
    data-quality/
    performance/
```

Each top-level workspace area owns clear responsibilities and strict dependency boundaries:

| Area / Path | Responsibility | Permitted Dependencies | Prohibited Dependencies / Access | Owner / Consumers |
|---|---|---|---|---|
| `packages/domain-kernel` | Zero-I/O pure RAG engine, classification (`BR-1.1`), date planning (`BR-2.2`), gating (`BR-2.5`), mitigation (`BR-5`), workbook cell parsing rules, Zod validation, and `can()` predicate logic | `zod` only (pure JS/TS runtime) | Node built-ins (`fs`, `crypto`, `http`, `pg`), DOM/browser globals (`window`, `document`), SQL, env vars | Engineering Lead; consumed by `apps/api`, `apps/worker`, `apps/web` |
| `packages/contracts` | OpenAPI `3.1.0` document, shared DTO types, error envelope schema, header constants (`If-Match`, `Idempotency-Key`, `X-Request-Id`, `X-View-As-User-Id`) | `packages/domain-kernel`, `zod` | Runtime frameworks (`fastify`, `react`, `pg`) | Solution Architect; consumed by `apps/api`, `apps/worker`, `apps/web`, `tests/contract` |
| `apps/api` | Fastify HTTP server, Entra ID JWT verification, scope loader, domain workflows, `EngagementHealthCoordinator`, `.xlsx`/`.xlsm` importer, exporter, and static SPA asset hosting | `packages/domain-kernel`, `packages/contracts`, `fastify`, `pg`, `jose`, `exceljs`, `yauzl`, `pino` | Importing React/DOM packages (`apps/web`), reaching across modules bypassing module service interfaces, executing workbook macros | Backend Lead; consumed by `ARCH-ELEM-002` and `ARCH-ELEM-SYS01` |
| `apps/worker` | Scheduled governance sweeps (daily RAG/reminders/expiry/hash-chain, Monday `HealthSnapshot`) and Email/Teams notification outbox dispatch | `packages/domain-kernel`, `packages/contracts`, `pg`, `pino`, mailer/Teams HTTP client | Importing `apps/api` Fastify HTTP routes or `apps/web` UI code; bypassing `job_lease` lock | Backend / PMO Lead; consumed by `ARCH-ELEM-SYS01` |
| `apps/web` | React + Fluent UI accessible SPA, `--dgp-*` tokens matching `global-shell.html`, client route guards, optimistic preview using pure kernel, Teams host integration | `packages/domain-kernel`, `packages/contracts`, `react`, `@fluentui/react-components`, `@azure/msal-react`, `@microsoft/teams-js`, `@tanstack/react-query` | PostgreSQL driver (`pg`), server secrets, direct SQL, client-only security enforcement | Frontend / UX Lead; executed in users' browsers / Microsoft Teams |
| `db` | Forward-only SQL migrations (`02.06`-owned schema, triggers, grants, constraints), deterministic reference seeds (`adm-standard-v1`, `capacity-v1`, `service-v1`, `staffing-v1`), and DB immutability test SQL | PostgreSQL engine via `node-pg-migrate` | Application ORM auto-sync (`synchronize: true`) or destructive migrations on append-only tables | Data Architect; executed in bootstrap/CI/deploy |
| `infra` | Azure App Service, Azure Database for PostgreSQL Flexible Server, Key Vault, and Entra ID Bicep IaC and deploy scripts | Azure CLI / Bicep | Application source code or committed secrets | Platform / DevOps Lead |
| `tests` | Cross-container Testcontainers PostgreSQL integration, OpenAPI contract checks, Playwright E2E, Axe a11y, visual parity, golden workbook reconciliation, and k6 load scripts | `apps/api`, `apps/worker`, `apps/web`, `packages/domain-kernel`, `packages/contracts` | Mocking out core RAG rules or DB immutability triggers in integration suites | QA Architect |

### 2.3 Capability-To-Code Taxonomy

Every approved business module (`MOD-001` through `MOD-012`) maps deterministically to one placement per developed container (`apps/web/src/`, `apps/api/src/`, `apps/worker/src/`) so future Product Backlog items attach directly to fixed code homes without reorganizing architecture.

| Module / Capability IDs | Stable Capability Key | UI / Client Placement | API / Application Placement | Worker / Background Placement | Shared Packages / Contracts | Owning SOL Components | Exclusions / Notes |
|---|---|---|---|---|---|---|---|
| `MOD-001`; `REQ-001` | `identity-access-scope` | `apps/web/src/platform/auth/`, `shared-ui/shell/`, `features/settings/` | `apps/api/src/platform/auth/`, `platform/authz/`, `modules/identity/` | `not-applicable` (inherits DB user/role tables) | `packages/domain-kernel/src/permissions/`, `packages/contracts/src/dto/` | `SOL-COMP-005`, `SOL-COMP-006`, `SOL-COMP-007`, `SOL-COMP-017`, `SOL-COMP-019` | Zero local passwords; `OPEN-REQ-004` supported via optional Executive service-line claim list |
| `MOD-002`; `REQ-002`, `REQ-003` | `customers-engagements` | `apps/web/src/features/engagements/`, `features/engagement-workspace/` (Summary/Actions) | `apps/api/src/modules/customers-engagements/` | `not-applicable` | `packages/domain-kernel/src/classification/`, `packages/domain-kernel/src/validation/` | `SOL-COMP-001`, `SOL-COMP-009`, `SOL-COMP-010`, `SOL-COMP-021` | Excludes financial invoicing/FX (`SCP-010`) |
| `MOD-003`; `REQ-004`, `REQ-005` | `lifecycle-checklists` | `apps/web/src/features/engagement-workspace/` (Checklist tab), `shared-ui/stepper/` | `apps/api/src/modules/lifecycle-checklists/` | `apps/worker/src/jobs/daily-sweep/` (milestone & review due alerts) | `packages/domain-kernel/src/lifecycle/`, `packages/domain-kernel/src/time/` | `SOL-COMP-001`, `SOL-COMP-003`, `SOL-COMP-009`, `SOL-COMP-010`, `SOL-COMP-021` | Backfillable Phase 0–3 dates stay informational until Phase 4 |
| `MOD-004`; `REQ-006` | `gate-approvals-exceptions` | `apps/web/src/features/approvals/`, `features/engagement-workspace/` | `apps/api/src/modules/gate-approvals/` | `apps/worker/src/jobs/notification-dispatch/` | `packages/domain-kernel/src/lifecycle/` (`BR-2.5`–`BR-2.8`) | `SOL-COMP-003`, `SOL-COMP-009`, `SOL-COMP-011`, `SOL-COMP-014`, `SOL-COMP-021` | Generates immutable `ApprovalRecord` and `PhaseSnapshot` (`BR-2.6`) |
| `MOD-005`; `REQ-007`, `REQ-008` | `rag-health-overrides` | `apps/web/src/shared-ui/rag/`, `features/engagement-workspace/` | `apps/api/src/modules/health/` | `apps/worker/src/jobs/daily-sweep/`, `jobs/weekly-health-snapshot/` | `packages/domain-kernel/src/rag/`, `packages/domain-kernel/src/health-summary/` | `SOL-COMP-001`, `SOL-COMP-002`, `SOL-COMP-010`, `SOL-COMP-013`, `SOL-COMP-014`, `SOL-COMP-020` | SOW end dates strictly excluded from RAG and leadership KPIs (`FR-053`) |
| `MOD-006`; `REQ-009` | `baselines-change-requests` | `apps/web/src/features/engagement-workspace/` (Scope & changes tab), `shared-ui/modals/` | `apps/api/src/modules/baselines-changes/` | `apps/worker/src/jobs/daily-sweep/` (aging unapproved CR thresholds) | `packages/domain-kernel/src/rag/`, `packages/domain-kernel/src/validation/` | `SOL-COMP-001`, `SOL-COMP-009`, `SOL-COMP-010`, `SOL-COMP-021` | `BASELINE_LOCKED` prevents direct baseline mutation without approved CR |
| `MOD-007`; `REQ-010` | `risk-issue-register` | `apps/web/src/features/engagement-workspace/` (Register tab), `shared-ui/modals/` | `apps/api/src/modules/register/` | `apps/worker/src/jobs/daily-sweep/` (3-day and overdue reminders) | `packages/domain-kernel/src/mitigation/`, `packages/domain-kernel/src/rag/` | `SOL-COMP-001`, `SOL-COMP-009`, `SOL-COMP-010`, `SOL-COMP-021` | `OPEN-REQ-002` defaults Account Manager register writes to disabled unless config enabled |
| `MOD-008`; `REQ-011` | `status-metrics-snapshots` | `apps/web/src/features/engagement-workspace/` (Status & metrics tab) | `apps/api/src/modules/status-metrics/` | `apps/worker/src/jobs/daily-sweep/` (overdue status update reminders) | `packages/domain-kernel/src/rag/`, `packages/domain-kernel/src/validation/` | `SOL-COMP-001`, `SOL-COMP-009`, `SOL-COMP-010`, `SOL-COMP-021` | Append-only snapshots; `OPEN-REQ-003` defaults Adhoc/N/A cadence to `Monthly` |
| `MOD-009`; `REQ-012`, `REQ-013` | `executive-group-worklists` | `apps/web/src/features/executive-summary/`, `features/group-drilldown/`, `features/my-work/`, `shared-ui/kpi/`, `shared-ui/tables/` | `apps/api/src/modules/executive-views/` | `not-applicable` (reads materialized `EngagementHealth`) | `packages/domain-kernel/src/health-summary/` (`BR-4.11`) | `SOL-COMP-002`, `SOL-COMP-010`, `SOL-COMP-020`, `SOL-COMP-021` | Reads precomputed `engagement_health` only; zero per-request rule loops (`QAS-001`) |
| `MOD-010`; `REQ-014` | `workbook-migration` | `apps/web/src/features/data-import/` | `apps/api/src/modules/workbook-import/`, `adapters/workbook-ooxml/` | `not-applicable` (triggered synchronously/idempotently by PMO) | `packages/domain-kernel/src/import-rules/`, `packages/domain-kernel/src/classification/` | `SOL-COMP-004`, `SOL-COMP-012`, `SOL-COMP-014`, `SOL-COMP-021` | Macro execution strictly prohibited; disabled cleanly after cut-over (`FR-103`) |
| `MOD-011`; `REQ-015`, `REQ-016` | `audit-exports-notifications` | `apps/web/src/features/audit-trail/`, `shared-ui/shell/` (notification bell and export actions) | `apps/api/src/modules/audit-exports/`, `adapters/export-writer/`, `platform/audit/` | `apps/worker/src/jobs/audit-chain-verify/`, `jobs/notification-dispatch/`, `adapters/smtp-graph-mailer/`, `adapters/teams-webhook/` | `packages/contracts/src/dto/`, `packages/contracts/src/events/` | `SOL-COMP-011`, `SOL-COMP-012`, `SOL-COMP-015`, `SOL-COMP-016`, `SOL-COMP-021` | 7-year minimum retention (`OPEN-REQ-005` default); in-app approval alerts non-mutable |
| `MOD-012`; `REQ-017` | `pmo-admin-configuration` | `apps/web/src/features/settings/` | `apps/api/src/modules/admin-settings/` | `apps/worker/src/jobs/daily-sweep/` (re-reads updated `rag_threshold` config) | `packages/domain-kernel/src/validation/` | `SOL-COMP-004`, `SOL-COMP-009`, `SOL-COMP-010`, `SOL-COMP-021` | Threshold saves trigger chunked active-portfolio health recomputation; versions templates safely |

### 2.4 Shared Contracts, Conventions, And Configuration

Cross-container conventions are enforced programmatically at package and middleware boundaries rather than by informal convention.

| Shared Concern | Exact Project Construction Direction | Required Fields / Behavior | Enforcement Point / Owning Asset | Consumers | Failure / Proof / Exception |
|---|---|---|---|---|---|
| Contract and schema packaging | Every HTTP payload, query filter, and shared error derives from Zod schemas in `packages/domain-kernel` and `packages/contracts` typed via `fastify-type-provider-zod` and compiled to `packages/contracts/openapi/openapi-v1.yaml` | Versioned `/api/v1` base path; strict ISO calendar dates `YYYY-MM-DD` (`^[0-9]{4}-[0-9]{2}-[0-9]{2}$`) vs ISO-8601 UTC timestamps (`Z`); enums matching `data-model.md`; `If-Match` / `ETag` and `Idempotency-Key` headers | `packages/contracts` build check and Fastify schema compiler (`SOL-COMP-008`) | `ARCH-ELEM-002`, `ARCH-ELEM-003`, `ARCH-ELEM-004` | Invalid payloads immediately rejected with HTTP `400 VALIDATION_FAILED`; schema drift fails `QG-002` contract build check |
| Error and correlation model | Normalize all API exceptions into the single `api.md` error JSON envelope while propagating `X-Request-Id` (accept validated caller UUID v4 or mint UUID v4) across SPA requests, Fastify logs, SQL `AuditEvent.requestId`, and worker job telemetry | Response header `X-Request-Id` on 100% responses; error JSON `{ "error": { "code": string, "message": string, "details": [{ "field": string, "issue": string }], "requestId": string } }` using exact codes (`VALIDATION_FAILED`, `AUTH_REQUIRED`, `FORBIDDEN`, `RESOURCE_NOT_FOUND`, `ILLEGAL_STATE_TRANSITION`, `PRECONDITION_FAILED`, `INTERNAL_ERROR`) | Global Fastify `setErrorHandler` (`SOL-COMP-008`) and SPA fetch interceptor (`SOL-COMP-018`) | `ARCH-ELEM-002`, `ARCH-ELEM-003`, `ARCH-ELEM-004` | Unhandled errors return safe HTTP `500 INTERNAL_ERROR` with `requestId` only (stack traces never serialized); proof via `QA-TOOL-003` negative error tests |
| Identity, time, and request context | Resolve Entra ID identity into immutable `RequestContext { requestId, authUserId, actorUserId, impersonatedByUserId, roles, scopes, referenceTimeZone, nowUtc }` at API request start; never call system clock inside domain logic | Validate Entra JWT `oid`/`email`, map to `users` row (`active = true`), apply `X-View-As-User-Id` if PMO Admin; inject `ClockProvider` (`America/Chicago` default) | Auth and Scope preHandler (`SOL-COMP-006`, `SOL-COMP-007`) and Worker context factory (`SOL-COMP-013`) | `ARCH-ELEM-003`, `ARCH-ELEM-004` | Inactive user or bad JWT aborts prior to route handler (`401`/`403`); calendar-date tests prove zero timezone shift across IST/UTC/Central |
| Logging, telemetry, audit, and redaction | Strictly separate operational logs (`pino` JSON stdout/Azure Monitor) from immutable business `AuditEvent` (`PostgreSQL`). Redact sensitive headers, tokens, emails, free text, and financial SOW values from operational logs | Operational log keys: `{ timestampUtc, level, service, requestId, actorUserId, impersonatorUserId, action, route, statusCode, durationMs, outcome }`; explicit `pino` redact paths `["req.headers.authorization", "*.sowValue", "*.email", "*.comments", "*.mitigationPlan", "*.justification"]`; `AuditEvent` stores full business before/after diff in DB only | `apps/api/src/platform/logging/`, `apps/worker/src/platform/logging/`, `apps/api/src/platform/audit/` | `ARCH-ELEM-003`, `ARCH-ELEM-004` | Direct DB `INSERT` of `AuditEvent` fails tx rollback on error; unit test asserts forbidden keys never appear in emitted log streams (`QAR-005`, `NFR-001`) |
| Configuration and secret access | Parse `process.env` once at process startup through strict Zod env schemas (`config/env.ts`); fail fast before port bind or scheduler tick on any missing or invalid value; inject production secrets via Azure App Service Key Vault references (`@Microsoft.KeyVault(...)`) | Non-secret public SPA config emitted via Vite build env or `/api/v1/auth/client-config` (`clientId`, `authority`, `redirectUri`, `teamsAppId`) with zero secrets shipped in browser bundle | `apps/api/src/config/`, `apps/worker/src/config/`, `apps/web/src/platform/auth/` | `ARCH-ELEM-002`, `ARCH-ELEM-003`, `ARCH-ELEM-004` | Missing required env var exits process code `1` with variable name logged safely (never its value); `gitleaks` (`QA-TOOL-007`) rejects committed secrets |

#### 2.4.1 Configuration Contract

Every shared environment variable and client runtime setting across `ARCH-ELEM-002`, `ARCH-ELEM-003`, and `ARCH-ELEM-004` is explicitly enumerated below with exact name, type, default/bounds, secret status, and failure mode.

| Configuration Key | Consumer | Type / Allowed Values / Default | Secret Or Reference Classification | Validation / Startup Behavior | Source / Owner |
|---|---|---|---|---|---|
| `NODE_ENV` | `ARCH-ELEM-003`, `ARCH-ELEM-004` | Enum (`development`, `test`, `production`); no unsafe default | non-secret runtime flag | Startup fails immediately if missing or invalid | Engineering Lead |
| `API_PORT` | `ARCH-ELEM-003` | Integer (`1024..65535`); default `8080` | non-secret runtime config | Parsed as positive port integer; startup fails on invalid range | Engineering Lead |
| `PUBLIC_APP_ORIGIN` | `ARCH-ELEM-003`, `ARCH-ELEM-004` | HTTPS origin string (e.g., `https://governance.corp.internal`); HTTP allowed in `development` only | non-secret deployment config | Must parse as valid URL; used for CORS allow-list and deep links in Email/Teams alerts | Engineering Lead |
| `DATABASE_URL` | `ARCH-ELEM-003`, `ARCH-ELEM-004` | PostgreSQL connection URI (`postgresql://...`, `sslmode=require` required in `production`) | secret-reference (Azure Key Vault secret ref) | Startup executes `SELECT 1` and `schema_migrations` version check; exits code `1` if unreachable | Data / Platform Lead |
| `DB_POOL_MAX` | `ARCH-ELEM-003`, `ARCH-ELEM-004` | Integer (`2..50`); default `20` for API, `5` for Worker | non-secret tuning config | Validated numeric range at pool initialization | Data Architect |
| `ENTRA_TENANT_ID` | `ARCH-ELEM-003`, `ARCH-ELEM-002` | UUID string; required | non-secret identity config | Must match UUID regex; API refuses start and `/api/v1/auth/client-config` fails if missing | Security Lead |
| `ENTRA_API_CLIENT_ID` | `ARCH-ELEM-003` | UUID / App ID URI (`api://...`); required | non-secret identity config | Validated non-empty; matched against JWT `aud` claim on every request | Security Lead |
| `ENTRA_SPA_CLIENT_ID` | `ARCH-ELEM-002`, `ARCH-ELEM-003` | UUID string; required | non-secret public client ID | Served safely via `/api/v1/auth/client-config` or `VITE_ENTRA_SPA_CLIENT_ID` | Security Lead |
| `TEAMS_FRAME_ANCESTORS` | `ARCH-ELEM-003` | Space-separated HTTPS origin list (`https://teams.microsoft.com https://*.teams.microsoft.com https://*.sharepoint.com`); default corporate M365 list | non-secret security policy | Parsed and injected into Helmet CSP `frame-ancestors`; invalid origin fails startup (`ADR-003`) | Security Lead |
| `APP_REFERENCE_TIMEZONE` | `ARCH-ELEM-003`, `ARCH-ELEM-004` | Valid IANA timezone string; default `America/Chicago` | non-secret domain config | Verified via `Intl.DateTimeFormat(undefined, { timeZone })` at startup; exits code `1` if invalid (`NFR-003`) | PMO / Engineering Lead |
| `WORKBOOK_IMPORT_MAX_BYTES` | `ARCH-ELEM-003` | Integer bytes (`1..26214400`); default `26214400` (`25 MB`) | non-secret guardrail config | Enforced on `@fastify/multipart` upload limit (`import-spec.md` §1) | Integration Lead |
| `WORKBOOK_IMPORT_DECOMPRESSED_MAX_BYTES` | `ARCH-ELEM-003` | Integer bytes (`1..104857600`); default `52428800` (`50 MB`) | non-secret zip-bomb defense | Checked by `yauzl` zip pre-scanner before XML read | Security / Integration Lead |
| `WORKBOOK_IMPORT_FEATURE_FLAG_OVERRIDE` | `ARCH-ELEM-003`, `ARCH-ELEM-004` | Optional enum (`enabled`, `disabled`); defers to persisted PMO DB setting `PlatformSetting.workbookImportEnabled` when unset (`FR-103`) | non-secret cut-over flag | Read per request/UI config; setting `disabled` locks import routes immediately | PMO Lead |
| `ACCOUNT_MANAGER_REGISTER_WRITE_DEFAULT` | `ARCH-ELEM-003` | Boolean (`false` default per `OPEN-REQ-002`) | non-secret policy toggle | Governs default Account Manager register write policy when DB setting is unset (`OPEN-REQ-002`) | PMO Lead |
| `ADHOC_STATUS_UPDATE_CADENCE_DEFAULT` | `ARCH-ELEM-003`, `ARCH-ELEM-004` | Enum (`Monthly`, `Bi-weekly`, `Weekly`, `None`); default `Monthly` (`OPEN-REQ-003`) | non-secret policy toggle | Applied cleanly by pure rules and scheduler unless overridden in DB `PlatformSetting` (`OPEN-REQ-003`) | PMO Lead |
| `SMTP_HOST` | `ARCH-ELEM-004` | Hostname string; required unless `NOTIFICATION_DELIVERY_MODE=graph` | non-secret integration config | Validated at worker startup; failed connection triggers retryable outbox backoff | Platform Lead |
| `SMTP_PORT` | `ARCH-ELEM-004` | Integer (`25`, `465`, `587`); default `587` | non-secret integration config | Validated positive port at worker startup | Platform Lead |
| `SMTP_AUTH_SECRET` | `ARCH-ELEM-004` | Opaque credential string; required when `NOTIFICATION_DELIVERY_MODE=smtp` | secret-reference (Azure Key Vault secret ref) | Never logged; checked non-empty before mailer adapter init | Security / Platform Lead |
| `NOTIFICATION_DELIVERY_MODE` | `ARCH-ELEM-004` | Enum (`smtp`, `graph`, `smtp_and_teams`, `disabled_in_test`); default `smtp_and_teams` (`OPEN-REQ-001` default: Teams and email) | non-secret channel config | Validated at worker startup; drives Email and Teams dispatchers | PMO Lead |
| `TEAMS_NOTIFICATION_WEBHOOK_URL` | `ARCH-ELEM-004` | HTTPS Teams Workflow/Bot webhook URL; required when Teams channel active | secret-reference (Azure Key Vault secret ref) | Redacted in logs; validated HTTPS host before outbound POST | Security / Platform Lead |
| `NOTIFICATION_FROM_ADDRESS` | `ARCH-ELEM-004` | Valid RFC-5322 corporate sender email; required when Email active | non-secret integration config | Email regex checked at worker startup | PMO Lead |
| `AUDIT_RETENTION_YEARS` | `ARCH-ELEM-004`, `db` | Integer (`≥7`); default `7` (`OPEN-REQ-005`) | non-secret compliance config | Startup rejects values below `7` to uphold `NFR-002` / `Constitution III` | PMO / Compliance Lead |
| `VITE_API_BASE_URL` | `ARCH-ELEM-002` | Path or origin (`/api/v1` default in unified deploy) | non-secret frontend build config | Embedded cleanly by Vite build; same-origin `/api/v1` avoids CORS complexity in Prod | Frontend Lead |

### 2.5 Foundation And Bootstrap Sequence

No feature backlog item should execute until the shared workspace skeleton, kernel package, database schema/seeds, and CI proof harness are operational in the exact order below.

| Obligation ID | Sequence | Required Shared Asset / Action | Owner | Consumers / Blocking Impact | Governing IDs |
|---|---|---|---|---|---|
| `SOL-OBL-001` | 1 | Initialize npm workspaces (`packages/domain-kernel`, `packages/contracts`, `apps/api`, `apps/worker`, `apps/web`, `db`), lock TypeScript strict configs, commit `package-lock.json`, and configure ESLint plus security lint rules (`QA-TOOL-007`) | Engineering Lead | Required by every container and CI PR check (`QG-001`) | `SOL-DEC-001`, `ADR-001`, `QG-001` |
| `SOL-OBL-002` | 2 | Construct `packages/domain-kernel` test harness first (`Vitest` V8 `≥90%` threshold) covering `T1`–`T24`, `BR-1.1` classification, `BR-2.2` date plan, `BR-2.5` phase gating, `BR-5` credible mitigation, and `can()` predicates (`Constitution VI`) | Engineering Lead | Prerequisite for `apps/api`, `apps/worker`, and `apps/web` domain integrations | `SOL-DEC-002`, `SOL-DEC-012`, `QA-DEC-001`, `QG-001` |
| `SOL-OBL-003` | 3 | Publish `packages/contracts` shared Zod schemas, OpenAPI `3.1.0` contract, and normalized error/ETag/Idempotency types | Solution Architect | Prerequisite for frontend API client and backend route handler implementation (`QG-002`) | `SOL-DEC-004`, `api.md` |
| `SOL-OBL-004` | 4 | Execute `02.06 Data Architecture` physical SQL migrations (`db/migrations/`), append-only PostgreSQL triggers/role grants, `EngagementHealth` read table, `idempotency_record`, `job_lease`, and v1.0 seed templates (`adm-standard-v1`, `capacity-v1`, `service-v1`, `staffing-v1`) | Data Architect | Prerequisite for `apps/api` and `apps/worker` integration tests and local runtime | `ADR-002`, `SOL-DATA-001` through `SOL-DATA-011` |
| `SOL-OBL-005` | 5 | Wire `apps/api` and `apps/worker` composition roots (env validation, Entra JWKS verifier, `can()` `404`/`403` guard, transactional audit and health coordinator, Pino redaction) and `apps/web` Fluent UI theme plus `global-shell.html` shell (`UX-SHELL-001` through `UX-SHELL-004`) | Backend & Frontend Leads | Prerequisite for all vertical user-story slices (`US1`–`US12`) | `ADR-003`, `ADR-006`, `UX-COMP-007` |
| `SOL-OBL-006` | 6 | Establish CI pipeline enforcing `Vitest` unit and component suites, Testcontainers PostgreSQL plus DB immutability suite, `Playwright` and `@axe-core/playwright`, golden 159-row workbook harness, Semgrep/gitleaks/`npm audit`, and k6 benchmark (`QA-TOOL-001` through `QA-TOOL-010`) | QA Architect / DevOps Lead | Required prior to Staging promotion (`QG-002`, `QG-003`) and Production release (`QG-004`) | `QG-001`, `QG-002`, `QG-003`, `QG-004` |

## 3.0 Developed Container Construction

Each developed HLD container receives one self-contained vertical construction authority below (`3.1` through `3.4`). Detailed multi-container call ordering, wire contracts, logical data ownership, and Azure deployment live in Sections `5.0`, `6.0`, `7.0`, and `8.0` and are referenced here by stable ID.

### 3.1 Developed Container - ARCH-ELEM-006

`ARCH-ELEM-006` (**Shared Pure Rules & Validation Kernel**, `packages/domain-kernel`) is the zero-I/O pure TypeScript domain kernel imported directly inside the browser bundle (`ARCH-ELEM-002`) for instant form validation and rule preview, and imported in-process by `ARCH-ELEM-003` (authoritative HTTP writes) and `ARCH-ELEM-004` (scheduled daily sweeps).

- Container name and HLD parent: Shared Pure Rules & Validation Kernel (`ARCH-ELEM-006`)
- Runtime / selected technology and exact version baseline: TypeScript `5.7.x` strict ES2022 library package with `zod` `3.24.x` (`SOL-DEC-001`, `SOL-DEC-002`)
- Responsibilities owned: Engagement auto-classification (`BR-1.1`), proportional phase date planner (`BR-2.2`), lifecycle gate readiness (`BR-2.5`–`BR-2.8`), deterministic RAG health, dimension severities, and explainability reason calculation (`BR-4.1`–`BR-4.10`, `BR-5` credible mitigation, `BR-7` trend, `BR-8` expiry), portfolio group aggregation and worst-first sorting (`BR-4.11`), workbook cell/alias/type normalization functions (`import-spec.md` §2–§7), shared Zod validation schemas (`data-model.md` §10), timezone-safe calendar date arithmetic (`SOL-DEC-008`), and pure `can(actor, action, target)` authorization predicate (`SOL-DEC-007`)
- Explicit exclusions: HTTP servers, React components, PostgreSQL SQL queries, file-system ZIP/binary Excel extraction, email/Teams network calls, and direct `Date.now()`/`Math.random()` access
- Primary collaborators: Consumed synchronously by `ARCH-ELEM-002`, `ARCH-ELEM-003`, and `ARCH-ELEM-004`
- Governing `ADR-*`, `QAS-*`, `REFARCH-*`, and `PAT-*` identities: `REFARCH-001`, `PAT-002`, `ADR-001`, `ADR-005`, `ADR-006`, `QAS-002`, `QAS-003`

#### 3.1.1 Internal Component Architecture

The view below opens `ARCH-ELEM-006` into its five deterministic internal components and the cross-container pure call contract (`SOL-CONTRACT-001`).

```mermaid
C4Component
  Container_Boundary(kernel_boundary, "ARCH-ELEM-006 Shared Pure Rules & Validation Kernel") {
    Component(kernel_rag, "SOL-COMP-001", "TypeScript Pure Engine", "Evaluates BR-4.1 to BR-4.10 RAG health, dimension severities, reasons, and BR-5 mitigation")
    Component(kernel_summary, "SOL-COMP-002", "TypeScript Pure Aggregator", "Computes BR-4.11 worst-first group sort, main issue, and per-currency sums")
    Component(kernel_lifecycle, "SOL-COMP-003", "TypeScript Pure State Rules", "Computes BR-1.1 classification, BR-2.2 phase date plan, and BR-2.5 gate rules")
    Component(kernel_validation, "SOL-COMP-004", "Zod 3.24 Schema Registry", "Enforces data-model.md section 10 limits, calendar dates, HTTPS URLs, thresholds")
    Component(kernel_policy, "SOL-COMP-005", "TypeScript Policy Predicate", "Evaluates pure can(actor, action, resource) role and scope rules")
    Rel(kernel_rag, kernel_validation, "SOL-CONTRACT-001 uses validated threshold bounds")
    Rel(kernel_summary, kernel_rag, "SOL-CONTRACT-001 aggregates computed engagement health")
    Rel(kernel_lifecycle, kernel_validation, "SOL-CONTRACT-001 validates gate submission preconditions")
  }
```

##### 3.1.1.1 Component Diagram Explanation

Read top-to-bottom from pure domain evaluators (`SOL-COMP-001`, `SOL-COMP-002`, `SOL-COMP-003`) down to shared Zod schema invariants (`SOL-COMP-004`) and pure RBAC predicates (`SOL-COMP-005`), all exposed through the single public entrypoint contract (`SOL-CONTRACT-001`). Every function receives an explicit immutable snapshot (`EngagementInputSnapshot`, `RagThresholdSnapshot`, and `referenceTodayDate: string`) rather than querying state or system clock, ensuring bit-for-bit identical evaluation in client previews, API mutations, and worker sweeps (`PAT-002`). The trade-off is requiring callers to materialize a lightweight input snapshot prior to invocation, which cleanly prevents hidden N+1 I/O inside domain rules (`QAS-002`). No unresolved gaps remain in `ARCH-ELEM-006`.

| Component ID | Parent HLD Container | Stable Responsibility | Owned Contracts / State / Data Access | Dependencies | Security / Reliability / Test Seam | Owner / Consumers |
|---|---|---|---|---|---|---|
| `SOL-COMP-001` | `ARCH-ELEM-006` | Deterministic engagement RAG, 7-dimension severities, explainable reason codes, `BR-5` credible mitigation check, `BR-7` trend, `BR-8` override expiry | `SOL-CONTRACT-001`; zero DB access (pure snapshots) | `SOL-COMP-004` | `SOL-CTRL-005`; `QAS-002`; test seam via `T1`–`T24` pure input fixtures & fixed `referenceTodayDate` | Engineering Lead; consumed by `ARCH-ELEM-003`, `ARCH-ELEM-004`, `ARCH-ELEM-002` via `SOL-CONTRACT-001` |
| `SOL-COMP-002` | `ARCH-ELEM-006` | Group worst-first ranking (`BR-4.11`), per-currency SOW sums, `Main issue` selection, executive KPI counters (never SOW-end KPIs `FR-053`) | `SOL-CONTRACT-001`; zero DB access | `SOL-COMP-001` | `QAS-001`; unit-verified deterministic ordering across multi-currency sets | Engineering Lead; consumed by `ARCH-ELEM-003`, `ARCH-ELEM-002` via `SOL-CONTRACT-001` |
| `SOL-COMP-003` | `ARCH-ELEM-006` | `BR-1.1` classification evaluation order, `BR-2.2` proportional/recurring date scheduler, `BR-2.5` checklist submit/approve/exception gating, CR severity inference | `SOL-CONTRACT-001`; zero DB access | `SOL-COMP-004` | `QR-002`; pure transition predicates returning typed violation reasons | Engineering Lead; consumed by `ARCH-ELEM-003`, `ARCH-ELEM-002` via `SOL-CONTRACT-001` |
| `SOL-COMP-004` | `ARCH-ELEM-006` | Shared Zod schemas for all DTOs, threshold inequality validation (`Red > Amber`), HTTPS evidence links, `2000..2100` calendar dates, and workbook cell normalization rules | `SOL-CONTRACT-001`; zero DB access | `zod` | Identical client/server validation messages (`REQ-018`); protects workbook malformed-cell cases (`QR-004`) | Engineering Lead; consumed by `ARCH-ELEM-003`, `ARCH-ELEM-004`, `ARCH-ELEM-002` via `SOL-CONTRACT-001` |
| `SOL-COMP-005` | `ARCH-ELEM-006` | Pure `can(actorContext, action, resourceScope)` decision engine plus `maskOutOfScope` (`404` vs `403` disposition) mapping `plan-input.md` §4 permission matrix | `SOL-CONTRACT-001`; zero DB access | None | `SOL-CTRL-002`; `QAS-003`; exhaustive role-by-action truth table | Security Lead; consumed by `ARCH-ELEM-003`, `ARCH-ELEM-002` via `SOL-CONTRACT-001` |

#### 3.1.2 Directory And Module Construction

Every folder inside `packages/domain-kernel` corresponds cleanly to one deterministic rule domain, with strict browser-safe imports.

```text
packages/domain-kernel/
  package.json
  tsconfig.json
  src/
    classification/
    lifecycle/
    rag/
    health-summary/
    mitigation/
    import-rules/
    validation/
    time/
    permissions/
  tests/
    rules-examples/
    classification/
    lifecycle/
    import-rules/
    permissions/
```

Dependency direction stays strictly acyclic across internal kernel modules:

| Internal Area / Module | Repository Placement | Responsibility | May Depend On | Must Not Depend On / Bypass |
|---|---|---|---|---|
| `time` and `validation` | `packages/domain-kernel/src/time/` and `packages/domain-kernel/src/validation/` | Calendar date parsing/diffing, `2000..2100` bounds, HTTPS URLs, and threshold schemas | `zod` only | Any domain module above (`rag`, `lifecycle`, `import-rules`) or Node/DOM APIs |
| `classification`, `mitigation`, `lifecycle` | `packages/domain-kernel/src/classification/`, `mitigation/`, `lifecycle/` | `BR-1.1` engagement type rules, `BR-5` 12-char/owner/date mitigation check, `BR-2.2` date planner, `BR-2.5` phase gate checks | `time`, `validation` | Direct DB/network libraries or raw system `Date()` |
| `rag` and `health-summary` | `packages/domain-kernel/src/rag/` and `health-summary/` | `BR-4.1`–`BR-4.10` rules, `BR-7` trend, `BR-8` override expiry, `BR-4.11` group rollups/sorting | `time`, `validation`, `mitigation` | UI components or side effects |
| `import-rules` and `permissions` | `packages/domain-kernel/src/import-rules/` and `permissions/` | Regex column headers, alias normalization, 1900 Excel serial conversion, risk text classification; `can()` predicates | `time`, `validation`, `classification` | Binary file readers (`exceljs`), database connections |

#### 3.1.3 Entry Point, Composition, Bootstrap, And Runtime Role

As a pure compile-time package (`"sideEffects": false`), `ARCH-ELEM-006` exposes explicit barrel modules consumed directly by Vite (`apps/web`) and Node/TypeScript (`apps/api`, `apps/worker`).

| Concern | Exact Entry / Composition Locator | Container Construction Decision | Failure / Recovery Behavior | Governing IDs / Proof Seam |
|---|---|---|---|---|
| Entry and composition root | `packages/domain-kernel/src/index.ts` (exposes `evaluateEngagementHealth`, `classifyEngagement`, `planPhaseSchedule`, `can`) | Exports typed pure functions and Zod schemas only; zero singleton mutable state | TypeScript compilation fails if any Node-only module is referenced | `SOL-DEC-001`, `SOL-DEC-002` |
| Startup and configuration validation | `packages/domain-kernel/src/validation/thresholdSchema.ts` (`RagThresholdSnapshotSchema.safeParse`) | Caller injects `RagThresholdSnapshot` and `referenceTodayDate`; kernel validates threshold inequalities through Zod before evaluation if untrusted | Returns/throws typed `DomainValidationError` on invalid threshold bounds | `REQ-017`, `REQ-018` |
| Readiness, liveness, and shutdown | `packages/domain-kernel/package.json` (`"sideEffects": false` stateless export surface) | Pure stateless in-process library holding no open sockets, timers, or connections | Stateless across host process restarts | `ADR-001` |
| Runtime role and concurrency | `packages/domain-kernel/src/rag/evaluateEngagementHealth.ts` (`evaluateEngagementHealth`) | Synchronous CPU-bound pure evaluator safe across concurrent async requests; sub-millisecond per single engagement (`QAS-002`) | Zero shared mutable state; re-entrant by construction | `QAS-002`, `PAT-002` |

#### 3.1.4 Inbound And Outbound Surface Construction

All interactions cross in-process/in-browser synchronous TypeScript module calls governed by `SOL-CONTRACT-001`.

| Surface / Family | Direction / Kind | Placement / Owning Component | Contract IDs | Validation / Trust / Policy Boundary | Result / Error / Acknowledgement Posture |
|---|---|---|---|---|---|
| `evaluateEngagementHealth(snapshot, thresholds, todayDate)` | inbound; in-process pure call | `packages/domain-kernel/src/rag/` (`SOL-COMP-001`) | `SOL-CONTRACT-001` | Expects valid `EngagementInputSnapshot` and `RagThresholdSnapshot` | Returns deterministic `ComputedHealthResult { computedRag, effectiveRag, dimensions, reasons, counts }` |
| `classifyEngagement(input, rules)` | inbound; in-process pure call | `packages/domain-kernel/src/classification/` (`SOL-COMP-003`) | `SOL-CONTRACT-001` | Uses ordered `BR-1.1` rules | Returns `{ engagementType, matchedRuleCode }` |
| `planPhaseSchedule(...)` and `canSubmitPhase(...)` | inbound; in-process pure call | `packages/domain-kernel/src/lifecycle/` (`SOL-COMP-003`) | `SOL-CONTRACT-001` | Validates answer completeness, critical exceptions, and calendar date order | Returns planned `PhaseSchedule[]` or explicit `GateViolation[]` |
| `parseWorkbookCellRules(...)` | inbound; in-process pure call | `packages/domain-kernel/src/import-rules/` (`SOL-COMP-004`) | `SOL-CONTRACT-001` | Rejects years outside `2000..2100` and invalid numbers into `dataQualityFlags` | Returns normalized candidate fields and non-fatal data-quality warnings |
| `can(actor, action, resourceScope)` | inbound; in-process pure call | `packages/domain-kernel/src/permissions/` (`SOL-COMP-005`) | `SOL-CONTRACT-001` | Evaluates Entra role, assigned scope, and `OPEN-REQ-002`/`004` policy flags | Returns `{ allowed: boolean, failureStatus: 403 or 404 }` |

#### 3.1.5 State, Data, Transaction, And Concurrency Participation

`ARCH-ELEM-006` owns zero persistent or transient state; callers manage transactions and persistence around its pure outputs.

| Concern | Local Ownership / Construction Decision | Authoritative IDs | Boundary / Failure Rule |
|---|---|---|---|
| Provided and consumed contracts | Owns pure input/output types and shared Zod schemas (`SOL-CONTRACT-001`) | `SOL-CONTRACT-001` | Breaking schema changes require updating API, Worker, and SPA together in monorepo build |
| Transient / client / cached state | Stateless; zero module-level caches | `PAT-002` | Prevents cross-tenant or cross-engagement state pollution |
| Data read/write and repository boundary | No database imports or repository knowledge | `ADR-001` | Keeps core business rules testable without Docker or PostgreSQL (`QA-TOOL-001`) |
| Transaction / concurrency / idempotency | Pure functional inputs/outputs; deterministic repeatability across retries | `QAS-002` | Identical inputs always yield identical computed health and validation errors |
| UI / experience realization | Supplies shape/word/color token mapping keys and field validation messages matching `DESIGN.md` | `UX-COMP-001`, `REQ-018` | Browser SPA (`ARCH-ELEM-002`) consumes pure kernel messages directly via `SOL-CONTRACT-001` |

#### 3.1.6 Security, Errors, Resilience, Observability, And Verification

The pure kernel guarantees deterministic behavior and `≥90%` V8 test coverage without exposing unsafe parsing or environment dependencies.

| Concern | Container Mechanism / Enforcement Point | Governing IDs | Failure / Observable Or Testable Seam | Status |
|---|---|---|---|---|
| Authentication / authorization / privacy | `can()` predicate (`SOL-COMP-005`) enforces `plan-input.md` §4 truth table returning explicit `404` vs `403` outcome | `SOL-CTRL-002`, `QAS-003` | Unit-tested against every role-by-scope-by-action combination | resolved |
| Error mapping / correlation | Returns structured field errors (`{ field, issue }[]`) compatible with `api.md` error format (`SOL-COMP-004`) | `SOL-CONTRACT-001`, `REQ-018` | Verified identically by API route tests and RTL form tests | resolved |
| Timeout / retry / recovery / idempotency | Zero network calls, zero dynamic `eval`/`Function`; bounded linear `O(controls + register)` evaluation | `QAS-002`, `QR-001` | Deterministic under property/boundary tests (`T1`–`T24`, §6 threshold edges) | resolved |
| Logging / metrics / tracing / health / audit | Zero direct logger usage; returns structured `reasons[]` with rule IDs (`BR-4.2.2`, etc.) for API/audit attribution | `REQ-007`, `REQ-015` | Reason codes verified against every firing condition in `T1`–`T24` | resolved |
| Verification seam | `Vitest` unit suite (`packages/domain-kernel/tests/`) with V8 coverage enforcement `≥90%` lines on every PR | `QG-001`, `QA-TOOL-001` | `npm run test:kernel -- --coverage` fails PR if coverage below `90%` or any `T1`–`T24` fails | resolved |

---

### 3.2 Developed Container - ARCH-ELEM-003

`ARCH-ELEM-003` (**Governance REST API**, `apps/api`) is the authoritative server runtime implementing `/api/v1` endpoints, Entra ID JWT verification, `can()` scope enforcement (`404`/`403`), transactional orchestration of all 12 domain modules (`MOD-001` through `MOD-012`), synchronous `EngagementHealth` updates, macro-free `.xlsx`/`.xlsm` ingestion, `.xlsx`/`.csv` exports, and serving the compiled `ARCH-ELEM-002` SPA static bundle.

- Container name and HLD parent: Governance REST API (`ARCH-ELEM-003`)
- Runtime / selected technology and exact version baseline: Node.js `22.12 LTS` + TypeScript `5.7.x` + Fastify `5.2.x` + `pg` `8.13.x` + `jose` `5.9.x` + `exceljs` `4.4.x` + `yauzl` `3.2.x` + `pino` `9.6.x` (`SOL-DEC-001`, `SOL-DEC-002`, `SOL-DEC-003`)
- Responsibilities owned: HTTP/TLS API boundary (`/api/v1`, `/healthz`, and static SPA hosting), Entra ID JWKS signature/claim verification, PMO `"View as"` impersonation validation, `can()` `404`/`403` resource authorization, `ETag`/`If-Match` and `Idempotency-Key` enforcement, domain command transactions, synchronous single-engagement `EngagementHealth` refresh, append-only `AuditEvent` hash-chaining, `.xlsx`/`.xlsm` preview/apply pipeline, and scope-filtered `.xlsx`/`.csv` export streaming
- Explicit exclusions: Background cron scheduling (owned by `ARCH-ELEM-004`), direct PostgreSQL DDL ownership (owned by `02.06 Data Architecture`), and browser UI rendering (owned by `ARCH-ELEM-002`)
- Primary collaborators: `ARCH-ELEM-002` (`ARCH-REL-011`), `ARCH-ELEM-006` (`ARCH-REL-012`), `ARCH-ELEM-EXT01` (`ARCH-REL-013`), `ARCH-ELEM-005` (`ARCH-REL-014`), `ARCH-ELEM-EXT04` (`ARCH-REL-009`)
- Governing `ADR-*`, `QAS-*`, `REFARCH-*`, and `PAT-*` identities: `REFARCH-001`, `PAT-001`, `PAT-002`, `PAT-003`, `PAT-004`, `PAT-005`, `ADR-001` through `ADR-007`, `QAS-001`, `QAS-002`, `QAS-003`

#### 3.2.1 Internal Component Architecture

The C4 component diagram below depicts how inbound `/api/v1` requests pass through authentication, authorization/scope masking, concurrency/idempotency middleware, and modular services before writing domain data, `EngagementHealth`, and hash-chained `AuditEvent` rows atomically to PostgreSQL (`ARCH-ELEM-005`).

```mermaid
C4Component
  Container_Boundary(api_boundary, "ARCH-ELEM-003 Governance REST API") {
    Component(api_auth, "SOL-COMP-006", "Fastify Hook + jose 5.9", "Verifies Entra JWT, resolves User/Roles and X-View-As-User-Id")
    Component(api_authz, "SOL-COMP-007", "Authorization Policy Middleware", "Invokes ARCH-ELEM-006 can() and masks out-of-scope IDs as HTTP 404")
    Component(api_ctrl, "SOL-COMP-008", "Fastify Zod Router & Envelope", "Handles Zod validation, ETag/If-Match 412, Idempotency-Key, X-Request-Id")
    Component(api_domain, "SOL-COMP-009", "Modular Domain Services (12 MODs)", "Executes engagement, checklist, gate, register, CR, status, admin workflows")
    Component(api_health, "SOL-COMP-010", "Health Read-Model Coordinator", "Runs ARCH-ELEM-006 rules and updates EngagementHealth inside active tx; serves KPI queries")
    Component(api_audit, "SOL-COMP-011", "Audit & Outbox Recorder", "Appends hash-chained AuditEvent and pending Notification outbox rows atomically")
    Component(api_io, "SOL-COMP-012", "Workbook Importer & Exporter", "Parses macro-free .xlsx/.xlsm (exceljs + yauzl) and streams scoped .xlsx/.csv")
    Rel(api_ctrl, api_auth, "SOL-CONTRACT-002 authenticates caller")
    Rel(api_auth, api_authz, "SOL-CONTRACT-002 passes ActorContext")
    Rel(api_authz, api_domain, "SOL-CONTRACT-002 authorizes scoped command")
    Rel(api_domain, api_health, "SOL-CONTRACT-001 refreshes EngagementHealth in tx")
    Rel(api_domain, api_audit, "SOL-CONTRACT-005 records AuditEvent + Notification in tx")
    Rel(api_ctrl, api_io, "SOL-CONTRACT-006 / SOL-CONTRACT-007 handles workbook files")
    Rel(api_io, api_health, "SOL-CONTRACT-001 recomputes imported portfolio")
  }
```

##### 3.2.1.1 Component Diagram Explanation

Requests enter `SOL-COMP-008` (Fastify router, schema validation, correlation ID, error normalizer), authenticate via `SOL-COMP-006` (Entra ID JWT verifier plus DB active-user loader), and pass `SOL-COMP-007` (centralized `can()` policy middleware returning `404` for out-of-scope IDs) before touching any module handler in `SOL-COMP-009` or file adapter in `SOL-COMP-012`. Within `pg` transactions, `SOL-COMP-009` commits domain mutations together with `SOL-COMP-010` (refreshed `EngagementHealth`) and `SOL-COMP-011` (hash-chained `AuditEvent` and notification outbox events) in a single ACID commit (`PAT-001`, `PAT-004`). Choosing an in-process transactional outbox instead of an external message broker eliminates split-brain failures at Release 1 scale (`ADR-001`), while keeping module folders isolated so future extraction remains feasible. No open structural gaps exist.

| Component ID | Parent HLD Container | Stable Responsibility | Owned Contracts / State / Data Access | Dependencies | Security / Reliability / Test Seam | Owner / Consumers |
|---|---|---|---|---|---|---|
| `SOL-COMP-006` | `ARCH-ELEM-003` | Entra ID JWT verification via JWKS (`jose`), active `User` lookup, and PMO `X-View-As-User-Id` context binding | `SOL-CONTRACT-003`; reads `SOL-DATA-001` (`User`, `RoleAssignment`) | `jose`, `pg` | `SOL-CTRL-001`; mocks `JwtVerifier` port in Vitest tests; JWKS cache refresh on `kid` miss | Security Lead; consumed by all `/api/v1` protected routes |
| `SOL-COMP-007` | `ARCH-ELEM-003` | Scope resolution and `can()` enforcement: returns `404` on non-visible resource IDs and `403` on unauthorized actions (`PAT-003`) | Evaluates `ARCH-ELEM-006` policy predicates (`SOL-CONTRACT-001`); reads resource scope projections (`SOL-DATA-002`, `SOL-DATA-001`) | `ARCH-ELEM-006` (`SOL-CONTRACT-001`), `SOL-COMP-006` | `SOL-CTRL-002`; `QAS-003`; verified by full role-by-scope matrix tests (`QR-003`) | Security Lead; consumed by `SOL-COMP-009`, `SOL-COMP-012` |
| `SOL-COMP-008` | `ARCH-ELEM-003` | Fastify route registration, Zod request/response validation, `X-Request-Id`, `ETag`/`If-Match` `412` guard, `Idempotency-Key` store, normalized `api.md` errors, Helmet CSP headers | `SOL-CONTRACT-002`; writes `SOL-DATA-010` (`IdempotencyRecord`) | `ARCH-ELEM-006` (`SOL-CONTRACT-001`), `SOL-COMP-006`, `SOL-COMP-007` | `SOL-CTRL-003`; `QR-002`; Fastify `.inject()` integration seam | Backend Lead; consumed by `ARCH-ELEM-002` |
| `SOL-COMP-009` | `ARCH-ELEM-003` | Domain orchestration across `MOD-001`–`MOD-012` (master data, checklist control upsert, gate transitions, snapshots, CRs, baseline locks, register, status updates, admin settings) | `SOL-CONTRACT-002`; reads/writes `SOL-DATA-002` through `SOL-DATA-007` | `ARCH-ELEM-006` (`SOL-CONTRACT-001`), `SOL-COMP-010`, `SOL-COMP-011` | Transaction `UnitOfWork`; row locks per `phaseInstance`/`controlId` (`AC-068`); `QAS-002` | Backend Lead; consumed by `SOL-COMP-008` |
| `SOL-COMP-010` | `ARCH-ELEM-003` | Reads single-engagement inputs inside active tx, calls `ARCH-ELEM-006` pure RAG/summary evaluators, upserts `EngagementHealth` read model (`PAT-001`), and queries indexed executive/group/My Work read views | `SOL-CONTRACT-002`; reads/writes `SOL-DATA-004` | `ARCH-ELEM-006` (`SOL-CONTRACT-001`), `pg` | `QAS-001` (`≤2s` summary), `QAS-002` (`≤500ms` checklist write); zero N+1 loops | Engineering Lead; consumed by `SOL-COMP-009`, `SOL-COMP-012` |
| `SOL-COMP-011` | `ARCH-ELEM-003` | Atomically appends hash-chained `AuditEvent` (with actor, impersonator, `X-Request-Id`, and JSON diff) and enqueues `Notification` outbox rows inside mutation transactions | `SOL-CONTRACT-005`; writes `SOL-DATA-008`, `SOL-DATA-009` | `pg`, advisory hash-chain sequence | `SOL-CTRL-004`; `QAS-003`; DB triggers reject UPDATE/DELETE (`SC-006`) | Security / Data Lead; consumed by `SOL-COMP-009`, `SOL-COMP-012` |
| `SOL-COMP-012` | `ARCH-ELEM-003` | Enforces `25 MB` / `50 MB` decompressed bounds, ignores VBA macros (`vbaProject.bin`), extracts raw values and cached formulas (`exceljs`/`yauzl`), previews/applies idempotent merges, and streams `.xlsx`/`.csv` exports | `SOL-CONTRACT-006`, `SOL-CONTRACT-007`; reads/writes `SOL-DATA-002`, `SOL-DATA-006`, `SOL-DATA-008` | `ARCH-ELEM-006` (`SOL-CONTRACT-001`), `SOL-COMP-007`, `SOL-COMP-010`, `SOL-COMP-011` | `SOL-CTRL-007`; `QR-004`; `QA-TOOL-009` 159-row golden workbook harness | Integration Lead; consumed by `SOL-COMP-008` |

#### 3.2.2 Directory And Module Construction

`apps/api` separates platform cross-cutting concerns (`auth`, `authz`, `audit`, `concurrency`, `db`, `errors`, `logging`), vertical domain modules aligned 1-to-1 with `MOD-001` through `MOD-012`, and external adapters (`entra-jwks`, `workbook-ooxml`, `export-writer`).

```text
apps/api/
  package.json
  tsconfig.json
  src/
    bootstrap/
    config/
    platform/
      auth/
      authz/
      audit/
      concurrency/
      db/
      errors/
      logging/
      observability/
      security/
    modules/
      identity/
      customers-engagements/
      lifecycle-checklists/
      gate-approvals/
      health/
      baselines-changes/
      register/
      status-metrics/
      executive-views/
      workbook-import/
      audit-exports/
      admin-settings/
    adapters/
      entra-jwks/
      workbook-ooxml/
      export-writer/
  tests/
    unit/
    integration/
    security/
```

Module dependency direction enforces vertical isolation:

| Internal Area / Module | Repository Placement | Responsibility | May Depend On | Must Not Depend On / Bypass |
|---|---|---|---|---|
| `bootstrap` and `config` | `apps/api/src/bootstrap/` and `config/` | Env parsing (`2.4.1`), DI wiring, Fastify creation, static SPA serving, graceful shutdown | `platform`, `modules`, `adapters`, `packages/domain-kernel`, `packages/contracts` | Test mocks in production entrypoint |
| `platform` (`auth`, `authz`, `audit`, `concurrency`, `db`, `errors`, `logging`, `security`) | `apps/api/src/platform/` | Shared HTTP hooks, `pg` pool and tx helper, `can()` scope enforcement, `ETag`/`Idempotency-Key`, Pino redaction, Helmet CSP | `packages/domain-kernel`, `packages/contracts`, external `pg`/`jose`/`pino` | Feature modules (`modules/*`) internals |
| `modules/*` (12 domain modules) | `apps/api/src/modules/` | Route registration, handler validation, transactional orchestration, SQL repositories per module | `platform`, `packages/domain-kernel`, `packages/contracts`, `modules/health` (read-model refresh interface only) | Reaching directly into another module's internal repository tables; unauthenticated routes |
| `adapters/*` | `apps/api/src/adapters/` | Entra JWKS HTTP fetch, `exceljs` and `yauzl` OOXML safe parser, scoped `.xlsx`/`.csv` stream writer | `platform/logging`, `packages/domain-kernel` | HTTP request objects directly (`FastifyRequest`) or PostgreSQL transactions |

#### 3.2.3 Entry Point, Composition, Bootstrap, And Runtime Role

`apps/api` starts fast, verifies PostgreSQL schema compatibility and required environment variables prior to opening port `API_PORT`, and handles `SIGTERM` gracefully.

| Concern | Exact Entry / Composition Locator | Container Construction Decision | Failure / Recovery Behavior | Governing IDs / Proof Seam |
|---|---|---|---|---|
| Entry and composition root | `apps/api/src/bootstrap/server.ts` (`buildApiServer`) and `apps/api/src/bootstrap/main.ts` (`startServer`) | Separates app composition (`buildApiServer`) from TCP bind so CI runs full HTTP and DB tests without port conflicts; serves `apps/web/dist` static SPA with SPA fallback excluding `/api/*` | Any uncaught startup error logs redacted structured failure and exits process code `1` | `SOL-DEC-012`, `QA-TOOL-003` |
| Startup and configuration validation | `apps/api/src/config/env.ts` (`parseApiEnv`) invoked by `main.ts` | Checks all Section `2.4.1` keys (`DATABASE_URL`, `ENTRA_*`, `APP_REFERENCE_TIMEZONE`, `TEAMS_FRAME_ANCESTORS`, limits) and executes `SELECT schema_migrations` version check | Missing env var, invalid IANA timezone, or pending migration aborts boot immediately | `SOL-DEC-008`, `ADR-005` |
| Readiness, liveness, and shutdown | `apps/api/src/platform/observability/healthRoutes.ts` (`/healthz`, `/readyz`) and `apps/api/src/bootstrap/main.ts` (`SIGTERM` hook) | `/healthz` reports liveness; `/readyz` checks live `pg` pool (`SELECT 1` with `1s` timeout); shutdown closes Fastify server (draining inflight txs up to `15s`) then closes `pg` pool | Failed `/readyz` returns HTTP `503` causing Azure App Service traffic probe removal | `ADR-006`, `SOL-DEPLOY-001` |
| Runtime role and concurrency | `apps/api/src/platform/db/pool.ts` (`createPgPool` with `DB_POOL_MAX=20`) | Non-blocking async I/O handling up to 200 concurrent users; `.xlsx` parsing streams bounded `≤25 MB` buffers; SQL writes execute short parameterized transactions (`≤50ms` DB time for checklist saves) | Connection pool wait timeout (`5s`) returns HTTP `503` cleanly without corrupting transactions | `QAS-001`, `QAS-002`, `ADR-002` |

#### 3.2.4 Inbound And Outbound Surface Construction

All API route families map strictly to the REST endpoints defined in `api.md` and `requirements-and-flow.md`.

| Surface / Family | Direction / Kind | Placement / Owning Component | Contract IDs | Validation / Trust / Policy Boundary | Result / Error / Acknowledgement Posture |
|---|---|---|---|---|---|
| `GET /api/v1/auth/client-config`, `GET /api/v1/me`, `PATCH /api/v1/me/preferences` | inbound; HTTP JSON API | `apps/api/src/modules/identity/` (`SOL-COMP-006`, `SOL-COMP-009`) | `SOL-CONTRACT-002`, `SOL-CONTRACT-003` | `client-config` public non-secret metadata only; `/me*` requires valid Entra JWT; disallows muting assigned approval alerts (`FLOW-015-A1`) | HTTP `200`; `400 VALIDATION_FAILED` if invalid preference toggle; `401` if unauthenticated |
| `GET/POST/PATCH /api/v1/customers*` and `GET/POST/PATCH /api/v1/engagements*` (+ close/cancel/type/assignments/baseline/CRs) | inbound; HTTP JSON API | `apps/api/src/modules/customers-engagements/`, `baselines-changes/` (`SOL-COMP-008`, `SOL-COMP-009`) | `SOL-CONTRACT-002`, `SOL-CONTRACT-004` | `can()` checks DM book/PMO/Exec scope and returns `404` on out-of-scope IDs; `PATCH` requires `If-Match` `ETag` (`412`); CR approve requires `Idempotency-Key` | HTTP `200`/`201` with new `ETag`, `AuditEvent`, and refreshed `EngagementHealth`; `404`, `403`, `409`, `412` |
| `GET/PUT/POST /api/v1/engagements/{code}/phases*` (controls, deviations, exceptions, submit, approve, reject, reopen, reassign, monthly review) | inbound; HTTP JSON API | `apps/api/src/modules/lifecycle-checklists/`, `gate-approvals/` (`SOL-COMP-009`, `SOL-COMP-010`, `SOL-COMP-011`) | `SOL-CONTRACT-002`, `SOL-CONTRACT-004` | Single-control answer `PUT` locks target control row cleanly; submit/approve/reject require `Idempotency-Key` and `ARCH-ELEM-006` (`SOL-CONTRACT-001`) state checks (`409` on illegal state) | HTTP `200` within `≤500ms` p95 (`QAS-002`); creates immutable `PhaseSnapshot` and `ApprovalRecord` on approve (`BR-2.6`) |
| `GET/POST/PATCH /api/v1/engagements/{code}/register*`, `status-updates`, `snapshots/*`, `overrides*` | inbound; HTTP JSON API | `apps/api/src/modules/register/`, `status-metrics/`, `health/` (`SOL-COMP-009`, `SOL-COMP-010`) | `SOL-CONTRACT-002`, `SOL-CONTRACT-004` | Enforces `BR-5` credible mitigation on High/Critical creates (`400`), append-only inserts on status/metric snapshots, Executive-only scoped RAG override | HTTP `200`/`201`; immediate `EngagementHealth` refresh (`SOL-COMP-010`) and `AuditEvent` |
| `GET /api/v1/summary`, `GET /api/v1/groups/{by}/{key}`, `GET /api/v1/my-work`, `GET /api/v1/approvals` | inbound; HTTP JSON API | `apps/api/src/modules/executive-views/` (`SOL-COMP-010`) | `SOL-CONTRACT-002` | Server-side scope filter applies DM book / AM customer / Exec service line; excludes SOW end date from Executive KPIs (`FR-053`) | HTTP `200` in `≤2s` p95 (`QAS-001`) reading `engagement_health` SQL views |
| `POST /api/v1/admin/imports/preview`, `POST /api/v1/admin/imports/{batchId}/apply`, `POST /api/v1/exports` | inbound; HTTP Multipart / File API | `apps/api/src/modules/workbook-import/`, `audit-exports/` (`SOL-COMP-012`) | `SOL-CONTRACT-006`, `SOL-CONTRACT-007` | PMO Admin only (`403` otherwise); honors `FR-103` import disablement (`409` when disabled); `apply` requires `Idempotency-Key`; exports enforce caller scope | Preview returns `PREVIEWED` `ImportBatch`; apply commits atomic upsert and `AuditEvent`; export streams downloadable scoped `.xlsx`/`.csv` |
| `GET /api/v1/audit`, `GET /api/v1/notifications*`, `GET/PATCH /api/v1/admin/*` (users, thresholds, templates, references, settings) | inbound; HTTP JSON API | `apps/api/src/modules/audit-exports/`, `admin-settings/` (`SOL-COMP-009`, `SOL-COMP-011`) | `SOL-CONTRACT-002`, `SOL-CONTRACT-005` | Exec/PMO global audit vs user-scoped audit; threshold updates trigger chunked active portfolio recompute; template edits increment version cleanly | HTTP `200`; `AuditEvent` records threshold old-to-new diffs |
| Entra JWKS Fetch (`GET /.well-known/openid-configuration` + JWKS URI) | outbound; HTTPS OIDC | `apps/api/src/adapters/entra-jwks/` (`SOL-COMP-006`) | `SOL-CONTRACT-003`, `SOL-INT-001` | TLS 1.2+ certificate validation; `5s` timeout | Cached in-memory public keys; stale-while-revalidate fallback during brief IdP blip |
| PostgreSQL Transactional & Read Queries | outbound; TCP SQL/TLS | `apps/api/src/platform/db/` (`SOL-COMP-009`, `SOL-COMP-010`, `SOL-COMP-011`) | `SOL-CONTRACT-008`, `SOL-INT-002` | Application role denied `UPDATE`/`DELETE` on 9 append-only tables (`PAT-004`) | Parameterized queries; read-committed transactions with row locking as needed (`02.06`) |

#### 3.2.5 State, Data, Transaction, And Concurrency Participation

`ARCH-ELEM-003` maintains zero in-memory business state across requests (except short-lived read-only Entra JWKS public keys and per-process configuration), relying on PostgreSQL ACID transactions and `Idempotency-Key`/`ETag` semantics.

| Concern | Local Ownership / Construction Decision | Authoritative IDs | Boundary / Failure Rule |
|---|---|---|---|
| Provided and consumed contracts | Owns HTTP REST `/api/v1` endpoints (`SOL-CONTRACT-002`), workbook ingest (`SOL-CONTRACT-006`), export (`SOL-CONTRACT-007`), and outbox event writes (`SOL-CONTRACT-005`) | `SOL-CONTRACT-002` through `SOL-CONTRACT-008` | Rejects malformed JSON/ETag/Idempotency headers cleanly at router boundary (`SOL-COMP-008`) |
| Transient / client / cached state | In-memory JWKS key set (`15m` TTL + `kid`-miss refresh); zero cross-request user session cache (`SOL-DEC-006`) | `SOL-DEC-005`, `SOL-DEC-006` | Active role changes and user deactivation take effect on the very next HTTP call |
| Data read/write and repository boundary | Single `withTransaction(fn)` unit-of-work wrapping module repo writes, `EngagementHealthCoordinator` upsert, and `AuditEvent` insert | `SOL-DATA-001` through `SOL-DATA-011` | Never executes multi-step write workflows outside a single database transaction |
| Transaction / concurrency / idempotency | Optimistic `If-Match` check against `row_version` (`412`); per-control upsert lock on `control_response` (`AC-068`); PostgreSQL `idempotency_record` uniqueness guard; advisory lock for `AuditEvent` chain tip | `SOL-SCEN-002`, `SOL-SCEN-003`, `SOL-SCEN-005`; `SOL-CTRL-003`, `SOL-CTRL-004` | Concurrent conflicting `ETag` rolls back and returns `412`; identical `Idempotency-Key` replays saved response (`200`/`201`) |
| UI / experience realization | Serves `apps/web/dist` static bundle with proper cache headers (`immutable` hashed assets, `no-cache` `index.html`) and CSP `frame-ancestors` | `ADR-003`, `UX-LAYOUT-001` | Guarantees single-deployable origin (`REFARCH-001`) |

#### 3.2.6 Security, Errors, Resilience, Observability, And Verification

All server-side enforcement points are wired directly in `platform/` hooks and verified by `QA-TOOL-003`, `QA-TOOL-007`, and `QA-TOOL-009`.

| Concern | Container Mechanism / Enforcement Point | Governing IDs | Failure / Observable Or Testable Seam | Status |
|---|---|---|---|---|
| Authentication / authorization / privacy | `SOL-COMP-006` and `SOL-COMP-007` Fastify preHandlers verify Entra JWT, deny inactive users (`403`), resolve PMO `X-View-As-User-Id`, return `404` for out-of-scope records (`QAS-003`), set Helmet HSTS and `frame-ancestors`, and reject non-HTTPS evidence URLs | `SOL-CTRL-001`, `SOL-CTRL-002`, `SOL-CTRL-007`; `ADR-003` | Negative authZ/404 permission-matrix suite (`QA-TOOL-003`) and Semgrep/gitleaks (`QA-TOOL-007`) | resolved |
| Error mapping / correlation | `SOL-COMP-008` maps typed `AppError` subclasses (`400`, `401`, `403`, `404`, `409`, `412`) and PostgreSQL constraint errors to normalized `api.md` error JSON stamped with `X-Request-Id` | `SOL-CONTRACT-002`, `QAR-005` | API contract test asserts error code and JSON schema on every error status | resolved |
| Timeout / retry / recovery / idempotency | `SOL-COMP-008` idempotency middleware (`24h` replay window), `30s` Fastify request timeout, `5s` JWKS timeout, atomic rollback on partial failure | `SOL-DEC-009`, `PAT-005` | Double-submit test confirms exactly 1 `ApprovalRecord` and 1 `AuditEvent` created | resolved |
| Logging / metrics / tracing / health / audit | Pino JSON logs with `X-Request-Id` and sensitive-field redaction (`SOL-DEC-010`); `/healthz` and `/readyz`; atomic SHA-256 hash-chained `AuditEvent` writes (`SOL-COMP-011`) | `ADR-006`, `QAR-003`, `QAR-005`, `NFR-001` | Test asserts `X-Request-Id` on 100% responses and zero leaked SOW amounts in log buffer | resolved |
| Verification seam | `Vitest`, Fastify `.inject()`, `Testcontainers` PostgreSQL, golden 159-row workbook harness (`QA-TOOL-003`, `QA-TOOL-008`, `QA-TOOL-009`), and `k6` (`QA-TOOL-010`) | `QG-001`, `QG-002`, `QG-003`, `QG-004` | CI runs ephemeral DB migrations, full route contracts, and immutability probe on every build | resolved |

---

### 3.3 Developed Container - ARCH-ELEM-004

`ARCH-ELEM-004` (**Governance Scheduler & Worker**, `apps/worker`) is the asynchronous Node.js background container sharing `@dgp/domain-kernel` (`ARCH-ELEM-006`) and `PostgreSQL` (`ARCH-ELEM-005`) to execute daily time-based RAG evaluations, override expirations, due/overdue reminder generation, daily audit hash-chain verification, Monday `00:00 America/Chicago` `HealthSnapshot` generation, and Email/Teams notification outbox delivery within 5 minutes (`ARCH-DRV-006`).

- Container name and HLD parent: Governance Scheduler & Worker (`ARCH-ELEM-004`)
- Runtime / selected technology and exact version baseline: Node.js `22.12 LTS` + TypeScript `5.7.x` + `pg` `8.13.x` + `nodemailer` `6.9.x` / HTTPS Graph/Teams Webhook adapters + `pino` `9.6.x` (`SOL-DEC-001`, `SOL-DEC-008`, `SOL-DEC-009`)
- Responsibilities owned: Lease-guarded scheduler loop (`America/Chicago` calendar triggers), daily chunked `EngagementHealth` sweep (`overdue` milestones, actions, reviews, overrides, cadence checks), weekly Monday `00:00` `HealthSnapshot` append-only capture, daily SHA-256 `AuditEvent` integrity verification, and notification outbox dispatch via Corporate Mail (`SMTP`/Graph) and Microsoft Teams (`ARCH-ELEM-EXT03`)
- Explicit exclusions: Interactive HTTP serving (`ARCH-ELEM-003`), browser UI (`ARCH-ELEM-002`), workbook file upload parsing (`ARCH-ELEM-003`), and manual user authentication flows
- Primary collaborators: `ARCH-ELEM-005` (`ARCH-REL-015`), `ARCH-ELEM-006` (`ARCH-REL-016`), `ARCH-ELEM-EXT03` (`ARCH-REL-017`)
- Governing `ADR-*`, `QAS-*`, `REFARCH-*`, and `PAT-*` identities: `REFARCH-001`, `PAT-001`, `PAT-002`, `PAT-004`, `PAT-005`, `ADR-001`, `ADR-002`, `ADR-004`, `ADR-005`, `ADR-006`

#### 3.3.1 Internal Component Architecture

The C4 component diagram below decomposes `ARCH-ELEM-004` into its lease coordinator, governance sweep processor, outbox dispatcher, and external Email/Teams adapters.

```mermaid
C4Component
  Container_Boundary(worker_boundary, "ARCH-ELEM-004 Governance Scheduler & Worker") {
    Component(wrk_sched, "SOL-COMP-013", "Scheduler & Lease Coordinator", "Ticks in America/Chicago zone and acquires PostgreSQL job_lease locks")
    Component(wrk_sweep, "SOL-COMP-014", "Governance Sweep & Snapshot Jobs", "Evaluates daily ARCH-ELEM-006 time rules, weekly HealthSnapshots, and audit hash chain")
    Component(wrk_outbox, "SOL-COMP-015", "Notification Outbox Dispatcher", "Polls pending Notification rows, enforces mute prefs, tracks retries within 5 min")
    Component(wrk_channel, "SOL-COMP-016", "Mail & Teams Transport Adapters", "Sends redacted deep-linked alerts via SMTP/Graph and Teams webhook")
    Rel(wrk_sched, wrk_sweep, "SOL-CONTRACT-005 triggers daily/weekly/verify jobs")
    Rel(wrk_sweep, wrk_outbox, "SOL-CONTRACT-005 enqueues reminder notifications")
    Rel(wrk_outbox, wrk_channel, "SOL-CONTRACT-009 dispatches external Email/Teams messages")
  }
```

##### 3.3.1.1 Component Diagram Explanation

`SOL-COMP-013` drives an internal interval loop evaluated against injected `ClockProvider` (`America/Chicago`) and acquires a row lease in PostgreSQL `job_lease` (`PAT-005`) before launching either `SOL-COMP-014` (daily RAG/reminder/hash-chain sweep or Monday `00:00` `HealthSnapshot` batch) or `SOL-COMP-015` (notification outbox polling every 60 seconds so reminders dispatch well inside the 5-minute `REQ-016` target). Because `SOL-COMP-014` invokes `ARCH-ELEM-006` (`SOL-CONTRACT-001`) in bounded chunks of 100 engagements per transaction, daily sweeps never hold long table locks that could interfere with interactive API checklist saves (`QAS-002`). Notification templates omit confidential SOW commercial amounts (`ADR-004`), containing deep links (`PUBLIC_APP_ORIGIN`) and event summaries only.

| Component ID | Parent HLD Container | Stable Responsibility | Owned Contracts / State / Data Access | Dependencies | Security / Reliability / Test Seam | Owner / Consumers |
|---|---|---|---|---|---|---|
| `SOL-COMP-013` | `ARCH-ELEM-004` | Evaluates `America/Chicago` calendar triggers, acquires `job_lease` rows (`PAT-005`), exposes internal `/healthz` heartbeat, handles graceful drain | `SOL-CONTRACT-005`; reads/writes `SOL-DATA-011` (`JobLease`) | `ClockProvider`, `pg` | `SOL-CTRL-006`; prevents duplicate execution if multiple worker replicas exist; testable via injected clock | Engineering Lead; orchestrates `SOL-COMP-014`, `SOL-COMP-015` |
| `SOL-COMP-014` | `ARCH-ELEM-004` | Executes daily overdue/override-expiry sweep plus `EngagementHealth` refresh (`100`-row chunks), weekly Monday `HealthSnapshot` insert (`BR-7`), and daily SHA-256 `AuditEvent` chain integrity check | `SOL-CONTRACT-001`, `SOL-CONTRACT-005`; reads/writes `SOL-DATA-004`, `SOL-DATA-008`, `SOL-DATA-009` | `ARCH-ELEM-006` (`SOL-CONTRACT-001`), `pg` | `SOL-CTRL-004`, `SOL-CTRL-005`; `QR-001`, `QR-003`; idempotent by `snapshotDate` uniqueness (`(engagementId, weekStartDate)`) | Engineering / PMO Lead; driven by `SOL-COMP-013` |
| `SOL-COMP-015` | `ARCH-ELEM-004` | Claims due `Notification` outbox rows (`FOR UPDATE SKIP LOCKED`), applies per-user `notificationPrefs` (never silencing approval alerts from in-app visibility), retries failed sends with backoff | `SOL-CONTRACT-005`, `SOL-CONTRACT-009`; reads/writes `SOL-DATA-008`, `SOL-DATA-001` | `SOL-COMP-016`, `pg` | Ensures delivery within `≤5m` (`REQ-016`); deduplicates daily reminders by `(userId, engagementId, eventType, reminderDate)` | PMO Lead; driven by `SOL-COMP-013` |
| `SOL-COMP-016` | `ARCH-ELEM-004` | Renders deep-linked HTML/text email and Teams Adaptive Card payloads (`PUBLIC_APP_ORIGIN`) without commercial SOW values (`ADR-004`) and calls SMTP/Graph or Teams Webhook | `SOL-CONTRACT-009`; zero DB writes | `nodemailer`, HTTPS client (`fetch`) | `SOL-INT-003`, `SOL-INT-004`; redacts secrets (`SMTP_AUTH_SECRET`, `TEAMS_NOTIFICATION_WEBHOOK_URL`); mockable transport port | Platform Lead; consumed by `SOL-COMP-015` |

#### 3.3.2 Directory And Module Construction

`apps/worker` mirrors clean platform/jobs/adapters separation and imports only pure domain functions from `packages/domain-kernel`.

```text
apps/worker/
  package.json
  tsconfig.json
  src/
    bootstrap/
    config/
    platform/
      clock/
      db/
      lease/
      logging/
    jobs/
      daily-sweep/
      weekly-health-snapshot/
      audit-chain-verify/
      notification-dispatch/
    adapters/
      smtp-graph-mailer/
      teams-webhook/
  tests/
    unit/
    integration/
```

Internal worker dependencies preserve unidirectional control flow:

| Internal Area / Module | Repository Placement | Responsibility | May Depend On | Must Not Depend On / Bypass |
|---|---|---|---|---|
| `bootstrap` and `config` | `apps/worker/src/bootstrap/` and `config/` | Env parsing (`2.4.1`), DI composition (`ClockProvider`, `NotificationTransport`), startup health heartbeat, `SIGTERM` drain | `platform`, `jobs`, `adapters` | Fastify HTTP application modules in `apps/api` |
| `platform` (`clock`, `db`, `lease`, `logging`) | `apps/worker/src/platform/` | `America/Chicago` calendar helper, `pg` pool (`DB_POOL_MAX=5`), PostgreSQL `job_lease` lock manager, Pino logger | `packages/domain-kernel`, `pg`, `pino` | Job implementations (`jobs/*`) |
| `jobs/*` | `apps/worker/src/jobs/` | Daily sweep (`daily-sweep`), Monday snapshots (`weekly-health-snapshot`), hash verify (`audit-chain-verify`), outbox pump (`notification-dispatch`) | `platform`, `packages/domain-kernel`, `packages/contracts` | Raw transport SDKs (`nodemailer`); must call `adapters/*` ports |
| `adapters/*` | `apps/worker/src/adapters/` | Outbound SMTP/Graph mail and Teams webhook delivery adapters | `platform/logging`, `packages/contracts` | Database pool or job scheduling state |

#### 3.3.3 Entry Point, Composition, Bootstrap, And Runtime Role

The worker runs as a dedicated Node.js process within the Azure App Service / WebJob runtime (`SOL-DEPLOY-002`), sharing the exact built artifact version as `ARCH-ELEM-003`.

| Concern | Exact Entry / Composition Locator | Container Construction Decision | Failure / Recovery Behavior | Governing IDs / Proof Seam |
|---|---|---|---|---|
| Entry and composition root | `apps/worker/src/bootstrap/worker.ts` (`runWorkerOnce`) and `apps/worker/src/bootstrap/main.ts` (`startWorkerLoop`) | Exposing `runWorkerOnce` allows Vitest and Testcontainers to verify every sweep and snapshot job directly | Unhandled top-level job error logs `jobRunId` and waits for next interval (does not spin-loop) | `SOL-DEC-012` |
| Startup and configuration validation | `apps/worker/src/config/env.ts` (`parseWorkerEnv`) invoked by `main.ts` | Validates `DATABASE_URL`, `APP_REFERENCE_TIMEZONE`, `NOTIFICATION_DELIVERY_MODE`, `SMTP_*`, and `TEAMS_NOTIFICATION_WEBHOOK_URL` | Exits code `1` on invalid config or unreachable database | `SOL-DEC-008` |
| Readiness, liveness, and shutdown | `apps/worker/src/bootstrap/worker.ts` (`registerShutdownHandlers`, heartbeat probe) | On `SIGTERM`, completes current `100`-engagement batch or notification item (`≤15s`), releases active lease, closes `pg` pool | Lease TTL (`10 min`) auto-recovers abandoned lock if container crashes | `SOL-CTRL-006`, `PAT-005` |
| Runtime role and concurrency | `apps/worker/src/platform/lease/jobLease.ts` (`acquireJobLease`, `scheduleLoop`) | Polls outbox every `60s`; triggers daily sweep once per `America/Chicago` calendar day (`00:05`) and weekly snapshots every Monday (`00:10`); single runner guaranteed via PostgreSQL `job_lease` | Concurrent second instance observes valid lease and skips no-op safely | `ADR-005`, `ARCH-DRV-006` |

#### 3.3.4 Inbound And Outbound Surface Construction

`ARCH-ELEM-004` exposes no public network ports; all triggers come from time/database outbox state and all outbound calls target PostgreSQL and Email/Teams.

| Surface / Family | Direction / Kind | Placement / Owning Component | Contract IDs | Validation / Trust / Policy Boundary | Result / Error / Acknowledgement Posture |
|---|---|---|---|---|---|
| Daily Sweep & Weekly Snapshot Timer (`America/Chicago`) | inbound; internal timer trigger | `apps/worker/src/jobs/daily-sweep/`, `weekly-health-snapshot/` (`SOL-COMP-013`, `SOL-COMP-014`) | `SOL-CONTRACT-005` | Verifies active `job_lease` lock and calendar run key (`runDate`) before executing | Updates `engagement_health`, appends `health_snapshot` (`BR-7`), records daily audit-chain verification status |
| Notification Outbox Poll (`60s` interval) | inbound; DB queue trigger | `apps/worker/src/jobs/notification-dispatch/` (`SOL-COMP-015`) | `SOL-CONTRACT-005` | Claims `PENDING` rows with `FOR UPDATE SKIP LOCKED` | Sets `emailSentAt` / `teamsSentAt` or schedules retry (`1m`, `5m`, `15m`, dead-letter after `5` attempts) |
| Email Dispatch (`SMTP` / Microsoft Graph) | outbound; TLS SMTP/HTTPS | `apps/worker/src/adapters/smtp-graph-mailer/` (`SOL-COMP-016`) | `SOL-CONTRACT-009`, `SOL-INT-003` | Uses Key Vault `SMTP_AUTH_SECRET`; strips SOW values (`ADR-004`) | Logs delivery message ID (`requestId`/`outboxId`); transient failure triggers retry |
| Teams Notification Dispatch (Webhook / Bot) | outbound; HTTPS POST | `apps/worker/src/adapters/teams-webhook/` (`SOL-COMP-016`) | `SOL-CONTRACT-009`, `SOL-INT-004` | TLS 1.2+; secret webhook URL from Key Vault; safe Markdown card links | `2xx` marks sent; `429`/`5xx` honors `Retry-After` or exponential backoff |

#### 3.3.5 State, Data, Transaction, And Concurrency Participation

`ARCH-ELEM-004` persists all job progress and outbox state in PostgreSQL so restarts or container replacements are lossless and idempotent.

| Concern | Local Ownership / Construction Decision | Authoritative IDs | Boundary / Failure Rule |
|---|---|---|---|
| Provided and consumed contracts | Consumes internal job/outbox state (`SOL-CONTRACT-005`) and produces Email/Teams payloads (`SOL-CONTRACT-009`) | `SOL-CONTRACT-005`, `SOL-CONTRACT-009` | Rejects dispatching outbox payloads missing valid deep link or recipient email |
| Transient / client / cached state | In-memory interval handle and active `AbortSignal` only | `PAT-005` | Zero persistent in-memory queues; restarts pick up unclaimed DB outbox rows |
| Data read/write and repository boundary | Bounded `100`-row transactions per chunk during daily sweeps and Monday snapshots | `SOL-DATA-004`, `SOL-DATA-008`, `SOL-DATA-009`, `SOL-DATA-011` | Chunking caps lock duration and preserves `≤500ms` interactive API writes (`QAS-002`) |
| Transaction / concurrency / idempotency | Unique keys on `(engagementId, weekStartDate)` for `HealthSnapshot`, `(jobName, calendarRunKey)` in `job_lease`, and daily reminder dedup key in `Notification` | `SOL-SCEN-007`, `SOL-SCEN-008`; `SOL-CTRL-006` | Re-running Monday `HealthSnapshot` job after partial crash inserts only missing engagements (`0` duplicates) |
| UI / experience realization | Links inside notifications resolve exact SPA deep links (`/engagements/{code}/approvals`, `/engagements/{code}/register#{itemCode}`) | `UX-IA-002` | Links stay consistent with React Router routes (`ARCH-ELEM-002`) |

#### 3.3.6 Security, Errors, Resilience, Observability, And Verification

Worker failures surface immediately to operational telemetry while protecting interactive governance workflows.

| Concern | Container Mechanism / Enforcement Point | Governing IDs | Failure / Observable Or Testable Seam | Status |
|---|---|---|---|---|
| Authentication / authorization / privacy | Credentials loaded strictly via Key Vault env refs (`2.4.1`); notification payloads strip commercial SOW amounts and free-text risk notes (`ADR-004`) | `ADR-004`, `NFR-001` | Unit test verifies generated email/Teams payload contains no `sowValue` | resolved |
| Error mapping / correlation | Each job tick mints a UUID `jobRunId` carried across Pino JSON logs and hash-chain verification records | `QAR-005` | Transient adapter error marks individual outbox item `RETRY_PENDING` without aborting batch | resolved |
| Timeout / retry / recovery / idempotency | `10s` outbound HTTP/SMTP timeout; exponential retry (`1m`, `5m`, `15m`, max `5`); PostgreSQL lease recovery (`10m` TTL) | `SOL-SCEN-008`, `PAT-005` | Integration test proves crash recovery and zero duplicate notifications | resolved |
| Logging / metrics / tracing / health / audit | Emits structured job summary metrics (`processedCount`, `failedCount`, `durationMs`, `auditChainStatus`); alerts operations if daily hash-chain verification detects a mismatch | `ADR-006`, `REQ-015`, `AC-059` | Chain-tamper integration test fails verify check and emits critical log alert | resolved |
| Verification seam | `Vitest` and `Testcontainers` PostgreSQL calling `runWorkerOnce` with deterministic `ClockProvider` and mock `NotificationTransport` | `QG-002`, `QG-003` | Proves Monday `00:00 America/Chicago` DST transitions and idempotency cleanly | resolved |

---

### 3.4 Developed Container - ARCH-ELEM-002

`ARCH-ELEM-002` (**Web Application SPA**, `apps/web`) is the accessible, responsive React + TypeScript + Fluent UI single-page application delivering Executive portfolio summary, group drill-downs, PM "My work", DM approvals, 6-tab engagement governance workspaces, workbook migration UI, audit trail, and PMO administration, operating cleanly standalone in browsers and embedded inside Microsoft Teams/SharePoint (`ARCH-ELEM-EXT02`).

- Container name and HLD parent: Web Application SPA (`ARCH-ELEM-002`)
- Runtime / selected technology and exact version baseline: React `18.3.x` + TypeScript `5.7.x` + Vite `6.0.x` + `@fluentui/react-components` `9.56.x` + React Router `6.28.x` + TanStack Query `5.62.x` + `@azure/msal-browser` `3.27.x` + `@azure/msal-react` `2.1.x` + `@microsoft/teams-js` `2.31.x` (`SOL-DEC-002`, `SOL-DEC-005`, `SOL-DEC-011`)
- Responsibilities owned: Entra ID OIDC PKCE login plus silent/popup Teams iframe auth, global shell (`UX-SHELL-001` through `UX-SHELL-004`), role-filtered navigation (`UX-IA-001`), `--dgp-*` light/dark theme tokens (`DESIGN.md`), instant client-side pure-kernel validation and RAG/classification preview (`ARCH-ELEM-006`), virtualized tables (over 50 rows), accessible shape+word+color badges (`UX-COMP-001`), optimistic concurrency (`If-Match`) UI handling, and browser-locale date/per-currency formatting (`NFR-004`)
- Explicit exclusions: Authoritative RBAC enforcement (API owns `404`/`403` enforcement), binary Excel parsing/macro handling (`ARCH-ELEM-003`), direct database access, and FX currency conversion (`SCP-010`)
- Primary collaborators: Authenticated Users (`ARCH-REL-010`), `ARCH-ELEM-006` (`ARCH-REL-011a`), `ARCH-ELEM-003` (`ARCH-REL-011`), `ARCH-ELEM-EXT01` (MSAL PKCE), `ARCH-ELEM-EXT02` (`ARCH-REL-006`, `ARCH-REL-018`)
- Governing `ADR-*`, `QAS-*`, `REFARCH-*`, and `PAT-*` identities: `REFARCH-001`, `PAT-002`, `ADR-001`, `ADR-003`, `ADR-006`, `QAS-001`, `QAS-002`, `UX-LAYOUT-001` through `UX-LAYOUT-004`, `UX-IA-001` through `UX-IA-004`, `UX-COMP-001` through `UX-COMP-007`

#### 3.4.1 Internal Component Architecture

The component diagram below opens `ARCH-ELEM-002` into its five UI/platform modules interacting with `@dgp/domain-kernel` (`SOL-CONTRACT-001`) and `/api/v1` (`SOL-CONTRACT-002`).

```mermaid
C4Component
  Container_Boundary(spa_boundary, "ARCH-ELEM-002 Web Application SPA") {
    Component(spa_auth, "SOL-COMP-017", "MSAL + Teams Host Adapter", "Manages Entra ID PKCE login, silent token refresh, and Teams iframe context")
    Component(spa_client, "SOL-COMP-018", "TanStack Query + Typed Fetch", "Calls /api/v1 with Bearer JWT, ETag/If-Match, Idempotency-Key, and error mapping")
    Component(spa_shell, "SOL-COMP-019", "AppShell, Router & ScopeGuard", "Implements global-shell.html chrome, role nav, skip link, View-as banner, deep links")
    Component(spa_exec, "SOL-COMP-020", "Executive, Group & Worklist Views", "Renders KPI filter tiles, worst-first virtualized tables, My Work, and Approvals queue")
    Component(spa_workspace, "SOL-COMP-021", "Workspace, Import & Admin Views", "Renders 6-tab engagement workspace, one-click checklist, Register, Import, Audit, Settings")
    Rel(spa_shell, spa_auth, "SOL-CONTRACT-003 obtains session identity and token")
    Rel(spa_exec, spa_client, "SOL-CONTRACT-002 fetches materialized read models")
    Rel(spa_workspace, spa_client, "SOL-CONTRACT-002 submits mutations with ETag & Idempotency-Key")
    Rel(spa_shell, spa_exec, "SOL-CONTRACT-002 routes portfolio/work views")
    Rel(spa_shell, spa_workspace, "SOL-CONTRACT-002 routes engagement/admin views")
  }
```

##### 3.4.1.1 Component Diagram Explanation

`SOL-COMP-019` mounts the persistent Fluent UI v9 theme and `global-shell.html` chrome (`UX-SHELL-001` through `UX-SHELL-004`) inside an authenticated MSAL and Teams boundary (`SOL-COMP-017`). Feature screens split cleanly between portfolio/worklist read views (`SOL-COMP-020`) and transactional authoring workspaces (`SOL-COMP-021`), all communicating with `ARCH-ELEM-003` strictly through `SOL-COMP-018` so every mutation carries `Authorization`, `If-Match` (when editing ETag entities), and `Idempotency-Key` (on state-transition commands) and attaches normalized error banners or `412` conflict refresh prompts uniformly. Importing `ARCH-ELEM-006` (`packages/domain-kernel` via `SOL-CONTRACT-001`) locally ensures date planners, classification previews, and Zod form error strings never drift from API behavior (`PAT-002`). No UI framework or design-system ambiguities remain.

| Component ID | Parent HLD Container | Stable Responsibility | Owned Contracts / State / Data Access | Dependencies | Security / Reliability / Test Seam | Owner / Consumers |
|---|---|---|---|---|---|---|
| `SOL-COMP-017` | `ARCH-ELEM-002` | Initializes MSAL PKCE from `/api/v1/auth/client-config`, acquires API Bearer tokens, detects Microsoft Teams tab iframe (`@microsoft/teams-js`), and uses popup auth fallback when iframe rules inhibit silent SSO | `SOL-CONTRACT-003`; client in-memory/sessionStorage MSAL state | `@azure/msal-react`, `@microsoft/teams-js` | `SOL-CTRL-001`; zero client secrets; mock `AuthProvider` context for `QA-TOOL-002` RTL tests | Frontend / Security Lead; wraps `SOL-COMP-019` |
| `SOL-COMP-018` | `ARCH-ELEM-002` | Typed `/api/v1` HTTP wrapper attaching `Bearer` JWT, generating `Idempotency-Key`, tracking resource `ETag`/`If-Match`, refreshing TanStack Query caches, and parsing `api.md` errors (`400`/`401`/`403`/`404`/`409`/`412`) | `SOL-CONTRACT-002`, `SOL-CONTRACT-006`, `SOL-CONTRACT-007`; TanStack Query cache | `packages/contracts`, `SOL-COMP-017` | Preserves `X-Request-Id` on error banners; intercepts `412` conflict for merge/reload prompt | Frontend Lead; consumed by `SOL-COMP-019`, `SOL-COMP-020`, `SOL-COMP-021` |
| `SOL-COMP-019` | `ARCH-ELEM-002` | Implements sticky `56px` shell, skip-link, role-filtered nav (`UX-IA-001`), PMO `"View as"` impersonation strip, header freshness pill, light/dark token toggle, deep-link breadcrumbs (`UX-IA-002`), and route guards | Realizes `UX-SHELL-001` through `UX-SHELL-004`; `DESIGN.md` tokens; reads `/api/v1/me` | `ARCH-ELEM-006` (`SOL-CONTRACT-001`), `SOL-COMP-017`, `SOL-COMP-018` | Keyboard and screen-reader tested (`QA-TOOL-006` Axe + Tab checks); client guards complement server `404`/`403` | UX / Frontend Lead; hosts `SOL-COMP-020`, `SOL-COMP-021` |
| `SOL-COMP-020` | `ARCH-ELEM-002` | Implements Executive summary (service-line segmented toggle, KPI filter tiles, removable chips, worst-first virtualized table, collapsed Green groups), Group drill-down page, PM "My work", and DM Approvals queue | Realizes `UX-LAYOUT-002`, `UX-LAYOUT-003`, `UX-COMP-001` through `UX-COMP-004`; reads `SOL-CONTRACT-002` | `ARCH-ELEM-006` (`SOL-CONTRACT-001`), `SOL-COMP-018` | Never displays SOW-end KPIs (`FR-053`); Playwright responsive and visual checks at `1440px`, `768px`, `360px` (`QA-TOOL-004`, `QA-TOOL-005`) | UX / Frontend Lead; top-level routes |
| `SOL-COMP-021` | `ARCH-ELEM-002` | Implements 6-tab Engagement Workspace (`Summary`, `Checklist` with `LifecycleStepper` and one-click `Yes`/`No`/`N/A`/`Later` plus inline deviations, `Scope & changes`, `Register`, `Status & metrics`, `Audit`), Data Import preview/apply wizard, global Audit, and PMO Settings | Realizes `UX-LAYOUT-004`, `UX-COMP-005`, `UX-COMP-006`; consumes `SOL-CONTRACT-001`, `SOL-CONTRACT-002`, `SOL-CONTRACT-006`, `SOL-CONTRACT-007` | `ARCH-ELEM-006` (`SOL-CONTRACT-001`), `SOL-COMP-018` | Zero browser console logging of SOW amounts (`NFR-001`); form error summaries (`QA-TOOL-002`, `QA-TOOL-006`) | Frontend Lead; engagement/admin routes |

#### 3.4.2 Directory And Module Construction

`apps/web` separates platform infrastructure (`auth`, `api-client`, `teams-host`, `theme`, `query`), reusable `DESIGN.md` primitives (`shared-ui/*`), and route features mapped cleanly from Section `2.3`.

```text
apps/web/
  package.json
  tsconfig.json
  index.html
  src/
    app/
    platform/
      auth/
      api-client/
      teams-host/
      theme/
      telemetry/
      query/
    shared-ui/
      shell/
      rag/
      kpi/
      stepper/
      tables/
      modals/
    features/
      executive-summary/
      group-drilldown/
      my-work/
      approvals/
      engagements/
      engagement-workspace/
      audit-trail/
      data-import/
      settings/
  tests/
    components/
    hooks/
```

SPA dependency rules prevent feature cross-coupling:

| Internal Area / Module | Repository Placement | Responsibility | May Depend On | Must Not Depend On / Bypass |
|---|---|---|---|---|
| `app` and `platform` | `apps/web/src/app/` and `platform/` | Router tree, MSAL and Teams boot, Fluent UI v9 theme mapped to `--dgp-*` CSS vars, TanStack Query client, typed fetch client | `packages/domain-kernel`, `packages/contracts`, `shared-ui/shell` | Feature-specific view internals |
| `shared-ui` | `apps/web/src/shared-ui/` | Reusable primitives: `AppShell`, `RagBadge` (shape+word+color), `KpiFilterTile`, `HealthStackedBar`, `LifecycleStepper`, `VirtualizedDataTable`, `AccessibleDialog` | `platform/theme`, `packages/domain-kernel`, `@fluentui/react-components` | Direct API endpoints (`api-client`) or route-specific business assumptions |
| `features/*` | `apps/web/src/features/` | Lazy-loaded page routes implementing `US1`–`US12` inside `UX-SHELL-004` `main#main-content` canvas | `platform`, `shared-ui`, `packages/domain-kernel`, `packages/contracts` | Sibling feature internals (cross-screen navigation goes through URL routes/breadcrumbs) |

#### 3.4.3 Entry Point, Composition, Bootstrap, And Runtime Role

Vite builds `apps/web` into static ES modules served by `ARCH-ELEM-003` with non-blocking initialization of Teams host context and Entra client config.

| Concern | Exact Entry / Composition Locator | Container Construction Decision | Failure / Recovery Behavior | Governing IDs / Proof Seam |
|---|---|---|---|---|
| Entry and composition root | `apps/web/src/main.tsx` and `apps/web/src/app/AppRoot.tsx` (`AppRoot`) | Wraps React root with `FluentProvider` (bound to `--dgp-*` light/dark theme), `MsalProvider`, `QueryClientProvider`, and `RouterProvider` | Uncaught render errors hit top-level accessible `ErrorBoundary` offering reload | `SOL-DEC-011`, `DESIGN.md` |
| Startup and configuration validation | `apps/web/src/platform/auth/bootstrapAuth.ts` (`bootstrapAuthSession`) | Fetches `/api/v1/auth/client-config` and optionally runs `microsoftTeams.app.initialize()` (`1500ms` timeout); Teams SDK detection switches compact padding mode (`UX-LAYOUT-001`) and popup auth automatically | If Teams SDK times out (normal browser), seamlessly continues in standard web mode; missing `/auth/client-config` displays actionable recovery screen | `ADR-003`, `NFR-005` |
| Readiness, liveness, and shutdown | `apps/web/src/app/RoleLandingRedirect.tsx` (`RoleLandingRedirect`) | Initial `/me` profile fetch drives role-based landing redirect (`Executive summary` for Exec/AM/DM/PMO, `My work` for PM) (`UX-IA-001`); loading skeletons display during boot | `401` redirects to SSO login; `403`/`404` renders safe permission/not-found banner with back navigation | `UX-IA-004`, `FLOW-001` |
| Runtime role and concurrency | `apps/web/src/platform/query/queryClient.ts` and `apps/web/src/shared-ui/tables/VirtualizedDataTable.tsx` | Browser React 18 SPA virtualizing tables above `50` rows and tracking `ETag` per editable record via React Hook Form dirty tracking plus `If-Match` headers | `412 PRECONDITION_FAILED` prompts user with "Reload latest record" button preserving unsaved draft text cleanly | `UX-LAYOUT-003`, `REQ-018` |

#### 3.4.4 Inbound And Outbound Surface Construction

All user routes mirror `ux-spec.md` §2 and `DESIGN.md` deep links cleanly.

| Surface / Family | Direction / Kind | Placement / Owning Component | Contract IDs | Validation / Trust / Policy Boundary | Result / Error / Acknowledgement Posture |
|---|---|---|---|---|---|
| Portfolio & Operational Routes (`/`, `/groups/:by/:key`, `/my-work`, `/approvals`, `/engagements`) | inbound; UI Route | `apps/web/src/features/*` (`SOL-COMP-020`) | `UX-IA-001`, `UX-IA-002`, `SOL-CONTRACT-002` | Nav links filtered by `/me` effective role scope (`View as` respected); `Data import` hidden when disabled (`FR-103`) | Renders KPI band and worst-first table; read-only phone view `≥360px` without horizontal scroll |
| Engagement Deep-Link Workspace (`/engagements/:code/:tab?/:slot?` + `#controlId` / `#itemCode`) | inbound; UI Route | `apps/web/src/features/engagement-workspace/` (`SOL-COMP-021`) | `UX-IA-002`, `SOL-CONTRACT-001`, `SOL-CONTRACT-002` | Auto-scrolls and focuses highlighted target control/register item; enforces phone read-only banner below `768px` on complex editors | Immediate one-click checklist answer persistence, optimistic preview, and live region feedback |
| Governance Admin Routes (`/audit`, `/import`, `/settings`) | inbound; UI Route | `apps/web/src/features/audit-trail/`, `data-import/`, `settings/` (`SOL-COMP-021`) | `SOL-CONTRACT-002`, `SOL-CONTRACT-006`, `SOL-CONTRACT-007` | Routes guard Exec read-only on Settings (`AC-066`) and PMO-only access to `/import` and `/settings` writes | File uploader restricts `.xlsx`/`.xlsm` `≤25 MB` before upload (`QR-004`) |
| Governance API Client (`/api/v1/*`) | outbound; HTTPS JSON / Multipart | `apps/web/src/platform/api-client/` (`SOL-COMP-018`) | `SOL-CONTRACT-002`, `SOL-CONTRACT-006`, `SOL-CONTRACT-007` | Attaches Bearer JWT, `X-View-As-User-Id` (when impersonating), and `If-Match` / `Idempotency-Key` | Normalizes errors to toast (`role="alert"`) and field errors |
| Microsoft Entra ID PKCE & Teams Host SDK + SharePoint Links | outbound; OIDC / URL Navigation | `apps/web/src/platform/auth/`, `teams-host/` (`SOL-COMP-017`) | `SOL-CONTRACT-003`, `ARCH-REL-018` | Only `https://` SharePoint/OneDrive URLs rendered as `target="_blank" rel="noopener noreferrer"` evidence links | Zero document binary downloads through platform (`NFR-001`) |

#### 3.4.5 State, Data, Transaction, And Concurrency Participation

`ARCH-ELEM-002` strictly separates remote server state (`TanStack Query`), ephemeral URL/filter state (React Router search params), and theme preference (`localStorage`).

| Concern | Local Ownership / Construction Decision | Authoritative IDs | Boundary / Failure Rule |
|---|---|---|---|
| Provided and consumed contracts | Consumes `/api/v1` JSON (`SOL-CONTRACT-002`), multipart upload (`SOL-CONTRACT-006`), export downloads (`SOL-CONTRACT-007`), and `@dgp/domain-kernel` schemas (`SOL-CONTRACT-001`) | `SOL-CONTRACT-001`, `SOL-CONTRACT-002` | Client treats API response as authoritative on any conflict with local preview |
| Transient / client / cached state | TanStack Query holds server caches keyed cleanly including active `View-As` user ID; URL query params store service-line toggle (`Data`), group-by selector, and KPI filter chips; `localStorage` stores non-sensitive `dgp-theme` (`light`/`dark`) only | `UX-IA-001`, `UX-COMP-002`, `UX-COMP-003` | Clearing or switching PMO `"View as"` calls `queryClient.clear()` immediately so prior actor data never flashes |
| Data read/write and repository boundary | Zero local IndexedDB/database persistence of business records; reads/writes strictly through `/api/v1` | `NFR-001` | Prevents stale offline SOW or customer records persisting on shared devices |
| Transaction / concurrency / idempotency | Stores per-entity `etag` alongside TanStack Query records; sends `If-Match` on `PATCH`; disables submit buttons while inflight and generates stable UUID `Idempotency-Key` per dialog submit action | `SOL-DEC-009`, `REQ-018` | Rapid double-clicks reuse same `Idempotency-Key` so server executes once |
| UI / experience realization | Consumes every token, shell region, badge, KPI tile, stepper, and modal contract directly from `stages/design/ui-design/DESIGN.md` and `global-shell.html` | `UX-LAYOUT-001`–`004`, `UX-COMP-001`–`007`, `UX-SHELL-001`–`004` | Shape+word+color badges enforced everywhere (`●` Green, `▲` Amber, `◆` Red) |

#### 3.4.6 Security, Errors, Resilience, Observability, And Verification

Frontend controls guarantee accessibility, privacy hygiene, and resilience across corporate browser environments and Microsoft Teams.

| Concern | Container Mechanism / Enforcement Point | Governing IDs | Failure / Observable Or Testable Seam | Status |
|---|---|---|---|---|
| Authentication / authorization / privacy | MSAL tokens kept out of URL fragments and non-session storage; `X-View-As-User-Id` reset on sign-out; zero console logs of customer SOW values/PII (`NFR-001`); `https://` protocol enforced before rendering evidence links | `ADR-003`, `NFR-001`, `UX-SHELL-001` | Security and privacy check inspects Playwright console output for leaks | resolved |
| Error mapping / correlation | Top form error summary links directly to invalid input IDs (`ux-spec.md` §10); API failure toast shows human message and `requestId` copy affordance (`aria-live="assertive"`) | `UX-IA-004`, `SOL-DEC-011` | `QA-TOOL-002` RTL assertions verify identical Zod field messages on invalid form submit | resolved |
| Timeout / retry / recovery / idempotency | TanStack Query retries transient network `5xx` GETs up to `2x`; never auto-retries non-idempotent POST/PATCH without `Idempotency-Key`; offline/timeout banner lets user retry | `SOL-DEC-009`, `UX-IA-004` | E2E `412` concurrency conflict test verifies clean reload recovery | resolved |
| Logging / metrics / tracing / health / audit | Client sends unique `X-Request-Id` per action; optional scrubbed client UI error beacon sends route and anonymized error code (no PII/commercial fields) | `QAR-005`, `NFR-001` | Verified zero PII/SOW keys in telemetry beacon payload | resolved |
| Verification seam | `Vitest` plus `React Testing Library` (`QA-TOOL-002`), `Playwright` Chromium/WebKit/Edge and Teams viewport (`QA-TOOL-004`, `QA-TOOL-005`), and `@axe-core/playwright` plus manual keyboard/non-color checklist (`QA-TOOL-006`) | `QG-001`, `QG-002`, `QG-004` | Zero critical/serious Axe violations and responsive parity at `1440px`, `768px`, `360px` | resolved |

---

## 4.0 Managed, Opaque, And External Boundary Construction

Every non-developed HLD container (`ARCH-ELEM-005`, `ARCH-ELEM-SYS01`) and external dependency (`ARCH-ELEM-EXT01` through `ARCH-ELEM-EXT04`) is governed strictly via typed client adapters, boundary contracts, and integration bindings without inventing provider internals.

| HLD Container / External Boundary | Classification | Consuming SOL Components | Contract / Integration IDs | Selected Access / Trust / Configuration | Failure / Recovery / Observability | Internal Authority Reference |
|---|---|---|---|---|---|---|
| `ARCH-ELEM-005` (`PostgreSQL Flexible Server`) | managed-opaque | `SOL-COMP-006`, `SOL-COMP-007`, `SOL-COMP-008`, `SOL-COMP-009`, `SOL-COMP-010`, `SOL-COMP-011`, `SOL-COMP-012`, `SOL-COMP-013`, `SOL-COMP-014`, `SOL-COMP-015` | `SOL-CONTRACT-008`; `SOL-INT-002` | `pg` `8.13.x` TLS (`sslmode=require`), Key Vault `DATABASE_URL`, bounded connection pools (`DB_POOL_MAX`), least-privilege app role denying `UPDATE`/`DELETE` on 9 append-only tables | `1s` readiness check `/readyz`, `5s` connect timeout, tx rollback on fault, bounded `100`-row batch sweeps, slow query metrics via PostgreSQL and Pino duration | `stages/design/data-architecture/data-architecture.md` (`02.06` owns physical DDL, triggers, indexes, partitions, backup/restore) |
| `ARCH-ELEM-SYS01` (`Azure App Service`) | managed-opaque | Hosts `ARCH-ELEM-002`, `ARCH-ELEM-003`, `ARCH-ELEM-004` | `SOL-DEPLOY-001`, `SOL-DEPLOY-002` | Azure App Service Linux (Node `22.12 LTS`), Azure Key Vault MSI secret references, TLS 1.2+ edge termination, Azure Monitor log ingestion | Health probe restarts unhealthy `/readyz` instances; zero local persistent disk dependency; multi-worker safe via `job_lease` | Microsoft Azure platform authority; IaC in `infra/bicep/` |
| `ARCH-ELEM-EXT01` (`Microsoft Entra ID`) | external | `SOL-COMP-006`, `SOL-COMP-017` | `SOL-CONTRACT-003`; `SOL-INT-001` | OIDC Authorization Code and PKCE (`@azure/msal-browser`), server-side RS256 JWKS verification (`jose`), configured via `ENTRA_TENANT_ID`, `ENTRA_API_CLIENT_ID`, `ENTRA_SPA_CLIENT_ID` | `5s` JWKS fetch timeout, in-memory `15m` JWKS cache and `kid` refresh fallback; expired/bad tokens rejected HTTP `401` | Corporate Microsoft Entra ID tenant authority |
| `ARCH-ELEM-EXT02` (`Microsoft Teams & SharePoint Online`) | external | `SOL-COMP-008`, `SOL-COMP-017`, `SOL-COMP-019`, `SOL-COMP-021` | `SOL-CONTRACT-002`, `SOL-CONTRACT-003`; `SOL-INT-005` | CSP `frame-ancestors` configured via `TEAMS_FRAME_ANCESTORS`, `@microsoft/teams-js` context detection, `https://` hyperlink-only SharePoint/OneDrive URLs | Non-Teams browsers ignore SDK init timeout cleanly; non-HTTPS evidence links rejected `400 VALIDATION_FAILED`; no binary document storage | Microsoft 365 tenant and customer SharePoint governance |
| `ARCH-ELEM-EXT03` (`Corporate Mail & Teams Channel`) | external | `SOL-COMP-015`, `SOL-COMP-016` | `SOL-CONTRACT-009`; `SOL-INT-003`, `SOL-INT-004` | `nodemailer` SMTP (`SMTP_HOST`, `SMTP_PORT`, `SMTP_AUTH_SECRET`) / Graph and HTTPS Teams webhook (`TEAMS_NOTIFICATION_WEBHOOK_URL`), Key Vault credentials | `10s` send timeout, PostgreSQL outbox exponential retries (`1m`, `5m`, `15m`, max `5`), redacted delivery logs | Corporate Exchange/M365 Messaging operations |
| `ARCH-ELEM-EXT04` (`2026 Delivery Dashboard Workbook`) | external | `SOL-COMP-012` | `SOL-CONTRACT-006`; `SOL-INT-006` | Browser multipart upload of `.xlsx`/`.xlsm` strictly `≤25 MB` (`WORKBOOK_IMPORT_MAX_BYTES`), PMO Admin only, cut-over disabled via `FR-103` | Zip pre-scan rejects over `50 MB` decompressed XML; ignores `vbaProject.bin` macros; invalid rows surface as `dataQualityFlags` without crashing import | PMO legacy Excel migration artifact (retired within 30 days post go-live, `SC-004`) |

## 5.0 Cross-Container Execution

This section is the single authority for ordered runtime execution across `ARCH-ELEM-002`, `ARCH-ELEM-003`, `ARCH-ELEM-004`, `ARCH-ELEM-006`, `ARCH-ELEM-005`, and external boundaries. Container sections above reference these scenario IDs directly.

### 5.1 Runtime And State Scenarios

The eight scenarios below cover authentication/impersonation, interactive checklist writes, gate approvals, portfolio reads, baseline CR locks, workbook import, worker sweeps, and weekly notification/snapshot execution.

| Scenario ID | Use Case IDs | Trigger / Preconditions | Participants And Ordered Interaction | State / Transaction Boundary | Authorization / Validation | Alternate / Failure / Retry / Recovery | Result / Events | Observability | Governing IDs |
|---|---|---|---|---|---|---|---|---|---|
| `SOL-SCEN-001` | `REQ-001`, `REQ-015` | User opens SPA (browser or Teams tab); Entra tenant configured | 1. `SOL-COMP-017` reads `/api/v1/auth/client-config`, initializes Teams context (`if embedded`), completes MSAL PKCE with `ARCH-ELEM-EXT01` (popup fallback in iframe). 2. `SOL-COMP-018` calls `GET /api/v1/me` (plus `X-View-As-User-Id` if PMO impersonating). 3. `SOL-COMP-006` validates JWT via JWKS cache, loads `User` and `RoleAssignment`. 4. `SOL-COMP-007` returns effective role scopes; `SOL-COMP-019` routes user to Executive Summary or My Work. | Read-only transaction resolving `User`, active assignments, and optional impersonation target | Rejects missing/bad token (`401`), deactivated `User` (`403`), or non-PMO `X-View-As-User-Id` (`403`) | Brief JWKS fetch failure falls back to cached keys up to `kid` validity; Teams silent-auth failure launches popup cleanly | User session initialized with server-authoritative scope banner | Pino auth log records `requestId`, `userId`, impersonation start event; zero tokens logged | `QAS-003`, `ADR-003`, `NFR-005` |
| `SOL-SCEN-002` | `REQ-004`, `REQ-005`, `REQ-007`, `REQ-018` | Assigned PM opens phase checklist and clicks `Yes`/`No`/`N/A`/`Later` on a control (`QAS-002`) | 1. `SOL-COMP-021` validates answer and deviation/justification inputs locally via `SOL-COMP-004` (`ARCH-ELEM-006`) and dispatches `PUT /api/v1/engagements/{code}/phases/{slot}/controls/{controlId}`. 2. `SOL-COMP-006` and `SOL-COMP-007` confirm PM holds edit scope. 3. `SOL-COMP-009` starts ACID tx in `ARCH-ELEM-005`, locks/upserts target `ControlResponse` and optional `Deviation` (`AC-068` non-colliding across distinct controls). 4. `SOL-COMP-010` loads engagement input snapshot, invokes `SOL-COMP-001` (`ARCH-ELEM-006`), updates `EngagementHealth`. 5. `SOL-COMP-011` inserts hash-chained `AuditEvent` and commits. | Single engagement ACID transaction (`pg` `READ COMMITTED` plus row lock on `(phaseInstanceId, controlId)`) | Out-of-scope engagement ID returns `404`; invalid non-HTTPS evidence or `N/A` on ineligible critical control returns `400 VALIDATION_FAILED` | On DB error, entire tx rolls back leaving prior health and audit untouched; SPA preserves typed justification on error toast | Updated `ControlResponse`, refreshed `EngagementHealth`, immutable `AuditEvent` (`≤500ms` p95) | API log records `requestId`, duration; SPA updates KPI/badge state immediately | `QAS-002`, `PAT-001`, `PAT-002`, `PAT-004` |
| `SOL-SCEN-003` | `REQ-005`, `REQ-006`, `REQ-016` | PM submits completed phase and DM decides Approve or Reject (`BR-2.5`–`BR-2.7`) | 1. PM clicks Submit with generated `Idempotency-Key` in `POST .../submit`. 2. `SOL-COMP-009` checks `Idempotency-Key`, verifies completeness/exceptions via `SOL-COMP-003`, sets phase `SUBMITTED`, records `AuditEvent` plus DM `Notification` outbox via `SOL-COMP-011`. 3. DM opens Approvals (`SOL-COMP-020`), reviews, clicks Approve (`Idempotency-Key` and `If-Match`) in `POST .../approve`. 4. `SOL-COMP-009` inserts immutable `ApprovalRecord` and `PhaseSnapshot` (`BR-2.6`), unlocks next phase or sets recurring review schedule, refreshes `SOL-COMP-010`, writes `AuditEvent` and PM `Notification`. | Atomic single transaction enclosing idempotency key record, state transition, immutable `ApprovalRecord`/`PhaseSnapshot`, `EngagementHealth`, `AuditEvent`, and `Notification` | Submit fails `409 ILLEGAL_STATE_TRANSITION` if critical `No` lacks approved exception; only assigned DM (or PMO reassigned approver) can decide (`403`) | Double-click with same `Idempotency-Key` replays identical HTTP `200` without duplicating `ApprovalRecord` or `Notification`; payload mismatch returns `409` | Phase `APPROVED` (or `CHANGES_REQUIRED`), immutable `PhaseSnapshot`, outbox notification queued for `≤5m` dispatch | Full lineage in `AuditEvent` (`actor`, `impersonator`, `requestId`); approval bell count decrements | `PAT-004`, `PAT-005`, `QR-002`, `SC-006` |
| `SOL-SCEN-004` | `REQ-012`, `REQ-013`, `QAR-001` | Executive / AM / DM loads Executive Summary or Group page (`QAS-001`) across 1,000 active engagements and 200 concurrent users | 1. `SOL-COMP-020` requests `GET /api/v1/summary?serviceLine=data&groupBy=customer`. 2. `SOL-COMP-006` and `SOL-COMP-007` bind SQL scope predicate (DM book / AM customer / Exec optional service line). 3. `SOL-COMP-010` executes indexed SQL query over `engagement`, materialized `engagement_health`, and `summary_group_mapping` returning KPI counts, per-currency SOW sums (`never FX-converted`), and `BR-4.11` worst-first groups. 4. `SOL-COMP-020` renders KPI band, collapsed Green groups, and virtualized drill-down tables. | Single read-only indexed SQL query; zero per-request RAG rule recomputation | Server applies scope predicate before aggregation; zero SOW-end-date tiles or highlights emitted (`FR-053`) | Query timeout (`5s`) returns clean `503` retryable banner; SPA displays loading skeletons without page shift | Portfolio KPIs and grouped rows returned and rendered `≤2s` p95 (`QAS-001`) | Logged duration telemetry verifies p95 SLA compliance | `QAS-001`, `PAT-001`, `ADR-002`, `ADR-006` |
| `SOL-SCEN-005` | `REQ-009`, `REQ-018` | Engagement baseline is locked (`BASELINE_LOCKED = true`); PM raises Change Request and DM approves | 1. Direct `PATCH /engagements/{code}` attempt on baseline fields is refused `409 ILLEGAL_STATE_TRANSITION` by `SOL-COMP-009`. 2. PM submits CR (`POST .../change-requests`). 3. DM approves CR with `If-Match` `ETag` and `Idempotency-Key`; `SOL-COMP-009` updates `Baseline` (`reason + CR id`), refreshes `EngagementHealth` (`SOL-COMP-010`), appends `AuditEvent` and `Notification` (`SOL-COMP-011`). | Atomic tx covering baseline revision, CR transition, idempotency row, `EngagementHealth`, and `AuditEvent` | Non-DM approval denied `403`; stale `ETag` rejected `412 PRECONDITION_FAILED` | On `412`, SPA fetches latest CR state and warns DM of concurrent edit | Baseline revised solely via approved CR; unapproved CR count updates RAG immediately | Before/after baseline diff captured in `AuditEvent` | `QR-002`, `PAT-005`, `REQ-009`, `REQ-018` |
| `SOL-SCEN-006` | `REQ-014`, `ARCH-DRV-005` | PMO Admin uploads `.xlsx`/`.xlsm` workbook while `workbookImportEnabled = true` (`FR-103`) | 1. `SOL-COMP-021` posts multipart upload (`≤25 MB`) to `POST /api/v1/admin/imports/preview`. 2. `SOL-COMP-012` checks zip decompressed size (`≤50 MB`), ignores VBA macros, reads raw cell numbers/cached formulas (`exceljs`/`yauzl`), runs `SOL-COMP-004`/`003` tab selection, alias normalization, and date validation, persists `PREVIEWED` `ImportBatch`, returns full diff, counts, and pending users. 3. PMO Admin inspects and calls `POST .../apply` with `Idempotency-Key`. 4. `SOL-COMP-012` atomically merges non-corrected fields (skipping `fieldCorrections` and `MANUAL` types), initializes mid-flight `BR-2.3` lifecycles, recalculates `SOL-COMP-010`, appends `AuditEvent`s, sets batch `APPLIED`. | Preview is read-only plus 1 `ImportBatch` insert; Apply runs in atomic tx ensuring all-or-nothing 159-row commit | Non-PMO denied `403`; disabled import flag returns `409`; corrupt/oversized zip rejected `400 VALIDATION_FAILED` | Re-importing identical file computes `0` diffs so apply commits `0` updates; retry of apply replays `Idempotency-Key` | Exact `import-spec.md` §8 counts, preserved `fieldCorrections`, immutable `ImportBatch` | Preview/apply counts logged cleanly without SOW amount leakage (`QA-TOOL-009`) | `ADR-004`, `PAT-005`, `QR-004`, `SC-007` |
| `SOL-SCEN-007` | `REQ-007`, `REQ-008`, `REQ-015`, `REQ-016` | Daily `00:05 America/Chicago` or Monday `00:10 America/Chicago` tick fires in `ARCH-ELEM-004` | 1. `SOL-COMP-013` checks calendar run key and acquires `job_lease` lock in `ARCH-ELEM-005`. 2. `SOL-COMP-014` iterates active engagements in `100`-row chunks: checks overdue milestones/actions/reviews, expires time-boxed RAG overrides (`BR-8`), runs `SOL-COMP-001`, updates `engagement_health`, writes daily reminder `Notification` outbox rows (deduplicated per day/event). 3. On Mondays, inserts immutable `HealthSnapshot` (`BR-7`). 4. Verifies SHA-256 `AuditEvent` chain continuity across history. | Independent `100`-row tx chunks per sweep batch and unique constraints (`(engagementId, weekStartDate)` and reminder dedup keys) | Evaluates "Today" strictly in `APP_REFERENCE_TIMEZONE` (`America/Chicago`) via `ClockProvider` (`SOL-DEC-008`) | If worker restarts mid-sweep or second instance runs, `job_lease` and unique snapshot keys make re-execution idempotent without duplicate alerts/snapshots | Fresh daily RAG, expired overrides cleared, weekly trend updated, chain status verified | Structured job metrics (`durationMs`, `processedCount`, `chainStatus`) emitted to operations | `ADR-005`, `ADR-006`, `PAT-004`, `PAT-005` |
| `SOL-SCEN-008` | `REQ-016` | `SOL-COMP-015` 60s poll finds `PENDING` rows in `Notification` outbox | 1. `SOL-COMP-015` locks `PENDING` batch (`FOR UPDATE SKIP LOCKED`), reads user `notificationPrefs` and global channel flags (`OPEN-REQ-001` default Email + Teams). 2. Skips external send if user muted that optional event type (never silencing in-app approval notifications). 3. `SOL-COMP-016` builds redacted deep-linked message and calls `ARCH-ELEM-EXT03` (SMTP/Graph + Teams webhook). 4. Updates `emailSentAt` / `teamsSentAt`. | Per-notification outbox state update transaction (`PENDING` to `SENT` or `RETRY_PENDING`) | Excludes sensitive SOW numeric amounts and confidential commercial text from external email/Teams payloads (`ADR-004`) | Network `5xx`/`429` increments `attemptCount`, schedules `1m`/`5m`/`15m` backoff, dead-letters after 5 failures with alert | Deep-linked notification delivered within `≤5m` (`REQ-016`, `AC-061`) | Outbox lag and failure counter telemetry alerts ops if dispatch latency approaches `5m` | `ADR-004`, `ARCH-DRV-006`, `SOL-DEC-010` |

## 6.0 Contracts And Integration Construction

Contract semantics (`6.1`) and physical integration bindings (`6.2`) are separated cleanly below so interface versioning, payloads, validation, security, and operational resilience each have one unambiguous owner.

### 6.1 Contract Catalog

Every internal package boundary, HTTP REST contract, file ingestion/export format, persistence seam, and outbound notification payload is specified below.

| Contract ID | Kind / Exact Version | Producer / Owner | Consumers | Exact Governed Schema / Contract Locator | Required Envelope / Fields / Validation | Compatibility / Evolution | Authentication / Authorization | Error / Idempotency / Pagination / Ordering Semantics | Governing IDs |
|---|---|---|---|---|---|---|---|---|---|
| `SOL-CONTRACT-001` | shared-type / `v1.0.0` (TypeScript Pure API) | `ARCH-ELEM-006` (`SOL-COMP-001` through `SOL-COMP-005`) | `ARCH-ELEM-002`, `ARCH-ELEM-003`, `ARCH-ELEM-004` | `packages/domain-kernel/src/index.ts` and `packages/domain-kernel/src/validation/` | `EngagementInputSnapshot`, `RagThresholdSnapshot`, `ComputedHealthResult`, `ActorContext`, `DatePlanResult`; strict ISO `YYYY-MM-DD` calendar dates (`2000..2100`); `https://` evidence URLs | Internal workspace lockstep versioning; breaking changes require green full-monorepo build | Pure evaluation (`can(actor, action, scope)` returns explicit `{ allowed, failureStatus }`) | Zero exceptions for normal rule results; Zod `safeParse` yields normalized `{ field, issue }[]`; deterministic sort ordering (`BR-4.11`) | `ARCH-REL-011a`, `ARCH-REL-012`, `ARCH-REL-016`; `ADR-001` |
| `SOL-CONTRACT-002` | API / REST OpenAPI `3.1.0` (`/api/v1`) | `ARCH-ELEM-003` (`SOL-COMP-008`, `SOL-COMP-009`, `SOL-COMP-010`) | `ARCH-ELEM-002` (`SOL-COMP-018`) | `packages/contracts/openapi/openapi-v1.yaml` and `packages/contracts/src/dto/` | `X-Request-Id` response header; normalized `api.md` Health object (`rag`, `computedRag`, `override`, `dimensions`, `reasons`, `trend`, `counts`); error envelope `{ error: { code, message, details, requestId } }` | Additive optional response fields only within `/api/v1`; breaking change mandates `/api/v2` | Entra ID Bearer JWT and server `can()` `404`/`403` enforcement (`SOL-CTRL-002`) | `If-Match`/`ETag` (`412`); `Idempotency-Key` (`24h` replay / `409` mismatch); cursor/page size max `100` (`default 50`); deterministic worst-first (`BR-4.11`) or newest-first (`AuditEvent`) sort | `ARCH-REL-011`, `api.md`, `ADR-001` |
| `SOL-CONTRACT-003` | external / OIDC + JWT `1.0` + MSAL Client Config | `ARCH-ELEM-EXT01` & `SOL-COMP-006` | `SOL-COMP-006`, `SOL-COMP-017` | `packages/contracts/src/dto/auth-config.ts` | Client config `{ tenantId, spaClientId, apiScope, teamsSupported }`; JWT required claims `iss`, `aud`, `oid`, `preferred_username`/`email`, `exp`, `nbf` | Standard Microsoft Entra ID v2.0 OIDC tokens | RS256 JWKS signature verified server-side (`jose`); zero symmetric shared secrets | Clock skew tolerance `≤60s`; invalid/expired JWT returns HTTP `401 AUTH_REQUIRED`; inactive DB user returns `403 FORBIDDEN` | `ARCH-REL-005`, `ARCH-REL-013`, `ADR-003` |
| `SOL-CONTRACT-004` | internal / Domain Command & State Transition Envelope `v1` | `ARCH-ELEM-003` (`SOL-COMP-009`) | `ARCH-ELEM-003` domain modules | `packages/contracts/src/dto/commands.ts` | Includes `actorUserId`, optional `impersonatedByUserId`, `requestId`, `expectedRowVersion` (`If-Match`), `idempotencyKey`, domain payload | Monorepo TypeScript locked | Verified post-`SOL-COMP-007` authorization | Illegal transitions (`BR-2.5`–`BR-2.8`) fail `409 ILLEGAL_STATE_TRANSITION`; stale `rowVersion` fails `412` | `ADR-002`, `ADR-005`, `QR-002` |
| `SOL-CONTRACT-005` | internal / Audit, Outbox & Job Contract `v1` | `SOL-COMP-011`, `SOL-COMP-013` | `SOL-COMP-011`, `SOL-COMP-014`, `SOL-COMP-015` | `packages/contracts/src/events/audit-and-outbox.ts` | `AuditEventRecord` (`timestampUtc`, `actorUserId`, `impersonatorUserId`, `engagementId`, `entityType`, `entityId`, `action`, `detail`, `beforeJson`, `afterJson`, `requestId`, `prevHash`, `eventHash`); `NotificationOutbox` (`userId`, `eventType`, `deepLinkPath`, `dedupKey`, `status`) | Backward-compatible additive JSON detail keys only | Written exclusively inside API/Worker DB transactions; zero client tampering | Sequential SHA-256 hash chain; outbox ordering oldest `PENDING` first with `SKIP LOCKED`; dedup unique key | `ARCH-REL-014`, `ARCH-REL-015`, `PAT-004`, `PAT-005` |
| `SOL-CONTRACT-006` | file / Legacy `.xlsx`/`.xlsm` Ingestion `v1` | `ARCH-ELEM-EXT04` (validated by `SOL-COMP-012`) | `SOL-COMP-012`, `SOL-COMP-021` | `packages/contracts/src/dto/workbook-import.ts` (`import-spec.md` §2–§8) | `multipart/form-data` binary `≤25 MB` (`.xlsx`/`.xlsm`), zip pre-scan `≤50 MB`, required DM tab signatures (`Account` + `Project/Operation`), ignored `VBA` macros, `ImportBatchPreviewResponse` (`counts`, `diffs`, `duplicatesSkipped`, `dataQualityFlags`, `pendingUsers`) | Versioned via `importSpecVersion: "2026-v1"` | PMO Admin role only (`403`); refused `409` when `FR-103` import toggle is disabled | Preview is non-mutating aside from `PREVIEWED` batch row; Apply requires `Idempotency-Key` | `ARCH-REL-009`, `ADR-004`, `REQ-014` |
| `SOL-CONTRACT-007` | file / Scoped `.xlsx` & `.csv` Export `v1` | `ARCH-ELEM-003` (`SOL-COMP-012`) | `ARCH-ELEM-002` (`SOL-COMP-018`) | `packages/contracts/src/dto/exports.ts` | Request `{ viewType: ("summary", "group", "engagements", "register", "audit"), filters, format: ("xlsx" / "csv") }`; response streams `Content-Disposition: attachment` and UTF-8 BOM CSV or OOXML `.xlsx` stamped with `generatedAtUtc` & actor scope | Additive columns allowed | Server re-evaluates `can()` scope over identical filter parameters (`AC-060`) | Synchronous stream capped to max `10,000` rows with explicit truncation error if exceeded; `404`/`403` on unauthorized scope | `REQ-015`, `AC-060` |
| `SOL-CONTRACT-008` | internal / PostgreSQL Repository & Read-Model Seam `v1` | `ARCH-ELEM-003`, `ARCH-ELEM-004` (`pg` repositories) | `ARCH-ELEM-005` | `apps/api/src/platform/db/` and `stages/design/data-architecture/data-architecture.md` | Parameterized SQL only; UTC `timestamptz` vs zone-free `date`; optimistic `WHERE row_version = $expected`; append-only `INSERT`-only targets | Managed via forward `db/migrations/*.sql` | Least-privilege PostgreSQL connection role (no `UPDATE`/`DELETE` privilege on 9 append-only tables) | SQL `23505` unique conflict maps to `409`; `0` updated rows on versioned entity maps to `412` | `ARCH-REL-014`, `ARCH-REL-015`, `ADR-002` |
| `SOL-CONTRACT-009` | message / Email & Teams Outbound Alert `v1` | `ARCH-ELEM-004` (`SOL-COMP-016`) | `ARCH-ELEM-EXT03` | `packages/contracts/src/events/notification-payload.ts` | `{ notificationId, recipientEmail, eventType, title, summaryLine, deepLinkUrl, sentAtUtc }`; strictly omits `sowValue`, currency totals, or private risk narratives (`ADR-004`) | Additive optional Teams card fields allowed | Authenticated via Key Vault `SMTP_AUTH_SECRET` / `TEAMS_NOTIFICATION_WEBHOOK_URL` | Outbound retry `1m`, `5m`, `15m` up to `5` attempts; `2xx` sets `sentAtUtc` | `ARCH-REL-017`, `ADR-004`, `REQ-016` |

### 6.2 Integration Bindings

Every cross-boundary physical transport link (`ARCH-REL-*`) maps below to one authoritative binding covering protocol, credentials, timeouts, failure recovery, and monitoring.

| Integration Binding ID | Boundary / Relationship IDs | Contract IDs | Producer / Source Boundary | Consumer / Destination Boundary | Protocol / Channel / Frequency | Contract Ownership | Authentication / Trust / Credentials | Timeout / Failure / Recovery / Reconciliation | Monitoring / Observability / Owner | Governing IDs |
|---|---|---|---|---|---|---|---|---|---|---|
| `SOL-INT-001` | `ARCH-REL-005`, `ARCH-REL-013` | `SOL-CONTRACT-003` | `ARCH-ELEM-EXT01` (Entra ID) | `ARCH-ELEM-003` (`SOL-COMP-006`) & `ARCH-ELEM-002` (`SOL-COMP-017`) | HTTPS TLS 1.2+ OIDC / JWKS; per-user login + 15m JWKS cache refresh | Entra ID OIDC standard; platform adapts via `jose` and MSAL | Tenant ID and App Client IDs; RS256 public key verification (no shared symmetric secrets) | `5s` JWKS HTTP timeout; fallback to last valid cached JWKS keys during brief IdP outage; failed signature rejects `401` | Auth failure counters and JWKS refresh error alerts; Security Lead | `ADR-003`, `QAS-003` |
| `SOL-INT-002` | `ARCH-REL-014`, `ARCH-REL-015` | `SOL-CONTRACT-008` | `ARCH-ELEM-003` & `ARCH-ELEM-004` | `ARCH-ELEM-005` (PostgreSQL) | PostgreSQL wire protocol over TLS (`sslmode=require`); interactive and `60s` worker poll | `02.06` owns physical schema; API/Worker own repository adapters | Key Vault `DATABASE_URL`; separate least-privilege app role vs migration admin role | `5s` connect timeout, `10s` query statement timeout (`30s` bounded import/export); tx rollback on error; `/readyz` marks `503` if down | `pg` pool wait/error telemetry and slow SQL (`above 250ms`) logs; Data Architect | `ADR-002`, `QAS-001`, `QAS-002` |
| `SOL-INT-003` | `ARCH-REL-008`, `ARCH-REL-017` | `SOL-CONTRACT-009` | `ARCH-ELEM-004` (`SOL-COMP-016`) | `ARCH-ELEM-EXT03` (Corporate Mail SMTP/Graph) | SMTP STARTTLS (`587`) or HTTPS Graph API; polled every `60s` | Platform owns payload adapter | Key Vault `SMTP_AUTH_SECRET` / Graph credential; never logged | `10s` send timeout; outbox backoff `1m`, `5m`, `15m` (max `5` retries); dead-letter alerts ops; reconciles via `emailSentAt` | Outbox queue depth and lag `above 5m` alerts; Platform Lead | `ADR-004`, `REQ-016` |
| `SOL-INT-004` | `ARCH-REL-008`, `ARCH-REL-017` | `SOL-CONTRACT-009` | `ARCH-ELEM-004` (`SOL-COMP-016`) | `ARCH-ELEM-EXT03` (Teams Channel/Webhook) | HTTPS TLS 1.2+ POST JSON Adaptive Card; polled every `60s` | Platform owns card template | Key Vault `TEAMS_NOTIFICATION_WEBHOOK_URL` | `10s` timeout; honors HTTP `429 Retry-After` and `5xx` exponential retry; degrades safely to Email if Teams disabled (`OPEN-REQ-001`) | Failed Teams webhook counter and retry status; Platform Lead | `ADR-004`, `REQ-016` |
| `SOL-INT-005` | `ARCH-REL-006`, `ARCH-REL-007`, `ARCH-REL-018` | `SOL-CONTRACT-002`, `SOL-CONTRACT-003` | `ARCH-ELEM-EXT02` (Teams & SharePoint) | `ARCH-ELEM-002` (`SOL-COMP-017`, `SOL-COMP-019`) & `ARCH-ELEM-003` (`SOL-COMP-008`) | HTTPS iframe embed and client-side `https://` hyperlink navigation | Platform owns CSP and URL validation (`https://` only) | CSP `frame-ancestors` (`TEAMS_FRAME_ANCESTORS`), Teams SDK session, and MSAL popup fallback | Iframe third-party cookie/SSO failure falls back to MSAL popup; broken SharePoint external doc URL handled by SharePoint itself | Client CSP error reporting and console check in Playwright Teams profile; UX/Security Lead | `ADR-003`, `NFR-001`, `NFR-005` |
| `SOL-INT-006` | `ARCH-REL-009` | `SOL-CONTRACT-006` | `ARCH-ELEM-EXT04` (Workbook `.xlsx`/`.xlsm`) | `ARCH-ELEM-003` (`SOL-COMP-012`) | HTTPS Multipart upload (`≤25 MB`), pre-cutover PMO-initiated on demand | Platform owns parser rules (`import-spec.md`) | PMO Admin JWT and `FR-103` enabled check | Zip bomb (over `50 MB` decompressed) or corrupt XML rejected HTTP `400`; `apply` runs atomically via `ImportBatch` and `Idempotency-Key` | Preview/apply reconciliation log and golden-file test (`QA-TOOL-009`); Integration Lead | `ADR-004`, `QR-004`, `SC-007` |

## 7.0 Data Ownership And Data Architecture Handoff

This section establishes logical data ownership, lifecycle classification, concurrency posture, and component-to-data access mapping while delegating canonical table definitions, column types, foreign keys, composite indexes, append-only PostgreSQL triggers/grants, partitions, and SQL migration scripts exclusively to `stages/design/data-architecture/data-architecture.md` (`02.06`).

| Data ID | Domain / Object | Source Of Truth | Read Owner | Write Owner | Accessing Components / Contracts | Classification / Lifecycle / Consistency Need | Data Architecture Reference | Governing IDs | Coverage Status / Gap |
|---|---|---|---|---|---|---|---|---|---|
| `SOL-DATA-001` | Identity, Roles & Scopes (`User`, `RoleAssignment`, `CustomerScope`, `PlatformSetting`) | `ARCH-ELEM-005` (with `oid`/email synced from `ARCH-ELEM-EXT01`) | `SOL-COMP-006`, `SOL-COMP-007`, `SOL-COMP-009` | `SOL-COMP-009` (Admin and Import pending users) | `SOL-COMP-006`, `SOL-COMP-007`, `SOL-COMP-009`, `SOL-COMP-012`, `SOL-COMP-015`; `SOL-CONTRACT-002`, `SOL-CONTRACT-003`, `SOL-CONTRACT-008` | Internal enterprise contact/RBAC; deactivated never hard-deleted (`AC-065`); strong read-after-write consistency on active status and role changes | `stages/design/data-architecture/data-architecture.md#DATA-001` | `ADR-003`, `REQ-001`, `REQ-017`, `NFR-001` | `02.06`-owned physical schema pending `02.06` |
| `SOL-DATA-002` | Customer, Aliases & Engagement Master (`Customer`, `CustomerAlias`, `Engagement`, `AssignmentHistory`, `Milestone`) | `ARCH-ELEM-005` | `SOL-COMP-007`, `SOL-COMP-009`, `SOL-COMP-010`, `SOL-COMP-012` | `SOL-COMP-009`, `SOL-COMP-012` (merge honoring `fieldCorrections` & `MANUAL` type) | `SOL-COMP-007`, `SOL-COMP-009`, `SOL-COMP-010`, `SOL-COMP-012`; `SOL-CONTRACT-002`, `SOL-CONTRACT-006`, `SOL-CONTRACT-008` | Confidential commercial master (`sowValue`, currency); `ETag`/`rowVersion` optimistic concurrency (`412`); calendar `date` fields zone-free; `≥7y` post-closure retention | `stages/design/data-architecture/data-architecture.md#DATA-002` | `ADR-002`, `ADR-005`, `REQ-002`, `REQ-003`, `NFR-002`, `NFR-003` | `02.06`-owned physical schema pending `02.06` |
| `SOL-DATA-003` | Versioned Control Catalog & Lifecycle Phases (`ControlTemplate`, `TemplateControl`, `PhaseInstance`, `ControlResponse`, `Deviation`, `CriticalException`) | `ARCH-ELEM-005` | `SOL-COMP-009`, `SOL-COMP-010` | `SOL-COMP-009`, `SOL-COMP-012` (`BR-2.3` init only) | `SOL-COMP-009`, `SOL-COMP-010`, `SOL-COMP-012`; `SOL-CONTRACT-002`, `SOL-CONTRACT-004`, `SOL-CONTRACT-008` | Version-pinned governance state (`Constitution VIII`); `ControlResponse` keyed uniquely by `(phaseInstanceId, controlId)` allowing parallel single-control saves (`AC-068`); strict transaction consistency | `stages/design/data-architecture/data-architecture.md#DATA-003` | `ADR-002`, `QAS-002`, `REQ-004`, `REQ-005`, `REQ-017` | `02.06`-owned physical schema pending `02.06` |
| `SOL-DATA-004` | Materialized Read Model (`EngagementHealth`, `SummaryGroupMapping`, `RagThresholdConfig`, `ClassificationRule`) | `ARCH-ELEM-005` (derived strictly from `SOL-COMP-001`) | `SOL-COMP-010` (Executive/Group/My Work reads) | `SOL-COMP-010`, `SOL-COMP-014` | `SOL-COMP-009`, `SOL-COMP-010`, `SOL-COMP-014`; `SOL-CONTRACT-002`, `SOL-CONTRACT-008` | Materialized projection updated atomically in same tx as engagement writes and daily chunks (`PAT-001`); composite indexed for `≤2s` p95 across 1,000 active engagements (`QAS-001`) | `stages/design/data-architecture/data-architecture.md#DATA-004` | `ADR-002`, `PAT-001`, `QAS-001`, `QAS-002`, `REQ-007`, `REQ-012` | `02.06`-owned physical indexes and table design pending `02.06` |
| `SOL-DATA-005` | Governance Overrides & Reference Data (`RagOverride`, `ReferenceValue`) | `ARCH-ELEM-005` | `SOL-COMP-009`, `SOL-COMP-010`, `SOL-COMP-014` | `SOL-COMP-009`, `SOL-COMP-014` (daily expiry) | `SOL-COMP-009`, `SOL-COMP-010`, `SOL-COMP-014`; `SOL-CONTRACT-002`, `SOL-CONTRACT-008` | Time-boxed override (`expiresOnDate`) with `ETag`; deactivated `ReferenceValue` kept readable on history while disallowed on new records (`AC-066`) | `stages/design/data-architecture/data-architecture.md#DATA-005` | `REQ-008`, `REQ-017`, `ADR-005` | `02.06`-owned physical schema pending `02.06` |
| `SOL-DATA-006` | Baselines, Change Requests & Register (`Baseline`, `ChangeRequest`, `RegisterItem`) | `ARCH-ELEM-005` | `SOL-COMP-009`, `SOL-COMP-010` | `SOL-COMP-009`, `SOL-COMP-012` (imported `RegisterItem`) | `SOL-COMP-009`, `SOL-COMP-010`, `SOL-COMP-012`; `SOL-CONTRACT-002`, `SOL-CONTRACT-006`, `SOL-CONTRACT-008` | `ETag`/`rowVersion` optimistic concurrency (`412`); sequential per-engagement typed codes (`RSK-01`, `ISS-01`, `CR-01`); baseline edits prevented while locked without CR | `stages/design/data-architecture/data-architecture.md#DATA-006` | `REQ-009`, `REQ-010`, `REQ-018` | `02.06`-owned physical schema pending `02.06` |
| `SOL-DATA-007` | Append-Only Periodic Status & Metrics (`StatusUpdate`, `EffortSnapshot`, `CapacitySnapshot`, `QualitySnapshot`) | `ARCH-ELEM-005` | `SOL-COMP-009`, `SOL-COMP-010`, `SOL-COMP-014` | `SOL-COMP-009`, `SOL-COMP-012` (initial import snapshot) | `SOL-COMP-009`, `SOL-COMP-010`, `SOL-COMP-012`, `SOL-COMP-014`; `SOL-CONTRACT-002`, `SOL-CONTRACT-008` | **Append-only immutable** (`data-model.md` preamble): DB triggers/grants forbid UPDATE and DELETE (`SC-006`); RAG evaluates latest record per engagement only (`BR-4.6`–`BR-4.8`) | `stages/design/data-architecture/data-architecture.md#DATA-007` | `ADR-002`, `PAT-004`, `REQ-011`, `QAS-003` | `02.06`-owned append-only enforcement pending `02.06` |
| `SOL-DATA-008` | Append-Only Governance Proofs & Import Lineage (`AuditEvent`, `ApprovalRecord`, `PhaseSnapshot`, `HealthSnapshot`, `ImportBatch`, `AuditChainVerification`) | `ARCH-ELEM-005` | `SOL-COMP-009`, `SOL-COMP-011`, `SOL-COMP-012`, `SOL-COMP-014` | `SOL-COMP-009`, `SOL-COMP-011`, `SOL-COMP-012`, `SOL-COMP-014` | `SOL-COMP-009`, `SOL-COMP-011`, `SOL-COMP-012`, `SOL-COMP-014`; `SOL-CONTRACT-005`, `SOL-CONTRACT-006`, `SOL-CONTRACT-008` | **Append-only immutable** (`ImportBatch` transition `PREVIEWED` to `APPLIED` modeled via append-only state/result event per `02.06` design); SHA-256 hash chain; 7-year minimum retention (`NFR-002`); 2M+ row scale (`NFR-006`) | `stages/design/data-architecture/data-architecture.md#DATA-008` | `ADR-002`, `ADR-006`, `PAT-004`, `QAS-003`, `REQ-006`, `REQ-014`, `REQ-015`, `NFR-002`, `NFR-006` | `02.06`-owned partitioning/triggers/hash-chain DDL pending `02.06` |
| `SOL-DATA-009` | Notification Outbox & In-App Alerts (`Notification`) | `ARCH-ELEM-005` | `SOL-COMP-009`, `SOL-COMP-015` | `SOL-COMP-011`, `SOL-COMP-009` (read ack), `SOL-COMP-015` (dispatch timestamps) | `SOL-COMP-009`, `SOL-COMP-011`, `SOL-COMP-014`, `SOL-COMP-015`; `SOL-CONTRACT-002`, `SOL-CONTRACT-005`, `SOL-CONTRACT-009` | Transactional outbox (`PAT-005`); `FOR UPDATE SKIP LOCKED` worker claim; daily reminder dedup unique key | `stages/design/data-architecture/data-architecture.md#DATA-009` | `REQ-016`, `ADR-004` | `02.06`-owned outbox indexes pending `02.06` |
| `SOL-DATA-010` | Command Idempotency Store (`IdempotencyRecord`) | `ARCH-ELEM-005` | `SOL-COMP-008` | `SOL-COMP-008` | `SOL-COMP-008`; `SOL-CONTRACT-002`, `SOL-CONTRACT-004` | Unique `(actorUserId, routeKey, idempotencyKey)` with payload hash and serialized HTTP status/body (`24h` retention window) | `stages/design/data-architecture/data-architecture.md#DATA-010` | `PAT-005`, `ADR-005`, `SOL-DEC-009` | `02.06`-owned DDL and TTL cleanup pending `02.06` |
| `SOL-DATA-011` | Scheduled Job Lease Coordination (`JobLease`) | `ARCH-ELEM-005` | `SOL-COMP-013` | `SOL-COMP-013` | `SOL-COMP-013`; `SOL-CONTRACT-005`, `SOL-CONTRACT-008` | Atomic PostgreSQL lease (`jobName`, `calendarRunKey`, `leaseOwner`, `leaseExpiresAtUtc`, `completedAtUtc`) preventing concurrent duplicate sweeps | `stages/design/data-architecture/data-architecture.md#DATA-011` | `PAT-005`, `ADR-005`, `SOL-DEC-009` | `02.06`-owned DDL pending `02.06` |

## 8.0 Runtime And Deployment Construction

The platform deploys across **Dev**, **Test/Staging** (production-like 500+ engagements, 100+ users per `Constitution Gate 4`), and **Production** as one Azure App Service application image/artifact paired with a Worker process and one managed Azure Database for PostgreSQL instance (`ADR-001`, `ADR-007`), managed completely via Bicep IaC in `infra/bicep/`.

| Deployment ID | Environment / Node / Process | Deployed HLD Containers / SOL Components | Network / Port / Trust Zone | Configuration / Secrets Source | Startup / Scaling / Availability / Recovery | Health / Telemetry / Deployment Proof | Governing ARCH / QAS IDs |
|---|---|---|---|---|---|---|---|
| `SOL-DEPLOY-001` | Azure App Service Web Node (`Dev`, `Test/Staging`, `Prod`) running `ARCH-ELEM-003` + serving `ARCH-ELEM-002` static bundle | `ARCH-ELEM-SYS01`, `ARCH-ELEM-003` (`SOL-COMP-006`–`012`), `ARCH-ELEM-002` (`SOL-COMP-017`–`021`), `ARCH-ELEM-006` (`SOL-COMP-001`–`005`) | Corporate HTTPS/TLS 1.2+ (`443` Azure front-end forwarding to `API_PORT=8080` internal); VNet integration to PostgreSQL (`5432`); CSP allows corporate Teams/SharePoint `frame-ancestors` | Non-secret env vars via App Service App Settings (`2.4.1`); `DATABASE_URL` via Azure Key Vault Managed Identity (`@Microsoft.KeyVault(...)`) | Boot waits for migration gate and `/readyz`; scales horizontally up to `2`–`4` instances under month-end 200 concurrent load; business-hours SLA `≥99.5%` US Central and IST (`NFR-002`) | `/healthz` and `/readyz` Azure probes; Pino JSON forwarding to Azure Monitor Log Analytics (`X-Request-Id`); verified by `QA-TOOL-004` smoke and `QA-TOOL-010` k6 load (`≤2s` summary, `≤500ms` save) | `QAS-001`, `QAS-002`, `QAS-003`, `ADR-001`, `ADR-007` |
| `SOL-DEPLOY-002` | Azure App Service WebJob / Container Worker Process (`Dev`, `Test/Staging`, `Prod`) running `ARCH-ELEM-004` | `ARCH-ELEM-SYS01`, `ARCH-ELEM-004` (`SOL-COMP-013`–`016`), `ARCH-ELEM-006` (`SOL-COMP-001`–`005`) | Private outbound only: TLS SQL (`5432`) to `ARCH-ELEM-005`, TLS `587`/`443` to `ARCH-ELEM-EXT03` | Non-secret env vars (`APP_REFERENCE_TIMEZONE=America/Chicago`, `NOTIFICATION_DELIVERY_MODE`); `DATABASE_URL`, `SMTP_AUTH_SECRET`, `TEAMS_NOTIFICATION_WEBHOOK_URL` from Key Vault MSI | Always-On single active lease holder (PostgreSQL `JobLease` prevents multi-instance duplication); graceful `15s` chunk drain on deploy | Structured worker job and outbox lag telemetry (`≤5m` notification alert threshold); verified by Testcontainers and staging sweep dry run | `ARCH-DRV-006`, `ADR-004`, `ADR-005`, `ADR-007` |
| `SOL-DEPLOY-003` | Azure Database for PostgreSQL Flexible Server (`Dev`, `Test/Staging`, `Prod`) + pre-deploy `db/migrations` job | `ARCH-ELEM-005` (`SOL-DATA-001`–`011`) | Private VNet / Private Endpoint (`5432`, `sslmode=require`), zero public internet access | Key Vault migration admin credential during CD job; least-privilege app credential (`SOL-CTRL-004`) at runtime | Forward-only `node-pg-migrate` CD step runs prior to App Service swap; Zone/automated daily backups plus PITR retaining `≥7` years audit posture (`02.06`) | PostgreSQL CPU/connections/deadlock metrics and `AuditChainVerification` daily status check (`AC-059`); verified by `QA-TOOL-008` and `QA-TOOL-009` | `ADR-002`, `QAS-001`, `QAS-003`, `NFR-002` |

## 9.0 Construction Decisions And Design Exit

All Blueprint-level realization consequences and shared controls (`SOL-CTRL-*`) are finalized below so `02.06 Data Architecture` and `03.01 Product Backlog` proceed cleanly without re-opening stack, contract, security, or topology choices.

### 9.1 Realization Decision Register

No architectural deviation from HLD `CP-02.02-ARCH-001` is introduced; the register below binds every Blueprint-owned engineering realization choice and cross-cutting `SOL-CTRL-*` mechanism.

| Decision ID | Related ARCH / SOL / Source IDs | Exact Blueprint Construction Decision Or Consequence | Downstream Constraint / Proof |
|---|---|---|---|
| `SOL-DEC-013` (`SOL-CTRL-001`, `SOL-CTRL-002`) | `ADR-003`, `QAS-003`, `SOL-COMP-005`, `SOL-COMP-006`, `SOL-COMP-007` | Enforce Microsoft Entra ID RS256 JWKS verification (`jose` `5.9.x`) and PostgreSQL `User.active` check (`SOL-CTRL-001`) paired with centralized `can()` scope policy returning HTTP `404` for out-of-scope resources and `403` for unauthorized actions on in-scope resources (`SOL-CTRL-002`); PMO `X-View-As-User-Id` impersonation runs server-side only | Feature endpoints must never bypass `SOL-COMP-007` scope guards; verified by exhaustive negative RBAC matrix in `QA-TOOL-003` (`QG-003`) |
| `SOL-DEC-014` (`SOL-CTRL-003`, `SOL-CTRL-004`) | `PAT-004`, `PAT-005`, `QAS-002`, `QAS-003`, `SOL-COMP-008`, `SOL-COMP-011` | Enforce `ETag`/`If-Match` `412` optimistic concurrency plus `Idempotency-Key` PostgreSQL deduplication (`SOL-CTRL-003`) and same-transaction SHA-256 hash-chained `AuditEvent` writes with least-privilege DB role rejecting `UPDATE`/`DELETE` on 9 append-only entities (`SOL-CTRL-004`) | `02.06` implements DB triggers, grants, `idempotency_record`, and hash-chain columns; verified by `QA-TOOL-003` and `QA-TOOL-009` (`SC-006`) |
| `SOL-DEC-015` (`SOL-CTRL-005`, `SOL-CTRL-006`, `SOL-CTRL-007`) | `ADR-004`, `ADR-005`, `TCAP-006`, `SOL-COMP-001`, `SOL-COMP-012`, `SOL-COMP-013` | Close HLD `TCAP-006` by selecting `exceljs` `4.4.x` plus `yauzl` `3.2.x` zip pre-scanner (`≤25 MB` upload / `≤50 MB` XML bound, ignoring `vbaProject.bin`, reading raw numeric and cached formula values) (`SOL-CTRL-007`); enforce `APP_REFERENCE_TIMEZONE=America/Chicago` via `ClockProvider` (`SOL-CTRL-005`) and PostgreSQL `JobLease` locking (`SOL-CTRL-006`) | Macro execution or legacy `xlsx` `0.18.x` usage prohibited; verified by `QA-TOOL-009` 159-row golden workbook reconciliation and clock-injected worker tests (`SC-007`) |

### 9.2 Open Items

All Blueprint-level construction, library, security, contract, configuration, and deployment decisions are resolved above. Upstream policy defaults (`OPEN-REQ-001` through `OPEN-REQ-005`) remain owned in `stages/plan/requirements-and-flow/requirements-and-flow.md` and are already parameterized cleanly via `2.4.1` configuration keys and Settings (`SOL-DEC-007`, `SOL-DEC-008`). Physical SQL schema details belong to `02.06 Data Architecture`.

| Open ID | Unresolved Matter | Why It Belongs Here | Resolution Path | Closure Evidence | Approval Authority | Blocking Effect | Status |
|---|---|---|---|---|---|---|---|
None.

### 9.3 Construction Readiness Assessment

Every construction readiness gate evaluates below. Physical relational schema DDL, append-only DB triggers/grants, and composite indexes are explicitly handed off as `02.06-owned`, permitting Product Backlog entry immediately after `02.06 Data Architecture` completes.

| Readiness Gate | Required Evidence | Status | Blocking Gap / Resolution Activity |
|---|---|---|---|
| Technology and dependency baseline | Exact runtime (`Node 22.12 LTS`, `TypeScript 5.7.x`, `React 18.3.x`, `Fluent UI v9 9.56.x`, `Fastify 5.2.x`, `Zod 3.24.x`, `pg 8.13.x`, `exceljs 4.4.x`, `yauzl 3.2.x`, `jose 5.9.x`, `MSAL 3.27.x`), lockfile, and CI update policy in `SOL-DEC-001` through `SOL-DEC-003` | ready | None |
| Workspace and capability placement | Explicit directory trees (`2.2`, `3.1.2`, `3.2.2`, `3.3.2`, `3.4.2`) and `MOD-001`–`MOD-012` mapping (`2.3`) | ready | None |
| Container construction | Internal C4 Components, module rules, bootstrap, surfaces, state, security, observability, and test seams for `ARCH-ELEM-006`, `ARCH-ELEM-003`, `ARCH-ELEM-004`, `ARCH-ELEM-002` (`3.1`–`3.4`) | ready | None |
| Identity, security, configuration, and secrets | Entra OIDC/PKCE plus JWKS (`SOL-DEC-005`), `404`/`403` `can()` policy plus `View as` (`SOL-DEC-007`), `SOL-CTRL-001`–`007`, and enumerated `2.4.1` env contract | ready | None |
| Contracts and integrations | `SOL-CONTRACT-001` through `SOL-CONTRACT-009` and `SOL-INT-001` through `SOL-INT-006` covering `/api/v1`, workbooks, exports, DB, Entra, Teams/SharePoint, Email/Teams | ready | None |
| Runtime and deployment | Dev / Staging / Prod node/process topology (`SOL-DEPLOY-001`–`003`), `/healthz` plus `/readyz`, Key Vault refs, Bicep IaC layout | ready | None |
| Data handoff | Complete ownership, concurrency, and `SOL-DATA-001`–`011` mappings handed cleanly to `stages/design/data-architecture/data-architecture.md` (`7.0`) | 02.06-owned | Canonical physical tables, triggers, grants, indexes, and retention DDL completed in `02.06` |
| Open-item closure | Zero unresolved shared construction open items in `9.2` (`None.`) | ready | None |

## 10.0 Traceability Appendix

This appendix provides derived correspondence only across upstream requirements, developed containers, contracts, runtime scenarios, data ownership, controls, QA strategy gates, and C4 Component views.

### 10.1 Use Case Realization Index

Every requirement (`REQ-001` through `REQ-018`) and business module (`MOD-001` through `MOD-012`) maps below to its realized HLD containers, Blueprint components, contracts, runtime scenarios, data objects, security controls, and quality gates.

| Use Case ID | Module ID | Capability / HLD Container / Relationship IDs | Developed Container Section / SOL Component IDs | Contract IDs | Runtime Scenario IDs | Data / Control / Quality IDs | Coverage Status / Gap |
|---|---|---|---|---|---|---|---|
| `REQ-001` | `MOD-001` | `TCAP-001`, `TCAP-002`; `ARCH-ELEM-002`, `ARCH-ELEM-003`, `ARCH-ELEM-006`, `ARCH-ELEM-EXT01`; `ARCH-REL-005`, `ARCH-REL-011`, `ARCH-REL-013` | `3.1`, `3.2`, `3.4`; `SOL-COMP-005`, `SOL-COMP-006`, `SOL-COMP-007`, `SOL-COMP-017`, `SOL-COMP-019` | `SOL-CONTRACT-001`, `SOL-CONTRACT-002`, `SOL-CONTRACT-003` | `SOL-SCEN-001` | `SOL-DATA-001`; `SOL-CTRL-001`, `SOL-CTRL-002`; `QAS-003`; `QR-003`; `QG-002`, `QG-003` | covered |
| `REQ-002`, `REQ-003` | `MOD-002` | `TCAP-001`, `TCAP-002`, `TCAP-003`, `TCAP-004`; `ARCH-ELEM-002`, `ARCH-ELEM-003`, `ARCH-ELEM-005`, `ARCH-ELEM-006`; `ARCH-REL-011`, `ARCH-REL-012`, `ARCH-REL-014` | `3.1`, `3.2`, `3.4`; `SOL-COMP-003`, `SOL-COMP-004`, `SOL-COMP-009`, `SOL-COMP-010`, `SOL-COMP-021` | `SOL-CONTRACT-001`, `SOL-CONTRACT-002`, `SOL-CONTRACT-008` | `SOL-SCEN-002`, `SOL-SCEN-004` | `SOL-DATA-002`, `SOL-DATA-004`; `SOL-CTRL-003`, `SOL-CTRL-004`; `QAS-002`; `QR-001`, `QR-002`; `QG-001`, `QG-002` | covered |
| `REQ-004`, `REQ-005` | `MOD-003` | `TCAP-001`, `TCAP-002`, `TCAP-003`, `TCAP-004`; `ARCH-ELEM-002`, `ARCH-ELEM-003`, `ARCH-ELEM-005`, `ARCH-ELEM-006`, `ARCH-ELEM-EXT02`; `ARCH-REL-011`, `ARCH-REL-014`, `ARCH-REL-018` | `3.1`, `3.2`, `3.4`; `SOL-COMP-001`, `SOL-COMP-003`, `SOL-COMP-009`, `SOL-COMP-010`, `SOL-COMP-011`, `SOL-COMP-021` | `SOL-CONTRACT-001`, `SOL-CONTRACT-002`, `SOL-CONTRACT-004`, `SOL-CONTRACT-008` | `SOL-SCEN-002`, `SOL-SCEN-003` | `SOL-DATA-003`, `SOL-DATA-004`, `SOL-DATA-008`; `SOL-CTRL-003`, `SOL-CTRL-004`; `QAS-002`; `QR-002`, `QR-006`; `QG-001`, `QG-002`, `QG-004` | covered |
| `REQ-006` | `MOD-004` | `TCAP-001`, `TCAP-002`, `TCAP-003`, `TCAP-004`; `ARCH-ELEM-002`, `ARCH-ELEM-003`, `ARCH-ELEM-005`, `ARCH-ELEM-006`; `ARCH-REL-011`, `ARCH-REL-014` | `3.1`, `3.2`, `3.4`; `SOL-COMP-003`, `SOL-COMP-008`, `SOL-COMP-009`, `SOL-COMP-010`, `SOL-COMP-011`, `SOL-COMP-020`, `SOL-COMP-021` | `SOL-CONTRACT-001`, `SOL-CONTRACT-002`, `SOL-CONTRACT-004`, `SOL-CONTRACT-005` | `SOL-SCEN-003` | `SOL-DATA-003`, `SOL-DATA-008`, `SOL-DATA-009`, `SOL-DATA-010`; `SOL-CTRL-003`, `SOL-CTRL-004`; `QAS-003`; `QR-002`, `QR-003`; `QG-001`, `QG-002`, `QG-003` | covered |
| `REQ-007`, `REQ-008` | `MOD-005` | `TCAP-002`, `TCAP-003`, `TCAP-004`, `TCAP-005`; `ARCH-ELEM-002`, `ARCH-ELEM-003`, `ARCH-ELEM-004`, `ARCH-ELEM-005`, `ARCH-ELEM-006`; `ARCH-REL-012`, `ARCH-REL-015`, `ARCH-REL-016` | `3.1`, `3.2`, `3.3`, `3.4`; `SOL-COMP-001`, `SOL-COMP-002`, `SOL-COMP-010`, `SOL-COMP-013`, `SOL-COMP-014`, `SOL-COMP-020`, `SOL-COMP-021` | `SOL-CONTRACT-001`, `SOL-CONTRACT-002`, `SOL-CONTRACT-005`, `SOL-CONTRACT-008` | `SOL-SCEN-002`, `SOL-SCEN-004`, `SOL-SCEN-007` | `SOL-DATA-004`, `SOL-DATA-005`, `SOL-DATA-008`, `SOL-DATA-011`; `SOL-CTRL-005`, `SOL-CTRL-006`; `QAS-001`, `QAS-002`; `QR-001`, `QR-005`; `QG-001`, `QG-004` | covered |
| `REQ-009` | `MOD-006` | `TCAP-001`, `TCAP-002`, `TCAP-003`, `TCAP-004`; `ARCH-ELEM-002`, `ARCH-ELEM-003`, `ARCH-ELEM-005`, `ARCH-ELEM-006`; `ARCH-REL-011`, `ARCH-REL-014` | `3.1`, `3.2`, `3.4`; `SOL-COMP-001`, `SOL-COMP-004`, `SOL-COMP-008`, `SOL-COMP-009`, `SOL-COMP-010`, `SOL-COMP-011`, `SOL-COMP-021` | `SOL-CONTRACT-001`, `SOL-CONTRACT-002`, `SOL-CONTRACT-004`, `SOL-CONTRACT-008` | `SOL-SCEN-005` | `SOL-DATA-006`, `SOL-DATA-004`, `SOL-DATA-008`, `SOL-DATA-010`; `SOL-CTRL-003`, `SOL-CTRL-004`; `QR-002`; `QG-002`, `QG-004` | covered |
| `REQ-010` | `MOD-007` | `TCAP-001`, `TCAP-002`, `TCAP-003`, `TCAP-004`, `TCAP-005`; `ARCH-ELEM-002`, `ARCH-ELEM-003`, `ARCH-ELEM-004`, `ARCH-ELEM-005`, `ARCH-ELEM-006`; `ARCH-REL-011`, `ARCH-REL-014`, `ARCH-REL-015` | `3.1`, `3.2`, `3.3`, `3.4`; `SOL-COMP-001`, `SOL-COMP-004`, `SOL-COMP-009`, `SOL-COMP-010`, `SOL-COMP-014`, `SOL-COMP-021` | `SOL-CONTRACT-001`, `SOL-CONTRACT-002`, `SOL-CONTRACT-005`, `SOL-CONTRACT-008` | `SOL-SCEN-002`, `SOL-SCEN-007` | `SOL-DATA-006`, `SOL-DATA-004`, `SOL-DATA-009`; `SOL-CTRL-003`, `SOL-CTRL-005`; `QR-001`, `QR-002`; `QG-001`, `QG-002` | covered |
| `REQ-011` | `MOD-008` | `TCAP-001`, `TCAP-002`, `TCAP-003`, `TCAP-004`, `TCAP-005`; `ARCH-ELEM-002`, `ARCH-ELEM-003`, `ARCH-ELEM-004`, `ARCH-ELEM-005`, `ARCH-ELEM-006`; `ARCH-REL-011`, `ARCH-REL-014`, `ARCH-REL-015` | `3.1`, `3.2`, `3.3`, `3.4`; `SOL-COMP-001`, `SOL-COMP-004`, `SOL-COMP-009`, `SOL-COMP-010`, `SOL-COMP-011`, `SOL-COMP-014`, `SOL-COMP-021` | `SOL-CONTRACT-001`, `SOL-CONTRACT-002`, `SOL-CONTRACT-008` | `SOL-SCEN-002`, `SOL-SCEN-007` | `SOL-DATA-007`, `SOL-DATA-004`, `SOL-DATA-008`; `SOL-CTRL-004`, `SOL-CTRL-005`; `QAS-002`, `QAS-003`; `QR-001`, `QR-003`; `QG-001`, `QG-003` | covered |
| `REQ-012`, `REQ-013` | `MOD-009` | `TCAP-001`, `TCAP-002`, `TCAP-004`; `ARCH-ELEM-002`, `ARCH-ELEM-003`, `ARCH-ELEM-005`, `ARCH-ELEM-EXT02`; `ARCH-REL-006`, `ARCH-REL-010`, `ARCH-REL-011`, `ARCH-REL-014` | `3.1`, `3.2`, `3.4`; `SOL-COMP-002`, `SOL-COMP-007`, `SOL-COMP-010`, `SOL-COMP-019`, `SOL-COMP-020` | `SOL-CONTRACT-001`, `SOL-CONTRACT-002`, `SOL-CONTRACT-008` | `SOL-SCEN-004` | `SOL-DATA-004`, `SOL-DATA-002`, `SOL-DATA-006`; `SOL-CTRL-002`; `QAS-001`; `QR-005`, `QR-006`; `QG-002`, `QG-004` | covered |
| `REQ-014` | `MOD-010` | `TCAP-002`, `TCAP-004`, `TCAP-006`; `ARCH-ELEM-002`, `ARCH-ELEM-003`, `ARCH-ELEM-005`, `ARCH-ELEM-006`, `ARCH-ELEM-EXT04`; `ARCH-REL-009`, `ARCH-REL-014` | `3.1`, `3.2`, `3.4`; `SOL-COMP-003`, `SOL-COMP-004`, `SOL-COMP-010`, `SOL-COMP-011`, `SOL-COMP-012`, `SOL-COMP-021` | `SOL-CONTRACT-001`, `SOL-CONTRACT-006`, `SOL-CONTRACT-008` | `SOL-SCEN-006` | `SOL-DATA-001`, `SOL-DATA-002`, `SOL-DATA-006`, `SOL-DATA-007`, `SOL-DATA-008`; `SOL-CTRL-003`, `SOL-CTRL-004`, `SOL-CTRL-007`; `QR-004`; `QG-002`, `QG-003` | covered |
| `REQ-015`, `REQ-016` | `MOD-011` | `TCAP-002`, `TCAP-004`, `TCAP-005`, `TCAP-006`; `ARCH-ELEM-002`, `ARCH-ELEM-003`, `ARCH-ELEM-004`, `ARCH-ELEM-005`, `ARCH-ELEM-EXT03`; `ARCH-REL-008`, `ARCH-REL-014`, `ARCH-REL-015`, `ARCH-REL-017` | `3.2`, `3.3`, `3.4`; `SOL-COMP-011`, `SOL-COMP-012`, `SOL-COMP-013`, `SOL-COMP-014`, `SOL-COMP-015`, `SOL-COMP-016`, `SOL-COMP-019`, `SOL-COMP-021` | `SOL-CONTRACT-002`, `SOL-CONTRACT-005`, `SOL-CONTRACT-007`, `SOL-CONTRACT-009` | `SOL-SCEN-003`, `SOL-SCEN-007`, `SOL-SCEN-008` | `SOL-DATA-008`, `SOL-DATA-009`; `SOL-CTRL-002`, `SOL-CTRL-004`, `SOL-CTRL-006`; `QAS-003`; `QR-003`; `QG-002`, `QG-003` | covered |
| `REQ-017` | `MOD-012` | `TCAP-001`, `TCAP-002`, `TCAP-003`, `TCAP-004`; `ARCH-ELEM-002`, `ARCH-ELEM-003`, `ARCH-ELEM-004`, `ARCH-ELEM-005`, `ARCH-ELEM-006`; `ARCH-REL-011`, `ARCH-REL-014` | `3.1`, `3.2`, `3.3`, `3.4`; `SOL-COMP-004`, `SOL-COMP-007`, `SOL-COMP-009`, `SOL-COMP-010`, `SOL-COMP-011`, `SOL-COMP-021` | `SOL-CONTRACT-001`, `SOL-CONTRACT-002`, `SOL-CONTRACT-008` | `SOL-SCEN-004`, `SOL-SCEN-007` | `SOL-DATA-001`, `SOL-DATA-003`, `SOL-DATA-004`, `SOL-DATA-005`, `SOL-DATA-008`; `SOL-CTRL-002`, `SOL-CTRL-004`; `QR-001`, `QR-003`; `QG-001`, `QG-002` | covered |
| `REQ-018` | `MOD-002`, `MOD-003`, `MOD-006`, `MOD-007`, `MOD-010` | `TCAP-001`, `TCAP-002`, `TCAP-003`; `ARCH-ELEM-002`, `ARCH-ELEM-003`, `ARCH-ELEM-006`; `ARCH-REL-011`, `ARCH-REL-011a`, `ARCH-REL-012` | `3.1`, `3.2`, `3.4`; `SOL-COMP-004`, `SOL-COMP-008`, `SOL-COMP-009`, `SOL-COMP-018`, `SOL-COMP-021` | `SOL-CONTRACT-001`, `SOL-CONTRACT-002`, `SOL-CONTRACT-004` | `SOL-SCEN-002`, `SOL-SCEN-005` | `SOL-DATA-002`, `SOL-DATA-003`, `SOL-DATA-006`; `SOL-CTRL-003`; `QAS-002`; `QR-001`, `QR-002`; `QG-001`, `QG-002` | covered |

### 10.2 C4 View Registry

Every C4 Component diagram in Section `3.0` opens exactly one developed HLD container using stable `SOL-COMP-*` and `SOL-CONTRACT-*` labels.

| View ID | View Type | Parent Container ARCH ID | Purpose / Concerns | Included SOL Component IDs | Representation / Locator | Consistency Notes |
|---|---|---|---|---|---|---|
| `SOL-VIEW-CMP-001` | C4 Component | `ARCH-ELEM-006` | Internal decomposition of Shared Pure Rules & Validation Kernel (`packages/domain-kernel`) | `SOL-COMP-001`, `SOL-COMP-002`, `SOL-COMP-003`, `SOL-COMP-004`, `SOL-COMP-005` | ### 3.1 Developed Container - ARCH-ELEM-006 | Zero-I/O pure library (`SOL-CONTRACT-001`) shared identically by `002`, `003`, `004` |
| `SOL-VIEW-CMP-002` | C4 Component | `ARCH-ELEM-003` | Internal decomposition of Governance REST API (`apps/api`) | `SOL-COMP-006`, `SOL-COMP-007`, `SOL-COMP-008`, `SOL-COMP-009`, `SOL-COMP-010`, `SOL-COMP-011`, `SOL-COMP-012` | ### 3.2 Developed Container - ARCH-ELEM-003 | Enforces `can()` `404`/`403`, `ETag`/idempotency, synchronous health refresh, and macro-free Excel parsing |
| `SOL-VIEW-CMP-003` | C4 Component | `ARCH-ELEM-004` | Internal decomposition of Governance Scheduler & Worker (`apps/worker`) | `SOL-COMP-013`, `SOL-COMP-014`, `SOL-COMP-015`, `SOL-COMP-016` | ### 3.3 Developed Container - ARCH-ELEM-004 | Lease-locked `America/Chicago` sweeps, Monday `HealthSnapshot`, audit-chain check, and 5m outbox dispatch |
| `SOL-VIEW-CMP-004` | C4 Component | `ARCH-ELEM-002` | Internal decomposition of Web Application SPA (`apps/web`) | `SOL-COMP-017`, `SOL-COMP-018`, `SOL-COMP-019`, `SOL-COMP-020`, `SOL-COMP-021` | ### 3.4 Developed Container - ARCH-ELEM-002 | Preserves `DESIGN.md` tokens, `global-shell.html` chrome, Teams embed auth, and pure-kernel preview |

### 10.3 Cross-Cutting Coverage Index

Cross-cutting controls, quality scenarios, QA gates, experience contracts, and operational obligations trace below directly to enforcing containers and test seams.

| Governing ID / Concern | Authoritative Source | Enforcing Developed Container / Boundary | SOL IDs / Verification Seam | Coverage Status / Gap |
|---|---|---|---|---|
| `SOL-CTRL-001`, `SOL-CTRL-002` (Entra ID SSO & `404`/`403` Scope Masking) | `high-level-design.md` (`ADR-003`, `QAS-003`); `plan-input.md` (§4) | `ARCH-ELEM-003`, `ARCH-ELEM-006`, `ARCH-ELEM-002`, `ARCH-ELEM-EXT01` | `SOL-COMP-005`, `SOL-COMP-006`, `SOL-COMP-007`, `SOL-COMP-017`, `SOL-DEC-013`; `QA-TOOL-003` negative matrix (`QG-003`) | covered |
| `SOL-CTRL-003`, `SOL-CTRL-004` (`ETag`/`Idempotency-Key` & Append-Only Audit Hash Chain) | `high-level-design.md` (`ADR-002`, `ADR-005`, `QAS-003`); `data-model.md` | `ARCH-ELEM-003`, `ARCH-ELEM-004`, `ARCH-ELEM-005` | `SOL-COMP-008`, `SOL-COMP-011`, `SOL-COMP-014`, `SOL-DEC-014`, `SOL-DATA-007`, `SOL-DATA-008`, `SOL-DATA-010`; `QA-TOOL-003` and `QA-TOOL-009` DB trigger probe | covered (`02.06` completes triggers/DDL) |
| `SOL-CTRL-005`, `SOL-CTRL-006` (`America/Chicago` ClockProvider & Lease Locking) | `high-level-design.md` (`ADR-005`); `business-rules.md` | `ARCH-ELEM-006`, `ARCH-ELEM-003`, `ARCH-ELEM-004`, `ARCH-ELEM-005` | `SOL-DEC-008`, `SOL-COMP-013`, `SOL-COMP-014`, `SOL-DATA-011`, `SOL-DEC-015`; `QA-TOOL-001` fixed-clock tests and `QA-TOOL-008` | covered |
| `SOL-CTRL-007` (Macro-Free `.xlsx`/`.xlsm` Ingestion & Link-Only Evidence) | `high-level-design.md` (`ADR-004`); `import-spec.md`; `NFR-001` | `ARCH-ELEM-003`, `ARCH-ELEM-002`, `ARCH-ELEM-EXT02`, `ARCH-ELEM-EXT04` | `SOL-COMP-012`, `SOL-INT-005`, `SOL-INT-006`, `SOL-DEC-015`; `QA-TOOL-009` 159-row golden workbook and zip boundary tests | covered |
| `QAS-001`, `QAS-002`, `QR-005`, `QG-004` (Portfolio `≤2s` p95, Save `≤500ms` p95 @ 1,000/200) | `high-level-design.md` (`PAT-001`, `QAS-001`, `QAS-002`); `qa-strategy.md` | `ARCH-ELEM-003`, `ARCH-ELEM-005`, `ARCH-ELEM-002`, `ARCH-ELEM-SYS01` | `SOL-COMP-010`, `SOL-DATA-004`, `SOL-DEPLOY-001`; `QA-TOOL-010` `k6` and `EXPLAIN ANALYZE` | covered (`02.06` completes indexes) |
| `QR-001`, `QR-002`, `QR-003`, `QR-004`, `QG-001`, `QG-002`, `QG-003` | `qa-strategy.md` (`CP-02.03-QA-001`) | `ARCH-ELEM-006`, `ARCH-ELEM-003`, `ARCH-ELEM-004`, `ARCH-ELEM-002`, `ARCH-ELEM-005` | `SOL-OBL-002`, `SOL-OBL-006`, `SOL-DEC-012`; `QA-TOOL-001` through `QA-TOOL-009` | covered |
| Experience Authority (`DESIGN.md`, `global-shell.html`, `QR-006`, WCAG 2.1 AA, Teams Embed) | `stages/design/ui-design/DESIGN.md`; `qa-strategy.md` | `ARCH-ELEM-002`, `ARCH-ELEM-003` (CSP), `ARCH-ELEM-EXT02` | `SOL-COMP-017`, `SOL-COMP-019`, `SOL-COMP-020`, `SOL-COMP-021`, `SOL-INT-005`; `QA-TOOL-002`, `QA-TOOL-004`, `QA-TOOL-005`, `QA-TOOL-006` | covered |
| Operational Observability & 7-Year Compliance (`QAR-005`, `NFR-001`, `NFR-002`) | `requirements-and-flow.md`; `high-level-design.md` (`ADR-006`) | `ARCH-ELEM-003`, `ARCH-ELEM-004`, `ARCH-ELEM-005`, `ARCH-ELEM-SYS01` | `SOL-DEC-010`, `2.4.1` (`AUDIT_RETENTION_YEARS`), `SOL-DEPLOY-001`, `SOL-DEPLOY-002`, `SOL-DEPLOY-003` | covered |
