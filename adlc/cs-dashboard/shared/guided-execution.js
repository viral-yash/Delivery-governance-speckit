(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.CS_GUIDED_EXECUTION = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  function buildRecommendation(input) {
    const definition = input.methodology?.guidedExecution;
    if (!definition || definition.mode !== 'guided') return null;

    const activities = orderedActivities(input.methodology, input.workspaces);
    const decision = activities.find((activity) =>
      ['awaiting-decision', 'checkpoint-required'].includes(activity.state?.status),
    );
    if (decision) return recommendationFor(decision, input, 'resolve-decision');

    const incomplete = activities.find(
      (activity) => activity.state?.hasPresentEvidence && activity.state?.status !== 'approved',
    );
    if (incomplete) return recommendationFor(incomplete, input, 'resume');

    const completed = new Set(
      activities
        .filter((activity) => activity.state?.status === 'approved')
        .map((activity) => activity.displayId),
    );
    const next = activities.find((activity) => {
      if (activity.guidance?.automaticCandidate === false || activity.state?.status === 'approved')
        return false;
      return (activity.guidance?.dependsOn ?? []).every((dependency) => completed.has(dependency));
    });
    if (next) return recommendationFor(next, input, 'run');

    return {
      mode: 'guided',
      indicatorLabel: definition.indicatorLabel,
      status: 'complete',
      actionKind: 'complete',
      instruction: 'No required next activity is currently recommended.',
      reason:
        'All automatically recommended activities are complete or require an explicit trigger.',
      scope: { kind: 'project', id: input.projectName },
      alternatives: [],
    };
  }

  function orderedActivities(methodology, workspaces) {
    return [...(methodology.stages ?? [])]
      .sort((left, right) => left.sequence - right.sequence)
      .flatMap((stage) =>
        [...(stage.activities ?? []), ...(stage.activityTemplates ?? [])]
          .sort((left, right) => left.sequence - right.sequence)
          .map((activity) => ({
            stage,
            activity,
            displayId: activity.displayId ?? activity.id,
            guidance: activity.guidedExecution,
            state: workspaces?.[stage.id]?.activities?.find((item) => item.id === activity.id),
          })),
      );
  }

  function recommendationFor(candidate, input, actionKind) {
    const scope = resolveScope(candidate, input);
    const kind = scope.id ? actionKind : 'select-scope';
    const verb =
      kind === 'resume'
        ? 'Resume'
        : kind === 'resolve-decision'
          ? 'Resolve the decision checkpoint in'
          : kind === 'fix-validation'
            ? 'Fix validation and resume'
            : 'Run';
    const target = `${candidate.displayId} ${candidate.activity.name}`;
    const instruction = scope.id
      ? `${verb} ${target} for ${scope.id}`
      : `Select a ${scope.kind} scope, then run ${target}`;
    return {
      mode: 'guided',
      indicatorLabel: input.methodology.guidedExecution.indicatorLabel,
      status: kind === 'run' ? 'ready' : kind === 'select-scope' ? 'action-required' : 'attention',
      actionKind: kind,
      activityId: candidate.activity.id,
      activityDisplayId: candidate.displayId,
      activityName: candidate.activity.name,
      stageId: candidate.stage.id,
      stageName: candidate.stage.name,
      scope,
      instruction,
      reason: reasonFor(candidate, kind),
      missingEvidence: candidate.state?.missingRequiredArtifacts ?? [],
      workspaceHref: `./stage-workspace.html?stage=${encodeURIComponent(candidate.stage.id)}`,
      alternatives: [],
    };
  }

  function resolveScope(candidate, input) {
    const kind = candidate.guidance?.defaultScopeKind ?? 'project';
    if (kind === 'project') return { kind, id: input.projectName };
    if (kind === 'product') return { kind, id: input.backlog?.product?.key ?? input.projectName };
    if (kind === 'activity-instance' || kind === 'delivery-slice') {
      const generatedItem = (input.workspaces?.[candidate.stage.id]?.generatedWorkItems ?? []).find(
        (item) =>
          !['approved', 'complete', 'not-applicable'].includes(
            String(item.readiness ?? item.status).toLowerCase(),
          ),
      );
      const generatedId =
        generatedItem?.mockId ??
        generatedItem?.sliceId ??
        generatedItem?.remediationId ??
        generatedItem?.id;
      if (generatedId) return { kind, id: generatedId };
    }
    const workType = kind === 'backlog-item' ? null : kind;
    const item = [...(input.backlog?.items ?? [])]
      .filter((entry) => workType === null || String(entry.workType).toLowerCase() === workType)
      .filter(
        (entry) => !['done', 'removed', 'cancelled'].includes(String(entry.status).toLowerCase()),
      )
      .sort(
        (left, right) =>
          Number(left.priority ?? Number.MAX_SAFE_INTEGER) -
          Number(right.priority ?? Number.MAX_SAFE_INTEGER),
      )[0];
    return { kind, ...(item?.id ? { id: item.id, title: item.title } : {}) };
  }

  function reasonFor(candidate, kind) {
    if (kind === 'resolve-decision')
      return 'An open decision checkpoint must be resolved before downstream work proceeds.';
    if (kind === 'resume')
      return 'This activity has evidence but is not complete; resume it before starting later work.';
    if (kind === 'select-scope')
      return 'The activity is ready, but its required governed scope could not be resolved.';
    return 'This is the highest-priority automatically recommended activity whose declared dependencies are complete.';
  }

  return { buildRecommendation };
});
