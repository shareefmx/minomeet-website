import React from 'react';
import { 
  ShieldCheck, 
  Mic, 
  Cpu, 
  FileText, 
  Mail, 
  Terminal, 
  Boxes, 
  UploadCloud, 
  MessageSquare, 
  Sparkles, 
  ArrowRight,
  Zap,
  Layers,
  CheckCircle2,
  HardDrive
} from 'lucide-react';

export const FeaturesBento: React.FC = () => {
  return (
    <section id="features" className="relative py-24 bg-dark-950 overflow-hidden">
      
      {/* Background glow orbs */}
      <div className="absolute top-1/4 right-10 w-96 h-96 bg-brand-500/10 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-brand-cyan/10 blur-[130px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-300 text-xs font-mono mb-4">
            <Sparkles className="w-3.5 h-3.5 text-brand-400" />
            Unmatched Feature Architecture
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight mb-4">
            Built for Extreme Privacy, <br />
            <span className="text-gradient">Engineered for Absolute Clarity</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Every feature in Minomeet is designed to replace painful manual note-taking while keeping your intellectual property securely on your machine.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
          
          {/* Card 1: 100% Privacy-First Architecture (Large Card) */}
          <div className="md:col-span-2 p-6 sm:p-8 rounded-2xl bg-dark-900/80 border border-white/10 hover:border-emerald-500/40 transition-all duration-300 relative group overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <ShieldCheck className="w-32 h-32 text-emerald-400" />
            </div>
            
            <div className="p-3 w-fit rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>

            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-mono text-emerald-400 uppercase font-semibold">Core Guarantee</span>
            </div>

            <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-2">
              100% Privacy & Zero Telemetry
            </h3>

            <p className="text-sm text-slate-300 leading-relaxed mb-6 max-w-md">
              No cloud bots entering your meetings. Audio streams, live transcripts, and embeddings are processed on-device. When paired with Ollama, zero bytes of meeting data ever leave your computer.
            </p>

            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/5">
              <div className="flex items-center gap-2 text-xs text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Zero Third-Party Storage</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                <span>Local SQLite/JSON DB</span>
              </div>
            </div>
          </div>

          {/* Card 2: Dual Audio Stream Ingestion */}
          <div className="md:col-span-1 lg:col-span-2 p-6 sm:p-8 rounded-2xl bg-dark-900/80 border border-white/10 hover:border-brand-500/40 transition-all duration-300 relative group overflow-hidden">
            <div className="p-3 w-fit rounded-xl bg-brand-500/10 border border-brand-500/20 text-brand-400 mb-4">
              <Mic className="w-6 h-6" />
            </div>

            <span className="text-xs font-mono text-brand-400 uppercase font-semibold block mb-2">Audio Engineering</span>
            <h3 className="font-display font-bold text-xl sm:text-2xl text-white mb-2">
              Dual-Channel Audio Capture
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed mb-4">
              Seamlessly mixes hardware microphone input with system audio from Google Meet, Zoom, Microsoft Teams, Slack Huddles, or browser tabs with zero lag.
            </p>

            <div className="p-3 rounded-xl bg-dark-950/80 border border-white/5 font-mono text-xs text-brand-300 flex items-center justify-between">
              <span>Mic (PCM) + Tab Loopback</span>
              <span className="text-emerald-400 font-bold">48kHz Mixed</span>
            </div>
          </div>

          {/* Card 3: Multi-Model AI Engine */}
          <div className="md:col-span-2 lg:col-span-2 p-6 rounded-2xl bg-dark-900/80 border border-white/10 hover:border-cyan-500/40 transition-all duration-300">
            <div className="p-3 w-fit rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 mb-4">
              <Cpu className="w-6 h-6" />
            </div>

            <span className="text-xs font-mono text-cyan-400 uppercase font-semibold block mb-2">LLM Orchestration</span>
            <h3 className="font-display font-bold text-xl text-white mb-2">
              Multi-Model AI Orchestration
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
              Connect to local Ollama (Llama 3.3, DeepSeek R1, Qwen) or frontier cloud APIs (Claude 3.7 Sonnet, GPT-4o, Gemini 2.5, Groq).
            </p>

            <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
              <span className="px-2 py-1 rounded bg-dark-950 border border-white/5 text-emerald-300">Ollama</span>
              <span className="px-2 py-1 rounded bg-dark-950 border border-white/5 text-amber-300">Claude 3.7</span>
              <span className="px-2 py-1 rounded bg-dark-950 border border-white/5 text-indigo-300">GPT-4o</span>
              <span className="px-2 py-1 rounded bg-dark-950 border border-white/5 text-cyan-300">Gemini 2.5</span>
              <span className="px-2 py-1 rounded bg-dark-950 border border-white/5 text-rose-300">Groq</span>
            </div>
          </div>

          {/* Card 4: Executive MOM & Action Matrix */}
          <div className="md:col-span-1 lg:col-span-2 p-6 rounded-2xl bg-dark-900/80 border border-white/10 hover:border-amber-500/40 transition-all duration-300">
            <div className="p-3 w-fit rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 mb-4">
              <FileText className="w-6 h-6" />
            </div>

            <span className="text-xs font-mono text-amber-400 uppercase font-semibold block mb-2">Executive Output</span>
            <h3 className="font-display font-bold text-xl text-white mb-2">
              Structured Executive MOMs
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-4">
              Automatically generates structured Executive Summaries, Key Decisions with rationale, and interactive Action Items with assignees and due dates.
            </p>

            <div className="p-2.5 rounded-lg bg-dark-950 border border-white/5 text-[11px] font-mono text-slate-300 flex items-center justify-between">
              <span>Action Matrix Extraction</span>
              <span className="text-amber-400 font-bold">Auto-Assigned</span>
            </div>
          </div>

          {/* Card 5: Ask Your Meetings Assistant */}
          <div className="md:col-span-1 lg:col-span-1 p-6 rounded-2xl bg-dark-900/80 border border-white/10 hover:border-rose-500/40 transition-all duration-300">
            <div className="p-3 w-fit rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 mb-4">
              <MessageSquare className="w-5 h-5" />
            </div>
            <h4 className="font-display font-bold text-base text-white mb-1.5">Ask Meetings AI</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Ask natural-language questions across transcripts with grounded timestamp citations.
            </p>
          </div>

          {/* Card 6: 1-Click Follow-Up Emails */}
          <div className="md:col-span-1 lg:col-span-1 p-6 rounded-2xl bg-dark-900/80 border border-white/10 hover:border-indigo-500/40 transition-all duration-300">
            <div className="p-3 w-fit rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 mb-4">
              <Mail className="w-5 h-5" />
            </div>
            <h4 className="font-display font-bold text-base text-white mb-1.5">1-Click Email Recaps</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Instant email drafting in Professional, Concise, or Action-Oriented tone presets.
            </p>
          </div>

          {/* Card 7: Terminal Global CLI */}
          <div className="md:col-span-1 lg:col-span-1 p-6 rounded-2xl bg-dark-900/80 border border-white/10 hover:border-emerald-500/40 transition-all duration-300">
            <div className="p-3 w-fit rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 mb-4">
              <Terminal className="w-5 h-5" />
            </div>
            <h4 className="font-display font-bold text-base text-white mb-1.5">Global Terminal CLI</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Launch via <code className="text-brand-300">minomeet</code> and press 'o' to open browser immediately.
            </p>
          </div>

          {/* Card 8: Docker Containerization */}
          <div className="md:col-span-1 lg:col-span-1 p-6 rounded-2xl bg-dark-900/80 border border-white/10 hover:border-cyan-500/40 transition-all duration-300">
            <div className="p-3 w-fit rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 mb-4">
              <Boxes className="w-5 h-5" />
            </div>
            <h4 className="font-display font-bold text-base text-white mb-1.5">Docker Persistent Stack</h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              1-command deployment with persistent volume preservation across updates.
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};

