/*! Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE. */
import assert from 'node:assert/strict';
import { latestMainRun, record, releaseEvidence } from './update-security-metrics.mjs';

const checkedAt = '2026-12-10T00:00:00.000Z';
const fresh = record(null, { value: 7.1 }, checkedAt, '2026-12-09T00:00:00.000Z', 'https://example.test/score');
assert.equal(fresh.status, 'current');
assert.equal(fresh.value, 7.1);
assert.equal(fresh.sourceUpdatedAt, '2026-12-09T00:00:00.000Z');

const stale = record(fresh, null, checkedAt, null, 'https://example.test/score');
assert.equal(stale.status, 'stale');
assert.equal(stale.value, 7.1);
assert.equal(record(null, null, checkedAt, null, 'https://example.test/score').status, 'unavailable');

const runs = [
  { path: '.github/workflows/build-test.yml', head_branch: 'fix/branch', updated_at: '2026-12-10T09:00:00Z', conclusion: 'failure' },
  { path: '.github/workflows/build-test.yml', head_branch: 'main', updated_at: '2026-12-10T08:00:00Z', conclusion: 'success' },
  { path: '.github/workflows/build-test.yml', head_branch: 'main', updated_at: '2026-12-10T10:00:00Z', conclusion: 'failure' },
];
assert.equal(latestMainRun(runs, 'build-test.yml').conclusion, 'failure');
assert.equal(latestMainRun(runs, 'security.yml'), null);

const evidence = releaseEvidence([
  { name: 'SHA256SUMS.txt' },
  { name: 'SHA256SUMS.txt.sigstore.json' },
  { name: 'minomeet-sbom.spdx.json' },
  { name: 'minomeet-sbom.cdx.json' },
  { name: 'minomeet-v0.1.31-provenance.sigstore.json' },
]);
assert.deepEqual(evidence, {
  sha256Manifest: true,
  sigstoreManifestBundle: true,
  spdxSbom: true,
  cyclonedxSbom: true,
  provenanceBundle: true,
});
assert.equal(releaseEvidence([{ name: 'latest.json.sig' }]).sha256Manifest, false);
console.log('Security metrics: 10 assertions passed.');
