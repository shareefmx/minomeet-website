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
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-md bg-white rounded-2xl border border-zinc-200 shadow-lifted p-6 text-center space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-lg text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 text-amber-600 mx-auto flex items-center justify-center shadow-soft">
          <Star className="w-6 h-6 fill-amber-500" />
        </div>

        <div>
          <h3 className="font-display font-bold text-xl text-zinc-900">
            Support Open Source AI
          </h3>
          <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
            Minomeet is 100% free and open source. Star the repository on GitHub or sponsor for upcoming local AI tools!
          </p>
        </div>

        <div className="space-y-2.5">
          <a
            href="https://github.com/shareefmx/minomeet"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-3 rounded-xl bg-zinc-900 hover:bg-black text-white font-semibold text-xs shadow-cyber transition-all"
          >
            <GithubIcon className="w-4 h-4" />
            <span>Star shareefmx/minomeet on GitHub ★</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <a
            href="https://github.com/sponsors/shareefmx"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-white hover:bg-zinc-50 text-rose-700 border border-zinc-200 text-xs font-semibold shadow-soft transition-all"
          >
            <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
            <span>Sponsor on GitHub Sponsors</span>
          </a>
        </div>
      </div>
    </div>
  );
};
