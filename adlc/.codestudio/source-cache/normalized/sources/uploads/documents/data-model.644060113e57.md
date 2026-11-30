---
sourceKey: INGEST-870C6B80CDD6
originalPath: "stages/00-project-intake/sources/uploads/documents/data-model.md"
originalSha256: 644060113e5791475d6ae3fddbaa3b25a1042367d024c38433424031f1f11cdc
extractionTool: code-studio-source-ingestion@1.0.0
authority: derived-cache-only
---

# Normalized source: data-model.md

# Data Model: Delivery Governance Platform

Logical model, storage-agnostic. Types: `uuid`, `string(n)`, `text`, `int`, `decimal(p,s)`, `date` (calendar date, no time zone), `timestamp` (UTC), `bool`, `enum`, `json`. All tables have `id uuid PK`, `createdAt timestamp`, `createdBy uuid→User`, `updatedAt timestamp`, `updatedBy uuid→User`, `rowVersion` (optimistic concurrency) unless marked *append-only*.

Append-only entities (no update, no delete at API or storage level): **AuditEvent**, **ApprovalRecord**, **PhaseSnapshot**, **HealthSnapshot**, **StatusUpdate**, **EffortSnapshot**, **CapacitySnapshot**, **QualitySnapshot**, **ImportBatch**.

---

## 1. People and access

### User
| Field | Type | Notes |
|---|---|---|
| externalId | string(128) | Identity-provider object ID, unique |
| email | string(256) | unique, lowercase |
| displayName | string(200) | |
| title | string(200) | optional |
| active | bool | deactivate, never delete |
| timeZone | string(64) | optional, IANA |
| notificationPrefs | json | `{eventType: {email: bool}}` |

### RoleAssignment
| Field | Type | Notes |
|---|---|---|
| userId | uuid→User | |
| role | enum(PM, DM, EXEC, ACCOUNT_MANAGER, PMO_ADMIN) | |
| scopeType | enum(ALL, SERVICE_LINES, CUSTOMERS, ASSIGNED) | PM/DM = ASSIGNED; ACCOUNT_MANAGER = CUSTOMERS; EXEC = ALL or SERVICE_LINES |
| scopeValues | json | list of service-line IDs or customer IDs |
| validFrom / validTo | date | |

Effective PM/DM scope comes from `Engagement.pmId` / `Engagement.dmId` (and assignment history).

---

## 2. Reference data (managed by PMO Admin)

### ReferenceValue
| Field | Type | Notes |
|---|---|---|
| listType | enum(SERVICE_LINE, TERRITORY, BDL, ENGAGEMENT_MODEL, CUSTOMER_EXPECTATION, BILLING_MODEL, CURRENCY, GOVERNANCE_CADENCE, AI_BENEFIT, BUDGET_STATUS, SCHEDULE_STATUS, HEALTH_STATUS, EVIDENCE_TYPE, REG_CATEGORY) | |
| code | string(64) | stable key |
| label | string(200) | display (matches workbook values for imported lists) |
| sortOrder | int | |
| active | bool | |
| attributes | json | e.g., SERVICE_LINE: `{summaryGroup: "data"|"digital"|null}`; BDL: `{personName}` |

### SummaryGroup (executive toggle)
| key | label | serviceLineCodes |
|---|---|---|
| data | Data | [D&A] |
| digital | Digital | [Digital Experience] |
| combined | Combined | all |

### ClassificationRule
Ordered rows implementing `business-rules.md` §1: `order int, expectationMatch {op: contains|startsWith, value}, modelMatch {op, value}|null, engagementType enum`.

### Settings
Single document, versioned. Keys and defaults: `business-rules.md` §6. Each change writes AuditEvent with diff.

---

## 3. Customers and engagements

### Customer
| Field | Type | Notes |
|---|---|---|
| name | string(200) | unique by normalized key |
| normalizedKey | string(200) | lowercase alphanumerics only; unique |
| aliases | json | alternative names (e.g., "Deere and Company" → John Deere) |
| territoryCode | string(64)? | |
| bdlCode | string(64)? | |
| accountManagerUserIds | json | |
| active | bool | |

### Engagement
| Field | Type | Notes |
|---|---|---|
| code | string(16) | `PRJ-001` sequential, unique, immutable |
| name | string(300) | |
| customerId | uuid→Customer | |
| serviceLineCode | string(64) | → ReferenceValue SERVICE_LINE |
| engagementModelCode | string(64) | |
| customerExpectationCode | string(64) | delivery ownership |
| engagementType | enum(PROJECT, MANAGED_CAPACITY, MANAGED_SERVICE, MANAGED_STAFFING) | |
| engagementTypeSource | enum(SUGGESTED, MANUAL, IMPORT) | MANUAL never overwritten by import |
| methodology | enum(AGILE, WATERFALL, HYBRID)? | Project only |
| billingModelCode | string(64) | T&M, Fixed Cost |
| currencyCode | string(8) | |
| sowValue | decimal(18,2)? | |
| startDate / endDate | date? | validation: end > start; year 2000–2100 |
| status | enum(NOT_STARTED, IN_PROGRESS, ON_HOLD, CLOSED, CANCELLED) | |
| active | bool | derived: status in (NOT_STARTED, IN_PROGRESS, ON_HOLD) |
| pmId / dmId | uuid→User | |
| territoryCode / bdlCode | string? | default from Customer |
| accountManagerUserId | uuid? | |
| governanceCadenceCode | string | Weekly, Bi-Weekly, Monthly, Quarterly, Adhoc, N/A |
| aiBenefitCode | string? | |
| scopeStatement | text? | |
| templateId / templateVersion | string / int | current control template |
| currentPhaseSlot | int 0–6 | |
| forecastEndDate | date? | project go-live or engagement end forecast |
| closure | json? | `{date, reason, deliveredOnTimeScopeBudget: YES|NO|NA, finalCsat, lessonsLink}` |
| dataQualityFlags | json | list of `{code, field, message}` |
| fieldCorrections | json | `{field: {sourceValue, correctedValue, by, at, note}}` — kept on re-import |
| source | json? | `{importBatchId, sheet, row}` |
| reopenException | json? | `{ref, reason, at, by}` while a reopened gate is pending |

### AssignmentHistory
`engagementId, role (PM|DM), userId, from date, to date?, changedBy, reason`.

### Baseline (1 per engagement, original)
| Field | Type | Notes |
|---|---|---|
| engagementId | uuid | unique |
| version | int | 1 |
| approvedOn | date? | customer approval of baseline (Phase 1 / Stage 2) |
| approvedByUserId | uuid? | who recorded it |
| startDate / endDate / goLiveDate | date? | goLive = end of P5 for projects |
| effortHours | decimal? | |
| sowValue | decimal? | copy at approval |
| inScope / outOfScope / deliverables | json (string[]) | |
| locked | bool | true after approval; edits only via ChangeRequest or PMO correction |

### ChangeRequest
| Field | Type |
|---|---|
| engagementId, crNumber (`CR-01` per engagement), title, scopeImpact text, scheduleDays int, effortHours decimal, valueImpact decimal?, material bool, workStarted bool |
| status enum(DRAFT, PENDING_CUSTOMER_APPROVAL, APPROVED, REJECTED, WITHDRAWN) |
| customerApprover string, approvalDate date (≤ today), approvalRef string, internalApproverUserId uuid, rejectReason text |

### DecisionLogEntry
`engagementId, date, type enum(DECISION, RISK_ACCEPTANCE), title, impact text, status enum(RECORDED, PENDING, APPROVED, REJECTED)`.

### Milestone
| Field | Type | Notes |
|---|---|---|
| engagementId | uuid | |
| name | string(200) | |
| phaseSlot | int | |
| kind | enum(KICKOFF, DESIGN, BUILD, SIT, UAT, GOLIVE, CLOSURE, OTHER) | |
| major | bool | |
| isContractEnd | bool | excluded from RAG (FR-053) |
| plannedDate / forecastDate / actualDate | date? | |

---

## 4. Templates (versioned configuration)

### ControlTemplate
`templateKey (adm-standard, capacity, service, staffing), version int, engagementType, name, description, status enum(DRAFT, ACTIVE, RETIRED), publishedAt`. Unique (templateKey, version).

### PhaseDefinition
`templateId, slot int 0–6, applies bool, name, shortName, weight int, recurring enum(NONE, MONTHLY)?, exitCriteria text`.

### ControlDefinition
`phaseDefinitionId, controlId string (stable, e.g., ms6.billing), position int, text, critical bool, naAllowed bool, evidenceRecommended bool, evidenceType code?, methodologies json?`.

Seed content: `control-catalog.md`.

---

## 5. Execution

### PhaseInstance
| Field | Type | Notes |
|---|---|---|
| engagementId, slot | | unique together |
| status | enum(LOCKED, NOT_STARTED, IN_PROGRESS, SUBMITTED, CHANGES_REQUIRED, APPROVED, IMPORTED, NA) | state machine `business-rules.md` §2.5 |
| templateVersion | int | version used for this phase/period |
| plannedStart / plannedEnd | date? | |
| backfill | bool | answering a pre-onboarding phase |
| currentPeriod | int | 1 for non-recurring; increments for recurring |
| startedAt / submittedAt / approvedAt | timestamp? | of current period |
| approverUserId | uuid? | DM by default; reassignable (FR-044) |

### Response (one per control per period)
| Field | Type | Notes |
|---|---|---|
| phaseInstanceId, period, controlId | | unique together |
| answer | enum(YES, NO, NA, LATER) | |
| comment | text? | required for NA; optional otherwise |
| plannedDate | date? | required for LATER |
| evidenceUrl | string(2048)? | https only |
| evidenceType | code? | |
| deviationId | uuid? | when NO |
| answeredBy / answeredAt | | |

Every change to a Response also writes AuditEvent; responses of approved periods are read from PhaseSnapshot.

### PhaseSnapshot *(append-only)*
`phaseInstanceId, period, approvedAt, approvedBy, comment, responses json (full copy incl. evidence), deviations json, exceptions json, templateVersion`.

### Deviation
| Field | Type |
|---|---|
| engagementId, code (`PRJ-001-D01`), phaseSlot, period, controlId, critical bool |
| title text, impact enum(SCOPE, SCHEDULE, QUALITY, ARCHITECTURE, SECURITY, DEPENDENCY, OTHER), severity enum(LOW, MEDIUM, HIGH, CRITICAL) |
| correctiveAction text, owner string (user name or external), ownerUserId uuid?, targetDate date, escalation enum(NOT_ESCALATED, TO_DM, TO_EXECUTIVE, TO_CUSTOMER) |
| status enum(OPEN, CLOSED), closedAt, closeNote |
| exceptionRequest text?, exceptionStatus enum(NONE, REQUESTED, APPROVED, DECLINED), exceptionDecidedBy, exceptionDecidedAt, exceptionNote |

### ApprovalRecord *(append-only)*
`engagementId, phaseSlot?, period?, action enum(SUBMITTED, APPROVED, REJECTED, REOPENED, EXCEPTION_APPROVED, EXCEPTION_DECLINED, CR_APPROVED, CR_REJECTED, OVERRIDE_SET, OVERRIDE_CLEARED, APPROVER_REASSIGNED, ENGAGEMENT_TYPE_CHANGED), actorUserId, actorRole, at, comment, summary json`.

---

## 6. Register, status and metrics

### RegisterItem
| Field | Type |
|---|---|
| engagementId, code (`PRJ-001-R01`, `-I`, `-D`, `-A` by type), type enum(RISK, ISSUE, DEPENDENCY, ACTION), category enum(GENERAL, RESOURCES, TECHNICAL, COMMERCIAL, CUSTOMER) |
| title text, severity enum, owner string, ownerUserId uuid?, targetDate date?, plan text, escalation enum |
| status enum(OPEN, CLOSED), closedAt, closeNote, source enum(APP, IMPORT) |

### StatusUpdate *(append-only)*
`engagementId, periodEnd date, overallHealth enum(GOOD, WARNING, CRITICAL), budgetStatus code, scheduleStatus code, risksText text, csatValue decimal?, csatScale int?, csatText string?, csatDate date?, escalations int, postProdDefects int, scopeCreepWithoutCr enum(YES, NO, NA), comments text, submittedBy, submittedAt`.

### EffortSnapshot / CapacitySnapshot / QualitySnapshot *(append-only)*
- Effort: `engagementId, asOf date, actualHours, etcHours`.
- Capacity: `engagementId, asOf, plannedFte decimal, currentFte decimal, openRoles json`.
- Quality: `engagementId, asOf, openCriticalDefects int, openHighDefects int, passRatePct decimal?`.

### HealthSnapshot *(append-only)*
`engagementId, weekStart date, rag enum(G,A,R), computedRag, dimensions json {scope, schedule, quality, risk, dependency, resources, effort, governance}, reasons json`.

### Override
`engagementId, rag enum, reason text, expiresOn date, computedAtSet enum, authorizedRedOverride bool, setBy, setAt, clearedBy?, clearedAt?, clearReason?`.

---

## 7. Platform

### AuditEvent *(append-only)*
| Field | Type |
|---|---|
| at timestamp, actorUserId, actorRole, impersonatedBy uuid? |
| engagementId uuid?, entityType string, entityId uuid?, phaseSlot int? |
| action string (e.g., `response.recorded`, `phase.submitted`, `phase.approved`, `deviation.updated`, `cr.approved`, `settings.changed`, `import.applied`) |
| detail text (human readable), before json?, after json? |
| requestId string (trace) |

Integrity: store a hash chain (`prevHash`, `hash`) per day or use storage with immutability guarantees; a daily integrity check verifies no gaps (SC-006).

### ImportBatch *(append-only)*
`fileName, workbookModifiedAt, workbookModifiedBy, tabsUsed json, tabsIgnored json, rowsRead, created, updated, unchanged, missing json, duplicatesSkipped json, invalidValues json, appliedBy, appliedAt, status enum(PREVIEWED, APPLIED, FAILED)`.

### Notification
`userId, eventType, engagementId?, title, body, deepLink, createdAt, readAt?, emailSentAt?`.

---

## 8. Relationships (summary)

```
Customer 1─* Engagement 1─1 Baseline
Engagement 1─* PhaseInstance 1─* Response (per period)
PhaseInstance 1─* PhaseSnapshot
Engagement 1─* Deviation, RegisterItem, ChangeRequest, DecisionLogEntry, Milestone
Engagement 1─* StatusUpdate, EffortSnapshot, CapacitySnapshot, QualitySnapshot, HealthSnapshot, Override
Engagement 1─* ApprovalRecord, AuditEvent
ControlTemplate 1─* PhaseDefinition 1─* ControlDefinition
User 1─* RoleAssignment; Engagement *─1 User (pm), *─1 User (dm)
```

## 9. Indexes and query patterns
- Executive summary: engagements by (active, serviceLine) with latest computed health → maintain a **materialized `EngagementHealth`** row per engagement (rag, computedRag, dimensions, reasons, counts, trend) updated on change and by the daily job; group views aggregate this table.
- Queue: PhaseInstance by (status = SUBMITTED, approverUserId).
- Register: by (engagementId, status), (status, targetDate).
- Audit: by (engagementId, at desc), (at desc), (actorUserId, at desc).

## 10. Validation summary
- Dates: valid calendar dates with year 2000–2100; end > start; approvalDate ≤ today; override expiry in (today, today + overrideMaxDays].
- Strings: trimmed; max lengths as above; evidence URLs must be `https://`.
- Numbers: non-negative for hours, FTE, counts, SOW value; pass rate 0–100.
- Enumerations: only active reference values accepted for new data; inactive values retained on old records.
