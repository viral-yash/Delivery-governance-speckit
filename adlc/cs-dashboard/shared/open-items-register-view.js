(function (root, factory) {
  const api = factory();
  if (typeof module === 'object' && module.exports) module.exports = api;
  root.CS_OPEN_ITEMS_REGISTER_VIEW = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function () {
  'use strict';

  const OPEN_STATUSES = new Set(['open', 'in-progress', 'blocked']);
  const HEADER = [
    'Open ID', 'Unresolved Matter', 'Why It Belongs Here', 'Resolution Path',
    'Closure Evidence', 'Approval Authority', 'Blocking Effect', 'Status',
  ];

  function build(documents) {
    const items = [];
    for (const document of Array.isArray(documents) ? documents : []) {
      for (const row of tablesUnderOpenItems(document.content ?? '')) {
        const item = toViewItem(row, document.path ?? 'unknown');
        if (item) items.push(item);
      }
    }
    items.sort((left, right) => left.id.localeCompare(right.id) || left.originArtifactPath.localeCompare(right.originArtifactPath));
    const duplicateIds = [...new Set(items.map((item) => item.id).filter((id, index, values) => values.indexOf(id) !== index))];
    const count = (status) => items.filter((item) => item.status === status).length;
    return {
      schemaVersion: 2,
      projectionKind: 'artifact-local-open-items',
      register: {
        present: items.length > 0,
        authority: 'artifact-local',
        derived: true,
        sourceDocumentCount: new Set(items.map((item) => item.originArtifactPath)).size,
        duplicateIds,
      },
      summary: {
        total: items.length,
        open: items.filter((item) => OPEN_STATUSES.has(item.status)).length,
        blocked: count('blocked'),
        resolved: count('resolved'),
        accepted: count('accepted'),
        deferred: count('deferred'),
      },
      items,
    };
  }

  function tablesUnderOpenItems(content) {
    const rows = [];
    const heading = /^(#{2,6})\s+Open Items\s*$/gmu;
    for (const match of content.matchAll(heading)) {
      const level = match[1].length;
      const start = match.index + match[0].length;
      const nextHeading = new RegExp(`^#{1,${level}}\\s+`, 'mu').exec(content.slice(start));
      const section = content.slice(start, nextHeading ? start + nextHeading.index : content.length);
      rows.push(...parseExpectedTable(section));
    }
    return rows;
  }

  function parseExpectedTable(section) {
    const lines = section.split(/\r?\n/u);
    for (let index = 0; index < lines.length - 1; index += 1) {
      const headers = cells(lines[index]);
      if (headers.length !== HEADER.length || !HEADER.every((header, position) => headers[position] === header)) continue;
      if (!/^\s*\|?\s*:?-{3,}/u.test(lines[index + 1] ?? '')) continue;
      const rows = [];
      for (let rowIndex = index + 2; rowIndex < lines.length; rowIndex += 1) {
        const values = cells(lines[rowIndex]);
        if (values.length !== HEADER.length) break;
        rows.push(Object.fromEntries(HEADER.map((header, position) => [header, clean(values[position])])));
      }
      return rows;
    }
    return [];
  }

  function toViewItem(row, artifactPath) {
    const id = row['Open ID'];
    if (!/^OPEN-[A-Z0-9-]+$/u.test(id) || /^OPEN-(?:ID|NONE)$/u.test(id)) return null;
    const status = normalize(row.Status) || 'open';
    return {
      id,
      type: lane(id),
      status,
      statement: row['Unresolved Matter'],
      impact: row['Why It Belongs Here'],
      owner: row['Approval Authority'] || 'not-assigned',
      originActivity: activityFromPath(artifactPath),
      originArtifactPath: artifactPath,
      blockingEffects: row['Blocking Effect'] ? [row['Blocking Effect']] : [],
      relatedIds: [],
      whyItBelongsHere: row['Why It Belongs Here'],
      resolutionPathText: row['Resolution Path'],
      closureEvidence: row['Closure Evidence'],
      approvalAuthority: row['Approval Authority'],
      nextMilestone: null,
      resolutionPath: row['Resolution Path']
        ? [{ id: '', sequence: 1, activityId: '', activityName: 'Artifact-owned route', resolutionRole: 'resolves', requiredOutcome: row['Resolution Path'], status }]
        : [],
      closure: {
        reconciliationActivityId: activityFromPath(artifactPath),
        activityName: 'Owning activity',
        role: 'records-closure',
        criteria: row['Closure Evidence'],
      },
    };
  }

  function cells(line) {
    if (!line.includes('|')) return [];
    const trimmed = line.trim().replace(/^\|/u, '').replace(/\|$/u, '');
    return trimmed.split('|').map((value) => value.trim());
  }

  function clean(value) {
    return String(value ?? '').replace(/`/gu, '').trim();
  }

  function normalize(value) {
    return clean(value).toLowerCase().replace(/\s+/gu, '-');
  }

  function lane(id) {
    return id.split('-').slice(1, -1).join('-').toLowerCase() || 'open-item';
  }

  function activityFromPath(artifactPath) {
    const normalized = artifactPath.replace(/\\/gu, '/');
    const known = [
      ['requirements-and-flow', '01.01'], ['architecture-hld', '02.02'], ['qa-strategy', '02.03'],
      ['experience-design-system', '02.04'], ['/solution/', '02.05'], ['data-architecture', '02.06'],
      ['product-backlog', '03.01'], ['screen-mock-plan', '03.02'], ['screen-mocks', '03.03'],
      ['/slices/', '03.04'], ['/test/', '05.01'],
    ];
    return known.find(([fragment]) => normalized.includes(fragment))?.[1] ?? 'artifact-owner';
  }

  return { build, tablesUnderOpenItems };
});
