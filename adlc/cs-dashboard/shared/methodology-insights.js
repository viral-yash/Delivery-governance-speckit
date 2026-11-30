(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.CS_METHODOLOGY_INSIGHTS = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function build(input) {
    const catalog = input.methodology?.insights;
    if (!catalog) return null;
    const openItemCount = input.openItemsRegister?.summary?.open ?? 0;
    const unavailableInsights = new Set(['kpis', 'security-posture', 'project-artifacts']);
    const definitionsById = new Map(catalog.definitions.map((definition) => [definition.id, definition]));
    const orderedDefinitions = [
      ...(catalog.cardOrder ?? []).map((id) => definitionsById.get(id)).filter(Boolean),
      ...catalog.definitions.filter((definition) => !(catalog.cardOrder ?? []).includes(definition.id)),
    ];
    const phaseRailInsight = {
      id: 'phase-rail',
      title: 'SAA Phase Rail',
      question: 'Where is the project in the lifecycle and which phase is ready next?',
      description:
        'Open the original lifecycle phase rail with evidence-backed stage readiness and delivery measures.',
      category: 'Lifecycle',
      href: './insight-workspace.html?insight=phase-rail',
      status: 'available',
      statusLabel: 'Evidence-backed view',
    };
    return {
      schemaVersion: 1,
      projectionKind: 'project-methodology-insights',
      prompt: catalog.prompt,
      methodology: {
        key: input.methodology.methodology.key,
        version: input.methodology.methodology.version,
      },
      project: input.project,
      governance: catalog.governance,
      insights: [
        phaseRailInsight,
        ...orderedDefinitions.map((definition) => {
          const posture =
            definition.id === 'test-defect-posture' ? input.testDefectPosture : undefined;
          const unavailable = unavailableInsights.has(definition.id) || definition.disabled === true;
          const needsAttention =
            (definition.id === 'open-items-register' && openItemCount > 0) ||
            posture?.summary?.status === 'needs-attention';
          return {
            id: definition.id,
            title: definition.title,
            question: definition.question,
            description: definition.description,
            category: definition.category,
            projectionKind: definition.projectionKind,
            href: unavailable ? null : routeFor(definition.projectionKind),
            disabled: unavailable,
            scope: { kind: definition.defaultScopeKind },
            sourceArtifactKeys: definition.sourceArtifactKeys,
            governanceOwner: definition.governanceOwner,
            status: unavailable ? 'unavailable' : needsAttention ? 'needs-attention' : 'available',
            statusLabel: unavailable
              ? 'Not currently available'
              : needsAttention
                ? definition.id === 'test-defect-posture'
                  ? posture.summary.openDefectCount +
                    ' open defect' +
                    (posture.summary.openDefectCount === 1 ? '' : 's') +
                    ' · ' +
                    posture.summary.validationCount +
                    ' validation observations'
                  : openItemCount + ' open item' + (openItemCount === 1 ? '' : 's')
                : definition.id === 'test-defect-posture' && posture
                  ? posture.summary.validationCount +
                    ' validations · ' +
                    posture.summary.defectCount +
                    ' defects'
                  : 'Evidence-backed view',
            ...(posture ? { projection: posture } : {}),
            ...(definition.id === 'open-items-register' && input.openItemsRegister
              ? { projection: input.openItemsRegister }
              : {}),
          };
        }),
      ],
    };
  }

  function routeFor(projectionKind) {
    if (projectionKind === 'product-backlog') {
      return './insight-workspace.html?insight=product-backlog';
    }
    if (projectionKind === 'screen-mock-generation') {
      return './insight-workspace.html?insight=screen-mock-generation';
    }
    if (projectionKind === 'develop-execution-workload') {
      return './insight-workspace.html?insight=develop-execution-workload';
    }
    if (projectionKind === 'open-items-register') {
      return './insight-workspace.html?insight=open-items-register';
    }
    if (projectionKind === 'project-artifacts' || projectionKind === 'approvals') {
      return './stage-workspace.html?stage=09-govern';
    }
    if (projectionKind === 'architecture-decisions') {
      return './insight-workspace.html?insight=architecture-decisions';
    }
    if (projectionKind === 'qa-decisions') {
      return './insight-workspace.html?insight=qa-decisions';
    }
    if (projectionKind === 'test-defect-posture') {
      return './insight-workspace.html?insight=test-defect-posture';
    }
    if (projectionKind === 'security-posture') {
      return './stage-workspace.html?stage=09-govern';
    }
    return null;
  }

  return { build };
});
