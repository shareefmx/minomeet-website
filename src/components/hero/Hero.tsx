import React, { useState } from 'react';
import { 
  Play, 
  ShieldCheck, 
  Cpu, 
  Mic, 
  Mail, 
  ArrowRight,
  Sparkles,
  Terminal,
  Copy,
  Check,
  Zap,
  CheckCircle2,
  Lock,
  Layers
} from 'lucide-react';
import { GithubIcon } from '../common/Icons';

interface HeroProps {
  onOpenVideo: () => void;
  onExploreDemo: () => void;
  onOpenQuickstart: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenVideo, onExploreDemo, onOpenQuickstart }) => {
  const [copied, setCopied] = useState(false);
  const command = "git clone https://github.com/shareefmx/minomeet.git && cd minomeet && npm install && npm link";

  const handleCopy = () => {
    navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 dotted-grid overflow-hidden border-b border-zinc-200">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        {/* GraphSight-styled Announcement Chip */}
        <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50/80 px-3.5 py-1 text-xs font-medium text-indigo-700 mb-8 shadow-soft hover:bg-indigo-100/70 transition-all">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600"></span>
          </span>
          <span className="font-mono font-medium">Minomeet 1.2 · Autonomous Meeting Intelligence</span>
          <span className="text-indigo-400">/</span>
          <span className="font-mono text-[11px] bg-white px-1.5 py-0.2 rounded border border-indigo-200 text-indigo-800">
            100% On-Device
          </span>
        </div>

        {/* GraphSight-styled Hero Headline */}
        <h1 className="font-display font-bold text-[clamp(2.25rem,5.5vw,4.5rem)] tracking-tight text-zinc-900 max-w-5xl mx-auto leading-[1.08] mb-6">
          Never take meeting <br className="hidden sm:inline" />
          notes again.
        </h1>

        {/* GraphSight-styled Subtitle */}
        <p className="text-base sm:text-lg md:text-xl text-zinc-600 max-w-3xl mx-auto leading-relaxed mb-10 font-normal">
          Minomeet captures microphone and meeting audio, provides real-time on-device <strong className="text-zinc-900 font-semibold">Whisper transcription</strong>, and synthesizes structured <strong className="text-indigo-700 font-semibold">Minutes of Meeting (MOM)</strong>, Action Item matrices, and 1-click follow-up emails via local <strong className="text-emerald-700 font-semibold">Ollama</strong> or <strong className="text-indigo-700 font-semibold">Claude 3.7 / GPT-4o</strong>.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-12">
          
          {/* Primary Quickstart */}
          <button
            onClick={onOpenQuickstart}
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-lg font-semibold text-sm text-white bg-zinc-900 hover:bg-black shadow-cyber transition-all transform active:scale-95 group"
          >
            <Terminal className="w-4 h-4" />
            <span>Install CLI & Quickstart</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </button>

          {/* Interactive Graph Studio Button */}
          <button
            onClick={onExploreDemo}
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-lg font-semibold text-sm text-zinc-800 bg-white hover:bg-zinc-50 border border-zinc-200/90 shadow-soft hover:shadow-lifted transition-all"
          >
            <Sparkles className="w-4 h-4 text-indigo-600" />
            <span>Try Live Studio Demo</span>
          </button>

          {/* Video Walkthrough CTA */}
          <button
            onClick={onOpenVideo}
            className="flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-3 rounded-lg font-medium text-xs text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 transition-colors"
          >
            <Play className="w-3.5 h-3.5 text-indigo-600 fill-indigo-600" />
            <span>Watch 3-Min Walkthrough</span>
          </button>
        </div>

        {/* GraphSight-styled Terminal Snippet Box */}
        <div className="w-full max-w-2xl mx-auto rounded-xl bg-[#0E0E10] border border-zinc-800 shadow-lifted overflow-hidden text-left mb-16">
          {/* Titlebar */}
          <div className="flex items-center justify-between px-4 py-2.5 bg-[#131316] border-b border-zinc-800">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#FF5F57]"></div>
              <div className="w-3 h-3 rounded-full bg-[#FEBC2E]"></div>
              <div className="w-3 h-3 rounded-full bg-[#28C840]"></div>
              <span className="text-[11px] font-mono text-zinc-400 ml-2">zsh — quickstart & everyday launch</span>
            </div>

            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono font-medium text-zinc-300 hover:text-white bg-zinc-800/80 hover:bg-zinc-700 border border-zinc-700 transition-all"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3 text-emerald-400" />
                  <span className="text-emerald-300">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3 text-zinc-400" />
                  <span>Copy</span>
                </>
              )}
            </button>
          </div>

          {/* Body */}
          <div className="p-4 font-mono text-xs sm:text-sm text-zinc-200 space-y-2">
            <div className="text-zinc-500 text-[11px] select-none"># Install dependencies & link global CLI command</div>
            <div className="flex items-center gap-2 text-zinc-100 overflow-x-auto">
              <span className="text-emerald-400 select-none">$</span>
              <span className="whitespace-nowrap">git clone https://github.com/shareefmx/minomeet.git && cd minomeet && npm install && npm link</span>
            </div>
            <div className="text-zinc-500 text-[11px] select-none pt-1"># Run casually from any folder:</div>
            <div className="flex items-center gap-2 text-zinc-100">
              <span className="text-emerald-400 select-none">$</span>
              <span className="text-emerald-300 font-bold">minomeet</span>
              <span className="text-zinc-400 text-xs">(Press 'o' to open browser)</span>
            </div>
          </div>

          {/* Status Bar */}
          <div className="px-4 py-2 bg-[#131316] border-t border-zinc-800/80 flex items-center justify-between text-[11px] font-mono text-zinc-400">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
              ✓ minomeet connected · 100% on-device · 0 bytes cloud egress
            </span>
            <span className="text-zinc-500 hidden sm:inline">Port 5001 / 5173</span>
          </div>
        </div>

        {/* Value Proposition Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto pt-6 border-t border-zinc-200">
          
          <div className="p-4 rounded-xl bg-white border border-zinc-200 shadow-soft text-left">
            <div className="flex items-center gap-2 text-emerald-700 mb-1">
              <ShieldCheck className="w-4 h-4" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider">100% Private</span>
            </div>
            <div className="font-display font-bold text-base text-zinc-900">Zero Cloud Audio</div>
            <p className="text-xs text-zinc-500 mt-0.5">Audio & transcripts stay strictly on your local disk.</p>
          </div>

          <div className="p-4 rounded-xl bg-white border border-zinc-200 shadow-soft text-left">
            <div className="flex items-center gap-2 text-indigo-700 mb-1">
              <Mic className="w-4 h-4" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider">Dual Channel</span>
            </div>
            <div className="font-display font-bold text-base text-zinc-900">Mic + Meeting Audio</div>
            <p className="text-xs text-zinc-500 mt-0.5">Captures Zoom, Meet, Teams, Slack with no bot invites.</p>
          </div>

          <div className="p-4 rounded-xl bg-white border border-zinc-200 shadow-soft text-left">
            <div className="flex items-center gap-2 text-cyan-700 mb-1">
              <Cpu className="w-4 h-4" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider">Multi-Model AI</span>
            </div>
            <div className="font-display font-bold text-base text-zinc-900">Ollama & Cloud LLMs</div>
            <p className="text-xs text-zinc-500 mt-0.5">Choose Claude 3.7, GPT-4o, Gemini 2.5, or local Llama.</p>
          </div>

          <div className="p-4 rounded-xl bg-white border border-zinc-200 shadow-soft text-left">
            <div className="flex items-center gap-2 text-amber-700 mb-1">
              <Mail className="w-4 h-4" />
              <span className="text-xs font-mono font-bold uppercase tracking-wider">Automation</span>
            </div>
            <div className="font-display font-bold text-base text-zinc-900">1-Click Email Recaps</div>
            <p className="text-xs text-zinc-500 mt-0.5">Instant Professional & Action-Oriented email drafts.</p>
          </div>

        </div>

      </div>
    </section>
  );
};
