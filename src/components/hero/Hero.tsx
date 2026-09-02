import React from 'react';
import { 
  Play, 
  ShieldCheck, 
  Cpu, 
  Mic, 
  Mail, 
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { GithubIcon } from '../common/Icons';
import { TerminalSnippet } from './TerminalSnippet';

interface HeroProps {
  onOpenVideo: () => void;
  onExploreDemo: () => void;
  onOpenQuickstart: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenVideo, onExploreDemo, onOpenQuickstart }) => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      {/* Background Glows & Cyber Mesh */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[400px] sm:h-[500px] bg-gradient-to-tr from-brand-600/20 via-indigo-600/15 to-brand-cyan/20 blur-[120px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-10 left-10 w-72 h-72 bg-brand-500/10 blur-[90px] rounded-full pointer-events-none -z-10" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-brand-emerald/10 blur-[100px] rounded-full pointer-events-none -z-10" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        
        {/* Announcement Pill */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/25 backdrop-blur-md mb-8 hover:border-brand-400/40 transition-all shadow-sm group">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-500"></span>
          </span>
          <span className="text-xs font-mono font-medium text-brand-300">
            Minomeet v1.2.0 • 100% Privacy-First AI Meeting Intelligence
          </span>
          <ArrowRight className="w-3.5 h-3.5 text-brand-400 group-hover:translate-x-0.5 transition-transform" />
        </div>

        {/* Hero Main Headline */}
        <h1 className="font-display font-bold text-4xl sm:text-6xl lg:text-7xl tracking-tight text-white max-w-5xl mx-auto leading-[1.1] mb-6">
          Never Take Meeting <br className="hidden sm:inline" />
          <span className="text-gradient">Notes Again.</span>
        </h1>

        {/* Hero Subtitle */}
        <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed mb-10 font-normal">
          Capture dual-channel audio from your microphone and meeting speakers with zero bots. 
          Stream real-time on-device <span className="text-white font-medium">Whisper neural transcription</span>, 
          synthesize structured <span className="text-brand-300 font-medium">Minutes of Meeting (MOM)</span>, extract action item matrices, and generate 1-click follow-up emails via local <span className="text-emerald-400 font-medium">Ollama</span> or <span className="text-cyan-300 font-medium">Cloud LLMs</span>.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
          {/* Watch Video Demo */}
          <button
            onClick={onOpenVideo}
            className="flex items-center justify-center gap-2.5 w-full sm:w-auto px-6 py-3.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-brand-600 via-indigo-600 to-brand-cyan hover:from-brand-500 hover:to-cyan-400 shadow-xl shadow-brand-500/25 hover:shadow-brand-500/40 transition-all transform hover:-translate-y-0.5 group"
          >
            <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Play className="w-3.5 h-3.5 text-white fill-white ml-0.5" />
            </div>
            <span>Watch Video Walkthrough</span>
          </button>

          {/* Interactive Demo Simulator */}
          <button
            onClick={onExploreDemo}
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 rounded-xl font-semibold text-sm text-slate-200 bg-dark-850 hover:bg-dark-800 border border-white/10 hover:border-brand-400/40 shadow-lg transition-all transform hover:-translate-y-0.5"
          >
            <Sparkles className="w-4 h-4 text-brand-400" />
            <span>Try Interactive Simulator</span>
          </button>

          {/* GitHub Star Repo */}
          <a
            href="https://github.com/shareefmx/minomeet"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-3.5 rounded-xl font-semibold text-sm text-slate-300 hover:text-white bg-dark-900/80 hover:bg-dark-850 border border-white/5 hover:border-white/20 transition-all"
          >
            <GithubIcon className="w-4 h-4" />
            <span>GitHub (Star ★)</span>
          </a>
        </div>

        {/* Terminal Quickstart Copy Snippet */}
        <div className="mb-16">
          <TerminalSnippet />
        </div>

        {/* Value Proposition Stats / Pillars */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto pt-6 border-t border-white/10">
          
          <div className="p-4 rounded-xl bg-dark-900/40 border border-white/5 text-left">
            <div className="flex items-center gap-2 text-emerald-400 mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span className="text-xs font-mono font-semibold uppercase tracking-wider">100% Private</span>
            </div>
            <div className="font-display font-bold text-xl text-white">Zero Cloud Leaks</div>
            <p className="text-xs text-slate-400 mt-0.5">Audio & transcripts stay strictly on your local machine.</p>
          </div>

          <div className="p-4 rounded-xl bg-dark-900/40 border border-white/5 text-left">
            <div className="flex items-center gap-2 text-brand-400 mb-1">
              <Mic className="w-4 h-4" />
              <span className="text-xs font-mono font-semibold uppercase tracking-wider">Dual Channel</span>
            </div>
            <div className="font-display font-bold text-xl text-white">Mic + System Audio</div>
            <p className="text-xs text-slate-400 mt-0.5">Captures Zoom, Meet, Teams, & Slack with no bot invites.</p>
          </div>

          <div className="p-4 rounded-xl bg-dark-900/40 border border-white/5 text-left">
            <div className="flex items-center gap-2 text-cyan-400 mb-1">
              <Cpu className="w-4 h-4" />
              <span className="text-xs font-mono font-semibold uppercase tracking-wider">Multi-Model AI</span>
            </div>
            <div className="font-display font-bold text-xl text-white">Ollama & Cloud LLMs</div>
            <p className="text-xs text-slate-400 mt-0.5">Switch between Claude 3.7, GPT-4o, Gemini 2.5, & Groq.</p>
          </div>

          <div className="p-4 rounded-xl bg-dark-900/40 border border-white/5 text-left">
            <div className="flex items-center gap-2 text-amber-400 mb-1">
              <Mail className="w-4 h-4" />
              <span className="text-xs font-mono font-semibold uppercase tracking-wider">1-Click Automation</span>
            </div>
            <div className="font-display font-bold text-xl text-white">Executive Recaps</div>
            <p className="text-xs text-slate-400 mt-0.5">Auto-generated email drafts, PDF & Markdown exports.</p>
          </div>

        </div>

      </div>
    </section>
  );
};
