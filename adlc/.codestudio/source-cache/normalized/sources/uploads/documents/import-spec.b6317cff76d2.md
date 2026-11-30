---
sourceKey: INGEST-55738A42BD2B
originalPath: "stages/00-project-intake/sources/uploads/documents/import-spec.md"
originalSha256: b6317cff76d2aec70d4391af4873354079f9ba046b227cfd364e293b10485679
extractionTool: code-studio-source-ingestion@1.0.0
authority: derived-cache-only
---

# Normalized source: import-spec.md

# Import Specification: 2026 Delivery Dashboard workbook

Normative companion to `spec.md` User Story 9 and FR-100 to FR-103. Used for the one-time migration and for onboarding any remaining DM workbooks before cut-over. After cut-over the PMO Admin disables import (FR-103) and the app is the system of record.

## 1. Input
- File types: `.xlsx`, `.xlsm` (macros are never executed), max 25 MB.
- Parsing happens server-side (or client-side with server re-validation). Read raw cell values, not formatted text.

## 2. Tab selection
1. A tab is a **project tab** if a header row contains a cell equal to `Account` (case-insensitive, trimmed) and a cell starting with `Project/Operation` or `Project Name`.
2. Tabs that also contain a `Delivery Manager` column, or are named `Consolidated_Data`, `List Value`, `Report`, `Sheet<n>` are **summary/dashboard tabs** and are ignored (listed in the preview with reason).
3. If no project tab exists, a summary tab with the required columns may be used (preview states this).
4. The **Delivery Manager** for rows on a project tab = the tab name (trimmed). On a summary tab, the `Delivery Manager` column.

Reference workbook: tabs used = Srinivas Bhoopathi, Venkata Muralidhar Vangipurapu, Shreyas Bhagat, Gouriprasad Markondapatnaikuni, S Dinesh Kumar, Nikhil Bhate, Atul Bahl, Seshakishore Kumar Kollipara. Ignored: List Value, Report, Consolidated_Data, Sheet2. (Consolidated_Data is stale: it lacks 25 rows that exist on DM tabs.)

## 3. Column mapping (header match, case-insensitive regex on trimmed header text)

| Target field | Header pattern | Parse |
|---|---|---|
| territory | `^territory` | text |
| bdl | `^bdl$` | text → BDL reference value |
| accountManager | `^account manager` | text → user match by name, else free text |
| customer | `^account$` | text, normalized (§5) |
| name | `^project\s*/\s*operation` or `^project name` | text, collapse whitespace |
| dm (summary tabs only) | `^delivery manager` | text |
| serviceLine | `^service\s*line` | text → SERVICE_LINE |
| engagementModel | `^engagement model` | text |
| customerExpectation | `^customer expectations` | text |
| billingModel | `^billing model` | text |
| pm | `^project manager` | text → user |
| status | `^status$` | Not Started, In Progress, Closed, On Hold, Cancelled; blank → Not Started + data-quality flag |
| currency | `^sow currency` | USD, GBP, Euro→EUR, INR, CAD, AUD |
| sowValue | `^sow value` | number (§6.2) |
| startDate | `^start date` | date (§6.1) |
| endDate | `^end date` | date (§6.1) |
| governanceCadence | `^governance` | Weekly, Bi-Weekly, Monthly, Quarterly, Adhoc, N/A |
| aiBenefits | `^ai benefits` | text |
| overallHealth | `^overall health` | Good, Warning, Critical |
| budgetStatus | `^budget$` | see §4 |
| scheduleStatus | `^schedule$` | see §4 |
| risksIssues | `^risks` | text → register item (§7.4) |
| csat | `^csat rating` | text/number (§6.3) |
| csatDate | `^csat date` | date or text |
| escalations | `escal` or `esclation` (typo in source) | integer; "N/A" → null |
| postProdDefects | `post.?production` | integer; "N/A"/"NA" → null |
| deliveredOnTimeScopeBudget | `^delivered on time` | Yes/YES → YES, No/NO → NO, N/A/NA → NA |
| scopeCreepWithoutCr | `^scope creep` | same as above |
| comments | `^comments` | text, normalize line endings |

## 4. Reference value lists (from "List Value" tab)
- **Budget**: On Track – Spending is within approved budget. · At Risk – Potential budget overrun identified; needs monitoring. · Off Track – Budget exceeded or significant overrun expected. · Completed – Budget finalized/closed. · Not Started – Budget tracking not yet applicable. · On Hold – Project paused; budget impact pending.
- **Schedule**: Green / On Track - Milestones and deliverables are progressing as planned · Amber / At Risk - Minor delays or dependency risks that may impact timelines · Red / Off Track - Major delays impacting committed dates or milestones · Completed - Work finished as planned · Not Started - Schedule tracking not yet applicable · On Hold - Project paused
- **Health**: Good, Warning, Critical
- **Customer expectations**, **Engagement models**: see `business-rules.md` §1.
- **Service lines**: Artificial Intelligence (AI), BizNext, Cloud & Infrastructure Management Services (CIMS), Cybersecurity, Data & Analytics (D&A), Digital Experience, Embedded & IoT, HyperAutomation, Microsoft Dynamics, Oracle, Others, QAD, Salesforce, SAP, ServiceNow, Workday.
Unknown values are imported as text and flagged for PMO review.

## 5. Normalization
- Customer name aliases (seed list, editable): DONALDSON → Donaldson; H.B. Fuller Company → H.B. Fuller; KENT, Kent Corporation → Kent; Deere and Company → John Deere; ZS Associates -Santosh, ZS Associates -Varsha → ZS Associates; Smitn & Nephew → Smith & Nephew; Barnes Aerspace → Barnes Aerospace.
- Customer match key: lowercase, remove non-alphanumerics, after alias mapping.
- People: match by email if present; else by normalized display name against existing users; else create a pending user (role from context: tab owner → DM; Project Manager column → PM) to be linked to an SSO identity by PMO Admin. Blank PM → "Unassigned PM" placeholder + data-quality flag.
- Possible duplicates to surface for review (not auto-merged): BDL "Naren Goli" vs "Narendar Reddy Goli".

## 6. Value parsing
### 6.1 Dates
- Excel serial numbers → calendar date (1900 date system, serial epoch 1899-12-30).
- Text dates parsed with ISO and common formats; reject year < 2000 or > 2100 (e.g., source has `0206-10-30`) → invalid, flagged.
- End ≤ start → flagged "End date before start date" (e.g., source PRJ-081 start 2026-11-01, end 2026-10-31).

### 6.2 SOW value
Read the raw numeric cell value. Several source cells are formatted as dates; their underlying serial is the amount (e.g., 61120). Do not interpret formatted text. Formula cells: use cached value.

### 6.3 CSAT
Accept `n`, `n.n`, `x/y`, `x & y` (take first), or text states ("Yet to be initiated", "Waiting for feedback", "Initiated", "No CSAT requested", "Awaiting client response", other text). Store numeric value + scale when parseable, else text.

## 7. Mapping to the data model
### 7.1 Engagement
Create per row. Matching for re-import: customer key + name key; if several candidates (same customer + name, different SOWs), match on start and end dates, then on source tab + row. Rows duplicated on (customer, name, start, end) are skipped and listed.
### 7.2 Engagement type and lifecycle
Classify per `business-rules.md` §1 (`engagementTypeSource = IMPORT`). Initialize phases per §2.3 (mid-flight onboarding → earlier phases "Not assessed"). Create milestones only for future dates plus the contract end milestone (`isContractEnd = true`, no RAG effect). Original baseline: start, end, go-live (project = end of P5), SOW value; `locked = false` until a DM approves the baseline in Phase 1 / Stage 2.
### 7.3 Status update
Create one StatusUpdate dated the workbook's last-saved date with overall health, budget, schedule, risks text, CSAT, escalations, post-production defects, delivered-on-time (closed only), scope creep without CR, comments.
### 7.4 Register item from Risks/Issues text
If text is not blank/"No"/"None"/"None at the moment"/"N/A": create one register item, `source = IMPORT`. Type = Dependency if text mentions depend/client/customer/business; else Issue. Category = Resources if it mentions resource/resign/fulfil/staff/onboarding. Severity = High if schedule status is Red or budget Off Track, else Medium. Owner = PM; plan empty (High items will show "No credible mitigation" until the PM adds a plan). Status Closed for closed engagements.
### 7.5 Closed/Cancelled rows
Imported as inactive with closure outcome from "Delivered on Time, Scope, AND in Budget" and CSAT.

## 8. Expected results for the reference workbook (acceptance test data)
| Measure | Expected |
|---|---|
| Rows imported | 159 (rows without Account or Project are skipped) |
| Customers after normalization | 63 |
| DMs / PMs (distinct) | 8 / 45 (+1 "Unassigned PM" placeholder) |
| Active / Closed / Cancelled | 122 / 36 / 1 |
| Engagement types | Project 57 · Managed Staffing 73 · Managed Capacity 22 · Managed Service 7 |
| Service lines | Data & Analytics 92 · Digital Experience 65 · CIMS 1 · not recorded 1 |
| Rows with data-quality flags | 12 (missing dates/PM/engagement model/status, invalid year) + PRJ-081 end-before-start |
| Register items from Risks/Issues | 17 engagements |
| Duplicate rows skipped | 0 (ZS Associates "DnA (One Data Engineer-Fabric)" × 2 are distinct SOWs) |
| Re-import same file | 0 new, 0 updated |

## 9. Merge rules on re-import (before cut-over)
Updated from workbook: engagement details, SOW dates/value, PM, DM, status, latest StatusUpdate (new dated record only if any value changed), import-sourced register item text. Changed dates re-plan future milestones and phase windows; achieved milestones kept.
Never changed by import: checklist responses, snapshots, approvals, exceptions, deviations, app-created register items, change requests, decision log, overrides, manual engagement type, `fieldCorrections` where the source still has the original wrong value.
Current phase moves forward only, and only across phases with no recorded answers.
Engagements present in the app but missing from the workbook are listed and left unchanged.

## 10. Preview and apply UX
See `ux-spec.md` §11. Preview must be produced in ≤ 10 s for 500 rows. Apply runs as a background job with progress; failures roll back the batch or resume idempotently.
