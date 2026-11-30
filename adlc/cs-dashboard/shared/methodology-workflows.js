(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.CS_METHODOLOGY_WORKFLOWS = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';
  function build(input) {
    const catalog = input.methodology?.workflows;
    if (!catalog) return null;
    const activations = input.activations?.activations || [];
    const definitionsById = new Map(catalog.definitions.map((definition) => [definition.id, definition]));
    const orderedDefinitions = [
      ...(catalog.cardOrder ?? []).map((id) => definitionsById.get(id)).filter(Boolean),
      ...catalog.definitions.filter((definition) => !(catalog.cardOrder ?? []).includes(definition.id)),
    ];
    return {
      schemaVersion: 1,
      instanceKind: 'project-methodology-workflows',
      prompt: catalog.prompt,
      defaultWorkflowId: catalog.defaultWorkflowId,
      methodology: {
        key: input.methodology.methodology.key,
        version: input.methodology.methodology.version,
      },
      project: input.project,
      instances: orderedDefinitions.flatMap((definition) => [
        instanceFor(definition, catalog.defaultWorkflowId, input),
        ...activations
          .filter((item) => item.workflowId === definition.id && item.status === 'active')
          .map((activation) =>
            instanceFor(
              definition,
              catalog.defaultWorkflowId,
              input,
              activation,
              hasLaterActivation(activation, activations),
            ),
          ),
      ]),
    };
  }
  function instanceFor(
    definition,
    defaultWorkflowId,
    input,
    activation,
    historicallyComplete = false,
  ) {
    const steps = [...definition.steps].sort((a, b) => a.sequence - b.sequence);
    const required = steps.filter((step) => step.required);
    // Available workflows are definitions, not inferred executions. Shared activity
    // evidence can advance an explicitly activated, scope-bound workflow instance,
    // but it must never make an unstarted workflow appear partially complete.
    const completed = new Set(
      activation
        ? historicallyComplete
          ? required.map((step) => step.id)
          : required
            .filter((step) => stateFor(step, input, activation)?.status === 'approved')
            .map((step) => step.id)
        : [],
    );
    const current = required.find(
      (step) => !completed.has(step.id) && (step.dependsOn || []).every((id) => completed.has(id)),
    );
    const state = current ? stateFor(current, input, activation) : null;
    const scopeKind = activation?.scope?.kind || current?.scopeKind || definition.defaultScopeKind;
    const scopeId =
      activation?.scope?.id ||
      (['project', 'product'].includes(scopeKind) ? input.project.key : null);
    const blocked = state?.status === 'blocked' && state?.hasPresentEvidence === true;
    const status = !activation
      ? 'available'
      : completed.size === required.length
        ? 'complete'
        : blocked
          ? 'blocked'
          : 'in-progress';
    const completedRequiredFulfillmentModes = activation
      ? required
          .filter((step) => completed.has(step.id))
          .map((step) => fulfillmentFor(step, stateFor(step, input, activation), input, activation))
      : [];
    const fulfillmentMode = fulfillmentModeFor(completedRequiredFulfillmentModes);
    return {
      instanceId:
        activation?.activationId || input.project.key + ':' + definition.id + ':available',
      workflowId: definition.id,
      title: definition.title,
      description: definition.description,
      category: definition.category,
      default: definition.id === defaultWorkflowId,
      disabled: definition.disabled === true,
      ...(definition.recommendedNextWorkflowId
        ? { recommendedNextWorkflowId: definition.recommendedNextWorkflowId }
        : {}),
      ...(definition.completionOutcome ? { completionOutcome: definition.completionOutcome } : {}),
      status,
      ...(activation ? { activatedAt: activation.activatedAt } : {}),
      ...(activation?.cycleId ? { cycleId: activation.cycleId } : {}),
      ...(fulfillmentMode ? { fulfillmentMode } : {}),
      scope: { kind: scopeKind, ...(scopeId ? { id: scopeId } : {}) },
      progress: { completedRequiredSteps: completed.size, requiredSteps: required.length },
      steps: steps.map((step) =>
        stepView(step, definition, input, completed, current, blocked, activation),
      ),
      ...(activation && current && state
        ? {
            nextAction: actionFor(
              current,
              state,
              current.scopeKind || scopeKind,
              state.instanceScopeId || scopeId,
            ),
          }
        : {}),
    };
  }
  function stepView(step, definition, input, completed, current, blocked, activation) {
    const state = stateFor(step, input, activation);
    const dependenciesMet = (step.dependsOn || []).every((id) => completed.has(id));
    const kind = step.scopeKind || definition.defaultScopeKind;
    const id =
      activation?.scope?.kind === kind
        ? activation.scope.id
        : ['project', 'product'].includes(kind)
          ? input.project.key
          : null;
    const status = completed.has(step.id)
      ? 'complete'
      : activation && step.id === current?.id
        ? blocked
          ? 'blocked'
          : 'current'
        : !step.required
          ? 'optional'
          : dependenciesMet && activation && state?.status === 'blocked'
            ? 'blocked'
            : 'pending';
    const fulfillmentMode =
      status === 'complete' ? fulfillmentFor(step, state, input, activation) : null;
    return {
      stepId: step.id,
      sequence: step.sequence,
      targetKind: step.targetKind,
      stageId: step.stageId,
      stageName: state?.stageName || state?.name || step.stageId,
      ...(state?.activityId ? { activityId: state.activityId } : {}),
      ...(state?.displayId ? { activityDisplayId: state.displayId } : {}),
      ...(state?.activityName || state?.name
        ? { activityName: state.activityName || state.name }
        : {}),
      required: step.required,
      status,
      ...(fulfillmentMode ? { fulfillmentMode } : {}),
      ...(fulfillmentMode === 'executed'
        ? { operation: state?.latestRun?.operation ?? 'run' }
        : {}),
      scope: {
        kind,
        ...(state?.instanceScopeId || id ? { id: state?.instanceScopeId || id } : {}),
      },
    };
  }
  function stateFor(step, input, activation) {
    const workspace = input.workspaces?.[step.stageId];
    if (!workspace) return null;
    if (step.targetKind === 'stage')
      return {
        stageId: step.stageId,
        stageName: workspace.name,
        name: workspace.name,
        status: workspace.status,
      };
    const activity = workspace.activities?.find((candidate) => candidate.id === step.activityId);
    if (activation?.cycleId && activity) {
      const cycleMetric = input.latestRunMetrics?.get(
        `${activity.displayId}::cycle:${activation.cycleId}`,
      );
      return cycleActivityState(step, workspace, activity, activation.cycleId, cycleMetric);
    }
    if (
      activation &&
      !activation.cycleId &&
      activity &&
      promotedActivityIds(input).includes(activity.displayId)
    ) {
      return {
        stageId: step.stageId,
        stageName: workspace.name,
        activityId: activity.id,
        displayId: activity.displayId,
        activityName: activity.name,
        name: activity.name,
        status: 'approved',
        hasPresentEvidence: true,
      };
    }
    const repeatable = repeatableStateFor(step, input, activation, workspace, activity);
    if (repeatable) return repeatable;
    const scopedActivity = activityStateForWorkflowScope(activity, activation, step);
    return scopedActivity
      ? {
          stageId: step.stageId,
          stageName: workspace.name,
          activityId: activity.id,
          displayId: activity.displayId,
          activityName: activity.name,
          name: activity.name,
          status: scopedActivity.status,
          hasPresentEvidence: scopedActivity.hasPresentEvidence,
          latestRun: scopedActivity.latestRun,
        }
      : null;
  }
  function cycleActivityState(step, workspace, activity, cycleId, metric) {
    if (!metric) {
      return {
        stageId: step.stageId,
        stageName: workspace.name,
        activityId: activity.id,
        displayId: activity.displayId,
        activityName: activity.name,
        name: activity.name,
        status: 'not-started',
        hasPresentEvidence: false,
      };
    }
    const completionState = String(metric.completionState || '').toLowerCase();
    return {
      stageId: step.stageId,
      stageName: workspace.name,
      activityId: activity.id,
      displayId: activity.displayId,
      activityName: activity.name,
      name: activity.name,
      status: completionState === 'completed' ? 'approved' : 'blocked',
      hasPresentEvidence: true,
      latestRun: {
        runId: metric.runId,
        scopeKey: metric.scopeKey ?? null,
        startedAt: metric.startedAt ?? null,
        endedAt: metric.endedAt ?? null,
        completionState,
        operation: metric.operation ?? 'run',
        cycleId,
      },
    };
  }
  function fulfillmentFor(step, state, input, activation) {
    if (activation?.cycleId) return 'executed';
    if (step.targetKind !== 'activity') return 'executed';
    const displayId = state?.displayId;
    return displayId && promotedActivityIds(input).includes(displayId)
      ? 'promoted'
      : 'executed';
  }
  function promotedActivityIds(input) {
    return (
      input.promotionEvidence?.promotedActivityIds ||
      input.promotionEvidence?.currentActivityIds ||
      []
    );
  }
  function hasLaterActivation(activation, activations) {
    const activatedAt = Date.parse(activation.activatedAt);
    return activations.some(
      (candidate) =>
        candidate !== activation &&
        candidate.workflowId === activation.workflowId &&
        sameScope(candidate.scope, activation.scope) &&
        Date.parse(candidate.activatedAt) > activatedAt,
    );
  }
  function fulfillmentModeFor(modes) {
    if (modes.length === 0) return null;
    const values = new Set(modes);
    if (values.size > 1) return 'mixed';
    return values.has('promoted') ? 'promoted' : 'executed';
  }
  function activityStateForWorkflowScope(activity, activation, step) {
    if (!activity || !activation?.scope?.id) return activity;
    if (['project', 'product'].includes(activation.scope.kind)) return activity;
    if (step.allowProjectEvidenceReuse === true) return activity;
    const scopeIds = activity.scopeIds || [];
    if (scopeIds.includes(activation.scope.id)) return activity;
    return { ...activity, status: 'not-started', hasPresentEvidence: false };
  }
  function repeatableStateFor(step, input, activation, workspace, activity) {
    if (!step.repeatable || !activation || !activity) return null;
    const stage = input.methodology?.stages?.find((candidate) => candidate.id === step.stageId);
    const template = stage?.activityTemplates?.find(
      (candidate) => candidate.id === step.activityId,
    );
    if (!template?.rollupPolicy?.derivesParentStatus) return null;
    const scopeId = activation.scope?.id;
    const instances = (workspace.generatedWorkItems || []).filter((candidate) => {
      const candidateKey = repeatableInstanceKey(candidate, template);
      if (!candidateKey) return false;
      if (!scopeId || ['project', 'product'].includes(activation.scope?.kind)) return true;
      return [...(candidate.featureRefs || []), ...(candidate.backlogItemRefs || [])].includes(
        scopeId,
      );
    });
    if (instances.length === 0) return null;
    const completeStatuses = new Set(
      (template.rollupPolicy.completeStatuses || []).map(normalizeWorkflowStatus),
    );
    const blockedStatuses = new Set(
      (template.rollupPolicy.blockedStatuses || []).map(normalizeWorkflowStatus),
    );
    const statusField =
      template.instanceSource?.statusField || template.rollupPolicy.statusField || 'status';
    const eligibleInstances = instances.filter((candidate) =>
      step.activityId === '05-05-execute-test-slice'
        ? testSliceAutomationComplete(candidate.automationStatus)
        : true,
    );
    const incompleteInstances = eligibleInstances.filter(
      (candidate) =>
        !workflowStatusMatches(repeatableStatus(candidate, statusField), completeStatuses),
    );
    const incomplete =
      incompleteInstances.find(
        (candidate) =>
          !workflowStatusMatches(repeatableStatus(candidate, statusField), blockedStatuses),
      ) || incompleteInstances[0];
    const blocked =
      incomplete &&
      workflowStatusMatches(repeatableStatus(incomplete, statusField), blockedStatuses);
    return {
      stageId: step.stageId,
      stageName: workspace.name,
      activityId: activity.id,
      displayId: activity.displayId,
      activityName: activity.name,
      name: activity.name,
      status: blocked ? 'blocked' : incomplete ? 'in-progress' : 'approved',
      hasPresentEvidence: incomplete
        ? workflowStatusMatches(
            repeatableStatus(incomplete, statusField),
            new Set(['in-progress', 'drafted', 'generated', 'blocked', 'failed']),
          )
        : false,
      ...(incomplete
        ? {
            instanceScopeId: repeatableInstanceKey(incomplete, template),
          }
        : {}),
    };
  }
  function repeatableInstanceKey(candidate, template) {
    const rowKey = template.instanceSource?.rowKey;
    return (
      (rowKey ? candidate[rowKey] : null) ||
      candidate.mockId ||
      candidate.sliceId ||
      candidate.testSliceKey ||
      candidate.testSliceId ||
      candidate.id
    );
  }
  function repeatableStatus(candidate, statusField) {
    return candidate[statusField] || candidate.readiness || candidate.status;
  }
  function testSliceAutomationComplete(value) {
    return workflowStatusMatches(
      value,
      new Set(['ready', 'complete', 'automated', 'deferred', 'waived', 'not-required']),
    );
  }
  function normalizeWorkflowStatus(value) {
    return String(value || '')
      .trim()
      .toLowerCase()
      .replace(/[\s_]+/gu, '-');
  }
  function workflowStatusMatches(value, expectedStatuses) {
    return String(value || '')
      .split(/[,;]+/u)
      .map(normalizeWorkflowStatus)
      .some((status) => expectedStatuses.has(status));
  }
  function actionFor(step, state, scopeKind, scopeId) {
    const actionKind =
      state.status === 'blocked' && state.hasPresentEvidence === true
        ? 'fix-validation'
        : !scopeId
          ? 'select-scope'
          : state.hasPresentEvidence === true
            ? 'resume'
            : 'run';
    const label =
      step.targetKind === 'stage'
        ? state.name + ' stage'
        : (state.displayId || state.activityId) + ' ' + state.name;
    const instruction =
      actionKind === 'select-scope'
        ? 'Select a ' + scopeKind + ' scope, then run ' + label
        : actionKind === 'fix-validation'
          ? 'Resolve blockers for ' + label
          : (actionKind === 'resume' ? 'Resume ' : 'Run ') + label + ' for ' + scopeId;
    return {
      actionKind,
      instruction,
      stageId: state.stageId,
      ...(state.activityId ? { activityId: state.activityId } : {}),
      workspaceHref: './stage-workspace.html?stage=' + encodeURIComponent(state.stageId),
    };
  }
  function defaultRecommendation(execution) {
    const instances = execution?.instances || [];
    const active = instances.filter((candidate) =>
      ['in-progress', 'blocked'].includes(candidate.status),
    );
    const activeInstance =
      active.find((candidate) => candidate.default) ||
      [...active].sort((left, right) =>
        String(right.activatedAt || '').localeCompare(String(left.activatedAt || '')),
      )[0];
    if (activeInstance?.nextAction) {
      return {
        mode: 'guided',
        indicatorLabel: 'Next Recommended Action',
        status: activeInstance.nextAction.actionKind === 'run' ? 'ready' : 'attention',
        actionKind: activeInstance.nextAction.actionKind,
        instruction: activeInstance.nextAction.instruction,
        reason: activeInstance.title + ': first unmet required workflow step.',
        stageId: activeInstance.nextAction.stageId,
        activityId: activeInstance.nextAction.activityId,
        scope: activeInstance.scope,
        workspaceHref: activeInstance.nextAction.workspaceHref,
        alternatives: [],
      };
    }
    const completed = instances
      .filter(
        (candidate) =>
          candidate.status === 'complete' &&
          candidate.activatedAt &&
          candidate.recommendedNextWorkflowId &&
          !instances.some(
            (target) =>
              target.workflowId === candidate.recommendedNextWorkflowId &&
              target.activatedAt &&
              sameScope(target.scope, candidate.scope),
          ),
      )
      .sort((left, right) => String(right.activatedAt).localeCompare(String(left.activatedAt)))[0];
    const recommended = instances.find(
      (candidate) =>
        candidate.workflowId === completed?.recommendedNextWorkflowId &&
        candidate.status === 'available' &&
        sameScope(candidate.scope, completed.scope),
    );
    if (completed && recommended) {
      return {
        mode: 'guided',
        indicatorLabel: 'Next Recommended Action',
        status: 'ready',
        actionKind: 'start-workflow',
        instruction: 'Start ' + recommended.title,
        reason:
          completed.title +
          ' is complete; ' +
          recommended.title +
          ' is the methodology-defined next workflow.',
        scope: recommended.scope,
        workspaceHref:
          './workflow-workspace.html?workflow=' + encodeURIComponent(recommended.workflowId),
        alternatives: [],
      };
    }
    const instance = instances.find(
      (candidate) => candidate.default && candidate.status === 'complete',
    );
    if (!instance?.nextAction) return null;
    return {
      mode: 'guided',
      indicatorLabel: 'Next Recommended Action',
      status: instance.nextAction.actionKind === 'run' ? 'ready' : 'attention',
      actionKind: instance.nextAction.actionKind,
      instruction: instance.nextAction.instruction,
      reason: instance.title + ': first unmet required workflow step.',
      stageId: instance.nextAction.stageId,
      activityId: instance.nextAction.activityId,
      scope: instance.scope,
      workspaceHref: instance.nextAction.workspaceHref,
      alternatives: [],
    };
  }
  function sameScope(left, right) {
    if (!left || !right || left.kind !== right.kind) return false;
    return !left.id || !right.id || left.id === right.id;
  }
  return { build, defaultRecommendation };
});
