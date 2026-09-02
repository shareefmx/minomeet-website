import React, { useState } from 'react';
import { Terminal, Copy, Check, Sparkles } from 'lucide-react';

export const TerminalSnippet: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const command = "git clone https://github.com/shareefmx/minomeet.git && cd minomeet && npm install && npm link";

  const handleCopy = () => {
    navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="w-full max-w-xl mx-auto rounded-xl bg-dark-900/90 border border-white/10 shadow-2xl backdrop-blur-xl overflow-hidden group">
      {/* Terminal Titlebar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-dark-850/90 border-b border-white/5">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
          <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
          <span className="text-[11px] font-mono text-slate-400 ml-2 flex items-center gap-1.5">
            <Terminal className="w-3 h-3 text-brand-400" />
            zsh — quickstart & everyday launch
          </span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-mono font-medium text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/5 transition-all"
        >
          {copied ? (
            <>
              <Check className="w-3 h-3 text-emerald-400" />
              <span className="text-emerald-300">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3 text-slate-400 group-hover:text-brand-300" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Terminal Body */}
      <div className="p-4 font-mono text-xs sm:text-sm text-left leading-relaxed">
        <div className="text-slate-500 select-none text-[11px] mb-1"># 1-Minute Quickstart (Clone & Link CLI)</div>
        <div className="flex items-center gap-2 text-slate-200 overflow-x-auto py-1 scrollbar-none">
          <span className="text-emerald-400 select-none">➜</span>
          <span className="text-brand-300 select-none">~</span>
          <span className="text-slate-100 font-semibold whitespace-nowrap">
            git clone https://github.com/shareefmx/minomeet.git
          </span>
        </div>
        <div className="text-slate-500 select-none text-[11px] mt-2 mb-1"># Then run casually from any folder:</div>
        <div className="flex items-center gap-2 text-slate-200">
          <span className="text-emerald-400 select-none">➜</span>
          <span className="text-brand-300 select-none">~</span>
          <span className="text-brand-400 font-bold">minomeet</span>
          <span className="text-slate-400 text-xs">(Press 'o' to open browser)</span>
        </div>
      </div>
    </div>
  );
};

