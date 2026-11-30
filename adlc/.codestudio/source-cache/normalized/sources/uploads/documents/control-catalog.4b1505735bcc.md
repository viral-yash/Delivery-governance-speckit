---
sourceKey: INGEST-738ADB560B3D
originalPath: "stages/00-project-intake/sources/uploads/documents/control-catalog.md"
originalSha256: 4b1505735bccbdc176962d0472b008d6223219308326fdcade7dfe7079039d3c
extractionTool: code-studio-source-ingestion@1.0.0
authority: derived-cache-only
---

# Normalized source: control-catalog.md

# Control Catalog: Delivery Governance Platform

Normative companion to `spec.md` (FR-020 to FR-033) and `business-rules.md` §2. These are the seed control templates (version 1.0 of each). The PMO Admin can version them later (FR-122).

Legend: **C** = critical control (a No needs a DM-authorized exception to pass the gate). **N/A** = N/A allowed (non-critical controls always allow N/A with justification; critical controls only where marked). **Evidence** = evidence link recommended, with the recommended evidence type. **Method** = applies only when the project's delivery methodology matches.

Control IDs are stable keys used in data and audit; never reuse an ID for a different question.

## Summary

| Engagement type | Template ID | Stages / phases | Controls | Critical | Recurring |
|---|---|---|---|---|---|
| Project | `adm-standard-v1` | 7 | 83 (+6 methodology-specific) | 43 | — |
| Managed Capacity | `capacity-v1` | 3 | 18 (+0 methodology-specific) | 10 | Steady state (Monthly) |
| Managed Service | `service-v1` | 3 | 18 (+0 methodology-specific) | 10 | Steady state (Monthly) |
| Managed Staffing | `staffing-v1` | 3 | 17 (+0 methodology-specific) | 10 | Steady state (Monthly) |

## Project (`adm-standard-v1`)

YASH owns design, build, test and go-live for an agreed scope (fixed price or T&M with delivery ownership). Seven sequential phase gates.

### Phase 0: Pre-Sales to Delivery Handover

Stored slot: 0 · Date-planning weight: 14  
**Exit criteria:** Handover pack complete; delivery team confirms understanding; no critical gap without an authorized exception.

| # | ID | Control | C | N/A | Evidence | Method |
|---|---|---|---|---|---|---|
| 0.1 | `p0.scope` | Scope and objectives are documented. | **C** | — | Project plan |  |
| 0.2 | `p0.oos` | Out-of-scope items and exclusions are explicit. | **C** | — |  |  |
| 0.3 | `p0.assume` | Assumptions and dependencies are documented. |  | Yes |  |  |
| 0.4 | `p0.arch` | Solution architecture and design approach are documented. | **C** | — | Architecture approval |  |
| 0.5 | `p0.prereq` | Architectural prerequisites and infrastructure/environment requirements are identified. |  | Yes |  |  |
| 0.6 | `p0.constraints` | Technical limitations, constraints, and known risks are documented. |  | Yes |  |  |
| 0.7 | `p0.timeline` | Delivery timeline, milestones, and estimates are agreed internally. | **C** | — |  |  |
| 0.8 | `p0.plan` | Delivery plan, resourcing, roles, and responsibilities are defined. |  | Yes |  |  |
| 0.9 | `p0.accept` | Deliverables and acceptance criteria are documented. | **C** | — | Project plan |  |
| 0.10 | `p0.commercial` | Commercial commitments and relevant contractual obligations are understood. | **C** | — |  |  |
| 0.11 | `p0.tools` | Required skills, tools, licenses, access, and third-party dependencies are identified. |  | Yes |  |  |
| 0.12 | `p0.openq` | Open questions and unresolved decisions have named owners and due dates. |  | Yes |  |  |
| 0.13 | `p0.teamreview` | Delivery team has reviewed the handover and confirmed understanding. | **C** | — |  |  |

### Phase 1: Customer Kickoff and Baseline Agreement

Stored slot: 1 · Date-planning weight: 10  
**Exit criteria:** Customer has approved the baseline (scope, plan, acceptance criteria); governance and change control agreed.

| # | ID | Control | C | N/A | Evidence | Method |
|---|---|---|---|---|---|---|
| 1.1 | `p1.reviewed` | Scope, exclusions, assumptions, dependencies, and deliverables have been reviewed with the customer. | **C** | — |  |  |
| 1.2 | `p1.arch` | Architecture, prerequisites, constraints, and technical limitations have been discussed. |  | Yes |  |  |
| 1.3 | `p1.milestones` | Milestones, timeline, delivery plan, and acceptance criteria are agreed. | **C** | — | Project plan |  |
| 1.4 | `p1.comms` | Communication model, meeting cadence, escalation path, and stakeholder contacts are agreed. |  | Yes |  |  |
| 1.5 | `p1.governance` | Project governance, reporting cadence, decision rights, and change-control process are agreed. | **C** | — |  |  |
| 1.6 | `p1.access` | Required environments, system access, credentials, data, and tools have been requested or provisioned as needed. |  | Yes |  |  |
| 1.7 | `p1.custresp` | Customer responsibilities and dependency owners are confirmed. | **C** | — |  |  |
| 1.8 | `p1.risks` | Risks, open decisions, and actions have owners and due dates. |  | Yes |  |  |
| 1.9 | `p1.baseline` | Customer agreement or approval of the project baseline is documented. | **C** | — | Customer acceptance |  |
| 1.10 | `p1.minutes` | Kickoff minutes and decisions are stored or linked. |  | Yes | Other |  |
| 1.11 | `p1.backlog` | Initial product backlog is prioritized with the customer product owner. |  | Yes |  | Agile/Hybrid |
| 1.12 | `p1.reqspec` | Requirements specification is baselined and signed off by the customer. | **C** | — | Customer acceptance | Waterfall/Hybrid |

### Phase 2: Design and Development

Stored slot: 2 · Date-planning weight: 50  
**Exit criteria:** Build complete against the approved plan; engineering controls operating; no unauthorized scope.

| # | ID | Control | C | N/A | Evidence | Method |
|---|---|---|---|---|---|---|
| 2.1 | `p2.design` | Detailed design is reviewed and approved as required. | **C** | Yes | Architecture approval |  |
| 2.2 | `p2.devenv` | Development environment and prerequisites are ready. |  | Yes |  |  |
| 2.3 | `p2.repo` | Source repository is created and code is being committed. | **C** | — | Repository / pipeline |  |
| 2.4 | `p2.branching` | Branching strategy and pull-request/code-review practices are followed. |  | Yes |  |  |
| 2.5 | `p2.cicd` | CI/CD or DevOps pipeline is configured and operating. | **C** | — | Repository / pipeline |  |
| 2.6 | `p2.standards` | Coding standards, security practices, and engineering best practices are followed. | **C** | — |  |  |
| 2.7 | `p2.unittests` | Unit tests are implemented and executed. |  | Yes |  |  |
| 2.8 | `p2.findings` | Build failures, defects, and code-review findings are tracked. |  | Yes |  |  |
| 2.9 | `p2.progress` | Development progress is aligned with the approved plan and milestones. | **C** | — |  |  |
| 2.10 | `p2.noscope` | No unauthorized scope changes have occurred. | **C** | — |  |  |
| 2.11 | `p2.deviations` | Scope, schedule, effort, and quality deviations are identified and managed. |  | Yes |  |  |
| 2.12 | `p2.techrisk` | Technical risks and dependencies are being actively managed. |  | Yes |  |  |
| 2.13 | `p2.archchange` | Architecture and design changes follow the agreed review process. |  | Yes |  |  |
| 2.14 | `p2.sprints` | Sprint reviews are held with the product owner and outcomes recorded. |  | Yes |  | Agile/Hybrid |
| 2.15 | `p2.dod` | Definition of Done is agreed and applied to every story. |  | Yes |  | Agile |
| 2.16 | `p2.wbs` | Build progress is tracked against the work breakdown structure. |  | Yes |  | Waterfall |

### Phase 3: Testing and Quality Assurance

Stored slot: 3 · Date-planning weight: 25  
**Exit criteria:** Exit criteria met: agreed defect thresholds, regression and non-functional testing complete, or exceptions approved.

| # | ID | Control | C | N/A | Evidence | Method |
|---|---|---|---|---|---|---|
| 3.1 | `p3.strategy` | Test strategy and test plan are documented and approved. | **C** | — | Test report |  |
| 3.2 | `p3.coverage` | Test cases cover agreed functional and non-functional requirements. | **C** | — |  |  |
| 3.3 | `p3.trace` | Requirements-to-test traceability is maintained where required. |  | Yes | Test report |  |
| 3.4 | `p3.env` | Test environments and required test data are available. |  | Yes |  |  |
| 3.5 | `p3.levels` | Unit, integration, system, and regression testing are performed as applicable. |  | Yes |  |  |
| 3.6 | `p3.regression` | Regression test suite is established and maintained. | **C** | — |  |  |
| 3.7 | `p3.automation` | Test automation is implemented for suitable, repeatable scenarios. |  | Yes |  |  |
| 3.8 | `p3.nfr` | Critical workflows and relevant performance, security, and reliability requirements are tested. | **C** | — |  |  |
| 3.9 | `p3.defects` | Defects are logged, prioritized, assigned, and tracked to closure. | **C** | — |  |  |
| 3.10 | `p3.entryexit` | Entry and exit criteria are defined and evaluated. |  | Yes |  |  |
| 3.11 | `p3.results` | Test execution results, pass rates, coverage, and outstanding defects are visible. |  | Yes | Test report |  |
| 3.12 | `p3.thresholds` | Quality thresholds and agreed defect exit criteria are met, or exceptions are approved. | **C** | — |  |  |
| 3.13 | `p3.schedule` | Testing progress remains aligned with the schedule. |  | Yes |  |  |
| 3.14 | `p3.increment` | Regression runs automatically on each sprint increment. |  | Yes |  | Agile |

### Phase 4: User Acceptance Testing (UAT)

Stored slot: 4 · Date-planning weight: 15  
**Exit criteria:** Customer acceptance formally recorded; open issues have documented dispositions.

| # | ID | Control | C | N/A | Evidence | Method |
|---|---|---|---|---|---|---|
| 4.1 | `p4.scope` | UAT scope, scenarios, acceptance criteria, and responsibilities are agreed. | **C** | — |  |  |
| 4.2 | `p4.dates` | UAT dates, duration, participants, and customer availability are confirmed well in advance. | **C** | — |  |  |
| 4.3 | `p4.env` | UAT environment and required access are ready. | **C** | — |  |  |
| 4.4 | `p4.data` | UAT test data is prepared and available before testing starts. | **C** | — |  |  |
| 4.5 | `p4.privacy` | Test data is validated and privacy/security requirements are met. | **C** | — |  |  |
| 4.6 | `p4.users` | Business users have been informed and are ready to execute UAT. |  | Yes |  |  |
| 4.7 | `p4.instructions` | UAT instructions, test cases, and issue-reporting process are available. |  | Yes |  |  |
| 4.8 | `p4.known` | Known defects and limitations have been communicated. |  | Yes |  |  |
| 4.9 | `p4.tracking` | UAT progress and defects are tracked with owners and target dates. |  | Yes |  |  |
| 4.10 | `p4.signoff` | Customer acceptance or rejection is formally recorded. | **C** | — | Customer acceptance |  |
| 4.11 | `p4.dispositions` | Outstanding issues have documented dispositions and approved exceptions where applicable. |  | Yes |  |  |
| 4.12 | `p4.timeline` | UAT completion remains aligned with the agreed timeline. |  | Yes |  |  |

### Phase 5: Production Cutover and Go-Live Readiness

Stored slot: 5 · Date-planning weight: 10  
**Exit criteria:** Go/no-go passed with rollback tested and all production approvals recorded.

| # | ID | Control | C | N/A | Evidence | Method |
|---|---|---|---|---|---|---|
| 5.1 | `p5.plan` | Cutover plan, sequence, timeline, and responsibilities are documented. | **C** | — | Project plan |  |
| 5.2 | `p5.steps` | Production deployment steps have been reviewed and validated. |  | Yes |  |  |
| 5.3 | `p5.prodenv` | Production environment, configuration, access, and dependencies are ready. | **C** | — |  |  |
| 5.4 | `p5.rollback` | Backup, rollback, and recovery plans are documented and tested where applicable. | **C** | — | Deployment approval |  |
| 5.5 | `p5.approvals` | Required security, operational, compliance, and change approvals are obtained. | **C** | — | Deployment approval |  |
| 5.6 | `p5.monitoring` | Monitoring, alerts, logging, and support arrangements are ready. |  | Yes |  |  |
| 5.7 | `p5.migration` | Data migration and reconciliation are validated where applicable. | **C** | Yes |  |  |
| 5.8 | `p5.informed` | Business stakeholders and support teams are informed of the go-live window. |  | Yes |  |  |
| 5.9 | `p5.runbooks` | Runbooks, operational documentation, and known issues are available. |  | Yes |  |  |
| 5.10 | `p5.gonogo` | Go/no-go criteria and decision-makers are agreed. | **C** | — |  |  |
| 5.11 | `p5.risks` | Critical defects and unresolved risks have documented disposition and authorization. | **C** | — |  |  |
| 5.12 | `p5.rehearsal` | Cutover rehearsal or deployment validation has been completed where appropriate. |  | Yes |  |  |
| 5.13 | `p5.final` | Final go-live approval is recorded. | **C** | — | Deployment approval |  |

### Phase 6: Go-Live and Support Handover / Closure

Stored slot: 6 · Date-planning weight: 30  
**Exit criteria:** Support has accepted handover; customer confirmation and closure actions documented.

| # | ID | Control | C | N/A | Evidence | Method |
|---|---|---|---|---|---|---|
| 6.1 | `p6.deployed` | Production deployment completed and post-deployment validation passed. | **C** | — |  |  |
| 6.2 | `p6.workflows` | Critical business workflows have been verified. | **C** | — |  |  |
| 6.3 | `p6.monitoring` | Production monitoring and incident management are active. | **C** | — |  |  |
| 6.4 | `p6.hypercare` | Hypercare coverage and escalation contacts are in place. |  | Yes |  |  |
| 6.5 | `p6.kt` | Support team has accepted operational documentation and knowledge transfer. | **C** | — | Other |  |
| 6.6 | `p6.outstanding` | Outstanding defects and risks have assigned owners and target dates. |  | Yes |  |  |
| 6.7 | `p6.customer` | Customer confirmation and contractual deliverables are documented. | **C** | — | Customer acceptance |  |
| 6.8 | `p6.lessons` | Lessons learned and project closure actions are captured. |  | Yes |  |  |
| 6.9 | `p6.final` | Final delivery status and any remaining obligations are communicated. |  | Yes |  |  |

## Managed Capacity (`capacity-v1`)

A YASH-managed pod with delivery ownership for agreed throughput and quality, without a fixed scope.

### Stage 1: Pre-Sales to Delivery Handover

Stored slot: 0 · Date-planning weight: 5  
**Exit criteria:** Pod scope, ownership split, KPIs and commercials clear before kickoff.

| # | ID | Control | C | N/A | Evidence | Method |
|---|---|---|---|---|---|---|
| 1.1 | `mc0.scope` | Pod scope (services, skills, team size) and exclusions are documented. | **C** | — | Project plan |  |
| 1.2 | `mc0.ownership` | What YASH owns versus what the customer owns is documented. | **C** | — |  |  |
| 1.3 | `mc0.kpis` | Throughput, quality and predictability measures are agreed internally. | **C** | — |  |  |
| 1.4 | `mc0.team` | Pod roles, lead and ramp-up plan are defined. |  | Yes |  |  |
| 1.5 | `mc0.commercial` | Commercial model (capacity units, rates, flex up/down rules) is understood. | **C** | — |  |  |
| 1.6 | `mc0.tools` | Required tools, environments and access are identified. |  | Yes |  |  |

### Stage 2: Pod Kickoff and Service Baseline

Stored slot: 1 · Date-planning weight: 5  
**Exit criteria:** Customer agrees the intake process and KPI baseline; pod is productive.

| # | ID | Control | C | N/A | Evidence | Method |
|---|---|---|---|---|---|---|
| 2.1 | `mc1.intake` | Work intake, prioritization and backlog process is agreed with the customer. | **C** | — |  |  |
| 2.2 | `mc1.kpis` | KPI targets and reporting cadence are agreed with the customer. | **C** | — | Customer acceptance |  |
| 2.3 | `mc1.governance` | Governance forum, escalation path and decision rights are agreed. |  | Yes |  |  |
| 2.4 | `mc1.custresp` | Customer responsibilities and dependency owners are confirmed. |  | Yes |  |  |
| 2.5 | `mc1.onboarded` | Pod members are onboarded with access and tools. |  | Yes |  |  |

### Stage 3: Steady-State Delivery — recurring **Monthly**

Stored slot: 6 · Date-planning weight: 90  
**Exit criteria:** Monthly review: KPIs on target, quality accepted, capacity and renewal managed.

| # | ID | Control | C | N/A | Evidence | Method |
|---|---|---|---|---|---|---|
| 3.1 | `mc6.kpis` | KPIs were reported for the period and are within target. | **C** | — | Test report |  |
| 3.2 | `mc6.quality` | Delivered work items met acceptance and quality criteria. | **C** | — |  |  |
| 3.3 | `mc6.capacity` | Capacity use is tracked; any flex change went through change control. | **C** | — |  |  |
| 3.4 | `mc6.engineering` | Engineering practices (code review, CI, testing) are followed. |  | Yes | Repository / pipeline |  |
| 3.5 | `mc6.keyperson` | Key-person risks are covered by backup and knowledge sharing. |  | Yes |  |  |
| 3.6 | `mc6.feedback` | Customer feedback was captured this period. |  | Yes |  |  |
| 3.7 | `mc6.renewal` | Renewal, scale-up or exit decision is tracked at least 60 days before contract end. | **C** | — |  |  |

## Managed Service (`service-v1`)

YASH owns support or operations for defined applications against SLAs (AMS, run/ops).

### Stage 1: Transition Planning and Handover

Stored slot: 0 · Date-planning weight: 5  
**Exit criteria:** Scope, SLAs and transition plan agreed before transition starts.

| # | ID | Control | C | N/A | Evidence | Method |
|---|---|---|---|---|---|---|
| 1.1 | `sv0.scope` | Service scope, supported applications and exclusions are documented. | **C** | — | Project plan |  |
| 1.2 | `sv0.sla` | SLAs, service hours, priorities and any penalties are understood. | **C** | — |  |  |
| 1.3 | `sv0.plan` | Transition plan with knowledge transfer and shadow/reverse-shadow is agreed. | **C** | — | Project plan |  |
| 1.4 | `sv0.sources` | Knowledge sources (incumbent, customer SMEs, documentation) are identified. |  | Yes |  |  |
| 1.5 | `sv0.tools` | ITSM, monitoring and access requirements are identified. |  | Yes |  |  |

### Stage 2: Transition and Knowledge Transfer

Stored slot: 1 · Date-planning weight: 10  
**Exit criteria:** Customer approves steady-state start after KT and reverse shadow.

| # | ID | Control | C | N/A | Evidence | Method |
|---|---|---|---|---|---|---|
| 2.1 | `sv1.kt` | Knowledge transfer sessions are completed and documented. | **C** | — | Other |  |
| 2.2 | `sv1.shadow` | Shadow and reverse-shadow are completed with customer sign-off. | **C** | — |  |  |
| 2.3 | `sv1.runbooks` | Runbooks, SOPs and known-error records are available. |  | Yes |  |  |
| 2.4 | `sv1.itsm` | ITSM queues, routing and escalation matrix are configured. |  | Yes |  |  |
| 2.5 | `sv1.golive` | Customer has approved the start of steady-state support. | **C** | — | Customer acceptance |  |

### Stage 3: Steady-State Service Operations — recurring **Monthly**

Stored slot: 6 · Date-planning weight: 85  
**Exit criteria:** Monthly review: SLAs met, major incidents analysed, service reviews held, renewal managed.

| # | ID | Control | C | N/A | Evidence | Method |
|---|---|---|---|---|---|---|
| 3.1 | `sv6.sla` | SLA performance was reported for the period and is within target. | **C** | — | Test report |  |
| 3.2 | `sv6.rca` | P1/P2 incidents have root-cause analysis with actions tracked. | **C** | — |  |  |
| 3.3 | `sv6.backlog` | Ticket backlog and ageing are within agreed thresholds. |  | Yes |  |  |
| 3.4 | `sv6.change` | Changes followed the customer change management process. | **C** | — | Deployment approval |  |
| 3.5 | `sv6.review` | Service review was held with the customer at the agreed cadence. |  | Yes |  |  |
| 3.6 | `sv6.knowledge` | Runbooks and knowledge base were updated for new issues. |  | Yes |  |  |
| 3.7 | `sv6.improve` | Improvement or automation commitments are on track. |  | Yes |  |  |
| 3.8 | `sv6.renewal` | Renewal or transition-out plan is tracked at least 90 days before contract end. | **C** | — |  |  |

## Managed Staffing (`staffing-v1`)

YASH provides skilled people; the customer directs the work and owns delivery outcomes.

### Stage 1: SOW and Onboarding Handover

Stored slot: 0 · Date-planning weight: 5  
**Exit criteria:** SOW signed and roles agreed; the customer owns task direction.

| # | ID | Control | C | N/A | Evidence | Method |
|---|---|---|---|---|---|---|
| 1.1 | `ms0.sow` | SOW or PO is signed with roles, rates, start dates and duration. | **C** | — | Other |  |
| 1.2 | `ms0.ownership` | The SOW states that the customer directs the work and accepts deliverables. | **C** | — |  |  |
| 1.3 | `ms0.profiles` | Required skills and experience for each role are agreed with the customer. |  | Yes |  |  |
| 1.4 | `ms0.prereq` | Onboarding prerequisites (background checks, equipment, access) are identified. |  | Yes |  |  |
| 1.5 | `ms0.commercial` | Billing rules (rates, overtime, expenses, holidays) are understood by delivery. | **C** | — |  |  |

### Stage 2: Resource Onboarding

Stored slot: 1 · Date-planning weight: 5  
**Exit criteria:** All resources productive with access, a customer manager and an approved timesheet process.

| # | ID | Control | C | N/A | Evidence | Method |
|---|---|---|---|---|---|---|
| 2.1 | `ms1.onboarded` | Resources started on the agreed dates, or delays are agreed with the customer. | **C** | — |  |  |
| 2.2 | `ms1.access` | Customer system access, credentials and tools are provisioned. |  | Yes |  |  |
| 2.3 | `ms1.manager` | A customer reporting manager is named for each resource. |  | Yes |  |  |
| 2.4 | `ms1.timesheet` | Timesheet submission and approval process is agreed. | **C** | — |  |  |
| 2.5 | `ms1.compliance` | Customer security, policy and compliance training is completed. | **C** | Yes |  |  |

### Stage 3: Steady-State Staffing Governance — recurring **Monthly**

Stored slot: 6 · Date-planning weight: 90  
**Exit criteria:** Monthly review: billing accurate, feedback captured, attrition and renewal risks managed.

| # | ID | Control | C | N/A | Evidence | Method |
|---|---|---|---|---|---|---|
| 3.1 | `ms6.billing` | Timesheets for the period are approved and billing matches the SOW. | **C** | — | Other |  |
| 3.2 | `ms6.feedback` | Customer feedback on resource performance was collected this period. |  | Yes |  |  |
| 3.3 | `ms6.attrition` | Attrition and key-person risks have a backup or backfill plan. | **C** | — |  |  |
| 3.4 | `ms6.scope` | Resources work only within SOW roles; any change has a change order. | **C** | — |  |  |
| 3.5 | `ms6.leave` | Planned leave and availability have been communicated to the customer. |  | Yes |  |  |
| 3.6 | `ms6.renewal` | Extension, ramp-down or end decision is tracked at least 60 days before SOW end. | **C** | — |  |  |
| 3.7 | `ms6.offboard` | Released resources had access removed and work handed over. |  | Yes |  |  |

## Design notes

- Sizing: 5–7 controls per stage for Staffing, Capacity and Service; projects keep the full 7-phase gate set because YASH owns the outcome.
- Steady-state stages are monthly reviews (period N, N+1, …). Each period is a fresh, short checklist; prior periods stay in history (FR-031).
- Renewal controls (Staffing 3.6, Capacity 3.7, Service 3.8) are hygiene controls answered by the PM. Per FR-053 the contract end date itself never drives RAG or leadership highlights; only a No answer on these controls (a deviation) does.
- Evidence types: Project plan, Architecture approval, Repository / pipeline, Test report, Customer acceptance, Deployment approval, Other.
- Methodology-specific controls (Agile/Waterfall/Hybrid) apply only to Project engagements where the PM has set a methodology (FR-032).
