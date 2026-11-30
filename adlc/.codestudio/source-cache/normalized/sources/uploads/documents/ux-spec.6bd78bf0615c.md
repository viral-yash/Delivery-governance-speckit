---
sourceKey: INGEST-8DEFFDB6C7D3
originalPath: "stages/00-project-intake/sources/uploads/documents/ux-spec.md"
originalSha256: 6bd78bf0615cc590d41660ea0e09aeefdaf0f5ac3a49e10337e78c2dd6a16d4a
extractionTool: code-studio-source-ingestion@1.0.0
authority: derived-cache-only
---

# Normalized source: ux-spec.md

# UX Specification: Delivery Governance Platform

Normative companion to `spec.md`. Describes screens, navigation, components and states. A working prototype of these screens exists and can be shared with the implementation team as a visual reference; this document is authoritative where they differ.

## 1. Design principles
- **Summary → group → engagement → cause.** Every level answers "what is wrong, why, who owns it, is the gate approved".
- **One click per control.** Answers are segmented buttons; details expand inline.
- **Status is shape + word + color.** Green ● "Green", Amber ▲ "Amber", Red ◆ "Red". Never color alone.
- **Restrained enterprise palette.** Neutral slate background, one accent (steel blue), semantic G/A/R colors only for status. Light and dark themes.
- **Typography.** A grotesque display face for headings, a neutral sans for body, a monospace for IDs and dates. Tabular numerals in tables and KPIs.
- **Density.** Executive views fit KPIs + top of table in the first 1,000 px of a 1,440 px wide screen.

## 2. Global layout and navigation
- Sticky top bar: product name, primary nav, data-freshness indicator, user menu (name, roles, notification bell, theme, sign out).
- Primary nav (shown per role):
  - **Executive summary** (Exec, Account Manager, DM, PMO)
  - **My work** (PM, DM): my submissions, rejections, monthly reviews due, status updates due, my overdue items
  - **Approvals** (DM, PMO; badge = pending count)
  - **Engagements** (DM, PMO): searchable list with filters, "New engagement" button
  - **Audit trail** (Exec, PMO; others see project-level audit only)
  - **Data import** (PMO; hidden when import disabled)
  - **Settings** (PMO; read-only for Exec)
- Breadcrumbs on drill-down pages: `Executive summary / <Group value> / <Engagement code>`.
- Deep links: every engagement, phase, control, register item and CR has a URL (e.g., `/engagements/PRJ-108/checklist/6#ms6.billing`, `/engagements/PRJ-108/register#PRJ-108-I01`).

## 3. Executive summary (home)

### 3.1 Header
Eyebrow "Executive summary · <date>", title "Delivery health by <group dimension>", one-line instruction; right side: data freshness ("Updated 10:42 by <user>"; during migration also "Workbook saved <time>").

### 3.2 Portfolio summary panel
- Panel header: "Portfolio summary · <Data|Digital|Combined>" + segmented toggle **Data | Digital | Combined** (configurable groups; default first).
- KPI band (7 columns desktop, 4 tablet, 2 phone):
  1. **Active engagements · customers** (span 2): G/A/R counts with shapes; SOW value by currency (e.g., "$15M · ₹20M · C$2.1M").
  2. **Customers with Red** — "8 / 41", subtext "10 Red engagements". Filter: groups with R > 0.
  3. **Overdue or unmitigated** — count; subtext "x overdue · y no plan". Filter.
  4. **Unapproved changes** — pending CRs + scope creep without CR. Filter.
  5. **Awaiting DM approval** — submitted gates. Filter.
  6. **Deteriorating** — engagements worse than N weeks ago. Filter.
- KPI tiles toggle filters (pressed state + chip above the table). No contract-end/SOW-end KPI (FR-053).
- Note under panel when Combined includes engagements outside the named lines.

### 3.3 Grouped table
- Panel header "<Group plural> by health", subtitle, and a segmented control **Customer | Delivery Manager | BDL | Engagement type | Service line**.
- Filter row: active filter chips with remove buttons; "x of y <groups>".
- Rows: worst first; Green groups collapsed behind "Show N Green <groups> with no issues".

### 3.4 Columns
| Column | Content |
|---|---|
| Group | worst-status badge + name |
| Engagements | count |
| Health | stacked bar R/A/G with counts inside segments |
| Scope · Sched · Quality | three mini counters (number of engagements non-green per dimension) |
| Main issue | worst engagement name + its top reason |
| Actions | overdue + unmitigated count (red if > 0) |
| Pending | chips: "n approval", "n change" |
| Delivery managers | (Customer grouping only) |
| SOW value | per currency |

Row click → group page. Keyboard: rows are focusable; Enter opens.

## 4. Group page (customer, DM, BDL, engagement type, service line)
- Breadcrumb; title = group value; meta lines (Customer: delivery managers, account managers, BDL; others: customers).
- KPI band: Active engagements G/A/R + closed count; SOW value; Overdue or unmitigated; Pending decisions (approvals + changes).
- **Engagements** list (worst first). Each row has 3 columns:
  1. RAG badge + trend tag; name; code · engagement type; PM (and DM); Scope/Schedule/Quality mini indicators.
  2. Top 3 reasons as links (deep link to cause), "+N more".
  3. Current phase/stage label + status badge; SOW period and value; lead action (type, plan, owner, due date with overdue styling); DM approval state.
- **Risks, issues and actions** table: High/Critical, overdue or unmitigated items across the group; row → item.
- **Closed and cancelled**: name, status, SOW period, on time/scope/budget, CSAT, RAG at close.

## 5. Engagement page
Header: eyebrow (customer · service line · engagement type · billing model · status if closed), name, meta (PM, DM, SOW period, approved end/go-live, forecast with +days), right side: trend tag + large RAG badge, computed-from note or override note, Override button (Exec).

Lifecycle stepper: only applicable phases; each step shows label ("PHASE 3" / "STAGE 2 · MONTHLY"), short name, status badge, date line (Approved <date> / Due <date> / Before onboarding / n reviews).

Tabs:
1. **Health & overview**
   - Health panel: Scope, Schedule, Quality (large) + Risks & issues, Dependencies, Resource capacity, Effort/budget (small), weekly sparkline + trend; "Why this status" list (links).
   - Milestones table: name (Major tag), baseline, forecast (editable date for PM/DM), actual, status (Achieved / Overdue / Forecast late / Planned), "Mark achieved". Contract end milestone shown with an "Info" tag, no overdue styling.
   - Upcoming and overdue (30 days).
   - Right column: Engagement details; Latest PM status update (with date, "Submit status update" button for PM); Effort, capacity & quality (Update button); Control evidence library grouped by type; Engagement type and controls (type, template, workbook values, change type selector for DM/PMO).
   - Info banner for PM/DM only when end date has passed and status is In Progress: "The SOW end date has passed. Update the end date or close the engagement." (no RAG effect).
2. **Checklist** (see §6)
3. **Risks, issues & actions** (register; filters: Open/Closed/All, type, flag; Add item; Edit/Escalate; Close)
4. **Baseline & changes** (baseline position table; change requests with Record approval / Reject for DM; baseline scope and deliverables; milestones)
5. **Status updates** (history list; new update form for PM)
6. **Approvals & history** (approval timeline incl. superseded snapshots and review periods; decision log; project audit trail)

## 6. Checklist
- Phase header: eyebrow "<Engagement type> · <Phase/Stage label> · Monthly review #n", phase name, status badge, planned window, result chips (Yes/No/N/A/Later counts; Yes without evidence), progress bar + %, actions (Submit for DM approval; Reopen by exception; Start next monthly review).
- Exit-criteria strip.
- Callouts by state: Locked, Not assessed (backfill allowed), Submitted (waiting), Changes required (DM comment), Approved snapshot, Reopened, read-only for non-PM.
- DM review panel (when DM is approver): summary stats and Approve / Reject.
- Filter chips: All controls | Needs attention | Deviations | Critical only.
- Control row: number (e.g., 3.2), text, tags (Critical control, Evidence: <type>, methodology), segmented answer (Yes | No | N/A | Later — N/A hidden on critical controls without N/A allowed), expand chevron with indicator dot (warning if required info missing).
- Expanded body: comment/justification; evidence type + URL (open link); planned date (Later); deviation box (description, impact, severity, target date, corrective action, owner, escalation, exception request for critical; DM "Authorize exception"/"Decline" buttons); "Last answered by … at …".
- Submit blocked → amber panel listing each issue as a link to the control.

## 7. Approvals (DM)
Two lists: "Awaiting your approval" (cards with review summary + Review button) and "Returned for changes" (with DM comment). PMO sees all and can reassign approver.

## 8. My work (PM)
Table of my engagements: current phase/stage, progress, result chip, planned gate date, RAG, next action ("Answer 4 controls", "Submit status update", "Start next monthly review"). Lists: my items due in 14 days; rejections; status updates due.

## 9. Engagements list (DM, PMO)
Search (name, code, customer, PM, DM), filters (customer, PM, DM, BDL, territory, service line, engagement type, phase, RAG, status, overdue only, include closed), columns as prototype "All projects" table, "New engagement" and "Export".

## 10. Forms
- **New/Edit engagement**: sections Customer & ownership (customer picker with create, service line, engagement model, customer expectation → suggested engagement type with explanation, BDL, territory, account manager), Commercial (billing model, currency, SOW value), Schedule (start, end, governance cadence), People (PM, DM), Scope (statement, in/out of scope, deliverables). Inline validation; summary of errors at top on submit.
- **Status update**: overall health, budget status, schedule status (workbook option lists), risks/issues text, CSAT (value + scale or state), escalations, post-production defects, scope creep without CR, comments. Pre-filled with the previous update; "No change" quick action.
- **Change request**, **Register item**, **Override**, **Reopen**, **Close engagement**, **Change engagement type**: modal dialogs with required-field validation and specific error messages; Escape closes; focus trapped.

## 11. Data import (PMO)
Last import card; upload drop zone (.xlsx/.xlsm); preview (counts chips, tabs used/ignored, expandable lists: updated with field diffs, new, not in workbook, duplicates, invalid values); Apply with progress bar; result banner; "How import works" notes; setting to disable import after cut-over.

## 12. Settings (PMO; Exec read-only)
RAG thresholds form with validation; "How status is decided" explainer; control sets viewer/editor per engagement type (segmented toggle; draft → publish version); reference lists; summary-group mapping; users and roles; classification rules table.

## 13. States and feedback
- Loading skeletons for tables and KPI band; never blank screens.
- Empty states with next step (e.g., "No engagements yet — create one or import the workbook").
- Toasts for success ("Phase submitted. The DM has been notified."), errors with cause and fix.
- Optimistic UI for checklist answers with rollback on failure.
- Read-only banner when the user lacks write scope.

## 14. Accessibility and responsiveness
WCAG 2.1 AA; focus visible; skip-to-content; all interactive elements reachable by keyboard; charts have text equivalents; tables scroll horizontally inside their container on small screens (page never scrolls sideways); minimum touch target 32 px.
