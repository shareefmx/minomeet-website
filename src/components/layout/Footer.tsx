import React from 'react';
import { Zap, Play, Heart, ExternalLink } from 'lucide-react';
import { GithubIcon } from '../common/Icons';

interface FooterProps {
  onOpenVideo: () => void;
  onOpenStarModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenVideo, onOpenStarModal }) => {
  return (
    <footer className="bg-white border-t border-zinc-200 pt-16 pb-12 text-zinc-600 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-zinc-100 text-left">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-zinc-900 text-white shadow-cyber">
                <Zap className="w-3.5 h-3.5 fill-white" />
              </div>
              <span className="font-display font-bold text-base text-zinc-900">
                Minomeet<span className="text-indigo-600">.ai</span>
              </span>
            </div>
            
            <p className="text-xs text-zinc-500 leading-relaxed max-w-sm">
              Autonomous On-Device & Cloud AI Meeting Intelligence. Maps dual-channel audio into real-time transcripts, structured Minutes of Meeting (MOM), action matrices, and 1-click email recaps.
            </p>

            <div className="flex items-center gap-3 text-xs">
              <a
                href="https://github.com/shareefmx/minomeet"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-zinc-800 hover:text-indigo-600 transition-colors font-mono"
              >
                <GithubIcon className="w-4 h-4" />
                <span>shareefmx/minomeet</span>
              </a>
              <span className="text-zinc-300">•</span>
              <span className="text-emerald-700 font-mono font-semibold">MIT License</span>
            </div>
          </div>

          {/* Product Links */}
          <div className="space-y-3">
            <h4 className="font-display font-bold text-xs text-zinc-900 uppercase tracking-wider">Product</h4>
            <ul className="space-y-2">
              <li><a href="#interactive-graph" className="hover:text-zinc-900 transition-colors">Interactive Graph</a></li>
              <li><a href="#two-brains" className="hover:text-zinc-900 transition-colors">The Two Brains</a></li>
              <li><a href="#studio-workspace" className="hover:text-zinc-900 transition-colors">Live Studio Demo</a></li>
              <li><a href="#architecture" className="hover:text-zinc-900 transition-colors">Architecture Flow</a></li>
              <li><a href="#comparison" className="hover:text-zinc-900 transition-colors">Otter & Benchmark</a></li>
            </ul>
          </div>

          {/* Developers */}
          <div className="space-y-3">
            <h4 className="font-display font-bold text-xs text-zinc-900 uppercase tracking-wider">Developers</h4>
            <ul className="space-y-2">
              <li><a href="#quickstart" className="hover:text-zinc-900 transition-colors">CLI Setup (`minomeet`)</a></li>
              <li><a href="#quickstart" className="hover:text-zinc-900 transition-colors">Docker Deployment</a></li>
              <li>
                <a
                  href="https://github.com/shareefmx/minomeet/blob/main/LICENSE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-zinc-900 transition-colors flex items-center gap-1"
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
                  className="hover:text-zinc-900 transition-colors flex items-center gap-1"
                >
                  <span>GitHub Issues</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
            </ul>
          </div>

          {/* Community */}
          <div className="space-y-3">
            <h4 className="font-display font-bold text-xs text-zinc-900 uppercase tracking-wider">Walkthrough & Community</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={onOpenVideo}
                  className="text-zinc-600 hover:text-zinc-900 transition-colors flex items-center gap-1.5"
                >
                  <Play className="w-3 h-3 text-indigo-600 fill-indigo-600" />
                  <span>YouTube Walkthrough</span>
                </button>
              </li>
              <li>
                <a
                  href="https://github.com/shareefmx"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-zinc-900 transition-colors"
                >
                  Author: @shareefmx
                </a>
              </li>
              <li>
                <button
                  onClick={onOpenStarModal}
                  className="text-zinc-600 hover:text-zinc-900 transition-colors flex items-center gap-1"
                >
                  <Heart className="w-3 h-3 text-rose-500 fill-rose-500" />
                  <span>Sponsor Creator</span>
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom copyright & attribution */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-zinc-500 text-[11px]">
          <div>
            © {new Date().getFullYear()} Minomeet AI. MIT Licensed. Developed by <a href="https://github.com/shareefmx" target="_blank" rel="noopener noreferrer" className="text-zinc-800 font-semibold hover:underline">Muhammed Shareef (@shareefmx)</a>.
          </div>
          <div className="flex items-center gap-3">
            <span>GraphSight Design System</span>
            <span>•</span>
            <span>100% Privacy First</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
