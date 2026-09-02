import React from 'react';
import { 
  Terminal, 
  Mic, 
  Cpu, 
  FileText, 
  MessageSquare, 
  Mail, 
  ArrowRight,
  Layers,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import { videoScenes } from '../../data/videoScenes';

interface FrameBreakdownProps {
  activeSceneId: number;
  onSelectScene: (id: number) => void;
}

export const FrameBreakdown: React.FC<FrameBreakdownProps> = ({ activeSceneId, onSelectScene }) => {
  const getSceneIcon = (id: number) => {
    switch (id) {
      case 1: return <Terminal className="w-4 h-4 text-emerald-400" />;
      case 2: return <Mic className="w-4 h-4 text-brand-400" />;
      case 3: return <Cpu className="w-4 h-4 text-cyan-400" />;
      case 4: return <FileText className="w-4 h-4 text-amber-400" />;
      case 5: return <MessageSquare className="w-4 h-4 text-rose-400" />;
      case 6: return <Mail className="w-4 h-4 text-indigo-400" />;
      default: return <Sparkles className="w-4 h-4 text-brand-400" />;
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-display font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
          <Layers className="w-4 h-4 text-brand-400" />
          Frame-by-Frame Execution Analysis
        </h3>
        <span className="text-xs font-mono text-slate-500">6 Video Milestone Frames</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {videoScenes.map((scene) => {
          const isSelected = activeSceneId === scene.id;
          return (
            <div
              key={scene.id}
              onClick={() => onSelectScene(scene.id)}
              className={`p-4 rounded-xl cursor-pointer transition-all duration-300 relative group overflow-hidden ${
                isSelected 
                  ? 'bg-dark-850 border-brand-500/50 shadow-glow-brand ring-1 ring-brand-500/30' 
                  : 'bg-dark-900/60 border border-white/5 hover:border-white/20 hover:bg-dark-850/80'
              }`}
            >
              {/* Active Indicator Top Bar */}
              {isSelected && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-brand-500 via-brand-cyan to-emerald-400 animate-pulse" />
              )}

              {/* Scene Badge & Timestamp */}
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-dark-800 border border-white/10">
                    {getSceneIcon(scene.id)}
                  </div>
                  <span className="text-[11px] font-mono font-medium px-2 py-0.5 rounded-md bg-white/5 border border-white/10 text-slate-300">
                    Frame {scene.id}
                  </span>
                </div>
                <span className="text-xs font-mono text-brand-400 font-semibold">{scene.timestamp}</span>
              </div>

              {/* Scene Title */}
              <h4 className="font-display font-semibold text-sm text-white group-hover:text-brand-300 transition-colors mb-1.5">
                {scene.title}
              </h4>

              {/* Short Description */}
              <p className="text-xs text-slate-400 leading-relaxed mb-3">
                {scene.shortDesc}
              </p>

              {/* Architecture Pipeline Step */}
              <div className="p-2 rounded-lg bg-dark-950/80 border border-white/5 font-mono text-[10px] text-slate-300 leading-normal mb-3">
                <span className="text-emerald-400 font-semibold">Under the hood:</span> {scene.architectureStep}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
                {scene.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-dark-800 text-slate-400 border border-white/5"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

