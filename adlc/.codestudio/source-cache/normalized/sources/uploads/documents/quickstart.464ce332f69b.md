---
sourceKey: INGEST-DEFC7261F92C
originalPath: "stages/00-project-intake/sources/uploads/documents/quickstart.md"
originalSha256: 464ce332f69b52f40742b861734ab3bea31e47d011025df9d8d48585eaadb0ac
extractionTool: code-studio-source-ingestion@1.0.0
authority: derived-cache-only
---

# Normalized source: quickstart.md

# Quickstart: end-to-end acceptance walkthrough

Use in staging after `/speckit.implement` (release gate in the constitution). Preconditions: reference workbook imported (`import-spec.md` §8 counts reconciled); test users exist for each role:

| Test user | Role | Scope |
|---|---|---|
| exec.test | Executive | All |
| pmo.test | PMO Admin | All |
| dm.gouri | DM | Gouriprasad Markondapatnaikuni's book (includes Medline) |
| dm.srinivas | DM | Srinivas Bhoopathi's book (includes Binks, Mortenson) |
| pm.sitaram | PM | Sitaram Bhandaram's engagements (includes PRJ-001 MS Fabric Development Support, Managed Staffing) |
| pm.nikhilproj | PM | a PM with a Project-type engagement in Phase 2–4 |
| am.test | Account Manager | Medline |

## A. Executive drill-down (US1, SC-001)
1. Sign in as exec.test. Home = Executive summary, toggle on **Data**.
2. Verify KPI band shows active engagements, G/A/R, SOW value by currency, Customers with Red, Overdue or unmitigated, Unapproved changes, Awaiting DM approval, Deteriorating — and **no** SOW-ended/ending KPI.
3. Switch to **Digital**, then **Combined**: counts change; Combined shows the note about engagements outside Data/Digital (2 in the reference data).
4. Select **Customers with Red**: table filters, chip appears; remove chip.
5. Group by **BDL**, then **Engagement type**; return to **Customer**.
6. Open **Medline**: engagements listed worst first; Medline RECALL shows R with reason "High issue without credible mitigation: Project timeline overrun, High defects in Functional testing phase" and "PM-reported schedule: Red …".
7. Select that reason: lands on Risks, issues & actions tab with the item highlighted.
8. Breadcrumb back to Medline, then to Executive summary.

## B. Contract end date is informational only (FR-053)
1. Open PRJ-001 (Binks, MS Fabric Development Support; SOW end 2026-09-30, status In Progress).
2. As exec.test: no reason mentions the SOW end; RAG is not Red because of it.
3. As pm.sitaram: an info banner "The SOW end date has passed. Update the end date or close the engagement." is visible.

## C. Monthly review for Managed Staffing (US2, US3, US8)
1. pm.sitaram opens PRJ-001 → stepper shows Stage 1 Handover (Not assessed), Stage 2 Onboarding (Not assessed), Stage 3 Steady state · Monthly.
2. Answer all 7 controls; set 3.2 (customer feedback) to **N/A** → justification required; enter it.
3. Set 3.3 (attrition backfill, critical) to **No** → deviation form + exception request required; complete it.
4. Submit → status "Submitted for DM approval"; dm.srinivas receives a notification.
5. dm.srinivas opens Approvals → review summary shows 1 critical failure needing decision. Try Approve without authorizing → blocked. Authorize, approve.
6. Engagement remains active; stage shows "Approved"; pm.sitaram selects **Start next monthly review** → review #2 opens empty; history shows review #1 snapshot.

## D. Project phase gate with rejection (US2, US3)
1. pm.nikhilproj answers the current phase with one **Later** → Submit blocked with the item listed.
2. Resolve, submit. DM rejects with comment "Add evidence for CI/CD" → phase "Changes required" with comment shown to PM.
3. PM adds evidence link, resubmits; DM approves → next phase unlocks; Phase snapshot visible.

## E. Backfill a pre-onboarding phase (FR-030)
1. pm.sitaram opens Stage 1 Handover (Not assessed) on PRJ-001, answers all controls, submits.
2. dm.srinivas approves → Stage 1 Approved; current stage remains Stage 3.

## F. Register and credible mitigation (US6, BR-5)
1. Add a High risk without plan → save blocked.
2. Add plan "Weekly checkpoint with customer; fallback agreed", due in 5 days → engagement shows A "High risk …".
3. Edit due date to 8 days ago → R "… without credible mitigation" and R overdue; item appears in Executive KPI "Overdue or unmitigated".

## G. Change control (US7)
1. Raise CR "Re-baseline +21 days", effort +900 h, material, not started → A "Material change awaiting approval".
2. As DM, record approval (approver "J. Ortiz (CIO)", today) → approved baseline end shifts by 21 days; slip recalculates.

## H. Status update (US8)
1. pm.sitaram submits a status update with Budget "Off Track – …" → R reason "PM-reported budget: off track". Submit another with "On Track – …" → reason disappears; both updates in history.

## I. Engagement type change (US11 #3)
1. dm.srinivas changes PRJ-001 from Managed Staffing to Managed Capacity with a reason → stepper shows Capacity stages; answers retained; audit event recorded; source "set manually".
2. Re-run import of the reference workbook → PRJ-001 remains Managed Capacity.

## J. Import idempotency (US9, SC-007)
1. pmo.test uploads the reference workbook → preview: 0 new, 0 updated, 159 unchanged (or only intended changes).
2. Upload a copy with one changed SOW value → preview lists exactly that field change; apply; audit shows it.

## K. Audit and permissions (US10, constitution III/IV)
1. As am.test, request an engagement outside Medline via URL → 404.
2. Attempt to PATCH an audit event via API → refused.
3. As exec.test, export the customer table → file rows equal on-screen rows.

## L. Accessibility spot check
Keyboard-only: navigate summary → customer → engagement → answer a control → submit. All statuses readable without color.
