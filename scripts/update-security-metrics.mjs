/*! Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE. */
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const outputPath = join(root, 'site', 'security-metrics.json');
const repository = 'shareefmx/Minomeet';
const githubApi = 'https://api.github.com/repos/' + repository;
const sourceUrls = {
  scorecard: 'https://api.scorecard.dev/projects/github.com/' + repository,
  bestPractices: 'https://www.bestpractices.dev/projects/17654/badge.json',
  coverage: 'https://api.codecov.io/api/v2/github/shareefmx/repos/Minomeet/totals?branch=main',
  reuse: 'https://api.reuse.software/info/github.com/' + repository,
  workflows: githubApi + '/actions/runs?per_page=100',
  release: githubApi + '/releases/latest',
};
const workflowFiles = [
  ['build', 'build-test.yml', 'Build and test'],
  ['codeql', 'codeql.yml', 'CodeQL static analysis'],
  ['security', 'security.yml', 'Security scanning'],
  ['fuzz', 'fuzz.yml', 'Dynamic fuzz testing'],
  ['reuse', 'reuse.yml', 'REUSE and SPDX licensing'],
  ['scorecard', 'scorecard.yml', 'OpenSSF Scorecard workflow'],
];

export function record(previous, value, checkedAt, sourceUpdatedAt, url) {
  if (value !== undefined && value !== null) {
    return { ...value, status: 'current', checkedAt, lastSuccessfulCheck: checkedAt, ...(sourceUpdatedAt ? { sourceUpdatedAt } : {}), url };
  }
  if (previous && previous.value !== undefined) return { ...previous, status: 'stale', lastSuccessfulCheck: previous.lastSuccessfulCheck || previous.checkedAt, checkedAt };
  if (previous && previous.status === 'stale') return { ...previous, checkedAt };
  return { value: null, status: 'unavailable', checkedAt, url };
}

export function latestMainRun(runs, workflowFile) {
  return (runs || [])
    .filter((run) => run.path === '.github/workflows/' + workflowFile && run.head_branch === 'main')
    .sort((left, right) => Date.parse(right.updated_at || right.created_at) - Date.parse(left.updated_at || left.created_at))[0] || null;
}

export function releaseEvidence(assets) {
  const names = (assets || []).map((asset) => asset.name.toLowerCase());
  const has = (pattern) => names.some((name) => pattern.test(name));
  return {
    sha256Manifest: has(/^sha256sums\.txt$/),
    sigstoreManifestBundle: has(/sha256sums\.txt.*sigstore|sigstore.*sha256sums/),
    spdxSbom: has(/sbom.*\.spdx\.json$|\.spdx\.json$/),
    cyclonedxSbom: has(/sbom.*\.cdx\.json$|\.cdx\.json$/),
    provenanceBundle: has(/provenance.*(\.json|\.bundle)|attestation.*(\.json|\.bundle)|\.intoto\.jsonl$/),
  };
}

async function readPrevious() {
  try { return JSON.parse(await readFile(outputPath, 'utf8')); } catch { return null; }
}

async function getJson(url) {
  const response = await fetch(url, {
    headers: { Accept: 'application/json', 'User-Agent': 'Minomeet-Site-Metrics' },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error('HTTP ' + response.status);
  return response.json();
}

async function getText(url) {
  const response = await fetch(url, {
    headers: { Accept: 'text/html', 'User-Agent': 'Minomeet-Site-Metrics' },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error('HTTP ' + response.status);
  return response.text();
}

async function capture(url, kind = 'json') {
  try { return { ok: true, value: await (kind === 'text' ? getText(url) : getJson(url)) }; }
  catch (error) { return { ok: false, error: error instanceof Error ? error.message : 'Request failed' }; }
}

export async function updateMetrics(fetchCapture = capture) {
  const previous = await readPrevious();
  const checkedAt = new Date().toISOString();
  const [scorecardResult, bestPracticesResult, overallResult, frontendResult, backendResult, reuseResult, workflowsResult, releaseResult] = await Promise.all([
    fetchCapture(sourceUrls.scorecard),
    fetchCapture(sourceUrls.bestPractices),
    fetchCapture(sourceUrls.coverage),
    fetchCapture(sourceUrls.coverage + '&flag=frontend'),
    fetchCapture(sourceUrls.coverage + '&flag=backend'),
    fetchCapture(sourceUrls.reuse, 'text'),
    fetchCapture(sourceUrls.workflows),
    fetchCapture(sourceUrls.release),
  ]);

  const score = scorecardResult.ok ? Number(scorecardResult.value.score) : null;
  const scorecard = record(previous?.metrics?.scorecard, Number.isFinite(score) && score >= 0 && score <= 10 ? { value: score, max: 10 } : null,
    checkedAt, scorecardResult.ok ? scorecardResult.value.date : null, 'https://github.com/ossf/scorecard');

  const level = bestPracticesResult.ok ? bestPracticesResult.value.badge_level : null;
  const bestPractices = record(previous?.metrics?.bestPractices, ['passing', 'silver', 'gold'].includes(level)
    ? { value: level[0].toUpperCase() + level.slice(1) } : null, checkedAt,
  bestPracticesResult.ok ? bestPracticesResult.value.updated_at : null, 'https://www.bestpractices.dev/projects/17654');

  function coverageRecord(result, previousRecord, url) {
    const source = result.ok ? result.value.totals : null;
    const value = source && Number.isFinite(Number(source.coverage)) && Number(source.coverage) >= 0 && Number(source.coverage) <= 100
      && Number.isFinite(Number(source.lines)) && Number.isFinite(Number(source.hits))
      ? { value: Number(source.coverage), lines: Number(source.lines), coveredLines: Number(source.hits), files: Number(source.files) }
      : null;
    return record(previousRecord, value, checkedAt, null, url);
  }
  const coverage = {
    overall: coverageRecord(overallResult, previous?.metrics?.coverage?.overall, 'https://app.codecov.io/gh/' + repository),
    frontend: coverageRecord(frontendResult, previous?.metrics?.coverage?.frontend, 'https://app.codecov.io/gh/' + repository + '/flags/frontend'),
    backend: coverageRecord(backendResult, previous?.metrics?.coverage?.backend, 'https://app.codecov.io/gh/' + repository + '/flags/backend'),
  };

  const reuseText = reuseResult.ok ? reuseResult.value : '';
  const reuseMatch = reuseText.match(/Files with copyright information:\s*(\d+)\s*\/\s*(\d+)[\s\S]*?Files with license information:\s*(\d+)\s*\/\s*(\d+)[\s\S]*?compliant with version\s+([\d.]+)/i);
  const reuse = record(previous?.metrics?.reuse, reuseMatch
    ? { value: true, filesWithCopyright: Number(reuseMatch[1]), totalFiles: Number(reuseMatch[2]), filesWithLicense: Number(reuseMatch[3]), reuseSpec: reuseMatch[5] }
    : null, checkedAt, null, 'https://api.reuse.software/info/github.com/' + repository);

  let workflows;
  if (workflowsResult.ok && Array.isArray(workflowsResult.value.workflow_runs)) {
    workflows = workflowFiles.map(([id, file, label]) => {
      const run = latestMainRun(workflowsResult.value.workflow_runs, file);
      return {
        id,
        label,
        status: run ? 'current' : 'unavailable',
        conclusion: run?.conclusion || run?.status || 'unavailable',
        checkedAt,
        sourceUpdatedAt: run?.updated_at || null,
        commit: run?.head_sha || null,
        url: run?.html_url || 'https://github.com/' + repository + '/actions/workflows/' + file,
      };
    });
  } else {
    workflows = (previous?.metrics?.workflows || workflowFiles.map(([id, , label]) => ({ id, label, conclusion: 'unavailable', url: 'https://github.com/' + repository + '/actions' })))
      .map((run) => ({ ...run, status: run.conclusion && run.conclusion !== 'unavailable' ? 'stale' : 'unavailable', checkedAt }));
  }

  let latestRelease;
  if (releaseResult.ok && !releaseResult.value.draft && !releaseResult.value.prerelease && /^v\d+\.\d+\.\d+$/.test(releaseResult.value.tag_name || '')) {
    const release = releaseResult.value;
    const assets = (release.assets || []).map((asset) => ({ name: asset.name, size: asset.size, url: asset.browser_download_url }));
    latestRelease = {
      status: 'current',
      version: release.tag_name,
      publishedAt: release.published_at,
      checkedAt,
      url: release.html_url,
      assets,
      evidence: releaseEvidence(assets),
    };
  } else if (previous?.metrics?.latestRelease) {
    latestRelease = { ...previous.metrics.latestRelease, status: 'stale', checkedAt };
  } else {
    latestRelease = { status: 'unavailable', checkedAt, version: null, url: 'https://github.com/' + repository + '/releases' };
  }

  const metrics = { scorecard, bestPractices, coverage, reuse, workflows, latestRelease };
  const data = { schemaVersion: 1, repository, generatedAt: checkedAt, metrics };
  await writeFile(outputPath, JSON.stringify(data, null, 2) + '\n');
  const fresh = [scorecard, bestPractices, coverage.overall, coverage.frontend, coverage.backend, reuse, ...workflows, latestRelease].filter((item) => item.status === 'current').length;
  console.log('Security metrics refreshed: ' + fresh + ' current; ' + (13 - fresh) + ' stale or unavailable.');
  console.log('Wrote site/security-metrics.json (' + checkedAt + ').');
  return data;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) await updateMetrics();
