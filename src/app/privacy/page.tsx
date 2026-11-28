import type { Metadata } from 'next';
import Link from 'next/link';
import { canonicalUrl, siteConfig } from '@/config/site.config';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Plain-language privacy policy for Minomeet AI, including on-device processing, read-only Google Calendar access, encrypted token storage, and Google API Limited Use adherence.',
  alternates: {
    canonical: canonicalUrl('/privacy/'),
  },
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <div className="rounded-window border border-surface-border bg-white p-6 shadow-soft sm:p-10">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
          Privacy Policy
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
          {siteConfig.fullName} Privacy Policy
        </h1>
        <p className="mt-2 text-sm text-gray-600">
          Last updated: {siteConfig.policyLastUpdatedDisplay}
        </p>

        <div className="mt-6 rounded-card border border-surface-border bg-surface-subtle p-4 text-sm text-gray-700">
          This Privacy Policy is written in plain language to explain how the{' '}
          {siteConfig.fullName} desktop application and website handle your information. It is
          provided for transparency and is <strong>not legal advice</strong>.
        </div>

        <div className="mt-8 space-y-8 text-sm leading-relaxed text-gray-700">
          <section>
            <h2 className="text-xl font-bold text-ink-primary">
              1. On-device audio, transcripts, and notes
            </h2>
            <p className="mt-2">
              {siteConfig.fullName} is a privacy-first desktop meeting assistant. Audio
              recordings, live transcripts, and Minutes of Meeting are stored and processed on
              your device using on-device speech-to-text models (Parakeet TDT 0.6B v3 and Whisper
              models) and the on-device language model (Qwen 3.5 4B). No meeting bot joins your
              calls.
            </p>
            <p className="mt-2">
              Cloud AI processing is used <strong>only</strong> if you explicitly add your own
              API key (OpenAI, Anthropic, Gemini, Groq, or OpenRouter). When you use your own API
              key, only the text needed to generate Minutes of Meeting, Ask Your Meetings
              answers, or follow-up emails is sent directly from your device to the provider you
              selected.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink-primary">
              2. Google Calendar data (read-only)
            </h2>
            <p className="mt-2">
              {siteConfig.fullName} offers an optional calendar view. If you choose to connect
              your <strong>Google Calendar</strong> account (or Outlook calendar):
            </p>
            <ul className="mt-3 list-disc space-y-2 pl-5">
              <li>
                <strong>What the app reads:</strong> Your Google Calendar events in{' '}
                <strong>read-only</strong> mode, and only when you explicitly connect your
                account. {siteConfig.fullName} never creates, edits, or deletes calendar events.
              </li>
              <li>
                <strong>How the data is processed:</strong> Google Calendar event data is
                processed strictly on your device to display your upcoming schedule inside the
                desktop app.
              </li>
              <li>
                <strong>How tokens are stored:</strong> OAuth access and refresh tokens are
                stored <strong>encrypted on your device</strong> and are never transmitted to{' '}
                {siteConfig.appName} servers.
              </li>
              <li>
                <strong>No selling or sharing:</strong> Nothing from your Google Calendar,
                recordings, transcripts, or notes is ever sold, rented, or shared with third
                parties, advertisers, or data brokers.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink-primary">
              3. Google API Services User Data Policy (Limited Use)
            </h2>
            <p className="mt-2">
              {siteConfig.fullName}&apos;s use and transfer to any other app of information
              received from Google APIs adheres to the{' '}
              <a
                href="https://developers.google.com/terms/api-services-user-data-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-brand-700 underline underline-offset-2 hover:text-brand-800"
              >
                Google API Services User Data Policy
              </a>
              , including the Limited Use requirements. In plain words: read-only Google Calendar
              information is used solely to display your meetings inside the app on your device,
              is never used for advertising, is never used to train generalized AI models, and is
              never sold or transferred to third parties.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink-primary">
              4. No tracking, cookies, or analytics
            </h2>
            <p className="mt-2">
              Neither the {siteConfig.fullName} desktop application nor this website uses tracking
              cookies, advertising pixels, behavioral profiling, or third-party analytics
              trackers. This website uses browser local storage solely to cache public GitHub
              release metadata for up to 6 hours so downloads stay reliable.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink-primary">
              5. How to disconnect and revoke Google Calendar access
            </h2>
            <ul className="mt-2 list-disc space-y-2 pl-5">
              <li>
                <strong>In the app:</strong> Open Settings &rarr; Calendar inside{' '}
                {siteConfig.fullName} and disconnect your Google Calendar account to remove
                locally stored encrypted tokens and cached events.
              </li>
              <li>
                <strong>In your Google Account:</strong> You can revoke {siteConfig.fullName}
                &apos;s access at any time at{' '}
                <a
                  href="https://myaccount.google.com/permissions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-brand-700 underline underline-offset-2 hover:text-brand-800"
                >
                  myaccount.google.com/permissions
                </a>
                .
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-ink-primary">6. Contact</h2>
            <p className="mt-2">
              If you have privacy questions or requests, email{' '}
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
              , or open an issue on{' '}
              <a
                href={siteConfig.repo.issuesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-brand-700 underline underline-offset-2 hover:text-brand-800"
              >
                GitHub
              </a>
              .
            </p>
          </section>
        </div>

        <div className="mt-10 flex flex-wrap gap-4 border-t border-surface-border pt-6 text-sm">
          <Link href="/" className="font-semibold text-brand-700 hover:text-brand-800">
            &larr; Back to Home
          </Link>
          <Link href="/terms" className="font-semibold text-gray-600 hover:text-ink-primary">
            Read Terms of Service
          </Link>
        </div>
      </div>
    </main>
  );
}
