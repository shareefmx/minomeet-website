import React, { useState } from 'react';
import { X, Play, Clock, Sparkles, ExternalLink, Film, CheckCircle2 } from 'lucide-react';
import { videoScenes } from '../../data/videoScenes';

interface VideoPlayerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const VideoPlayerModal: React.FC<VideoPlayerModalProps> = ({ isOpen, onClose }) => {
  const [activeTimestamp, setActiveTimestamp] = useState(0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/85 backdrop-blur-2xl animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-5xl bg-dark-900 rounded-2xl border border-white/10 shadow-2xl overflow-hidden flex flex-col max-h-[92vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-dark-850 border-b border-white/10">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-lg bg-brand-500/10 border border-brand-500/20 text-brand-400">
              <Film className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-display font-bold text-lg text-white">
                Minomeet AI — Complete Product Walkthrough & Live Demo
              </h3>
              <p className="text-xs text-slate-400">
                Never Take Meeting Notes Again • Real-Time AI Transcription, Summaries & Auto-Emails
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <a
              href="https://youtu.be/2RuGooHVJUE"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-dark-800 border border-white/5 hover:border-white/20 transition-all"
            >
              <span>Watch on YouTube</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Video Embed Player */}
        <div className="relative w-full bg-black aspect-video flex-shrink-0">
          <iframe
            key={activeTimestamp}
            src={`https://www.youtube.com/embed/2RuGooHVJUE?autoplay=1&start=${activeTimestamp}&rel=0`}
            title="Minomeet AI Video Walkthrough"
            className="w-full h-full border-0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>

        {/* Video Chapters / Interactive Scene Selector */}
        <div className="p-4 sm:p-5 bg-dark-850/90 border-t border-white/10 overflow-y-auto">
          <div className="text-xs font-mono font-medium text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
            <Clock className="w-3.5 h-3.5 text-brand-400" />
            Interactive Video Chapters & Frame Milestones
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {videoScenes.map((scene) => (
              <button
                key={scene.id}
                onClick={() => setActiveTimestamp(scene.timeSeconds)}
                className={`flex items-start gap-3 p-2.5 rounded-xl border text-left transition-all ${
                  activeTimestamp === scene.timeSeconds
                    ? 'bg-brand-500/15 border-brand-500/40 text-white shadow-sm'
                    : 'bg-dark-900/60 border-white/5 hover:bg-dark-900 hover:border-white/15 text-slate-300'
                }`}
              >
                <div className="p-1.5 rounded-md bg-dark-800 border border-white/10 text-brand-400 mt-0.5">
                  <Play className="w-3 h-3 fill-brand-400" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-white truncate">{scene.title}</span>
                  </div>
                  <span className="text-[10px] font-mono text-brand-300 font-medium">{scene.timestamp}</span>
                  <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">{scene.shortDesc}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
