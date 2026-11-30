window.CS_SAA_DASHBOARD_DATA = {
  "summary": {
    "title": "Delivery Governance Platform SAA Dashboard",
    "description": "Standalone HTML snapshot for the Code Studio ADLC 2.1.1 SAA workbench.",
    "snapshotDate": "2026-11-26",
    "snapshotGeneratedAt": "2026-11-26T13:14:45.683Z",
    "target": "Delivery Governance Platform",
    "decision": {
      "status": "Not Ready",
      "reason": "Populate required artifact: high-level-design.md.",
      "score": 2
    },
    "activePhase": "Project Intake",
    "activeTranche": "No active tranche",
    "sourceOfTruth": "code-studio-adlc-workbench/adlc-config.json, code-studio-adlc-workbench/shared/adlc-backbone.js, local stage artifacts, slices, handoffs, worklogs, and evidence records."
  },
  "metrics": [
    {
      "label": "SAA phases tracked",
      "value": "10"
    },
    {
      "label": "approved phases",
      "value": "1"
    },
    {
      "label": "open blockers",
      "value": "56"
    },
    {
      "label": "ready slices",
      "value": "0"
    },
    {
      "label": "handoffs populated",
      "value": "0"
    },
    {
      "label": "traceability records",
      "value": "2"
    },
    {
      "label": "worklogs with metrics",
      "value": "0"
    }
  ],
  "phases": [
    {
      "id": "00-project-intake",
      "number": "00",
      "name": "Project Intake",
      "directory": "stages/00-project-intake",
      "status": "blocked",
      "readiness": "Blocked",
      "blockerCount": 31,
      "approvedArtifactCount": 21,
      "expectedArtifactCount": 52,
      "handoffCount": 0,
      "worklogCount": 0,
      "traceabilityCount": 0,
      "owners": [],
      "nextAction": "Populate required artifact: high-level-design.md.",
      "workspaceHref": "./stage-workspace.html?stage=00-project-intake"
    },
    {
      "id": "01-plan",
      "number": "01",
      "name": "Plan",
      "directory": "stages/plan",
      "status": "blocked",
      "readiness": "Blocked",
      "blockerCount": 2,
      "approvedArtifactCount": 1,
      "expectedArtifactCount": 3,
      "handoffCount": 0,
      "worklogCount": 0,
      "traceabilityCount": 0,
      "owners": [
        "business-analyst",
        "qa-architect",
        "risk-compliance-analyst"
      ],
      "nextAction": "Populate required artifact: change-register.md.",
      "workspaceHref": "./stage-workspace.html?stage=01-plan"
    },
    {
      "id": "02-design",
      "number": "02",
      "name": "Design",
      "directory": "stages/design",
      "status": "approved",
      "readiness": "Ready",
      "blockerCount": 0,
      "approvedArtifactCount": 6,
      "expectedArtifactCount": 6,
      "handoffCount": 0,
      "worklogCount": 0,
      "traceabilityCount": 0,
      "owners": [
        "mean-mern-solution-architect",
        "integration-architect",
        "data-architect",
        "frontend-ui-designer",
        "qa-architect",
        "security-agent",
        "risk-compliance-analyst"
      ],
      "nextAction": "Review artifacts and publish handoff evidence when downstream work starts.",
      "workspaceHref": "./stage-workspace.html?stage=02-design"
    },
    {
      "id": "03-develop",
      "number": "03",
      "name": "Develop",
      "directory": "stages/develop",
      "status": "blocked",
      "readiness": "Blocked",
      "blockerCount": 2,
      "approvedArtifactCount": 1,
      "expectedArtifactCount": 4,
      "handoffCount": 0,
      "worklogCount": 0,
      "traceabilityCount": 0,
      "owners": [
        "full-stack-feature-implementer",
        "full-stack-feature-prompt-author",
        "frontend-ui-designer",
        "qa-architect",
        "security-agent",
        "automation-architect"
      ],
      "nextAction": "Populate required artifact: generate-screen-mock.",
      "workspaceHref": "./stage-workspace.html?stage=03-develop"
    },
    {
      "id": "04-build",
      "number": "04",
      "name": "Build",
      "directory": "stages/build",
      "status": "blocked",
      "readiness": "Blocked",
      "blockerCount": 1,
      "approvedArtifactCount": 0,
      "expectedArtifactCount": 2,
      "handoffCount": 0,
      "worklogCount": 0,
      "traceabilityCount": 0,
      "owners": [
        "full-stack-feature-implementer",
        "qa-architect",
        "security-agent",
        "automation-architect"
      ],
      "nextAction": "Populate required artifact: build-readiness.md.",
      "workspaceHref": "./stage-workspace.html?stage=04-build"
    },
    {
      "id": "05-test",
      "number": "05",
      "name": "Test",
      "directory": "stages/test",
      "status": "blocked",
      "readiness": "Blocked",
      "blockerCount": 5,
      "approvedArtifactCount": 1,
      "expectedArtifactCount": 8,
      "handoffCount": 0,
      "worklogCount": 0,
      "traceabilityCount": 0,
      "owners": [
        "qa-architect",
        "security-agent",
        "automation-architect",
        "risk-compliance-analyst"
      ],
      "nextAction": "Populate required artifact: change-slice-index.md.",
      "workspaceHref": "./stage-workspace.html?stage=05-test"
    },
    {
      "id": "06-deploy",
      "number": "06",
      "name": "Deploy",
      "directory": "stages/deploy",
      "status": "blocked",
      "readiness": "Blocked",
      "blockerCount": 1,
      "approvedArtifactCount": 0,
      "expectedArtifactCount": 2,
      "handoffCount": 0,
      "worklogCount": 0,
      "traceabilityCount": 0,
      "owners": [
        "release-readiness-agent",
        "qa-architect",
        "security-agent",
        "risk-compliance-analyst"
      ],
      "nextAction": "Populate required artifact: release-readiness.md.",
      "workspaceHref": "./stage-workspace.html?stage=06-deploy"
    },
    {
      "id": "07-operate",
      "number": "07",
      "name": "Operate",
      "directory": "stages/operate",
      "status": "blocked",
      "readiness": "Blocked",
      "blockerCount": 1,
      "approvedArtifactCount": 0,
      "expectedArtifactCount": 2,
      "handoffCount": 0,
      "worklogCount": 0,
      "traceabilityCount": 0,
      "owners": [
        "operations-support-agent",
        "security-agent",
        "risk-compliance-analyst"
      ],
      "nextAction": "Populate required artifact: operating-model.md.",
      "workspaceHref": "./stage-workspace.html?stage=07-operate"
    },
    {
      "id": "08-monitor",
      "number": "08",
      "name": "Monitor",
      "directory": "stages/monitor",
      "status": "blocked",
      "readiness": "Blocked",
      "blockerCount": 1,
      "approvedArtifactCount": 0,
      "expectedArtifactCount": 2,
      "handoffCount": 0,
      "worklogCount": 0,
      "traceabilityCount": 0,
      "owners": [
        "monitoring-improvement-agent",
        "qa-architect",
        "security-agent",
        "risk-compliance-analyst",
        "automation-architect"
      ],
      "nextAction": "Populate required artifact: monitoring-model.md.",
      "workspaceHref": "./stage-workspace.html?stage=08-monitor"
    },
    {
      "id": "09-govern",
      "number": "09",
      "name": "Govern",
      "directory": "stages/govern",
      "status": "blocked",
      "readiness": "Blocked",
      "blockerCount": 3,
      "approvedArtifactCount": 0,
      "expectedArtifactCount": 3,
      "handoffCount": 0,
      "worklogCount": 0,
      "traceabilityCount": 0,
      "owners": [
        "governance-agent",
        "risk-compliance-analyst",
        "qa-architect",
        "security-agent"
      ],
      "nextAction": "Populate required artifact: change-register.md.",
      "workspaceHref": "./stage-workspace.html?stage=09-govern"
    }
  ],
  "overlays": [
    {
      "stageId": "00-project-intake",
      "stageName": "Project Intake",
      "cells": [
        {
          "overlayId": "quality",
          "label": "Quality",
          "status": "blocked",
          "detail": "Quality posture is blocked by Project Intake readiness."
        },
        {
          "overlayId": "automation",
          "label": "Automation",
          "status": "pending",
          "detail": "Automation evidence is pending for this phase."
        },
        {
          "overlayId": "security",
          "label": "Security",
          "status": "blocked",
          "detail": "Security posture is blocked by Project Intake readiness."
        },
        {
          "overlayId": "risk",
          "label": "Risk",
          "status": "blocked",
          "detail": "Risk posture is blocked by Project Intake readiness."
        },
        {
          "overlayId": "compliance",
          "label": "Compliance",
          "status": "blocked",
          "detail": "Compliance posture is blocked by Project Intake readiness."
        }
      ]
    },
    {
      "stageId": "01-plan",
      "stageName": "Plan",
      "cells": [
        {
          "overlayId": "quality",
          "label": "Quality",
          "status": "blocked",
          "detail": "Quality posture is blocked by Plan readiness."
        },
        {
          "overlayId": "automation",
          "label": "Automation",
          "status": "pending",
          "detail": "Automation evidence is pending for this phase."
        },
        {
          "overlayId": "security",
          "label": "Security",
          "status": "blocked",
          "detail": "Security posture is blocked by Plan readiness."
        },
        {
          "overlayId": "risk",
          "label": "Risk",
          "status": "blocked",
          "detail": "Risk posture is blocked by Plan readiness."
        },
        {
          "overlayId": "compliance",
          "label": "Compliance",
          "status": "blocked",
          "detail": "Compliance posture is blocked by Plan readiness."
        }
      ]
    },
    {
      "stageId": "02-design",
      "stageName": "Design",
      "cells": [
        {
          "overlayId": "quality",
          "label": "Quality",
          "status": "pass",
          "detail": "Quality has no open blocker for this phase."
        },
        {
          "overlayId": "automation",
          "label": "Automation",
          "status": "pending",
          "detail": "Automation evidence is pending for this phase."
        },
        {
          "overlayId": "security",
          "label": "Security",
          "status": "pass",
          "detail": "Security has no open blocker for this phase."
        },
        {
          "overlayId": "risk",
          "label": "Risk",
          "status": "pass",
          "detail": "Risk has no open blocker for this phase."
        },
        {
          "overlayId": "compliance",
          "label": "Compliance",
          "status": "pass",
          "detail": "Compliance has no open blocker for this phase."
        }
      ]
    },
    {
      "stageId": "03-develop",
      "stageName": "Develop",
      "cells": [
        {
          "overlayId": "quality",
          "label": "Quality",
          "status": "blocked",
          "detail": "Quality posture is blocked by Develop readiness."
        },
        {
          "overlayId": "automation",
          "label": "Automation",
          "status": "pending",
          "detail": "Automation evidence is pending for this phase."
        },
        {
          "overlayId": "security",
          "label": "Security",
          "status": "blocked",
          "detail": "Security posture is blocked by Develop readiness."
        },
        {
          "overlayId": "risk",
          "label": "Risk",
          "status": "blocked",
          "detail": "Risk posture is blocked by Develop readiness."
        },
        {
          "overlayId": "compliance",
          "label": "Compliance",
          "status": "blocked",
          "detail": "Compliance posture is blocked by Develop readiness."
        }
      ]
    },
    {
      "stageId": "04-build",
      "stageName": "Build",
      "cells": [
        {
          "overlayId": "quality",
          "label": "Quality",
          "status": "blocked",
          "detail": "Quality posture is blocked by Build readiness."
        },
        {
          "overlayId": "automation",
          "label": "Automation",
          "status": "pending",
          "detail": "Automation evidence is pending for this phase."
        },
        {
          "overlayId": "security",
          "label": "Security",
          "status": "blocked",
          "detail": "Security posture is blocked by Build readiness."
        },
        {
          "overlayId": "risk",
          "label": "Risk",
          "status": "blocked",
          "detail": "Risk posture is blocked by Build readiness."
        },
        {
          "overlayId": "compliance",
          "label": "Compliance",
          "status": "blocked",
          "detail": "Compliance posture is blocked by Build readiness."
        }
      ]
    },
    {
      "stageId": "05-test",
      "stageName": "Test",
      "cells": [
        {
          "overlayId": "quality",
          "label": "Quality",
          "status": "blocked",
          "detail": "Quality posture is blocked by Test readiness."
        },
        {
          "overlayId": "automation",
          "label": "Automation",
          "status": "pending",
          "detail": "Automation evidence is pending for this phase."
        },
        {
          "overlayId": "security",
          "label": "Security",
          "status": "blocked",
          "detail": "Security posture is blocked by Test readiness."
        },
        {
          "overlayId": "risk",
          "label": "Risk",
          "status": "blocked",
          "detail": "Risk posture is blocked by Test readiness."
        },
        {
          "overlayId": "compliance",
          "label": "Compliance",
          "status": "blocked",
          "detail": "Compliance posture is blocked by Test readiness."
        }
      ]
    },
    {
      "stageId": "06-deploy",
      "stageName": "Deploy",
      "cells": [
        {
          "overlayId": "quality",
          "label": "Quality",
          "status": "blocked",
          "detail": "Quality posture is blocked by Deploy readiness."
        },
        {
          "overlayId": "automation",
          "label": "Automation",
          "status": "pending",
          "detail": "Automation evidence is pending for this phase."
        },
        {
          "overlayId": "security",
          "label": "Security",
          "status": "blocked",
          "detail": "Security posture is blocked by Deploy readiness."
        },
        {
          "overlayId": "risk",
          "label": "Risk",
          "status": "blocked",
          "detail": "Risk posture is blocked by Deploy readiness."
        },
        {
          "overlayId": "compliance",
          "label": "Compliance",
          "status": "blocked",
          "detail": "Compliance posture is blocked by Deploy readiness."
        }
      ]
    },
    {
      "stageId": "07-operate",
      "stageName": "Operate",
      "cells": [
        {
          "overlayId": "quality",
          "label": "Quality",
          "status": "blocked",
          "detail": "Quality posture is blocked by Operate readiness."
        },
        {
          "overlayId": "automation",
          "label": "Automation",
          "status": "pending",
          "detail": "Automation evidence is pending for this phase."
        },
        {
          "overlayId": "security",
          "label": "Security",
          "status": "blocked",
          "detail": "Security posture is blocked by Operate readiness."
        },
        {
          "overlayId": "risk",
          "label": "Risk",
          "status": "blocked",
          "detail": "Risk posture is blocked by Operate readiness."
        },
        {
          "overlayId": "compliance",
          "label": "Compliance",
          "status": "blocked",
          "detail": "Compliance posture is blocked by Operate readiness."
        }
      ]
    },
    {
      "stageId": "08-monitor",
      "stageName": "Monitor",
      "cells": [
        {
          "overlayId": "quality",
          "label": "Quality",
          "status": "blocked",
          "detail": "Quality posture is blocked by Monitor readiness."
        },
        {
          "overlayId": "automation",
          "label": "Automation",
          "status": "pending",
          "detail": "Automation evidence is pending for this phase."
        },
        {
          "overlayId": "security",
          "label": "Security",
          "status": "blocked",
          "detail": "Security posture is blocked by Monitor readiness."
        },
        {
          "overlayId": "risk",
          "label": "Risk",
          "status": "blocked",
          "detail": "Risk posture is blocked by Monitor readiness."
        },
        {
          "overlayId": "compliance",
          "label": "Compliance",
          "status": "blocked",
          "detail": "Compliance posture is blocked by Monitor readiness."
        }
      ]
    },
    {
      "stageId": "09-govern",
      "stageName": "Govern",
      "cells": [
        {
          "overlayId": "quality",
          "label": "Quality",
          "status": "blocked",
          "detail": "Quality posture is blocked by Govern readiness."
        },
        {
          "overlayId": "automation",
          "label": "Automation",
          "status": "pending",
          "detail": "Automation evidence is pending for this phase."
        },
        {
          "overlayId": "security",
          "label": "Security",
          "status": "blocked",
          "detail": "Security posture is blocked by Govern readiness."
        },
        {
          "overlayId": "risk",
          "label": "Risk",
          "status": "blocked",
          "detail": "Risk posture is blocked by Govern readiness."
        },
        {
          "overlayId": "compliance",
          "label": "Compliance",
          "status": "blocked",
          "detail": "Compliance posture is blocked by Govern readiness."
        }
      ]
    }
  ],
  "nextActions": [
    {
      "priority": "High",
      "area": "Project Intake",
      "item": "Populate required artifact: high-level-design.md.",
      "route": "stages/00-project-intake",
      "status": "Blocked"
    },
    {
      "priority": "High",
      "area": "Plan",
      "item": "Populate required artifact: change-register.md.",
      "route": "stages/plan",
      "status": "Blocked"
    },
    {
      "priority": "High",
      "area": "Develop",
      "item": "Populate required artifact: generate-screen-mock.",
      "route": "stages/develop",
      "status": "Blocked"
    },
    {
      "priority": "High",
      "area": "Build",
      "item": "Populate required artifact: build-readiness.md.",
      "route": "stages/build",
      "status": "Blocked"
    },
    {
      "priority": "High",
      "area": "Test",
      "item": "Populate required artifact: change-slice-index.md.",
      "route": "stages/test",
      "status": "Blocked"
    },
    {
      "priority": "High",
      "area": "Deploy",
      "item": "Populate required artifact: release-readiness.md.",
      "route": "stages/deploy",
      "status": "Blocked"
    },
    {
      "priority": "High",
      "area": "Operate",
      "item": "Populate required artifact: operating-model.md.",
      "route": "stages/operate",
      "status": "Blocked"
    },
    {
      "priority": "High",
      "area": "Monitor",
      "item": "Populate required artifact: monitoring-model.md.",
      "route": "stages/monitor",
      "status": "Blocked"
    },
    {
      "priority": "High",
      "area": "Govern",
      "item": "Populate required artifact: change-register.md.",
      "route": "stages/govern",
      "status": "Blocked"
    },
    {
      "priority": "High",
      "area": "Required artifacts",
      "item": "47 required stage artifact(s) are missing or template-only.",
      "route": "code-studio-adlc-workbench",
      "status": "Blocked"
    }
  ],
  "slices": [],
  "stackVisibility": {
    "summary": {
      "selectedDecisions": 5,
      "pendingDecisions": 0,
      "blockedDecisions": 0,
      "specialistCoverage": 6,
      "sliceObligations": 0,
      "slicesWithStackSignals": 0
    },
    "stackDecisions": [
      {
        "component": "TCAP-001 - **Executive & Governance Web SPA**: Accessible, keyboard-operable SPA supporting Executive summary, group pages, 6-tab engagement workspace, inline checklists, and Teams/SharePoint tab embedding",
        "decisionClass": "",
        "recommendedOption": "custom (frontend-react); **React + TypeScript + Fluent UI** (with table virtualization and accessible SVG+text charts)",
        "optionsConsidered": "Alternative: Angular (frontend-angular). React + Fluent UI aligns directly with M365/Teams look-and-feel (plan-input.md §2), WCAG 2.1 AA, and shares TypeScript validation/rules directly",
        "toolNames": "",
        "selectionStatus": "user-confirmed",
        "downstreamImpact": "ARCH-ELEM-002, ARCH-ELEM-006",
        "specialistContributors": "user-confirmed; Engineering Lead; confirmed in CP-02.02-ARCH-001"
      },
      {
        "component": "TCAP-002 - **Governance REST API & Policy Engine**: Authenticated HTTPS JSON API (/api/v1), Entra ID JWT validation, centralized can() authorization, ETag concurrency, idempotent commands, and transactional orchestration",
        "decisionClass": "",
        "recommendedOption": "custom (backend-node-typescript); **Node.js + TypeScript** (Fastify or NestJS REST API)",
        "optionsConsidered": "Alternatives: .NET (backend-dotnet), Python (backend-python), Java (backend-java). Node/TypeScript enables zero-translation sharing of the pure rules & validation kernel (TCAP-003) with the React SPA (plan-input.md §2)",
        "toolNames": "",
        "selectionStatus": "user-confirmed",
        "downstreamImpact": "ARCH-ELEM-003, ARCH-ELEM-006",
        "specialistContributors": "user-confirmed; Engineering Lead; confirmed in CP-02.02-ARCH-001"
      },
      {
        "component": "TCAP-003 - **Pure Rules, Classification & Validation Kernel**: Zero-I/O deterministic engine computing RAG, dimensions, reasons, classification (BR-1.1), date planning (BR-2.2), phase gating (BR-2.5–2.8), and schema validation",
        "decisionClass": "",
        "recommendedOption": "custom; **Shared TypeScript Pure Package** consumed by API (authoritative) and SPA (preview)",
        "optionsConsidered": "Alternative: Duplicate rules in C#/Python + TypeScript. Rejected because plan-input.md §2 and Constitution VI favor one shared pure module ensuring identical client/server behavior",
        "toolNames": "",
        "selectionStatus": "user-confirmed",
        "downstreamImpact": "ARCH-ELEM-006 (embedded in ARCH-ELEM-002 and ARCH-ELEM-003)",
        "specialistContributors": "user-confirmed; Engineering Lead; confirmed in CP-02.02-ARCH-001"
      },
      {
        "component": "TCAP-004 - **Transactional System of Record & Materialized Read Store**: Relational persistence for master data, baselines, CRs, checklists, materialized EngagementHealth, and storage-locked append-only audit/snapshot tables",
        "decisionClass": "",
        "recommendedOption": "platform (datastore-postgres); **PostgreSQL** (with relational FKs, composite indexes, JSONB for snapshots/templates, and DB-enforced append-only triggers/grants)",
        "optionsConsidered": "Alternatives: Microsoft SQL / Azure SQL (datastore-mssql), MongoDB (datastore-mongodb). Relational DB recommended in plan-input.md §2 over document store for strict integrity, group reporting, and append-only audit enforcement; PostgreSQL chosen for open portability + JSONB snapshot flexibility",
        "toolNames": "",
        "selectionStatus": "user-confirmed",
        "downstreamImpact": "ARCH-ELEM-005",
        "specialistContributors": "user-confirmed; Engineering Lead; confirmed in CP-02.02-ARCH-001"
      },
      {
        "component": "TCAP-005 - **Scheduled Governance Jobs & Notification Dispatcher**: Daily time-rule evaluation (overdue milestones/actions/reviews, override expiry, audit hash-chain verify), Monday 00:00 HealthSnapshot job, and async Email/Teams dispatch",
        "decisionClass": "",
        "recommendedOption": "custom + platform; **TypeScript Background Worker / Platform Scheduler** + Corporate Email (SMTP/Graph) & Teams Webhook/Bot",
        "optionsConsidered": "Alternatives: External message broker / separate microservices. Unnecessary at 1,000 engagements; in-platform job scheduler + DB outbox/queue keeps deployment simple (Constitution IX)",
        "toolNames": "",
        "selectionStatus": "user-confirmed",
        "downstreamImpact": "ARCH-ELEM-004",
        "specialistContributors": "user-confirmed; PMO Lead; confirmed in CP-02.02-ARCH-001"
      },
      {
        "component": "TCAP-006 - **Macro-Free Workbook Parser & Scoped Exporter**: Reads raw cell values and cached formulas from .xlsx/.xlsm without executing macros; generates scope-filtered .xlsx/.csv exports",
        "decisionClass": "",
        "recommendedOption": "reuse (TypeScript spreadsheet library); **Server-side .xlsx/.xlsm parser & .xlsx/.csv generator** inside API/worker",
        "optionsConsidered": "Alternative: Client-side-only parsing. Server-side authoritative parsing ensures security, 25 MB limit enforcement, macro non-execution, and scope-verified exports",
        "toolNames": "",
        "selectionStatus": "defined;-solution-architect;-library-selection-finalized-in-02.05",
        "downstreamImpact": "ARCH-ELEM-003",
        "specialistContributors": "defined; Solution Architect; library selection finalized in 02.05"
      }
    ],
    "qaTooling": [
      {
        "selectedStackOrSurface": "Shared Pure TypeScript Kernel + Node.js API + React SPA",
        "sourceDecision": "QA-TOOL-001 - Fast native TypeScript/ESM runner sharing config across frontend, API, and pure kernel",
        "capabilities": "unit-validation",
        "recommendedToolFamily": "**Vitest** (with V8 coverage)",
        "selectionStatus": "user-confirmed",
        "downstreamImpact": "CI + local dev | JUnit/JSON test summary + line coverage report (>=90% kernel) | Engineering Lead"
      },
      {
        "selectedStackOrSurface": "React + Fluent UI SPA",
        "sourceDecision": "QA-TOOL-002 - Standard accessible DOM behavior testing for React + Fluent UI without brittle snapshots",
        "capabilities": "component-validation",
        "recommendedToolFamily": "**Vitest + React Testing Library**",
        "selectionStatus": "user-confirmed",
        "downstreamImpact": "CI + local dev | Component test report with ARIA/state assertions | Frontend Lead"
      },
      {
        "selectedStackOrSurface": "Node.js + TypeScript REST API (/api/v1)",
        "sourceDecision": "QA-TOOL-003 - Directly exercises HTTP routes, ETag headers, and api.md error payloads",
        "capabilities": "api-contract-validation",
        "recommendedToolFamily": "**Vitest + Fastify inject / Supertest + OpenAPI 3.1 schema validator**",
        "selectionStatus": "user-confirmed",
        "downstreamImpact": "CI + staging smoke | API contract & negative authZ (404/403/409/412) report | QA Architect"
      },
      {
        "selectedStackOrSurface": "Browser + Microsoft Teams tab web surface",
        "sourceDecision": "QA-TOOL-004 - Cross-engine coverage matching NFR-006 (Edge, Chrome, Safari) and Teams web profile",
        "capabilities": "browser-e2e-validation",
        "recommendedToolFamily": "**Playwright** (Chromium, WebKit, Edge profiles)",
        "selectionStatus": "user-confirmed",
        "downstreamImpact": "CI + staging | Playwright HTML report, video/trace on failure | QA Architect"
      },
      {
        "selectedStackOrSurface": "React + Fluent UI SPA (ux-spec.md)",
        "sourceDecision": "QA-TOOL-005 - Reuses Playwright across breakpoints without introducing external SaaS visual diff services",
        "capabilities": "visual-parity-validation",
        "recommendedToolFamily": "**Playwright screenshot comparison + manual UX design review**",
        "selectionStatus": "user-confirmed",
        "downstreamImpact": "CI + staging | Viewport screenshots (1440px, 768px, 360px) + parity checklist | UX Lead"
      },
      {
        "selectedStackOrSurface": "All UI screens & keyboard flows",
        "sourceDecision": "QA-TOOL-006 - Combines automated WCAG 2.1 AA scanning inside Playwright with mandatory keyboard/non-color checks",
        "capabilities": "accessibility-validation",
        "recommendedToolFamily": "**@axe-core/playwright + manual WCAG 2.1 AA keyboard checklist**",
        "selectionStatus": "user-confirmed",
        "downstreamImpact": "CI + staging | Axe violation report (0 critical/serious) + quickstart.md §L sign-off | UX Lead / QA Architect"
      },
      {
        "selectedStackOrSurface": "TypeScript monorepo + PostgreSQL + CI pipeline",
        "sourceDecision": "QA-TOOL-007 - Satisfies NFR-003 and plan-input.md §8 CI security scanning without extra platform overhead",
        "capabilities": "security-validation",
        "recommendedToolFamily": "**ESLint security rules + npm audit + Semgrep + gitleaks**",
        "selectionStatus": "user-confirmed",
        "downstreamImpact": "CI pipeline | Static analysis, dependency, and secret scan reports | Security Lead"
      },
      {
        "selectedStackOrSurface": "PostgreSQL + test suites",
        "sourceDecision": "QA-TOOL-008 - Ensures isolated repeatable integration/import tests against real PostgreSQL triggers and JSONB",
        "capabilities": "test-data-management",
        "recommendedToolFamily": "**Testcontainers (PostgreSQL) + TypeScript deterministic seed/fixture builders**",
        "selectionStatus": "user-confirmed",
        "downstreamImpact": "CI + staging | Ephemeral DB migration/seed log + synthetic edge-case fixtures | QA Architect / Data Architect"
      },
      {
        "selectedStackOrSurface": "Workbook importer + PostgreSQL schema",
        "sourceDecision": "QA-TOOL-009 - Proves import-spec.md §8 exactness, idempotency, and DB-enforced append-only invariants (SC-006, SC-007)",
        "capabilities": "data-quality-validation",
        "recommendedToolFamily": "**Vitest golden-file reconciliation harness + PostgreSQL migration & immutability suite**",
        "selectionStatus": "user-confirmed",
        "downstreamImpact": "CI + staging | Golden 159-row reconciliation diff + DB trigger refusal & hash-chain verification log | Data Architect"
      },
      {
        "selectedStackOrSurface": "REST API + PostgreSQL (EngagementHealth)",
        "sourceDecision": "QA-TOOL-010 - Lightweight scriptable load generator checking NFR-001 / SC-008 against 1,000 engagements and 200 concurrent users",
        "capabilities": "performance-validation",
        "recommendedToolFamily": "**k6** + PostgreSQL EXPLAIN ANALYZE checks",
        "selectionStatus": "user-confirmed",
        "downstreamImpact": "Staging (production-like volume) | k6 p95 latency summary (at most 2s summary, at most 500ms save) + query plan log | Engineering Lead"
      }
    ],
    "capabilityObligations": []
  },
  "coverage": [
    {
      "name": "Required artifacts",
      "status": "blocked",
      "value": "18/65",
      "detail": "47 required stage artifact(s) are missing or template-only."
    },
    {
      "name": "Artifact population",
      "status": "pass",
      "value": "30/84",
      "detail": "Counts populated stage artifacts from local SAA folders."
    },
    {
      "name": "Handoffs",
      "status": "pending",
      "value": "0",
      "detail": "Counts populated handoff files under stage and slice run records."
    },
    {
      "name": "Worklogs",
      "status": "pending",
      "value": "0",
      "detail": "Counts populated worklogs and run metrics."
    },
    {
      "name": "Traceability records",
      "status": "pass",
      "value": "2",
      "detail": "Counts populated run traceability files under stage and slice run records."
    },
    {
      "name": "Slice registry",
      "status": "pending",
      "value": "0",
      "detail": "Counts slices registered under code-studio-adlc-workbench/slices."
    },
    {
      "name": "Phase backbone",
      "status": "pass",
      "value": "10",
      "detail": "Derived from code-studio-adlc-workbench/shared/adlc-backbone.js."
    }
  ],
  "risks": [
    "47 required stage artifact(s) are missing or template-only.",
    "Project Intake is blocked: Populate required artifact: high-level-design.md.",
    "Plan is blocked: Populate required artifact: change-register.md.",
    "Develop is blocked: Populate required artifact: generate-screen-mock.",
    "Build is blocked: Populate required artifact: build-readiness.md.",
    "Test is blocked: Populate required artifact: change-slice-index.md.",
    "Deploy is blocked: Populate required artifact: release-readiness.md.",
    "Operate is blocked: Populate required artifact: operating-model.md.",
    "Monitor is blocked: Populate required artifact: monitoring-model.md.",
    "Govern is blocked: Populate required artifact: change-register.md.",
    "No SAA slices are registered yet, so tranche and implementation readiness are thin.",
    "No populated handoff files were detected, so downstream phase transitions may lack explicit evidence."
  ],
  "workspaces": {
    "00-project-intake": {
      "id": "00-project-intake",
      "name": "Project Intake",
      "displayId": "00",
      "purpose": "Initiate the Code Studio project, register intake sources, classify downstream relevance, bind the methodology version, and make the project ready for SDLC execution.",
      "status": "blocked",
      "artifacts": [
        {
          "stageId": "00-project-intake",
          "artifactKey": "brownfield-high-level-design",
          "fileName": "high-level-design.md",
          "path": "stages/00-project-intake/brownfield-architecture/high-level-design.md",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "brownfield-baseline-promotion",
          "fileName": "baseline-promotion.json",
          "path": "stages/00-project-intake/brownfield-baseline-promotion/baseline-promotion.json",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "brownfield-code-element-record-index",
          "fileName": "code-element-record-index.json",
          "path": "stages/00-project-intake/brownfield-code-element-records/code-element-record-index.json",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "brownfield-code-view",
          "fileName": "code-view.md",
          "path": "stages/00-project-intake/brownfield-code-view/code-view.md",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "brownfield-component-view",
          "fileName": "component-view.md",
          "path": "stages/00-project-intake/brownfield-component-view/component-view.md",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "brownfield-container-view",
          "fileName": "container-view.md",
          "path": "stages/00-project-intake/brownfield-container-view/container-view.md",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "brownfield-data-architecture",
          "fileName": "data-architecture.md",
          "path": "stages/00-project-intake/brownfield-data-architecture/data-architecture.md",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "brownfield-code-inventory",
          "fileName": "code-inventory.json",
          "path": "stages/00-project-intake/brownfield-inventory/code-inventory.json",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "brownfield-data-inventory",
          "fileName": "data-inventory.json",
          "path": "stages/00-project-intake/brownfield-inventory/data-inventory.json",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "brownfield-inventory-manifest",
          "fileName": "inventory-manifest.json",
          "path": "stages/00-project-intake/brownfield-inventory/inventory-manifest.json",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "brownfield-quality-inventory",
          "fileName": "quality-inventory.json",
          "path": "stages/00-project-intake/brownfield-inventory/quality-inventory.json",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "brownfield-runtime-operability-inventory",
          "fileName": "runtime-operability-inventory.json",
          "path": "stages/00-project-intake/brownfield-inventory/runtime-operability-inventory.json",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "brownfield-screen-experience-inventory",
          "fileName": "screen-experience-inventory.json",
          "path": "stages/00-project-intake/brownfield-inventory/screen-experience-inventory.json",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "brownfield-source-catalog",
          "fileName": "source-catalog.json",
          "path": "stages/00-project-intake/brownfield-inventory/source-catalog.json",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "brownfield-qa-strategy",
          "fileName": "qa-strategy.md",
          "path": "stages/00-project-intake/brownfield-qa-strategy/qa-strategy.md",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "brownfield-requirements-and-flow",
          "fileName": "requirements-and-flow.md",
          "path": "stages/00-project-intake/brownfield-requirements-and-flow/requirements-and-flow.md",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "brownfield-design-system",
          "fileName": "DESIGN.md",
          "path": "stages/00-project-intake/brownfield-screen-experience/DESIGN.md",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "brownfield-global-shell",
          "fileName": "global-shell.html",
          "path": "stages/00-project-intake/brownfield-screen-experience/global-shell.html",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "brownfield-screen-experience-index",
          "fileName": "screen-mock-inventory.json",
          "path": "stages/00-project-intake/brownfield-screen-experience/screen-mock-inventory.json",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "brownfield-solution",
          "fileName": "solution.md",
          "path": "stages/00-project-intake/brownfield-solution-blueprint/solution.md",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "brownfield-system-context",
          "fileName": "system-context.md",
          "path": "stages/00-project-intake/brownfield-system-context/system-context.md",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "brownfield-technology-runtime-operability",
          "fileName": "technology-runtime-operability.md",
          "path": "stages/00-project-intake/brownfield-technology-runtime-operability/technology-runtime-operability.md",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "brownfield-quality-asset-catalog",
          "fileName": "quality-asset-catalog.md",
          "path": "stages/00-project-intake/brownfield-test-reconstruction/quality-asset-catalog.md",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "brownfield-reconstructed-test-case-catalog",
          "fileName": "test-case-catalog.md",
          "path": "stages/00-project-intake/brownfield-test-reconstruction/test-case-catalog.md",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "brownfield-test-code-view",
          "fileName": "test-code-view.md",
          "path": "stages/00-project-intake/brownfield-test-reconstruction/test-code-view.md",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "brownfield-reconstructed-test-readiness",
          "fileName": "test-data-environment-readiness.md",
          "path": "stages/00-project-intake/brownfield-test-reconstruction/test-data-environment-readiness.md",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "brownfield-reconstructed-test-plan",
          "fileName": "test-plan.md",
          "path": "stages/00-project-intake/brownfield-test-reconstruction/test-plan.md",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "brownfield-test-reconstruction-index",
          "fileName": "test-reconstruction-index.json",
          "path": "stages/00-project-intake/brownfield-test-reconstruction/test-reconstruction-index.json",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "brownfield-reconstructed-test-slice-index",
          "fileName": "test-slice-index.md",
          "path": "stages/00-project-intake/brownfield-test-reconstruction/test-slice-index.md",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "brownfield-baseline-reconciliation",
          "fileName": "baseline-reconciliation.json",
          "path": "stages/00-project-intake/brownfield-traceability/baseline-reconciliation.json",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "initial-requirements",
          "fileName": "initial-requirements.txt",
          "path": "stages/00-project-intake/documents/initial-requirements.txt",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "intake-analysis",
          "fileName": "source-routing.json",
          "path": "stages/00-project-intake/intake-analysis/source-routing.json",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "README",
          "fileName": "README.md",
          "path": "stages/00-project-intake/sources/uploads/documents/README.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "api",
          "fileName": "api.md",
          "path": "stages/00-project-intake/sources/uploads/documents/api.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "business-rules",
          "fileName": "business-rules.md",
          "path": "stages/00-project-intake/sources/uploads/documents/business-rules.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "constitution",
          "fileName": "constitution.md",
          "path": "stages/00-project-intake/sources/uploads/documents/constitution.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "control-catalog",
          "fileName": "control-catalog.md",
          "path": "stages/00-project-intake/sources/uploads/documents/control-catalog.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "data-model",
          "fileName": "data-model.md",
          "path": "stages/00-project-intake/sources/uploads/documents/data-model.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "import-spec",
          "fileName": "import-spec.md",
          "path": "stages/00-project-intake/sources/uploads/documents/import-spec.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "plan-input",
          "fileName": "plan-input.md",
          "path": "stages/00-project-intake/sources/uploads/documents/plan-input.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "quickstart",
          "fileName": "quickstart.md",
          "path": "stages/00-project-intake/sources/uploads/documents/quickstart.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "requirements",
          "fileName": "requirements.md",
          "path": "stages/00-project-intake/sources/uploads/documents/requirements.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "spec",
          "fileName": "spec.md",
          "path": "stages/00-project-intake/sources/uploads/documents/spec.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "ux-spec",
          "fileName": "ux-spec.md",
          "path": "stages/00-project-intake/sources/uploads/documents/ux-spec.md",
          "required": false,
          "status": "present"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "promoted-high-level-design",
          "fileName": "high-level-design.md",
          "path": "stages/design/architecture-hld/high-level-design.md",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "promoted-data-architecture",
          "fileName": "data-architecture.md",
          "path": "stages/design/data-architecture/data-architecture.md",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "promoted-qa-strategy",
          "fileName": "qa-strategy.md",
          "path": "stages/design/qa-strategy/qa-strategy.md",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "promoted-solution",
          "fileName": "solution.md",
          "path": "stages/design/solution/solution.md",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "promoted-design-system",
          "fileName": "DESIGN.md",
          "path": "stages/design/ui-design/DESIGN.md",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "promoted-global-shell",
          "fileName": "global-shell.html",
          "path": "stages/design/ui-design/global-shell.html",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "change-register",
          "fileName": "change-register.md",
          "path": "stages/govern/change-control/change-register.md",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "00-project-intake",
          "artifactKey": "promoted-requirements-and-flow",
          "fileName": "requirements-and-flow.md",
          "path": "stages/plan/requirements-and-flow/requirements-and-flow.md",
          "required": true,
          "status": "present"
        }
      ],
      "handoffs": [],
      "worklogs": [],
      "traceabilities": [],
      "gates": [
        {
          "key": "00-project-intake-draft-ready",
          "label": "Intake source exists",
          "required": true,
          "status": "pass",
          "evidence": "initial-requirements"
        },
        {
          "key": "00-01-intake-classification-draft-ready",
          "label": "Intake classification baseline approved",
          "required": true,
          "status": "pass",
          "evidence": "intake-analysis"
        }
      ],
      "activities": [
        {
          "id": "01-intake-analysis",
          "displayId": "00.01",
          "name": "Intake Classification",
          "purpose": "Classify each ingested source once and govern raw-source routing to the four authorized foundational activities.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "00-project-intake",
              "artifactKey": "intake-analysis",
              "fileName": "source-routing.json",
              "path": "stages/00-project-intake/intake-analysis/source-routing.json",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": true,
          "missingRequiredArtifacts": [],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "00-01-intake-classification-draft-ready",
              "label": "Intake classification baseline exists",
              "required": true,
              "status": "pass",
              "evidence": "intake-analysis"
            }
          ],
          "nextAction": "Use populated primary artifacts as downstream inputs.",
          "latestRun": {
            "runId": "2026-11-26T12-04-59-238Z-915adbe9",
            "scopeKey": null,
            "startedAt": "2026-11-26T12:04:59.238Z",
            "endedAt": "2026-11-26T12:07:17.347Z",
            "elapsedMs": 138109,
            "completionState": "completed",
            "operation": "run",
            "cycleId": "PLAN-PROJECT-001",
            "activityIncrementalTokenAccounting": {
              "tokenAccountingMethod": "AIT-v1",
              "modelCalls": null,
              "activityIncrementalTokens": null,
              "uncachedPromptTokens": null,
              "completionTokens": null
            }
          }
        },
        {
          "id": "change-intake",
          "displayId": "00.02",
          "name": "Change Intake",
          "purpose": "Capture post-baseline enhancements and CRs in the Change Request Register.",
          "status": "blocked",
          "artifacts": [
            {
              "stageId": "00-project-intake",
              "artifactKey": "change-register",
              "fileName": "change-register.md",
              "path": "stages/govern/change-control/change-register.md",
              "required": true,
              "status": "missing"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": false,
          "missingRequiredArtifacts": [
            "stages/govern/change-control/change-register.md"
          ],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "00.02-ready",
              "label": "Change Intake output exists",
              "required": true,
              "status": "blocked",
              "evidence": "change-register"
            }
          ],
          "nextAction": "Populate required artifact: change-register.md."
        },
        {
          "id": "brownfield-inventory",
          "displayId": "00.03",
          "name": "Brownfield Source Inventory And Decomposition",
          "purpose": "Create a comprehensive, dispositioned source inventory, evidence index, system decomposition, analysis partition map, and explicit coverage metrics.",
          "status": "blocked",
          "artifacts": [
            {
              "stageId": "00-project-intake",
              "artifactKey": "brownfield-inventory-manifest",
              "fileName": "inventory-manifest.json",
              "path": "stages/00-project-intake/brownfield-inventory/inventory-manifest.json",
              "required": true,
              "status": "missing"
            },
            {
              "stageId": "00-project-intake",
              "artifactKey": "brownfield-source-catalog",
              "fileName": "source-catalog.json",
              "path": "stages/00-project-intake/brownfield-inventory/source-catalog.json",
              "required": true,
              "status": "missing"
            },
            {
              "stageId": "00-project-intake",
              "artifactKey": "brownfield-code-inventory",
              "fileName": "code-inventory.json",
              "path": "stages/00-project-intake/brownfield-inventory/code-inventory.json",
              "required": true,
              "status": "missing"
            },
            {
              "stageId": "00-project-intake",
              "artifactKey": "brownfield-data-inventory",
              "fileName": "data-inventory.json",
              "path": "stages/00-project-intake/brownfield-inventory/data-inventory.json",
              "required": true,
              "status": "missing"
            },
            {
              "stageId": "00-project-intake",
              "artifactKey": "brownfield-runtime-operability-inventory",
              "fileName": "runtime-operability-inventory.json",
              "path": "stages/00-project-intake/brownfield-inventory/runtime-operability-inventory.json",
              "required": true,
              "status": "missing"
            },
            {
              "stageId": "00-project-intake",
              "artifactKey": "brownfield-screen-experience-inventory",
              "fileName": "screen-experience-inventory.json",
              "path": "stages/00-project-intake/brownfield-inventory/screen-experience-inventory.json",
              "required": true,
              "status": "missing"
            },
            {
              "stageId": "00-project-intake",
              "artifactKey": "brownfield-quality-inventory",
              "fileName": "quality-inventory.json",
              "path": "stages/00-project-intake/brownfield-inventory/quality-inventory.json",
              "required": true,
              "status": "missing"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": false,
          "missingRequiredArtifacts": [
            "stages/00-project-intake/brownfield-inventory/inventory-manifest.json",
            "stages/00-project-intake/brownfield-inventory/source-catalog.json",
            "stages/00-project-intake/brownfield-inventory/code-inventory.json",
            "stages/00-project-intake/brownfield-inventory/data-inventory.json",
            "stages/00-project-intake/brownfield-inventory/runtime-operability-inventory.json",
            "stages/00-project-intake/brownfield-inventory/screen-experience-inventory.json",
            "stages/00-project-intake/brownfield-inventory/quality-inventory.json"
          ],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "00.03-ready",
              "label": "Brownfield Source Inventory And Decomposition output exists with evidence or explicit qualified gaps",
              "required": true,
              "status": "blocked",
              "evidence": "brownfield-inventory-manifest"
            }
          ],
          "nextAction": "Populate required artifact: inventory-manifest.json."
        },
        {
          "id": "brownfield-code-view",
          "displayId": "00.04",
          "name": "Reconstruct C4 Code View",
          "purpose": "Reconstruct material code elements, responsibilities, and initial relationships as an evidence-linked C4 Code View that indexes the detailed 00.05 records.",
          "status": "blocked",
          "artifacts": [
            {
              "stageId": "00-project-intake",
              "artifactKey": "brownfield-code-view",
              "fileName": "code-view.md",
              "path": "stages/00-project-intake/brownfield-code-view/code-view.md",
              "required": true,
              "status": "missing"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": false,
          "missingRequiredArtifacts": [
            "stages/00-project-intake/brownfield-code-view/code-view.md"
          ],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "00.04-ready",
              "label": "Reconstruct C4 Code View output exists with evidence or explicit qualified gaps",
              "required": true,
              "status": "blocked",
              "evidence": "brownfield-code-view"
            }
          ],
          "nextAction": "Populate required artifact: code-view.md."
        },
        {
          "id": "brownfield-code-element-records",
          "displayId": "00.05",
          "name": "Reconstruct Code Element Records",
          "purpose": "Create one evidence-linked, repair-oriented current-state record for every material element in the C4 Code View.",
          "status": "blocked",
          "artifacts": [
            {
              "stageId": "00-project-intake",
              "artifactKey": "brownfield-code-element-record-index",
              "fileName": "code-element-record-index.json",
              "path": "stages/00-project-intake/brownfield-code-element-records/code-element-record-index.json",
              "required": true,
              "status": "missing"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": false,
          "missingRequiredArtifacts": [
            "stages/00-project-intake/brownfield-code-element-records/code-element-record-index.json"
          ],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "00.05-ready",
              "label": "Code Element Record index and one-to-one record set pass the activity contract",
              "required": true,
              "status": "blocked",
              "evidence": "brownfield-code-element-record-index"
            }
          ],
          "nextAction": "Populate required artifact: code-element-record-index.json."
        },
        {
          "id": "brownfield-data-architecture",
          "displayId": "00.06",
          "name": "Reconstruct Data Architecture",
          "purpose": "Reconstruct current-state data architecture at field level, including keys, indexes, constraints, relationships, ownership, lifecycle, and evidence-bounded table/collection and record-count metrics.",
          "status": "blocked",
          "artifacts": [
            {
              "stageId": "00-project-intake",
              "artifactKey": "brownfield-data-architecture",
              "fileName": "data-architecture.md",
              "path": "stages/00-project-intake/brownfield-data-architecture/data-architecture.md",
              "required": true,
              "status": "missing"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": false,
          "missingRequiredArtifacts": [
            "stages/00-project-intake/brownfield-data-architecture/data-architecture.md"
          ],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "00.06-ready",
              "label": "Reconstructed data architecture passes the activity contract",
              "required": true,
              "status": "blocked",
              "evidence": "brownfield-data-architecture"
            }
          ],
          "nextAction": "Populate required artifact: data-architecture.md."
        },
        {
          "id": "brownfield-technology-runtime-operability",
          "displayId": "00.07",
          "name": "Reconstruct Technology, Runtime And Operability",
          "purpose": "Reconstruct the evidence-bounded current-state technology stack, runtime units and topology, integrations, security surfaces, configuration model, binary tools, and observable operability characteristics.",
          "status": "blocked",
          "artifacts": [
            {
              "stageId": "00-project-intake",
              "artifactKey": "brownfield-technology-runtime-operability",
              "fileName": "technology-runtime-operability.md",
              "path": "stages/00-project-intake/brownfield-technology-runtime-operability/technology-runtime-operability.md",
              "required": true,
              "status": "missing"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": false,
          "missingRequiredArtifacts": [
            "stages/00-project-intake/brownfield-technology-runtime-operability/technology-runtime-operability.md"
          ],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "00.07-ready",
              "label": "Technology, runtime, integration, security, configuration, binary-tool, and operability reconstruction passes its contract",
              "required": true,
              "status": "blocked",
              "evidence": "brownfield-technology-runtime-operability"
            }
          ],
          "nextAction": "Populate required artifact: technology-runtime-operability.md."
        },
        {
          "id": "brownfield-screen-experience",
          "displayId": "00.08",
          "name": "Reconstruct Screen Experience",
          "purpose": "Reconstruct source-structure-and-style-parity current-state screen mocks, screen inventory, global shell, and observed design-system rules from screen-level Code Elements.",
          "status": "blocked",
          "artifacts": [
            {
              "stageId": "00-project-intake",
              "artifactKey": "brownfield-screen-experience-index",
              "fileName": "screen-mock-inventory.json",
              "path": "stages/00-project-intake/brownfield-screen-experience/screen-mock-inventory.json",
              "required": true,
              "status": "missing"
            },
            {
              "stageId": "00-project-intake",
              "artifactKey": "brownfield-global-shell",
              "fileName": "global-shell.html",
              "path": "stages/00-project-intake/brownfield-screen-experience/global-shell.html",
              "required": true,
              "status": "missing"
            },
            {
              "stageId": "00-project-intake",
              "artifactKey": "brownfield-design-system",
              "fileName": "DESIGN.md",
              "path": "stages/00-project-intake/brownfield-screen-experience/DESIGN.md",
              "required": true,
              "status": "missing"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": false,
          "missingRequiredArtifacts": [
            "stages/00-project-intake/brownfield-screen-experience/screen-mock-inventory.json",
            "stages/00-project-intake/brownfield-screen-experience/global-shell.html",
            "stages/00-project-intake/brownfield-screen-experience/DESIGN.md"
          ],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "00.08-ready",
              "label": "Screen inventory, source-faithful mocks, global shell, and DESIGN.md pass structural, content, style, responsive, and state parity checks",
              "required": true,
              "status": "blocked",
              "evidence": "brownfield-screen-experience-index"
            }
          ],
          "nextAction": "Populate required artifact: screen-mock-inventory.json."
        },
        {
          "id": "brownfield-test-reconstruction",
          "displayId": "00.09",
          "name": "Reconstruct Test Stage",
          "purpose": "Reconstruct observed test implementation, inventoried qualityAssets, and Stage 05 evidence in reverse order, without linking tests to production code.",
          "status": "blocked",
          "artifacts": [
            {
              "stageId": "00-project-intake",
              "artifactKey": "brownfield-test-reconstruction-index",
              "fileName": "test-reconstruction-index.json",
              "path": "stages/00-project-intake/brownfield-test-reconstruction/test-reconstruction-index.json",
              "required": true,
              "status": "missing"
            },
            {
              "stageId": "00-project-intake",
              "artifactKey": "brownfield-test-code-view",
              "fileName": "test-code-view.md",
              "path": "stages/00-project-intake/brownfield-test-reconstruction/test-code-view.md",
              "required": true,
              "status": "missing"
            },
            {
              "stageId": "00-project-intake",
              "artifactKey": "brownfield-reconstructed-test-plan",
              "fileName": "test-plan.md",
              "path": "stages/00-project-intake/brownfield-test-reconstruction/test-plan.md",
              "required": true,
              "status": "missing"
            },
            {
              "stageId": "00-project-intake",
              "artifactKey": "brownfield-reconstructed-test-case-catalog",
              "fileName": "test-case-catalog.md",
              "path": "stages/00-project-intake/brownfield-test-reconstruction/test-case-catalog.md",
              "required": true,
              "status": "missing"
            },
            {
              "stageId": "00-project-intake",
              "artifactKey": "brownfield-reconstructed-test-slice-index",
              "fileName": "test-slice-index.md",
              "path": "stages/00-project-intake/brownfield-test-reconstruction/test-slice-index.md",
              "required": true,
              "status": "missing"
            },
            {
              "stageId": "00-project-intake",
              "artifactKey": "brownfield-reconstructed-test-readiness",
              "fileName": "test-data-environment-readiness.md",
              "path": "stages/00-project-intake/brownfield-test-reconstruction/test-data-environment-readiness.md",
              "required": true,
              "status": "missing"
            },
            {
              "stageId": "00-project-intake",
              "artifactKey": "brownfield-quality-asset-catalog",
              "fileName": "quality-asset-catalog.md",
              "path": "stages/00-project-intake/brownfield-test-reconstruction/quality-asset-catalog.md",
              "required": true,
              "status": "missing"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": false,
          "missingRequiredArtifacts": [
            "stages/00-project-intake/brownfield-test-reconstruction/test-reconstruction-index.json",
            "stages/00-project-intake/brownfield-test-reconstruction/test-code-view.md",
            "stages/00-project-intake/brownfield-test-reconstruction/test-plan.md",
            "stages/00-project-intake/brownfield-test-reconstruction/test-case-catalog.md",
            "stages/00-project-intake/brownfield-test-reconstruction/test-slice-index.md",
            "stages/00-project-intake/brownfield-test-reconstruction/test-data-environment-readiness.md",
            "stages/00-project-intake/brownfield-test-reconstruction/quality-asset-catalog.md"
          ],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "00.09-ready",
              "label": "Test reconstruction index and evidence set pass the activity contract",
              "required": true,
              "status": "blocked",
              "evidence": "brownfield-test-reconstruction-index"
            }
          ],
          "nextAction": "Populate required artifact: test-reconstruction-index.json."
        },
        {
          "id": "brownfield-c4-architecture-model",
          "displayId": "00.10",
          "name": "Reconstruct C4 Architecture Model",
          "purpose": "Reconstruct one coherent current-state C4 architecture model in reverse abstraction order: detailed Components, runnable or deployable Containers, then System Context.",
          "status": "blocked",
          "artifacts": [
            {
              "stageId": "00-project-intake",
              "artifactKey": "brownfield-component-view",
              "fileName": "component-view.md",
              "path": "stages/00-project-intake/brownfield-component-view/component-view.md",
              "required": true,
              "status": "missing"
            },
            {
              "stageId": "00-project-intake",
              "artifactKey": "brownfield-container-view",
              "fileName": "container-view.md",
              "path": "stages/00-project-intake/brownfield-container-view/container-view.md",
              "required": true,
              "status": "missing"
            },
            {
              "stageId": "00-project-intake",
              "artifactKey": "brownfield-system-context",
              "fileName": "system-context.md",
              "path": "stages/00-project-intake/brownfield-system-context/system-context.md",
              "required": true,
              "status": "missing"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": false,
          "missingRequiredArtifacts": [
            "stages/00-project-intake/brownfield-component-view/component-view.md",
            "stages/00-project-intake/brownfield-container-view/container-view.md",
            "stages/00-project-intake/brownfield-system-context/system-context.md"
          ],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "00.10-ready",
              "label": "Component, Container, and System Context views form one evidence-linked architecture model",
              "required": true,
              "status": "blocked",
              "evidence": "brownfield-component-view"
            }
          ],
          "nextAction": "Populate required artifact: component-view.md."
        },
        {
          "id": "brownfield-requirements-and-flow",
          "displayId": "00.11",
          "name": "Reconstruct Requirements And Flows",
          "purpose": "Reconstruct current behavior, requirements, rules, quality attributes, and flows from the bounded inventory and original evidence locators.",
          "status": "blocked",
          "artifacts": [
            {
              "stageId": "00-project-intake",
              "artifactKey": "brownfield-requirements-and-flow",
              "fileName": "requirements-and-flow.md",
              "path": "stages/00-project-intake/brownfield-requirements-and-flow/requirements-and-flow.md",
              "required": true,
              "status": "missing"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": false,
          "missingRequiredArtifacts": [
            "stages/00-project-intake/brownfield-requirements-and-flow/requirements-and-flow.md"
          ],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "00.11-ready",
              "label": "Reverse-Engineered Requirements And Flow output exists with evidence or explicit qualified gaps",
              "required": true,
              "status": "blocked",
              "evidence": "brownfield-requirements-and-flow"
            }
          ],
          "nextAction": "Populate required artifact: requirements-and-flow.md."
        },
        {
          "id": "brownfield-architecture",
          "displayId": "00.12",
          "name": "Reconstruct High-Level Design",
          "purpose": "Reconstruct the current system context, containers, data, integrations, security, runtime, deployment, operability, and observed decisions in one consolidated HLD.",
          "status": "blocked",
          "artifacts": [
            {
              "stageId": "00-project-intake",
              "artifactKey": "brownfield-high-level-design",
              "fileName": "high-level-design.md",
              "path": "stages/00-project-intake/brownfield-architecture/high-level-design.md",
              "required": true,
              "status": "missing"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": false,
          "missingRequiredArtifacts": [
            "stages/00-project-intake/brownfield-architecture/high-level-design.md"
          ],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "00.12-ready",
              "label": "Reverse-Engineered High-Level Architecture output exists with evidence or explicit qualified gaps",
              "required": true,
              "status": "blocked",
              "evidence": "brownfield-high-level-design"
            }
          ],
          "nextAction": "Populate required artifact: high-level-design.md."
        },
        {
          "id": "brownfield-qa-strategy",
          "displayId": "00.13",
          "name": "Reconstruct QA Strategy",
          "purpose": "Reconstruct the current quality-risk, validation-capability, tooling, gate, waiver, and evidence posture without inventing missing policy.",
          "status": "blocked",
          "artifacts": [
            {
              "stageId": "00-project-intake",
              "artifactKey": "brownfield-qa-strategy",
              "fileName": "qa-strategy.md",
              "path": "stages/00-project-intake/brownfield-qa-strategy/qa-strategy.md",
              "required": true,
              "status": "missing"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": false,
          "missingRequiredArtifacts": [
            "stages/00-project-intake/brownfield-qa-strategy/qa-strategy.md"
          ],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "00.13-ready",
              "label": "Reverse-Engineered QA Strategy output exists with evidence or explicit qualified gaps",
              "required": true,
              "status": "blocked",
              "evidence": "brownfield-qa-strategy"
            }
          ],
          "nextAction": "Populate required artifact: qa-strategy.md."
        },
        {
          "id": "brownfield-solution-blueprint",
          "displayId": "00.14",
          "name": "Reconstruct Solution Blueprint",
          "purpose": "Reconstruct how the existing solution realizes requirements through components, contracts, runtime scenarios, data, integrations, security, quality seams, repository structure, and deployment.",
          "status": "blocked",
          "artifacts": [
            {
              "stageId": "00-project-intake",
              "artifactKey": "brownfield-solution",
              "fileName": "solution.md",
              "path": "stages/00-project-intake/brownfield-solution-blueprint/solution.md",
              "required": true,
              "status": "missing"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": false,
          "missingRequiredArtifacts": [
            "stages/00-project-intake/brownfield-solution-blueprint/solution.md"
          ],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "00.14-ready",
              "label": "Reverse-Engineered Solution Blueprint output exists with evidence or explicit qualified gaps",
              "required": true,
              "status": "blocked",
              "evidence": "brownfield-solution"
            }
          ],
          "nextAction": "Populate required artifact: solution.md."
        },
        {
          "id": "brownfield-traceability-reconciliation",
          "displayId": "00.15",
          "name": "Reconcile Reconstruction Traceability",
          "purpose": "Reconcile the Iteration 1 inventory and four reconstructed views into one evidence, coverage, conflict, and gap result without adopting downstream lifecycle state.",
          "status": "blocked",
          "artifacts": [
            {
              "stageId": "00-project-intake",
              "artifactKey": "brownfield-baseline-reconciliation",
              "fileName": "baseline-reconciliation.json",
              "path": "stages/00-project-intake/brownfield-traceability/baseline-reconciliation.json",
              "required": true,
              "status": "missing"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": false,
          "missingRequiredArtifacts": [
            "stages/00-project-intake/brownfield-traceability/baseline-reconciliation.json"
          ],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "00.15-ready",
              "label": "Brownfield Traceability Coverage And Gap Reconciliation output exists with evidence or explicit qualified gaps",
              "required": true,
              "status": "blocked",
              "evidence": "brownfield-baseline-reconciliation"
            }
          ],
          "nextAction": "Populate required artifact: baseline-reconciliation.json."
        },
        {
          "id": "brownfield-baseline-promotion",
          "displayId": "00.16",
          "name": "Approve And Promote Brownfield Baseline",
          "purpose": "After explicit project-owner approval, promote byte-identical Brownfield artifacts into their ordinary forward lifecycle folders as the approved current-state seed for 00.01 intake and controlled 01.01 through 02.06 reruns.",
          "status": "blocked",
          "artifacts": [
            {
              "stageId": "00-project-intake",
              "artifactKey": "brownfield-baseline-promotion",
              "fileName": "baseline-promotion.json",
              "path": "stages/00-project-intake/brownfield-baseline-promotion/baseline-promotion.json",
              "required": true,
              "status": "missing"
            },
            {
              "stageId": "00-project-intake",
              "artifactKey": "promoted-requirements-and-flow",
              "fileName": "requirements-and-flow.md",
              "path": "stages/plan/requirements-and-flow/requirements-and-flow.md",
              "required": true,
              "status": "present"
            },
            {
              "stageId": "00-project-intake",
              "artifactKey": "promoted-high-level-design",
              "fileName": "high-level-design.md",
              "path": "stages/design/architecture-hld/high-level-design.md",
              "required": true,
              "status": "present"
            },
            {
              "stageId": "00-project-intake",
              "artifactKey": "promoted-qa-strategy",
              "fileName": "qa-strategy.md",
              "path": "stages/design/qa-strategy/qa-strategy.md",
              "required": true,
              "status": "present"
            },
            {
              "stageId": "00-project-intake",
              "artifactKey": "promoted-design-system",
              "fileName": "DESIGN.md",
              "path": "stages/design/ui-design/DESIGN.md",
              "required": true,
              "status": "present"
            },
            {
              "stageId": "00-project-intake",
              "artifactKey": "promoted-global-shell",
              "fileName": "global-shell.html",
              "path": "stages/design/ui-design/global-shell.html",
              "required": true,
              "status": "present"
            },
            {
              "stageId": "00-project-intake",
              "artifactKey": "promoted-solution",
              "fileName": "solution.md",
              "path": "stages/design/solution/solution.md",
              "required": true,
              "status": "present"
            },
            {
              "stageId": "00-project-intake",
              "artifactKey": "promoted-data-architecture",
              "fileName": "data-architecture.md",
              "path": "stages/design/data-architecture/data-architecture.md",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": true,
          "missingRequiredArtifacts": [
            "stages/00-project-intake/brownfield-baseline-promotion/baseline-promotion.json"
          ],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "00.16-ready",
              "label": "Project owner approved the reconciled current-state baseline and every promoted target is byte-identical to its Brownfield source",
              "required": true,
              "status": "blocked",
              "evidence": "brownfield-baseline-promotion"
            }
          ],
          "nextAction": "Populate required artifact: baseline-promotion.json."
        }
      ],
      "generatedWorkItems": [],
      "remediationWorkItems": [],
      "metrics": [
        {
          "label": "activities",
          "value": "16"
        },
        {
          "label": "ready activities",
          "value": "1"
        },
        {
          "label": "artifacts present",
          "value": "21/52"
        }
      ]
    },
    "01-plan": {
      "id": "01-plan",
      "name": "Plan",
      "displayId": "01",
      "purpose": "Define the durable Requirements And Flow baseline, establish readiness and release intent, and control material change.",
      "status": "blocked",
      "artifacts": [
        {
          "stageId": "01-plan",
          "artifactKey": "change-register",
          "fileName": "change-register.md",
          "path": "stages/govern/change-control/change-register.md",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "01-plan",
          "artifactKey": "change-impact-analysis",
          "fileName": "change-impact-analysis.md",
          "path": "stages/plan/change-impact-analysis/change-impact-analysis.md",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "01-plan",
          "artifactKey": "requirements-and-flow",
          "fileName": "requirements-and-flow.md",
          "path": "stages/plan/requirements-and-flow/requirements-and-flow.md",
          "required": true,
          "status": "present"
        }
      ],
      "handoffs": [],
      "worklogs": [],
      "traceabilities": [],
      "gates": [
        {
          "key": "01-plan-activity-baselines-approved",
          "label": "Plan activity baselines approved",
          "required": true,
          "status": "pending",
          "evidence": "manual-review"
        }
      ],
      "activities": [
        {
          "id": "01-requirements-and-flow",
          "displayId": "01.01",
          "name": "Requirements And Flow Definition",
          "purpose": "Define and govern the authoritative business goals, solution scope, typed solution obligations, quality attributes, constraints, and applicable behavioral flows from authorized source evidence.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "01-plan",
              "artifactKey": "requirements-and-flow",
              "fileName": "requirements-and-flow.md",
              "path": "stages/plan/requirements-and-flow/requirements-and-flow.md",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": true,
          "missingRequiredArtifacts": [],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "01-requirements-and-flow-draft-ready",
              "label": "Requirements And Flow baseline approved",
              "required": true,
              "status": "pass",
              "evidence": "requirements-and-flow"
            }
          ],
          "nextAction": "Use populated primary artifacts as downstream inputs.",
          "latestRun": {
            "runId": "2026-11-26T12-08-00-486Z-4aac16bf",
            "scopeKey": null,
            "startedAt": "2026-11-26T12:08:00.486Z",
            "endedAt": "2026-11-26T12:14:50.090Z",
            "elapsedMs": 409604,
            "completionState": "completed",
            "operation": "run",
            "cycleId": "PLAN-PROJECT-001",
            "activityIncrementalTokenAccounting": {
              "tokenAccountingMethod": "AIT-v1",
              "modelCalls": null,
              "activityIncrementalTokens": null,
              "uncachedPromptTokens": null,
              "completionTokens": null
            }
          }
        },
        {
          "id": "change-impact-analysis",
          "displayId": "01.02",
          "name": "Change Impact Analysis",
          "purpose": "Map a CR to impacted lifecycle surfaces and recommended replay depth.",
          "status": "blocked",
          "artifacts": [
            {
              "stageId": "01-plan",
              "artifactKey": "change-impact-analysis",
              "fileName": "change-impact-analysis.md",
              "path": "stages/plan/change-impact-analysis/change-impact-analysis.md",
              "required": true,
              "status": "missing"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": false,
          "missingRequiredArtifacts": [
            "stages/plan/change-impact-analysis/change-impact-analysis.md"
          ],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "01.02-ready",
              "label": "Change Impact Analysis output exists",
              "required": true,
              "status": "blocked",
              "evidence": "change-impact-analysis"
            }
          ],
          "nextAction": "Populate required artifact: change-impact-analysis.md."
        },
        {
          "id": "change-decision-checkpoint",
          "displayId": "01.03",
          "name": "Change Decision Checkpoint",
          "purpose": "Record material CR disposition, replay-depth, waiver, and accepted-risk decisions.",
          "status": "blocked",
          "artifacts": [
            {
              "stageId": "01-plan",
              "artifactKey": "change-register",
              "fileName": "change-register.md",
              "path": "stages/govern/change-control/change-register.md",
              "required": true,
              "status": "missing"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": false,
          "missingRequiredArtifacts": [
            "stages/govern/change-control/change-register.md"
          ],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "01.03-ready",
              "label": "Change Decision Checkpoint output exists",
              "required": true,
              "status": "blocked",
              "evidence": "change-register"
            }
          ],
          "nextAction": "Populate required artifact: change-register.md."
        }
      ],
      "generatedWorkItems": [],
      "remediationWorkItems": [],
      "metrics": [
        {
          "label": "activities",
          "value": "3"
        },
        {
          "label": "ready activities",
          "value": "1"
        },
        {
          "label": "artifacts present",
          "value": "1/3"
        }
      ]
    },
    "02-design": {
      "id": "02-design",
      "name": "Design",
      "displayId": "02",
      "purpose": "Define architecture decisions and guardrails, QA strategy, shared experience foundations, and the Solution Blueprint before Product Backlog synthesis.",
      "status": "pending",
      "artifacts": [
        {
          "stageId": "02-design",
          "artifactKey": "high-level-design",
          "fileName": "high-level-design.md",
          "path": "stages/design/architecture-hld/high-level-design.md",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "data-architecture",
          "fileName": "data-architecture.md",
          "path": "stages/design/data-architecture/data-architecture.md",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "qa-strategy",
          "fileName": "qa-strategy.md",
          "path": "stages/design/qa-strategy/qa-strategy.md",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "solution",
          "fileName": "solution.md",
          "path": "stages/design/solution/solution.md",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "design-system",
          "fileName": "DESIGN.md",
          "path": "stages/design/ui-design/DESIGN.md",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "02-design",
          "artifactKey": "global-shell",
          "fileName": "global-shell.html",
          "path": "stages/design/ui-design/global-shell.html",
          "required": true,
          "status": "present"
        }
      ],
      "handoffs": [],
      "worklogs": [],
      "traceabilities": [],
      "gates": [
        {
          "key": "02-design-activity-baselines-approved",
          "label": "Design activity baselines approved",
          "required": true,
          "status": "pending",
          "evidence": "manual-review"
        }
      ],
      "activities": [
        {
          "id": "02-02-architecture-decisioning",
          "displayId": "02.02",
          "name": "High-Level Architecture",
          "purpose": "Create one minimum-sufficient, requirements-driven HLD that screens the complete approved baseline and traces architecture-significant drivers through a proven foundation, direct C4 Context and Container structures, technology decisions, guardrails, and downstream obligations.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "02-design",
              "artifactKey": "high-level-design",
              "fileName": "high-level-design.md",
              "path": "stages/design/architecture-hld/high-level-design.md",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": true,
          "missingRequiredArtifacts": [],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "03-architecture-draft-ready",
              "label": "Architecture baseline approved",
              "required": true,
              "status": "pass",
              "evidence": "high-level-design"
            }
          ],
          "nextAction": "Use populated primary artifacts as downstream inputs.",
          "latestRun": {
            "runId": "2026-11-26T12-16-30-330Z-ed8a89c9",
            "scopeKey": null,
            "startedAt": "2026-11-26T12:16:30.331Z",
            "endedAt": "2026-11-26T12:23:46.739Z",
            "elapsedMs": 436408,
            "completionState": "completed",
            "operation": "run",
            "cycleId": "DESIGN-SOLUTION-001",
            "activityIncrementalTokenAccounting": {
              "tokenAccountingMethod": "AIT-v1",
              "modelCalls": null,
              "activityIncrementalTokens": null,
              "uncachedPromptTokens": null,
              "completionTokens": null
            }
          }
        },
        {
          "id": "qa-strategy",
          "displayId": "02.03",
          "name": "QA Strategy",
          "purpose": "Define stable project-level quality policy, quality risks and gates, validation capability dispositions, evidence governance, and selected or pending toolchain decisions.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "02-design",
              "artifactKey": "qa-strategy",
              "fileName": "qa-strategy.md",
              "path": "stages/design/qa-strategy/qa-strategy.md",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": true,
          "missingRequiredArtifacts": [],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "qa-strategy-draft-ready",
              "label": "QA Strategy generated",
              "required": true,
              "status": "pass",
              "evidence": "qa-strategy"
            }
          ],
          "nextAction": "Use populated primary artifacts as downstream inputs.",
          "latestRun": {
            "runId": "2026-11-26T12-27-32-633Z-921b5749",
            "scopeKey": null,
            "startedAt": "2026-11-26T12:27:32.634Z",
            "endedAt": "2026-11-26T12:32:49.566Z",
            "elapsedMs": 316932,
            "completionState": "completed",
            "operation": "run",
            "cycleId": "DESIGN-SOLUTION-001",
            "activityIncrementalTokenAccounting": {
              "tokenAccountingMethod": "AIT-v1",
              "modelCalls": null,
              "activityIncrementalTokens": null,
              "uncachedPromptTokens": null,
              "completionTokens": null
            }
          }
        },
        {
          "id": "02-04-experience-design-system",
          "displayId": "02.04",
          "name": "Experience Design System",
          "purpose": "Convert or generate the governed product experience baseline, design system, interaction model, accessibility stance, and global shell guidance.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "02-design",
              "artifactKey": "design-system",
              "fileName": "DESIGN.md",
              "path": "stages/design/ui-design/DESIGN.md",
              "required": true,
              "status": "present"
            },
            {
              "stageId": "02-design",
              "artifactKey": "global-shell",
              "fileName": "global-shell.html",
              "path": "stages/design/ui-design/global-shell.html",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": true,
          "missingRequiredArtifacts": [],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "04-ui-design-draft-ready",
              "label": "UI authority approved",
              "required": true,
              "status": "pass",
              "evidence": "design-system"
            }
          ],
          "nextAction": "Use populated primary artifacts as downstream inputs.",
          "latestRun": {
            "runId": "2026-11-26T12-33-45-276Z-e5a4443f",
            "scopeKey": null,
            "startedAt": "2026-11-26T12:33:45.277Z",
            "endedAt": "2026-11-26T12:37:32.360Z",
            "elapsedMs": 227083,
            "completionState": "completed",
            "operation": "run",
            "cycleId": "DESIGN-SOLUTION-001",
            "activityIncrementalTokenAccounting": {
              "tokenAccountingMethod": "AIT-v1",
              "modelCalls": null,
              "activityIncrementalTokens": null,
              "uncachedPromptTokens": null,
              "completionTokens": null
            }
          }
        },
        {
          "id": "02-05-solution-design",
          "displayId": "02.05",
          "name": "Solution Blueprint",
          "purpose": "Close the construction-ready system-level HOW before Product Backlog through project-specific container structures, capability placement, exact shared decisions, contracts, scenarios, compact data identities, integration bindings, controls, proof seams, and runtime deployment consumed by Data Architecture and backlog-item LLD.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "02-design",
              "artifactKey": "solution",
              "fileName": "solution.md",
              "path": "stages/design/solution/solution.md",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": true,
          "missingRequiredArtifacts": [],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "06-solution-draft-ready",
              "label": "Solution approved",
              "required": true,
              "status": "pass",
              "evidence": "solution"
            }
          ],
          "nextAction": "Use populated primary artifacts as downstream inputs.",
          "latestRun": {
            "runId": "2026-11-26T12-38-55-205Z-14b29189",
            "scopeKey": null,
            "startedAt": "2026-11-26T12:38:55.206Z",
            "endedAt": "2026-11-26T12:52:15.901Z",
            "elapsedMs": 800695,
            "completionState": "completed",
            "operation": "run",
            "cycleId": "DESIGN-SOLUTION-001",
            "activityIncrementalTokenAccounting": {
              "tokenAccountingMethod": "AIT-v1",
              "modelCalls": null,
              "activityIncrementalTokens": null,
              "uncachedPromptTokens": null,
              "completionTokens": null
            }
          }
        },
        {
          "id": "02-06-data-architecture",
          "displayId": "02.06",
          "name": "Data Architecture",
          "purpose": "Close the construction-ready logical and physical data authority before Product Backlog, including exact shapes, validators, indexes, access control, bootstrap, migration, seed, lifecycle, and deterministic verification.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "02-design",
              "artifactKey": "data-architecture",
              "fileName": "data-architecture.md",
              "path": "stages/design/data-architecture/data-architecture.md",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": true,
          "missingRequiredArtifacts": [],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "02-06-data-architecture-ready",
              "label": "Data Architecture approved",
              "required": true,
              "status": "pass",
              "evidence": "data-architecture"
            }
          ],
          "nextAction": "Use populated primary artifacts as downstream inputs.",
          "latestRun": {
            "runId": "2026-11-26T12-55-06-348Z-b971f61e",
            "scopeKey": null,
            "startedAt": "2026-11-26T12:55:06.348Z",
            "endedAt": "2026-11-26T12:59:48.182Z",
            "elapsedMs": 281834,
            "completionState": "completed",
            "operation": "run",
            "cycleId": "DESIGN-SOLUTION-001",
            "activityIncrementalTokenAccounting": {
              "tokenAccountingMethod": "AIT-v1",
              "modelCalls": null,
              "activityIncrementalTokens": null,
              "uncachedPromptTokens": null,
              "completionTokens": null
            }
          }
        }
      ],
      "generatedWorkItems": [],
      "remediationWorkItems": [],
      "metrics": [
        {
          "label": "activities",
          "value": "5"
        },
        {
          "label": "ready activities",
          "value": "5"
        },
        {
          "label": "artifacts present",
          "value": "6/6"
        }
      ]
    },
    "03-develop": {
      "id": "03-develop",
      "name": "Develop",
      "displayId": "03",
      "purpose": "Synthesize the governed Product Backlog, create scoped screen evidence, and implement actionable Product Backlog items without a parallel Delivery Slice identity.",
      "status": "blocked",
      "artifacts": [
        {
          "stageId": "03-develop",
          "artifactKey": "change-slice-index",
          "fileName": "change-slice-index.md",
          "path": "stages/develop/change-slice-planning/change-slice-index.md",
          "required": false,
          "status": "missing"
        },
        {
          "stageId": "03-develop",
          "artifactKey": "screen-mocks",
          "fileName": "generate-screen-mock",
          "path": "stages/develop/generate-screen-mock/",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "03-develop",
          "artifactKey": "product-backlog",
          "fileName": "product-backlog.json",
          "path": "stages/develop/product-backlog/product-backlog.json",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "03-develop",
          "artifactKey": "screen-mock-inventory",
          "fileName": "screen-mock-inventory.md",
          "path": "stages/develop/screen-mock-planning/screen-mock-inventory.md",
          "required": true,
          "status": "missing"
        }
      ],
      "handoffs": [],
      "worklogs": [],
      "traceabilities": [],
      "gates": [
        {
          "key": "03-develop-activity-baselines-approved",
          "label": "Develop activity baselines approved",
          "required": true,
          "status": "pending",
          "evidence": "manual-review"
        }
      ],
      "activities": [
        {
          "id": "product-backlog-management",
          "displayId": "03.01",
          "name": "Product Backlog Management",
          "purpose": "Create and progressively refine one Product Goal and ordered, emergent Epic-Feature-User Story Product Backlog after Requirements and Flow; incorporate later design evidence without creating duplicate views or configuration artifacts.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "03-develop",
              "artifactKey": "product-backlog",
              "fileName": "product-backlog.json",
              "path": "stages/develop/product-backlog/product-backlog.json",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": true,
          "missingRequiredArtifacts": [],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "03.01-ready",
              "label": "Product Backlog and delivery profile exist",
              "required": true,
              "status": "pending",
              "evidence": "all-artifacts-exist"
            }
          ],
          "nextAction": "Use populated primary artifacts as downstream inputs.",
          "latestRun": {
            "runId": "2026-11-26T13-10-46-556Z-dddc1686",
            "scopeKey": null,
            "startedAt": "2026-11-26T13:10:46.557Z",
            "endedAt": "2026-11-26T13:14:45.459Z",
            "elapsedMs": 238902,
            "completionState": "completed",
            "operation": "run",
            "cycleId": "CREATE-PRODUCT-BACKLOG-001",
            "activityIncrementalTokenAccounting": {
              "tokenAccountingMethod": "AIT-v1",
              "modelCalls": null,
              "activityIncrementalTokens": null,
              "uncachedPromptTokens": null,
              "completionTokens": null
            }
          }
        },
        {
          "id": "03-02-screen-mock-planning",
          "displayId": "03.02",
          "name": "Screen Mock Planning",
          "purpose": "Plan the screen and material-state coverage for one selected Product Backlog scope using stable backlog, requirement, acceptance, flow, design-system, and shell references.",
          "status": "blocked",
          "artifacts": [
            {
              "stageId": "03-develop",
              "artifactKey": "screen-mock-inventory",
              "fileName": "screen-mock-inventory.md",
              "path": "stages/develop/screen-mock-planning/screen-mock-inventory.md",
              "required": true,
              "status": "missing"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": false,
          "missingRequiredArtifacts": [
            "stages/develop/screen-mock-planning/screen-mock-inventory.md"
          ],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "screen-mock-inventory-ready",
              "label": "Screen Mock Inventory generated",
              "required": true,
              "status": "blocked",
              "evidence": "screen-mock-inventory"
            }
          ],
          "nextAction": "Populate required artifact: screen-mock-inventory.md."
        },
        {
          "id": "03-03-generate-screen-mock",
          "displayId": "03.03",
          "name": "Generate Screen Mock Slices",
          "purpose": "Generate or revise exactly one selected authoritative HTML screen mock and UI contract for a governed Feature or actionable Product Backlog item.",
          "status": "blocked",
          "artifacts": [
            {
              "stageId": "03-develop",
              "artifactKey": "screen-mocks",
              "fileName": "generate-screen-mock",
              "path": "stages/develop/generate-screen-mock/",
              "required": true,
              "status": "missing"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": false,
          "missingRequiredArtifacts": [
            "stages/develop/generate-screen-mock/"
          ],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "generate-screen-mock-ready",
              "label": "Selected screen mock generated",
              "required": true,
              "status": "blocked",
              "evidence": "screen-mocks"
            }
          ],
          "nextAction": "Populate required artifact: generate-screen-mock."
        },
        {
          "id": "implement-backlog-item",
          "displayId": "03.06",
          "name": "Implement Backlog Item",
          "purpose": "Design, implement, validate, and reconcile one ready actionable Product Backlog item using its stable ID as the implementation identity.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "03-develop",
              "artifactKey": "product-backlog",
              "fileName": "product-backlog.json",
              "path": "stages/develop/product-backlog/product-backlog.json",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": true,
          "missingRequiredArtifacts": [],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "03.06-work-item-verified",
              "label": "Backlog item implementation evidence exists",
              "required": true,
              "status": "blocked",
              "evidence": "work-item-implementation-evidence"
            }
          ],
          "nextAction": "Use populated primary artifacts as downstream inputs."
        },
        {
          "id": "change-slice-planning",
          "displayId": "03.09",
          "name": "Change Slice Planning",
          "purpose": "Create executable change slices from accepted CRs and impact analysis.",
          "status": "pending",
          "artifacts": [
            {
              "stageId": "03-develop",
              "artifactKey": "change-slice-index",
              "fileName": "change-slice-index.md",
              "path": "stages/develop/change-slice-planning/change-slice-index.md",
              "required": false,
              "status": "missing"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": false,
          "missingRequiredArtifacts": [],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "03.09-ready",
              "label": "Change Slice Planning output exists",
              "required": true,
              "status": "blocked",
              "evidence": "change-slice-index"
            }
          ],
          "nextAction": "Use populated primary artifacts as downstream inputs."
        },
        {
          "id": "implement-change-slice",
          "displayId": "03.10",
          "name": "Implement Change Slice",
          "purpose": "Implement exactly one approved change slice with source trace and evidence.",
          "status": "pending",
          "artifacts": [
            {
              "stageId": "03-develop",
              "artifactKey": "change-slice-index",
              "fileName": "change-slice-index.md",
              "path": "stages/develop/change-slice-planning/change-slice-index.md",
              "required": false,
              "status": "missing"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": false,
          "missingRequiredArtifacts": [],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "03.10-ready",
              "label": "Implement Change Slice output exists",
              "required": true,
              "status": "blocked",
              "evidence": "change-slice-implementation-evidence"
            }
          ],
          "nextAction": "Use populated primary artifacts as downstream inputs."
        }
      ],
      "generatedWorkItems": [],
      "remediationWorkItems": [],
      "metrics": [
        {
          "label": "activities",
          "value": "6"
        },
        {
          "label": "ready activities",
          "value": "2"
        },
        {
          "label": "artifacts present",
          "value": "1/4"
        }
      ]
    },
    "04-build": {
      "id": "04-build",
      "name": "Build",
      "displayId": "04",
      "purpose": "Verify build, package, CI/CD, dependency, static-analysis, smoke, and environment readiness gates.",
      "status": "blocked",
      "artifacts": [
        {
          "stageId": "04-build",
          "artifactKey": "build-quality-gate",
          "fileName": "build-quality-gate.md",
          "path": "stages/build/build-quality-gate.md",
          "required": false,
          "status": "missing"
        },
        {
          "stageId": "04-build",
          "artifactKey": "build-readiness",
          "fileName": "build-readiness.md",
          "path": "stages/build/build-readiness.md",
          "required": true,
          "status": "missing"
        }
      ],
      "handoffs": [],
      "worklogs": [],
      "traceabilities": [],
      "gates": [
        {
          "key": "04-build-draft-ready",
          "label": "Build baseline exists",
          "required": true,
          "status": "blocked",
          "evidence": "build-readiness"
        },
        {
          "key": "04-build-overlay-review",
          "label": "Build overlay obligations reviewed",
          "required": true,
          "status": "pending",
          "evidence": "manual-review"
        }
      ],
      "activities": [],
      "generatedWorkItems": [],
      "remediationWorkItems": [],
      "metrics": [
        {
          "label": "activities",
          "value": "0"
        },
        {
          "label": "ready activities",
          "value": "0"
        },
        {
          "label": "artifacts present",
          "value": "0/2"
        }
      ]
    },
    "05-test": {
      "id": "05-test",
      "name": "Test",
      "displayId": "05",
      "purpose": "Apply risk-based Test planning, reusable case design, readiness, scoped automation and execution, defect/remediation control, change validation, and evidence-bounded Test exit.",
      "status": "blocked",
      "artifacts": [
        {
          "stageId": "05-test",
          "artifactKey": "change-slice-index",
          "fileName": "change-slice-index.md",
          "path": "stages/develop/change-slice-planning/change-slice-index.md",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "05-test",
          "artifactKey": "product-backlog",
          "fileName": "product-backlog.json",
          "path": "stages/develop/product-backlog/product-backlog.json",
          "required": true,
          "status": "present"
        },
        {
          "stageId": "05-test",
          "artifactKey": "change-validation-record",
          "fileName": "change-validation-record.md",
          "path": "stages/test/change-validation/change-validation-record.md",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "05-test",
          "artifactKey": "defect-register",
          "fileName": "defect-register.md",
          "path": "stages/test/defect-register.md",
          "required": false,
          "status": "missing"
        },
        {
          "stageId": "05-test",
          "artifactKey": "test-exit-report",
          "fileName": "test-exit-report.md",
          "path": "stages/test/qa-evidence-exit/test-exit-report.md",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "05-test",
          "artifactKey": "test-case-catalog",
          "fileName": "test-case-catalog.md",
          "path": "stages/test/test-case-design/test-case-catalog.md",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "05-test",
          "artifactKey": "test-data-environment-readiness",
          "fileName": "test-data-environment-readiness.md",
          "path": "stages/test/test-data-environment/test-data-environment-readiness.md",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "05-test",
          "artifactKey": "test-plan",
          "fileName": "test-plan.md",
          "path": "stages/test/test-planning/test-plan.md",
          "required": false,
          "status": "missing"
        }
      ],
      "handoffs": [],
      "worklogs": [],
      "traceabilities": [],
      "gates": [
        {
          "key": "05-test-plan-ready",
          "label": "Test plan exists",
          "required": true,
          "status": "blocked",
          "evidence": "test-plan"
        },
        {
          "key": "05-test-case-catalog-ready",
          "label": "Test case catalog exists",
          "required": true,
          "status": "blocked",
          "evidence": "test-case-catalog"
        },
        {
          "key": "05-test-data-environment-ready",
          "label": "Test data and environment readiness exists",
          "required": true,
          "status": "blocked",
          "evidence": "test-data-environment-readiness"
        },
        {
          "key": "05-test-exit-ready",
          "label": "Test exit report exists",
          "required": true,
          "status": "blocked",
          "evidence": "test-exit-report"
        },
        {
          "key": "05-test-overlay-review",
          "label": "QA evidence and defect disposition reviewed",
          "required": true,
          "status": "pending",
          "evidence": "manual-review"
        }
      ],
      "activities": [
        {
          "id": "05-01-test-planning",
          "displayId": "05.01",
          "name": "Test Planning",
          "purpose": "Apply the approved QA Strategy to one identified Test cycle, executable product baseline, scope, risks, gates, readiness dependencies, regression, applicable UAT, and exit criteria.",
          "status": "pending",
          "artifacts": [
            {
              "stageId": "05-test",
              "artifactKey": "test-plan",
              "fileName": "test-plan.md",
              "path": "stages/test/test-planning/test-plan.md",
              "required": false,
              "status": "missing"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": false,
          "missingRequiredArtifacts": [],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "05-05-1-test-planning-test-plan-ready",
              "label": "test-plan exists",
              "required": true,
              "status": "blocked",
              "evidence": "test-plan"
            }
          ],
          "nextAction": "Use populated primary artifacts as downstream inputs."
        },
        {
          "id": "05-02-test-case-planning",
          "displayId": "05.02",
          "name": "Test Case Planning",
          "purpose": "Define reusable TC-* cases and bind them directly to Product Backlog and quality authority without a Test Slice lifecycle.",
          "status": "blocked",
          "artifacts": [
            {
              "stageId": "05-test",
              "artifactKey": "test-case-catalog",
              "fileName": "test-case-catalog.md",
              "path": "stages/test/test-case-design/test-case-catalog.md",
              "required": true,
              "status": "missing"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": false,
          "missingRequiredArtifacts": [
            "stages/test/test-case-design/test-case-catalog.md"
          ],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "05.02-test-case-catalog-ready",
              "label": "Test Case Catalog exists",
              "required": true,
              "status": "blocked",
              "evidence": "test-case-catalog"
            }
          ],
          "nextAction": "Populate required artifact: test-case-catalog.md."
        },
        {
          "id": "05-03-test-data-environment-readiness",
          "displayId": "05.03",
          "name": "Test Data And Environment Readiness",
          "purpose": "Confirm QA data, personas, browser/tool setup, environments, dependency access, and evidence capture readiness.",
          "status": "blocked",
          "artifacts": [
            {
              "stageId": "05-test",
              "artifactKey": "test-data-environment-readiness",
              "fileName": "test-data-environment-readiness.md",
              "path": "stages/test/test-data-environment/test-data-environment-readiness.md",
              "required": true,
              "status": "missing"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": false,
          "missingRequiredArtifacts": [
            "stages/test/test-data-environment/test-data-environment-readiness.md"
          ],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "05-05-3-test-data-environment-readiness-test-data-environment-readiness-ready",
              "label": "test-data-environment-readiness exists",
              "required": true,
              "status": "blocked",
              "evidence": "test-data-environment-readiness"
            }
          ],
          "nextAction": "Populate required artifact: test-data-environment-readiness.md."
        },
        {
          "id": "05-04-implement-test-automation",
          "displayId": "05.04",
          "name": "Implement Test Automation",
          "purpose": "Implement or disposition automation for the TC-* cases selected for one Product Backlog item.",
          "status": "pending",
          "artifacts": [],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": false,
          "missingRequiredArtifacts": [],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "05-4-test-slice-automation-ready",
              "label": "Implement Test Slice Automation artifact exists",
              "required": true,
              "status": "blocked",
              "evidence": "test-automation-record"
            }
          ],
          "nextAction": "Use populated primary artifacts as downstream inputs."
        },
        {
          "id": "05-05-execute-tests",
          "displayId": "05.05",
          "name": "Execute Tests",
          "purpose": "Execute selected TC-* cases for one Product Backlog item and record TEX-* evidence.",
          "status": "pending",
          "artifacts": [
            {
              "stageId": "05-test",
              "artifactKey": "defect-register",
              "fileName": "defect-register.md",
              "path": "stages/test/defect-register.md",
              "required": false,
              "status": "missing"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": false,
          "missingRequiredArtifacts": [],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "05-5-test-slice-execution-ready",
              "label": "Execute Test Slice artifact exists",
              "required": true,
              "status": "blocked",
              "evidence": "test-execution-record"
            }
          ],
          "nextAction": "Use populated primary artifacts as downstream inputs."
        },
        {
          "id": "05-06-defect-triage-remediation-planning",
          "displayId": "05.06",
          "name": "Defect Triage And Remediation Planning",
          "purpose": "Triage new Test anomalies in the Defect Register, assign dispositions and stable remediation work IDs, and define Test-owned retest closure.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "05-test",
              "artifactKey": "defect-register",
              "fileName": "defect-register.md",
              "path": "stages/test/defect-register.md",
              "required": false,
              "status": "missing"
            },
            {
              "stageId": "05-test",
              "artifactKey": "product-backlog",
              "fileName": "product-backlog.json",
              "path": "stages/develop/product-backlog/product-backlog.json",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": true,
          "missingRequiredArtifacts": [],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "05-6-defect-triage-ready",
              "label": "Defect Triage And Remediation Planning output exists",
              "required": true,
              "status": "blocked",
              "evidence": "defect-register"
            }
          ],
          "nextAction": "Use populated primary artifacts as downstream inputs."
        },
        {
          "id": "05-07-test-exit-product-acceptance",
          "displayId": "05.07",
          "name": "Test Exit And Product Acceptance",
          "purpose": "Reconcile Test exit and explicit Product acceptance for one Product Backlog item against one unchanged baseline.",
          "status": "approved",
          "artifacts": [
            {
              "stageId": "05-test",
              "artifactKey": "product-backlog",
              "fileName": "product-backlog.json",
              "path": "stages/develop/product-backlog/product-backlog.json",
              "required": true,
              "status": "present"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": true,
          "missingRequiredArtifacts": [],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "05-7-qa-evidence-exit-ready",
              "label": "QA evidence and exit report ready",
              "required": true,
              "status": "blocked",
              "evidence": "test-exit-report"
            }
          ],
          "nextAction": "Use populated primary artifacts as downstream inputs."
        },
        {
          "id": "change-validation",
          "displayId": "05.08",
          "name": "Change Validation",
          "purpose": "Reconcile direct validation and impacted regression for implemented change slices.",
          "status": "blocked",
          "artifacts": [
            {
              "stageId": "05-test",
              "artifactKey": "change-validation-record",
              "fileName": "change-validation-record.md",
              "path": "stages/test/change-validation/change-validation-record.md",
              "required": true,
              "status": "missing"
            },
            {
              "stageId": "05-test",
              "artifactKey": "change-slice-index",
              "fileName": "change-slice-index.md",
              "path": "stages/develop/change-slice-planning/change-slice-index.md",
              "required": true,
              "status": "missing"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": false,
          "missingRequiredArtifacts": [
            "stages/test/change-validation/change-validation-record.md",
            "stages/develop/change-slice-planning/change-slice-index.md"
          ],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "05.08-ready",
              "label": "Change Validation output exists",
              "required": true,
              "status": "blocked",
              "evidence": "change-validation-record"
            }
          ],
          "nextAction": "Populate required artifact: change-validation-record.md."
        }
      ],
      "generatedWorkItems": [],
      "remediationWorkItems": [],
      "metrics": [
        {
          "label": "activities",
          "value": "8"
        },
        {
          "label": "ready activities",
          "value": "2"
        },
        {
          "label": "artifacts present",
          "value": "1/8"
        }
      ]
    },
    "06-deploy": {
      "id": "06-deploy",
      "name": "Deploy",
      "displayId": "06",
      "purpose": "Govern release readiness, deployment execution, rollback, configuration validation, data validation, and signoff.",
      "status": "blocked",
      "artifacts": [
        {
          "stageId": "06-deploy",
          "artifactKey": "deployment-record",
          "fileName": "deployment-record.md",
          "path": "stages/deploy/deployment-record.md",
          "required": false,
          "status": "missing"
        },
        {
          "stageId": "06-deploy",
          "artifactKey": "release-readiness",
          "fileName": "release-readiness.md",
          "path": "stages/deploy/release-readiness.md",
          "required": true,
          "status": "missing"
        }
      ],
      "handoffs": [],
      "worklogs": [],
      "traceabilities": [],
      "gates": [
        {
          "key": "06-deploy-draft-ready",
          "label": "Deploy baseline exists",
          "required": true,
          "status": "blocked",
          "evidence": "release-readiness"
        },
        {
          "key": "06-deploy-overlay-review",
          "label": "Deploy overlay obligations reviewed",
          "required": true,
          "status": "pending",
          "evidence": "manual-review"
        }
      ],
      "activities": [],
      "generatedWorkItems": [],
      "remediationWorkItems": [],
      "metrics": [
        {
          "label": "activities",
          "value": "0"
        },
        {
          "label": "ready activities",
          "value": "0"
        },
        {
          "label": "artifacts present",
          "value": "0/2"
        }
      ]
    },
    "07-operate": {
      "id": "07-operate",
      "name": "Operate",
      "displayId": "07",
      "purpose": "Govern production verification, support, incident handling, patching, maintenance, recovery, and SLA checks.",
      "status": "blocked",
      "artifacts": [
        {
          "stageId": "07-operate",
          "artifactKey": "operating-model",
          "fileName": "operating-model.md",
          "path": "stages/operate/operating-model.md",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "07-operate",
          "artifactKey": "support-readiness",
          "fileName": "support-readiness.md",
          "path": "stages/operate/support-readiness.md",
          "required": false,
          "status": "missing"
        }
      ],
      "handoffs": [],
      "worklogs": [],
      "traceabilities": [],
      "gates": [
        {
          "key": "07-operate-draft-ready",
          "label": "Operate baseline exists",
          "required": true,
          "status": "blocked",
          "evidence": "operating-model"
        },
        {
          "key": "07-operate-overlay-review",
          "label": "Operate overlay obligations reviewed",
          "required": true,
          "status": "pending",
          "evidence": "manual-review"
        }
      ],
      "activities": [],
      "generatedWorkItems": [],
      "remediationWorkItems": [],
      "metrics": [
        {
          "label": "activities",
          "value": "0"
        },
        {
          "label": "ready activities",
          "value": "0"
        },
        {
          "label": "artifacts present",
          "value": "0/2"
        }
      ]
    },
    "08-monitor": {
      "id": "08-monitor",
      "name": "Monitor",
      "displayId": "08",
      "purpose": "Govern metrics, dashboards, trend analysis, coverage analysis, compliance monitoring, and continuous improvement.",
      "status": "blocked",
      "artifacts": [
        {
          "stageId": "08-monitor",
          "artifactKey": "continuous-improvement-log",
          "fileName": "continuous-improvement-log.md",
          "path": "stages/monitor/continuous-improvement-log.md",
          "required": false,
          "status": "missing"
        },
        {
          "stageId": "08-monitor",
          "artifactKey": "monitoring-model",
          "fileName": "monitoring-model.md",
          "path": "stages/monitor/monitoring-model.md",
          "required": true,
          "status": "missing"
        }
      ],
      "handoffs": [],
      "worklogs": [],
      "traceabilities": [],
      "gates": [
        {
          "key": "08-monitor-draft-ready",
          "label": "Monitor baseline exists",
          "required": true,
          "status": "blocked",
          "evidence": "monitoring-model"
        },
        {
          "key": "08-monitor-overlay-review",
          "label": "Monitor overlay obligations reviewed",
          "required": true,
          "status": "pending",
          "evidence": "manual-review"
        }
      ],
      "activities": [],
      "generatedWorkItems": [],
      "remediationWorkItems": [],
      "metrics": [
        {
          "label": "activities",
          "value": "0"
        },
        {
          "label": "ready activities",
          "value": "0"
        },
        {
          "label": "artifacts present",
          "value": "0/2"
        }
      ]
    },
    "09-govern": {
      "id": "09-govern",
      "name": "Govern",
      "displayId": "09",
      "purpose": "Govern end-to-end traceability, primary-artifact evidence integrity, lifecycle evidence, and audit readiness across ADLC stages and implementation slices.",
      "status": "blocked",
      "artifacts": [
        {
          "stageId": "09-govern",
          "artifactKey": "change-register",
          "fileName": "change-register.md",
          "path": "stages/govern/change-control/change-register.md",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "09-govern",
          "artifactKey": "traceability-index",
          "fileName": "traceability-index.json",
          "path": "stages/govern/traceability/traceability-index.json",
          "required": true,
          "status": "missing"
        },
        {
          "stageId": "09-govern",
          "artifactKey": "traceability-matrix",
          "fileName": "traceability-matrix.md",
          "path": "stages/govern/traceability/traceability-matrix.md",
          "required": true,
          "status": "missing"
        }
      ],
      "handoffs": [],
      "worklogs": [],
      "traceabilities": [],
      "gates": [
        {
          "key": "09-govern-traceability-ready",
          "label": "Traceability matrix exists",
          "required": true,
          "status": "blocked",
          "evidence": "traceability-matrix"
        },
        {
          "key": "09-govern-primary-artifact-audit-ready",
          "label": "primary-artifact evidence audit included",
          "required": true,
          "status": "pending",
          "evidence": "manual-review"
        }
      ],
      "activities": [
        {
          "id": "traceability-consolidation",
          "displayId": "09.01",
          "name": "Traceability Consolidation",
          "purpose": "Consolidate requirement-to-evidence traceability and audit primary artifacts across stages and slices.",
          "status": "blocked",
          "artifacts": [
            {
              "stageId": "09-govern",
              "artifactKey": "traceability-matrix",
              "fileName": "traceability-matrix.md",
              "path": "stages/govern/traceability/traceability-matrix.md",
              "required": true,
              "status": "missing"
            },
            {
              "stageId": "09-govern",
              "artifactKey": "traceability-index",
              "fileName": "traceability-index.json",
              "path": "stages/govern/traceability/traceability-index.json",
              "required": true,
              "status": "missing"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": false,
          "missingRequiredArtifacts": [
            "stages/govern/traceability/traceability-matrix.md",
            "stages/govern/traceability/traceability-index.json"
          ],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "09-govern-traceability-ready",
              "label": "Traceability matrix exists",
              "required": true,
              "status": "blocked",
              "evidence": "traceability-matrix"
            },
            {
              "key": "09-govern-primary-artifact-audit-ready",
              "label": "primary-artifact evidence audit included",
              "required": true,
              "status": "pending",
              "evidence": "manual-review"
            }
          ],
          "nextAction": "Populate required artifact: traceability-matrix.md."
        },
        {
          "id": "change-govern-rollup",
          "displayId": "09.02",
          "name": "Change Govern Rollup",
          "purpose": "Consolidate Change Control evidence for Govern and release readiness.",
          "status": "blocked",
          "artifacts": [
            {
              "stageId": "09-govern",
              "artifactKey": "change-register",
              "fileName": "change-register.md",
              "path": "stages/govern/change-control/change-register.md",
              "required": true,
              "status": "missing"
            }
          ],
          "handoffs": [],
          "worklogs": [],
          "traceabilities": [],
          "adcSignals": [],
          "hasPresentEvidence": false,
          "missingRequiredArtifacts": [
            "stages/govern/change-control/change-register.md"
          ],
          "scopeIds": [],
          "decisionCheckpoint": null,
          "completeTriplets": 0,
          "gates": [
            {
              "key": "09.02-ready",
              "label": "Change Govern Rollup output exists",
              "required": true,
              "status": "blocked",
              "evidence": "change-register"
            }
          ],
          "nextAction": "Populate required artifact: change-register.md."
        }
      ],
      "generatedWorkItems": [],
      "remediationWorkItems": [],
      "metrics": [
        {
          "label": "activities",
          "value": "2"
        },
        {
          "label": "ready activities",
          "value": "0"
        },
        {
          "label": "artifacts present",
          "value": "0/3"
        }
      ]
    }
  },
  "workflowExecution": {
    "schemaVersion": 1,
    "instanceKind": "project-methodology-workflows",
    "prompt": "What do you want to do?",
    "defaultWorkflowId": "develop-solution",
    "methodology": {
      "key": "code-studio-adlc",
      "version": "4.1.0"
    },
    "project": {
      "key": "delivery-governance-platform",
      "name": "Delivery Governance Platform"
    },
    "instances": [
      {
        "instanceId": "delivery-governance-platform:plan-project:available",
        "workflowId": "plan-project",
        "title": "Plan Project",
        "description": "Establish project intake and approve the combined Requirements and Flow baseline that Design will consume.",
        "category": "Planning",
        "default": false,
        "disabled": false,
        "recommendedNextWorkflowId": "design-solution",
        "status": "available",
        "scope": {
          "kind": "project",
          "id": "delivery-governance-platform"
        },
        "progress": {
          "completedRequiredSteps": 0,
          "requiredSteps": 2
        },
        "steps": [
          {
            "stepId": "plan-project-01",
            "sequence": 1,
            "targetKind": "activity",
            "stageId": "00-project-intake",
            "stageName": "Project Intake",
            "activityId": "01-intake-analysis",
            "activityDisplayId": "00.01",
            "activityName": "Intake Classification",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "plan-project-02",
            "sequence": 2,
            "targetKind": "activity",
            "stageId": "01-plan",
            "stageName": "Plan",
            "activityId": "01-requirements-and-flow",
            "activityDisplayId": "01.01",
            "activityName": "Requirements And Flow Definition",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          }
        ]
      },
      {
        "instanceId": "delivery-governance-platform:plan-project:project:delivery-governance-platform:cycle:PLAN-PROJECT-001",
        "workflowId": "plan-project",
        "title": "Plan Project",
        "description": "Establish project intake and approve the combined Requirements and Flow baseline that Design will consume.",
        "category": "Planning",
        "default": false,
        "disabled": false,
        "recommendedNextWorkflowId": "design-solution",
        "status": "complete",
        "activatedAt": "2026-11-26T12:02:01.562Z",
        "cycleId": "PLAN-PROJECT-001",
        "fulfillmentMode": "executed",
        "scope": {
          "kind": "project",
          "id": "delivery-governance-platform"
        },
        "progress": {
          "completedRequiredSteps": 2,
          "requiredSteps": 2
        },
        "steps": [
          {
            "stepId": "plan-project-01",
            "sequence": 1,
            "targetKind": "activity",
            "stageId": "00-project-intake",
            "stageName": "Project Intake",
            "activityId": "01-intake-analysis",
            "activityDisplayId": "00.01",
            "activityName": "Intake Classification",
            "required": true,
            "status": "complete",
            "fulfillmentMode": "executed",
            "operation": "run",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "plan-project-02",
            "sequence": 2,
            "targetKind": "activity",
            "stageId": "01-plan",
            "stageName": "Plan",
            "activityId": "01-requirements-and-flow",
            "activityDisplayId": "01.01",
            "activityName": "Requirements And Flow Definition",
            "required": true,
            "status": "complete",
            "fulfillmentMode": "executed",
            "operation": "run",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          }
        ]
      },
      {
        "instanceId": "delivery-governance-platform:design-solution:available",
        "workflowId": "design-solution",
        "title": "Design Solution",
        "description": "Create the project-level process, architecture, quality, experience, and solution design foundations.",
        "category": "Solution design",
        "default": false,
        "disabled": false,
        "status": "available",
        "scope": {
          "kind": "project",
          "id": "delivery-governance-platform"
        },
        "progress": {
          "completedRequiredSteps": 0,
          "requiredSteps": 5
        },
        "steps": [
          {
            "stepId": "design-solution-02",
            "sequence": 1,
            "targetKind": "activity",
            "stageId": "02-design",
            "stageName": "Design",
            "activityId": "02-02-architecture-decisioning",
            "activityDisplayId": "02.02",
            "activityName": "High-Level Architecture",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "design-solution-03",
            "sequence": 2,
            "targetKind": "activity",
            "stageId": "02-design",
            "stageName": "Design",
            "activityId": "qa-strategy",
            "activityDisplayId": "02.03",
            "activityName": "QA Strategy",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "design-solution-04",
            "sequence": 3,
            "targetKind": "activity",
            "stageId": "02-design",
            "stageName": "Design",
            "activityId": "02-04-experience-design-system",
            "activityDisplayId": "02.04",
            "activityName": "Experience Design System",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "design-solution-05",
            "sequence": 4,
            "targetKind": "activity",
            "stageId": "02-design",
            "stageName": "Design",
            "activityId": "02-05-solution-design",
            "activityDisplayId": "02.05",
            "activityName": "Solution Blueprint",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "design-solution-06",
            "sequence": 5,
            "targetKind": "activity",
            "stageId": "02-design",
            "stageName": "Design",
            "activityId": "02-06-data-architecture",
            "activityDisplayId": "02.06",
            "activityName": "Data Architecture",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          }
        ]
      },
      {
        "instanceId": "delivery-governance-platform:design-solution:project:delivery-governance-platform:cycle:DESIGN-SOLUTION-001",
        "workflowId": "design-solution",
        "title": "Design Solution",
        "description": "Create the project-level process, architecture, quality, experience, and solution design foundations.",
        "category": "Solution design",
        "default": false,
        "disabled": false,
        "status": "complete",
        "activatedAt": "2026-11-26T12:16:20.233Z",
        "cycleId": "DESIGN-SOLUTION-001",
        "fulfillmentMode": "executed",
        "scope": {
          "kind": "project",
          "id": "delivery-governance-platform"
        },
        "progress": {
          "completedRequiredSteps": 5,
          "requiredSteps": 5
        },
        "steps": [
          {
            "stepId": "design-solution-02",
            "sequence": 1,
            "targetKind": "activity",
            "stageId": "02-design",
            "stageName": "Design",
            "activityId": "02-02-architecture-decisioning",
            "activityDisplayId": "02.02",
            "activityName": "High-Level Architecture",
            "required": true,
            "status": "complete",
            "fulfillmentMode": "executed",
            "operation": "run",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "design-solution-03",
            "sequence": 2,
            "targetKind": "activity",
            "stageId": "02-design",
            "stageName": "Design",
            "activityId": "qa-strategy",
            "activityDisplayId": "02.03",
            "activityName": "QA Strategy",
            "required": true,
            "status": "complete",
            "fulfillmentMode": "executed",
            "operation": "run",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "design-solution-04",
            "sequence": 3,
            "targetKind": "activity",
            "stageId": "02-design",
            "stageName": "Design",
            "activityId": "02-04-experience-design-system",
            "activityDisplayId": "02.04",
            "activityName": "Experience Design System",
            "required": true,
            "status": "complete",
            "fulfillmentMode": "executed",
            "operation": "run",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "design-solution-05",
            "sequence": 4,
            "targetKind": "activity",
            "stageId": "02-design",
            "stageName": "Design",
            "activityId": "02-05-solution-design",
            "activityDisplayId": "02.05",
            "activityName": "Solution Blueprint",
            "required": true,
            "status": "complete",
            "fulfillmentMode": "executed",
            "operation": "run",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "design-solution-06",
            "sequence": 5,
            "targetKind": "activity",
            "stageId": "02-design",
            "stageName": "Design",
            "activityId": "02-06-data-architecture",
            "activityDisplayId": "02.06",
            "activityName": "Data Architecture",
            "required": true,
            "status": "complete",
            "fulfillmentMode": "executed",
            "operation": "run",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          }
        ]
      },
      {
        "instanceId": "delivery-governance-platform:create-product-backlog:available",
        "workflowId": "create-product-backlog",
        "title": "Product Backlog",
        "description": "Create or refresh the governed project Product Backlog from approved requirements, architecture, QA, experience, and Solution Blueprint inputs.",
        "category": "Planning",
        "default": false,
        "disabled": false,
        "status": "available",
        "scope": {
          "kind": "project",
          "id": "delivery-governance-platform"
        },
        "progress": {
          "completedRequiredSteps": 0,
          "requiredSteps": 1
        },
        "steps": [
          {
            "stepId": "create-product-backlog-01",
            "sequence": 1,
            "targetKind": "activity",
            "stageId": "03-develop",
            "stageName": "Develop",
            "activityId": "product-backlog-management",
            "activityDisplayId": "03.01",
            "activityName": "Product Backlog Management",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          }
        ]
      },
      {
        "instanceId": "delivery-governance-platform:create-product-backlog:project:delivery-governance-platform:cycle:CREATE-PRODUCT-BACKLOG-001",
        "workflowId": "create-product-backlog",
        "title": "Product Backlog",
        "description": "Create or refresh the governed project Product Backlog from approved requirements, architecture, QA, experience, and Solution Blueprint inputs.",
        "category": "Planning",
        "default": false,
        "disabled": false,
        "status": "complete",
        "activatedAt": "2026-11-26T13:10:37.240Z",
        "cycleId": "CREATE-PRODUCT-BACKLOG-001",
        "fulfillmentMode": "executed",
        "scope": {
          "kind": "project",
          "id": "delivery-governance-platform"
        },
        "progress": {
          "completedRequiredSteps": 1,
          "requiredSteps": 1
        },
        "steps": [
          {
            "stepId": "create-product-backlog-01",
            "sequence": 1,
            "targetKind": "activity",
            "stageId": "03-develop",
            "stageName": "Develop",
            "activityId": "product-backlog-management",
            "activityDisplayId": "03.01",
            "activityName": "Product Backlog Management",
            "required": true,
            "status": "complete",
            "fulfillmentMode": "executed",
            "operation": "run",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          }
        ]
      },
      {
        "instanceId": "delivery-governance-platform:deliver-feature:available",
        "workflowId": "deliver-feature",
        "title": "Deliver a Feature",
        "description": "Take a selected Feature through focused design, implementation, independent validation, and traceability.",
        "category": "Product delivery",
        "default": false,
        "disabled": false,
        "completionOutcome": {
          "target": "workflow-scope",
          "backlogStatus": "done"
        },
        "status": "available",
        "scope": {
          "kind": "feature"
        },
        "progress": {
          "completedRequiredSteps": 0,
          "requiredSteps": 13
        },
        "steps": [
          {
            "stepId": "deliver-feature-02",
            "sequence": 1,
            "targetKind": "activity",
            "stageId": "02-design",
            "stageName": "Design",
            "activityId": "02-02-architecture-decisioning",
            "activityDisplayId": "02.02",
            "activityName": "High-Level Architecture",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "feature"
            }
          },
          {
            "stepId": "deliver-feature-03",
            "sequence": 2,
            "targetKind": "activity",
            "stageId": "02-design",
            "stageName": "Design",
            "activityId": "qa-strategy",
            "activityDisplayId": "02.03",
            "activityName": "QA Strategy",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "feature"
            }
          },
          {
            "stepId": "deliver-feature-04",
            "sequence": 3,
            "targetKind": "activity",
            "stageId": "02-design",
            "stageName": "Design",
            "activityId": "02-05-solution-design",
            "activityDisplayId": "02.05",
            "activityName": "Solution Blueprint",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "feature"
            }
          },
          {
            "stepId": "deliver-feature-05",
            "sequence": 4,
            "targetKind": "activity",
            "stageId": "02-design",
            "stageName": "Design",
            "activityId": "02-06-data-architecture",
            "activityDisplayId": "02.06",
            "activityName": "Data Architecture",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "feature"
            }
          },
          {
            "stepId": "deliver-feature-06",
            "sequence": 5,
            "targetKind": "activity",
            "stageId": "03-develop",
            "stageName": "Develop",
            "activityId": "03-02-screen-mock-planning",
            "activityDisplayId": "03.02",
            "activityName": "Screen Mock Planning",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "feature"
            }
          },
          {
            "stepId": "deliver-feature-07",
            "sequence": 6,
            "targetKind": "activity",
            "stageId": "03-develop",
            "stageName": "Develop",
            "activityId": "03-03-generate-screen-mock",
            "activityDisplayId": "03.03",
            "activityName": "Generate Screen Mock Slices",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "backlog-item"
            }
          },
          {
            "stepId": "deliver-feature-10",
            "sequence": 7,
            "targetKind": "activity",
            "stageId": "03-develop",
            "stageName": "Develop",
            "activityId": "implement-backlog-item",
            "activityDisplayId": "03.06",
            "activityName": "Implement Backlog Item",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "backlog-item"
            }
          },
          {
            "stepId": "deliver-feature-11",
            "sequence": 8,
            "targetKind": "activity",
            "stageId": "05-test",
            "stageName": "Test",
            "activityId": "05-01-test-planning",
            "activityDisplayId": "05.01",
            "activityName": "Test Planning",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "feature"
            }
          },
          {
            "stepId": "deliver-feature-12",
            "sequence": 9,
            "targetKind": "activity",
            "stageId": "05-test",
            "stageName": "Test",
            "activityId": "05-02-test-case-planning",
            "activityDisplayId": "05.02",
            "activityName": "Test Case Planning",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "feature"
            }
          },
          {
            "stepId": "deliver-feature-13",
            "sequence": 10,
            "targetKind": "activity",
            "stageId": "05-test",
            "stageName": "Test",
            "activityId": "05-03-test-data-environment-readiness",
            "activityDisplayId": "05.03",
            "activityName": "Test Data And Environment Readiness",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "feature"
            }
          },
          {
            "stepId": "deliver-feature-14",
            "sequence": 11,
            "targetKind": "activity",
            "stageId": "05-test",
            "stageName": "Test",
            "activityId": "05-04-implement-test-automation",
            "activityDisplayId": "05.04",
            "activityName": "Implement Test Automation",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "backlog-item"
            }
          },
          {
            "stepId": "deliver-feature-15",
            "sequence": 12,
            "targetKind": "activity",
            "stageId": "05-test",
            "stageName": "Test",
            "activityId": "05-05-execute-tests",
            "activityDisplayId": "05.05",
            "activityName": "Execute Tests",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "backlog-item"
            }
          },
          {
            "stepId": "deliver-feature-16",
            "sequence": 13,
            "targetKind": "activity",
            "stageId": "05-test",
            "stageName": "Test",
            "activityId": "05-07-test-exit-product-acceptance",
            "activityDisplayId": "05.07",
            "activityName": "Test Exit And Product Acceptance",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "feature"
            }
          }
        ]
      },
      {
        "instanceId": "delivery-governance-platform:deliver-user-story:available",
        "workflowId": "deliver-user-story",
        "title": "Deliver a User Story",
        "description": "Take a selected User Story from backlog readiness through optional UI design, implementation, independent validation, and traceability. Screen mock activities apply only to UI-bearing stories.",
        "category": "Product delivery",
        "default": false,
        "disabled": false,
        "completionOutcome": {
          "target": "workflow-scope",
          "backlogStatus": "done"
        },
        "status": "available",
        "scope": {
          "kind": "backlog-item"
        },
        "progress": {
          "completedRequiredSteps": 0,
          "requiredSteps": 5
        },
        "steps": [
          {
            "stepId": "deliver-user-story-01",
            "sequence": 1,
            "targetKind": "activity",
            "stageId": "03-develop",
            "stageName": "Develop",
            "activityId": "03-02-screen-mock-planning",
            "activityDisplayId": "03.02",
            "activityName": "Screen Mock Planning",
            "required": false,
            "status": "optional",
            "scope": {
              "kind": "feature"
            }
          },
          {
            "stepId": "deliver-user-story-02",
            "sequence": 2,
            "targetKind": "activity",
            "stageId": "03-develop",
            "stageName": "Develop",
            "activityId": "03-03-generate-screen-mock",
            "activityDisplayId": "03.03",
            "activityName": "Generate Screen Mock Slices",
            "required": false,
            "status": "optional",
            "scope": {
              "kind": "backlog-item"
            }
          },
          {
            "stepId": "deliver-user-story-05",
            "sequence": 4,
            "targetKind": "activity",
            "stageId": "03-develop",
            "stageName": "Develop",
            "activityId": "implement-backlog-item",
            "activityDisplayId": "03.06",
            "activityName": "Implement Backlog Item",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "backlog-item"
            }
          },
          {
            "stepId": "deliver-user-story-06",
            "sequence": 5,
            "targetKind": "activity",
            "stageId": "05-test",
            "stageName": "Test",
            "activityId": "05-02-test-case-planning",
            "activityDisplayId": "05.02",
            "activityName": "Test Case Planning",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "backlog-item"
            }
          },
          {
            "stepId": "deliver-user-story-07",
            "sequence": 6,
            "targetKind": "activity",
            "stageId": "05-test",
            "stageName": "Test",
            "activityId": "05-04-implement-test-automation",
            "activityDisplayId": "05.04",
            "activityName": "Implement Test Automation",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "backlog-item"
            }
          },
          {
            "stepId": "deliver-user-story-08",
            "sequence": 7,
            "targetKind": "activity",
            "stageId": "05-test",
            "stageName": "Test",
            "activityId": "05-05-execute-tests",
            "activityDisplayId": "05.05",
            "activityName": "Execute Tests",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "backlog-item"
            }
          },
          {
            "stepId": "deliver-user-story-09",
            "sequence": 8,
            "targetKind": "activity",
            "stageId": "05-test",
            "stageName": "Test",
            "activityId": "05-07-test-exit-product-acceptance",
            "activityDisplayId": "05.07",
            "activityName": "Test Exit And Product Acceptance",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "backlog-item"
            }
          }
        ]
      },
      {
        "instanceId": "delivery-governance-platform:fix-defect:available",
        "workflowId": "fix-defect",
        "title": "Fix a Defect",
        "description": "Triage, plan, remediate, retest, and close a governed Defect without replaying unrelated lifecycle work.",
        "category": "Remediation",
        "default": false,
        "disabled": false,
        "completionOutcome": {
          "target": "workflow-scope",
          "backlogStatus": "done"
        },
        "status": "available",
        "scope": {
          "kind": "defect"
        },
        "progress": {
          "completedRequiredSteps": 0,
          "requiredSteps": 5
        },
        "steps": [
          {
            "stepId": "fix-defect-01",
            "sequence": 1,
            "targetKind": "activity",
            "stageId": "05-test",
            "stageName": "Test",
            "activityId": "05-06-defect-triage-remediation-planning",
            "activityDisplayId": "05.06",
            "activityName": "Defect Triage And Remediation Planning",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "defect"
            }
          },
          {
            "stepId": "fix-defect-03",
            "sequence": 2,
            "targetKind": "activity",
            "stageId": "03-develop",
            "stageName": "Develop",
            "activityId": "implement-backlog-item",
            "activityDisplayId": "03.06",
            "activityName": "Implement Backlog Item",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "defect"
            }
          },
          {
            "stepId": "fix-defect-04",
            "sequence": 3,
            "targetKind": "activity",
            "stageId": "05-test",
            "stageName": "Test",
            "activityId": "05-05-execute-tests",
            "activityDisplayId": "05.05",
            "activityName": "Execute Tests",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "backlog-item"
            }
          },
          {
            "stepId": "fix-defect-05",
            "sequence": 4,
            "targetKind": "activity",
            "stageId": "05-test",
            "stageName": "Test",
            "activityId": "05-07-test-exit-product-acceptance",
            "activityDisplayId": "05.07",
            "activityName": "Test Exit And Product Acceptance",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "defect"
            }
          },
          {
            "stepId": "fix-defect-06",
            "sequence": 5,
            "targetKind": "activity",
            "stageId": "09-govern",
            "stageName": "Govern",
            "activityId": "traceability-consolidation",
            "activityDisplayId": "09.01",
            "activityName": "Traceability Consolidation",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "defect"
            }
          }
        ]
      },
      {
        "instanceId": "delivery-governance-platform:enhance-product:available",
        "workflowId": "enhance-product",
        "title": "Add an Enhancement",
        "description": "Deliver a bounded enhancement through focused impact, implementation, regression, and governance evidence. Screen mock activities apply only when the enhancement changes the frontend experience.",
        "category": "Enhancement",
        "default": false,
        "disabled": false,
        "completionOutcome": {
          "target": "workflow-scope",
          "backlogStatus": "done"
        },
        "status": "available",
        "scope": {
          "kind": "backlog-item"
        },
        "progress": {
          "completedRequiredSteps": 0,
          "requiredSteps": 5
        },
        "steps": [
          {
            "stepId": "enhance-product-02",
            "sequence": 1,
            "targetKind": "activity",
            "stageId": "03-develop",
            "stageName": "Develop",
            "activityId": "03-02-screen-mock-planning",
            "activityDisplayId": "03.02",
            "activityName": "Screen Mock Planning",
            "required": false,
            "status": "optional",
            "scope": {
              "kind": "feature"
            }
          },
          {
            "stepId": "enhance-product-03",
            "sequence": 2,
            "targetKind": "activity",
            "stageId": "03-develop",
            "stageName": "Develop",
            "activityId": "03-03-generate-screen-mock",
            "activityDisplayId": "03.03",
            "activityName": "Generate Screen Mock Slices",
            "required": false,
            "status": "optional",
            "scope": {
              "kind": "backlog-item"
            }
          },
          {
            "stepId": "enhance-product-06",
            "sequence": 4,
            "targetKind": "activity",
            "stageId": "03-develop",
            "stageName": "Develop",
            "activityId": "implement-backlog-item",
            "activityDisplayId": "03.06",
            "activityName": "Implement Backlog Item",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "backlog-item"
            }
          },
          {
            "stepId": "enhance-product-07",
            "sequence": 5,
            "targetKind": "activity",
            "stageId": "05-test",
            "stageName": "Test",
            "activityId": "05-02-test-case-planning",
            "activityDisplayId": "05.02",
            "activityName": "Test Case Planning",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "backlog-item"
            }
          },
          {
            "stepId": "enhance-product-08",
            "sequence": 6,
            "targetKind": "activity",
            "stageId": "05-test",
            "stageName": "Test",
            "activityId": "05-04-implement-test-automation",
            "activityDisplayId": "05.04",
            "activityName": "Implement Test Automation",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "backlog-item"
            }
          },
          {
            "stepId": "enhance-product-09",
            "sequence": 7,
            "targetKind": "activity",
            "stageId": "05-test",
            "stageName": "Test",
            "activityId": "05-05-execute-tests",
            "activityDisplayId": "05.05",
            "activityName": "Execute Tests",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "backlog-item"
            }
          },
          {
            "stepId": "enhance-product-10",
            "sequence": 8,
            "targetKind": "activity",
            "stageId": "05-test",
            "stageName": "Test",
            "activityId": "05-07-test-exit-product-acceptance",
            "activityDisplayId": "05.07",
            "activityName": "Test Exit And Product Acceptance",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "backlog-item"
            }
          }
        ]
      },
      {
        "instanceId": "delivery-governance-platform:assess-change-request:available",
        "workflowId": "assess-change-request",
        "title": "Assess a Change Request",
        "description": "Capture a Change Request, assess its impact, make the governed decision, and consolidate the decision evidence.",
        "category": "Change control",
        "default": false,
        "disabled": false,
        "status": "available",
        "scope": {
          "kind": "change-request"
        },
        "progress": {
          "completedRequiredSteps": 0,
          "requiredSteps": 4
        },
        "steps": [
          {
            "stepId": "assess-change-request-01",
            "sequence": 1,
            "targetKind": "activity",
            "stageId": "00-project-intake",
            "stageName": "Project Intake",
            "activityId": "change-intake",
            "activityDisplayId": "00.02",
            "activityName": "Change Intake",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "change-request"
            }
          },
          {
            "stepId": "assess-change-request-02",
            "sequence": 2,
            "targetKind": "activity",
            "stageId": "01-plan",
            "stageName": "Plan",
            "activityId": "change-impact-analysis",
            "activityDisplayId": "01.02",
            "activityName": "Change Impact Analysis",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "change-request"
            }
          },
          {
            "stepId": "assess-change-request-03",
            "sequence": 3,
            "targetKind": "activity",
            "stageId": "01-plan",
            "stageName": "Plan",
            "activityId": "change-decision-checkpoint",
            "activityDisplayId": "01.03",
            "activityName": "Change Decision Checkpoint",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "change-request"
            }
          },
          {
            "stepId": "assess-change-request-04",
            "sequence": 4,
            "targetKind": "activity",
            "stageId": "09-govern",
            "stageName": "Govern",
            "activityId": "change-govern-rollup",
            "activityDisplayId": "09.02",
            "activityName": "Change Govern Rollup",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "change-request"
            }
          }
        ]
      },
      {
        "instanceId": "delivery-governance-platform:implement-approved-change:available",
        "workflowId": "implement-approved-change",
        "title": "Implement an Approved Change",
        "description": "Plan, implement, validate, and govern the slices authorized by an approved Change Request.",
        "category": "Change control",
        "default": false,
        "disabled": false,
        "status": "available",
        "scope": {
          "kind": "change-request"
        },
        "progress": {
          "completedRequiredSteps": 0,
          "requiredSteps": 4
        },
        "steps": [
          {
            "stepId": "implement-approved-change-01",
            "sequence": 1,
            "targetKind": "activity",
            "stageId": "03-develop",
            "stageName": "Develop",
            "activityId": "change-slice-planning",
            "activityDisplayId": "03.09",
            "activityName": "Change Slice Planning",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "change-request"
            }
          },
          {
            "stepId": "implement-approved-change-02",
            "sequence": 2,
            "targetKind": "activity",
            "stageId": "03-develop",
            "stageName": "Develop",
            "activityId": "implement-change-slice",
            "activityDisplayId": "03.10",
            "activityName": "Implement Change Slice",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "backlog-item"
            }
          },
          {
            "stepId": "implement-approved-change-03",
            "sequence": 3,
            "targetKind": "activity",
            "stageId": "05-test",
            "stageName": "Test",
            "activityId": "change-validation",
            "activityDisplayId": "05.08",
            "activityName": "Change Validation",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "change-request"
            }
          },
          {
            "stepId": "implement-approved-change-04",
            "sequence": 4,
            "targetKind": "activity",
            "stageId": "09-govern",
            "stageName": "Govern",
            "activityId": "change-govern-rollup",
            "activityDisplayId": "09.02",
            "activityName": "Change Govern Rollup",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "change-request"
            }
          }
        ]
      },
      {
        "instanceId": "delivery-governance-platform:establish-brownfield-baseline:available",
        "workflowId": "establish-brownfield-baseline",
        "title": "Reconstruct a brownfield baseline",
        "description": "Reconstruct source inventory, code, data, runtime, screens, tests, the C4 architecture model, requirements and flows, HLD, QA Strategy, Solution Blueprint, and final traceability in evidence-backed order, then optionally approve and promote the reconciled current-state baseline.",
        "category": "Brownfield foundation",
        "default": false,
        "disabled": false,
        "status": "available",
        "scope": {
          "kind": "project",
          "id": "delivery-governance-platform"
        },
        "progress": {
          "completedRequiredSteps": 0,
          "requiredSteps": 13
        },
        "steps": [
          {
            "stepId": "establish-brownfield-baseline-01",
            "sequence": 1,
            "targetKind": "activity",
            "stageId": "00-project-intake",
            "stageName": "Project Intake",
            "activityId": "brownfield-inventory",
            "activityDisplayId": "00.03",
            "activityName": "Brownfield Source Inventory And Decomposition",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "establish-brownfield-baseline-02",
            "sequence": 2,
            "targetKind": "activity",
            "stageId": "00-project-intake",
            "stageName": "Project Intake",
            "activityId": "brownfield-code-view",
            "activityDisplayId": "00.04",
            "activityName": "Reconstruct C4 Code View",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "establish-brownfield-baseline-03",
            "sequence": 3,
            "targetKind": "activity",
            "stageId": "00-project-intake",
            "stageName": "Project Intake",
            "activityId": "brownfield-code-element-records",
            "activityDisplayId": "00.05",
            "activityName": "Reconstruct Code Element Records",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "establish-brownfield-baseline-04",
            "sequence": 4,
            "targetKind": "activity",
            "stageId": "00-project-intake",
            "stageName": "Project Intake",
            "activityId": "brownfield-data-architecture",
            "activityDisplayId": "00.06",
            "activityName": "Reconstruct Data Architecture",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "establish-brownfield-baseline-05",
            "sequence": 5,
            "targetKind": "activity",
            "stageId": "00-project-intake",
            "stageName": "Project Intake",
            "activityId": "brownfield-technology-runtime-operability",
            "activityDisplayId": "00.07",
            "activityName": "Reconstruct Technology, Runtime And Operability",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "establish-brownfield-baseline-06",
            "sequence": 6,
            "targetKind": "activity",
            "stageId": "00-project-intake",
            "stageName": "Project Intake",
            "activityId": "brownfield-screen-experience",
            "activityDisplayId": "00.08",
            "activityName": "Reconstruct Screen Experience",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "establish-brownfield-baseline-07",
            "sequence": 7,
            "targetKind": "activity",
            "stageId": "00-project-intake",
            "stageName": "Project Intake",
            "activityId": "brownfield-test-reconstruction",
            "activityDisplayId": "00.09",
            "activityName": "Reconstruct Test Stage",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "establish-brownfield-baseline-08",
            "sequence": 8,
            "targetKind": "activity",
            "stageId": "00-project-intake",
            "stageName": "Project Intake",
            "activityId": "brownfield-c4-architecture-model",
            "activityDisplayId": "00.10",
            "activityName": "Reconstruct C4 Architecture Model",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "establish-brownfield-baseline-09",
            "sequence": 9,
            "targetKind": "activity",
            "stageId": "00-project-intake",
            "stageName": "Project Intake",
            "activityId": "brownfield-requirements-and-flow",
            "activityDisplayId": "00.11",
            "activityName": "Reconstruct Requirements And Flows",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "establish-brownfield-baseline-10",
            "sequence": 10,
            "targetKind": "activity",
            "stageId": "00-project-intake",
            "stageName": "Project Intake",
            "activityId": "brownfield-architecture",
            "activityDisplayId": "00.12",
            "activityName": "Reconstruct High-Level Design",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "establish-brownfield-baseline-11",
            "sequence": 11,
            "targetKind": "activity",
            "stageId": "00-project-intake",
            "stageName": "Project Intake",
            "activityId": "brownfield-qa-strategy",
            "activityDisplayId": "00.13",
            "activityName": "Reconstruct QA Strategy",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "establish-brownfield-baseline-12",
            "sequence": 12,
            "targetKind": "activity",
            "stageId": "00-project-intake",
            "stageName": "Project Intake",
            "activityId": "brownfield-solution-blueprint",
            "activityDisplayId": "00.14",
            "activityName": "Reconstruct Solution Blueprint",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "establish-brownfield-baseline-13",
            "sequence": 13,
            "targetKind": "activity",
            "stageId": "00-project-intake",
            "stageName": "Project Intake",
            "activityId": "brownfield-traceability-reconciliation",
            "activityDisplayId": "00.15",
            "activityName": "Reconcile Reconstruction Traceability",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "establish-brownfield-baseline-14",
            "sequence": 14,
            "targetKind": "activity",
            "stageId": "00-project-intake",
            "stageName": "Project Intake",
            "activityId": "brownfield-baseline-promotion",
            "activityDisplayId": "00.16",
            "activityName": "Approve And Promote Brownfield Baseline",
            "required": false,
            "status": "optional",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          }
        ]
      },
      {
        "instanceId": "delivery-governance-platform:design-feature-experience:available",
        "workflowId": "design-feature-experience",
        "title": "Design the experience for a feature",
        "description": "Use approved experience foundations and governed Product Backlog scope to plan and generate Feature- or Story-linked screen mocks.",
        "category": "Experience design",
        "default": false,
        "disabled": true,
        "status": "available",
        "scope": {
          "kind": "product",
          "id": "delivery-governance-platform"
        },
        "progress": {
          "completedRequiredSteps": 0,
          "requiredSteps": 3
        },
        "steps": [
          {
            "stepId": "design-feature-experience-02",
            "sequence": 1,
            "targetKind": "activity",
            "stageId": "02-design",
            "stageName": "Design",
            "activityId": "02-04-experience-design-system",
            "activityDisplayId": "02.04",
            "activityName": "Experience Design System",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "product",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "design-feature-experience-04",
            "sequence": 2,
            "targetKind": "activity",
            "stageId": "03-develop",
            "stageName": "Develop",
            "activityId": "03-02-screen-mock-planning",
            "activityDisplayId": "03.02",
            "activityName": "Screen Mock Planning",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "feature"
            }
          },
          {
            "stepId": "design-feature-experience-05",
            "sequence": 3,
            "targetKind": "activity",
            "stageId": "03-develop",
            "stageName": "Develop",
            "activityId": "03-03-generate-screen-mock",
            "activityDisplayId": "03.03",
            "activityName": "Generate Screen Mock Slices",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "backlog-item"
            }
          }
        ]
      },
      {
        "instanceId": "delivery-governance-platform:validate-feature:available",
        "workflowId": "validate-feature",
        "title": "Validate a Feature",
        "description": "Plan Feature coverage, prepare test data and environments, automate and execute selected Test Cases by Product Backlog item, and record Test exit and Product acceptance.",
        "category": "Quality assurance",
        "default": false,
        "disabled": true,
        "status": "available",
        "scope": {
          "kind": "feature"
        },
        "progress": {
          "completedRequiredSteps": 0,
          "requiredSteps": 7
        },
        "steps": [
          {
            "stepId": "validate-feature-01",
            "sequence": 1,
            "targetKind": "activity",
            "stageId": "02-design",
            "stageName": "Design",
            "activityId": "qa-strategy",
            "activityDisplayId": "02.03",
            "activityName": "QA Strategy",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "feature"
            }
          },
          {
            "stepId": "validate-feature-02",
            "sequence": 2,
            "targetKind": "activity",
            "stageId": "05-test",
            "stageName": "Test",
            "activityId": "05-01-test-planning",
            "activityDisplayId": "05.01",
            "activityName": "Test Planning",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "feature"
            }
          },
          {
            "stepId": "validate-feature-03",
            "sequence": 3,
            "targetKind": "activity",
            "stageId": "05-test",
            "stageName": "Test",
            "activityId": "05-02-test-case-planning",
            "activityDisplayId": "05.02",
            "activityName": "Test Case Planning",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "feature"
            }
          },
          {
            "stepId": "validate-feature-04",
            "sequence": 4,
            "targetKind": "activity",
            "stageId": "05-test",
            "stageName": "Test",
            "activityId": "05-03-test-data-environment-readiness",
            "activityDisplayId": "05.03",
            "activityName": "Test Data And Environment Readiness",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "feature"
            }
          },
          {
            "stepId": "validate-feature-05",
            "sequence": 5,
            "targetKind": "activity",
            "stageId": "05-test",
            "stageName": "Test",
            "activityId": "05-04-implement-test-automation",
            "activityDisplayId": "05.04",
            "activityName": "Implement Test Automation",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "backlog-item"
            }
          },
          {
            "stepId": "validate-feature-06",
            "sequence": 6,
            "targetKind": "activity",
            "stageId": "05-test",
            "stageName": "Test",
            "activityId": "05-05-execute-tests",
            "activityDisplayId": "05.05",
            "activityName": "Execute Tests",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "backlog-item"
            }
          },
          {
            "stepId": "validate-feature-07",
            "sequence": 7,
            "targetKind": "activity",
            "stageId": "05-test",
            "stageName": "Test",
            "activityId": "05-07-test-exit-product-acceptance",
            "activityDisplayId": "05.07",
            "activityName": "Test Exit And Product Acceptance",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "backlog-item"
            }
          }
        ]
      },
      {
        "instanceId": "delivery-governance-platform:prepare-release:available",
        "workflowId": "prepare-release",
        "title": "Prepare an increment for release",
        "description": "Build, validate, consolidate traceability, deploy, and establish operational readiness for an approved release increment.",
        "category": "Release",
        "default": false,
        "disabled": true,
        "status": "available",
        "scope": {
          "kind": "release"
        },
        "progress": {
          "completedRequiredSteps": 0,
          "requiredSteps": 6
        },
        "steps": [
          {
            "stepId": "prepare-release-01",
            "sequence": 1,
            "targetKind": "stage",
            "stageId": "04-build",
            "stageName": "Build",
            "activityName": "Build",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "release"
            }
          },
          {
            "stepId": "prepare-release-02",
            "sequence": 2,
            "targetKind": "activity",
            "stageId": "05-test",
            "stageName": "Test",
            "activityId": "05-05-execute-tests",
            "activityDisplayId": "05.05",
            "activityName": "Execute Tests",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "backlog-item"
            }
          },
          {
            "stepId": "prepare-release-03",
            "sequence": 3,
            "targetKind": "activity",
            "stageId": "05-test",
            "stageName": "Test",
            "activityId": "05-07-test-exit-product-acceptance",
            "activityDisplayId": "05.07",
            "activityName": "Test Exit And Product Acceptance",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "release"
            }
          },
          {
            "stepId": "prepare-release-04",
            "sequence": 4,
            "targetKind": "activity",
            "stageId": "09-govern",
            "stageName": "Govern",
            "activityId": "traceability-consolidation",
            "activityDisplayId": "09.01",
            "activityName": "Traceability Consolidation",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "release"
            }
          },
          {
            "stepId": "prepare-release-05",
            "sequence": 5,
            "targetKind": "stage",
            "stageId": "06-deploy",
            "stageName": "Deploy",
            "activityName": "Deploy",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "release"
            }
          },
          {
            "stepId": "prepare-release-06",
            "sequence": 6,
            "targetKind": "stage",
            "stageId": "07-operate",
            "stageName": "Operate",
            "activityName": "Operate",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "release"
            }
          }
        ]
      },
      {
        "instanceId": "delivery-governance-platform:operate-and-improve:available",
        "workflowId": "operate-and-improve",
        "title": "Operate and improve the product",
        "description": "Establish operating evidence, monitor outcomes, and return actionable improvement work to the Product Backlog.",
        "category": "Operations",
        "default": false,
        "disabled": true,
        "status": "available",
        "scope": {
          "kind": "product",
          "id": "delivery-governance-platform"
        },
        "progress": {
          "completedRequiredSteps": 0,
          "requiredSteps": 4
        },
        "steps": [
          {
            "stepId": "operate-and-improve-01",
            "sequence": 1,
            "targetKind": "stage",
            "stageId": "07-operate",
            "stageName": "Operate",
            "activityName": "Operate",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "product",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "operate-and-improve-02",
            "sequence": 2,
            "targetKind": "stage",
            "stageId": "08-monitor",
            "stageName": "Monitor",
            "activityName": "Monitor",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "product",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "operate-and-improve-03",
            "sequence": 3,
            "targetKind": "activity",
            "stageId": "03-develop",
            "stageName": "Develop",
            "activityId": "product-backlog-management",
            "activityDisplayId": "03.01",
            "activityName": "Product Backlog Management",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "backlog-item"
            }
          },
          {
            "stepId": "operate-and-improve-04",
            "sequence": 4,
            "targetKind": "activity",
            "stageId": "09-govern",
            "stageName": "Govern",
            "activityId": "traceability-consolidation",
            "activityDisplayId": "09.01",
            "activityName": "Traceability Consolidation",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "product",
              "id": "delivery-governance-platform"
            }
          }
        ]
      },
      {
        "instanceId": "delivery-governance-platform:develop-solution:available",
        "workflowId": "develop-solution",
        "title": "Develop a Working Solution",
        "description": "Execute the complete governed SAA delivery path from intake through delivery, operation, monitoring, and traceability.",
        "category": "Solution delivery",
        "default": true,
        "disabled": true,
        "status": "available",
        "scope": {
          "kind": "project",
          "id": "delivery-governance-platform"
        },
        "progress": {
          "completedRequiredSteps": 0,
          "requiredSteps": 22
        },
        "steps": [
          {
            "stepId": "develop-solution-01",
            "sequence": 1,
            "targetKind": "activity",
            "stageId": "00-project-intake",
            "stageName": "Project Intake",
            "activityId": "01-intake-analysis",
            "activityDisplayId": "00.01",
            "activityName": "Intake Classification",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "develop-solution-02",
            "sequence": 2,
            "targetKind": "activity",
            "stageId": "01-plan",
            "stageName": "Plan",
            "activityId": "01-requirements-and-flow",
            "activityDisplayId": "01.01",
            "activityName": "Requirements And Flow Definition",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "develop-solution-05",
            "sequence": 3,
            "targetKind": "activity",
            "stageId": "02-design",
            "stageName": "Design",
            "activityId": "02-02-architecture-decisioning",
            "activityDisplayId": "02.02",
            "activityName": "High-Level Architecture",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "develop-solution-06",
            "sequence": 4,
            "targetKind": "activity",
            "stageId": "02-design",
            "stageName": "Design",
            "activityId": "qa-strategy",
            "activityDisplayId": "02.03",
            "activityName": "QA Strategy",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "develop-solution-07",
            "sequence": 5,
            "targetKind": "activity",
            "stageId": "02-design",
            "stageName": "Design",
            "activityId": "02-04-experience-design-system",
            "activityDisplayId": "02.04",
            "activityName": "Experience Design System",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "develop-solution-08",
            "sequence": 6,
            "targetKind": "activity",
            "stageId": "02-design",
            "stageName": "Design",
            "activityId": "02-05-solution-design",
            "activityDisplayId": "02.05",
            "activityName": "Solution Blueprint",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "develop-solution-09",
            "sequence": 7,
            "targetKind": "activity",
            "stageId": "02-design",
            "stageName": "Design",
            "activityId": "02-06-data-architecture",
            "activityDisplayId": "02.06",
            "activityName": "Data Architecture",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "develop-solution-03",
            "sequence": 8,
            "targetKind": "activity",
            "stageId": "03-develop",
            "stageName": "Develop",
            "activityId": "product-backlog-management",
            "activityDisplayId": "03.01",
            "activityName": "Product Backlog Management",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "develop-solution-10",
            "sequence": 9,
            "targetKind": "activity",
            "stageId": "03-develop",
            "stageName": "Develop",
            "activityId": "03-02-screen-mock-planning",
            "activityDisplayId": "03.02",
            "activityName": "Screen Mock Planning",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "feature"
            }
          },
          {
            "stepId": "develop-solution-11",
            "sequence": 10,
            "targetKind": "activity",
            "stageId": "03-develop",
            "stageName": "Develop",
            "activityId": "03-03-generate-screen-mock",
            "activityDisplayId": "03.03",
            "activityName": "Generate Screen Mock Slices",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "backlog-item"
            }
          },
          {
            "stepId": "develop-solution-15",
            "sequence": 11,
            "targetKind": "activity",
            "stageId": "03-develop",
            "stageName": "Develop",
            "activityId": "implement-backlog-item",
            "activityDisplayId": "03.06",
            "activityName": "Implement Backlog Item",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "backlog-item"
            }
          },
          {
            "stepId": "develop-solution-16",
            "sequence": 12,
            "targetKind": "stage",
            "stageId": "04-build",
            "stageName": "Build",
            "activityName": "Build",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "develop-solution-17",
            "sequence": 13,
            "targetKind": "activity",
            "stageId": "05-test",
            "stageName": "Test",
            "activityId": "05-01-test-planning",
            "activityDisplayId": "05.01",
            "activityName": "Test Planning",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "develop-solution-18",
            "sequence": 14,
            "targetKind": "activity",
            "stageId": "05-test",
            "stageName": "Test",
            "activityId": "05-02-test-case-planning",
            "activityDisplayId": "05.02",
            "activityName": "Test Case Planning",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "develop-solution-19",
            "sequence": 15,
            "targetKind": "activity",
            "stageId": "05-test",
            "stageName": "Test",
            "activityId": "05-03-test-data-environment-readiness",
            "activityDisplayId": "05.03",
            "activityName": "Test Data And Environment Readiness",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "develop-solution-20",
            "sequence": 16,
            "targetKind": "activity",
            "stageId": "05-test",
            "stageName": "Test",
            "activityId": "05-04-implement-test-automation",
            "activityDisplayId": "05.04",
            "activityName": "Implement Test Automation",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "backlog-item"
            }
          },
          {
            "stepId": "develop-solution-21",
            "sequence": 17,
            "targetKind": "activity",
            "stageId": "05-test",
            "stageName": "Test",
            "activityId": "05-05-execute-tests",
            "activityDisplayId": "05.05",
            "activityName": "Execute Tests",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "backlog-item"
            }
          },
          {
            "stepId": "develop-solution-22",
            "sequence": 18,
            "targetKind": "activity",
            "stageId": "05-test",
            "stageName": "Test",
            "activityId": "05-07-test-exit-product-acceptance",
            "activityDisplayId": "05.07",
            "activityName": "Test Exit And Product Acceptance",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "develop-solution-23",
            "sequence": 19,
            "targetKind": "stage",
            "stageId": "06-deploy",
            "stageName": "Deploy",
            "activityName": "Deploy",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "release"
            }
          },
          {
            "stepId": "develop-solution-24",
            "sequence": 20,
            "targetKind": "stage",
            "stageId": "07-operate",
            "stageName": "Operate",
            "activityName": "Operate",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "develop-solution-25",
            "sequence": 21,
            "targetKind": "stage",
            "stageId": "08-monitor",
            "stageName": "Monitor",
            "activityName": "Monitor",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          },
          {
            "stepId": "develop-solution-26",
            "sequence": 22,
            "targetKind": "activity",
            "stageId": "09-govern",
            "stageName": "Govern",
            "activityId": "traceability-consolidation",
            "activityDisplayId": "09.01",
            "activityName": "Traceability Consolidation",
            "required": true,
            "status": "pending",
            "scope": {
              "kind": "project",
              "id": "delivery-governance-platform"
            }
          }
        ]
      }
    ]
  },
  "productBacklog": {
    "status": "materialized",
    "product": {
      "key": "delivery-governance-platform",
      "name": "Delivery Governance Platform",
      "deliveryContext": "greenfield",
      "accountableOwner": "role.projectOwner",
      "productGoal": {
        "id": "PG-001",
        "statement": "Replace the 2026 Delivery Dashboard Excel workbook with a single governed web platform enabling sub-30-second executive risk drill-down, engagement-type phase-gate checklists with immutable snapshots and audit history, objective rule-based RAG computation, and enterprise scale across US and India teams.",
        "sourceRefs": [
          "BG-001",
          "BG-002",
          "BG-003",
          "BG-004",
          "SCP-001",
          "SCP-002",
          "SCP-003",
          "SCP-004",
          "SCP-005",
          "SCP-006",
          "SCP-007"
        ],
        "measureRefs": [
          "SC-001",
          "SC-002",
          "SC-003",
          "SC-004",
          "SC-005",
          "SC-006",
          "SC-007",
          "SC-008",
          "QAR-001",
          "QAR-002",
          "QAR-003",
          "QAR-004"
        ]
      }
    },
    "summary": {
      "total": 35,
      "epics": 4,
      "features": 12,
      "actionable": 19,
      "ready": 35,
      "blocked": 29,
      "linkedMocks": 0,
      "itemsWithLifecycleEvidence": 0,
      "implementationVerified": 0,
      "approvedLifecycleActivities": 0
    },
    "lifecycleIndex": {
      "schemaVersion": "1.0.0",
      "authority": "derived-lifecycle-evidence",
      "sourceBacklogPath": "stages/develop/product-backlog/product-backlog.json",
      "items": [
        {
          "id": "EPIC-001",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        {
          "id": "FEAT-001",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        {
          "id": "EN-001",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        {
          "id": "EN-002",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        {
          "id": "US-001",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        {
          "id": "US-002",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        {
          "id": "FEAT-003",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        {
          "id": "US-003",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        {
          "id": "EPIC-002",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        {
          "id": "FEAT-004",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        {
          "id": "US-004",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        {
          "id": "US-005",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        {
          "id": "FEAT-005",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        {
          "id": "US-006",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        {
          "id": "EPIC-003",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        {
          "id": "FEAT-006",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        {
          "id": "US-007",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        {
          "id": "FEAT-007",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        {
          "id": "US-008",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        {
          "id": "US-009",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        {
          "id": "FEAT-008",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        {
          "id": "US-010",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        {
          "id": "FEAT-009",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        {
          "id": "US-011",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        {
          "id": "EPIC-004",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        {
          "id": "FEAT-010",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        {
          "id": "US-012",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        {
          "id": "FEAT-011",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        {
          "id": "US-013",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        {
          "id": "US-014",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        {
          "id": "FEAT-012",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        {
          "id": "US-015",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        {
          "id": "FEAT-013",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        {
          "id": "OPS-001",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        {
          "id": "US-016",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        }
      ],
      "summary": {
        "backlogItems": 35,
        "itemsWithEvidence": 0,
        "activityEvidenceLinks": 0,
        "approvedActivityLinks": 0,
        "implementationVerifiedItems": 0
      }
    },
    "items": [
      {
        "id": "EPIC-001",
        "parentId": null,
        "level": 0,
        "workType": "epic",
        "title": "Platform Foundation, SSO Scope Governance, Master Data & Immutable Audit Core",
        "outcome": "Engineering and delivery users authenticate via Microsoft Entra ID into an accessible Fluent UI shell backed by the PostgreSQL 16 system of record, immutable audit core, and deduplicated Customer and Engagement master data.",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 1,
        "dependencies": [],
        "requirementRefs": [
          "REQ-001",
          "REQ-002",
          "REQ-003",
          "REQ-015",
          "REQ-018"
        ],
        "acceptanceReferenceCount": 13,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "EPIC-001",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "run",
          "instruction": "Run 03.06 Implement Backlog Item for EPIC-001",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "EPIC-001"
        }
      },
      {
        "id": "FEAT-001",
        "parentId": "EPIC-001",
        "level": 1,
        "workType": "feature",
        "title": "Monorepo Core, PostgreSQL 16 Immutable Baseline, Entra ID SSO Scope Policy & Accessible Shell",
        "outcome": "Users authenticate via Entra ID in browsers or Teams tabs into the WCAG 2.1 AA Fluent UI shell backed by TypeScript 5.7/Node 22.12 workspaces, PostgreSQL 16 schema dgp, hash-chained AuditEvents, and server-side 404/403 scope isolation.",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 2,
        "dependencies": [],
        "requirementRefs": [
          "REQ-001",
          "REQ-015",
          "REQ-017",
          "REQ-018"
        ],
        "acceptanceReferenceCount": 7,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "FEAT-001",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "run",
          "instruction": "Run 03.06 Implement Backlog Item for FEAT-001",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "FEAT-001"
        }
      },
      {
        "id": "EN-001",
        "parentId": "FEAT-001",
        "level": 2,
        "workType": "enabler",
        "title": "Initialize Monorepo Workspaces, Contracts Package & Shared Time/Validation/Logging Core",
        "outcome": "Developers and automated tests can compile and import shared Zod schemas, OpenAPI 3.1 contracts, calendar-date helpers (America/Chicago reference zone), and PII/SOW-redacted Pino logging across packages/domain-kernel, packages/contracts, apps/api, apps/worker, and apps/web.",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 3,
        "dependencies": [],
        "requirementRefs": [
          "REQ-018"
        ],
        "acceptanceReferenceCount": 0,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "EN-001",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "run",
          "instruction": "Run 03.06 Implement Backlog Item for EN-001",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "EN-001"
        }
      },
      {
        "id": "EN-002",
        "parentId": "FEAT-001",
        "level": 2,
        "workType": "enabler",
        "title": "Build PostgreSQL 16 Schema Migrations, Append-Only Immutability Triggers, Roles & Operational Seeds",
        "outcome": "An empty PostgreSQL 16 database migrates deterministically via node-pg-migrate into schema dgp with all 38 structures, 28 indexes, least-privilege roles, SHA-256 hash-chain audit enforcement, and v1.0 control templates seeded.",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 4,
        "dependencies": [
          "EN-001"
        ],
        "requirementRefs": [
          "REQ-015",
          "REQ-017"
        ],
        "acceptanceReferenceCount": 0,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "EN-002",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "resolve-dependency",
          "instruction": "Run 03.06 Implement Backlog Item for EN-001 before advancing EN-002",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "EN-001"
        }
      },
      {
        "id": "US-001",
        "parentId": "FEAT-001",
        "level": 2,
        "workType": "story",
        "title": "Enforce Entra ID JWT Verification, Multi-Role can() 404/403 Scope Masking & Audited View-As Mode",
        "outcome": "Every protected /api/v1 request verifies Entra ID JWKS tokens, enforces active user status and multi-role can(actor, action, resource) predicates returning HTTP 404 for out-of-scope resources, records PMO View-As impersonation, and logs hash-chained AuditEvents transactionally.",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 5,
        "dependencies": [
          "EN-001",
          "EN-002"
        ],
        "requirementRefs": [
          "REQ-001",
          "REQ-015"
        ],
        "acceptanceReferenceCount": 7,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "US-001",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "resolve-dependency",
          "instruction": "Run 03.06 Implement Backlog Item for EN-001 before advancing US-001",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "EN-001"
        }
      },
      {
        "id": "US-002",
        "parentId": "FEAT-001",
        "level": 2,
        "workType": "story",
        "title": "Build Fluent UI AppShell, MSAL/Teams Tab Authentication, Role Navigation & No-Role Empty State",
        "outcome": "Authenticated users access the sticky global-shell.html SPA with --dgp-* light/dark tokens, role-filtered navigation, skip-link accessibility, Teams iframe silent/popup auth, PMO View-As banner, freshness header, and safe empty/403/404 states.",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 6,
        "dependencies": [
          "US-001"
        ],
        "requirementRefs": [
          "REQ-001"
        ],
        "acceptanceReferenceCount": 3,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "US-002",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "resolve-dependency",
          "instruction": "Run 03.06 Implement Backlog Item for EN-001 before advancing US-002",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "EN-001"
        }
      },
      {
        "id": "FEAT-003",
        "parentId": "EPIC-001",
        "level": 1,
        "workType": "feature",
        "title": "Customer Deduplication & Engagement Master Data Management",
        "outcome": "DMs and PMO Admins create and maintain deduplicated Customers and SOW-level Engagements with BR-1.1 auto-classification, lifecycle initialization, assignment history, ETag concurrency, and mandatory-outcome closure/cancellation.",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 7,
        "dependencies": [
          "US-001",
          "US-002"
        ],
        "requirementRefs": [
          "REQ-002",
          "REQ-003",
          "REQ-018"
        ],
        "acceptanceReferenceCount": 8,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "FEAT-003",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "resolve-dependency",
          "instruction": "Run 03.06 Implement Backlog Item for EN-001 before advancing FEAT-003",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "EN-001"
        }
      },
      {
        "id": "US-003",
        "parentId": "FEAT-003",
        "level": 2,
        "workType": "story",
        "title": "Manage Customers with Near-Duplicate Prompting and Engagements with BR-1.1 Auto-Classification & Closure",
        "outcome": "DMs and PMO Admins manage normalized Customers (aliases/BDL/territory/AM) and create/edit Engagements (PRJ-nnn codes, BR-1.1 type suggestion or MANUAL override, ETag If-Match 412 guard, PM/DM assignment history, type changes, and outcome-validated close/cancel).",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 8,
        "dependencies": [
          "US-001",
          "US-002"
        ],
        "requirementRefs": [
          "REQ-002",
          "REQ-003",
          "REQ-018"
        ],
        "acceptanceReferenceCount": 8,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "US-003",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "resolve-dependency",
          "instruction": "Run 03.06 Implement Backlog Item for EN-001 before advancing US-003",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "EN-001"
        }
      },
      {
        "id": "EPIC-002",
        "parentId": null,
        "level": 0,
        "workType": "epic",
        "title": "Tailored Lifecycle Checklists, Deviations & DM Gate Approvals",
        "outcome": "PMs complete tailored phase/stage checklists and track deviations in under five minutes while DMs review pending submissions, decide critical exceptions, and lock immutable PhaseSnapshots and ApprovalRecords.",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 9,
        "dependencies": [],
        "requirementRefs": [
          "REQ-004",
          "REQ-005",
          "REQ-006",
          "REQ-018"
        ],
        "acceptanceReferenceCount": 15,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "EPIC-002",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "run",
          "instruction": "Run 03.06 Implement Backlog Item for EPIC-002",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "EPIC-002"
        }
      },
      {
        "id": "FEAT-004",
        "parentId": "EPIC-002",
        "level": 1,
        "workType": "feature",
        "title": "Engagement-Type Phase Checklists, Inline Deviations & Backfill / Monthly Period Execution",
        "outcome": "Each engagement renders only applicable phase/stage slots and template controls with immediate one-click control saves, evidence URLs, PMO exclusions, backfill support, recurring periods, and auto-linked deviations.",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 10,
        "dependencies": [
          "US-002",
          "US-003"
        ],
        "requirementRefs": [
          "REQ-004",
          "REQ-005",
          "REQ-018"
        ],
        "acceptanceReferenceCount": 10,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "FEAT-004",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "resolve-dependency",
          "instruction": "Run 03.06 Implement Backlog Item for EN-001 before advancing FEAT-004",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "EN-001"
        }
      },
      {
        "id": "US-004",
        "parentId": "FEAT-004",
        "level": 2,
        "workType": "story",
        "title": "Execute One-Click Phase Checklists, Backfill Phases, Recurring Periods, Evidence Links & Exclusions",
        "outcome": "PMs answer applicable phase/stage controls in one click (Yes/No/N/A/Later) with collision-free <=500ms saves, HTTPS SharePoint evidence links, backfill on imported phases, recurring monthly Stage 3 periods, PMO control exclusions, and BR-2.7 submission validation.",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 11,
        "dependencies": [
          "US-002",
          "US-003"
        ],
        "requirementRefs": [
          "REQ-004",
          "REQ-018"
        ],
        "acceptanceReferenceCount": 7,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "US-004",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "resolve-dependency",
          "instruction": "Run 03.06 Implement Backlog Item for EN-001 before advancing US-004",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "EN-001"
        }
      },
      {
        "id": "US-005",
        "parentId": "FEAT-004",
        "level": 2,
        "workType": "story",
        "title": "Manage Checklist Deviation & Critical Control Exception Request Lifecycle (BR-3)",
        "outcome": "Answering No on a control creates an inline sequential PRJ-nnn-Dnn Deviation (defaulting TO_DM escalation and REQUESTED exception on critical controls), while re-answering Yes/N/A/Later deletes empty drafts or closes populated deviations with actor notes.",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 12,
        "dependencies": [
          "US-004"
        ],
        "requirementRefs": [
          "REQ-005"
        ],
        "acceptanceReferenceCount": 3,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "US-005",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "resolve-dependency",
          "instruction": "Run 03.06 Implement Backlog Item for EN-001 before advancing US-005",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "EN-001"
        }
      },
      {
        "id": "FEAT-005",
        "parentId": "EPIC-002",
        "level": 1,
        "workType": "feature",
        "title": "DM Gate Approval Queue, Exception Authorization, Immutable PhaseSnapshots & Reopen",
        "outcome": "DMs decide submitted phases and critical exceptions in an idempotent queue creating immutable PhaseSnapshots and ApprovalRecords, PMO Admins reassign approvers, and Executives/PMO Admins reopen approved gates by exception.",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 13,
        "dependencies": [
          "US-005"
        ],
        "requirementRefs": [
          "REQ-006"
        ],
        "acceptanceReferenceCount": 5,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "FEAT-005",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "resolve-dependency",
          "instruction": "Run 03.06 Implement Backlog Item for EN-001 before advancing FEAT-005",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "EN-001"
        }
      },
      {
        "id": "US-006",
        "parentId": "FEAT-005",
        "level": 2,
        "workType": "story",
        "title": "Review Submitted Gates, Authorize Exceptions, Freeze PhaseSnapshots, Reassign Approvers & Reopen Gates",
        "outcome": "DMs inspect waiting days and summary counts in Approvals, authorize or decline critical exceptions, idempotently approve (unlocking next phase and freezing PhaseSnapshot) or reject (>=10 char comment), while PMO/Exec handle approver reassignment and exception gate reopening.",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 14,
        "dependencies": [
          "US-005"
        ],
        "requirementRefs": [
          "REQ-006"
        ],
        "acceptanceReferenceCount": 5,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "US-006",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "resolve-dependency",
          "instruction": "Run 03.06 Implement Backlog Item for EN-001 before advancing US-006",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "EN-001"
        }
      },
      {
        "id": "EPIC-003",
        "parentId": null,
        "level": 0,
        "workType": "epic",
        "title": "Rule-Based RAG Engine, Baselines/Register/Status Tracking & Executive Risk Drill-Down",
        "outcome": "Leadership diagnoses at-risk customers and engagements in under 30 seconds from materialized EngagementHealth read models backed by test-verified RAG rules, locked baselines/CRs, mitigated register items, and periodic status/metric tracking.",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 15,
        "dependencies": [],
        "requirementRefs": [
          "REQ-007",
          "REQ-008",
          "REQ-009",
          "REQ-010",
          "REQ-011",
          "REQ-012",
          "REQ-013"
        ],
        "acceptanceReferenceCount": 24,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "EPIC-003",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "run",
          "instruction": "Run 03.06 Implement Backlog Item for EPIC-003",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "EPIC-003"
        }
      },
      {
        "id": "FEAT-006",
        "parentId": "EPIC-003",
        "level": 1,
        "workType": "feature",
        "title": "Deterministic RAG Health Engine, Materialized Read Model & Executive Overrides",
        "outcome": "Every engagement calculates identical explainable RAG, eight dimension severities, source links, and weekly trend inside shared packages/domain-kernel (T1-T24 verified >=90% coverage), persisted atomically to engagement_health with Executive override governance.",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 16,
        "dependencies": [
          "US-001",
          "US-003"
        ],
        "requirementRefs": [
          "REQ-007",
          "REQ-008"
        ],
        "acceptanceReferenceCount": 6,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "FEAT-006",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "resolve-dependency",
          "instruction": "Run 03.06 Implement Backlog Item for EN-001 before advancing FEAT-006",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "EN-001"
        }
      },
      {
        "id": "US-007",
        "parentId": "FEAT-006",
        "level": 2,
        "workType": "story",
        "title": "Implement Pure RAG Rules Kernel (T1-T24), Materialized EngagementHealth Coordinator & Executive Overrides",
        "outcome": "The pure rules kernel passes 100% of T1-T24 worked examples (>=90% V8 coverage), excludes checklist completion and SOW end dates (FR-053), synchronously updates engagement_health on engagement writes, and enables Executives to apply/clear time-boxed RAG overrides.",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 17,
        "dependencies": [
          "US-001",
          "US-003"
        ],
        "requirementRefs": [
          "REQ-007",
          "REQ-008"
        ],
        "acceptanceReferenceCount": 6,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "US-007",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "resolve-dependency",
          "instruction": "Run 03.06 Implement Backlog Item for EN-001 before advancing US-007",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "EN-001"
        }
      },
      {
        "id": "FEAT-007",
        "parentId": "EPIC-003",
        "level": 1,
        "workType": "feature",
        "title": "Locked Baselines, Change Control, Milestones & R/I/D/A Register",
        "outcome": "Engagements govern locked baselines strictly via customer-approved CRs, track delivery milestones and decisions, and manage Risks/Issues/Dependencies/Actions with BR-5 credible mitigation validation.",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 18,
        "dependencies": [
          "US-002",
          "US-005",
          "US-007"
        ],
        "requirementRefs": [
          "REQ-009",
          "REQ-010",
          "REQ-018"
        ],
        "acceptanceReferenceCount": 10,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "FEAT-007",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "resolve-dependency",
          "instruction": "Run 03.06 Implement Backlog Item for EN-001 before advancing FEAT-007",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "EN-001"
        }
      },
      {
        "id": "US-008",
        "parentId": "FEAT-007",
        "level": 2,
        "workType": "story",
        "title": "Manage Original/Approved Baselines, Change Requests (CR-nn), Milestones & Decision Log",
        "outcome": "DM baseline approval locks direct date/effort/value edits, requiring customer-signed and DM-approved CR-nn requests (ETag + Idempotency-Key protected) that update Approved Baseline, refresh EngagementHealth, and track milestones (excluding isContractEnd from RAG) plus decisions.",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 19,
        "dependencies": [
          "US-002",
          "US-007"
        ],
        "requirementRefs": [
          "REQ-009",
          "REQ-018"
        ],
        "acceptanceReferenceCount": 5,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "US-008",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "resolve-dependency",
          "instruction": "Run 03.06 Implement Backlog Item for EN-001 before advancing US-008",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "EN-001"
        }
      },
      {
        "id": "US-009",
        "parentId": "FEAT-007",
        "level": 2,
        "workType": "story",
        "title": "Manage Risk, Issue, Dependency & Action Register with BR-5 Credible Mitigation Validation",
        "outcome": "PMs and DMs create, update, and close typed register items (PRJ-nnn-R/I/D/A) unified alongside checklist deviations in the Register tab, enforcing BR-5 credible mitigation (>=12 chars, owner, valid targetDate) on UI and API High/Critical items and refreshing RAG.",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 20,
        "dependencies": [
          "US-002",
          "US-005",
          "US-007"
        ],
        "requirementRefs": [
          "REQ-010",
          "REQ-018"
        ],
        "acceptanceReferenceCount": 5,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "US-009",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "resolve-dependency",
          "instruction": "Run 03.06 Implement Backlog Item for EN-001 before advancing US-009",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "EN-001"
        }
      },
      {
        "id": "FEAT-008",
        "parentId": "EPIC-003",
        "level": 1,
        "workType": "feature",
        "title": "Append-Only Periodic Status Updates & Delivery Metric Snapshots",
        "outcome": "PMs and DMs record immutable periodic StatusUpdates and Effort/Capacity/Quality snapshots that feed RAG strictly from latest records while surfacing overdue cadence reminders without distorting health.",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 21,
        "dependencies": [
          "US-004",
          "US-007"
        ],
        "requirementRefs": [
          "REQ-011"
        ],
        "acceptanceReferenceCount": 3,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "FEAT-008",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "resolve-dependency",
          "instruction": "Run 03.06 Implement Backlog Item for EN-001 before advancing FEAT-008",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "EN-001"
        }
      },
      {
        "id": "US-010",
        "parentId": "FEAT-008",
        "level": 2,
        "workType": "story",
        "title": "Submit Append-Only Periodic Status Updates (Pre-Fill / No-Change) and Effort, Capacity & Quality Snapshots",
        "outcome": "PMs and DMs submit immutable StatusUpdates (with prior-update pre-fill, No change shortcut, numeric/ratio/text CSAT) and dated Effort, Capacity, and Quality snapshots, updating RAG immediately and surfacing cadence-overdue reminders.",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 22,
        "dependencies": [
          "US-004",
          "US-007"
        ],
        "requirementRefs": [
          "REQ-011"
        ],
        "acceptanceReferenceCount": 3,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "US-010",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "resolve-dependency",
          "instruction": "Run 03.06 Implement Backlog Item for EN-001 before advancing US-010",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "EN-001"
        }
      },
      {
        "id": "FEAT-009",
        "parentId": "EPIC-003",
        "level": 1,
        "workType": "feature",
        "title": "Executive Summary Portfolio Dashboard, Group Drill-Down & Operational Worklists",
        "outcome": "Executives, Account Managers, DMs, and PMs view sub-2s worst-first portfolio summaries, interactive KPI filter tiles, per-currency SOW totals, deep-linked group drill-down pages, My Work queues, and searchable Engagements directory.",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 23,
        "dependencies": [
          "US-002",
          "US-006",
          "US-007",
          "US-008",
          "US-009",
          "US-010"
        ],
        "requirementRefs": [
          "REQ-012",
          "REQ-013"
        ],
        "acceptanceReferenceCount": 7,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "FEAT-009",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "resolve-dependency",
          "instruction": "Run 03.06 Implement Backlog Item for EN-001 before advancing FEAT-009",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "EN-001"
        }
      },
      {
        "id": "US-011",
        "parentId": "FEAT-009",
        "level": 2,
        "workType": "story",
        "title": "Deliver Executive Summary, Service-Line Toggle, KPI Filter Chips, Group Drill-Down, My Work & Engagements Views",
        "outcome": "Leadership and PMs navigate Executive Summary (Data default toggle, 5 grouping dimensions, collapsed Green groups, per-currency SOW totals, zero SOW-end KPIs), worst-first Group drill-down with deep links to source records, PM My Work, and multi-filter Engagements directory.",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 24,
        "dependencies": [
          "US-002",
          "US-006",
          "US-007",
          "US-008",
          "US-009",
          "US-010"
        ],
        "requirementRefs": [
          "REQ-012",
          "REQ-013"
        ],
        "acceptanceReferenceCount": 7,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "US-011",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "resolve-dependency",
          "instruction": "Run 03.06 Implement Backlog Item for EN-001 before advancing US-011",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "EN-001"
        }
      },
      {
        "id": "EPIC-004",
        "parentId": null,
        "level": 0,
        "workType": "epic",
        "title": "Workbook Migration, Audit/Exports/Notifications, PMO Settings & Staging Release Hardening",
        "outcome": "PMO Admins migrate the 2026 Excel workbook idempotently with exact golden reconciliation and post-cutover locking, operate global audit/exports/notifications and live configuration, and validate production readiness at 1,000-engagement scale.",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 25,
        "dependencies": [],
        "requirementRefs": [
          "REQ-014",
          "REQ-015",
          "REQ-016",
          "REQ-017"
        ],
        "acceptanceReferenceCount": 15,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "EPIC-004",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "run",
          "instruction": "Run 03.06 Implement Backlog Item for EPIC-004",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "EPIC-004"
        }
      },
      {
        "id": "FEAT-010",
        "parentId": "EPIC-004",
        "level": 1,
        "workType": "feature",
        "title": "Macro-Free 2026 Workbook Preview, Idempotent Import Merge & Cut-Over Disablement",
        "outcome": "PMO Admins upload .xlsx/.xlsm workbooks (<=25 MB, zero macro execution), preview exact customer/person/classification/data-quality diffs, apply idempotently without overwriting fieldCorrections or MANUAL types, and permanently lock import post-cutover.",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 26,
        "dependencies": [
          "US-003",
          "US-004",
          "US-007",
          "US-009",
          "US-010"
        ],
        "requirementRefs": [
          "REQ-014"
        ],
        "acceptanceReferenceCount": 5,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "FEAT-010",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "resolve-dependency",
          "instruction": "Run 03.06 Implement Backlog Item for EN-001 before advancing FEAT-010",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "EN-001"
        }
      },
      {
        "id": "US-012",
        "parentId": "FEAT-010",
        "level": 2,
        "workType": "story",
        "title": "Import 2026 Workbook (.xlsx/.xlsm) with Preview Diffs, Golden 159-Row Reconciliation & Cut-Over Lock",
        "outcome": "PMO Admins preview and atomically apply 2026 Delivery Dashboard workbooks via exceljs + yauzl (no VBA execution), matching exact import-spec.md section 8 counts (159 rows, 63 customers, 8 DMs, 45 PMs, 0 changes on re-import), flagging malformed cells cleanly, and disabling import on FR-103 cut-over.",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 27,
        "dependencies": [
          "US-003",
          "US-004",
          "US-007",
          "US-009",
          "US-010"
        ],
        "requirementRefs": [
          "REQ-014"
        ],
        "acceptanceReferenceCount": 5,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "US-012",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "resolve-dependency",
          "instruction": "Run 03.06 Implement Backlog Item for EN-001 before advancing US-012",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "EN-001"
        }
      },
      {
        "id": "FEAT-011",
        "parentId": "EPIC-004",
        "level": 1,
        "workType": "feature",
        "title": "Global Audit Trail, Scoped Exports & Worker Sweeps / Weekly Snapshots / Notifications",
        "outcome": "Users inspect immutable AuditEvents and download scope-verified .xlsx/.csv exports, while the background worker runs daily RAG/expiry/hash-chain sweeps, Monday 00:00 HealthSnapshots, and <=5-minute Email/Teams alerts.",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 28,
        "dependencies": [
          "US-006",
          "US-007",
          "US-009",
          "US-010",
          "US-011"
        ],
        "requirementRefs": [
          "REQ-015",
          "REQ-016"
        ],
        "acceptanceReferenceCount": 8,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "FEAT-011",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "resolve-dependency",
          "instruction": "Run 03.06 Implement Backlog Item for EN-001 before advancing FEAT-011",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "EN-001"
        }
      },
      {
        "id": "US-013",
        "parentId": "FEAT-011",
        "level": 2,
        "workType": "story",
        "title": "Deliver Global/Scoped Audit Trail UI, Daily SHA-256 Hash-Chain Verification & Scoped .xlsx/.csv Exports",
        "outcome": "Executives and PMO Admins search the global Audit Trail (and PMs/DMs/AMs search scoped engagement audit tabs), daily hash-chain verification attests integrity (AC-059), and /api/v1/exports streams filter-matched, scope-verified .xlsx/.csv downloads.",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 29,
        "dependencies": [
          "US-001",
          "US-011"
        ],
        "requirementRefs": [
          "REQ-015"
        ],
        "acceptanceReferenceCount": 4,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "US-013",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "resolve-dependency",
          "instruction": "Run 03.06 Implement Backlog Item for EN-001 before advancing US-013",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "EN-001"
        }
      },
      {
        "id": "US-014",
        "parentId": "FEAT-011",
        "level": 2,
        "workType": "story",
        "title": "Run Lease-Locked Worker Sweeps (Daily RAG & Monday HealthSnapshots) and <=5m Email/Teams Notifications",
        "outcome": "The Scheduler & Worker acquires job_lease locks in America/Chicago time, runs chunked daily overdue/override-expiry sweeps, inserts idempotent Monday HealthSnapshots (BR-7 trend), and dispatches redacted deep-linked Email/Teams notifications within 5 minutes while respecting non-approval mute preferences.",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 30,
        "dependencies": [
          "US-006",
          "US-007",
          "US-009",
          "US-010"
        ],
        "requirementRefs": [
          "REQ-007",
          "REQ-008",
          "REQ-016"
        ],
        "acceptanceReferenceCount": 4,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "US-014",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "resolve-dependency",
          "instruction": "Run 03.06 Implement Backlog Item for EN-001 before advancing US-014",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "EN-001"
        }
      },
      {
        "id": "FEAT-012",
        "parentId": "EPIC-004",
        "level": 1,
        "workType": "feature",
        "title": "PMO Configuration & Versioned Governance Administration",
        "outcome": "PMO Admins configure users/roles/scopes, RAG thresholds (enforcing Red > Amber and triggering portfolio recomputation), versioned control templates, reference vocabularies, summary groups, and classification rules without code changes while Executives view Settings read-only.",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 31,
        "dependencies": [
          "US-003",
          "US-004",
          "US-007",
          "US-011"
        ],
        "requirementRefs": [
          "REQ-017"
        ],
        "acceptanceReferenceCount": 4,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "FEAT-012",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "resolve-dependency",
          "instruction": "Run 03.06 Implement Backlog Item for EN-001 before advancing FEAT-012",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "EN-001"
        }
      },
      {
        "id": "US-015",
        "parentId": "FEAT-012",
        "level": 2,
        "workType": "story",
        "title": "Manage Users/Roles, Live RAG Thresholds, Versioned Control Templates & Reference Vocabularies in Settings",
        "outcome": "PMO Admins activate/deactivate users and scopes, update 17 RAG thresholds with cross-field inequality checks and live portfolio recalculation, publish new ControlTemplate versions without mutating active phases (Constitution VIII), and manage reference lists while Executives inspect read-only.",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 32,
        "dependencies": [
          "US-003",
          "US-004",
          "US-007",
          "US-011"
        ],
        "requirementRefs": [
          "REQ-017"
        ],
        "acceptanceReferenceCount": 4,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "US-015",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "resolve-dependency",
          "instruction": "Run 03.06 Implement Backlog Item for EN-001 before advancing US-015",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "EN-001"
        }
      },
      {
        "id": "FEAT-013",
        "parentId": "EPIC-004",
        "level": 1,
        "workType": "feature",
        "title": "Azure IaC Deployment, Peak Load Verification, WCAG/Security Hardening & Staging Cut-Over Acceptance",
        "outcome": "Release candidates pass Azure Bicep deployment, automated CI security/accessibility gates, k6 load testing at 1,000 active engagements and 200 concurrent users (<=2s summary, <=500ms checklist save), PostgreSQL EXPLAIN ANALYZE plan verification, and Staging quickstart.md A-L acceptance.",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 33,
        "dependencies": [
          "US-011",
          "US-012",
          "US-013",
          "US-014",
          "US-015"
        ],
        "requirementRefs": [
          "REQ-012",
          "REQ-014",
          "REQ-015",
          "REQ-018"
        ],
        "acceptanceReferenceCount": 5,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "FEAT-013",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "resolve-dependency",
          "instruction": "Run 03.06 Implement Backlog Item for EN-001 before advancing FEAT-013",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "EN-001"
        }
      },
      {
        "id": "OPS-001",
        "parentId": "FEAT-013",
        "level": 2,
        "workType": "operational-improvement",
        "title": "Provision Azure Bicep Infrastructure, CI Security/Axe Gates & k6 1,000/200 Load Benchmark",
        "outcome": "Production-ready Azure App Service/PostgreSQL IaC, CI security/visual/a11y pipelines, and k6 + EXPLAIN ANALYZE performance proof satisfy Release Gate 4 capacity and hardening obligations.",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 34,
        "dependencies": [
          "US-011",
          "US-012",
          "US-013",
          "US-014",
          "US-015"
        ],
        "requirementRefs": [
          "REQ-018"
        ],
        "acceptanceReferenceCount": 0,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "OPS-001",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "resolve-dependency",
          "instruction": "Run 03.06 Implement Backlog Item for EN-001 before advancing OPS-001",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "EN-001"
        }
      },
      {
        "id": "US-016",
        "parentId": "FEAT-013",
        "level": 2,
        "workType": "story",
        "title": "Validate End-to-End Staging Acceptance Walkthrough (quickstart.md A-L) & Cut-Over Readiness",
        "outcome": "PMO and Delivery Leadership verify every user journey (quickstart.md Sections A through L), reference 159-row workbook migration + re-import zero-diff reconciliation, post-cutover FR-103 lock, and non-color WCAG 2.1 AA compliance on Staging before Production go-live.",
        "status": "ready",
        "implementationStatus": "not-started",
        "order": 35,
        "dependencies": [
          "US-011",
          "US-012",
          "US-013",
          "US-014",
          "US-015",
          "OPS-001"
        ],
        "requirementRefs": [
          "REQ-012",
          "REQ-014",
          "REQ-015"
        ],
        "acceptanceReferenceCount": 6,
        "linkedMockIds": [],
        "lifecycle": {
          "id": "US-016",
          "activities": [],
          "summary": {
            "evidenced": 0,
            "approved": 0,
            "attention": 0
          }
        },
        "nextAction": {
          "kind": "resolve-dependency",
          "instruction": "Run 03.06 Implement Backlog Item for EN-001 before advancing US-016",
          "href": "./stage-workspace.html?stage=03-develop",
          "scopeId": "EN-001"
        }
      }
    ]
  },
  "testDefectPosture": {
    "schemaVersion": 1,
    "projectionKind": "test-defect-posture",
    "generatedFrom": "cross-lifecycle-evidence",
    "summary": {
      "status": "not-recorded",
      "validationCount": 0,
      "passedValidationCount": 0,
      "failedValidationCount": 0,
      "blockedValidationCount": 0,
      "defectCount": 0,
      "openDefectCount": 0,
      "closedDefectCount": 0,
      "sourceCount": 0
    },
    "validations": [],
    "defects": [],
    "blockers": []
  },
  "openItemsRegister": {
    "schemaVersion": 2,
    "projectionKind": "artifact-local-open-items",
    "register": {
      "present": false,
      "authority": "artifact-local",
      "derived": true,
      "sourceDocumentCount": 0,
      "duplicateIds": []
    },
    "summary": {
      "total": 0,
      "open": 0,
      "blocked": 0,
      "resolved": 0,
      "accepted": 0,
      "deferred": 0
    },
    "items": []
  },
  "insightCatalog": {
    "schemaVersion": 1,
    "projectionKind": "project-methodology-insights",
    "prompt": "What do you want to know?",
    "methodology": {
      "key": "code-studio-adlc",
      "version": "4.1.0"
    },
    "project": {
      "key": "delivery-governance-platform",
      "name": "Delivery Governance Platform"
    },
    "governance": {
      "stageId": "09-govern",
      "stateAuthority": "cross-lifecycle-evidence"
    },
    "insights": [
      {
        "id": "phase-rail",
        "title": "SAA Phase Rail",
        "question": "Where is the project in the lifecycle and which phase is ready next?",
        "description": "Open the original lifecycle phase rail with evidence-backed stage readiness and delivery measures.",
        "category": "Lifecycle",
        "href": "./insight-workspace.html?insight=phase-rail",
        "status": "available",
        "statusLabel": "Evidence-backed view"
      },
      {
        "id": "product-backlog",
        "title": "Product Backlog",
        "question": "What work exists, what is ready, and what should happen next?",
        "description": "View the Epic, Feature and actionable-item hierarchy with readiness, dependencies, delivery links and item-specific next actions.",
        "category": "Product",
        "projectionKind": "product-backlog",
        "href": "./insight-workspace.html?insight=product-backlog",
        "disabled": false,
        "scope": {
          "kind": "project"
        },
        "sourceArtifactKeys": [
          "product-backlog",
          "work-item-implementation-evidence"
        ],
        "governanceOwner": {
          "stageId": "09-govern",
          "activityId": "traceability-consolidation"
        },
        "status": "available",
        "statusLabel": "Evidence-backed view"
      },
      {
        "id": "screen-mock-generation",
        "title": "Screen Mock Generation",
        "question": "Which screen mocks are planned, generated, blocked, or ready for use?",
        "description": "View each governed screen and material state with backlog traceability, generation status, evidence path, and next action.",
        "category": "Develop",
        "projectionKind": "screen-mock-generation",
        "href": "./insight-workspace.html?insight=screen-mock-generation",
        "disabled": false,
        "scope": {
          "kind": "project"
        },
        "sourceArtifactKeys": [
          "screen-mock-inventory",
          "screen-mocks"
        ],
        "governanceOwner": {
          "stageId": "03-develop",
          "activityId": "generate-screen-mock"
        },
        "status": "available",
        "statusLabel": "Evidence-backed view"
      },
      {
        "id": "develop-execution-workload",
        "title": "Backlog Item Implementation",
        "question": "Which Product Backlog items are ready, in progress, implemented, verified, or awaiting Test and Product acceptance?",
        "description": "View implementation and validation evidence by stable Product Backlog item ID without a parallel Delivery Slice plan.",
        "category": "Develop",
        "projectionKind": "develop-execution-workload",
        "href": "./insight-workspace.html?insight=develop-execution-workload",
        "disabled": false,
        "scope": {
          "kind": "project"
        },
        "sourceArtifactKeys": [
          "product-backlog",
          "work-item-implementation-evidence"
        ],
        "governanceOwner": {
          "stageId": "03-develop",
          "activityId": "implement-backlog-item"
        },
        "status": "available",
        "statusLabel": "Evidence-backed view"
      },
      {
        "id": "open-items-register",
        "title": "Open Items Register",
        "question": "Which artifact-owned matters remain open, why do they belong there, and what resolves them?",
        "description": "Read-only projection of artifact-local Open Items tables. Each item remains governed by the artifact whose authority will contain the answer.",
        "category": "Governance",
        "projectionKind": "open-items-register",
        "href": "./insight-workspace.html?insight=open-items-register",
        "disabled": false,
        "scope": {
          "kind": "project"
        },
        "sourceArtifactKeys": [],
        "governanceOwner": {
          "stageId": "cross-lifecycle",
          "activityId": "artifact-local-authority"
        },
        "status": "available",
        "statusLabel": "Evidence-backed view",
        "projection": {
          "schemaVersion": 2,
          "projectionKind": "artifact-local-open-items",
          "register": {
            "present": false,
            "authority": "artifact-local",
            "derived": true,
            "sourceDocumentCount": 0,
            "duplicateIds": []
          },
          "summary": {
            "total": 0,
            "open": 0,
            "blocked": 0,
            "resolved": 0,
            "accepted": 0,
            "deferred": 0
          },
          "items": []
        }
      },
      {
        "id": "test-defect-posture",
        "title": "Test and Defect Posture",
        "question": "What has been tested, what failed, and what defects or retests remain?",
        "description": "Review test execution, capability evidence, defects, blockers, waivers, retest status and release impact.",
        "category": "Quality",
        "projectionKind": "test-defect-posture",
        "href": "./insight-workspace.html?insight=test-defect-posture",
        "disabled": false,
        "scope": {
          "kind": "project"
        },
        "sourceArtifactKeys": [
          "work-item-implementation-evidence",
          "validation-results",
          "test-case-catalog",
          "test-execution-record",
          "defect-register",
          "test-exit-report"
        ],
        "governanceOwner": {
          "stageId": "09-govern",
          "activityId": "traceability-consolidation"
        },
        "status": "available",
        "statusLabel": "0 validations · 0 defects",
        "projection": {
          "schemaVersion": 1,
          "projectionKind": "test-defect-posture",
          "generatedFrom": "cross-lifecycle-evidence",
          "summary": {
            "status": "not-recorded",
            "validationCount": 0,
            "passedValidationCount": 0,
            "failedValidationCount": 0,
            "blockedValidationCount": 0,
            "defectCount": 0,
            "openDefectCount": 0,
            "closedDefectCount": 0,
            "sourceCount": 0
          },
          "validations": [],
          "defects": [],
          "blockers": []
        }
      },
      {
        "id": "architecture-decisions",
        "title": "Architecture Decisions",
        "question": "Which architecture decisions govern the solution and what remains unresolved?",
        "description": "Review architecture decisions and Solution Blueprint realization, rationale, affected layers, obligations, deviations and open decisions.",
        "category": "Decisions",
        "projectionKind": "architecture-decisions",
        "href": "./insight-workspace.html?insight=architecture-decisions",
        "disabled": false,
        "scope": {
          "kind": "project"
        },
        "sourceArtifactKeys": [
          "high-level-design",
          "solution",
          "feature-end-to-end-architecture"
        ],
        "governanceOwner": {
          "stageId": "09-govern",
          "activityId": "traceability-consolidation"
        },
        "status": "available",
        "statusLabel": "Evidence-backed view"
      },
      {
        "id": "qa-decisions",
        "title": "QA Decisions",
        "question": "Which quality strategies, tools, gates and evidence obligations were decided?",
        "description": "Review QA capability decisions, selected tool families, thresholds, waivers, gates and unresolved quality choices.",
        "category": "Decisions",
        "projectionKind": "qa-decisions",
        "href": "./insight-workspace.html?insight=qa-decisions",
        "disabled": false,
        "scope": {
          "kind": "project"
        },
        "sourceArtifactKeys": [
          "qa-strategy",
          "test-case-catalog",
          "test-execution-record",
          "defect-register",
          "test-exit-report"
        ],
        "governanceOwner": {
          "stageId": "09-govern",
          "activityId": "traceability-consolidation"
        },
        "status": "available",
        "statusLabel": "Evidence-backed view"
      },
      {
        "id": "kpis",
        "title": "KPIs",
        "question": "How is the project performing across quality, flow and evidence?",
        "description": "Review evidence-backed delivery, quality, traceability and readiness measures with their numerators, denominators and freshness.",
        "category": "Performance",
        "projectionKind": "project-kpis",
        "href": null,
        "disabled": true,
        "scope": {
          "kind": "project"
        },
        "sourceArtifactKeys": [
          "product-backlog",
          "work-item-implementation-evidence",
          "test-case-catalog",
          "test-execution-record",
          "defect-register",
          "test-exit-report",
          "traceability-matrix"
        ],
        "governanceOwner": {
          "stageId": "09-govern",
          "activityId": "traceability-consolidation"
        },
        "status": "unavailable",
        "statusLabel": "Not currently available"
      },
      {
        "id": "security-posture",
        "title": "Security Posture",
        "question": "Which security checks ran, what findings exist, and what blocks release?",
        "description": "Review security strategy, assurance evidence, open findings, deferred checks, accepted risks and release impact.",
        "category": "Assurance",
        "projectionKind": "security-posture",
        "href": null,
        "disabled": true,
        "scope": {
          "kind": "project"
        },
        "sourceArtifactKeys": [
          "security-assurance-summary"
        ],
        "governanceOwner": {
          "stageId": "09-govern",
          "activityId": "traceability-consolidation"
        },
        "status": "unavailable",
        "statusLabel": "Not currently available"
      },
      {
        "id": "project-artifacts",
        "title": "Project Artifacts",
        "question": "Which governed project artifacts exist and what is their current status?",
        "description": "Review artifact ownership, versions, lifecycle state, provenance, approval state, lineage and freshness.",
        "category": "Evidence",
        "projectionKind": "project-artifacts",
        "href": null,
        "disabled": true,
        "scope": {
          "kind": "project"
        },
        "sourceArtifactKeys": [],
        "governanceOwner": {
          "stageId": "09-govern",
          "activityId": "traceability-consolidation"
        },
        "status": "unavailable",
        "statusLabel": "Not currently available"
      },
      {
        "id": "approvals",
        "title": "Approvals",
        "question": "What is approved, pending, rejected or awaiting a decision?",
        "description": "Review approval state across governed artifacts, stage gates, checkpoints, waivers and accepted risks.",
        "category": "Governance",
        "projectionKind": "approvals",
        "href": null,
        "disabled": true,
        "scope": {
          "kind": "project"
        },
        "sourceArtifactKeys": [
          "traceability-matrix"
        ],
        "governanceOwner": {
          "stageId": "09-govern",
          "activityId": "traceability-consolidation"
        },
        "status": "unavailable",
        "statusLabel": "Not currently available"
      }
    ]
  },
  "guidedExecution": {
    "mode": "guided",
    "indicatorLabel": "Next Recommended Action",
    "status": "attention",
    "actionKind": "resume",
    "activityId": "brownfield-baseline-promotion",
    "activityDisplayId": "00.16",
    "activityName": "Approve And Promote Brownfield Baseline",
    "stageId": "00-project-intake",
    "stageName": "Project Intake",
    "scope": {
      "kind": "project",
      "id": "Delivery Governance Platform"
    },
    "instruction": "Resume 00.16 Approve And Promote Brownfield Baseline for Delivery Governance Platform",
    "reason": "This activity has evidence but is not complete; resume it before starting later work.",
    "missingEvidence": [
      "stages/00-project-intake/brownfield-baseline-promotion/baseline-promotion.json"
    ],
    "workspaceHref": "./stage-workspace.html?stage=00-project-intake",
    "alternatives": []
  }
};
