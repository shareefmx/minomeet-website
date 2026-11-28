import { describe, expect, test } from 'bun:test';
import {
  extractPublishedChecksum,
  fetchLatestRelease,
  formatBytes,
  isAllowedReleaseHost,
  pickMacArm64Dmg,
  resolveReleasePick,
  type GitHubRelease,
} from '../src/lib/releases';

describe('isAllowedReleaseHost', () => {
  test('allows HTTPS URLs on github.com and objects.githubusercontent.com', () => {
    expect(isAllowedReleaseHost('https://github.com/shareefmx/Minomeet-Desktop-Application/releases')).toBe(true);
    expect(isAllowedReleaseHost('https://objects.githubusercontent.com/github-production-release-asset/foo.dmg')).toBe(true);
  });

  test('rejects HTTP, subdomains, and arbitrary external hosts', () => {
    expect(isAllowedReleaseHost('http://github.com/shareefmx/Minomeet')).toBe(false);
    expect(isAllowedReleaseHost('https://evil-github.com/file.dmg')).toBe(false);
    expect(isAllowedReleaseHost('https://release-assets.githubusercontent.com/file.dmg')).toBe(false);
    expect(isAllowedReleaseHost('https://example.com/minomeet.dmg')).toBe(false);
    expect(isAllowedReleaseHost('not-a-url')).toBe(false);
  });
});

describe('pickMacArm64Dmg', () => {
  test('selects the aarch64/arm64 .dmg when multiple macOS installers exist', () => {
    const release: GitHubRelease = {
      tag_name: 'v1.2.3',
      name: 'Release v1.2.3',
      published_at: '2026-10-01T00:00:00Z',
      html_url: 'https://github.com/shareefmx/Minomeet-Desktop-Application/releases/tag/v1.2.3',
      body: 'Checksum: `aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa  Minomeet_1.2.3_aarch64.dmg`',
      assets: [
        {
          name: 'Minomeet_1.2.3_x64.dmg',
          browser_download_url:
            'https://github.com/shareefmx/Minomeet-Desktop-Application/releases/download/v1.2.3/Minomeet_1.2.3_x64.dmg',
          size: 120_000_000,
        },
        {
          name: 'Minomeet_1.2.3_aarch64.dmg',
          browser_download_url:
            'https://github.com/shareefmx/Minomeet-Desktop-Application/releases/download/v1.2.3/Minomeet_1.2.3_aarch64.dmg',
          size: 115_000_000,
        },
      ],
    };

    const picked = pickMacArm64Dmg(release);
    expect(picked).not.toBeNull();
    expect(picked?.name).toBe('Minomeet_1.2.3_aarch64.dmg');
    expect(picked?.checksum).toBe(
      'aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa'
    );
  });

  test('returns null when only x64/Intel dmg is published', () => {
    const release: GitHubRelease = {
      tag_name: 'v1.2.3',
      name: 'Release v1.2.3',
      published_at: '2026-10-01T00:00:00Z',
      html_url: 'https://github.com/shareefmx/Minomeet-Desktop-Application/releases/tag/v1.2.3',
      body: null,
      assets: [
        {
          name: 'Minomeet_1.2.3_x64.dmg',
          browser_download_url:
            'https://github.com/shareefmx/Minomeet-Desktop-Application/releases/download/v1.2.3/Minomeet_1.2.3_x64.dmg',
          size: 120_000_000,
        },
      ],
    };
    expect(pickMacArm64Dmg(release)).toBeNull();
  });

  test('returns null when release has no dmg assets', () => {
    const release: GitHubRelease = {
      tag_name: 'v1.2.2',
      name: 'v1.2.2',
      published_at: '2026-09-04T04:26:48Z',
      html_url: 'https://github.com/shareefmx/Minomeet-Desktop-Application/releases/tag/v1.2.2',
      body: null,
      assets: [],
    };

    const result = resolveReleasePick(release);
    expect(result.status).toBe('no-installer');
    expect(result.macArm64Dmg).toBeNull();
    expect(result.windowsAvailable).toBe(false);
    expect(result.linuxAvailable).toBe(false);
  });

  test('rejects arm64 dmg hosted on untrusted domain', () => {
    const release: GitHubRelease = {
      tag_name: 'v1.2.3',
      name: 'v1.2.3',
      published_at: '2026-10-01T00:00:00Z',
      html_url: 'https://github.com/shareefmx/Minomeet-Desktop-Application/releases/tag/v1.2.3',
      body: null,
      assets: [
        {
          name: 'Minomeet_1.2.3_arm64.dmg',
          browser_download_url: 'https://untrusted.example.com/Minomeet_1.2.3_arm64.dmg',
          size: 100_000_000,
        },
      ],
    };
    expect(pickMacArm64Dmg(release)).toBeNull();
  });
});

describe('extractPublishedChecksum & formatBytes', () => {
  test('extracts sha256 digest when published on asset and returns null otherwise', () => {
    const withDigest = extractPublishedChecksum(
      {
        name: 'Minomeet_arm64.dmg',
        browser_download_url: 'https://github.com/shareefmx/Minomeet/releases/download/v1/Minomeet_arm64.dmg',
        size: 10,
        digest: 'sha256:bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb',
      },
      null
    );
    expect(withDigest).toBe('bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb');

    const withoutDigest = extractPublishedChecksum(
      {
        name: 'Minomeet_arm64.dmg',
        browser_download_url: 'https://github.com/shareefmx/Minomeet/releases/download/v1/Minomeet_arm64.dmg',
        size: 10,
      },
      'No hashes published'
    );
    expect(withoutDigest).toBeNull();
  });

  test('formats byte sizes readably', () => {
    expect(formatBytes(0)).toBe('0 B');
    expect(formatBytes(1024 * 1024 * 112)).toBe('112.0 MB');
  });
});

describe('fetchLatestRelease error handling', () => {
  test('falls back safely on GitHub rate limit (403 / 429)', async () => {
    const mockRateLimitFetch = (async () =>
      new Response(JSON.stringify({ message: 'API rate limit exceeded' }), {
        status: 403,
      })) as unknown as typeof fetch;

    const result = await fetchLatestRelease(mockRateLimitFetch);
    expect(result.status).toBe('fallback');
    expect(result.errorReason).toBe('rate_limited');
    expect(result.macArm64Dmg).toBeNull();
    expect(result.releasePageUrl).toBe(
      'https://github.com/shareefmx/Minomeet-Desktop-Application/releases'
    );
  });

  test('falls back safely when offline / network throws', async () => {
    const mockOfflineFetch = (async () => {
      throw new Error('Network unreachable');
    }) as unknown as typeof fetch;

    const result = await fetchLatestRelease(mockOfflineFetch);
    expect(result.status).toBe('fallback');
    expect(result.errorReason).toBe('network_error');
    expect(result.macArm64Dmg).toBeNull();
  });
});
