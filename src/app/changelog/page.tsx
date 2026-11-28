import type { Metadata } from 'next';
import Link from 'next/link';
import { ExternalLink, Tag } from 'lucide-react';
import { canonicalUrl, siteConfig } from '@/config/site.config';
import { fetchReleasesList } from '@/lib/releases';

export const metadata: Metadata = {
  title: 'Changelog',
  description: `GitHub release history for ${siteConfig.fullName}.`,
  alternates: {
    canonical: canonicalUrl('/changelog/'),
  },
};

export default async function ChangelogPage() {
  const { releases, source } = await fetchReleasesList();

  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="mb-10">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
          Release History
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
          {siteConfig.fullName} Changelog
        </h1>
        <p className="mt-2 text-base text-gray-600">
          Releases fetched from{' '}
          <a
            href={siteConfig.repo.releasesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-brand-700 underline underline-offset-2 hover:text-brand-800"
          >
            {siteConfig.repo.owner}/{siteConfig.repo.name}
          </a>{' '}
          on GitHub.
        </p>
      </div>

      {source === 'fallback' || releases.length === 0 ? (
        <div className="rounded-window border border-surface-border bg-white p-8 shadow-soft">
          <h2 className="text-xl font-bold text-ink-primary">
            View releases directly on GitHub
          </h2>
          <p className="mt-2 text-sm text-gray-600">
            Release history could not be loaded at build time (offline or GitHub API rate limit).
            Open the official GitHub Releases page to inspect every version and release note.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={siteConfig.repo.releasesUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-brand inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold"
            >
              <span>Open GitHub Releases</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
            <Link
              href="/download"
              className="inline-flex items-center rounded-2xl border border-surface-border bg-white px-5 py-3 text-sm font-semibold text-ink-primary hover:bg-surface-subtle"
            >
              Go to Download
            </Link>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {releases.map((rel) => (
            <article
              key={rel.tagName}
              className="rounded-window border border-surface-border bg-white p-6 shadow-soft sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 font-mono text-xs font-semibold text-brand-800">
                  <Tag className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{rel.tagName}</span>
                </div>
                <span className="text-xs font-medium text-gray-600">
                  {rel.publishedDateFormatted || 'Release date on GitHub'}
                </span>
              </div>

              <h2 className="mt-4 text-xl font-bold text-ink-primary">{rel.title}</h2>

              {rel.body && (
                <pre className="mt-4 whitespace-pre-wrap rounded-card border border-surface-border bg-surface-subtle p-4 font-sans text-xs leading-relaxed text-gray-700">
                  {rel.body}
                </pre>
              )}

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={rel.htmlUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-700 hover:text-brand-800"
                >
                  <span>View release on GitHub</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                {rel.assets[0] && (
                  <a
                    href={rel.assets[0].downloadUrl}
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-surface-border bg-surface-subtle px-3 py-1.5 text-xs font-semibold text-ink-primary hover:bg-white"
                  >
                    <span>
                      {rel.assets[0].name} ({rel.assets[0].sizeFormatted})
                    </span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
