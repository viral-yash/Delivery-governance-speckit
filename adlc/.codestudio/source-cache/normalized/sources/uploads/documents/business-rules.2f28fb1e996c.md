---
sourceKey: INGEST-A0A480F2B715
originalPath: "stages/00-project-intake/sources/uploads/documents/business-rules.md"
originalSha256: 2f28fb1e996c9a8d213c60fbec27c6c19b924c965a46726ca2662a1b90fdcceb
extractionTool: code-studio-source-ingestion@1.0.0
authority: derived-cache-only
---

# Normalized source: business-rules.md

# Business Rules: Delivery Governance Platform

Normative companion to `spec.md`. Every rule has an ID used by tests. Thresholds in *italics* are configurable defaults (§6). "Today" means the current calendar date in the server's reference time zone (configurable, default America/Chicago).

---

## 1. Engagement type classification

Engagement type decides lifecycle and controls. It is suggested from two fields and can be changed by a DM (for their book) or PMO Admin with a reason (stored as `engagementTypeSource = manual`). Manual types are never overwritten by import.

**BR-1.1 Classification order** (first match wins; comparisons are case-insensitive, whitespace-normalized):

| # | Customer expectation (delivery ownership) | Engagement model | → Engagement type |
|---|---|---|---|
| 1 | contains "Operation Support Ownership" | any | **Managed Service** |
| 2 | starts with "POD Provisioning" | any | **Managed Capacity** |
| 3 | starts with "Resource Provisioning" | any | **Managed Staffing** |
| 4 | contains "Project Delivery Ownership" | contains "Support" or "Operations" | **Managed Service** |
| 5 | contains "Project Delivery Ownership" | other | **Project** |
| 6 | blank/other | contains "Staff Aug" | **Managed Staffing** |
| 7 | blank/other | contains "Support" or "Operations" | **Managed Service** |
| 8 | anything else | | **Project** |

Reference values (from workbook "List Value"):
- Customer expectations: Resource Provisioning Only; Resource Provisioning with Task Reporting & Delivery Oversight; POD Provisioning with Resource Management; POD Provisioning with Resource Management, Reporting & Delivery Ownership; Project Delivery Ownership; Operation Support Ownership.
- Engagement models: Development/Implementation; Support/Shared Services/Operations; Consulting/Advisory; Infrastructure/Hosting; Staff Augmentation.

Reference result on the 2026 workbook: Project 57, Managed Staffing 73, Managed Capacity 22, Managed Service 7.

---

## 2. Lifecycle

### 2.1 Phases per engagement type

| Type | Applicable slots (display label) | Recurring | Date-planning weights |
|---|---|---|---|
| Project | P0 Handover, P1 Kickoff, P2 Design & Dev, P3 Test & QA, P4 UAT, P5 Cutover, P6 Go-Live & Closure | none | 14, 10, 50, 25, 15, 10, 30 |
| Managed Capacity | S1 Handover (slot 0), S2 Kickoff (slot 1), S3 Steady state (slot 6) | S3 Monthly | 5, 5, 90 |
| Managed Service | S1 Handover (0), S2 Transition (1), S3 Steady state (6) | S3 Monthly | 5, 10, 85 |
| Managed Staffing | S1 Handover (0), S2 Onboarding (1), S3 Steady state (6) | S3 Monthly | 5, 5, 90 |

Implementation note: phases are stored as 7 slots (0–6) for every engagement; non-applicable slots have status `na` and are hidden in the UI. Display label = "Phase n" for Project, "Stage k" (k = position among applicable slots) for other types. Control numbers display as `<n or k>.<control position>`.

### 2.2 Planned phase dates (BR-2.2)
When start (S) and end (E) dates exist and E > S: split [S, E] across applicable phases proportionally to weights. Phase i `plannedStart`/`plannedEnd` are rounded to calendar days. Project go-live date = end of P5; for other types the go-live/end milestone = E. If S or E is missing, planned dates are null and the engagement shows the data-quality flag (BR-4.9.1).

### 2.3 Current phase on creation or onboarding (BR-2.3)
- New engagement created in the app (status Not Started or start date in future): current = first applicable phase, status `not_started`.
- Engagement onboarded mid-flight (import or creation with past start date and status In Progress): current = first applicable phase whose plannedEnd > today, else the last applicable phase; earlier applicable phases get status `imported` ("Not assessed"); later ones `locked`. If dates are missing: current = Project P2 / others S3.
- Closed/Cancelled at onboarding: all applicable phases `imported`, engagement inactive.

### 2.4 Changing engagement type (BR-2.4)
1. Slots not applicable in the new type → `na`, unless they contain answers or approvals (then keep their status, hidden from stepper but kept in history).
2. Slots newly applicable → `imported` if before current phase, else `locked`.
3. If current phase is not applicable in the new type → move to the next applicable slot (or last), set it `in_progress`; earlier untouched applicable slots → `imported`.
4. Re-plan dates per BR-2.2 using the new weights.
5. Answers keyed by control IDs not in the new template are retained but excluded from evaluation.
6. Audit event "Engagement type changed" with from/to and reason.

### 2.5 Phase status state machine (BR-2.5)

```
locked ──(previous applicable phase approved or imported)──▶ not_started
not_started ──(first answer)──▶ in_progress
imported ──(PM backfills first answer)──▶ in_progress [backfill=true]
in_progress / changes_required ──(PM submits, validation passes)──▶ submitted
submitted ──(DM approves)──▶ approved
submitted ──(DM rejects with comment)──▶ changes_required
approved ──(Exec/PMO reopen, latest approved, next not submitted)──▶ in_progress  (snapshot moved to history; next phase → locked)
approved [recurring] ──(PM/DM starts next period)──▶ in_progress (period+1; snapshot to history; answers cleared)
any non-terminal ──(type change makes slot non-applicable)──▶ na
```
Display status "At Risk" is derived (not stored): `in_progress` or `not_started` with a critical control failing without an authorized exception, or (non-backfill) plannedEnd < today.

### 2.6 Gating (BR-2.6)
- A phase accepts answers only if status ∈ {not_started, in_progress, changes_required, imported (backfill)} and the user is the assigned PM and the engagement is active.
- On approval of a non-recurring phase at or after the current phase: next applicable phase → `not_started`, currentPhase advances. If none, the engagement is marked lifecycle-complete (DM is prompted to close it).
- Approving a backfilled (earlier) phase never changes currentPhase.
- On approval of a recurring phase: engagement stays active; `lastReviewApprovedAt` updated.

### 2.7 Submission validation (BR-2.7)
Blocking issues for submit:
1. Unanswered applicable control.
2. Answer = Later (with or without date).
3. N/A without justification; N/A on a critical control not flagged N/A-allowed.
4. No with incomplete deviation (description, impact, severity, action, owner, target date).
5. No on critical control without exception request text.
Non-blocking (shown to DM): Yes without evidence on evidence-recommended controls.

### 2.8 Phase result label (BR-2.8)
Priority: (a) critical failures without authorized exception > 0 → "N critical controls failed" (red); (b) open deviations > 0 → "N open deviations" (amber); (c) all answered and no Later → "All controls met or justified" (green); else "x of y answered".

---

## 3. Deviations and exceptions
- **BR-3.1** Deviation ID = `<ProjectCode>-D<nn>` sequential per engagement.
- **BR-3.2** Changing a No to another answer: if the deviation has no description and no action, delete it; else close it with note "Control re-answered <answer> by <user>".
- **BR-3.3** Exception status: Requested → Approved | Declined (by DM of the engagement, with decision note required when declining). Approved exceptions remain valid for that phase's snapshot.
- **BR-3.4** Default escalation for a deviation on a critical control: "Escalated to DM"; otherwise "Not escalated".

---

## 4. Health rules (RAG)

Each rule produces a reason `{level: R|A, dimension, text, ref}`. Project computed RAG = R if any R reason, else A if any A reason, else G. Reasons are listed R before A.

Dimensions: Scope, Schedule, Quality, Risk (Risk, Architecture, Security, Other), Dependency, Resources, Effort, Governance.

### 4.1 Schedule
- **BR-4.1.1** slip = forecastEnd − approvedBaselineEnd (days), where approvedBaselineEnd = original go-live/end + Σ approved CR schedule days. slip ≥ *redSlipDays (15)* → R; ≥ *amberSlipDays (5)* → A. Text: "Go-live forecast N days beyond approved baseline (date)".
- **BR-4.1.2** Each milestone not achieved with planned < today, excluding the SOW/contract end milestone: major → R, else A. Text: "Major milestone overdue: <name> (planned date)".
- **BR-4.1.3** SOW/contract end date passed → **no RAG effect** (FR-053). The project page shows info "End date passed — update the end date or close the engagement" to PM/DM only.

### 4.2 Deviations
For each open deviation:
- **BR-4.2.1** severity Critical and exception not Approved → R "Critical deviation without approved mitigation: <title>" (dimension = impact).
- **BR-4.2.2** else on a critical control and exception not Approved → R "Critical control failed without authorized exception: <title>".
- **BR-4.2.3** else severity High or Critical → A "<severity> deviation, corrective action in place: <title>".

### 4.3 Register items (open, excluding deviations)
Dimension: Dependency for type Dependency; Resources if category = Resources; Governance for type Action; else Risk.
- **BR-4.3.1** Critical: credible (§5) → A "Critical <type> under mitigation"; not credible → R "Critical <type> without credible mitigation".
- **BR-4.3.2** High: credible → A ("Dependency at risk: …" for dependencies, "High <type>: …" otherwise); not credible → R "… without credible mitigation".

### 4.4 Overdue actions (deviations + register items, open, due < today)
- **BR-4.4.1** count ≥ *overdueActionsRed (3)*, or any High/Critical overdue ≥ *overdueDaysRed (7)* days → R; else count ≥ *overdueActionsAmber (1)* → A. Text: "N actions overdue (M high-severity over D days)".

### 4.5 Scope and change control
- **BR-4.5.1** Unapproved CR (status not Approved/Rejected/Withdrawn) with workStarted → R (Scope) "Unapproved change being delivered: <title>".
- **BR-4.5.2** Unapproved material CR without work started → A "Material change awaiting approval: <title>"; dimension Schedule if the CR has schedule impact and no effort impact or its scope text is "No scope change", else Scope.
- **BR-4.5.3** Latest status update has "Scope creep without CR" = Yes → R (Scope).

### 4.6 PM-reported status (latest StatusUpdate)
- **BR-4.6.1** Schedule status starts "Red" → R (Schedule) "PM-reported schedule: Red"; starts "Amber" → A; "On Hold" (active engagement) → A.
- **BR-4.6.2** Budget status starts "Off Track" → R (Effort); "At Risk" → A.
- **BR-4.6.3** Overall health "Critical" → R (Governance); "Warning" → A.
- **BR-4.6.4** Customer escalations ≥ 1 → A (Governance) "N customer escalations recorded".
- **BR-4.6.5** Post-production defects ≥ 1 → A (Quality).
- **BR-4.6.6** CSAT numeric and value/scale < 0.8 (scale inferred 5 if value ≤ 5 else 10, or explicit "x/y") → A (Quality) "CSAT x below target".
- **BR-4.6.7** Closed engagement with "delivered on time, scope and budget" = No → A (Governance) (affects closed-list display only).

### 4.7 Quality metrics
- **BR-4.7.1** open critical defects ≥ *critDefectsRed (5)* → R; ≥ *critDefectsAmber (1)* → A.

### 4.8 Effort and capacity
- **BR-4.8.1** EAC = actual + ETC; variance% = (EAC − approved effort) / approved effort × 100, where approved effort = baseline effort + Σ approved CR hours. ≥ *effortVarRedPct (20)* → R; ≥ *effortVarAmberPct (10)* → A. Skip if baseline effort is null.
- **BR-4.8.2** capacity gap% = (planned FTE − current FTE) / planned FTE × 100. ≥ *capacityGapRedPct (25)* → R; ≥ *capacityGapAmberPct (10)* → A.

### 4.9 Governance and data quality (active engagements only)
- **BR-4.9.1** Missing start date, end date, PM, engagement model or status → A "Record incomplete: <fields> missing".
- **BR-4.9.2** Current phase `changes_required` → A "<Phase> returned by DM for changes".
- **BR-4.9.3** Current phase submitted for > *approvalSlaDays (3)* days → A "Awaiting DM approval for N days".
- **BR-4.9.4** Current phase not done (not approved/imported/na) and plannedEnd < today → R if days late ≥ redSlipDays else A "Phase gate not satisfied: <Phase> was due <date>". Excluded when plannedEnd equals the SOW end date (end-date rule BR-4.1.3).
- **BR-4.9.5** Answers = Later with planned date < today in current phase → A "N checklist items past planned date".
- **BR-4.9.6** Engagement has an open reopen exception → A "Approved phase gate reopened by exception".
- **BR-4.9.7** Recurring stage approved and last approval older than *reviewCycleDays (35)* → A "Monthly steady-state review overdue: last approved <date>".

### 4.10 Dimension indicators
Each dimension indicator = worst level among reasons in that dimension (G if none). Scope indicator is at least A if any open deviation has impact Scope. Display texts:
- Scope: "N unapproved scope changes · M scope deviations" or "Baseline + N approved CRs" or "Within approved baseline".
- Schedule: "Forecast +N d vs approved" or "N milestones overdue" or "PM-reported: <status>" or "On approved schedule".
- Quality: "N critical defects · M quality deviations" or "Pass rate x%" or "CSAT: x" or "No quality issues recorded".
- Effort: "EAC ±x% vs approved" or "PM-reported: <budget>" or "Not tracked".
- Resources: "current/planned FTE · N open roles" or "Not tracked".
- Dependencies: "N open · M at risk". Risks & issues: "N open · M high+".

### 4.11 Aggregations (group views)
- Group worst status = R if any engagement R, else A if any A, else G.
- Counts: engagements, G/A/R, engagements with any Scope/Schedule/Quality non-green, overdue actions + items without credible mitigation, pending DM approvals (submitted phases including backfills), unapproved changes (unapproved CRs + latest status scope creep = Yes), SOW value summed per currency.
- "Main issue" = top reason of the worst engagement (most reasons, R first).
- Sorting: worst status desc, R count desc, A count desc, engagement count desc, name asc.

---

## 5. Credible mitigation (BR-5)
A register item has a credible mitigation when ALL hold: plan text ≥ 12 characters; owner non-empty; target date set; target date is not more than *overdueDaysRed (7)* days in the past. Deviations are always considered to have a plan (corrective action is mandatory).

---

## 6. Configurable thresholds (defaults)

| Key | Default | Validation |
|---|---|---|
| amberSlipDays | 5 | ≥ 0 |
| redSlipDays | 15 | > amberSlipDays |
| approvalSlaDays | 3 | ≥ 1 |
| overdueActionsAmber | 1 | ≥ 1 |
| overdueActionsRed | 3 | > overdueActionsAmber |
| overdueDaysRed | 7 | ≥ 1 |
| critDefectsAmber | 1 | ≥ 1 |
| critDefectsRed | 5 | > critDefectsAmber |
| effortVarAmberPct | 10 | ≥ 0 |
| effortVarRedPct | 20 | > effortVarAmberPct |
| capacityGapAmberPct | 10 | ≥ 0 |
| capacityGapRedPct | 25 | > capacityGapAmberPct |
| trendLookbackWeeks | 3 | 1–8 |
| reviewCycleDays | 35 | 25–100 |
| upcomingWindowDays | 30 | 7–120 |
| overrideMaxDays | 30 | 1–90 |
| statusUpdateGraceDays | 3 | 0–14 |

---

## 7. Trend (BR-7)
Weekly job (Monday 00:00) stores each active engagement's computed RAG and dimension levels. Trend compares today's computed RAG with the snapshot `trendLookbackWeeks` ago: worse → "Deteriorating", better → "Improving", same → "Stable", no snapshot → "New". Rank G=0, A=1, R=2.

## 8. Overrides (BR-8)
- Only Executive. Fields: status (G/A/R), reason (required), expiry date (today < expiry ≤ today + overrideMaxDays), authorization tick required if computed = R and override ≠ R.
- Effective RAG = override while today ≤ expiry; computed shown alongside. Expired overrides are ignored and an "Override expired" audit event is written by the daily job.
- Clearing an override requires a reason.

## 9. Worked examples (use as unit tests)

| # | Setup | Expected |
|---|---|---|
| T1 | Project, no reasons | G |
| T2 | Critical control No, exception Requested | R "Critical control failed without authorized exception" |
| T3 | Same as T2, exception Approved, deviation severity High | A "High deviation, corrective action in place" |
| T4 | Register High risk, plan "" | R "High risk without credible mitigation"; noMit count 1 |
| T5 | Register High dependency, plan "Weekly checkpoint with customer", due today+5 | A "Dependency at risk" |
| T6 | Register High issue, plan ok, due today−8 | R (credible fails: >7 days overdue) and R overdue (high-severity ≥ 7 days) |
| T7 | Baseline end 2026-11-09, forecast 2026-11-30, no CRs | R slip 21 |
| T8 | T7 + approved CR +21 days | G for slip (0) |
| T9 | CR pending, material, workStarted=false, scope "No scope change", +21 days | A (Schedule) "Material change awaiting approval" |
| T10 | CR draft, workStarted=true | R (Scope) "Unapproved change being delivered" |
| T11 | Latest status update budget "Off Track – …" | R (Effort) |
| T12 | Latest status update schedule "Amber / At Risk …" | A (Schedule) |
| T13 | Staffing engagement, SOW end 2026-09-30, today 2026-11-02, status In Progress, no other issues | **G** (end date never affects RAG); info shown on project page |
| T14 | Current phase submitted 4 days ago | A "Awaiting DM approval for 4 days" |
| T15 | Recurring stage approved 36 days ago | A "Monthly steady-state review overdue" |
| T16 | EAC 23,300 h vs approved 19,080 h | R 22.1% |
| T17 | Planned 14 FTE, current 12 | A 14% gap |
| T18 | Override G on computed R without authorization tick | Rejected (validation error) |
| T19 | Classification: Staff Augmentation + "POD Provisioning with Resource Management" | Managed Capacity |
| T20 | Classification: Support/Shared Services/Operations + "Project Delivery Ownership" | Managed Service |
| T21 | Classification: Development/Implementation + "Resource Provisioning with Task Reporting & Delivery Oversight" | Managed Staffing |
| T22 | Phase submit with one Later answer | Blocked; message lists the control |
| T23 | Approve backfilled Phase 0 while current = Stage 3 | Phase 0 approved; currentPhase unchanged |
| T24 | CSAT "8.3/10" | 0.83 ≥ 0.8 → no reason; "3" → 0.6 → A |
