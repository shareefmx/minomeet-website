import React from 'react';
import { Layers, Terminal, Cpu, HardDrive, Layout, ArrowRight, ShieldCheck, Zap } from 'lucide-react';

export const SystemArchitecture: React.FC = () => {
  return (
    <section id="architecture" className="relative py-24 bg-dark-900 border-b border-white/10 overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-brand-500/10 blur-[130px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-300 text-xs font-mono mb-4">
            <Layers className="w-3.5 h-3.5 text-brand-400" />
            Engineering Topology
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight mb-4">
            End-to-End System <br />
            <span className="text-gradient">Architecture & Data Flow</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            A modular monorepo stack with a React 18 frontend, an Express/TypeScript API backend, Python Whisper neural workers, and dynamic multi-model LLM routing.
          </p>
        </div>

        {/* Architecture Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-4 text-left">
          
          {/* Layer 1: Ingestion */}
          <div className="p-6 rounded-2xl bg-dark-950 border border-white/10 relative group">
            <div className="p-3 w-fit rounded-xl bg-brand-500/10 text-brand-400 mb-4 font-mono text-xs font-bold">
              01 • Ingestion
            </div>
            <h3 className="font-display font-bold text-lg text-white mb-2">Audio Ingestion</h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              Dual-stream capture from hardware microphones and browser audio loopback (Web Audio API & FFmpeg).
            </p>
            <div className="p-3 rounded-lg bg-dark-900 border border-white/5 font-mono text-[11px] text-slate-300 space-y-1">
              <div>• Web Audio API</div>
              <div>• FFmpeg Virtual Loopback</div>
              <div>• Drag & Drop Audio Upload</div>
            </div>
          </div>

          {/* Layer 2: Transcription */}
          <div className="p-6 rounded-2xl bg-dark-950 border border-white/10 relative group">
            <div className="p-3 w-fit rounded-xl bg-cyan-500/10 text-cyan-400 mb-4 font-mono text-xs font-bold">
              02 • Neural STT
            </div>
            <h3 className="font-display font-bold text-lg text-white mb-2">Whisper Engine</h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              On-device Python Whisper models decode streaming audio chunks with sub-300ms latency.
            </p>
            <div className="p-3 rounded-lg bg-dark-900 border border-white/5 font-mono text-[11px] text-slate-300 space-y-1">
              <div>• Python 3.10+ STT Engine</div>
              <div>• Real-time Waveform Buffer</div>
              <div>• Speaker Timestamps</div>
            </div>
          </div>

          {/* Layer 3: AI Orchestration */}
          <div className="p-6 rounded-2xl bg-dark-950 border border-white/10 relative group">
            <div className="p-3 w-fit rounded-xl bg-amber-500/10 text-amber-400 mb-4 font-mono text-xs font-bold">
              03 • AI Synthesis
            </div>
            <h3 className="font-display font-bold text-lg text-white mb-2">Multi-Model LLM</h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              Routes transcripts into Ollama, Claude 3.7, GPT-4o, Gemini 2.5, or custom OpenAI servers.
            </p>
            <div className="p-3 rounded-lg bg-dark-900 border border-white/5 font-mono text-[11px] text-slate-300 space-y-1">
              <div>• Ollama (Offline Local)</div>
              <div>• Cloud Zero-Retention APIs</div>
              <div>• Robust JSON Normalizer</div>
            </div>
          </div>

          {/* Layer 4: Client & Export */}
          <div className="p-6 rounded-2xl bg-dark-950 border border-white/10 relative group">
            <div className="p-3 w-fit rounded-xl bg-emerald-500/10 text-emerald-400 mb-4 font-mono text-xs font-bold">
              04 • Client & CLI
            </div>
            <h3 className="font-display font-bold text-lg text-white mb-2">React 18 & CLI</h3>
            <p className="text-xs text-slate-400 leading-relaxed mb-4">
              Interactive glassmorphism UI, global terminal binary (`minomeet`), and Markdown/PDF export.
            </p>
            <div className="p-3 rounded-lg bg-dark-900 border border-white/5 font-mono text-[11px] text-slate-300 space-y-1">
              <div>• Vite 6 + React 18 + Tailwind</div>
              <div>• Global CLI (`npm link`)</div>
              <div>• 1-Click Email & Markdown</div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

