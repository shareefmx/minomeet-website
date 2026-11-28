export interface FeatureCardItem {
  id: string;
  title: string;
  description: string;
  icon:
    | 'mic'
    | 'cpu'
    | 'fileText'
    | 'sparkles'
    | 'share'
    | 'messageSquare'
    | 'calendar'
    | 'languages';
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PrivacyComparisonRow {
  aspect: string;
  localMode: string;
  apiKeyMode: string;
}

export const siteConfig = {
  appName: 'Minomeet',
  fullName: 'Minomeet AI',
  tagline: 'Meetings in. Minutes out.',
  description:
    'Minomeet AI is a privacy-first desktop meeting assistant built with Tauri v2, Rust, and Next.js. Record microphone and system audio, transcribe on-device, and generate Minutes of Meeting with zero meeting bots.',
  author: '@shareefmx',
  license: 'MIT',
  contactEmail: 'info@minomeet.in',
  secondaryEmail: 'shareef@minomeet.in',
  policyLastUpdated: '2026-11-28',
  policyLastUpdatedDisplay: 'November 28, 2026',
  /**
   * Flip to true once macOS builds are signed with Developer ID and notarized by Apple.
   * When false, the download section displays a plain-language Gatekeeper note.
   */
  isNotarized: false,
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || 'https://minomeet.in').replace(/\/$/, ''),
  basePath: (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/$/, ''),
  repo: {
    owner: 'shareefmx',
    name: 'Minomeet-Desktop-Application',
    url: 'https://github.com/shareefmx/Minomeet-Desktop-Application',
    releasesUrl: 'https://github.com/shareefmx/Minomeet-Desktop-Application/releases',
    issuesUrl: 'https://github.com/shareefmx/Minomeet-Desktop-Application/issues',
    apiLatestUrl:
      'https://api.github.com/repos/shareefmx/Minomeet-Desktop-Application/releases/latest',
    apiReleasesUrl:
      'https://api.github.com/repos/shareefmx/Minomeet-Desktop-Application/releases',
  },
  socialLinks: {
    githubRepo: 'https://github.com/shareefmx/Minomeet-Desktop-Application',
    githubAuthor: 'https://github.com/shareefmx',
    email: 'mailto:info@minomeet.in',
    secondaryEmail: 'mailto:shareef@minomeet.in',
  },
  navLinks: [
    { label: 'Features', href: '/#features' },
    { label: 'How it works', href: '/#how-it-works' },
    { label: 'Privacy', href: '/#privacy' },
    { label: 'Download', href: '/#download' },
    { label: 'FAQ', href: '/#faq' },
  ],
  trustItems: [
    'No meeting bot',
    'Works offline',
    'Data stays on your Mac',
    'Open source (MIT)',
  ],
  features: [
    {
      id: 'capture-import',
      title: 'Dual Audio & Media Import',
      description:
        'Record microphone and system audio with pause and resume, or import existing audio and video files.',
      icon: 'mic',
    },
    {
      id: 'local-transcription',
      title: 'On-Device Transcription',
      description:
        'Follow a live transcript processed locally using Parakeet TDT 0.6B v3 and Whisper models.',
      icon: 'cpu',
    },
    {
      id: 'mom-templates',
      title: 'Minutes of Meeting & Templates',
      description:
        'Generate structured MOM with 5 built-in templates plus custom templates, AI-suggested titles, and participant detection.',
      icon: 'fileText',
    },
    {
      id: 'enhance-edit',
      title: 'Transcript Enhance & Undo',
      description:
        'Refine raw transcripts with Enhance and edit your Minutes of Meeting freely with undo support.',
      icon: 'sparkles',
    },
    {
      id: 'exports-email',
      title: 'Exports & Follow-Up Email',
      description:
        'Export to PDF, Word, Markdown, or print, and draft an AI-written follow-up email after the meeting.',
      icon: 'share',
    },
    {
      id: 'ask-meetings',
      title: 'Ask Your Meetings',
      description:
        'Ask questions across your notes using on-device Qwen 3.5 4B or your own OpenAI, Anthropic, Gemini, Groq, or OpenRouter key.',
      icon: 'messageSquare',
    },
    {
      id: 'calendar-view',
      title: 'Read-Only Calendar View',
      description:
        'View your schedule inside the app with read-only Google Calendar and Outlook calendar integration.',
      icon: 'calendar',
    },
    {
      id: 'interpreter-backup',
      title: 'AI Interpreter (Beta) & Cleanup',
      description:
        'Live AI Interpreter (Beta), local backup and restore, and automatic deletion of old audio files.',
      icon: 'languages',
    },
  ] satisfies FeatureCardItem[],
  howItWorks: [
    {
      step: '01',
      title: 'Record or import audio',
      description:
        'Capture microphone and system audio from any call with pause and resume, or import an existing audio or video file. No meeting bot ever joins.',
    },
    {
      step: '02',
      title: 'Transcribe on-device',
      description:
        'Parakeet TDT 0.6B v3 and Whisper models turn speech into a live transcript directly on your Mac with participant detection and Enhance.',
    },
    {
      step: '03',
      title: 'Write MOM, ask, and export',
      description:
        'Use on-device Qwen 3.5 4B or your own API key across 5 MOM templates plus custom, ask your meetings, draft follow-up emails, and export.',
    },
  ],
  privacyComparison: [
    {
      aspect: 'Audio & Transcripts',
      localMode: 'Recorded and stored strictly on your device',
      apiKeyMode: 'Recorded and stored on your device; transcript text sent only when generating AI output',
    },
    {
      aspect: 'Speech-to-Text',
      localMode: 'On-device (Parakeet TDT 0.6B v3, Whisper models)',
      apiKeyMode: 'On-device (Parakeet TDT 0.6B v3, Whisper models)',
    },
    {
      aspect: 'MOM, Ask & Follow-Up Email',
      localMode: 'On-device model (Qwen 3.5 4B)',
      apiKeyMode: 'Your own API key (OpenAI, Anthropic, Gemini, Groq, or OpenRouter)',
    },
    {
      aspect: 'Tokens & Credentials',
      localMode: 'Stored encrypted on your device',
      apiKeyMode: 'Stored encrypted on your device',
    },
    {
      aspect: 'Internet Requirement',
      localMode: 'Works offline after model download (except optional calendar sync)',
      apiKeyMode: 'Required only for cloud AI calls and optional calendar sync',
    },
    {
      aspect: 'Meeting Bots & Trackers',
      localMode: 'None — no bot joins calls, no telemetry',
      apiKeyMode: 'None — no bot joins calls, no telemetry',
    },
  ] satisfies PrivacyComparisonRow[],
  faqs: [
    {
      id: 'free',
      question: 'Is Minomeet AI free?',
      answer:
        'Yes. Minomeet AI is free and open source under the MIT license. If you choose to connect your own cloud AI API key instead of using the on-device Qwen 3.5 4B model, any API usage is billed directly by your chosen provider.',
    },
    {
      id: 'offline',
      question: 'Does Minomeet AI work offline?',
      answer:
        'Yes. Recording, on-device transcription (Parakeet TDT 0.6B v3 and Whisper models), and on-device Minutes of Meeting generation (Qwen 3.5 4B) work offline. Internet access is only needed to download models, sync read-only Google or Outlook calendars, or call your own cloud AI API key.',
    },
    {
      id: 'data-location',
      question: 'Where is my data stored?',
      answer:
        'Audio files, transcripts, Minutes of Meeting, and encrypted tokens stay on your device. Cloud servers are only contacted for transcript/note processing if you configure your own API key, or when you connect a read-only Google or Outlook calendar.',
    },
    {
      id: 'api-key',
      question: 'Do I need an API key to use Minomeet AI?',
      answer:
        'No. You can run entirely on-device using Parakeet TDT 0.6B v3 or Whisper models for transcription and Qwen 3.5 4B for Minutes of Meeting, Ask Your Meetings, and follow-up emails. Adding an OpenAI, Anthropic, Gemini, Groq, or OpenRouter API key is completely optional.',
    },
    {
      id: 'languages',
      question: 'Which languages are supported?',
      answer:
        'Language support depends on the on-device Whisper or Parakeet transcription model and the AI model you select. AI Interpreter (Beta) works with supported languages only, has an approximate 2 to 5 second delay, and requires headphones.',
    },
    {
      id: 'consent',
      question: 'What should I know about recording consent?',
      answer:
        'Because Minomeet AI captures microphone and system audio locally without adding a meeting bot, other participants will not see a bot enter the call. You are solely responsible for informing participants and following all applicable recording-consent laws.',
    },
    {
      id: 'uninstall',
      question: 'How do I uninstall Minomeet AI?',
      answer:
        'Quit Minomeet AI, move the application from your Applications folder to the Trash, and optionally export a backup or delete stored recordings, models, and database files from your local application data directory.',
    },
    {
      id: 'bugs',
      question: 'How do I report bugs or request features?',
      answer:
        'You can open an issue on the GitHub repository at github.com/shareefmx/Minomeet-Desktop-Application/issues or email info@minomeet.in or shareef@minomeet.in.',
    },
    {
      id: 'affiliation',
      question: 'Is Minomeet AI affiliated with Zoom, Google Meet, or Microsoft Teams?',
      answer:
        'No. Minomeet AI is an independent open-source desktop application and is not affiliated with, endorsed by, or sponsored by Zoom, Google Meet, or Microsoft Teams.',
    },
  ] satisfies FaqItem[],
} as const;

export function withBasePath(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${siteConfig.basePath}${normalized}`;
}

export function canonicalUrl(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${siteConfig.siteUrl}${siteConfig.basePath}${normalized}`;
}
