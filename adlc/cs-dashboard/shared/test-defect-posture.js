(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.CS_TEST_DEFECT_POSTURE = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const capabilityPattern = /\b(test|e2e|playwright|axe|accessib|keyboard|visual|component|unit|integration|contract|lint|build|security|sast|gitleaks|audit)\b/iu;
  const outcomePattern = /\b(pass(?:ed|es|ing)?|fail(?:ed|ure)?|blocked|corrected|fixed|closed|open|\d+\s*\/\s*\d+|exit\s+[01])\b/iu;

  function build(documents) {
    const sourceDocuments = Array.isArray(documents) ? documents : [];
    const defects = sourceDocuments
      .filter((document) => /(?:^|\/)defect-register\.md$/iu.test(document.path || ''))
      .flatMap(parseDefectRegister);
    const allValidations = collectValidations(sourceDocuments);
    const validations = selectValidationEvidence(allValidations);
    const openDefects = defects.filter((defect) => !['closed', 'cleared', 'fixed', 'resolved'].includes(defect.status));
    const blockedValidations = allValidations.filter((validation) => validation.status === 'blocked');
    const failedValidations = allValidations.filter((validation) => validation.status === 'failed');
    const passedValidations = allValidations.filter((validation) => validation.status === 'passed');

    return {
      schemaVersion: 1,
      projectionKind: 'test-defect-posture',
      generatedFrom: 'cross-lifecycle-evidence',
      summary: {
        status:
          openDefects.length > 0
            ? 'needs-attention'
            : allValidations.length > 0 || defects.length > 0
              ? 'evidenced'
              : 'not-recorded',
        validationCount: allValidations.length,
        passedValidationCount: passedValidations.length,
        failedValidationCount: failedValidations.length,
        blockedValidationCount: blockedValidations.length,
        defectCount: defects.length,
        openDefectCount: openDefects.length,
        closedDefectCount: defects.length - openDefects.length,
        sourceCount: new Set([...validations, ...defects].map((item) => item.source)).size,
      },
      validations,
      defects,
      blockers: [
        ...blockedValidations.map((validation) => ({
          id: validation.id,
          title: validation.title,
          detail: validation.detail,
          source: validation.source,
        })),
        ...openDefects.map((defect) => ({
          id: defect.id,
          title: defect.description,
          detail: defect.impact || defect.resolution || 'Resolution evidence is not recorded.',
          source: defect.source,
        })),
      ],
    };
  }

  function collectValidations(documents) {
    const results = [];
    const seen = new Set();
    for (const document of documents) {
      const path = String(document.path || '').replace(/\\/gu, '/');
      if (!/\.(?:md|txt)$/iu.test(path)) continue;
      if (/(?:^|\/)defect-register\.md$/iu.test(path)) continue;
      if (!isEvidencePath(path)) continue;
      const lines = String(document.content || '').split(/\r?\n/u);
      for (let index = 0; index < lines.length; index += 1) {
        const detail = cleanLine(lines[index]);
        if (detail.length < 12 || !capabilityPattern.test(detail) || !outcomePattern.test(detail)) continue;
        if (/^\|?\s*(?:id|defect|---)/iu.test(detail)) continue;
        const status = validationStatus(detail);
        const normalized = detail.toLowerCase().replace(/\s+/gu, ' ');
        const key = `${path}:${normalized}`;
        if (seen.has(key)) continue;
        seen.add(key);
        results.push({
          id: `VAL-${String(results.length + 1).padStart(3, '0')}`,
          title: capabilityTitle(detail),
          detail,
          status,
          scope: scopeFromPath(path),
          source: path,
          line: index + 1,
          href: artifactHref(path),
        });
      }
    }
    return results
      .sort((left, right) => String(right.source).localeCompare(String(left.source)) || right.line - left.line);
  }

  function parseDefectRegister(document) {
    const path = String(document.path || '').replace(/\\/gu, '/');
    return String(document.content || '')
      .split(/\r?\n/u)
      .filter((line) => /^\s*\|/u.test(line))
      .map((line) => line.split('|').slice(1, -1).map(cleanCell))
      .filter((cells) => cells.length >= 5 && !/^[-:]+$/u.test(cells[0]) && !/^(?:id|defect)/iu.test(cells[0]))
      .map((cells) => {
        const status = cells[4].toLowerCase().replace(/\s+/gu, '-');
        const category = cells[2] || 'unclassified';
        return {
          id: cells[0],
          scope: cells[1] || 'project',
          category,
          classification: defectClassification(`${category} ${cells[3]}`),
          description: cells[3] || 'Description not recorded.',
          status,
          evidence: cells[5] || 'Not recorded',
          resolution: cells[6] || 'Not recorded',
          owner: cells[7] || 'Not recorded',
          impact: cells[8] || 'Not recorded',
          source: path,
          href: artifactHref(path),
        };
      });
  }

  function validationStatus(value) {
    const text = value.toLowerCase();
    if (/\b(corrected|fixed|closed|resolved|retested?[^.]{0,40}\bpass|\d+\s*\/\s*\d+\s*pass|pass|passes|passed|exit\s+0)\b/u.test(text)) return 'passed';
    if (/\b(blocked|cannot|unavailable|lacks?|missing)\b/u.test(text)) return 'blocked';
    if (/\b(failed|failure|exit\s+1)\b/u.test(text)) return 'failed';
    return 'observed';
  }

  function capabilityTitle(value) {
    const text = value.toLowerCase();
    if (/axe|accessib|keyboard/u.test(text)) return 'Accessibility and keyboard validation';
    if (/visual|screenshot/u.test(text)) return 'Visual regression';
    if (/playwright|browser|e2e/u.test(text)) return 'Browser E2E';
    if (/component/u.test(text)) return 'Component validation';
    if (/contract/u.test(text)) return 'Contract validation';
    if (/gitleaks|sast|security|audit/u.test(text)) return 'Security validation';
    if (/lint/u.test(text)) return 'Lint';
    if (/build|typecheck/u.test(text)) return 'Build and type validation';
    if (/unit/u.test(text)) return 'Unit testing';
    return 'Quality validation';
  }

  function defectClassification(value) {
    const text = value.toLowerCase();
    if (/invalid aria[- ]|accessibility|product|implementation|functional/u.test(text)) return 'product';
    if (/test harness|test isolation|browser isolation|tooling|validator|environment|dependency/u.test(text)) return 'test-or-environment';
    if (/security/u.test(text)) return 'security';
    if (/approval|governance/u.test(text)) return 'governance';
    if (/accessibility/u.test(text)) return 'product';
    return 'unclassified';
  }

  function isEvidencePath(path) {
    if (/(?:^|\/)(?:slices|work-items)\/[^/]+\/implementation-evidence\.md$/iu.test(path)) return true;
    if (/(?:^|\/)stages\/test\/evidence\//iu.test(path)) return true;
    return /(?:^|\/)(?:qa-status-dashboard|test-exit-report|test-execution-record|build-readiness|build-quality-gate)\.md$/iu.test(path);
  }

  function selectValidationEvidence(validations) {
    const take = (status, count) =>
      validations
        .filter((item) => item.status === status)
        .sort((left, right) => evidencePriority(right) - evidencePriority(left))
        .slice(0, count);
    return [
      ...take('passed', 40),
      ...take('failed', 25),
      ...take('blocked', 35),
      ...take('observed', 20),
    ];
  }

  function evidencePriority(item) {
    const value = `${item.detail} ${item.source}`.toLowerCase();
    let score = 0;
    if (/\d+\s*\/\s*\d+|zero axe|screenshot comparison|retested|corrected/u.test(value)) score += 20;
    if (/(?:^|\/)(?:slices|work-items)\//u.test(item.source)) score += 10;
    if (/implementation-evidence|test-execution-record|test-exit-report/u.test(item.source)) score += 5;
    if (/not-run|planned|future|must|should/u.test(value)) score -= 10;
    return score;
  }

  function scopeFromPath(path) {
    const workItem = path.match(/(?:^|\/)(?:slices|work-items)\/([^/]+)/iu);
    if (workItem) return workItem[1];
    const stage = path.match(/(?:^|\/)stages\/([^/]+)/iu);
    return stage ? stage[1] : 'project';
  }

  function cleanLine(value) {
    return String(value || '')
      .replace(/^\s*(?:[-*+]\s+|#{1,6}\s+|>\s*)/u, '')
      .replace(/`/gu, '')
      .trim();
  }

  function cleanCell(value) {
    return String(value || '').replace(/`/gu, '').replace(/<br\s*\/?\s*>/giu, '; ').trim();
  }

  function artifactHref(path) {
    return `../${String(path).replace(/\\/gu, '/')}`;
  }

  return { build };
});
