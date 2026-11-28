import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Calendar,
  CheckCircle2,
  Cpu,
  Download,
  FileText,
  Github,
  Languages,
  Mail,
  MessageSquare,
  Mic,
  Share2,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { AppDemoPlayer } from '@/components/AppDemoPlayer';
import { DownloadCard } from '@/components/DownloadCard';
import { FaqAccordion } from '@/components/FaqAccordion';
import {
  AskEmailCalendarMockup,
  InterpreterBetaMockup,
  MomTemplatesMockup,
  RecordTranscribeMockup,
} from '@/components/FeatureMockups';
import { HeroVersionLine } from '@/components/HeroVersionLine';
import { RevealOnScroll } from '@/components/RevealOnScroll';
import { canonicalUrl, siteConfig, type FeatureCardItem } from '@/config/site.config';
import { fetchLatestRelease } from '@/lib/releases';

export const metadata: Metadata = {
  alternates: {
    canonical: canonicalUrl('/'),
  },
};

function FeatureIcon({ icon }: { icon: FeatureCardItem['icon'] }) {
  const cls = 'h-5 w-5 text-brand-700';
  switch (icon) {
    case 'mic':
      return <Mic className={cls} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={cls} aria-hidden="true" />;
    case 'fileText':
      return <FileText className={cls} aria-hidden="true" />;
    case 'sparkles':
      return <Sparkles className={cls} aria-hidden="true" />;
    case 'share':
      return <Share2 className={cls} aria-hidden="true" />;
    case 'messageSquare':
      return <MessageSquare className={cls} aria-hidden="true" />;
    case 'calendar':
      return <Calendar className={cls} aria-hidden="true" />;
    case 'languages':
      return <Languages className={cls} aria-hidden="true" />;
  }
}

export default async function HomePage() {
  const initialRelease = await fetchLatestRelease();

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden bg-hero-glow px-4 pb-20 pt-16 sm:px-6 sm:pb-28 sm:pt-24 lg:px-8">
        <div className="mx-auto max-w-6xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1.5 text-xs font-semibold text-brand-800">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Privacy-first desktop meeting assistant</span>
          </div>

          <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-bold tracking-[-0.03em] text-ink-primary sm:text-6xl lg:text-7xl">
            {siteConfig.tagline}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-gray-600 sm:text-xl">
            {siteConfig.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link
              href="#download"
              className="btn-brand inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold sm:text-base"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download for Mac</span>
            </Link>

            <a
              href={siteConfig.socialLinks.githubRepo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-2xl border border-surface-border bg-white px-6 py-3.5 text-sm font-semibold text-ink-primary shadow-soft transition-colors hover:bg-surface-subtle sm:text-base"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>View on GitHub</span>
            </a>
          </div>

          <HeroVersionLine initialVersion={initialRelease.version} />

          <ul
            aria-label="Core privacy promises"
            className="mx-auto mt-6 flex max-w-2xl flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-gray-600 sm:text-sm"
          >
            {siteConfig.trustItems.map((item) => (
              <li key={item} className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-brand-700" aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <AppDemoPlayer />
        </div>
      </section>

      {/* 8 Feature Cards */}
      <section id="features" className="border-t border-surface-border bg-surface-subtle py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
              Everything you need for private meeting notes
            </h2>
            <p className="mt-3 text-base text-gray-600">
              Built with Tauri v2, Rust, and Next.js for fast local capture, on-device
              transcription, and structured Minutes of Meeting.
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {siteConfig.features.map((feature, idx) => (
              <RevealOnScroll key={feature.id} delayMs={idx * 45}>
                <article className="card-lift flex h-full flex-col rounded-card border border-surface-border bg-white p-6 shadow-soft">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-brand-100 bg-brand-50">
                    <FeatureIcon icon={feature.icon} />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-ink-primary">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {feature.description}
                  </p>
                </article>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 4 Alternating Feature Sections */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl space-y-24 px-4 sm:px-6 lg:px-8">
          {/* 1. Record & Transcribe */}
          <RevealOnScroll>
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-700">
                  Capture &amp; Speech-to-Text
                </span>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink-primary">
                  Record and transcribe on-device
                </h2>
                <p className="mt-4 text-base leading-relaxed text-gray-600">
                  Record microphone and system audio together with pause and resume controls, or
                  import existing audio and video files directly from disk. Follow a live
                  transcript generated on-device with Parakeet TDT 0.6B v3 or Whisper models.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
                    <span>Pause and resume recording at any point</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
                    <span>Audio and video file import alongside live capture</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
                    <span>Transcript Enhance and automatic participant detection</span>
                  </li>
                </ul>
              </div>
              <RecordTranscribeMockup />
            </div>
          </RevealOnScroll>

          {/* 2. MOM & Templates */}
          <RevealOnScroll>
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
              <div className="order-2 lg:order-1">
                <MomTemplatesMockup />
              </div>
              <div className="order-1 lg:order-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-700">
                  Minutes of Meeting
                </span>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink-primary">
                  Structured MOM with templates and exports
                </h2>
                <p className="mt-4 text-base leading-relaxed text-gray-600">
                  Generate Minutes of Meeting with the on-device Qwen 3.5 4B model or your own
                  API key for OpenAI, Anthropic, Gemini, Groq, or OpenRouter. Choose from 5
                  MOM templates or create custom templates.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
                    <span>AI-suggested titles and editable MOM with undo</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
                    <span>Export cleanly to PDF, Word, Markdown, or print</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
                    <span>Switch between local Qwen 3.5 4B and your own cloud key</span>
                  </li>
                </ul>
              </div>
            </div>
          </RevealOnScroll>

          {/* 3. Ask & Email */}
          <RevealOnScroll>
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-brand-700">
                  Follow-Up &amp; Workspace
                </span>
                <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink-primary">
                  Ask Your Meetings and draft follow-up emails
                </h2>
                <p className="mt-4 text-base leading-relaxed text-gray-600">
                  Use Ask Your Meetings to query your local notes and generate an AI-written
                  follow-up email when a call ends. Connect Google Calendar or Outlook in
                  read-only mode to keep upcoming meetings visible in one place.
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
                    <span>Read-only Google Calendar and Outlook calendar view</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
                    <span>Local backup and restore for your meeting archive</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
                    <span>Automatic deletion of old audio files to save disk space</span>
                  </li>
                </ul>
              </div>
              <AskEmailCalendarMockup />
            </div>
          </RevealOnScroll>

          {/* 4. AI Interpreter (Beta) */}
          <RevealOnScroll>
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
              <div className="order-2 lg:order-1">
                <InterpreterBetaMockup />
              </div>
              <div className="order-1 lg:order-2">
                <span className="inline-flex items-center rounded-full border border-brand-200 bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-800">
                  AI Interpreter (Beta)
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-ink-primary">
                  Real-time translation with clear Beta limits
                </h2>
                <p className="mt-4 text-base leading-relaxed text-gray-600">
                  Follow multilingual calls using AI Interpreter (Beta). Because it is currently
                  in Beta, keep these practical limits in mind before relying on it in live
                  sessions:
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
                    <span>Supported languages only</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
                    <span>About 2 to 5 s translation delay during live speech</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-700" aria-hidden="true" />
                    <span>Headphones needed to avoid speaker-to-microphone feedback</span>
                  </li>
                </ul>
              </div>
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 3-Step How It Works */}
      <section
        id="how-it-works"
        className="border-t border-surface-border bg-surface-subtle py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
              How it works
            </h2>
            <p className="mt-3 text-base text-gray-600">
              Three straightforward steps from raw meeting audio to clear Minutes of Meeting.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {siteConfig.howItWorks.map((item, idx) => (
              <RevealOnScroll key={item.step} delayMs={idx * 70}>
                <div className="h-full rounded-card border border-surface-border bg-white p-6 shadow-soft">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-brand-700 font-mono text-xs font-bold text-white">
                    {item.step}
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-ink-primary">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-600">
                    {item.description}
                  </p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy Section & Comparison Table */}
      <section id="privacy" className="py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold uppercase tracking-wider text-brand-700">
              Privacy Architecture
            </span>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
              Local mode by default, cloud only by choice
            </h2>
            <p className="mt-3 text-base text-gray-600">
              Audio, transcripts, and encrypted tokens stay on your device. Cloud AI is used
              only if you add your own API key, and everything else works offline except model
              downloads and optional calendar sync.
            </p>
          </div>

          <div className="mt-12 overflow-hidden rounded-window border border-surface-border bg-white shadow-soft">
            <div className="overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-surface-border bg-surface-subtle">
                    <th scope="col" className="px-6 py-4 font-semibold text-ink-primary">
                      Capability
                    </th>
                    <th scope="col" className="px-6 py-4 font-semibold text-brand-800">
                      Local Mode (Default)
                    </th>
                    <th scope="col" className="px-6 py-4 font-semibold text-ink-primary">
                      API-Key Mode (Optional)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-surface-border">
                  {siteConfig.privacyComparison.map((row) => (
                    <tr key={row.aspect}>
                      <th scope="row" className="px-6 py-4 font-semibold text-ink-primary">
                        {row.aspect}
                      </th>
                      <td className="px-6 py-4 text-gray-700">{row.localMode}</td>
                      <td className="px-6 py-4 text-gray-600">{row.apiKeyMode}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-6 text-center">
            <Link
              href="/privacy"
              className="text-sm font-semibold text-brand-700 underline decoration-brand-200 underline-offset-4 hover:text-brand-800"
            >
              Read the full Privacy Policy (including Google Calendar read-only details)
            </Link>
          </div>
        </div>
      </section>

      {/* Download Section */}
      <section
        id="download"
        className="border-t border-surface-border bg-section-glow py-20 sm:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-12 max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
              Download {siteConfig.fullName}
            </h2>
            <p className="mt-3 text-base text-gray-600">
              Release metadata is fetched directly from GitHub Releases for{' '}
              <span className="font-mono text-sm text-ink-primary">
                {siteConfig.repo.owner}/{siteConfig.repo.name}
              </span>
              .
            </p>
          </div>

          <DownloadCard initialRelease={initialRelease} />
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="border-t border-surface-border bg-surface-subtle py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center">
            <h2 className="text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
              Frequently asked questions
            </h2>
            <p className="mt-3 text-base text-gray-600">
              Clear answers about licensing, offline behavior, local storage, and support.
            </p>
          </div>

          <FaqAccordion items={siteConfig.faqs} />
        </div>
      </section>

      {/* Final Call-to-Action */}
      <section className="py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="rounded-hero border border-surface-border bg-hero-glow p-8 shadow-window sm:p-12">
            <h2 className="text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl">
              {siteConfig.tagline}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-gray-600">
              Keep your audio, transcripts, and Minutes of Meeting under your control on macOS.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
              <Link
                href="/download"
                className="btn-brand inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download for Mac</span>
              </Link>
              <a
                href={siteConfig.socialLinks.email}
                className="inline-flex items-center gap-2 rounded-2xl border border-surface-border bg-white px-6 py-3.5 text-sm font-semibold text-ink-primary transition-colors hover:bg-surface-subtle"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>{siteConfig.contactEmail}</span>
              </a>
            </div>
            <p className="mt-4 text-xs text-gray-600">
              Direct contact:{' '}
              <a
                href={siteConfig.socialLinks.secondaryEmail}
                className="font-medium text-ink-primary underline decoration-gray-300 underline-offset-2 hover:text-brand-700"
              >
                {siteConfig.secondaryEmail}
              </a>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
