import React, { useState } from 'react';
import { 
  Zap, 
  Mic, 
  FileText, 
  MessageSquare, 
  Settings, 
  ShieldCheck, 
  Cpu, 
  Folder, 
  ChevronRight, 
  Clock, 
  Sparkles,
  CheckCircle2,
  HardDrive
} from 'lucide-react';
import { AudioVisualizerSim } from './AudioVisualizerSim';
import { NotesScreenSim } from './NotesScreenSim';
import { AskMeetingsSim } from './AskMeetingsSim';

export const MinomeetSimulator: React.FC = () => {
  const [activeScreen, setActiveScreen] = useState<'recording' | 'notes' | 'ask' | 'settings'>('notes');
  const [selectedModel, setSelectedModel] = useState<'Ollama' | 'Claude' | 'OpenAI' | 'Gemini'>('Ollama');

  const pastMeetings = [
    { title: "Q3 AI Infrastructure & Production", date: "Today, 10:30 AM", duration: "34m", tag: "MOM Ready" },
    { title: "Product Roadmap & Sprint 24", date: "Yesterday, 3:00 PM", duration: "48m", tag: "Archived" },
    { title: "Executive All-Hands & Strategy", date: "Aug 29, 11:00 AM", duration: "52m", tag: "Archived" },
  ];

  return (
    <section id="live-simulator" className="relative py-24 bg-dark-900 border-b border-white/10 overflow-hidden">
      
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[500px] bg-brand-500/10 blur-[140px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-mono mb-4">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            Live In-Browser Interactive Playground
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight mb-4">
            Experience Minomeet <br />
            <span className="text-gradient">Right in Your Browser</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Click through live audio recording waveforms, inspect generated Executive Summaries and Action Matrices, and query the semantic assistant.
          </p>
        </div>

        {/* Desktop Application Window Shell */}
        <div className="rounded-2xl bg-dark-950 border border-white/10 shadow-2xl overflow-hidden backdrop-blur-2xl">
          
          {/* App Titlebar */}
          <div className="flex flex-wrap items-center justify-between px-4 py-3 bg-dark-850 border-b border-white/10 gap-3">
            <div className="flex items-center gap-3">
              {/* macOS Traffic Lights */}
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-rose-500"></div>
                <div className="w-3 h-3 rounded-full bg-amber-500"></div>
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
              </div>
              <div className="h-4 w-[1px] bg-white/10 hidden sm:block"></div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-brand-400" />
                <span className="text-xs font-display font-bold text-white tracking-wide">
                  Minomeet AI · Autonomous Meeting Intelligence
                </span>
              </div>
            </div>

            {/* Active AI Model Badge & Switcher */}
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono text-slate-400 hidden sm:inline">Active Engine:</span>
              <div className="flex items-center gap-1 bg-dark-900 p-1 rounded-lg border border-white/10 text-xs font-mono">
                {(['Ollama', 'Claude', 'OpenAI', 'Gemini'] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => setSelectedModel(m)}
                    className={`px-2 py-0.5 rounded transition-all ${
                      selectedModel === m
                        ? 'bg-brand-600 text-white font-bold shadow-sm'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {m === 'Ollama' ? '⚡ Ollama (Local)' : m}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Main App Workspace (Sidebar + Screen Content) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[560px]">
            
            {/* Left App Sidebar */}
            <div className="lg:col-span-3 bg-dark-900/90 border-r border-white/10 p-4 flex flex-col justify-between">
              
              {/* Primary Navigation Links */}
              <div className="space-y-4">
                <div>
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 px-2 block mb-2">
                    Live Operations
                  </span>
                  <div className="space-y-1">
                    
                    <button
                      onClick={() => setActiveScreen('recording')}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                        activeScreen === 'recording'
                          ? 'bg-rose-500/15 text-rose-300 border border-rose-500/30'
                          : 'text-slate-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Mic className="w-4 h-4 text-rose-400" />
                        <span>Live Dual Capture</span>
                      </div>
                      <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse"></span>
                    </button>

                    <button
                      onClick={() => setActiveScreen('notes')}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                        activeScreen === 'notes'
                          ? 'bg-brand-600 text-white shadow-md'
                          : 'text-slate-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <FileText className="w-4 h-4 text-brand-300" />
                      <span>Executive MOM Notes</span>
                    </button>

                    <button
                      onClick={() => setActiveScreen('ask')}
                      className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
                        activeScreen === 'ask'
                          ? 'bg-brand-600 text-white shadow-md'
                          : 'text-slate-400 hover:text-white hover:bg-white/5'
                      }`}
                    >
                      <MessageSquare className="w-4 h-4 text-rose-300" />
                      <span>Ask Your Meetings AI</span>
                    </button>

                  </div>
                </div>

                {/* Meeting Archives List */}
                <div className="pt-3 border-t border-white/5">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-500 px-2 block mb-2">
                    Recent Meetings Archive
                  </span>
                  <div className="space-y-1.5 text-left">
                    {pastMeetings.map((item, idx) => (
                      <div
                        key={idx}
                        onClick={() => setActiveScreen('notes')}
                        className="p-2 rounded-lg bg-dark-950/60 hover:bg-dark-850 border border-white/5 hover:border-white/10 cursor-pointer transition-all"
                      >
                        <div className="text-[11px] font-semibold text-slate-200 truncate">{item.title}</div>
                        <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 mt-1">
                          <span>{item.date}</span>
                          <span className="text-brand-400">{item.duration}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Local Privacy & Storage Status */}
              <div className="pt-4 border-t border-white/10 space-y-2 text-left">
                <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono">
                  <ShieldCheck className="w-4 h-4" />
                  <span>100% On-Device Storage</span>
                </div>
                <div className="text-[10px] font-mono text-slate-500">
                  Data Path: <span className="text-slate-400">~/.minomeet/data</span>
                </div>
              </div>

            </div>

            {/* Main Screen Content Area */}
            <div className="lg:col-span-9 p-4 sm:p-6 lg:p-8 bg-dark-950/70 overflow-y-auto">
              {activeScreen === 'recording' && (
                <AudioVisualizerSim onCompleteRecording={() => setActiveScreen('notes')} />
              )}
              {activeScreen === 'notes' && (
                <NotesScreenSim />
              )}
              {activeScreen === 'ask' && (
                <AskMeetingsSim />
              )}
            </div>

          </div>

          {/* Bottom Status Bar */}
          <div className="px-6 py-2.5 bg-dark-850 border-t border-white/10 flex flex-wrap items-center justify-between text-[11px] font-mono text-slate-400 gap-2">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                Backend API: Connected (Port 5001)
              </span>
              <span className="text-slate-600">•</span>
              <span>Whisper STT: Neural Ready</span>
            </div>
            <div>
              Active Engine: <strong className="text-brand-300">{selectedModel} ({selectedModel === 'Ollama' ? 'Local GPU' : 'Cloud Zero-Retention'})</strong>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

