# Design System

This artifact owns the shared experience language, semantic design tokens, responsive layout primitives, information architecture, reusable component rules, and global shell contract (`global-shell.html`) for the Delivery Governance Platform. It translates the approved Requirements And Flow baseline, confirmed `React + TypeScript + Fluent UI` frontend architecture (HLD `TCAP-001`), and normative UX specification into a coherent, accessible system without defining route-local feature composition or implementation code.

## Source Context

The design system derives its semantic tokens, navigation hierarchy, non-color RAG status encoding, density targets, and WCAG 2.1 AA accessibility obligations strictly from approved Project Intake and upstream planning/architecture baselines.

| Baseline / Source | Governed Locator | Authority Supplied | Status / Freshness | Owner |
|---|---|---|---|---|
| Requirements And Flow | `stages/plan/requirements-and-flow/requirements-and-flow.md` (`REQ-001`, `REQ-004`, `REQ-005`, `REQ-006`, `REQ-007`, `REQ-012`, `REQ-013`, `REQ-014`, `REQ-016`, `REQ-017`, `QAR-004`, `NFR-004`, `NFR-005`) | Actors, role scopes, behavioral flows, WCAG 2.1 AA, Teams/SharePoint embedding, and localization rules | current | Business Analyst / UX Lead |
| High-Level Architecture | `stages/design/architecture-hld/high-level-design.md` (`CP-02.02-ARCH-001`, `TCAP-001`, `ADR-001`, `ADR-003`, `ADR-006`) | Confirmed `React + TypeScript + Fluent UI` SPA foundation, Teams iframe CSP constraint, and shape+word+color guardrail | current | Solution Architect |
| UX Specification | `stages/00-project-intake/sources/uploads/documents/ux-spec.md` (Sections 1, 2, 13, 14) | Restrained slate/steel-blue palette, light/dark themes, typography, sticky top bar, role navigation, breadcrumbs, feedback states, and accessibility | current | Product / UX Lead |
| Constitution | `stages/00-project-intake/sources/uploads/documents/constitution.md` (Principles II, VII) | One-click checklist ergonomics, summary-before-detail hierarchy, shape+text status encoding, and viewport breakpoints | current | Delivery Excellence / PMO |
| Approved design evidence or `not-applicable` | `stages/00-project-intake/sources/uploads/documents/ux-spec.md` (Section 1 prototype reference) | Reference UX rules authoritative over prior SPA prototype; no external visual Figma package supplied | reference | UX Lead |

## Design Principles

Only sourced principles with concrete consequences on shared tokens, layout structure, and interaction patterns are recorded below.

| Principle | Governing IDs / Source | Design Consequence | Revisit Trigger |
|---|---|---|---|
| Summary before detail | `REQ-012`, `QAR-004`; `constitution.md` (Principle VII); `ux-spec.md` (§1) | Every analytical view leads with a compact KPI band, followed by a worst-first ranked list, then deep-linked drill-down; executive KPIs and top table rows fit within the first 1,000 px vertically on a 1,440 px desktop | Change to executive reporting density target |
| Status is shape plus word plus color | `REQ-007`, `QAR-004`; `constitution.md` (Principle VII); `ux-spec.md` (§1) | Every Red, Amber, and Green indicator must pair a distinct geometric shape (`●` Green, `▲` Amber, `◆` Red), explicit text label, and semantic color; color alone never communicates status | WCAG 2.1 AA audit or status taxonomy revision |
| Restrained enterprise palette | `QAR-004`; `ux-spec.md` (§1) | Neutral slate surfaces, a single steel-blue interactive accent, and semantic G/A/R colors reserved strictly for delivery health/severity across both light and dark themes | Corporate brand theme update |
| One-click lightweight ergonomics | `REQ-004`, `REQ-005`, `QAR-001`; `constitution.md` (Principle II); `ux-spec.md` (§1) | Controls use segmented one-click buttons with inline progressive disclosure only when a `No`, `N/A`, or `Later` answer requires justification or deviation capture | Change to checklist interaction model |
| Accessible keyboard-first operation | `QAR-004`, `NFR-005`; `ux-spec.md` (§14) | Full keyboard operability, skip-to-content link, visible focus rings, focus-trapped modals (`Escape` closes), minimum 32 px interactive target height, and horizontally contained tables | Accessibility standard upgrade |

## Token System

Semantic tokens are defined once below for light and dark themes (`ux-spec.md` §1) and mapped cleanly to Fluent UI v9 theme slots in downstream implementation.

### Color

Semantic palette tokens restrict status hues (`green`, `amber`, `red`) exclusively to governance health, severity, and validation feedback while reserving steel blue for interactive focus, links, and primary actions.

| Token | Value | Semantic Usage | Contrast / State Rule | Source |
|---|---|---|---|---|
| `--dgp-bg-canvas` | `#F4F6F9` (light) / `#0F141B` (dark) | Primary application background | Neutral slate canvas; pairs with `--dgp-bg-surface` | `ux-spec.md` (§1) |
| `--dgp-bg-surface` | `#FFFFFF` (light) / `#161D27` (dark) | Cards, panels, sticky top bar, modals | Minimum 1px `--dgp-border-subtle` separation | `ux-spec.md` (§1) |
| `--dgp-bg-surface-alt` | `#EDF1F6` (light) / `#1E2734` (dark) | Table headers, segmented control tracks, skeleton placeholders | Must maintain >=4.5:1 contrast with `--dgp-text-primary` | `ux-spec.md` (§1, §13) |
| `--dgp-text-primary` | `#0F172A` (light) / `#F1F5F9` (dark) | Headings, primary data cells, KPI values | >=7:1 text contrast on `--dgp-bg-surface` | `QAR-004`; `ux-spec.md` (§14) |
| `--dgp-text-secondary` | `#475569` (light) / `#94A3B8` (dark) | Eyebrows, meta lines, secondary timestamps, breadcrumbs | >=4.5:1 text contrast on `--dgp-bg-surface` and `--dgp-bg-canvas` | `QAR-004`; `ux-spec.md` (§14) |
| `--dgp-border-subtle` | `#CBD5E1` (light) / `#2B3647` (dark) | Panel dividers, table gridlines, input borders | >=3:1 UI boundary contrast on interactive controls | `QAR-004`; `ux-spec.md` (§1) |
| `--dgp-accent-primary` | `#2B6CB0` (light) / `#5B9BD5` (dark) | Primary buttons, active nav underline, focus rings, deep links | Steel blue accent; hover darkens/lightens by one step; focus ring 2px solid with 2px offset | `ux-spec.md` (§1, §14) |
| `--dgp-status-green-fg` / `-bg` | `#157347` on `#E6F4EC` (light) / `#6EE7B7` on `#103224` (dark) | Green `●` health and "All controls met" status | Paired with `●` + `"Green"` text; >=4.5:1 text contrast | `ux-spec.md` (§1); `QAR-004` |
| `--dgp-status-amber-fg` / `-bg` | `#9A5B00` on `#FEF3C7` (light) / `#FCD34D` on `#3B2806` (dark) | Amber `▲` health, overdue warnings, `changes_required` | Paired with `▲` + `"Amber"` text; >=4.5:1 text contrast | `ux-spec.md` (§1); `QAR-004` |
| `--dgp-status-red-fg` / `-bg` | `#B42318` on `#FEE4E2` (light) / `#FCA5A5` on `#3E1315` (dark) | Red `◆` health, critical failures, blocking errors | Paired with `◆` + `"Red"` text; >=4.5:1 text contrast | `ux-spec.md` (§1); `QAR-004` |

### Typography

Heading, body, and monospace ID/date families follow `ux-spec.md` §1 with tabular numerals enabled on all KPI counters, dates, currency totals, and health breakdown columns.

| Token | Font | Size / Line Height | Weight | Semantic Usage | Source |
|---|---|---|---|---|---|
| `--dgp-font-display` | `'Space Grotesk', 'Segoe UI', system-ui, sans-serif` | `24px / 32px` (page title), `18px / 24px` (panel heading) | `600` | Page titles and section panel headings | `ux-spec.md` (§1) |
| `--dgp-font-sans` | `'Inter', 'Segoe UI', system-ui, sans-serif` | `14px / 20px` (body), `12px / 16px` (eyebrow/meta/chip) | `400` / `500` / `600` | Body prose, navigation, labels, table cells, buttons | `ux-spec.md` (§1) |
| `--dgp-font-mono` | `'JetBrains Mono', 'Cascadia Mono', ui-monospace, monospace` | `13px / 18px` | `500` | Engagement codes (`PRJ-001`), rule IDs (`BR-4.2.2`), deviation IDs, ISO calendar dates | `ux-spec.md` (§1) |
| `--dgp-num-tabular` | `font-variant-numeric: tabular-nums` | inherits | inherits | KPI values, currency sums, stacked bar counts, waiting days | `ux-spec.md` (§1) |

### Spacing Radius And Elevation

Spacing, corner radii, and restrained elevation establish high-density enterprise readability without visual clutter.

| Token Family | Scale / Values | Usage Rule | Source / Decision |
|---|---|---|---|
| spacing | `--dgp-space-1: 4px`, `--dgp-space-2: 8px`, `--dgp-space-3: 12px`, `--dgp-space-4: 16px`, `--dgp-space-6: 24px`, `--dgp-space-8: 32px` | `16px` panel padding, `12px` KPI grid gap, `32px` minimum interactive control height (`ux-spec.md` §14) | `ux-spec.md` (§1, §14) |
| radius | `--dgp-radius-sm: 4px`, `--dgp-radius-md: 6px`, `--dgp-radius-lg: 8px`, `--dgp-radius-pill: 9999px` | `4px` inputs/buttons, `6px` cards/panels, `8px` modals, `9999px` status badges and filter chips | `ux-spec.md` (§1) |
| elevation | `--dgp-shadow-sm: 0 1px 2px rgba(15,23,42,0.06)`, `--dgp-shadow-md: 0 8px 24px rgba(15,23,42,0.14)` | Borders define flat card hierarchy; `--dgp-shadow-sm` reserved for sticky header, `--dgp-shadow-md` for popovers and modal dialogs | `ux-spec.md` (§1, §2, §10) |

## Layout And Responsive System

Shared layout primitives support dense 1,440 px executive inspection while degrading cleanly across tablet (at least 768 px), phone read-only (at least 360 px), and Microsoft Teams tab iframe embedding (`NFR-005`).

| Layout ID | Shared Region / Primitive | Structure And Behavior | Responsive Transformation | Accessibility Obligation | Governing IDs |
|---|---|---|---|---|---|
| `UX-LAYOUT-001` | App Shell Frame | Sticky `56px` top bar + optional breadcrumb bar + centered max-`1440px` fluid workspace container (`24px` desktop gutter, `16px` tablet/phone gutter) | At `768px–1023px`, secondary header metadata wraps cleanly; below `768px`, primary navigation collapses into an accessible toggle drawer; when embedded in Teams (`?embed=teams` or host detection), outer chrome tightens padding while preserving navigation | Skip-to-content link focuses `#main-content`; landmark roles (`banner`, `navigation`, `main`); zero horizontal page overflow | `REQ-001`, `REQ-012`, `QAR-004`, `NFR-005` |
| `UX-LAYOUT-002` | Responsive KPI Band | 7-column CSS grid on desktop (`>=1200px`) allowing span-2 primary summary tile + 5 single-column filter tiles | 4-column grid on tablet (`768px–1199px`), 2-column grid on phone (`360px–767px`) | Each interactive KPI tile acts as a toggle button with `aria-pressed` state and visible focus indicator | `REQ-012`, `QAR-004` |
| `UX-LAYOUT-003` | Contained Data Table & Virtualized List | Scrollable horizontal table wrapper (`overflow-x: auto`) inside card boundary; rows virtualized beyond 50 items; sticky header row on tall lists | Page never scrolls horizontally; tables scroll solely within their card wrapper on phone/tablet (`ux-spec.md` §14) | Semantic HTML `table` / ARIA grid headers, keyboard-focusable clickable rows (`Enter` opens), tabular numerals | `REQ-012`, `REQ-013`, `QAR-004` |
| `UX-LAYOUT-004` | Two-Column Detail Split | Primary workspace (`minmax(0, 2fr)`) paired with contextual right summary rail (`minmax(300px, 1fr)`) | Stacks vertically into single column below `1024px` (main workspace first, contextual rail below) | Logical DOM reading order matches visual top-to-bottom stack | `REQ-004`, `REQ-007`, `QAR-004` |

## Information Architecture And Shared Experience

Navigation and role-based entry points ensure every persona lands directly on their primary governance workflow (`ux-spec.md` §2, `FR-090`) with deep-linkable URLs to engagements, checklist controls, and register items.

| Experience ID | Actors / Scope | Navigation Or Shared Interaction | Visible Objects / Status Language | Accessibility / Localization Rule | Governing REQ / FLOW IDs |
|---|---|---|---|---|---|
| `UX-IA-001` | Executive, Account Manager, DM, PMO Admin, PM | **Role-Filtered Primary Navigation & Landing**: Exec & Account Manager land on `Executive summary`; DM lands on `Executive summary` (defaulted to own book, with `"All"` toggle if Exec scope held) plus `My work`, `Approvals` (with pending count badge), and `Engagements`; PM lands on `My work`; PMO Admin sees all nav items including `Data import` (hidden when disabled) and `Settings` | Primary nav items (`Executive summary`, `My work`, `Approvals`, `Engagements`, `Audit trail`, `Data import`, `Settings`); active route indicator; pending count badge; PMO "View as" impersonation banner when active | Landmark `nav` with `aria-label="Primary"`; `aria-current="page"`; English labels (`NFR-004`) | `REQ-001`, `REQ-012`, `REQ-013`, `REQ-014`, `REQ-017`; `FLOW-001`, `FLOW-011`, `FLOW-012` |
| `UX-IA-002` | All authorized roles | **Breadcrumb & Deep-Link Drill-Down**: Consistent path `Executive summary / {Group value} / {Engagement code}` and direct hash/route deep links to `/engagements/{code}/checklist/{slot}#{controlId}` and `/engagements/{code}/register#{itemCode}` | Clicking any Red/Amber reason link navigates directly to the target tab/phase/item and scrolls + highlights the source record | Breadcrumb `nav` with `aria-label="Breadcrumb"`; focused target receives visible highlight ring | `REQ-004`, `REQ-007`, `REQ-010`, `REQ-012`; `FLOW-003`, `FLOW-006`, `FLOW-011` |
| `UX-IA-003` | All authorized roles | **Data-Freshness, Locale & Currency Formatting**: Persistent header timestamp (`Updated HH:MM by {user}`, plus `Workbook saved {time}` during migration) and browser-locale number/date formatting with explicit per-currency totals (never FX-converted) | Freshness chip in top utility bar; per-currency totals (e.g., `$15M · ₹20M · C$2.1M`); calendar dates displayed without timezone shift (`NFR-003`) | `time` elements and explicit currency codes/symbols (`NFR-004`) | `REQ-012`, `REQ-018`; `NFR-003`, `NFR-004` |
| `UX-IA-004` | All authorized roles | **Shared Feedback & Loading States**: Loading skeletons on KPI bands and tables (never blank screens); empty states with next actionable step; success/error toasts with cause and fix; read-only scope banner when user lacks edit rights | Skeleton shimmer blocks, dismissible status toasts (`role="status"` / `role="alert"`), and persistent read-only / impersonation callout strips | Live regions (`aria-live="polite"` for toasts, `aria-live="assertive"` for blocking errors) | `REQ-001`, `REQ-004`, `REQ-018`; `FLOW-003` |

## Component And Layout Primitive Catalog

Reusable UI primitives below establish the canonical visual and behavioral contract implemented via Fluent UI v9 components and custom accessible primitives in downstream builds.

| Primitive / Component ID | Type | Required Structure / Tokens | Usage And State Rules | Accessibility Rule | Shared Implementation Mapping |
|---|---|---|---|---|---|
| `UX-COMP-001` | component | **RAG Status Badge & Dimension Indicator**: Shape (`●` Green, `▲` Amber, `◆` Red) + label (`Green`/`Amber`/`Red`) + `--dgp-status-*` tokens | Used everywhere RAG or dimension severity appears; supports `sm` (table cell / mini counter) and `lg` (engagement header with computed-value sublabel when overridden) | Shape + text + color always rendered together; never color alone (`QAR-004`) | Custom `RagBadge` wrapping Fluent UI badge tokens |
| `UX-COMP-002` | component | **Interactive KPI Filter Tile & Chip Bar**: Metric title, `--dgp-num-tabular` primary count, subtext, pressed border (`--dgp-accent-primary`) | Clicking toggles filter on grouped table and inserts a removable filter chip above the table; zero SOW-end KPI tiles permitted (`FR-053`) | Native `button` with `aria-pressed="true|false"`, clear accessible label, and chip remove button | Custom `KpiFilterTile` + Fluent UI `Tag` |
| `UX-COMP-003` | component | **Segmented Toggle & Filter Chips**: `--dgp-bg-surface-alt` track, active white/dark pill with `--dgp-shadow-sm` | Used for `Data | Digital | Combined` service-line toggle, grouping selector (`Customer | DM | BDL | Engagement type | Service line`), and checklist `Yes | No | N/A | Later` buttons; hides `N/A` on ineligible critical controls | `role="radiogroup"` or `role="group"` with `aria-pressed`, full Left/Right arrow or Tab keyboard support, >=32 px height | Fluent UI `TabList` / `ToggleButton` group |
| `UX-COMP-004` | component | **Stacked R/A/G Health Bar**: Horizontal segmented bar with `--dgp-status-red/amber/green-fg` fills and inline numeric counts | Used in grouped summary table Health column; zero-count segments omitted | Includes screen-reader `aria-label` summarizing exact Red, Amber, and Green counts | Custom `HealthStackedBar` |
| `UX-COMP-005` | component | **Lifecycle Stepper**: Ordered horizontal/wrapping step strip rendering only applicable phase/stage slots (`Phase 0–6` or `Stage 1–3`) with status badge and date/review subline | Non-applicable slots omitted (`FR-021`); shows `Locked`, `Not started`, `In progress`, `Submitted`, `Changes required`, `Approved`, `Not assessed` (imported), and derived `At Risk` | Semantic `ol` navigation list with `aria-current="step"` on viewed phase | Custom `LifecycleStepper` |
| `UX-COMP-006` | component | **Accessible Modal Dialog & Inline Drawer**: `--dgp-bg-surface`, `--dgp-radius-lg`, `--dgp-shadow-md`, header + body + validation summary + footer actions | Used for CR, Register item, Override, Reopen, Close engagement, and Change engagement type modals; inline expandable body for checklist control deviations | Focus trapped on open, `Escape` closes, error summary linked to fields at top of form (`ux-spec.md` §10) | Fluent UI `Dialog` + custom `InlineControlPanel` |
| `UX-COMP-007` | shell-region | **Global Top Shell & Utility Bar**: Sticky `56px` bar using `--dgp-bg-surface`, `--dgp-border-subtle`, `--dgp-shadow-sm` | Hosts product title, role-scoped primary nav, data-freshness text, notification bell (`unread` count badge), theme switcher (light/dark), and user role menu | `Skip to main content` link as first focusable control; responsive hamburger drawer with `aria-expanded` below `768px` | `AppShell` matching `global-shell.html` |

## Approved Design Evidence Adoption

No external static design mockups or Figma files were supplied in Project Intake; `ux-spec.md` (alongside `constitution.md` Principle VII) is the sole binding design authority for shared tokens, layout, and shell structure.

| Evidence ID / Locator | Authority Level | Shared Elements Adopted | Exclusions / Allowed Deviation | Supersession Trigger |
|---|---|---|---|---|
| `stages/00-project-intake/sources/uploads/documents/ux-spec.md` (§1, §2, §13, §14) | required-parity | Slate/steel-blue light & dark palette, G/A/R shape+word+color badges, grotesque/sans/mono typography, tabular numerals, sticky top bar, role-based nav, breadcrumbs, skeleton/empty/toast states, and WCAG 2.1 AA responsive rules | Downstream feature-screen layouts (§3–§12) are deferred to `03.02` / `03.03` screen planning | Updated `ux-spec.md` revision approved by Product / UX Lead |

## Shared Shell Contract

The shared application shell (`global-shell.html`) defines the persistent outer chrome, role-aware navigation structure, data-freshness header indicator, notification bell trigger, theme switcher, user role menu, and neutral main content canvas shared across all routes. Feature-specific panels, KPI tiles, and forms render strictly inside the neutral `main` region in downstream activities.

| Shell Region ID | Purpose / Placement | Required Controls / States | Responsive Behavior | Accessibility / Keyboard Behavior | Allowed Deviation | Governing IDs |
|---|---|---|---|---|---|---|
| `UX-SHELL-001` | **Skip Link & Optional Support/Environment Banner**: Topmost DOM focus anchor and conditional PMO "View as" impersonation strip (`FR-005`) | "Skip to main content" link (visible on focus); impersonation banner hidden by default unless PMO Admin "View as" is active | Full-width banner wraps text cleanly at `>=360px` | First Tab stop moves directly to `#main-content` | Impersonation strip omitted in standard user sessions | `REQ-001`, `QAR-004` |
| `UX-SHELL-002` | **Sticky Top Header & Primary Navigation**: Fixed `56px` top bar (`--dgp-bg-surface`, `--dgp-shadow-sm`) | Product identity (`Delivery Governance`), role-filtered nav links (`Executive summary`, `My work`, `Approvals` with count badge, `Engagements`, `Audit trail`, `Data import`, `Settings`), mobile menu toggle | Desktop (`>=768px`) renders inline nav bar; below `768px` collapses nav into toggleable drawer (`aria-expanded`); Teams embed mode preserves compact single-bar chrome | `header` + `nav` (`aria-label="Primary"`), `aria-current="page"`, minimum `32px` hit targets, `Escape` closes open menus | Role-restricted links hidden when user lacks role; `Data import` hidden when disabled (`FR-103`) | `REQ-001`, `REQ-012`, `REQ-013`, `REQ-014`, `REQ-017`, `QAR-004`, `NFR-005` |
| `UX-SHELL-003` | **Header Utility Cluster**: Right-aligned status and user controls inside top bar | Data-freshness indicator (`Updated HH:MM`), notification bell button (`aria-expanded`, unread badge, popover panel), light/dark theme toggle, user profile/roles menu (`Sign out`) | On phone (below `768px`), freshness text moves to a compact sub-strip or collapses label to icon/time while staying visible | All controls reachable via `Tab`, popovers close on `Escape` or outside click | Migration workbook timestamp omitted after workbook retirement (`FR-103`) | `REQ-012`, `REQ-016`, `QAR-004` |
| `UX-SHELL-004` | **Breadcrumb Strip & Neutral Main Canvas**: Centered `max-width: 1440px` workspace beneath header | Optional breadcrumb bar (`nav` `aria-label="Breadcrumb"`) + `main#main-content` (`tabindex="-1"`) neutral workspace container | `24px` horizontal padding desktop, `16px` tablet/phone; zero horizontal page overflow | Focus target for skip-to-content link; routes render `h1` inside `main` | Breadcrumb omitted on top-level landing pages (`Executive summary`, `My work`) | `REQ-012`, `QAR-004` |

`global-shell.html` demonstrates these shared regions (`UX-SHELL-001` through `UX-SHELL-004`), light/dark semantic tokens, responsive mobile drawer transformation (`768px` and `360px` viewports), accessibility semantics, and minimal global interactions (theme toggle, mobile nav drawer, notification popover, and user menu). Its main content canvas remains neutral and does not invent feature or operational state.

## UI Contract Continuity

Downstream screen planning (`03.02`), interactive HTML mock generation (`03.03`), Solution Blueprint (`02.05`), and React/Fluent UI implementation must consume the canonical `DESIGN.md` and `global-shell.html` identities listed below.

| Contract Area | Canonical DESIGN / Shell IDs | Required Downstream Use | Allowed Local Deviation / Approval |
|---|---|---|---|
| Design tokens | `--dgp-*` Color, Typography, Spacing, Radius, and Elevation tokens | All downstream feature views and Fluent UI theme overrides must reference these exact semantic tokens and light/dark variables | None for RAG status hues or typography families without UX Lead approval |
| Shell regions | `UX-SHELL-001`, `UX-SHELL-002`, `UX-SHELL-003`, `UX-SHELL-004`; `global-shell.html` | Downstream HTML prototypes and SPA shell routes must preserve the sticky header, role-aware nav, freshness indicator, utility cluster, and skip-link structure | Compact iframe padding allowed in Microsoft Teams tab context (`NFR-005`) |
| Layout primitives | `UX-LAYOUT-001`, `UX-LAYOUT-002`, `UX-LAYOUT-003`, `UX-LAYOUT-004` | Feature views must compose using the app shell frame, responsive KPI band, contained scrollable/virtualized tables, and two-column detail split | Route-specific column widths within `UX-LAYOUT-003` allowed per `ux-spec.md` |
| Component patterns | `UX-COMP-001`, `UX-COMP-002`, `UX-COMP-003`, `UX-COMP-004`, `UX-COMP-005`, `UX-COMP-006`, `UX-COMP-007` | Downstream prototypes and React components must reuse these shared primitives rather than inventing bespoke badges, steppers, or modals | Route-specific modal fields per `ux-spec.md` §10 |
| Status and feedback language | `UX-IA-003`, `UX-IA-004`, `UX-COMP-001` | Every Red/Amber/Green indicator must render shape (`●` / `▲` / `◆`) + word + color; loading skeletons, empty states, and `aria-live` toasts must follow shared patterns | None — mandatory for WCAG 2.1 AA (`QAR-004`) |
| Responsive behavior | `UX-LAYOUT-001`, `UX-LAYOUT-002`, `UX-LAYOUT-003`, `UX-LAYOUT-004`, `UX-SHELL-002` | All views must work at `>=1440px` desktop and `>=768px` tablet, and remain read-only usable at `>=360px` phone width with zero horizontal page scroll | Editing forms may display read-only guidance banner on narrow phones |

## Open Items

All shared design-system tokens, layout primitives, component rules, and global shell contracts are settled from `ux-spec.md`, `constitution.md`, and `requirements-and-flow.md`. No shared UX design-system open items remain.

| Open ID | Unresolved Matter | Why It Belongs Here | Resolution Path | Closure Evidence | Approval Authority | Blocking Effect | Status |
|---|---|---|---|---|---|---|---|
None.
