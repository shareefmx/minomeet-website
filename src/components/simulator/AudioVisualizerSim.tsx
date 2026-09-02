import React, { useState, useEffect } from 'react';
import { Mic, Volume2, Square, Play, Sparkles, Radio, CheckCircle2 } from 'lucide-react';
import { sampleMeeting } from '../../data/sampleMeeting';

interface AudioVisualizerSimProps {
  onCompleteRecording: () => void;
}

export const AudioVisualizerSim: React.FC<AudioVisualizerSimProps> = ({ onCompleteRecording }) => {
  const [isRecording, setIsRecording] = useState(true);
  const [activeSeconds, setActiveSeconds] = useState(14);
  const [visibleTranscriptIndex, setVisibleTranscriptIndex] = useState(2);

  useEffect(() => {
    if (!isRecording) return;
    const timer = setInterval(() => {
      setActiveSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isRecording]);

  useEffect(() => {
    if (!isRecording) return;
    const transcriptTimer = setInterval(() => {
      setVisibleTranscriptIndex((prev) => (prev + 1) % sampleMeeting.transcripts.length);
    }, 4000);
    return () => clearInterval(transcriptTimer);
  }, [isRecording]);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remaining = secs % 60;
    return `${mins.toString().padStart(2, '0')}:${remaining.toString().padStart(2, '0')}`;
  };

  return (
    <div className="space-y-6 text-left">
      {/* Recording Status Bar */}
      <div className="p-4 rounded-xl bg-dark-900 border border-white/10 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="relative flex items-center justify-center">
            {isRecording && (
              <span className="animate-ping absolute inline-flex h-4 w-4 rounded-full bg-rose-400 opacity-75"></span>
            )}
            <div className={`w-3.5 h-3.5 rounded-full ${isRecording ? 'bg-rose-500' : 'bg-slate-500'}`} />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-white font-mono">
                {isRecording ? 'LIVE RECORDING DUAL AUDIO' : 'RECORDING PAUSED'}
              </span>
              <span className="px-2 py-0.5 rounded-full bg-rose-500/10 border border-rose-500/20 text-rose-400 font-mono text-[10px]">
                {formatTime(activeSeconds)}
              </span>
            </div>
            <p className="text-xs text-slate-400">Capturing Hardware Mic + Google Meet Loopback</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsRecording(!isRecording)}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark-800 hover:bg-dark-750 text-xs font-semibold text-slate-300 border border-white/10"
          >
            {isRecording ? <Square className="w-3.5 h-3.5 text-rose-400 fill-rose-400" /> : <Play className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400" />}
            <span>{isRecording ? 'Pause Capture' : 'Resume'}</span>
          </button>

          <button
            onClick={onCompleteRecording}
            className="flex items-center gap-2 px-4 py-1.5 rounded-lg bg-gradient-to-r from-brand-600 to-brand-cyan text-white text-xs font-semibold shadow-md shadow-brand-500/25 hover:from-brand-500 hover:to-cyan-400 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Finish & Synthesize MOM</span>
          </button>
        </div>
      </div>

      {/* Dual Channel Waveform Visualizers */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        {/* Channel 1: Mic */}
        <div className="p-4 rounded-xl bg-dark-900 border border-brand-500/20">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Mic className="w-4 h-4 text-brand-400" />
              <span className="text-xs font-bold text-white">Channel 1: Microphone (Local Speaker)</span>
            </div>
            <span className="text-[10px] font-mono text-emerald-400">PCM 48kHz • 16-bit</span>
          </div>

          <div className="h-14 flex items-center justify-between gap-1 px-3 bg-dark-950 rounded-lg overflow-hidden">
            {[30, 60, 90, 45, 80, 100, 50, 70, 85, 40, 95, 60, 75, 50, 90, 40, 70, 85, 30, 95].map((h, i) => (
              <div
                key={i}
                className="flex-1 bg-gradient-to-t from-brand-600 to-brand-400 rounded-full transition-all duration-150"
                style={{
                  height: `${isRecording ? Math.max(15, Math.floor(h * Math.random())) : 20}%`
                }}
              />
            ))}
          </div>
        </div>

        {/* Channel 2: System Audio */}
        <div className="p-4 rounded-xl bg-dark-900 border border-cyan-500/20">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Volume2 className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-bold text-white">Channel 2: System Audio (Meeting Stream)</span>
            </div>
            <span className="text-[10px] font-mono text-cyan-400">Loopback WebAudio API</span>
          </div>

          <div className="h-14 flex items-center justify-between gap-1 px-3 bg-dark-950 rounded-lg overflow-hidden">
            {[50, 80, 40, 95, 60, 75, 85, 30, 90, 55, 70, 100, 45, 80, 60, 90, 35, 70, 85, 50].map((h, i) => (
              <div
                key={i}
                className="flex-1 bg-gradient-to-t from-cyan-600 to-cyan-400 rounded-full transition-all duration-150"
                style={{
                  height: `${isRecording ? Math.max(15, Math.floor(h * Math.random())) : 20}%`
                }}
              />
            ))}
          </div>
        </div>

      </div>

      {/* Real-time Streaming Transcript Preview */}
      <div className="p-4 rounded-xl bg-dark-900 border border-white/10">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Radio className="w-4 h-4 text-brand-400 animate-pulse" />
            <span className="text-xs font-bold uppercase tracking-wider text-slate-300">
              Live Whisper Neural Speech-to-Text Stream
            </span>
          </div>
          <span className="text-[11px] font-mono text-slate-500">Latency &lt; 250ms</span>
        </div>

        <div className="space-y-2.5 max-h-48 overflow-y-auto pr-1">
          {sampleMeeting.transcripts.slice(0, visibleTranscriptIndex + 1).map((t, idx) => (
            <div
              key={idx}
              className="p-3 rounded-lg bg-dark-950 border border-white/5 flex items-start gap-3 animate-in fade-in slide-in-from-bottom-2 duration-300"
            >
              <div className="flex flex-col items-start gap-1">
                <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-medium ${
                  t.channel === 'Mic' ? 'bg-brand-500/20 text-brand-300' : 'bg-cyan-500/20 text-cyan-300'
                }`}>
                  {t.speaker} ({t.time})
                </span>
                <span className="text-[9px] text-slate-500 font-mono">{t.channel}</span>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed pt-0.5">
                {t.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
