import type { Metadata } from 'next';
import Link from 'next/link';
import { DownloadCard } from '@/components/DownloadCard';
import { canonicalUrl, siteConfig } from '@/config/site.config';
import { fetchLatestRelease } from '@/lib/releases';

export const metadata: Metadata = {
  title: 'Download',
  description: `Download ${siteConfig.fullName} for macOS (Apple Silicon) from GitHub Releases.`,
  alternates: {
    canonical: canonicalUrl('/download/'),
  },
};

export default async function DownloadPage() {
  const initialRelease = await fetchLatestRelease();

  return (
    <main className="bg-hero-glow">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="mb-10 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
            Desktop Download
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink-primary sm:text-5xl">
            Download {siteConfig.fullName}
          </h1>
          <p className="mt-3 text-base text-gray-600">
            {siteConfig.tagline} Free, {siteConfig.license}-licensed desktop app built with
            Tauri v2, Rust, and Next.js.
          </p>
        </div>

        <DownloadCard initialRelease={initialRelease} headingAs="h2" />

        <div className="mt-8 flex flex-wrap gap-5 text-sm">
          <Link href="/changelog" className="font-semibold text-brand-700 hover:text-brand-800">
            View Release Changelog
          </Link>
          <Link href="/privacy" className="font-semibold text-gray-600 hover:text-ink-primary">
            Read Privacy Policy
          </Link>
        </div>
      </div>
    </main>
  );
}
