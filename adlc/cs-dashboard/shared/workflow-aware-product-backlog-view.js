const base = require('./product-backlog-view.js');

function build(backlog, slices, lifecycleById, screenMocks = [], workflowExecution = null) {
  const view = base.build(backlog, slices, lifecycleById, screenMocks);
  const correctedItems = view.items.map((item) => {
    const effectiveItem = completedScopedWorkflowItem(item, workflowExecution);
    if (effectiveItem.status === 'done') return effectiveItem;
    const workflowAction = activeScopedWorkflowAction(effectiveItem, workflowExecution);
    if (workflowAction) return { ...effectiveItem, nextAction: workflowAction };
    return String(effectiveItem.workType).toLowerCase() === 'spike' &&
      String(effectiveItem.status).toLowerCase() === 'ready'
      ? { ...effectiveItem, nextAction: spikeAction(effectiveItem, workflowExecution) }
      : effectiveItem;
  });
  const itemsById = new Map(correctedItems.map((item) => [item.id, item]));
  const planProjectComplete = workflowExecution?.instances?.some(
    (instance) => instance.workflowId === 'plan-project' && instance.status === 'complete',
  );
  return {
    ...view,
    summary: summarizeEffectiveItems(view.summary, correctedItems),
    items: correctedItems.map((item) => {
      const resolved = resolveWorkflowAwareAction(item, itemsById, planProjectComplete, new Set());
      if (!resolved) return item;
      return resolved.sourceId === item.id
        ? { ...item, nextAction: resolved.action }
        : inheritedAction(item, resolved.action);
    }),
  };
}

function completedScopedWorkflowItem(item, workflowExecution) {
  const workflow = workflowExecution?.instances?.find(
    (instance) =>
      instance.status === 'complete' &&
      instance.scope?.id === item.id &&
      instance.completionOutcome?.target === 'workflow-scope' &&
      instance.completionOutcome?.backlogStatus === 'done',
  );
  if (!workflow || String(item.status).toLowerCase() === 'done') return item;
  return {
    ...item,
    recordedStatus: item.status,
    status: 'done',
    nextAction: {
      kind: 'complete',
      instruction: 'No action - ' + item.id + ' is done through completed ' + workflow.title + '.',
      href: null,
      scopeId: item.id,
    },
  };
}

function summarizeEffectiveItems(summary, items) {
  const ids = new Set(items.map((item) => item.id));
  const completed = new Set(
    items
      .filter((item) => ['done', 'retired', 'rejected'].includes(String(item.status).toLowerCase()) || item.implementationStatus === 'verified')
      .map((item) => item.id),
  );
  return {
    ...summary,
    ready: items.filter((item) => String(item.status).toLowerCase() === 'ready').length,
    blocked: items.filter((item) =>
      (item.dependencies || []).some(
        (dependency) => ids.has(dependency) && !completed.has(dependency),
      ),
    ).length,
  };
}

function activeScopedWorkflowAction(item, workflowExecution) {
  const workflow = workflowExecution?.instances?.find(
    (instance) =>
      ['in-progress', 'blocked'].includes(instance.status) &&
      instance.scope?.id === item.id &&
      instance.nextAction,
  );
  if (!workflow?.nextAction) return null;
  return {
    kind: workflow.nextAction.actionKind === 'resume' ? 'resume' : 'run',
    instruction: workflow.nextAction.instruction,
    href: workflow.nextAction.workspaceHref,
    scopeId: workflow.scope.id,
  };
}

function inheritedAction(item, action) {
  return {
    ...item,
    nextAction: {
      kind: 'resolve-dependency',
      instruction: action.instruction + ' before advancing ' + item.id,
      href: action.href,
      scopeId: action.scopeId,
    },
  };
}

function resolveWorkflowAwareAction(item, itemsById, planProjectComplete, visited) {
  if (visited.has(item.id)) return null;
  if (['done', 'retired', 'rejected'].includes(String(item.status).toLowerCase())) {
    return { sourceId: item.id, action: item.nextAction };
  }
  const nextVisited = new Set(visited).add(item.id);
  for (const dependencyId of item.dependencies || []) {
    const dependency = itemsById.get(dependencyId);
    if (!dependency || ['done', 'retired', 'rejected'].includes(String(dependency.status).toLowerCase()) || dependency.implementationStatus === 'verified')
      continue;
    const dependencyResolution = resolveWorkflowAwareAction(
      dependency,
      itemsById,
      planProjectComplete,
      nextVisited,
    );
    if (dependencyResolution) return dependencyResolution;
  }
  if (
    planProjectComplete &&
    ['epic', 'feature'].includes(String(item.workType).toLowerCase()) &&
    String(item.nextAction?.instruction).includes('03.01 Product Backlog Management')
  ) {
    const children = [...itemsById.values()]
      .filter((candidate) => candidate.parentId === item.id)
      .sort((left, right) => Number(left.order) - Number(right.order));
    for (const child of children) {
      const childResolution = resolveWorkflowAwareAction(
        child,
        itemsById,
        planProjectComplete,
        nextVisited,
      );
      if (childResolution) return childResolution;
    }
  }
  return { sourceId: item.id, action: item.nextAction };
}

function spikeAction(item, workflowExecution) {
  const design = workflowExecution?.instances?.find(
    (instance) =>
      instance.workflowId === 'design-solution' && instance.status !== 'available',
  );
  if (design?.status === 'complete') {
    return {
      kind: 'complete',
      instruction:
        'No action - ' + item.id + ' was resolved by the completed Design Solution workflow.',
      href: null,
      scopeId: item.id,
    };
  }
  if (design && ['in-progress', 'blocked'].includes(design.status) && design.nextAction) {
    return {
      kind: design.nextAction.actionKind === 'resume' ? 'resume' : 'run',
      instruction: design.nextAction.instruction + ' to advance ' + item.id,
      href: design.nextAction.workspaceHref,
      scopeId: design.scope?.id || item.id,
    };
  }
  return {
    kind: 'start-workflow',
    instruction: 'Start Design Solution to resolve ' + item.id,
    href: './workflow-dashboard.html#workflow-start',
    workflowId: 'design-solution',
    scopeId: item.id,
  };
}

module.exports = { ...base, build };
