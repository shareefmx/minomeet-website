'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  Calendar,
  FileText,
  Film,
  Headphones,
  Languages,
  Mail,
  MessageSquare,
  Mic,
  Pause,
  Play,
  Sparkles,
  Undo2,
  Upload,
} from 'lucide-react';
import { siteConfig, withBasePath } from '@/config/site.config';

interface DemoScene {
  id: 'record' | 'mom' | 'ask' | 'interpreter';
  label: string;
  sidebarLabel: string;
  badge: string;
}

const SCENES: DemoScene[] = [
  {
    id: 'record',
    label: '1. Record & Transcribe',
    sidebarLabel: 'Recording',
    badge: 'Parakeet TDT 0.6B v3 · On-device',
  },
  {
    id: 'mom',
    label: '2. MOM & Templates',
    sidebarLabel: 'Minutes',
    badge: 'Qwen 3.5 4B · 5 Templates + Custom',
  },
  {
    id: 'ask',
    label: '3. Ask & Follow-Up',
    sidebarLabel: 'Ask Meetings',
    badge: 'Local Search · Follow-Up Draft',
  },
  {
    id: 'interpreter',
    label: '4. Interpreter (Beta)',
    sidebarLabel: 'Interpreter',
    badge: 'Beta · ~2–5s delay · Headphones',
  },
];

const WAVE_HEIGHTS = [36, 72, 54, 92, 68, 84, 42, 76, 95, 60, 48, 80, 64, 38];

export function AppDemoPlayer() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [viewMode, setViewMode] = useState<'interactive' | 'video'>('interactive');

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      setIsPlaying(false);
    }
  }, []);

  useEffect(() => {
    if (!isPlaying || viewMode !== 'interactive') return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SCENES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [isPlaying, viewMode]);

  const currentScene = SCENES[activeIndex];

  return (
    <div className="mx-auto mt-12 max-w-5xl">
      {/* Mode & Scene Controls */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3 px-1">
        <div
          role="tablist"
          aria-label="Application preview scenes"
          className="flex flex-wrap items-center gap-1.5"
        >
          {SCENES.map((scene, idx) => {
            const selected = viewMode === 'interactive' && activeIndex === idx;
            return (
              <button
                key={scene.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => {
                  setViewMode('interactive');
                  setActiveIndex(idx);
                }}
                className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                  selected
                    ? 'bg-brand-700 text-white shadow-soft'
                    : 'border border-surface-border bg-white text-gray-600 hover:bg-surface-subtle hover:text-ink-primary'
                }`}
              >
                {scene.label}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() =>
              setViewMode((prev) => (prev === 'interactive' ? 'video' : 'interactive'))
            }
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
              viewMode === 'video'
                ? 'border-brand-700 bg-brand-700 text-white'
                : 'border-surface-border bg-white text-ink-primary hover:bg-surface-subtle'
            }`}
          >
            <Film className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{viewMode === 'video' ? 'Back to Interactive' : 'Snap Video Reel'}</span>
          </button>

          {viewMode === 'interactive' && (
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              aria-label={isPlaying ? 'Pause scene rotation' : 'Play scene rotation'}
              className="inline-flex items-center gap-1.5 rounded-full border border-surface-border bg-white px-3 py-1.5 text-xs font-semibold text-ink-primary transition-colors hover:bg-surface-subtle"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Play</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* macOS App Window Frame */}
      <div className="overflow-hidden rounded-hero border border-surface-border bg-white shadow-window">
        {/* Title Bar */}
        <div className="flex items-center justify-between border-b border-surface-border bg-surface-subtle px-4 py-3">
          <div className="flex items-center gap-2" aria-hidden="true">
            <span className="h-3 w-3 rounded-full bg-rose-400" />
            <span className="h-3 w-3 rounded-full bg-amber-400" />
            <span className="h-3 w-3 rounded-full bg-emerald-400" />
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold text-ink-primary">
            <Image
              src={withBasePath('/images/logo-128.webp')}
              alt=""
              width={18}
              height={18}
              loading="eager"
              className="h-4 w-4 rounded"
            />
            <span>{siteConfig.fullName}</span>
            <span className="hidden text-gray-500 sm:inline">·</span>
            <span className="hidden font-medium text-gray-600 sm:inline">
              {viewMode === 'video' ? 'Application Demo Reel' : currentScene.badge}
            </span>
          </div>

          <div className="rounded-full border border-brand-200 bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand-800">
            Local-First
          </div>
        </div>

        {viewMode === 'video' ? (
          <div className="bg-surface-subtle p-3 sm:p-5">
            <div className="overflow-hidden rounded-card border border-surface-border bg-white">
              <video
                src={withBasePath('/media/minomeet-demo.mp4')}
                width={1280}
                height={550}
                controls
                autoPlay
                loop
                muted
                playsInline
                preload="metadata"
                aria-label="Minomeet AI application walkthrough video"
                className="h-auto w-full bg-white"
              >
                Your browser does not support embedded MP4 video. Switch back to the
                Interactive view above to inspect every scene.
              </video>
            </div>
          </div>
        ) : (
          <div className="grid min-h-[390px] md:grid-cols-[220px_1fr]">
            {/* App Sidebar */}
            <div className="hidden border-r border-surface-border bg-surface-subtle/70 p-4 md:flex md:flex-col md:justify-between">
              <div className="space-y-1.5">
                <p className="px-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-gray-600">
                  Workspace
                </p>
                {SCENES.map((scene, idx) => {
                  const active = activeIndex === idx;
                  const Icon =
                    scene.id === 'record'
                      ? Mic
                      : scene.id === 'mom'
                      ? FileText
                      : scene.id === 'ask'
                      ? MessageSquare
                      : Languages;

                  return (
                    <button
                      key={scene.id}
                      type="button"
                      onClick={() => setActiveIndex(idx)}
                      className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-semibold transition-colors ${
                        active
                          ? 'bg-brand-50 text-brand-800 ring-1 ring-brand-200'
                          : 'text-gray-600 hover:bg-white hover:text-ink-primary'
                      }`}
                    >
                      <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{scene.sidebarLabel}</span>
                    </button>
                  );
                })}

                <div className="pt-4">
                  <p className="px-2.5 pb-1 text-[11px] font-semibold uppercase tracking-wider text-gray-600">
                    Upcoming (Read-Only)
                  </p>
                  <div className="rounded-xl border border-surface-border bg-white p-2.5 text-left">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-ink-primary">
                      <Calendar className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
                      <span>Product Sync</span>
                    </div>
                    <p className="mt-1 text-[11px] text-gray-600">Google &amp; Outlook View</p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl border border-surface-border bg-white p-3 text-left">
                <p className="text-[11px] font-semibold text-ink-primary">Storage on Mac</p>
                <p className="mt-0.5 text-[11px] text-gray-600">
                  Auto-delete old audio &amp; local backup enabled
                </p>
              </div>
            </div>

            {/* Scene Canvas */}
            <div key={currentScene.id} className="animate-scene-in p-5 text-left sm:p-7">
              {currentScene.id === 'record' && (
                <div className="space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-800">
                        <span
                          className="animate-rec-dot h-2 w-2 rounded-full bg-rose-600"
                          aria-hidden="true"
                        />
                        <span>Recording Mic + System Audio</span>
                      </div>
                      <p className="mt-2 text-lg font-bold text-ink-primary">
                        Q3 Roadmap &amp; Release Review
                      </p>
                      <p className="text-xs text-gray-600">
                        AI-suggested title · Participants detected: Alex, Priya, Sam
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-xl border border-surface-border bg-surface-subtle px-3 py-1.5 text-xs font-medium text-ink-primary">
                        <Pause className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Pause</span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-xl border border-surface-border bg-surface-subtle px-3 py-1.5 text-xs font-medium text-ink-primary">
                        <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Import Audio/Video</span>
                      </span>
                    </div>
                  </div>

                  {/* Animated Waveform */}
                  <div className="flex items-center justify-between gap-4 rounded-card border border-surface-border bg-surface-subtle px-4 py-3">
                    <div className="flex h-8 items-center gap-1.5" aria-hidden="true">
                      {WAVE_HEIGHTS.map((height, idx) => (
                        <span
                          key={idx}
                          style={{
                            height: `${height}%`,
                            animationDelay: `${idx * 90}ms`,
                          }}
                          className="animate-wave-bar w-1.5 rounded-full bg-brand-600"
                        />
                      ))}
                    </div>
                    <span className="font-mono text-xs font-semibold text-gray-600">
                      Live · On-device STT
                    </span>
                  </div>

                  {/* Live Transcript */}
                  <div className="space-y-3 rounded-card border border-surface-border bg-white p-4">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-ink-primary">Live Transcript</span>
                      <span className="inline-flex items-center gap-1 font-medium text-brand-700">
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Enhance Ready</span>
                      </span>
                    </div>
                    <div className="space-y-2.5 text-xs leading-relaxed text-gray-700">
                      <p>
                        <span className="mr-2 font-mono text-gray-500">[00:14]</span>
                        <strong className="font-semibold text-ink-primary">Alex:</strong> Let&apos;s
                        keep transcription strictly on-device with Parakeet TDT 0.6B v3 as the
                        default.
                      </p>
                      <p>
                        <span className="mr-2 font-mono text-gray-500">[00:28]</span>
                        <strong className="font-semibold text-ink-primary">Priya:</strong> Agreed,
                        and users can switch to Whisper models or add their own API key anytime.
                      </p>
                      <p>
                        <span className="mr-2 font-mono text-gray-500">[00:41]</span>
                        <strong className="font-semibold text-ink-primary">Sam:</strong> Make sure
                        auto-delete cleans up old raw audio files after export.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {currentScene.id === 'mom' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-semibold text-brand-700">
                        Minutes of Meeting · Editable
                      </span>
                      <p className="text-lg font-bold text-ink-primary">
                        Q3 Roadmap &amp; Release Review
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5 text-xs">
                      <span className="inline-flex items-center gap-1 rounded-lg border border-surface-border bg-surface-subtle px-2.5 py-1 font-medium text-ink-primary">
                        <Undo2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Undo</span>
                      </span>
                      <span className="rounded-lg border border-brand-200 bg-brand-50 px-2.5 py-1 font-semibold text-brand-800">
                        Export: PDF · Word · MD · Print
                      </span>
                    </div>
                  </div>

                  {/* 5 templates + custom */}
                  <div className="flex flex-wrap gap-1.5 text-[11px]">
                    {['Executive MOM', 'Standup', 'Client Call', '1-on-1', 'Project Sync', '+ Custom'].map(
                      (tpl, i) => (
                        <span
                          key={tpl}
                          className={`rounded-full px-2.5 py-1 font-semibold ${
                            i === 0
                              ? 'bg-brand-700 text-white'
                              : 'border border-surface-border bg-surface-subtle text-gray-600'
                          }`}
                        >
                          {tpl}
                        </span>
                      )
                    )}
                  </div>

                  <div className="grid gap-3 rounded-card border border-surface-border bg-surface-subtle p-4 text-xs sm:grid-cols-2">
                    <div className="rounded-xl border border-surface-border bg-white p-3.5">
                      <p className="font-semibold text-ink-primary">Summary &amp; Decisions</p>
                      <ul className="mt-2 list-disc space-y-1.5 pl-4 text-gray-600">
                        <li>Ship macOS Apple Silicon build with local transcription first.</li>
                        <li>Support Qwen 3.5 4B locally plus user-supplied cloud API keys.</li>
                      </ul>
                    </div>
                    <div className="rounded-xl border border-surface-border bg-white p-3.5">
                      <p className="font-semibold text-ink-primary">Action Items</p>
                      <ul className="mt-2 space-y-1.5 text-gray-600">
                        <li>
                          <strong className="text-ink-primary">Alex:</strong> Verify backup &amp;
                          restore flow
                        </li>
                        <li>
                          <strong className="text-ink-primary">Priya:</strong> Publish release
                          notes on GitHub
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}

              {currentScene.id === 'ask' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="text-xs font-semibold text-brand-700">
                        Ask Your Meetings &amp; Follow-Up Email
                      </span>
                      <p className="text-lg font-bold text-ink-primary">
                        Cross-meeting answers &amp; instant draft
                      </p>
                    </div>
                    <span className="rounded-full border border-surface-border bg-surface-subtle px-3 py-1 text-xs font-medium text-gray-600">
                      Qwen 3.5 4B (On-device)
                    </span>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-3 rounded-card border border-surface-border bg-surface-subtle p-4 text-xs">
                      <div className="ml-auto max-w-[85%] rounded-2xl bg-brand-700 px-3.5 py-2 font-medium text-white">
                        What did we decide on local storage and audio cleanup?
                      </div>
                      <div className="rounded-2xl border border-surface-border bg-white p-3 leading-relaxed text-gray-700">
                        <p className="font-semibold text-ink-primary">From Q3 Roadmap Review:</p>
                        <p className="mt-1">
                          Audio, transcripts, and tokens stay on your device. Auto-delete removes
                          old audio files after export, and backups stay local.
                        </p>
                      </div>
                    </div>

                    <div className="rounded-card border border-surface-border bg-white p-4 text-xs">
                      <div className="flex items-center gap-2 font-semibold text-ink-primary">
                        <Mail className="h-4 w-4 text-brand-700" aria-hidden="true" />
                        <span>AI-Written Follow-Up Email</span>
                      </div>
                      <div className="mt-3 space-y-2 rounded-xl border border-surface-border bg-surface-subtle p-3 text-gray-600">
                        <p>
                          <strong className="text-ink-primary">Subject:</strong> Follow-up: Q3
                          Roadmap &amp; Release Review
                        </p>
                        <p className="leading-relaxed">
                          Hi Alex, Priya, and Sam — Thanks for joining. Here are our key
                          decisions and next steps from today&apos;s session...
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {currentScene.id === 'interpreter' && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-2.5 py-0.5 text-xs font-semibold text-brand-800">
                        AI Interpreter (Beta)
                      </span>
                      <p className="mt-1.5 text-lg font-bold text-ink-primary">
                        Live bilingual meeting translation
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-xl border border-surface-border bg-surface-subtle px-3 py-1.5 text-xs font-medium text-ink-primary">
                      <Headphones className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
                      <span>Headphones required</span>
                    </span>
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div className="rounded-card border border-surface-border bg-surface-subtle p-4 text-xs">
                      <p className="font-semibold text-gray-600">Incoming Speech</p>
                      <p className="mt-2 text-sm font-medium text-ink-primary">
                        &ldquo;Let&apos;s review the updated rollout timeline before Friday.&rdquo;
                      </p>
                    </div>
                    <div className="rounded-card border border-brand-200 bg-brand-50/70 p-4 text-xs">
                      <p className="font-semibold text-brand-800">Translated Output (Beta)</p>
                      <p className="mt-2 text-sm font-medium text-ink-primary">
                        &ldquo;Revisemos el calendario de lanzamiento actualizado antes del
                        viernes.&rdquo;
                      </p>
                    </div>
                  </div>

                  <div className="rounded-card border border-surface-border bg-surface-subtle p-3.5 text-xs text-gray-600">
                    <strong className="font-semibold text-ink-primary">Beta limits:</strong>{' '}
                    Supported languages only · Expect approximately 2 to 5 s translation delay ·
                    Use headphones to prevent audio feedback.
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
