---
sourceKey: INGEST-E405E1D276E7
originalPath: "stages/00-project-intake/sources/uploads/documents/api.md"
originalSha256: a9759ea1e3ea01b702d34bbaeba72fcae942739161034a36785f7a9acd32cdbd
extractionTool: code-studio-source-ingestion@1.0.0
authority: derived-cache-only
---

# Normalized source: api.md

# API Contract (stack-neutral)

JSON over HTTPS, base path `/api/v1`. Authentication: bearer token from corporate SSO. All endpoints enforce role + scope server-side (FR-004); out-of-scope resources return **404**. The implementation may generate an OpenAPI 3.1 document from this contract during `/speckit.plan`.

## Conventions
- IDs: UUID; engagements also addressable by `code` (`PRJ-001`).
- Dates `YYYY-MM-DD`; timestamps ISO-8601 UTC.
- Concurrency: `ETag` / `If-Match` on mutable resources → **412** on conflict.
- Errors: `{ "error": { "code": "VALIDATION_FAILED", "message": "…", "details": [{ "field": "targetDate", "message": "Target date is required." }] } }`. Codes: VALIDATION_FAILED (400), UNAUTHENTICATED (401), FORBIDDEN (403, action not allowed on an in-scope resource), NOT_FOUND (404), CONFLICT (409, state machine violation), PRECONDITION_FAILED (412).
- Pagination: `?cursor=&limit=` (default 50, max 500) → `{ items, nextCursor }`.
- Every mutating call writes AuditEvent(s); response header `X-Request-Id`.

## Me
| Method | Path | Notes |
|---|---|---|
| GET | `/me` | user, roles, scopes, notification prefs |
| PATCH | `/me/preferences` | notification prefs, theme |

## Executive views
| GET | `/summary?group=data|digital|combined` | KPIs per `ux-spec.md` §3.2 |
|---|---|---|
| GET | `/groups?by=customer|dm|bdl|engagementType|serviceLine&summaryGroup=…&filter=red|actions|changes|approvals|deteriorating` | grouped rows per §3.4 incl. `mainIssue {engagementId, text, ref}` |
| GET | `/groups/{by}/{key}` | group page: meta, KPIs, engagements (with health + reasons), register items, closed engagements |

## Engagements
| Method | Path | Roles | Notes |
|---|---|---|---|
| GET | `/engagements?search=&customerId=&pmId=&dmId=&bdl=&serviceLine=&engagementType=&status=&rag=&overdue=&includeClosed=` | all (scoped) | list with health summary |
| POST | `/engagements` | DM, PMO | create; returns suggested engagement type if not provided |
| GET | `/engagements/{id}` | scoped | master data, baseline, current phase, health (rag, computedRag, override, reasons[], dimensions, trend) |
| PATCH | `/engagements/{id}` | DM (book), PM (assigned, limited fields), PMO | master-data edits; baseline-locked fields → 409 `BASELINE_LOCKED` unless PMO correction with `reason` |
| POST | `/engagements/{id}/close` | DM, PMO | `{status: CLOSED|CANCELLED, date, reason, deliveredOnTimeScopeBudget, finalCsat?, lessonsLink?}` |
| POST | `/engagements/{id}/engagement-type` | DM (book), PMO | `{type, reason}` → re-plan per BR-2.4 |
| POST | `/engagements/{id}/reassign` | DM, PMO | `{role: PM|DM, userId, reason}` |
| GET | `/engagements/{id}/health/history` | scoped | weekly snapshots |
| POST | `/engagements/{id}/override` | EXEC | `{rag, reason, expiresOn, authorizeRedOverride}`; DELETE with `{reason}` clears |

## Lifecycle and checklist
| Method | Path | Roles | Notes |
|---|---|---|---|
| GET | `/engagements/{id}/phases` | scoped | applicable phases with status, label, planned dates, periods |
| GET | `/engagements/{id}/phases/{slot}` | scoped | definition (controls), responses for current period, deviations, validation issues, result label, snapshot if approved |
| PUT | `/engagements/{id}/phases/{slot}/responses/{controlId}` | PM (assigned) | `{answer, comment?, plannedDate?, evidenceUrl?, evidenceType?}`; returns response + created/closed deviation; 409 if phase not editable |
| PATCH | `/engagements/{id}/deviations/{deviationId}` | PM, DM | deviation fields incl. exceptionRequest, escalation |
| POST | `/engagements/{id}/deviations/{deviationId}/exception-decision` | DM (book) | `{decision: APPROVE|DECLINE, note}` (note required for DECLINE) |
| POST | `/engagements/{id}/phases/{slot}/submit` | PM | `{note?}`; 400 with `details[]` = blocking issues (BR-2.7) |
| POST | `/engagements/{id}/phases/{slot}/approve` | DM (approver) | `{comment?, authorizeExceptionIds: []}`; 400 if any open critical exception not included |
| POST | `/engagements/{id}/phases/{slot}/reject` | DM (approver) | `{comment}` ≥ 10 chars |
| POST | `/engagements/{id}/phases/{slot}/reopen` | EXEC, PMO | `{exceptionRef, reason}` |
| POST | `/engagements/{id}/phases/{slot}/next-period` | PM, DM | recurring stages only |
| POST | `/engagements/{id}/phases/{slot}/approver` | PMO | `{userId, reason}` |
| GET | `/approvals?mine=true` | DM, PMO | queue with review summaries |

## Register, baseline, changes
| GET/POST | `/engagements/{id}/register` | list (filters: type, status, flag) / create (PM, DM) |
|---|---|---|
| PATCH | `/engagements/{id}/register/{itemId}` | update (PM, DM) |
| POST | `/engagements/{id}/register/{itemId}/close` | `{note}` |
| GET/PATCH | `/engagements/{id}/baseline` | PATCH allowed until locked; `POST …/baseline/approve` (DM) `{customerApprovedOn}` locks it |
| GET/POST | `/engagements/{id}/change-requests` | create (PM, DM) |
| POST | `/engagements/{id}/change-requests/{crId}/approve` | DM `{customerApprover, approvalDate, approvalRef?}` |
| POST | `/engagements/{id}/change-requests/{crId}/reject` | DM `{reason}` |
| GET/POST | `/engagements/{id}/decisions` | decision log |
| GET/POST | `/engagements/{id}/milestones`; PATCH `/milestones/{mid}` | forecast/actual updates (PM, DM) |

## Status and metrics
| GET/POST | `/engagements/{id}/status-updates` | PM creates; list history |
|---|---|---|
| POST | `/engagements/{id}/effort` | `{asOf, actualHours, etcHours}` |
| POST | `/engagements/{id}/capacity` | `{asOf, plannedFte, currentFte, openRoles[]}` |
| POST | `/engagements/{id}/quality` | `{asOf, openCriticalDefects, openHighDefects, passRatePct?}` |

## My work, notifications, audit, export
| GET | `/my-work` | PM/DM work items (BR due items, rejections, reviews due, status updates due) |
|---|---|---|
| GET | `/notifications`; POST `/notifications/{id}/read` | |
| GET | `/audit?engagementId=&actorId=&action=&from=&to=` | EXEC/PMO global; others engagement-scoped |
| POST | `/exports` | `{type: groups|engagements|register|audit, filters, format: xlsx|csv}` → `{downloadUrl}` (scoped) |

## Administration (PMO)
| GET/PUT | `/admin/settings` | thresholds (validation per `business-rules.md` §6) |
|---|---|---|
| GET/POST | `/admin/templates`; POST `/admin/templates/{key}/versions`; POST `…/versions/{v}/publish` | versioned control templates |
| GET/PUT | `/admin/reference/{listType}` | reference lists, summary groups |
| GET/PUT | `/admin/classification-rules` | |
| GET/POST/PATCH | `/admin/users`, `/admin/users/{id}/roles` | |
| POST | `/admin/imports` (multipart file) → preview; POST `/admin/imports/{batchId}/apply`; GET `/admin/imports/{batchId}` | import (FR-100–103) |
| PUT | `/admin/imports/enabled` | `{enabled: false}` after cut-over |

## Health object (shared shape)
```json
{
  "rag": "R", "computedRag": "R",
  "override": null,
  "trend": { "dir": "down", "text": "Deteriorating: Amber 21d ago" },
  "dimensions": { "scope": {"rag":"G","text":"Within approved baseline"}, "schedule": {"rag":"R","text":"Forecast +21d vs approved"},
                   "quality": {"rag":"R","text":"6 critical defects · 3 quality deviations"}, "risk": {...}, "dependency": {...},
                   "resources": {...}, "effort": {...} },
  "reasons": [ { "level": "R", "dimension": "Quality", "rule": "BR-4.2.2",
                 "text": "Critical control failed without authorized exception: Regression suite covers 35% of order flows",
                 "ref": { "type": "control", "phaseSlot": 3, "controlId": "p3.regression" } } ],
  "counts": { "overdue": 1, "noCredibleMitigation": 1, "unapprovedChanges": 1, "openCritical": 3 }
}
```
