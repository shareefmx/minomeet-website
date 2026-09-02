import React from 'react';
import { Play, Terminal, ArrowRight, Star } from 'lucide-react';
import { GithubIcon } from '../common/Icons';

interface BottomCtaProps {
  onOpenVideo: () => void;
  onOpenQuickstart: () => void;
  onOpenStarModal: () => void;
}

export const BottomCta: React.FC<BottomCtaProps> = ({ onOpenVideo, onOpenQuickstart, onOpenStarModal }) => {
  return (
    <section className="py-24 bg-white dotted-grid overflow-hidden border-b border-zinc-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        
        <div className="p-8 sm:p-14 rounded-2xl bg-white border border-zinc-200 shadow-lifted">
          
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-mono font-medium text-indigo-700 mb-6">
            <span>⚡ Minomeet v1.2.0 · Open Source (MIT)</span>
          </div>

          <h2 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl text-zinc-900 tracking-tight leading-tight mb-4">
            Start taking structured <br />
            meeting notes in seconds.
          </h2>

          <p className="text-sm sm:text-base text-zinc-600 max-w-xl mx-auto mb-8 leading-relaxed">
            Run on-device on your laptop with Ollama or connect your favorite cloud LLM. Zero meeting bots, zero cloud audio uploads.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              onClick={onOpenQuickstart}
              className="flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 rounded-lg font-semibold text-sm text-white bg-zinc-900 hover:bg-black shadow-cyber transition-all transform active:scale-95"
            >
              <Terminal className="w-4 h-4" />
              <span>Get Started with CLI</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="https://github.com/shareefmx/minomeet"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3.5 rounded-lg font-semibold text-sm text-zinc-800 bg-white hover:bg-zinc-50 border border-zinc-200 shadow-soft hover:shadow-lifted transition-all"
            >
              <GithubIcon className="w-4 h-4" />
              <span>Star on GitHub ★</span>
            </a>

            <button
              onClick={onOpenVideo}
              className="flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-3.5 rounded-lg font-medium text-xs text-zinc-600 hover:text-zinc-900 transition-colors"
            >
              <Play className="w-3.5 h-3.5 text-indigo-600 fill-indigo-600" />
              <span>Watch Video Walkthrough</span>
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
