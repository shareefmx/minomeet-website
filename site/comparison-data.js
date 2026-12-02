/*! Copyright (c) 2026 Seif Hashish. MIT License, see LICENSE. */
(function () {
  'use strict';

  /**
   * @typedef {'supported'|'partial'|'unsupported'|'unverified'} AvailabilityStatus
   * @typedef {Object} CellEntry
   * @property {AvailabilityStatus} status
   * @property {string} label
   * @property {string} [detail]
   * @property {string} [platformRestrictions]
   * @property {string} [planRestrictions]
   * @property {boolean} [isBeta]
   *
   * @typedef {Object} ComparisonFeature
   * @property {string} id
   * @property {string} name
   * @property {string} category
   * @property {string} shortDescription
   * @property {string} detailedExplanation
   * @property {string} verificationSource
   * @property {string} lastVerified
   * @property {Record<string, CellEntry>} values
   */

  var LAST_VERIFIED = '2026-12-02';

  var products = [
    {
      id: 'minomeet',
      name: 'Minomeet',
      logo: 'assets/logo-64.png',
      isPrimary: true,
      badge: 'Privacy-first',
      tagline: 'Local-first desktop'
    },
    {
      id: 'meetily',
      name: 'Meetily',
      logo: 'assets/competitors/meetily.png',
      isPrimary: false,
      tagline: 'Open-source desktop'
    },
    {
      id: 'granola',
      name: 'Granola',
      logo: 'assets/competitors/granola.png',
      isPrimary: false,
      tagline: 'AI meeting notepad'
    },
    {
      id: 'macwhisper',
      name: 'MacWhisper',
      logo: 'assets/competitors/macwhisper.png',
      isPrimary: false,
      tagline: 'macOS Whisper app'
    },
    {
      id: 'otter',
      name: 'Otter.ai',
      logo: 'assets/competitors/otter.png',
      isPrimary: false,
      tagline: 'Cloud meeting bot'
    },
    {
      id: 'fireflies',
      name: 'Fireflies.ai',
      logo: 'assets/competitors/fireflies.png',
      isPrimary: false,
      tagline: 'Cloud meeting bot'
    }
  ];

  var categories = [
    { id: 'recording', label: 'Recording & Transcription' },
    { id: 'privacy', label: 'Privacy & AI' },
    { id: 'intelligence', label: 'Meeting Intelligence' },
    { id: 'productivity', label: 'Integrations & Productivity' },
    { id: 'pricing', label: 'Pricing & Ownership' }
  ];

  /** @type {ComparisonFeature[]} */
  var features = [
    // 1. Recording & Transcription
    {
      id: 'realtime-transcription',
      name: 'Real-time transcription',
      category: 'recording',
      shortDescription: 'Live speech-to-text during meetings.',
      detailedExplanation: 'Minomeet runs Parakeet and Whisper directly on your device for live transcription without sending audio to cloud servers.',
      verificationSource: 'github.com/shareefmx/Minomeet, meetily.ai, granola.ai, macwhisper.com, otter.ai, fireflies.ai',
      lastVerified: LAST_VERIFIED,
      values: {
        minomeet: { status: 'supported', label: 'On-device (Parakeet & Whisper)' },
        meetily: { status: 'supported', label: 'On-device' },
        granola: { status: 'supported', label: 'Live capture' },
        macwhisper: { status: 'partial', label: 'Pro live capture', planRestrictions: 'System audio meeting recording requires MacWhisper Pro' },
        otter: { status: 'supported', label: 'Cloud' },
        fireflies: { status: 'supported', label: 'Cloud' }
      }
    },
    {
      id: 'bot-free-capture',
      name: 'Bot-free capture',
      category: 'recording',
      shortDescription: 'Captures system and microphone audio without a visible meeting bot.',
      detailedExplanation: 'Minomeet captures dual audio locally so no virtual notetaker bot joins your Zoom, Google Meet, or Teams call.',
      verificationSource: 'github.com/shareefmx/Minomeet, meetily.ai, granola.ai, otter.ai, fireflies.ai',
      lastVerified: LAST_VERIFIED,
      values: {
        minomeet: { status: 'supported', label: 'Bot-free' },
        meetily: { status: 'supported', label: 'Bot-free' },
        granola: { status: 'supported', label: 'Bot-free' },
        macwhisper: { status: 'supported', label: 'Bot-free' },
        otter: { status: 'unsupported', label: 'Bot-based (OtterPilot)' },
        fireflies: { status: 'unsupported', label: 'Bot-based (Notetaker)' }
      }
    },
    {
      id: 'cross-platform',
      name: 'Cross-platform support',
      category: 'recording',
      shortDescription: 'Native desktop application availability across operating systems.',
      detailedExplanation: 'Minomeet v0.1.26 publishes installers for macOS (Apple Silicon & Intel) and Windows (EXE/MSI). The macOS app is ad-hoc signed and not notarized; Linux is available via source.',
      verificationSource: 'GitHub Releases (v0.1.26), meetily.ai, granola.ai, macwhisper.com',
      lastVerified: LAST_VERIFIED,
      values: {
        minomeet: { status: 'supported', label: 'macOS & Windows', detail: 'Linux build via source (not yet in v0.1.26 binary release)', platformRestrictions: 'macOS, Windows installers' },
        meetily: { status: 'supported', label: 'macOS & Windows', detail: 'Linux desktop build available from source' },
        granola: { status: 'partial', label: 'macOS & Windows', detail: 'Plus iOS/Android; no Linux desktop app' },
        macwhisper: { status: 'unsupported', label: 'macOS & iOS only', platformRestrictions: 'No Windows or Linux' },
        otter: { status: 'partial', label: 'Web & Mobile', detail: 'Browser-based; no standalone local desktop processor' },
        fireflies: { status: 'partial', label: 'Web & Mobile', detail: 'Browser-based & Chrome extension' }
      }
    },
    {
      id: 'audio-video-import',
      name: 'Audio and video import',
      category: 'recording',
      shortDescription: 'Import existing recordings for local transcription and notes.',
      detailedExplanation: 'Minomeet bundles FFmpeg to import MP3, WAV, M4A, MP4, MOV, and MKV files directly on your device.',
      verificationSource: 'github.com/shareefmx/Minomeet, macwhisper.com, otter.ai, fireflies.ai',
      lastVerified: LAST_VERIFIED,
      values: {
        minomeet: { status: 'supported', label: 'Bundled FFmpeg', detail: 'Supports MP3, WAV, M4A, MP4, MOV, and MKV' },
        meetily: { status: 'partial', label: 'Audio retranscription' },
        granola: { status: 'partial', label: 'Limited' },
        macwhisper: { status: 'supported', label: 'Audio & video files' },
        otter: { status: 'partial', label: 'Limited on free tier', planRestrictions: 'Free plan capped at 3 lifetime file imports' },
        fireflies: { status: 'supported', label: 'Audio & video upload' }
      }
    },

    // 2. Privacy & AI
    {
      id: 'on-device-privacy',
      name: 'On-device privacy and offline mode',
      category: 'privacy',
      shortDescription: 'Complete offline operation with zero cloud dependency when using local models.',
      detailedExplanation: 'Minomeet runs transcription and built-in local AI on your machine. If you choose an external AI provider, those requests use your API key over the internet.',
      verificationSource: 'minomeet.in/privacy, meetily.ai, granola.ai, macwhisper.com, otter.ai, fireflies.ai',
      lastVerified: LAST_VERIFIED,
      values: {
        minomeet: { status: 'supported', label: '100% local mode', detail: 'Optional external AI providers require internet & incur API usage' },
        meetily: { status: 'supported', label: '100% local mode' },
        granola: { status: 'unsupported', label: 'Cloud AI' },
        macwhisper: { status: 'supported', label: 'On-device' },
        otter: { status: 'unsupported', label: 'Cloud-only' },
        fireflies: { status: 'unsupported', label: 'Cloud-only' }
      }
    },
    {
      id: 'local-ai-byok',
      name: 'Built-in local AI and BYOK',
      category: 'privacy',
      shortDescription: 'Run local LLMs out of the box or connect your own external API keys.',
      detailedExplanation: 'Minomeet includes built-in local AI (Qwen 3.5) and supports 7 external AI providers with your own API key.',
      verificationSource: 'github.com/shareefmx/Minomeet, meetily.ai, macwhisper.com',
      lastVerified: LAST_VERIFIED,
      values: {
        minomeet: { status: 'supported', label: 'Qwen 3.5 + 7 providers' },
        meetily: { status: 'supported', label: 'Local (Ollama) + BYOK' },
        granola: { status: 'unsupported', label: 'Hosted cloud' },
        macwhisper: { status: 'partial', label: 'BYOK / Pro' },
        otter: { status: 'unsupported', label: 'Hosted only' },
        fireflies: { status: 'unsupported', label: 'Hosted only' }
      }
    },
    {
      id: 'open-source',
      name: 'Open-source availability',
      category: 'privacy',
      shortDescription: 'Publicly auditable source code under an OSI-approved license.',
      detailedExplanation: 'Minomeet is open source under the MIT License, allowing full inspection and self-building.',
      verificationSource: 'github.com/shareefmx/Minomeet/blob/main/LICENSE, meetily.ai',
      lastVerified: LAST_VERIFIED,
      values: {
        minomeet: { status: 'supported', label: 'MIT License' },
        meetily: { status: 'supported', label: 'MIT (Community)' },
        granola: { status: 'unsupported', label: 'Proprietary' },
        macwhisper: { status: 'unsupported', label: 'Proprietary' },
        otter: { status: 'unsupported', label: 'Proprietary' },
        fireflies: { status: 'unsupported', label: 'Proprietary' }
      }
    },
    {
      id: 'local-storage-backup',
      name: 'Local storage and backup',
      category: 'privacy',
      shortDescription: 'Store transcripts and meeting history locally with portable backups.',
      detailedExplanation: 'Minomeet stores all meeting records in a local SQLite database with built-in backup and restore.',
      verificationSource: 'github.com/shareefmx/Minomeet, minomeet.in/privacy',
      lastVerified: LAST_VERIFIED,
      values: {
        minomeet: { status: 'supported', label: 'Local SQLite + backup' },
        meetily: { status: 'supported', label: 'Local storage' },
        granola: { status: 'unsupported', label: 'Cloud sync' },
        macwhisper: { status: 'partial', label: 'Local files' },
        otter: { status: 'unsupported', label: 'Cloud-only' },
        fireflies: { status: 'unsupported', label: 'Cloud-only' }
      }
    },

    // 3. Meeting Intelligence
    {
      id: 'smart-summaries',
      name: 'Smart meeting summaries',
      category: 'intelligence',
      shortDescription: 'Structured Minutes of Meeting (MOM) with customizable templates.',
      detailedExplanation: 'Minomeet includes 5 built-in Minutes of Meeting templates plus custom templates for decisions, action items, and executive summaries.',
      verificationSource: 'minomeet.in, meetily.ai, granola.ai, macwhisper.com, otter.ai, fireflies.ai',
      lastVerified: LAST_VERIFIED,
      values: {
        minomeet: { status: 'supported', label: '5 built-in + custom' },
        meetily: { status: 'supported', label: 'Supported' },
        granola: { status: 'supported', label: 'Templates' },
        macwhisper: { status: 'partial', label: 'Basic / Pro' },
        otter: { status: 'supported', label: 'Supported' },
        fireflies: { status: 'supported', label: 'Supported' }
      }
    },
    {
      id: 'followup-emails',
      name: 'Follow-up email drafts',
      category: 'intelligence',
      shortDescription: 'Generate ready-to-send follow-up emails directly from meeting notes.',
      detailedExplanation: 'Minomeet drafts follow-up emails with selectable tones and integrates with Apple Mail, Gmail, and Outlook.',
      verificationSource: 'github.com/shareefmx/Minomeet, granola.ai, otter.ai, fireflies.ai',
      lastVerified: LAST_VERIFIED,
      values: {
        minomeet: { status: 'supported', label: 'Tones + Mail/Gmail/Outlook' },
        meetily: { status: 'unsupported', label: 'Not built-in' },
        granola: { status: 'partial', label: 'Business / paid plan' },
        macwhisper: { status: 'unsupported', label: 'Not built-in' },
        otter: { status: 'partial', label: 'Basic summary share' },
        fireflies: { status: 'supported', label: 'AI follow-ups' }
      }
    },
    {
      id: 'chat-with-meetings',
      name: 'Chat with meetings',
      category: 'intelligence',
      shortDescription: 'Ask questions across a single meeting or your entire archive.',
      detailedExplanation: 'Minomeet provides source-grounded Q&A with citations across individual meetings or your full meeting library.',
      verificationSource: 'minomeet.in, meetily.ai, granola.ai, otter.ai, fireflies.ai',
      lastVerified: LAST_VERIFIED,
      values: {
        minomeet: { status: 'supported', label: 'Cited Q&A' },
        meetily: { status: 'supported', label: 'Supported' },
        granola: { status: 'supported', label: 'Supported' },
        macwhisper: { status: 'unsupported', label: 'Via integrations' },
        otter: { status: 'supported', label: 'Otter AI Chat' },
        fireflies: { status: 'supported', label: 'AskFred (credit-based)' }
      }
    },
    {
      id: 'realtime-translation',
      name: 'Real-time AI translation',
      category: 'intelligence',
      shortDescription: 'Live spoken translation and subtitles during meetings.',
      detailedExplanation: 'Minomeet includes AI Interpreter (Beta) for real-time translation and live subtitles.',
      verificationSource: 'minomeet.in, macwhisper.com, otter.ai, fireflies.ai',
      lastVerified: LAST_VERIFIED,
      values: {
        minomeet: { status: 'partial', label: 'Live interpreter (Beta)', isBeta: true },
        meetily: { status: 'partial', label: 'Post/model dependent' },
        granola: { status: 'unsupported', label: 'Not supported' },
        macwhisper: { status: 'partial', label: 'Whisper translate' },
        otter: { status: 'partial', label: 'Limited' },
        fireflies: { status: 'partial', label: 'Multilingual support' }
      }
    },
    {
      id: 'transcript-editing',
      name: 'Transcript enhancement and editing',
      category: 'intelligence',
      shortDescription: 'Clean up, edit, and undo changes in meeting transcripts.',
      detailedExplanation: 'Minomeet supports transcript enhancement and full undo editing.',
      verificationSource: 'github.com/shareefmx/Minomeet, granola.ai, macwhisper.com, otter.ai, fireflies.ai',
      lastVerified: LAST_VERIFIED,
      values: {
        minomeet: { status: 'supported', label: 'Enhance + undo' },
        meetily: { status: 'unsupported', label: 'Limited' },
        granola: { status: 'supported', label: 'Supported' },
        macwhisper: { status: 'partial', label: 'Edit text' },
        otter: { status: 'supported', label: 'Supported' },
        fireflies: { status: 'supported', label: 'Supported' }
      }
    },

    // 4. Integrations & Productivity
    {
      id: 'advanced-exports',
      name: 'Advanced exports',
      category: 'productivity',
      shortDescription: 'Export transcripts and MOMs to document formats.',
      detailedExplanation: 'Minomeet exports to PDF, DOCX, and Markdown plus direct printing without paywalls.',
      verificationSource: 'github.com/shareefmx/Minomeet, meetily.ai, granola.ai, macwhisper.com, otter.ai, fireflies.ai',
      lastVerified: LAST_VERIFIED,
      values: {
        minomeet: { status: 'supported', label: 'PDF, DOCX, MD + Print' },
        meetily: { status: 'partial', label: 'Copy (Pro: PDF/DOCX/MD)' },
        granola: { status: 'partial', label: 'Markdown / Copy' },
        macwhisper: { status: 'partial', label: 'TXT/SRT (Pro: PDF/DOCX)' },
        otter: { status: 'partial', label: 'Paid plans (PDF, DOCX, SRT)' },
        fireflies: { status: 'partial', label: 'Paid plans (PDF, DOCX, JSON)' }
      }
    },
    {
      id: 'calendar-sync',
      name: 'Calendar synchronization',
      category: 'productivity',
      shortDescription: 'View upcoming meetings and join calls from your calendar.',
      detailedExplanation: 'Minomeet connects to Google and Outlook calendars locally to show meeting times and Quick Join links.',
      verificationSource: 'minomeet.in/privacy, granola.ai, macwhisper.com, otter.ai, fireflies.ai',
      lastVerified: LAST_VERIFIED,
      values: {
        minomeet: { status: 'supported', label: 'Google & Outlook + Quick Join' },
        meetily: { status: 'partial', label: 'Pro auto-detection' },
        granola: { status: 'supported', label: 'Supported' },
        macwhisper: { status: 'partial', label: 'Meeting detection' },
        otter: { status: 'supported', label: 'Google & Outlook' },
        fireflies: { status: 'supported', label: 'Google & Outlook' }
      }
    },

    // 5. Pricing & Ownership
    {
      id: 'no-subscription-caps',
      name: 'Subscription requirements and minute limits',
      category: 'pricing',
      shortDescription: 'Use without mandatory monthly subscriptions or transcription minute caps.',
      detailedExplanation: 'Minomeet’s local transcription and built-in local AI have no monthly fees or minute caps. Optional external AI providers bill separately.',
      verificationSource: 'minomeet.in, meetily.ai, granola.ai/pricing, macwhisper.com, otter.ai/pricing, fireflies.ai/pricing',
      lastVerified: LAST_VERIFIED,
      values: {
        minomeet: { status: 'supported', label: 'Free local + own keys' },
        meetily: { status: 'supported', label: 'Free Community (Pro paid)' },
        granola: { status: 'unsupported', label: 'Paid tiers ($14+/mo)' },
        macwhisper: { status: 'partial', label: 'Free / one-time Pro license' },
        otter: { status: 'unsupported', label: '300 min/mo free; paid tiers' },
        fireflies: { status: 'unsupported', label: '400 min cap; paid tiers' }
      }
    }
  ];

  window.MINOMEET_COMPARISON_DATA = Object.freeze({
    lastVerified: LAST_VERIFIED,
    products: products,
    categories: categories,
    features: features,
    sources: [
      { name: 'Minomeet GitHub & Releases', url: 'https://github.com/shareefmx/Minomeet' },
      { name: 'Meetily Documentation', url: 'https://meetily.ai' },
      { name: 'Granola Pricing & Docs', url: 'https://www.granola.ai' },
      { name: 'MacWhisper Official', url: 'https://goodsnooze.gumroad.com/l/macwhisper' },
      { name: 'Otter.ai Pricing', url: 'https://otter.ai/pricing' },
      { name: 'Fireflies.ai Pricing', url: 'https://fireflies.ai/pricing' }
    ]
  });
})();
