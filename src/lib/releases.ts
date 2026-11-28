import { siteConfig } from '@/config/site.config';

export interface GitHubReleaseAsset {
  name: string;
  browser_download_url: string;
  size: number;
  content_type?: string;
  digest?: string | null;
}

export interface GitHubRelease {
  tag_name: string;
  name: string | null;
  published_at: string | null;
  html_url: string;
  body: string | null;
  draft?: boolean;
  prerelease?: boolean;
  assets: GitHubReleaseAsset[];
}

export interface SelectedDmgAsset {
  name: string;
  downloadUrl: string;
  sizeBytes: number;
  sizeFormatted: string;
  checksum: string | null;
}

export interface ReleasePickResult {
  status: 'available' | 'no-installer' | 'fallback';
  version: string | null;
  releaseName: string | null;
  publishedAt: string | null;
  publishedDateFormatted: string | null;
  releasePageUrl: string;
  macArm64Dmg: SelectedDmgAsset | null;
  windowsAvailable: boolean;
  linuxAvailable: boolean;
  errorReason: string | null;
}

export type ClientOS = 'macos' | 'windows' | 'linux' | 'unknown';

const ALLOWED_DOWNLOAD_HOSTS = new Set([
  'github.com',
  'objects.githubusercontent.com',
]);

export const RELEASE_CACHE_KEY = 'minomeet_latest_release_cache_v1';
export const RELEASE_CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours

/**
 * Strictly validates that an external download or release URL uses HTTPS
 * and points solely to github.com or objects.githubusercontent.com.
 */
export function isAllowedReleaseHost(rawUrl: string): boolean {
  if (!rawUrl || typeof rawUrl !== 'string') return false;
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== 'https:') return false;
    return ALLOWED_DOWNLOAD_HOSTS.has(parsed.hostname.toLowerCase());
  } catch {
    return false;
  }
}

export function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  let value = bytes;
  let idx = 0;
  while (value >= 1024 && idx < units.length - 1) {
    value /= 1024;
    idx += 1;
  }
  const decimals = idx >= 2 ? 1 : 0;
  return `${value.toFixed(decimals)} ${units[idx]}`;
}

export function formatReleaseDate(isoDate: string | null | undefined): string | null {
  if (!isoDate) return null;
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}

/**
 * Extracts a published SHA-256 checksum for an asset ONLY if present in the
 * asset's GitHub digest field or explicitly published alongside the filename in release notes.
 */
export function extractPublishedChecksum(
  asset: GitHubReleaseAsset,
  releaseBody: string | null | undefined
): string | null {
  if (asset.digest && /^sha256:[a-f0-9]{64}$/i.test(asset.digest.trim())) {
    return asset.digest.trim().replace(/^sha256:/i, '').toLowerCase();
  }

  if (releaseBody) {
    const escapedName = asset.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const lineMatch = releaseBody.match(
      new RegExp(`([a-f0-9]{64})\\s+\\*?${escapedName}`, 'i')
    );
    if (lineMatch?.[1]) {
      return lineMatch[1].toLowerCase();
    }
    const reverseMatch = releaseBody.match(
      new RegExp(`${escapedName}[^\\n]{0,40}?([a-f0-9]{64})`, 'i')
    );
    if (reverseMatch?.[1]) {
      return reverseMatch[1].toLowerCase();
    }
  }

  return null;
}

/**
 * Picks the Apple Silicon (arm64 / aarch64) .dmg asset from a GitHub release.
 * Rejects x64/Intel-only DMGs and rejects any URL outside github.com or objects.githubusercontent.com.
 */
export function pickMacArm64Dmg(release: GitHubRelease | null | undefined): SelectedDmgAsset | null {
  if (!release || !Array.isArray(release.assets) || release.assets.length === 0) {
    return null;
  }

  const dmgAssets = release.assets.filter(
    (asset) =>
      typeof asset.name === 'string' &&
      asset.name.toLowerCase().endsWith('.dmg') &&
      isAllowedReleaseHost(asset.browser_download_url)
  );

  if (dmgAssets.length === 0) return null;

  const isArm64Name = (name: string) =>
    /(aarch64|arm64|apple[-_]?silicon)/i.test(name);
  const isUniversalName = (name: string) => /universal/i.test(name);
  const isIntelOnlyName = (name: string) =>
    /(x86_64|x64|amd64|intel)/i.test(name) && !isArm64Name(name) && !isUniversalName(name);

  const chosen =
    dmgAssets.find((a) => isArm64Name(a.name)) ||
    dmgAssets.find((a) => isUniversalName(a.name)) ||
    dmgAssets.find((a) => !isIntelOnlyName(a.name));

  if (!chosen) return null;

  return {
    name: chosen.name,
    downloadUrl: chosen.browser_download_url,
    sizeBytes: chosen.size,
    sizeFormatted: formatBytes(chosen.size),
    checksum: extractPublishedChecksum(chosen, release.body),
  };
}

function hasValidPlatformAsset(
  assets: GitHubReleaseAsset[] | undefined,
  extRegex: RegExp
): boolean {
  if (!Array.isArray(assets)) return false;
  return assets.some(
    (a) => extRegex.test(a.name) && isAllowedReleaseHost(a.browser_download_url)
  );
}

/**
 * Converts a GitHub release response (or null on error/offline/rate limit)
 * into a safe UI-ready download state without ever inventing files or versions.
 */
export function resolveReleasePick(
  release: GitHubRelease | null,
  errorReason: string | null = null
): ReleasePickResult {
  const defaultReleasesUrl = siteConfig.repo.releasesUrl;

  if (!release) {
    return {
      status: 'fallback',
      version: null,
      releaseName: null,
      publishedAt: null,
      publishedDateFormatted: null,
      releasePageUrl: defaultReleasesUrl,
      macArm64Dmg: null,
      windowsAvailable: false,
      linuxAvailable: false,
      errorReason,
    };
  }

  const safeReleasePageUrl = isAllowedReleaseHost(release.html_url)
    ? release.html_url
    : defaultReleasesUrl;
  const macArm64Dmg = pickMacArm64Dmg(release);
  const windowsAvailable = hasValidPlatformAsset(release.assets, /\.(exe|msi)$/i);
  const linuxAvailable = hasValidPlatformAsset(
    release.assets,
    /\.(AppImage|deb|rpm)$/i
  );

  return {
    status: macArm64Dmg ? 'available' : 'no-installer',
    version: release.tag_name || null,
    releaseName: release.name || release.tag_name || null,
    publishedAt: release.published_at || null,
    publishedDateFormatted: formatReleaseDate(release.published_at),
    releasePageUrl: safeReleasePageUrl,
    macArm64Dmg,
    windowsAvailable,
    linuxAvailable,
    errorReason: null,
  };
}

/**
 * Fetches latest GitHub release safely. Never throws; returns fallback state on
 * offline, timeout, or GitHub API rate limit (403/429).
 */
export async function fetchLatestRelease(
  fetchImpl: typeof fetch = fetch,
  apiUrl: string = siteConfig.repo.apiLatestUrl
): Promise<ReleasePickResult> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const response = await fetchImpl(apiUrl, {
      headers: {
        Accept: 'application/vnd.github+json',
      },
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (response.status === 403 || response.status === 429) {
      return resolveReleasePick(null, 'rate_limited');
    }

    if (!response.ok) {
      return resolveReleasePick(null, `http_${response.status}`);
    }

    const data = (await response.json()) as GitHubRelease;
    if (!data || typeof data.tag_name !== 'string') {
      return resolveReleasePick(null, 'invalid_payload');
    }

    return resolveReleasePick(data);
  } catch {
    return resolveReleasePick(null, 'network_error');
  }
}

export interface ChangelogReleaseItem {
  tagName: string;
  title: string;
  publishedAt: string | null;
  publishedDateFormatted: string | null;
  htmlUrl: string;
  body: string;
  assets: SelectedDmgAsset[];
}

export interface ChangelogFetchResult {
  releases: ChangelogReleaseItem[];
  source: 'github' | 'fallback';
}

export async function fetchReleasesList(
  fetchImpl: typeof fetch = fetch,
  apiUrl: string = `${siteConfig.repo.apiReleasesUrl}?per_page=15`
): Promise<ChangelogFetchResult> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 5000);
    const response = await fetchImpl(apiUrl, {
      headers: {
        Accept: 'application/vnd.github+json',
      },
      signal: controller.signal,
    });
    clearTimeout(timer);

    if (!response.ok) {
      return { releases: [], source: 'fallback' };
    }

    const raw = (await response.json()) as GitHubRelease[];
    if (!Array.isArray(raw)) {
      return { releases: [], source: 'fallback' };
    }

    const releases: ChangelogReleaseItem[] = raw
      .filter((r) => !r.draft && typeof r.tag_name === 'string')
      .map((r) => {
        const safeUrl = isAllowedReleaseHost(r.html_url)
          ? r.html_url
          : siteConfig.repo.releasesUrl;
        const dmg = pickMacArm64Dmg(r);
        return {
          tagName: r.tag_name,
          title: r.name || r.tag_name,
          publishedAt: r.published_at,
          publishedDateFormatted: formatReleaseDate(r.published_at),
          htmlUrl: safeUrl,
          body: r.body || '',
          assets: dmg ? [dmg] : [],
        };
      });

    return { releases, source: 'github' };
  } catch {
    return { releases: [], source: 'fallback' };
  }
}

/**
 * Pure OS detection from userAgent/platform strings (safe in SSR and browser).
 */
export function detectClientOS(
  userAgent: string = '',
  platform: string = ''
): ClientOS {
  const combined = `${userAgent} ${platform}`.toLowerCase();
  if (!combined.trim()) return 'unknown';

  // Mobile iOS devices identify with Mac-like tokens sometimes; exclude iPhone/iPad
  if (/(iphone|ipad|ipod|android)/.test(combined)) {
    if (/android/.test(combined)) return 'unknown';
    return 'unknown';
  }

  if (/(macintosh|mac os x|macintel|darwin)/.test(combined)) {
    return 'macos';
  }

  if (/(win32|win64|windows|wow64)/.test(combined)) {
    return 'windows';
  }

  if (/(linux|x11|ubuntu|fedora|debian)/.test(combined)) {
    return 'linux';
  }

  return 'unknown';
}
