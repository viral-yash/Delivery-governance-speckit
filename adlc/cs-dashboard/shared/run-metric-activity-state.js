'use strict';

const fs = require('node:fs');
const path = require('node:path');

const CONSTRAINING_STATES = new Set(['blocked', 'failed', 'cancelled']);
const DECISION_STATES = new Set(['awaiting-decision', 'checkpoint-required']);

function loadLatestRunMetrics(projectRoot, methodology = {}) {
  const metricsRoot = path.join(projectRoot, '.codestudio', 'run-metrics');
  const latestByActivityAndScope = new Map();
  if (!fs.existsSync(metricsRoot)) return latestByActivityAndScope;

  for (const activityEntry of fs.readdirSync(metricsRoot, { withFileTypes: true })) {
    if (!activityEntry.isDirectory()) continue;
    const activityRoot = path.join(metricsRoot, activityEntry.name);
    for (const entry of fs.readdirSync(activityRoot, { withFileTypes: true })) {
      if (!entry.isFile() || !entry.name.endsWith('.json') || entry.name.endsWith('.in-progress.json')) {
        continue;
      }
      const metric = readMetric(path.join(activityRoot, entry.name));
      if (!isApplicable(metric, methodology)) continue;
      const scopeKey = metric.scopeKey ?? '';
      const compositeKey = `${metric.activityDisplayId}::${scopeKey}`;
      const current = latestByActivityAndScope.get(compositeKey);
      if (!current || compareMetrics(metric, current) > 0) {
        latestByActivityAndScope.set(compositeKey, metric);
      }
      if (metric.cycleId) {
        const cycleKey = `${metric.activityDisplayId}::cycle:${metric.cycleId}`;
        const currentCycleMetric = latestByActivityAndScope.get(cycleKey);
        if (!currentCycleMetric || compareMetrics(metric, currentCycleMetric) > 0) {
          latestByActivityAndScope.set(cycleKey, metric);
        }
      }
    }
  }

  const byActivity = new Map();
  for (const metric of new Set(latestByActivityAndScope.values())) {
    const metrics = byActivity.get(metric.activityDisplayId) ?? [];
    metrics.push(metric);
    byActivity.set(metric.activityDisplayId, metrics);
  }
  for (const [activityDisplayId, metrics] of byActivity) {
    latestByActivityAndScope.set(activityDisplayId, aggregateActivityMetrics(metrics));
  }
  return latestByActivityAndScope;
}

function applyLatestRunMetric(activity, metric) {
  if (!metric) return activity;
  const completionState = String(metric.completionState ?? '').toLowerCase();
  const latestRun = {
    runId: metric.runId,
    scopeKey: metric.scopeKey ?? null,
    startedAt: metric.startedAt ?? null,
    endedAt: metric.endedAt ?? null,
    elapsedMs: metric.elapsedMs ?? null,
    completionState,
    operation: metric.operation ?? 'run',
    cycleId: metric.cycleId ?? null,
    activityIncrementalTokenAccounting:
      metric.activityIncrementalTokenAccounting ?? null,
  };
  if (!CONSTRAINING_STATES.has(completionState)) {
    return { ...activity, latestRun };
  }

  const preserveDecisionState = DECISION_STATES.has(activity.status);
  return {
    ...activity,
    status: preserveDecisionState ? activity.status : completionState,
    latestRun,
    nextAction: preserveDecisionState
      ? activity.nextAction
      : completionState === 'blocked'
        ? 'Resolve the blocker recorded by the latest activity run, then rerun the activity.'
        : completionState === 'failed'
          ? 'Correct the latest activity-run failure, then rerun the activity.'
          : 'Rerun the activity when its cancelled scope is ready to resume.',
  };
}

function metricForScope(metricIndex, activityDisplayId, scopeKey) {
  return metricIndex.get(`${activityDisplayId}::${scopeKey ?? ''}`) ?? null;
}

function metricForCycle(metricIndex, activityDisplayId, cycleId) {
  return metricIndex.get(`${activityDisplayId}::cycle:${cycleId}`) ?? null;
}

function readMetric(filePath) {
  try {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return null;
  }
}

function isApplicable(metric, methodology) {
  if (!metric || typeof metric.activityDisplayId !== 'string' || !metric.endedAt) return false;
  if (methodology.key && metric.methodologyKey !== methodology.key) return false;
  if (methodology.version && metric.methodologyVersion !== methodology.version) return false;
  return ['completed', 'blocked', 'failed', 'cancelled'].includes(metric.completionState);
}

function compareMetrics(left, right) {
  const endedAtOrder = Date.parse(left.endedAt) - Date.parse(right.endedAt);
  if (Number.isFinite(endedAtOrder) && endedAtOrder !== 0) return endedAtOrder;
  return String(left.runId ?? '').localeCompare(String(right.runId ?? ''));
}

function aggregateActivityMetrics(metrics) {
  const constraining = metrics.filter((metric) =>
    CONSTRAINING_STATES.has(String(metric.completionState).toLowerCase()),
  );
  return [...(constraining.length > 0 ? constraining : metrics)].sort(compareMetrics).at(-1);
}

module.exports = { applyLatestRunMetric, loadLatestRunMetrics, metricForCycle, metricForScope };
