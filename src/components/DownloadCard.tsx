'use client';

import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Laptop,
  ShieldAlert,
} from 'lucide-react';
import { siteConfig } from '@/config/site.config';
import {
  detectClientOS,
  fetchLatestRelease,
  RELEASE_CACHE_KEY,
  RELEASE_CACHE_TTL_MS,
  type ClientOS,
  type ReleasePickResult,
} from '@/lib/releases';

interface DownloadCardProps {
  initialRelease: ReleasePickResult;
  headingAs?: 'h2' | 'h3';
}

interface CachedReleaseEntry {
  fetchedAt: number;
  data: ReleasePickResult;
}

export function DownloadCard({
  initialRelease,
  headingAs = 'h3',
}: DownloadCardProps) {
  const CardHeading = headingAs;
  const SubHeading = headingAs === 'h2' ? 'h3' : 'h4';
  const [release, setRelease] = useState<ReleasePickResult>(initialRelease);
  const [clientOS, setClientOS] = useState<ClientOS>('unknown');

  useEffect(() => {
    setClientOS(
      detectClientOS(
        typeof navigator !== 'undefined' ? navigator.userAgent : '',
        typeof navigator !== 'undefined' ? navigator.platform : ''
      )
    );

    let cancelled = false;

    const loadLatest = async () => {
      try {
        const raw = window.localStorage.getItem(RELEASE_CACHE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as CachedReleaseEntry;
          if (
            parsed &&
            typeof parsed.fetchedAt === 'number' &&
            Date.now() - parsed.fetchedAt < RELEASE_CACHE_TTL_MS &&
            parsed.data
          ) {
            if (!cancelled) {
              setRelease(parsed.data);
            }
            return;
          }
        }
      } catch {
        // Ignore storage access failures in private browsing or locked-down contexts.
      }

      const fresh = await fetchLatestRelease();
      if (cancelled) return;

      if (fresh.status !== 'fallback') {
        setRelease(fresh);
        try {
          const entry: CachedReleaseEntry = {
            fetchedAt: Date.now(),
            data: fresh,
          };
          window.localStorage.setItem(RELEASE_CACHE_KEY, JSON.stringify(entry));
        } catch {
          // Ignore storage quota or security errors.
        }
      }
    };

    void loadLatest();
    return () => {
      cancelled = true;
    };
  }, []);

  const hasDmg = release.status === 'available' && release.macArm64Dmg !== null;

  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {/* Primary macOS Card */}
      <div className="rounded-window border border-surface-border bg-white p-6 shadow-window sm:p-8 lg:col-span-2">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800">
            <Laptop className="h-3.5 w-3.5" aria-hidden="true" />
            <span>macOS (Apple Silicon)</span>
          </div>

          {release.version ? (
            <span className="rounded-full border border-surface-border bg-surface-subtle px-3 py-1 font-mono text-xs font-medium text-ink-primary">
              {release.version}
              {release.publishedDateFormatted
                ? ` · ${release.publishedDateFormatted}`
                : ''}
            </span>
          ) : (
            <span className="rounded-full border border-surface-border bg-surface-subtle px-3 py-1 text-xs font-medium text-gray-600">
              Releases on GitHub
            </span>
          )}
        </div>

        {clientOS !== 'unknown' && clientOS !== 'macos' && (
          <div className="mt-4 rounded-xl border border-brand-200 bg-brand-50/70 px-4 py-3 text-xs text-brand-900">
            You appear to be browsing from{' '}
            <strong className="font-semibold">
              {clientOS === 'windows' ? 'Windows' : 'Linux'}
            </strong>
            . Desktop installers are currently available for{' '}
            <strong className="font-semibold">macOS (Apple Silicon)</strong>; Windows and
            Linux builds are marked Coming soon.
          </div>
        )}

        {hasDmg && release.macArm64Dmg ? (
          <>
            <CardHeading className="mt-5 text-2xl font-bold tracking-tight text-ink-primary">
              Download {siteConfig.fullName} for Mac
            </CardHeading>
            <p className="mt-2 text-sm text-gray-600">
              Direct download hosted on GitHub Releases. Free and open source under the{' '}
              {siteConfig.license} license.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <a
                href={release.macArm64Dmg.downloadUrl}
                rel="noopener noreferrer"
                className="btn-brand inline-flex items-center gap-2.5 rounded-2xl px-6 py-3.5 text-sm font-semibold"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download {release.macArm64Dmg.name}</span>
              </a>

              <a
                href={release.releasePageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-2xl border border-surface-border bg-white px-4 py-3.5 text-sm font-semibold text-ink-primary transition-colors hover:bg-surface-subtle"
              >
                <span>View Release Notes</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <dl className="mt-6 grid gap-3 rounded-card border border-surface-border bg-surface-subtle p-4 text-xs sm:grid-cols-3">
              <div>
                <dt className="font-medium text-gray-600">Installer File</dt>
                <dd className="mt-1 truncate font-mono font-semibold text-ink-primary">
                  {release.macArm64Dmg.name}
                </dd>
              </div>
              <div>
                <dt className="font-medium text-gray-600">File Size</dt>
                <dd className="mt-1 font-semibold text-ink-primary">
                  {release.macArm64Dmg.sizeFormatted}
                </dd>
              </div>
              <div>
                <dt className="font-medium text-gray-600">Release Date</dt>
                <dd className="mt-1 font-semibold text-ink-primary">
                  {release.publishedDateFormatted || 'See GitHub release'}
                </dd>
              </div>
              {release.macArm64Dmg.checksum && (
                <div className="sm:col-span-3">
                  <dt className="font-medium text-gray-600">SHA-256 Checksum</dt>
                  <dd className="mt-1 break-all font-mono text-[11px] text-ink-primary">
                    {release.macArm64Dmg.checksum}
                  </dd>
                </div>
              )}
            </dl>
          </>
        ) : (
          <>
            <CardHeading className="mt-5 text-2xl font-bold tracking-tight text-ink-primary">
              No installer published yet
            </CardHeading>
            <p className="mt-2 text-sm leading-relaxed text-gray-600">
              {release.version
                ? `Release ${release.version} does not include an Apple Silicon .dmg installer asset yet. Visit the GitHub Releases page for available release files or updates.`
                : 'Release asset metadata could not be loaded or no Apple Silicon .dmg installer is published yet. Check the GitHub Releases page for the latest builds.'}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={release.releasePageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-brand inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold"
              >
                <span>Open GitHub Releases</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-2xl border border-surface-border bg-white px-5 py-3.5 text-sm font-semibold text-ink-primary transition-colors hover:bg-surface-subtle"
              >
                <span>View Source on GitHub</span>
              </a>
            </div>
          </>
        )}

        <div className="mt-6 grid gap-6 border-t border-surface-border pt-6 sm:grid-cols-2">
          <div>
            <SubHeading className="text-xs font-semibold uppercase tracking-wider text-ink-primary">
              Requirements
            </SubHeading>
            <ul className="mt-2.5 space-y-1.5 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-700"
                  aria-hidden="true"
                />
                <span>Mac with Apple Silicon</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-brand-700"
                  aria-hidden="true"
                />
                <span>Microphone &amp; Screen/System Audio permission for recording</span>
              </li>
            </ul>
          </div>

          <div>
            <SubHeading className="text-xs font-semibold uppercase tracking-wider text-ink-primary">
              Install steps
            </SubHeading>
            <ol className="mt-2.5 list-inside list-decimal space-y-1.5 text-sm text-gray-600">
              <li>Open the downloaded Apple Silicon `.dmg` file.</li>
              <li>Drag {siteConfig.appName} into your Applications folder.</li>
              <li>Launch {siteConfig.appName} and pick a local model or API key.</li>
            </ol>
          </div>
        </div>

        {!siteConfig.isNotarized && (
          <div className="mt-6 flex items-start gap-3 rounded-card border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-950">
            <ShieldAlert
              className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
              aria-hidden="true"
            />
            <div>
              <strong className="font-semibold">macOS Gatekeeper note:</strong> Unsigned or
              non-notarized builds may trigger a macOS warning on first launch. Right-click (or
              Control-click) the app in Applications and select <strong>Open</strong>, or allow
              it under <em>System Settings &rarr; Privacy &amp; Security</em>.
            </div>
          </div>
        )}
      </div>

      {/* Other Platforms Card */}
      <div className="flex flex-col justify-between gap-5 rounded-window border border-surface-border bg-surface-subtle p-6 sm:p-8">
        <div>
          <CardHeading className="text-lg font-bold text-ink-primary">
            Other platforms
          </CardHeading>
          <p className="mt-1.5 text-sm text-gray-600">
            Built on Tauri v2, Rust, and Next.js. Desktop packages for additional operating
            systems will appear here once published in GitHub Releases.
          </p>

          <div className="mt-5 space-y-3">
            <div className="rounded-card border border-surface-border bg-white p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-ink-primary">Windows</span>
                <span className="inline-flex items-center gap-1 rounded-full border border-surface-border bg-surface-subtle px-2.5 py-0.5 text-xs font-medium text-gray-600">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  <span>{release.windowsAvailable ? 'Available on GitHub' : 'Coming soon'}</span>
                </span>
              </div>
              <p className="mt-1.5 text-xs text-gray-600">
                {release.windowsAvailable
                  ? 'Installer asset detected in the latest GitHub release.'
                  : 'Installer not published in releases yet.'}
              </p>
            </div>

            <div className="rounded-card border border-surface-border bg-white p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-ink-primary">Linux</span>
                <span className="inline-flex items-center gap-1 rounded-full border border-surface-border bg-surface-subtle px-2.5 py-0.5 text-xs font-medium text-gray-600">
                  <Clock className="h-3 w-3" aria-hidden="true" />
                  <span>{release.linuxAvailable ? 'Available on GitHub' : 'Coming soon'}</span>
                </span>
              </div>
              <p className="mt-1.5 text-xs text-gray-600">
                {release.linuxAvailable
                  ? 'Installer asset detected in the latest GitHub release.'
                  : 'Installer not published in releases yet.'}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-start gap-2.5 rounded-card border border-surface-border bg-white p-3.5 text-xs text-gray-600">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
          <p>
            All official installers are downloaded exclusively from{' '}
            <span className="font-mono text-ink-primary">github.com</span> or{' '}
            <span className="font-mono text-ink-primary">objects.githubusercontent.com</span>.
          </p>
        </div>
      </div>
    </div>
  );
}
