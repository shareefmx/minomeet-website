/*! Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE. */
(() => {
  const metricMap = {
    scorecard: (item) => Number.isFinite(item.value) ? item.value.toFixed(1) + ' / 10' : 'Unavailable',
    bestPractices: (item) => item.value || 'Unavailable',
    'coverage.overall': (item) => Number.isFinite(item.value) ? item.value.toFixed(2) + '%' : 'Unavailable',
    'coverage.frontend': (item) => Number.isFinite(item.value) ? item.value.toFixed(2) + '%' : 'Unavailable',
    'coverage.backend': (item) => Number.isFinite(item.value) ? item.value.toFixed(2) + '%' : 'Unavailable',
    reuse: (item) => item.value === true ? item.filesWithCopyright + ' / ' + item.totalFiles + ' files' : 'Unavailable',
  };
  const getMetric = (data, key) => key.split('.').reduce((value, part) => value && value[part], data.metrics);
  const dateLabel = (value) => {
    if (!value) return '';
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? '' : new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short', timeZone: 'UTC' }).format(date) + ' UTC';
  };
  const statusLabel = (item) => {
    if (!item || item.status === 'unavailable' || item.value === null) return 'No source data available';
    if (item.status === 'stale') return 'Last successful source check: ' + (dateLabel(item.lastSuccessfulCheck) || 'not recorded') + ' · refresh unavailable';
    return 'Source checked ' + (dateLabel(item.sourceUpdatedAt || item.checkedAt) || 'during website build');
  };
  const safeGitHubUrl = (candidate, expectedPath) => {
    try {
      const url = new URL(candidate);
      return url.origin === 'https://github.com' && url.pathname.startsWith(expectedPath) ? url.href : 'https://github.com/shareefmx/Minomeet/actions';
    } catch {
      return 'https://github.com/shareefmx/Minomeet/actions';
    }
  };

  async function render() {
    const roots = document.querySelectorAll('[data-security-summary], [data-security-page]');
    if (!roots.length) return;
    try {
      const response = await fetch('/security-metrics.json', { cache: 'no-cache', headers: { Accept: 'application/json' } });
      if (!response.ok) throw new Error('Metrics are unavailable');
      const data = await response.json();
      if (data.schemaVersion !== 1 || data.repository !== 'shareefmx/Minomeet' || !data.metrics) throw new Error('Metrics format is invalid');

      for (const root of roots) {
        for (const element of root.querySelectorAll('[data-security-metric]')) {
          const key = element.dataset.securityMetric;
          const item = getMetric(data, key);
          const formatter = metricMap[key];
          if (!item || !formatter) continue;
          element.textContent = formatter(item);
          const statusElement = root.querySelector('[data-security-status="' + key + '"]');
          if (statusElement) statusElement.textContent = statusLabel(item);
        }
        const updated = root.querySelector('[data-security-updated]');
        if (updated) {
          const time = dateLabel(data.generatedAt);
          updated.firstChild.textContent = 'Metrics were checked during the website build on ' + (time || 'a recorded build') + '. ';
        }
      }

      renderWorkflows(data);
      renderRelease(data);
    } catch {
      for (const status of document.querySelectorAll('[data-security-status]')) status.textContent = 'Could not refresh source data; see the linked source.';
      const updated = document.querySelector('[data-security-updated]');
      if (updated) updated.firstChild.textContent = 'The metrics snapshot could not be loaded. Use each source link to inspect current data. ';
    }
  }

  function renderWorkflows(data) {
    const container = document.querySelector('[data-security-workflows]');
    if (!container) return;
    container.replaceChildren();
    for (const run of data.metrics.workflows || []) {
      const item = document.createElement('li');
      const label = document.createElement('span');
      label.textContent = run.label;
      const link = document.createElement('a');
      link.href = safeGitHubUrl(run.url, '/shareefmx/Minomeet/actions');
      link.target = '_blank';
      link.rel = 'noopener';
      const isStale = run.status === 'stale';
      link.textContent = run.conclusion === 'success' ? (isStale ? 'Passed · stale' : 'Passed') : run.conclusion === 'failure' ? (isStale ? 'Failed · stale' : 'Failed') : run.conclusion === 'cancelled' ? 'Cancelled' : run.conclusion === 'in_progress' || run.conclusion === 'queued' ? 'Running' : run.conclusion === 'unavailable' ? 'Unavailable' : 'See latest';
      const state = document.createElement('span');
      state.className = 'security-run-state';
      state.dataset.state = isStale ? 'stale' : run.conclusion === 'success' ? 'passed' : run.conclusion === 'failure' ? 'failed' : run.conclusion === 'unavailable' ? 'unknown' : 'pending';
      state.append(link);
      item.append(label, state);
      const date = dateLabel(run.sourceUpdatedAt);
      if (date) {
        const time = document.createElement('time');
        time.textContent = date;
        item.append(time);
      }
      container.append(item);
    }
  }

  function renderRelease(data) {
    const release = data.metrics.latestRelease;
    if (!release) return;
    for (const element of document.querySelectorAll('[data-latest-release]')) {
      element.textContent = release.version || 'Unavailable';
    }
    for (const element of document.querySelectorAll('[data-release-published]')) {
      element.textContent = release.publishedAt ? dateLabel(release.publishedAt) : 'No release date available';
    }
    for (const element of document.querySelectorAll('[data-release-freshness]')) {
      element.textContent = release.status === 'stale' ? ' · Last known release; refresh unavailable' : release.status === 'current' ? ' · Current source data' : ' · Release data unavailable';
    }
    for (const element of document.querySelectorAll('[data-release-asset]')) {
      const evidence = release.evidence || {};
      const exists = evidence[element.dataset.releaseAsset] === true;
      element.dataset.state = exists ? 'available' : 'missing';
      element.textContent = exists ? 'Attached' : 'Not attached to this release';
    }
    const list = document.querySelector('[data-release-assets]');
    if (list) {
      list.replaceChildren();
      for (const asset of release.assets || []) {
        let url;
        try { url = new URL(asset.url); } catch { continue; }
        if (url.origin !== 'https://github.com' || !url.pathname.startsWith('/shareefmx/Minomeet/releases/download/')) continue;
        const item = document.createElement('li');
        const link = document.createElement('a');
        link.href = url.href;
        link.rel = 'noopener';
        link.target = '_blank';
        link.textContent = asset.name;
        item.append(link);
        list.append(item);
      }
    }
    for (const element of document.querySelectorAll('[data-release-page-link]')) element.href = safeGitHubUrl(release.url, '/shareefmx/Minomeet/releases');
  }

  render();
})();
