import React from 'react';
import { Zap, Play, Terminal, ArrowRight } from 'lucide-react';
import { GithubIcon } from '../common/Icons';

interface BottomCtaProps {
  onOpenVideo: () => void;
  onOpenQuickstart: () => void;
  onOpenStarModal: () => void;
}

export const BottomCta: React.FC<BottomCtaProps> = ({ onOpenVideo, onOpenQuickstart, onOpenStarModal }) => {
  return (
    <section className="relative py-24 bg-dark-950 overflow-hidden">
      
      {/* Radiant gradient mesh */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-r from-brand-600/20 via-indigo-600/20 to-brand-cyan/20 blur-[140px] rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        
        <div className="p-8 sm:p-14 rounded-3xl bg-dark-900/90 border border-white/10 shadow-2xl backdrop-blur-2xl relative overflow-hidden">
          
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-brand-500/10 border border-brand-500/25 text-brand-300 text-xs font-mono mb-6">
            <Zap className="w-3.5 h-3.5 text-brand-400" />
            100% Free & Open-Source Under MIT License
          </div>

          <h2 className="font-display font-bold text-3xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.1] mb-6">
            Ready to Reclaim 5+ Hours <br />
            <span className="text-gradient">of Meeting Notes Every Week?</span>
          </h2>

          <p className="text-sm sm:text-base md:text-lg text-slate-300 max-w-2xl mx-auto mb-10 leading-relaxed">
            Run Minomeet locally on your machine or deploy it to your private team cluster with Docker. Zero bots, zero cloud audio leakage, and instant executive summaries.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={onOpenQuickstart}
              className="flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-brand-600 via-indigo-600 to-brand-cyan hover:from-brand-500 hover:to-cyan-400 shadow-xl shadow-brand-500/30 transition-all transform hover:-translate-y-0.5"
            >
              <Terminal className="w-4 h-4" />
              <span>Get Started Free with CLI</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <a
              href="https://github.com/shareefmx/minomeet"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-4 rounded-xl font-semibold text-sm text-slate-200 bg-dark-850 hover:bg-dark-800 border border-white/10 hover:border-brand-500/40 transition-all"
            >
              <GithubIcon className="w-4 h-4" />
              <span>Star on GitHub ★</span>
            </a>

            <button
              onClick={onOpenVideo}
              className="flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-4 rounded-xl font-medium text-xs text-slate-400 hover:text-white transition-colors"
            >
              <Play className="w-3.5 h-3.5 text-brand-400 fill-brand-400" />
              <span>Watch Video Walkthrough</span>
            </button>
          </div>

        </div>

      </div>
    </section>
  );
};
