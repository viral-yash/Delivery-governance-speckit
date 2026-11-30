---
sourceKey: INGEST-CC4196BB6C09
originalPath: "stages/00-project-intake/sources/uploads/documents/plan-input.md"
originalSha256: 8ab28804bcaee6883d2d9ebf12098f4157d734abdef72c1edfef87a994d0edc4
extractionTool: code-studio-source-ingestion@1.0.0
authority: derived-cache-only
---

# Normalized source: plan-input.md

# Plan Input: constraints and decisions for `/speckit.plan`

Paste or reference this file when running `/speckit.plan`. The technology stack is intentionally **not fixed**; the plan must choose one and record the rationale in `research.md`, checking every choice against the constitution.

## 1. Fixed constraints
- Corporate SSO for all users (Microsoft Entra ID is the corporate identity provider; India and US staff). Role mapping from directory groups plus in-app role assignments.
- Users work in Microsoft 365 (Teams, SharePoint, Outlook). The app must be reachable from a browser and embeddable as a Teams tab or SharePoint page link. Evidence lives in SharePoint/OneDrive; the app stores links only.
- The app replaces the 2026 Delivery Dashboard workbook as system of record after a one-time import (`import-spec.md`).
- No dependency on Power BI for any feature.
- Audit trail and approval records must be immutable at the storage/API layer (constitution III).
- Contract/SOW end dates must never drive RAG or leadership highlights (FR-053).
- Scale (3-year horizon): 1,000 active engagements, 5,000 total, 300 named users, 200 concurrent at peak (month-end reviews), 2 M audit events.

## 2. Decisions the plan must make (with criteria)
| Decision | Options to evaluate | Criteria |
|---|---|---|
| Hosting | Corporate cloud tenant (e.g., Azure App Service / Static Web Apps + serverless functions), container platform, or SharePoint Framework (SPFx) front end + cloud API | SSO integration effort, Teams embedding, ops ownership, cost, immutable storage options |
| Front end | SPA framework with a mature accessible component library (e.g., React + Fluent UI to match M365 look) | WCAG 2.1 AA, tables/virtualization, charts with text alternatives, team skills |
| API | Typed backend (TypeScript/Node or C#/.NET) | shared validation with UI, rules engine testability, ecosystem for Excel parsing and Graph |
| Database | Relational (PostgreSQL / Azure SQL) recommended for relational integrity, reporting and append-only audit tables; document stores acceptable only with documented immutability and reporting plan | Constitution III, query patterns in `data-model.md` §9 |
| Rules engine placement | Pure module (no I/O) shared by API (authoritative) and UI (instant preview) | Constitution VI; same results client/server |
| Background jobs | Scheduler for: daily health recompute + override expiry, weekly health snapshots, notification dispatch, export generation, import apply | Reliability, idempotency, observability |
| Notifications | Email via corporate mail service; Teams via bot/webhook/activity feed | Open question 1 in `spec.md` |
| Excel parsing | Library that reads raw cell values and formula caches from .xlsx/.xlsm without executing macros | `import-spec.md` §6 quirks |
| File exports | Server-side .xlsx/.csv generation | Scope filtering, size limits |

## 3. Architecture expectations
- **Modules**: `identity & access`, `engagements & customers`, `templates`, `checklists & approvals`, `register & changes`, `status & metrics`, `health rules engine`, `executive views (read models)`, `import`, `audit`, `notifications`, `admin`.
- **Read model** `EngagementHealth` (materialized per engagement) updated synchronously after each mutation and by the daily job; group views aggregate it (no per-request recomputation for 1,000 engagements).
- **Authorization** in one policy layer: `can(user, action, resource)`; covered by a permission-matrix test (role × action × scope).
- **Audit** written in the same transaction as the change; hash-chained or stored in an append-only/immutable store.
- **Idempotent commands** for submit/approve/reject/import (client supplies idempotency key).
- **Configuration** (templates, thresholds, reference lists) cached with explicit invalidation on publish.

## 4. Permission matrix (summary; authoritative source `spec.md` FR-001–005 and user stories)
| Action | PM (assigned) | DM (book) | Exec | Account Mgr | PMO |
|---|---|---|---|---|---|
| View engagement | ✓ | ✓ | ✓ | ✓ (own customers) | ✓ |
| Create engagement | – | ✓ | – | – | ✓ |
| Edit master data | limited (forecasts, milestones, metrics, scope lists before baseline lock) | ✓ | – | – | ✓ (+ corrections) |
| Answer checklist / submit | ✓ | – | – | – | – |
| Approve / reject / exception decision | – | ✓ (approver) | – | – | reassign approver only |
| Reopen approved phase | – | – | ✓ | – | ✓ |
| Override RAG | – | – | ✓ | – | – |
| Register items, CRs (create/edit) | ✓ | ✓ | – | – | ✓ |
| Approve CR / baseline | – | ✓ | – | – | – |
| Change engagement type | – | ✓ | – | – | ✓ |
| Status update | ✓ | ✓ | – | – | – |
| Audit (global) | – | – | ✓ | – | ✓ |
| Import, settings, templates, users | – | – | read settings | – | ✓ |

## 5. Testing strategy
- Unit: rules engine (all of `business-rules.md` §9 + boundary tests per threshold), classification, date planning, validation.
- Contract: API per `contracts/api.md` (schema + error codes).
- Integration: state machine transitions (BR-2.5) incl. illegal transitions → 409; permission matrix; audit written per mutation.
- Import: golden-file test with the reference workbook (`import-spec.md` §8) + synthetic edge cases (date-formatted SOW values, year 0206, end < start, duplicate SOWs, CRLF comments).
- E2E: one per user story (primary acceptance scenario), plus accessibility scans on each screen.
- Performance: load test per NFR-001.

## 6. Delivery slices (suggested order for `/speckit.tasks`)
1. **Foundation**: SSO, users/roles, reference data, customers, engagements CRUD, audit, templates seeded from `control-catalog.md`.
2. **Checklists & approvals** (US2, US3) + phase state machine.
3. **Rules engine + health read model** (US5) + register (US6) + baseline/CR (US7).
4. **Executive summary & group pages** (US1).
5. **Status updates & monthly reviews** (US8).
6. **Import & migration** (US9) — run the reference import in staging; reconcile counts.
7. **Exports, notifications, admin screens** (US10–12).
8. **Hardening**: performance, accessibility, security review, cut-over runbook.

## 7. Cut-over plan (to include in plan.md)
1. Freeze the workbook (read-only on SharePoint) at T-0.
2. Import in production; PMO reconciles counts with `import-spec.md` §8 and DM sign-off per tab.
3. DMs fix data-quality flags in the app within 5 business days.
4. Disable import (FR-103); archive the workbook.
5. Hypercare 4 weeks: daily PMO check of adoption metrics (SC-003).

## 8. Environments
Dev, Test/Staging (production-like data volume, anonymized copy allowed), Production. Infrastructure as code. CI: lint, type-check, unit, contract, integration, accessibility, dependency and secret scanning; CD with manual approval to production.
