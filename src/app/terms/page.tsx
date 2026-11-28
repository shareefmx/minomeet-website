import type { Metadata } from 'next';
import Link from 'next/link';
import { canonicalUrl, siteConfig } from '@/config/site.config';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: `Terms of Service for ${siteConfig.fullName}, an MIT-licensed open-source desktop meeting assistant.`,
  alternates: {
    canonical: canonicalUrl('/terms/'),
  },
};

export default function TermsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="rounded-window border border-surface-border bg-white p-6 shadow-soft sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
          Terms of Service
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
          {siteConfig.fullName} Terms of Service
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Last updated: {siteConfig.policyLastUpdatedDisplay}
        </p>

        <div className="mt-8 space-y-7 text-sm leading-relaxed text-gray-700">
          <section>
            <h2 className="text-xl font-bold text-ink-primary">1. MIT Open-Source License</h2>
            <p className="mt-2">
              {siteConfig.fullName} is released under the{' '}
              <strong>{siteConfig.license} License</strong> by {siteConfig.author}. You may use,
              copy, modify, merge, publish, and distribute the software in accordance with the
              MIT License included in the{' '}
              <a
                href={siteConfig.repo.url}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-brand-700 underline underline-offset-2 hover:text-brand-800"
              >
                GitHub repository
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink-primary">
              2. Provided &ldquo;As Is&rdquo; — No Warranty
            </h2>
            <p className="mt-2">
              {siteConfig.fullName} and this website are provided &ldquo;as is&rdquo;, without
              warranty of any kind, express or implied, including but not limited to the
              warranties of merchantability, fitness for a particular purpose, accuracy of AI
              transcriptions or summaries, and non-infringement.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink-primary">
              3. Recording-Consent Responsibilities
            </h2>
            <p className="mt-2">
              Because {siteConfig.fullName} records microphone and system audio locally on your
              computer without joining calls as a meeting bot, you are solely responsible for
              notifying participants, obtaining any required consent, and complying with all
              applicable local, state, national, and international recording and privacy laws.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink-primary">
              4. Optional Third-Party Integrations
            </h2>
            <p className="mt-2">
              If you connect a read-only Google Calendar or Outlook calendar, or provide your own
              API key for OpenAI, Anthropic, Gemini, Groq, or OpenRouter, your use of those
              services is governed by those third-party providers&apos; terms and policies.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink-primary">5. Contact</h2>
            <p className="mt-2">
              Questions regarding these terms can be sent to{' '}
              <a
                href={siteConfig.socialLinks.email}
                className="font-semibold text-brand-700 underline underline-offset-2 hover:text-brand-800"
              >
                {siteConfig.contactEmail}
              </a>{' '}
              or{' '}
              <a
                href={siteConfig.socialLinks.secondaryEmail}
                className="font-semibold text-brand-700 underline underline-offset-2 hover:text-brand-800"
              >
                {siteConfig.secondaryEmail}
              </a>
              .
            </p>
          </section>
        </div>

        <div className="mt-10 flex flex-wrap gap-4 border-t border-surface-border pt-6 text-sm">
          <Link href="/" className="font-semibold text-brand-700 hover:text-brand-800">
            &larr; Back to Home
          </Link>
          <Link href="/privacy" className="font-semibold text-gray-600 hover:text-ink-primary">
            Read Privacy Policy
          </Link>
        </div>
      </div>
    </main>
  );
}
