import React from 'react';
import { Zap, Play, Heart, ExternalLink } from 'lucide-react';
import { GithubIcon } from '../common/Icons';

interface FooterProps {
  onOpenVideo: () => void;
  onOpenStarModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenVideo, onOpenStarModal }) => {
  return (
    <footer className="bg-dark-950 border-t border-white/10 pt-16 pb-12 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/5">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-cyan text-white shadow-md">
                <Zap className="w-4 h-4" />
              </div>
              <span className="font-display font-bold text-lg text-white">
                Minomeet<span className="text-brand-400">.ai</span>
              </span>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Autonomous On-Device & Cloud AI Meeting Intelligence. Captures dual-channel audio, provides real-time Whisper transcription, and synthesizes structured Executive Minutes of Meeting (MOM).
            </p>

            <div className="flex items-center gap-3 text-xs">
              <a
                href="https://github.com/shareefmx/minomeet"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-slate-300 hover:text-white transition-colors"
              >
                <GithubIcon className="w-4 h-4" />
                <span>shareefmx/minomeet</span>
              </a>
              <span className="text-slate-600">•</span>
              <span className="text-emerald-400 font-mono">MIT Licensed</span>
            </div>
          </div>

          {/* Product Links */}
          <div className="space-y-3 text-left">
            <h4 className="font-display font-semibold text-xs text-white uppercase tracking-wider">Product</h4>
            <ul className="space-y-2">
              <li><a href="#video-studio" className="hover:text-white transition-colors">Video Motion Graph</a></li>
              <li><a href="#live-simulator" className="hover:text-white transition-colors">Live App Simulator</a></li>
              <li><a href="#features" className="hover:text-white transition-colors">Core Capabilities</a></li>
              <li><a href="#ai-engines" className="hover:text-white transition-colors">Multi-Model AI Matrix</a></li>
              <li><a href="#comparison" className="hover:text-white transition-colors">Otter & Competitor Benchmark</a></li>
            </ul>
          </div>

          {/* Technical & Docs */}
          <div className="space-y-3 text-left">
            <h4 className="font-display font-semibold text-xs text-white uppercase tracking-wider">Developers</h4>
            <ul className="space-y-2">
              <li><a href="#quickstart" className="hover:text-white transition-colors">CLI Quickstart (`minomeet`)</a></li>
              <li><a href="#quickstart" className="hover:text-white transition-colors">Docker Compose Stack</a></li>
              <li><a href="#architecture" className="hover:text-white transition-colors">System Architecture</a></li>
              <li>
                <a
                  href="https://github.com/shareefmx/minomeet/blob/main/LICENSE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-1"
                >
                  <span>MIT License</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/shareefmx/minomeet/issues"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors flex items-center gap-1"
                >
                  <span>Issue Tracker</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Video & Community */}
          <div className="space-y-3 text-left">
            <h4 className="font-display font-semibold text-xs text-white uppercase tracking-wider">Walkthrough & Community</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={onOpenVideo}
                  className="text-slate-400 hover:text-white transition-colors flex items-center gap-1.5"
                >
                  <Play className="w-3 h-3 text-brand-400 fill-brand-400" />
                  <span>YouTube Walkthrough</span>
                </button>
              </li>
              <li>
                <a
                  href="https://github.com/shareefmx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  Author: @shareefmx
                </a>
              </li>
              <li>
                <button
                  onClick={onOpenStarModal}
                  className="text-slate-400 hover:text-white transition-colors flex items-center gap-1"
                >
                  <Heart className="w-3 h-3 text-rose-400 fill-rose-400" />
                  <span>Sponsor Creator</span>
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright & attribution */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px]">
          <div>
            © {new Date().getFullYear()} Minomeet AI. Released under the MIT License. Developed by <a href="https://github.com/shareefmx" target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:underline">Muhammed Shareef (@shareefmx)</a>.
          </div>
          <div className="flex items-center gap-4">
            <span>Inspired by GraphSight UI</span>
            <span>•</span>
            <span>100% Privacy First</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
