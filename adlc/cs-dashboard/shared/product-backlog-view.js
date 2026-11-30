(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.CodeStudioProductBacklogView = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  const TERMINAL_STATUSES = new Set(['done', 'retired', 'rejected']);
  const DEFAULT_DELIVERY_SEQUENCE = ['03.06'];
  const SPIKE_SEQUENCE = ['03.06'];

  function buildLifecycleIndex(backlog, methodology, workspaces) {
    const backlogItems = Array.isArray(backlog?.items) ? backlog.items : [];
    const backlogIds = new Set(backlogItems.map((item) => item?.id).filter(Boolean));
    const entries = new Map(backlogItems.map((item) => [item.id, []]));

    for (const stage of methodology?.stages ?? []) {
      const workspace = workspaces?.[stage.id];
      for (const activity of workspace?.activities ?? []) {
        if (!activity.hasPresentEvidence) continue;
        const definition = [...(stage.activities ?? []), ...(stage.activityTemplates ?? [])].find(
          (candidate) => candidate.id === activity.id,
        );
        for (const scopeId of stringList(activity.scopeIds)) {
          if (!backlogIds.has(scopeId)) continue;
          entries.get(scopeId).push({
            activityId: activity.displayId || definition?.displayId || activity.id,
            activityKey: activity.id,
            activityName: activity.name,
            stageId: stage.id,
            stageName: stage.name,
            status: activity.status,
            scopeId,
            artifactRefs: unique([
              ...(activity.artifacts ?? [])
                .filter((artifact) => artifact.status === 'present')
                .map((artifact) => artifact.path),
              ...(activity.handoffs ?? []).map((record) => record.path),
              ...(activity.worklogs ?? []).map((record) => record.path),
              ...(activity.traceabilities ?? []).map((record) => record.path),
            ]),
          });
        }
      }
    }

    const items = backlogItems.map((item) => {
      const activities = (entries.get(item.id) ?? []).sort(compareEvidence);
      return {
        id: item.id,
        activities,
        summary: {
          evidenced: activities.length,
          approved: activities.filter((activity) => activity.status === 'approved').length,
          attention: activities.filter((activity) => activity.status !== 'approved').length,
        },
      };
    });

    return {
      schemaVersion: '1.0.0',
      authority: 'derived-lifecycle-evidence',
      sourceBacklogPath: 'stages/develop/product-backlog/product-backlog.json',
      items,
      summary: {
        backlogItems: items.length,
        itemsWithEvidence: items.filter((item) => item.summary.evidenced > 0).length,
        activityEvidenceLinks: items.reduce((total, item) => total + item.summary.evidenced, 0),
        approvedActivityLinks: items.reduce((total, item) => total + item.summary.approved, 0),
      },
    };
  }

  function build(backlog, _legacySlices, lifecycleIndex, screenMocks) {
    const source = backlog && typeof backlog === 'object' ? backlog : {};
    const product = source.product && typeof source.product === 'object' ? source.product : {};
    const inputItems = Array.isArray(source.items) ? source.items : [];
    const mocks = Array.isArray(screenMocks) ? screenMocks : [];
    const ids = new Set(inputItems.map((item) => item.id));
    const byId = new Map(inputItems.map((item) => [item.id, item]));
    const lifecycleById = new Map((lifecycleIndex?.items ?? []).map((item) => [item.id, item]));
    const items = inputItems
      .filter((item) => item && typeof item.id === 'string' && typeof item.title === 'string')
      .map((item, index) => {
        const lifecycle = lifecycleById.get(item.id) ?? {
          activities: [],
          implementationStatus: 'not-started',
          summary: { evidenced: 0, approved: 0, attention: 0 },
        };
        const linkedMockIds = mocks
          .filter((mock) =>
            [...stringList(mock.epicRefs), ...stringList(mock.featureRefs), ...stringList(mock.backlogItemRefs)]
              .some((reference) => equal(reference, item.id)),
          )
          .map((mock) => mock.mockId)
          .filter(Boolean);
        return {
          id: item.id,
          parentId: item.parentId || null,
          level: hierarchyLevel(item, byId),
          workType: item.workType || 'item',
          title: item.title,
          outcome: item.outcome || '',
          status: item.status || 'candidate',
          implementationStatus: lifecycle.implementationStatus || 'not-started',
          order: index + 1,
          dependencies: stringList(item.dependencies),
          requirementRefs: stringList(item.requirementRefs),
          acceptanceReferenceCount: stringList(item.acceptanceRefs).length,
          linkedMockIds,
          lifecycle,
          nextAction: nextActionFor(item, byId, lifecycleById),
        };
      });
    const dependencySatisfied = new Set(items.filter((item) => TERMINAL_STATUSES.has(String(item.status).toLowerCase()) || item.implementationStatus === 'verified').map((item) => item.id));
    return {
      status: inputItems.length > 0 ? 'materialized' : 'not-created',
      product: {
        key: product.key || 'product',
        name: product.name || 'Product Backlog',
        deliveryContext: product.deliveryContext || 'not-declared',
        accountableOwner: product.accountableOwner || 'not-declared',
        productGoal: product.productGoal || null,
      },
      summary: {
        total: items.length,
        epics: items.filter((item) => item.workType === 'epic').length,
        features: items.filter((item) => item.workType === 'feature').length,
        actionable: items.filter((item) => !['epic', 'feature'].includes(item.workType)).length,
        ready: items.filter((item) => item.status === 'ready').length,
        blocked: items.filter((item) =>
          item.dependencies.some((dependency) => ids.has(dependency) && !dependencySatisfied.has(dependency)),
        ).length,
        linkedMocks: new Set(items.flatMap((item) => item.linkedMockIds)).size,
        itemsWithLifecycleEvidence: items.filter((item) => item.lifecycle.summary.evidenced > 0)
          .length,
        implementationVerified: items.filter((item) => item.implementationStatus === 'verified').length,
        approvedLifecycleActivities: items.reduce(
          (total, item) => total + item.lifecycle.summary.approved,
          0,
        ),
      },
      lifecycleIndex: lifecycleIndex ?? null,
      items,
    };
  }

  function hierarchyLevel(item, byId) {
    let level = 0;
    let parentId = item.parentId;
    const visited = new Set([item.id]);
    while (parentId && !visited.has(parentId) && level < 8) {
      const parent = byId.get(parentId);
      if (!parent) break;
      visited.add(parentId);
      level += 1;
      parentId = parent.parentId;
    }
    return level;
  }

  function nextActionFor(item, byId, lifecycleById) {
    const action = baseNextAction(item, byId, lifecycleById, new Set());
    return action.scopeId && action.scopeId !== item.id
      ? { ...action, kind: 'resolve-dependency', instruction: action.instruction + ' before advancing ' + item.id }
      : action;
  }

  function baseNextAction(item, byId, lifecycleById, visited) {
    const status = String(item.status || 'candidate').toLowerCase();
    if (TERMINAL_STATUSES.has(status)) return { kind: 'complete', instruction: 'No action - ' + item.id + ' is ' + status + '.', href: null, scopeId: item.id };
    if (visited.has(item.id)) return { kind: 'resolve-dependency', instruction: 'Resolve the dependency cycle for ' + item.id, href: './insight-workspace.html?insight=product-backlog', scopeId: item.id };
    visited.add(item.id);
    const unresolved = stringList(item.dependencies).map((id) => byId.get(id)).filter((dependency) => dependency && !TERMINAL_STATUSES.has(String(dependency.status || 'candidate').toLowerCase()) && lifecycleById.get(dependency.id)?.implementationStatus !== 'verified');
    if (unresolved.length > 0) return baseNextAction(unresolved[0], byId, lifecycleById, visited);
    if (status === 'ready') return activityAction('run', '03.06', 'Implement Backlog Item', '03-develop', item.id);
    if (status === 'in-progress') {
      const evidence = new Set((lifecycleById.get(item.id)?.activities ?? []).map((entry) => entry.activityId));
      if (!evidence.has('03.06')) return activityAction('resume', '03.06', 'Implement Backlog Item', '03-develop', item.id);
      if (!evidence.has('05.02')) return activityAction('run', '05.02', 'Test Case Planning', '05-test', item.id);
      if (!evidence.has('05.04')) return activityAction('run', '05.04', 'Implement Test Automation', '05-test', item.id);
      if (!evidence.has('05.05')) return activityAction('run', '05.05', 'Execute Tests', '05-test', item.id);
      return activityAction(evidence.has('05.07') ? 'resume' : 'run', '05.07', 'Test Exit And Product Acceptance', '05-test', item.id);
    }
    return activityAction(status === 'refining' ? 'resume' : 'run', '03.01', 'Product Backlog Management', '03-develop', item.id);
  }

  function readyAction(item) { return activityAction('run', '03.06', 'Implement Backlog Item', '03-develop', item.id); }
  function activityAction(kind, activityId, name, stageId, scopeId) { return { kind, instruction: (kind === 'resume' ? 'Resume ' : 'Run ') + activityId + ' ' + name + ' for ' + scopeId, href: './stage-workspace.html?stage=' + stageId, scopeId }; }

  function activityFor(activityId) {
    const definitions = { '03.06': { name: 'Implement Backlog Item', stageId: '03-develop' }, '05.02': { name: 'Test Case Planning', stageId: '05-test' }, '05.04': { name: 'Implement Test Automation', stageId: '05-test' }, '05.05': { name: 'Execute Tests', stageId: '05-test' }, '05.07': { name: 'Test Exit And Product Acceptance', stageId: '05-test' } };
    return definitions[activityId];
  }

  function compareEvidence(left, right) {
    return (
      String(left.activityId).localeCompare(String(right.activityId), undefined, { numeric: true }) ||
      String(left.activityKey).localeCompare(String(right.activityKey))
    );
  }

  function unique(values) {
    return [...new Set(values.filter((value) => typeof value === 'string' && value.length > 0))];
  }

  function stringList(value) {
    return Array.isArray(value) ? value.filter((item) => typeof item === 'string') : [];
  }

  function equal(left, right) {
    return String(left).toLowerCase() === String(right).toLowerCase();
  }

  return { build, buildLifecycleIndex };
});
