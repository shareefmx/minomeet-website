import Image from 'next/image';
import Link from 'next/link';
import { siteConfig, withBasePath } from '@/config/site.config';

export function Footer() {
  return (
    <footer className="border-t border-surface-border bg-surface-subtle">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image
                src={withBasePath('/images/logo-128.webp')}
                alt={`${siteConfig.appName} logo`}
                width={28}
                height={28}
                loading="eager"
                className="h-7 w-7 rounded-lg"
              />
              <span className="text-base font-bold text-ink-primary">
                {siteConfig.fullName}
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-gray-600">
              {siteConfig.tagline} Privacy-first desktop meeting assistant built with Tauri v2,
              Rust, and Next.js.
            </p>
            <p className="mt-3 text-xs text-gray-600">
              Crafted by{' '}
              <a
                href={siteConfig.socialLinks.githubAuthor}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink-primary underline decoration-gray-300 underline-offset-2 hover:text-brand-700"
              >
                {siteConfig.author}
              </a>{' '}
              · {siteConfig.license} License
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-primary">
              Product
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-gray-600">
              <li>
                <Link href="/#features" className="hover:text-ink-primary">
                  Features
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="hover:text-ink-primary">
                  How it works
                </Link>
              </li>
              <li>
                <Link href="/download" className="hover:text-ink-primary">
                  Download
                </Link>
              </li>
              <li>
                <Link href="/changelog" className="hover:text-ink-primary">
                  Changelog
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-ink-primary">
              Legal &amp; Links
            </h2>
            <ul className="mt-3 space-y-2.5 text-sm text-gray-600">
              <li>
                <Link href="/privacy" className="hover:text-ink-primary">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-ink-primary">
                  Terms of Service
                </Link>
              </li>
              <li>
                <a
                  href={siteConfig.socialLinks.githubRepo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-ink-primary"
                >
                  GitHub Repository
                </a>
              </li>
              <li>
                <a href={siteConfig.socialLinks.email} className="hover:text-ink-primary">
                  {siteConfig.contactEmail}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.socialLinks.secondaryEmail}
                  className="hover:text-ink-primary"
                >
                  {siteConfig.secondaryEmail}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-surface-border pt-6 text-xs text-gray-600 sm:flex-row sm:items-center">
          <p>
            {siteConfig.fullName} is not affiliated with Zoom, Google Meet, or Microsoft Teams.
          </p>
          <p>No cookies or analytics on this website.</p>
        </div>
      </div>
    </footer>
  );
}
