import {
  AlertTriangle,
  Calendar,
  Check,
  FileText,
  Headphones,
  Mail,
  MessageSquare,
  Mic,
  Pause,
  Sparkles,
  Undo2,
} from 'lucide-react';

export function RecordTranscribeMockup() {
  return (
    <div className="overflow-hidden rounded-window border border-surface-border bg-white shadow-window">
      <div className="flex items-center justify-between border-b border-surface-border bg-surface-subtle px-4 py-2.5 text-xs">
        <div className="flex items-center gap-2 font-semibold text-ink-primary">
          <Mic className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
          <span>Capture &amp; Live Transcript</span>
        </div>
        <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand-800">
          Offline Ready
        </span>
      </div>
      <div className="space-y-4 p-5 text-xs">
        <div className="flex items-center justify-between rounded-card border border-surface-border bg-surface-subtle p-3">
          <div>
            <p className="font-semibold text-ink-primary">Mic + System Audio</p>
            <p className="text-[11px] text-gray-600">Parakeet TDT 0.6B v3 · Whisper</p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-lg border border-surface-border bg-white px-2.5 py-1 font-medium text-ink-primary">
            <Pause className="h-3 w-3" aria-hidden="true" />
            <span>Pause / Resume</span>
          </span>
        </div>

        <div className="space-y-2.5 rounded-card border border-surface-border p-3.5">
          <div className="flex items-center justify-between">
            <span className="font-semibold text-ink-primary">Live Transcript</span>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-brand-700">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              <span>Enhance</span>
            </span>
          </div>
          <p className="leading-relaxed text-gray-600">
            <span className="font-mono text-gray-500">[01:08]</span> Imported recording and live
            call audio stay strictly on-device with no meeting bot joining the call.
          </p>
        </div>
      </div>
    </div>
  );
}

export function MomTemplatesMockup() {
  return (
    <div className="overflow-hidden rounded-window border border-surface-border bg-white shadow-window">
      <div className="flex items-center justify-between border-b border-surface-border bg-surface-subtle px-4 py-2.5 text-xs">
        <div className="flex items-center gap-2 font-semibold text-ink-primary">
          <FileText className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
          <span>Minutes of Meeting Editor</span>
        </div>
        <span className="inline-flex items-center gap-1 font-medium text-gray-600">
          <Undo2 className="h-3 w-3" aria-hidden="true" />
          <span>Editable + Undo</span>
        </span>
      </div>
      <div className="space-y-4 p-5 text-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-semibold text-brand-700">AI-Suggested Title</p>
            <p className="font-bold text-ink-primary">Weekly Engineering Sync</p>
          </div>
          <span className="rounded-lg border border-surface-border bg-surface-subtle px-2.5 py-1 text-[11px] font-medium text-gray-600">
            5 Templates + Custom
          </span>
        </div>

        <div className="rounded-card border border-surface-border bg-surface-subtle p-3.5">
          <p className="font-semibold text-ink-primary">Detected Participants</p>
          <p className="mt-1 text-gray-600">Maya, Omar, Elena</p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            {['PDF', 'Word', 'Markdown', 'Print'].map((fmt) => (
              <span
                key={fmt}
                className="inline-flex items-center gap-1 rounded-md border border-surface-border bg-white px-2 py-0.5 text-[11px] font-medium text-ink-primary"
              >
                <Check className="h-3 w-3 text-brand-700" aria-hidden="true" />
                <span>{fmt}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function AskEmailCalendarMockup() {
  return (
    <div className="overflow-hidden rounded-window border border-surface-border bg-white shadow-window">
      <div className="flex items-center justify-between border-b border-surface-border bg-surface-subtle px-4 py-2.5 text-xs">
        <div className="flex items-center gap-2 font-semibold text-ink-primary">
          <MessageSquare className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
          <span>Ask Your Meetings &amp; Follow-Up</span>
        </div>
        <span className="text-[11px] font-medium text-gray-600">Qwen 3.5 4B or API Key</span>
      </div>
      <div className="space-y-3 p-5 text-xs">
        <div className="rounded-card border border-surface-border bg-surface-subtle p-3">
          <div className="flex items-center gap-2 font-semibold text-ink-primary">
            <Mail className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
            <span>AI-Written Follow-Up Email</span>
          </div>
          <p className="mt-1.5 text-gray-600">
            Ready to review and send with action owners and key decisions summarized.
          </p>
        </div>

        <div className="rounded-card border border-surface-border bg-white p-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 font-semibold text-ink-primary">
              <Calendar className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
              <span>Google &amp; Outlook Calendar</span>
            </div>
            <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[11px] font-semibold text-brand-800">
              Read-only
            </span>
          </div>
          <p className="mt-1.5 text-gray-600">
            Tokens encrypted on device · Backup &amp; restore · Auto-delete old audio
          </p>
        </div>
      </div>
    </div>
  );
}

export function InterpreterBetaMockup() {
  return (
    <div className="overflow-hidden rounded-window border border-surface-border bg-white shadow-window">
      <div className="flex items-center justify-between border-b border-surface-border bg-surface-subtle px-4 py-2.5 text-xs">
        <div className="flex items-center gap-2 font-semibold text-ink-primary">
          <Headphones className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
          <span>AI Interpreter</span>
        </div>
        <span className="rounded-full border border-brand-200 bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand-800">
          Beta
        </span>
      </div>
      <div className="space-y-3 p-5 text-xs">
        <div className="rounded-card border border-surface-border bg-surface-subtle p-3.5">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-600">
            Live Translation Stream
          </p>
          <p className="mt-1.5 text-sm font-medium text-ink-primary">
            Real-time translated captions for supported languages
          </p>
        </div>

        <div className="flex items-start gap-2.5 rounded-card border border-amber-200 bg-amber-50/70 p-3.5 text-amber-950">
          <AlertTriangle
            className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
            aria-hidden="true"
          />
          <ul className="space-y-1">
            <li>Supported languages only</li>
            <li>About 2 to 5 s delay</li>
            <li>Headphones needed</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
