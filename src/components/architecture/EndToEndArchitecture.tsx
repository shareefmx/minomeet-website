import React from 'react';
import { Layers, Mic, Cpu, HardDrive, Layout, CheckCircle2, ArrowRight } from 'lucide-react';

export const EndToEndArchitecture: React.FC = () => {
  return (
    <section id="architecture" className="py-24 bg-white border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-400 block mb-2">
            System Topology
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-zinc-900 tracking-tight mb-3">
            The Architecture, End to End
          </h2>
          <p className="text-sm text-zinc-600">
            The complete system in a single view — dual audio ingestion building the transcript, on-device Whisper neural inference, and multi-model LLM structuring.
          </p>
        </div>

        {/* 4 Pipeline Stages */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          
          <div className="p-6 rounded-2xl bg-[#FAFAFB] border border-zinc-200 shadow-soft">
            <div className="text-xs font-mono font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-200 w-fit mb-4">
              01 · INGESTION
            </div>
            <h3 className="font-display font-bold text-base text-zinc-900 mb-2">
              Dual-Channel Audio
            </h3>
            <p className="text-xs text-zinc-600 leading-relaxed mb-4">
              Browser Web Audio API captures microphone audio while loopback grabs Zoom/Meet participants without kernel drivers.
            </p>
            <div className="font-mono text-[11px] text-zinc-500 space-y-1">
              <div>• Web Audio API Loopback</div>
              <div>• FFmpeg Virtual Mixer</div>
              <div>• Drag & Drop Audio Upload</div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#FAFAFB] border border-zinc-200 shadow-soft">
            <div className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200 w-fit mb-4">
              02 · NEURAL STT
            </div>
            <h3 className="font-display font-bold text-base text-zinc-900 mb-2">
              Whisper Decoder
            </h3>
            <p className="text-xs text-zinc-600 leading-relaxed mb-4">
              Streaming PCM audio buffers are transcribed in real-time on local GPU/CPU with sub-300ms latency.
            </p>
            <div className="font-mono text-[11px] text-zinc-500 space-y-1">
              <div>• Python 3.10+ Neural STT</div>
              <div>• Speaker Diarization</div>
              <div>• Zero Cloud Roundtrips</div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#FAFAFB] border border-zinc-200 shadow-soft">
            <div className="text-xs font-mono font-bold text-violet-700 bg-violet-50 px-2.5 py-1 rounded-md border border-violet-200 w-fit mb-4">
              03 · AI REASONING
            </div>
            <h3 className="font-display font-bold text-base text-zinc-900 mb-2">
              Multi-Model LLM
            </h3>
            <p className="text-xs text-zinc-600 leading-relaxed mb-4">
              Structured zero-loss prompt extraction routing transcripts to Ollama, Claude 3.7 Sonnet, GPT-4o, or Gemini 2.5.
            </p>
            <div className="font-mono text-[11px] text-zinc-500 space-y-1">
              <div>• Ollama (100% Offline)</div>
              <div>• Claude 3.7 / GPT-4o / Gemini</div>
              <div>• Schema Normalizer</div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-[#FAFAFB] border border-zinc-200 shadow-soft">
            <div className="text-xs font-mono font-bold text-amber-800 bg-amber-50 px-2.5 py-1 rounded-md border border-amber-200 w-fit mb-4">
              04 · CLIENT OUTPUT
            </div>
            <h3 className="font-display font-bold text-base text-zinc-900 mb-2">
              MOM & 1-Click Emails
            </h3>
            <p className="text-xs text-zinc-600 leading-relaxed mb-4">
              React 18 + Vite frontend renders Executive Summaries, interactive Action Item matrices, and tailored email drafts.
            </p>
            <div className="font-mono text-[11px] text-zinc-500 space-y-1">
              <div>• Executive MOM Notes</div>
              <div>• Markdown & PDF Export</div>
              <div>• Ask Meetings Semantic Q&A</div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
