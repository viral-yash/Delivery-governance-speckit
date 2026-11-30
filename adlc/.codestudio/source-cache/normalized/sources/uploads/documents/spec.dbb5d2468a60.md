---
sourceKey: INGEST-74F39EC27259
originalPath: "stages/00-project-intake/sources/uploads/documents/spec.md"
originalSha256: dbb5d2468a60f0dcca4031075a114006bfc7bc1f3873b2fbc0ee005a3c9ac0d3
extractionTool: code-studio-source-ingestion@1.0.0
authority: derived-cache-only
---

# Normalized source: spec.md

# Feature Specification: Delivery Governance Platform

**Feature Branch**: `001-delivery-governance-platform`
**Created**: 2026-11-02
**Status**: Draft (ready for `/speckit.clarify`)
**Input**: "Build a web application used by all Delivery Managers (DMs) and Project Managers (PMs) to govern application development, modernization, staffing, capacity and support engagements. PMs complete short, engagement-specific phase-gate checklists; DMs approve or reject each gate; leadership sees a customer-level, drill-down view of delivery health computed from objective rules. The application replaces the 2026 Delivery Dashboard Excel workbook as the system of record after a one-time import."

**Companion documents** (normative; same folder): `business-rules.md` (health rules, gating, classification), `control-catalog.md` (all control sets), `data-model.md`, `ux-spec.md` (screens), `import-spec.md` (workbook migration), `contracts/api.md`, `quickstart.md`. Where this spec says "as defined in X", X is binding.

---

## Context

The organisation runs ~160 engagements across ~60 customers, two main service lines (Data & Analytics, Digital Experience), ~8 DMs and ~50 PMs. Today DMs maintain one Excel workbook with a tab per DM. Leadership cannot see, in under a minute, which customers and engagements are at risk, why, and what is being done. Delivery fundamentals (baseline agreed, controls in place, change control, approvals) are not verified consistently.

A working prototype exists (single-page app with sample and real data). It validated: customer-first drill-down, service-line toggle, engagement-specific control sets, monthly steady-state reviews, rule-based RAG with explanations, workbook import with preview. This spec productionises that prototype for all DMs and PMs.

## Glossary

| Term | Meaning |
|---|---|
| Engagement / Project | One SOW-level unit of delivery for one customer. Used interchangeably in this spec. |
| Engagement type | Governs which lifecycle and controls apply: **Project**, **Managed Capacity**, **Managed Service**, **Managed Staffing** (see `business-rules.md` §1). |
| Phase / Stage | A gate in the lifecycle. Projects have Phases 0–6; other types have Stages 1–3. |
| Control | A Yes/No question in a phase checklist. Critical controls cannot pass without a DM-authorized exception. |
| Deviation | Record created when a control is answered No. |
| Register item | Risk, Issue, Dependency or Action logged on a project. |
| RAG | Red / Amber / Green health computed by rules. |
| Steady-state review | Recurring (monthly) checklist for the final stage of Staffing, Capacity and Service engagements. |
| Approved baseline | Original baseline plus approved change requests. |

## Roles

| Role | Typical user | Scope |
|---|---|---|
| **PM** | Project Manager | Projects where they are the assigned PM |
| **DM** | Delivery Manager | Projects where they are the assigned DM (their "book") |
| **Executive** | Delivery head, VP, BU head | All projects (optionally limited to service lines) |
| **Account Manager** | Account/client partner | Read-only, projects of customers they manage |
| **PMO Admin** | PMO | All projects; configuration, users, imports |

A person may hold several roles (e.g., DM on some projects and PM on others). Permissions are defined in FR-090 to FR-099.

---

## User Scenarios & Testing *(mandatory)*

### User Story 1 — Leadership sees customer health and drills to the cause (Priority: P1)

An Executive opens the app and sees a portfolio summary for the selected service line (Data, Digital, Combined), with critical KPIs and a table of customers ranked worst first. Selecting a customer shows its engagements with the rules that make each Red or Amber, the lead corrective action, owner and due date, and whether the DM has approved the current gate. Selecting a reason opens the exact failing control, register item or change request.

**Why this priority**: This is the primary business outcome: identify in under 30 seconds which customers and engagements are at risk, why, who owns the fix and whether the gate is approved.

**Independent Test**: Load the reference dataset (`quickstart.md`), sign in as Executive, and answer the five questions in SC-001 for three named customers without opening more than three screens each.

**Acceptance Scenarios**:
1. **Given** the Executive opens the app, **When** the home page loads, **Then** the Data service line is selected and the summary shows active engagements, customer count, Green/Amber/Red split, SOW value by currency, customers with a Red engagement, overdue or unmitigated items, unapproved changes and pending DM approvals for Data only.
2. **Given** the summary is shown, **When** the user switches the toggle to Digital or Combined, **Then** both the KPIs and the customer table recalculate for that selection without a page reload.
3. **Given** the customer table, **When** the user selects the "Customers with Red" KPI, **Then** the table is filtered to customers with ≥1 Red engagement in the selected service line and a removable filter chip is shown.
4. **Given** the customer table grouped by Customer, **When** the user switches grouping to Delivery Manager, BDL, Engagement type or Service line, **Then** rows regroup with the same columns and sorting.
5. **Given** a customer row, **When** selected, **Then** the customer page lists its active engagements worst first, each with RAG, trend, Scope/Schedule/Quality indicators, top three reasons, current phase/stage status, lead action (owner, due date) and DM-approval state; closed engagements are listed separately with their outcome.
6. **Given** a reason "Critical control failed without authorized exception: …", **When** selected, **Then** the project opens on the checklist tab at that phase with the control expanded and highlighted.
7. **Given** Green customers with no issues, **When** the table renders, **Then** they are collapsed behind "Show N Green customers" by default.

---

### User Story 2 — PM completes a phase or stage checklist (Priority: P1)

A PM opens their engagement, sees the lifecycle for its engagement type, and answers the current phase's controls with one click each. A No opens a short deviation form; N/A requires a reason; "Later" requires a planned date. The PM submits the phase for DM approval when everything required is complete.

**Why this priority**: Without PM input there is nothing to govern; this is the core data-capture loop.

**Independent Test**: As a PM with one Project and one Managed Staffing engagement, complete the current checklist for each, including one No on a critical control, and submit both. Verify validation, deviations and submission state.

**Acceptance Scenarios**:
1. **Given** a Managed Staffing engagement, **When** the PM opens the checklist, **Then** the lifecycle shows only Stage 1 Handover, Stage 2 Onboarding and Stage 3 Steady state (monthly), with that type's controls from `control-catalog.md`.
2. **Given** a control, **When** the PM selects Yes/No/N/A/Later, **Then** the answer saves immediately, is attributed to the PM with a timestamp, and the phase moves from Not Started to In Progress on the first answer.
3. **Given** a No answer, **When** recorded, **Then** a deviation is created with an ID and the PM must enter description, impact category, severity, corrective action, owner and target date; for a critical control the PM must also enter an exception request.
4. **Given** a non-critical control, **When** the PM selects N/A, **Then** a justification is required. **Given** a critical control not flagged "N/A allowed", **Then** the N/A option is not offered.
5. **Given** incomplete items (unanswered, Later, missing justification, incomplete deviation), **When** the PM selects Submit, **Then** submission is blocked and a list of the exact items to fix is shown, each linking to the control.
6. **Given** all items complete, **When** the PM submits with an optional note, **Then** the phase becomes "Submitted for DM approval", answers lock, and the DM is notified.
7. **Given** a control answered No earlier, **When** the PM changes it to Yes, **Then** the linked deviation closes with an automatic closure note (or is discarded if it was never completed).
8. **Given** a Yes on a control marked "evidence recommended", **When** no evidence link is provided, **Then** the answer is accepted but counted as "Yes without evidence" in the DM review summary.

---

### User Story 3 — DM reviews and approves or rejects a gate (Priority: P1)

A DM sees all gates awaiting their approval, reviews a summary (controls met, critical failures needing exception decisions, open deviations, Yes without evidence), authorizes or declines exceptions, then approves or rejects with a comment.

**Why this priority**: Gate approval is the control point that makes governance real.

**Independent Test**: Submit a phase containing one critical No with an exception request. As the DM, attempt approval without authorizing the exception (blocked), authorize it, approve; then reject another phase without a comment (blocked) and with a comment (succeeds).

**Acceptance Scenarios**:
1. **Given** submitted phases exist for a DM's projects, **When** the DM opens "Approvals & work", **Then** they see each submission with project, customer, engagement type, phase, submitter, waiting days and the review summary counts.
2. **Given** a submission with open critical exceptions, **When** the DM selects Approve, **Then** each exception must be individually authorized before approval completes.
3. **Given** approval, **When** completed, **Then** the phase answers are frozen as an approved snapshot, an approval record is written, the next applicable phase unlocks (status Not Started), the PM is notified, and the project health recalculates.
4. **Given** the DM selects Reject, **When** the comment is empty or under 10 characters, **Then** rejection is blocked; **When** a comment is provided, **Then** the phase returns to "Changes required", answers unlock for the PM, and the PM is notified with the comment.
5. **Given** the final stage is a recurring (monthly) review, **When** the DM approves it, **Then** the engagement does not close; the review is recorded as period N and the PM can start period N+1.
6. **Given** a submission waiting longer than the approval target (default 3 days), **Then** the engagement shows Amber "Awaiting DM approval for N days".

---

### User Story 4 — Engagement master data maintained in the app (Priority: P1)

Because the app replaces the workbook, DMs and PMO Admins create and maintain engagements: customer, name, service line, BDL, account manager, engagement model, customer expectation (ownership), engagement type, billing model, SOW value and currency, start/end dates, PM, DM, governance cadence and status.

**Why this priority**: The app is the system of record; without master-data maintenance the data goes stale.

**Independent Test**: As a DM, create a new engagement for an existing customer, assign a PM, change its end date, and close it. Verify required fields, lifecycle initialization, scope rules and audit entries.

**Acceptance Scenarios**:
1. **Given** a DM, **When** they create an engagement with the required fields (FR-010), **Then** the engagement type is suggested from the customer-expectation and engagement-model rules (`business-rules.md` §1), the lifecycle is initialized at Phase/Stage 1 Not Started, and the original baseline is captured from the SOW dates and value.
2. **Given** an existing engagement, **When** the DM or assigned PM edits master data, **Then** changes are saved with an audit event showing before/after values; changes to baseline fields (start, end, SOW value, effort) after the baseline is approved require a change request (US7) rather than a direct edit.
3. **Given** a status change to Closed or Cancelled, **When** saved with a closure reason and outcome (delivered on time/scope/budget Yes/No, CSAT), **Then** the engagement becomes read-only, leaves active KPIs and appears under the customer's closed list.
4. **Given** a PM is replaced, **When** the DM reassigns the PM, **Then** the new PM gains edit rights immediately, the old PM loses them, and history is retained.
5. **Given** a customer name entered that closely matches an existing customer (case/punctuation-insensitive), **Then** the user is prompted to pick the existing customer to avoid duplicates.

---

### User Story 5 — Project health and detail view (Priority: P2)

Any authorized user opens an engagement and sees: health (computed RAG with Scope, Schedule, Quality and supplementary indicators for Risks, Dependencies, Resource capacity, Effort/budget), why it has that status, trend over recent weeks, milestones (baseline vs forecast vs actual), upcoming and overdue items, engagement details, PM-reported status, and evidence links.

**Why this priority**: Explains every executive number; required for drill-down but builds on P1 data.

**Independent Test**: For the reference project "Medline RECALL", verify the listed reasons, indicator states and links match `quickstart.md`.

**Acceptance Scenarios**:
1. **Given** a project, **When** opened, **Then** the header shows customer, service line, engagement type, billing model, PM, DM, SOW period, the computed RAG (and any override with its computed value) and the trend (Improving/Stable/Deteriorating/New).
2. **Given** rules fired, **When** the Health tab renders, **Then** each reason shows level, dimension and a link to its source record.
3. **Given** a PM, **When** they update forecast dates, effort (actual + estimate to complete), team capacity (planned vs current FTE, open roles) or quality figures (critical/high defects, pass rate), **Then** values save with an audit event and indicators recalculate.
4. **Given** an Executive, **When** they apply an override, **Then** they must choose a status, give a reason and an expiry ≤ 30 days; overriding Red to a better status requires an explicit authorization tick; the computed status remains visible.

---

### User Story 6 — Risk, issue, dependency and action register (Priority: P2)

PMs and DMs log and manage material items with severity, owner, target date, mitigation/resolution plan and escalation status. Checklist deviations appear in the same register.

**Independent Test**: Add a High risk without a plan (blocked), with a plan (succeeds), make it overdue, verify it appears in the executive "Overdue or unmitigated" KPI and on the customer page.

**Acceptance Scenarios**:
1. **Given** a new High or Critical item, **When** saved without a mitigation plan of at least one sentence, **Then** save is blocked with a specific message.
2. **Given** an open High/Critical item without a credible mitigation (`business-rules.md` §5), **Then** it is flagged "No credible mitigation" and the project turns Red.
3. **Given** the register, **When** filtered by type, status, flag (overdue / no credible mitigation / escalated), **Then** results update immediately.
4. **Given** an item, **When** closed, **Then** a resolution note is required and the item moves to Closed with timestamp.

---

### User Story 7 — Baseline and change control (Priority: P2)

The original baseline (scope statement, in/out of scope, deliverables, milestones, effort, start/end, SOW value) is fixed once approved. Changes are raised as change requests with scope, schedule and effort impact; the DM records the customer approver and approval date; only approved changes adjust the approved baseline.

**Independent Test**: Raise a CR with +21 days and +900 hours, verify baseline unchanged and project Amber ("Material change awaiting approval"); approve it; verify approved baseline shifts and schedule variance recalculates.

**Acceptance Scenarios**:
1. **Given** a CR with "work already started" and not approved, **Then** the project is Red "Unapproved change being delivered".
2. **Given** the DM records approval, **When** customer approver and approval date (not future) are entered, **Then** the CR is Approved, an approval record is written and the approved baseline = original + sum of approved CR impacts.
3. **Given** the Baseline tab, **Then** it shows Original | Approved changes | Current approved baseline | Pending changes | Forecast | Variance for go-live/end date, effort and scope.

---

### User Story 8 — Monthly steady-state reviews and periodic status update (Priority: P2)

For Managed Staffing, Capacity and Service engagements, the final stage is a monthly review. Separately, each PM submits a short periodic status update (overall health, budget status, schedule status, top risk/issue text, CSAT, escalations, post-production defects, comments) at the engagement's governance cadence.

**Independent Test**: Approve a monthly review, advance the clock 36 days, verify Amber "Monthly review overdue"; start the next period; submit a status update with Budget "Off track" and verify Red with reason "PM-reported budget: off track".

**Acceptance Scenarios**:
1. **Given** an approved monthly review, **When** the PM selects "Start next monthly review", **Then** a new period opens with empty answers and the previous period is kept in history.
2. **Given** the last approved review is older than the review cycle (default 35 days), **Then** the engagement is Amber with a link to the review.
3. **Given** a status update is due per cadence (weekly / bi-weekly / monthly), **When** not submitted within cadence + 3 days, **Then** the PM sees it as overdue in "My work" and the DM sees it in their queue. (It does not change RAG.)
4. **Given** a submitted status update, **Then** the PM-reported values feed the rules in `business-rules.md` §4.6 and appear on the project page with their date.

---

### User Story 9 — One-time migration from the 2026 Delivery Dashboard workbook (Priority: P2)

A PMO Admin uploads the workbook, previews what will be created, fixes or excludes problem rows, and applies the import. After go-live, the same import can onboard additional DM workbooks before they are retired; it never overwrites governance data.

**Independent Test**: Import the reference workbook; verify 159 engagements, 56 people, account-name normalization, classification counts and data-quality flags match `import-spec.md` §8.

**Acceptance Scenarios**:
1. **Given** a workbook, **When** uploaded, **Then** only delivery-manager tabs (tabs with Account and Project/Operation columns and no Delivery Manager column) are read; summary/dashboard tabs are listed as ignored.
2. **Given** the preview, **Then** it shows new / updated / unchanged / not-in-workbook counts, per-project field changes, duplicates skipped, invalid values (e.g., a year outside 2000–2100) and new people to create.
3. **Given** "Apply", **Then** records are written idempotently, an import batch record and audit events are written, and a re-import of the same file results in zero changes.
4. **Given** a field corrected in the app, **When** a later import still has the original wrong value, **Then** the correction is kept.

---

### User Story 10 — Audit trail and exports (Priority: P3)

Authorized users view the audit trail (global for Executive/PMO, project-scoped for others), filter by project, user, action and date, and export the portfolio, customer view, register and audit trail to Excel/CSV.

**Acceptance Scenarios**:
1. **Given** any change, **Then** an audit event appears within 5 seconds with actor, role, timestamp, project, phase, action and detail.
2. **Given** an export request, **Then** the file contains exactly the rows visible under current filters and the user's scope, with a generated-at timestamp.
3. **Given** any user, **When** they attempt to edit or delete an audit event via UI or API, **Then** the action is refused.

---

### User Story 11 — PMO administration (Priority: P3)

The PMO Admin manages users and role assignments, RAG thresholds, control templates per engagement type (versioned), evidence types, classification rules, service-line groupings for the executive toggle, and reference lists (territories, BDLs, account managers, currencies).

**Acceptance Scenarios**:
1. **Given** a threshold change, **Then** validation enforces Red > Amber where pairs exist, all projects recalculate, and an audit event records old → new values.
2. **Given** a template edit, **Then** a new template version is created; phases already in progress keep their version until approved; new phases use the new version.
3. **Given** a DM or PMO Admin changes a project's engagement type, **Then** a reason is required, existing answers are retained, lifecycle and planned dates are re-planned per `business-rules.md` §2.4, and the change is audited and marked "set manually".

---

### User Story 12 — Notifications and reminders (Priority: P3)

Users receive notifications for: phase submitted (DM), approved/rejected (PM), exception decided (PM), monthly review due/overdue (PM, DM), status update overdue (PM), register item due in 3 days / overdue (owner if a user, PM), override expiring (Executive).

**Acceptance Scenarios**:
1. **Given** a phase is submitted, **Then** the DM receives an in-app notification immediately and an email (or Teams message, per configuration) within 5 minutes, containing a deep link to the review.
2. **Given** a user, **When** they open notification preferences, **Then** they can mute email per event type but cannot mute in-app notifications for approvals assigned to them.

---

### Edge Cases

- Engagement with no start or end date: lifecycle cannot be planned; show a data-quality flag "Start/end date missing" (Amber, Governance) and place the engagement at its first stage; PM/DM can fix dates.
- End date before start date (seen in source data): reject on entry; on import flag as invalid and keep the corrected value if one exists.
- Date with an impossible year (e.g., 0206): treat as invalid, never as a valid date.
- SOW end date has passed but status is still In Progress: show an informational prompt to the PM/DM on the project page ("Update the end date or close the engagement"). This MUST NOT change RAG and MUST NOT be shown as a risk or KPI in leadership views (business decision 2026-11-02).
- Two engagements with the same customer and name (separate SOWs): treated as distinct records; import matches on customer + name + start/end dates.
- PM leaves the company: DM reassigns; open items owned by that PM are listed for reassignment.
- Phase submitted and DM is on leave: PMO Admin can reassign the approver; the reassignment is audited.
- Approved phase must be corrected: only Executive or PMO Admin can reopen, only the latest approved phase, with exception reference and reason; the previous snapshot is retained.
- Engagement type changed after answers exist: answers are retained; controls not in the new set stop counting; approved snapshots are never changed.
- Concurrent edits to the same project: last write wins per field for master data; checklist answers are per-control so two users answering different controls do not conflict; the UI shows a toast when another user changed the open record.
- Currency mix: SOW values are summed per currency, never converted (unless FX conversion is enabled in a later release).
- User with no role assignment: sees an empty state explaining how to request access.
- Very large customers (e.g., 20+ engagements): customer page paginates or virtualizes the list beyond 50 rows.

---

## Requirements *(mandatory)*

### Functional Requirements

#### A. Identity, roles and scope
- **FR-001**: Users MUST sign in with corporate single sign-on; the app MUST NOT store passwords.
- **FR-002**: The system MUST support the roles PM, DM, Executive, Account Manager and PMO Admin, assignable per user, with multiple roles per user.
- **FR-003**: PM and DM scope MUST be derived from project assignments; Account Manager scope from customer assignments; Executive scope is all projects or a configured set of service lines; PMO Admin is all projects.
- **FR-004**: Every API request MUST be authorized server-side against role and scope; out-of-scope records MUST be indistinguishable from non-existent records (HTTP 404).
- **FR-005**: The system MUST provide a "View as" capability for PMO Admin only, for support purposes, clearly bannered and audited. (No persona switcher for other users.)

#### B. Engagement master data (system of record)
- **FR-010**: The system MUST allow DMs (for their book) and PMO Admins to create engagements with required fields: customer, engagement name, service line, engagement model, customer expectation (delivery ownership), billing model, SOW currency, SOW value, start date, end date, PM, DM, governance cadence, status. Optional: territory, BDL, account manager, AI benefits, description/scope statement, in-scope and out-of-scope items, deliverables, contract notes.
- **FR-011**: The system MUST maintain Customers as first-class records (name, aliases, account manager(s), territory, BDL) and prevent near-duplicate names (normalized comparison).
- **FR-012**: The system MUST suggest the engagement type from customer expectation and engagement model per `business-rules.md` §1 and allow the creator to accept or change it with a reason.
- **FR-013**: Engagement status values MUST be: Not Started, In Progress, On Hold, Closed, Cancelled. Closing requires closure date, reason, outcome (delivered on time, scope and budget: Yes/No/N/A), final CSAT (optional) and lessons-learned link (optional).
- **FR-014**: Edits to master data MUST be audited with before/after values. After the baseline is approved, start/end date, SOW value and effort changes MUST go through a change request (FR-060) except corrections of data-entry errors by PMO Admin, which require a reason and are flagged "Correction".
- **FR-015**: The system MUST record PM/DM reassignment history with effective dates.

#### C. Lifecycle, controls and checklists
- **FR-020**: The system MUST support four engagement types, each with its own lifecycle and control set as defined in `control-catalog.md`: Project (Phases 0–6), Managed Capacity, Managed Service and Managed Staffing (Stages 1–3 each, Stage 3 recurring monthly).
- **FR-021**: Non-applicable phases MUST NOT be displayed in the lifecycle stepper; numbering MUST be "Phase n" for Projects and "Stage n" for other types.
- **FR-022**: A phase MUST NOT accept answers until the previous applicable phase is Approved or "Not assessed" (pre-onboarding); locked phases are viewable read-only.
- **FR-023**: Answers MUST be one of Yes, No, N/A, Later (not yet due). N/A MUST be offered for non-critical controls and for critical controls flagged "N/A allowed"; N/A requires a justification. Later requires a planned completion date and blocks submission.
- **FR-024**: Each control MAY carry an evidence link (URL) and evidence type (Project plan, Architecture approval, Repository/pipeline, Test report, Customer acceptance, Deployment approval, Other). Controls flagged "evidence recommended" MUST display the recommended type.
- **FR-025**: A No answer MUST create a deviation requiring: description, impact category (Scope, Schedule, Quality, Architecture, Security, Dependency, Other), severity (Low, Medium, High, Critical), corrective action, owner, target date, escalation status. A No on a critical control additionally requires an exception request.
- **FR-026**: Submission MUST be blocked until every applicable control is answered (not Later), N/A answers are justified and deviations are complete; the blocking list MUST link to each item.
- **FR-027**: Submitted phases MUST lock answers until approved or rejected.
- **FR-028**: Approved phases MUST store an immutable snapshot of all answers, evidence, deviations and exception decisions at approval time.
- **FR-029**: Reopening an approved phase MUST be limited to Executive and PMO Admin, to the most recently approved phase whose next phase has not been submitted, and MUST require an exception reference and justification; the prior snapshot MUST be retained; the next phase re-locks; the project is flagged Amber "Phase gate reopened".
- **FR-030**: For engagements onboarded mid-flight, phases before the current one MUST be marked "Not assessed" and MUST be backfillable by the PM and approvable by the DM without moving the current phase.
- **FR-031**: Recurring stages MUST support periods: approving period N keeps the engagement active; the PM or DM can start period N+1 which opens empty answers; all prior periods are retained and viewable.
- **FR-032**: Project-type engagements MAY carry a delivery methodology (Agile, Waterfall, Hybrid) that adds the methodology-specific controls listed in `control-catalog.md`.
- **FR-033**: The PMO Admin MAY exclude a specific control for a specific engagement with a reason; excluded controls are shown struck-through with the reason and do not count.

#### D. Approvals and exceptions
- **FR-040**: DMs MUST see a queue of submitted phases for their book with waiting days and a review summary (controls met, critical failures needing decision, authorized exceptions, open deviations, Yes without evidence).
- **FR-041**: Approval MUST require each open critical exception in the phase to be authorized; DMs MAY also authorize or decline exception requests at any time before submission.
- **FR-042**: Rejection MUST require a comment of at least 10 characters and returns the phase to "Changes required".
- **FR-043**: Every submission, approval, rejection, exception decision, reopen and override MUST create an immutable approval record (actor, role, timestamp, phase, comment, summary).
- **FR-044**: PMO Admin MUST be able to reassign the approver of a pending submission (e.g., DM absence), with reason, audited.

#### E. Health rules and indicators
- **FR-050**: The system MUST compute project RAG and dimension indicators (Scope, Schedule, Quality, Risks & issues, Dependencies, Resource capacity, Effort/budget, Governance) using the rules in `business-rules.md` §4, recalculated on every relevant change and at least daily for time-based rules.
- **FR-051**: Each computed status MUST expose its list of reasons (level, dimension, text, source reference).
- **FR-052**: Health MUST NOT be derived from checklist completion percentage.
- **FR-053**: SOW/contract end dates MUST NOT contribute to RAG and MUST NOT appear as risks, KPIs or highlights in leadership views. (They may appear as information on the project page and in the PM's own work list.)
- **FR-054**: The system MUST store a weekly snapshot of each project's computed RAG and dimension states to drive trend indicators (Improving / Stable / Deteriorating / New) using a configurable look-back (default 3 weeks).
- **FR-055**: Executive overrides MUST require status, reason, expiry ≤ configured maximum (default 30 days), and explicit authorization when overriding Red to a better status; overrides auto-expire.

#### F. Baseline and change control
- **FR-060**: Change requests MUST capture: title, scope impact (text), schedule impact (days), effort impact (hours), cost/value impact (optional, currency), material (Y/N), work started (Y/N), status (Draft, Pending customer approval, Approved, Rejected, Withdrawn), customer approver, approval date, approval reference, internal approver.
- **FR-061**: The approved baseline MUST equal the original baseline plus the sum of approved CR impacts; the original baseline MUST NOT be edited after approval.
- **FR-062**: Decision log entries (Decision, Risk acceptance) MUST be recordable separately from CRs.

#### G. Register
- **FR-070**: Register items MUST have type (Risk, Issue, Dependency, Action), category (General, Resources, Technical, Commercial, Customer), title, severity, owner (user or free-text external owner), target date, mitigation/resolution plan, escalation status (Not escalated, Escalated to DM, Escalated to Executive, Escalated to customer), status (Open, Closed), closure note.
- **FR-071**: High and Critical items MUST have a plan of at least 12 characters at save time.
- **FR-072**: Deviations MUST appear in the register as type "Deviation" with a link to their control; their escalation can be changed from the register.

#### H. Periodic status and metrics
- **FR-080**: PMs MUST be able to submit a periodic status update with: overall health (Good, Warning, Critical), budget status, schedule status (using the same option lists as the workbook, see `import-spec.md` §4), top risks/issues text, CSAT (value + scale + date or "not requested/pending"), customer escalations count, post-production defects count, comments.
- **FR-081**: PMs MUST be able to update forecast dates per milestone, mark milestones achieved, and record effort (actual hours, estimate to complete), capacity (planned FTE, current FTE, open roles) and quality metrics (open critical defects, open high defects, test pass rate).
- **FR-082**: All periodic values MUST be stored as dated history (not overwritten) and the latest values used by rules.

#### I. Executive and DM views
- **FR-090**: The home page for Executive and Account Manager roles MUST be the Executive summary defined in `ux-spec.md` §3; for DMs it MUST default to the same view filtered to their book with a toggle to "All" if they hold Executive scope; for PMs it MUST default to "My work".
- **FR-091**: The Executive summary MUST provide a service-line toggle (Data, Digital, Combined) configurable by the PMO Admin (mapping of service-line values to toggle options) and default to the first option.
- **FR-092**: The grouped table MUST support grouping by Customer, Delivery Manager, BDL, Engagement type and Service line, with columns defined in `ux-spec.md` §3.4, sorted worst first, Green groups collapsed by default.
- **FR-093**: KPI tiles MUST act as filters on the grouped table and be clearly shown as active.
- **FR-094**: Group pages (customer, DM, BDL, …) MUST list active engagements worst first with reasons that deep-link to the cause, a register panel (High/Critical, overdue or unmitigated) and closed engagements with outcomes.
- **FR-095**: Header MUST show the data freshness: last change time and, during migration, the source workbook and its last-saved time.

#### J. Import and migration
- **FR-100**: PMO Admin MUST be able to upload .xlsx/.xlsm workbooks and run the import defined in `import-spec.md` with preview, per-row issues, and apply.
- **FR-101**: Import MUST be idempotent and MUST NOT overwrite checklist answers, approvals, exceptions, app-created register items, change requests or overrides.
- **FR-102**: Each import MUST create an ImportBatch record (file name, workbook last-saved time and author, tabs used, counts, user, time) and audit events per changed project.
- **FR-103**: After cut-over, the PMO Admin MUST be able to disable workbook import (setting) so the app is the sole source of record.

#### K. Audit, exports, notifications
- **FR-110**: All state-changing operations MUST write an append-only audit event; audit events MUST NOT be updatable or deletable through any interface.
- **FR-111**: Users MUST be able to export the current grouped table, project list, register and audit trail (scope-filtered) to .xlsx and .csv.
- **FR-112**: The system MUST send in-app notifications and email (or Teams, per configuration) for the events in User Story 12, with deep links; users MAY mute email per event type.

#### L. Administration
- **FR-120**: PMO Admin MUST manage users, role assignments and scopes; deactivating a user preserves their history.
- **FR-121**: PMO Admin MUST manage RAG thresholds (`business-rules.md` §6) with validation, versioning and audit.
- **FR-122**: PMO Admin MUST manage control templates per engagement type as versioned documents (phases/stages, names, weights for date planning, recurrence, controls with critical / N/A allowed / evidence type / methodology flags, exit criteria).
- **FR-123**: PMO Admin MUST manage reference lists: service lines and their toggle grouping, territories, BDLs, account managers, currencies, evidence types, engagement models, customer-expectation values and the classification mapping.

### Non-Functional Requirements
- **NFR-001 Performance**: Executive summary and group pages render in ≤ 2 s (p95) for 1,000 active engagements and 200 concurrent users; checklist answer save ≤ 500 ms (p95).
- **NFR-002 Availability**: 99.5% during business hours (08:00–20:00 in US Central and India Standard Time).
- **NFR-003 Security**: OWASP ASVS Level 2; encryption in transit (TLS 1.2+) and at rest; secrets in a managed vault; security headers and CSP; dependency scanning in CI.
- **NFR-004 Privacy**: Store only business contact data for people (name, email, role). No personal data in logs beyond user ID.
- **NFR-005 Accessibility**: WCAG 2.1 AA; RAG uses shape + text; keyboard operable; visible focus.
- **NFR-006 Browser support**: Latest two versions of Edge, Chrome, Safari; Microsoft Teams desktop/web tab if embedded.
- **NFR-007 Data retention**: Audit events and approval records retained ≥ 7 years; closed engagements retained ≥ 7 years after closure.
- **NFR-008 Observability**: Structured logs, request tracing, health endpoint, error alerting.
- **NFR-009 Time zones**: Store timestamps in UTC; display in the user's local time zone; date-only fields (SOW dates, due dates) are calendar dates without time zone.
- **NFR-010 Localization**: English UI; number and date formats follow the user's browser locale; currencies displayed with code/symbol.

### Key Entities *(full definitions in `data-model.md`)*
- **User**, **RoleAssignment**: people and their roles/scopes.
- **Customer**: client organisation; has aliases, account managers, territory, BDL.
- **Engagement (Project)**: SOW-level delivery unit; master data, engagement type, template version, current phase, status.
- **Baseline / ChangeRequest / DecisionLogEntry**: original baseline, changes and decisions.
- **Milestone**: planned / forecast / actual dates.
- **ControlTemplate (versioned) → PhaseDefinition → ControlDefinition**: configuration per engagement type.
- **PhaseInstance → ReviewPeriod → Response**: per-engagement execution of phases and recurring periods.
- **Deviation**, **ExceptionDecision**: No answers and their exception handling.
- **ApprovalRecord**: immutable gate decisions.
- **RegisterItem**: risks, issues, dependencies, actions.
- **StatusUpdate, EffortSnapshot, CapacitySnapshot, QualitySnapshot**: dated PM-reported and measured values.
- **HealthSnapshot**: weekly computed RAG per engagement.
- **Override**: executive status override.
- **AuditEvent**: append-only log.
- **Settings**, **ReferenceList**, **ImportBatch**, **Notification**.

---

## Success Criteria *(mandatory)*

### Measurable Outcomes
- **SC-001**: In usability testing, 9 of 10 executives identify, within 30 seconds per customer, (a) which engagements are Red/Amber, (b) why, (c) the corrective action, (d) its owner and due date, (e) whether the DM approved the current gate.
- **SC-002**: A PM completes a routine monthly review or a phase with no deviations in ≤ 5 minutes (median) and ≤ 10 minutes (p90).
- **SC-003**: Within 60 days of go-live, ≥ 90% of active engagements have their current phase/stage checklist started, and ≥ 80% of submitted gates are decided by the DM within 3 business days.
- **SC-004**: The Excel workbook is retired within 30 days of go-live; 100% of active engagements are maintained in the app.
- **SC-005**: Every Red/Amber status in leadership views has at least one reason linking to a source record (automated check: 100%).
- **SC-006**: Zero audit events or approval records modified or deleted (verified by integrity check).
- **SC-007**: Import of the reference workbook reproduces the expected counts in `import-spec.md` §8 exactly, and a second import of the same file reports zero changes.
- **SC-008**: Performance targets in NFR-001 met in a load test with 1,000 engagements and 200 concurrent users.

## Assumptions
- Corporate identity provider supports SSO for all DMs/PMs (including India-based staff) and provides group membership for role mapping.
- Evidence documents live in the corporate document repository (e.g., SharePoint/OneDrive); the app stores links only.
- Effort, defect and FTE figures are entered by PMs in release 1; integrations with timesheet, test-management and resourcing systems are later releases.
- SOW values are reported in their SOW currency; no FX conversion in release 1.
- The executive service-line toggle starts with Data (Data & Analytics (D&A)) and Digital (Digital Experience) and Combined.
- Customer-expectation and engagement-model value lists match the workbook's "List Value" tab (`import-spec.md` §4).

## Out of Scope (release 1)
- Financial actuals, invoicing, margin and revenue recognition.
- Resource management/allocation (beyond FTE counts and open roles).
- Integrations with timesheets, ITSM, test management, CRM (designed for later via API).
- Mobile native apps (responsive web only).
- Customer-facing access.

## Dependencies
- Corporate SSO and directory groups.
- Email/Teams notification channel and sender identity.
- Hosting environment chosen in `/speckit.plan` (see `plan-input.md`).

## Open Questions (resolve in `/speckit.clarify`; defaults in brackets will be used if not answered)
1. Notification channel: email, Teams, or both? [Both; Teams if available, else email]
2. Should Account Managers be able to log register items (e.g., commercial risks) or remain read-only? [Read-only]
3. Status update cadence default when governance cadence is "Adhoc" or "N/A"? [Monthly]
4. Should Executive scope be limited by service line for some executives? [Yes, configurable per user]
5. Retention period for closed engagements and audit beyond 7 years? [7 years]
