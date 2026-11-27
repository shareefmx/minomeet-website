import type { Metadata } from 'next';
import Image from 'next/image';
import { siteConfig, withBasePath } from '@/config/site.config';

export const metadata: Metadata = {
  alternates: {
    canonical: `${siteConfig.siteUrl}${siteConfig.basePath}/`,
  },
};

export default function HomePage() {
  return (
    <>
      <main className="relative flex flex-1 items-center justify-center overflow-hidden bg-hero-glow px-4 py-24 sm:px-6 sm:py-32">
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50/80 px-3.5 py-1.5 text-xs font-semibold text-brand-700">
            <span className="h-2 w-2 rounded-full bg-brand-600" aria-hidden="true" />
            <span>Launching Soon</span>
          </div>

          <div className="mt-8 flex justify-center">
            <div className="rounded-[22px] border border-surface-border bg-white p-3 shadow-window">
              <Image
                src={withBasePath('/images/logo-256.webp')}
                alt={`${siteConfig.appName} app icon`}
                width={80}
                height={80}
                priority
                className="h-20 w-20 rounded-[16px]"
              />
            </div>
          </div>

          <h1 className="mt-8 text-4xl font-bold tracking-[-0.03em] text-ink-primary sm:text-6xl">
            {siteConfig.appName} is launching soon.
          </h1>

          <p className="mt-4 text-lg font-medium text-brand-700 sm:text-xl">
            {siteConfig.tagline}
          </p>
        </div>
      </main>

      <footer className="border-t border-surface-border bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-center px-4 py-6 text-xs text-ink-secondary sm:px-6 lg:px-8">
          <p>
            Crafted by {siteConfig.author} · {siteConfig.license} License
          </p>
        </div>
      </footer>
    </>
  );
}
