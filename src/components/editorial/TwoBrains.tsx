import React from 'react';
import { Mic, Cpu, Sparkles, Zap, Layers, CheckCircle2 } from 'lucide-react';

export const TwoBrains: React.FC = () => {
  return (
    <section id="two-brains" className="py-20 bg-[#FAFAFB] border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-200 inline-block mb-3">
            Complementary Intelligence
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-zinc-900 tracking-tight mb-3">
            The Two Brains Behind Minomeet
          </h2>
          <p className="text-sm text-zinc-600">
            Minomeet separates acoustic perception from semantic synthesis, working together like two specialists on the same meeting.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
          
          {/* Brain 1: The Acoustic Transcriber */}
          <div className="p-8 rounded-2xl bg-white border border-zinc-200 shadow-soft hover:shadow-lifted transition-all">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700">
                  <Mic className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono font-bold text-indigo-700 uppercase">Brain 01</span>
                  <h3 className="font-display font-bold text-lg text-zinc-900">
                    The Acoustic Transcriber
                  </h3>
                </div>
              </div>
              <span className="text-xs font-mono text-zinc-500">PCM 48kHz</span>
            </div>

            <p className="text-sm text-zinc-600 leading-relaxed mb-6">
              Responsible for the physical acoustics. It mixes hardware microphone signals with system loopback audio from Zoom/Meet and feeds raw chunks into local Whisper neural models with zero network roundtrips.
            </p>

            <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 font-mono text-xs text-zinc-700 space-y-2">
              <div className="flex items-center justify-between">
                <span>• Web Audio API Loopback:</span>
                <span className="text-emerald-700 font-semibold">Active</span>
              </div>
              <div className="flex items-center justify-between">
                <span>• Whisper Model Latency:</span>
                <span className="text-indigo-700 font-semibold">&lt; 300ms</span>
              </div>
              <div className="flex items-center justify-between">
                <span>• Privacy Guarantee:</span>
                <span className="text-emerald-700 font-semibold">100% On-Device</span>
              </div>
            </div>
          </div>

          {/* Brain 2: The Executive Synthesizer */}
          <div className="p-8 rounded-2xl bg-white border border-zinc-200 shadow-soft hover:shadow-lifted transition-all">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800">
                  <Cpu className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-xs font-mono font-bold text-amber-800 uppercase">Brain 02</span>
                  <h3 className="font-display font-bold text-lg text-zinc-900">
                    The Executive Synthesizer
                  </h3>
                </div>
              </div>
              <span className="text-xs font-mono text-zinc-500">Multi-LLM</span>
            </div>

            <p className="text-sm text-zinc-600 leading-relaxed mb-6">
              Responsible for reasoning and extraction. It transforms unstructured conversational transcripts into structured Executive Summaries, Key Decisions with rationale, and interactive Action Item matrices.
            </p>

            <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 font-mono text-xs text-zinc-700 space-y-2">
              <div className="flex items-center justify-between">
                <span>• Multi-Model LLM Choice:</span>
                <span className="text-amber-800 font-semibold">Ollama / Claude / GPT</span>
              </div>
              <div className="flex items-center justify-between">
                <span>• Structured JSON Schemas:</span>
                <span className="text-indigo-700 font-semibold">Validated</span>
              </div>
              <div className="flex items-center justify-between">
                <span>• 1-Click Email Recaps:</span>
                <span className="text-emerald-700 font-semibold">3 Tone Presets</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
