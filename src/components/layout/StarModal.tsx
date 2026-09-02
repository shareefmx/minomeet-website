import React, { useEffect } from 'react';
import { X, Star, Heart, ExternalLink } from 'lucide-react';
import { GithubIcon } from '../common/Icons';
import confetti from 'canvas-confetti';

interface StarModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const StarModal: React.FC<StarModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (isOpen) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-md bg-dark-900 rounded-2xl border border-white/10 shadow-2xl p-6 text-center space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-brand-500 to-brand-cyan mx-auto flex items-center justify-center text-white shadow-glow-brand">
          <Star className="w-6 h-6 fill-white" />
        </div>

        <div>
          <h3 className="font-display font-bold text-xl text-white">
            Support Open Source AI!
          </h3>
          <p className="text-xs text-slate-300 mt-1 leading-relaxed">
            Minomeet is 100% free and open source. Star the repository on GitHub or follow for upcoming local AI tools!
          </p>
        </div>

        <div className="space-y-2.5">
          <a
            href="https://github.com/shareefmx/minomeet"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-brand-600 hover:bg-brand-500 text-white font-semibold text-xs shadow-md shadow-brand-500/25 transition-all"
          >
            <GithubIcon className="w-4 h-4" />
            <span>Star shareefmx/minomeet on GitHub ★</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <a
            href="https://github.com/sponsors/shareefmx"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-dark-800 hover:bg-dark-750 text-rose-300 border border-rose-500/20 text-xs font-semibold transition-all"
          >
            <Heart className="w-4 h-4 fill-rose-400 text-rose-400" />
            <span>Sponsor on GitHub Sponsors</span>
          </a>
        </div>
      </div>
    </div>
  );
};
