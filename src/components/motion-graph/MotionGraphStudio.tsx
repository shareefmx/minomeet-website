import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  ChevronLeft, 
  ChevronRight, 
  Sparkles, 
  Terminal, 
  Mic, 
  Cpu, 
  FileText, 
  MessageSquare, 
  Mail, 
  Volume2, 
  CheckCircle2, 
  ExternalLink,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { videoScenes } from '../../data/videoScenes';
import { FrameBreakdown } from './FrameBreakdown';

interface MotionGraphStudioProps {
  onOpenVideoModal: () => void;
}

export const MotionGraphStudio: React.FC<MotionGraphStudioProps> = ({ onOpenVideoModal }) => {
  const [activeSceneIndex, setActiveSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState<1 | 1.5 | 2>(1);
  const [tabMode, setTabMode] = useState<'motion_sim' | 'frames' | 'architecture'>('motion_sim');
  const [transcriptIndex, setTranscriptIndex] = useState(0);

  const currentScene = videoScenes[activeSceneIndex];

  // Auto-play timer for motion graph simulation
  useEffect(() => {
    if (!isPlaying) return;

    const intervalDuration = 6000 / speed;
    const timer = setInterval(() => {
      setActiveSceneIndex((prev) => (prev + 1) % videoScenes.length);
    }, intervalDuration);

    return () => clearInterval(timer);
  }, [isPlaying, speed]);

  // Streaming transcript typing simulation effect
  useEffect(() => {
    const transcriptTimer = setInterval(() => {
      setTranscriptIndex((prev) => (prev + 1) % 4);
    }, 1500 / speed);
    return () => clearInterval(transcriptTimer);
  }, [speed]);

  const handleNext = () => {
    setActiveSceneIndex((prev) => (prev + 1) % videoScenes.length);
  };

  const handlePrev = () => {
    setActiveSceneIndex((prev) => (prev - 1 + videoScenes.length) % videoScenes.length);
  };

  return (
    <section id="video-studio" className="relative py-24 bg-dark-950 border-t border-b border-white/10 overflow-hidden">
      
      {/* Ambient background lighting */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-brand-500/10 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-96 h-96 bg-brand-cyan/10 blur-[130px] rounded-full pointer-events-none -z-10" />
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-300 text-xs font-mono mb-4">
            <Sparkles className="w-3.5 h-3.5 text-brand-400" />
            Product Walkthrough & Frame-by-Frame Motion Engine
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight mb-4">
            How Minomeet Runs: <br />
            <span className="text-gradient">Interactive Motion Graph Studio</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Analyzed frame-by-frame from our official video walkthrough. 
            Watch the animated motion pipeline below or jump directly into any milestone frame.
          </p>
        </div>

        {/* View Mode Tabs & Video Launch Button */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <div className="flex items-center p-1 rounded-xl bg-dark-900 border border-white/10 w-full sm:w-auto">
            <button
              onClick={() => setTabMode('motion_sim')}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                tabMode === 'motion_sim'
                  ? 'bg-brand-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              🎬 Live Motion Graph Video
            </button>
            <button
              onClick={() => setTabMode('frames')}
              className={`flex-1 sm:flex-none px-4 py-2 rounded-lg text-xs font-semibold transition-all ${
                tabMode === 'frames'
                  ? 'bg-brand-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              🔍 Frame-by-Frame Analysis (6 Scenes)
            </button>
          </div>

          <button
            onClick={onOpenVideoModal}
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold text-slate-200 bg-dark-850 hover:bg-dark-800 border border-white/10 hover:border-brand-500/40 shadow-sm transition-all"
          >
            <Play className="w-3.5 h-3.5 text-brand-400 fill-brand-400" />
            <span>Open Full YouTube Video (3m 30s)</span>
            <ExternalLink className="w-3 h-3 text-slate-400" />
          </button>
        </div>

        {/* Main Motion Graph Player Container */}
        {tabMode === 'motion_sim' && (
          <div className="rounded-2xl bg-dark-900 border border-white/10 shadow-2xl overflow-hidden backdrop-blur-xl">
            
            {/* Player Toolbar / Top Status Bar */}
            <div className="flex flex-wrap items-center justify-between px-4 sm:px-6 py-3 bg-dark-850 border-b border-white/10 gap-3">
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                </div>
                <div className="h-4 w-[1px] bg-white/10 hidden sm:block"></div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono font-bold text-white">
                    Scene {currentScene.id} of {videoScenes.length}:
                  </span>
                  <span className="text-xs font-mono text-brand-300 bg-brand-500/10 px-2 py-0.5 rounded border border-brand-500/20">
                    {currentScene.title}
                  </span>
                </div>
              </div>

              {/* Playback Controls & Speed Toggle */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  className="p-1.5 rounded-lg bg-dark-800 hover:bg-dark-750 text-slate-300 hover:text-white border border-white/5"
                  title="Previous Scene"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>

                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-white font-semibold text-xs shadow-md shadow-brand-500/20"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5 fill-white" />
                      <span>Pause</span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-white" />
                      <span>Play Motion</span>
                    </>
                  )}
                </button>

                <button
                  onClick={handleNext}
                  className="p-1.5 rounded-lg bg-dark-800 hover:bg-dark-750 text-slate-300 hover:text-white border border-white/5"
                  title="Next Scene"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>

                <div className="h-4 w-[1px] bg-white/10 mx-1"></div>

                {/* Speed Toggle */}
                <div className="flex items-center rounded-lg bg-dark-800 border border-white/5 p-0.5 text-[11px] font-mono">
                  {([1, 1.5, 2] as const).map((s) => (
                    <button
                      key={s}
                      onClick={() => setSpeed(s)}
                      className={`px-2 py-0.5 rounded ${
                        speed === s ? 'bg-brand-500 text-white font-bold' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      {s}x
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Simulated Live Display (Animated Video Replacement) */}
            <div className="relative min-h-[420px] sm:min-h-[480px] p-6 sm:p-8 flex flex-col justify-between bg-dark-950/90 bg-grid-pattern">
              
              {/* Scene Milestone Visualizer Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-gradient-to-br from-brand-600 to-brand-cyan text-white shadow-md">
                    {currentScene.id === 1 && <Terminal className="w-6 h-6" />}
                    {currentScene.id === 2 && <Mic className="w-6 h-6" />}
                    {currentScene.id === 3 && <Cpu className="w-6 h-6" />}
                    {currentScene.id === 4 && <FileText className="w-6 h-6" />}
                    {currentScene.id === 5 && <MessageSquare className="w-6 h-6" />}
                    {currentScene.id === 6 && <Mail className="w-6 h-6" />}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono text-brand-400 font-semibold uppercase tracking-wider">
                        {currentScene.badge}
                      </span>
                      <span className="text-slate-600">•</span>
                      <span className="text-xs font-mono text-slate-400">Timestamp {currentScene.timestamp}</span>
                    </div>
                    <h3 className="font-display font-bold text-xl sm:text-2xl text-white">
                      {currentScene.title}
                    </h3>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-xs">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                    <span>Active Simulation</span>
                  </div>
                </div>
              </div>

              {/* Dynamic Animated Scene Content */}
              <div className="my-6">
                
                {/* SCENE 1: Terminal CLI & Dual Audio Launch */}
                {currentScene.id === 1 && (
                  <div className="space-y-4 animate-in fade-in duration-300">
                    <div className="rounded-xl bg-dark-900 border border-white/10 p-4 font-mono text-xs text-left shadow-lg">
                      <div className="text-slate-400 mb-2"># User launches Minomeet globally in terminal:</div>
                      <div className="text-emerald-400 font-bold">$ minomeet</div>
                      <div className="text-brand-300 mt-2">
                        {"   __  __ _                            _   "}<br />
                        {"  |  \\/  (_)_ __   ___  _ __ ___   ___  ___| |_ "}<br />
                        {"  | |\\/| | | '_ \\ / _ \\| '_ ` _ \\ / _ \\/ _ \\ __|"}<br />
                        {"  | |  | | | | | | (_) | | | | | |  __/  __/ |_ "}<br />
                        {"  |_|  |_|_|_| |_|\\___/|_| |_| |_|\\___|\\___|\\__|"}
                      </div>
                      <div className="text-slate-300 mt-2">
                        ➜ Web App: <span className="text-cyan-400 underline">http://localhost:5173</span><br />
                        ➜ Backend API: <span className="text-cyan-400">http://localhost:5001</span><br />
                        ➜ Press <span className="text-amber-400 font-bold">'o'</span> to open browser window
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="p-3 rounded-xl bg-dark-900/80 border border-brand-500/20 flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-brand-500/10 text-brand-400">
                          <Mic className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-white">Channel 1: Hardware Mic</div>
                          <div className="text-[11px] text-slate-400">Captures local user voice via Web Audio API</div>
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-dark-900/80 border border-cyan-500/20 flex items-center gap-3">
                        <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                          <Volume2 className="w-5 h-5" />
                        </div>
                        <div>
                          <div className="text-xs font-semibold text-white">Channel 2: System / Tab Audio</div>
                          <div className="text-[11px] text-slate-400">Captures Google Meet / Zoom participants</div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* SCENE 2: Live Neural Whisper STT Waveform */}
                {currentScene.id === 2 && (
                  <div className="space-y-4 animate-in fade-in duration-300">
                    {/* Animated Audio Waveform */}
                    <div className="p-4 rounded-xl bg-dark-900 border border-white/10 flex flex-col gap-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse"></span>
                          <span className="text-xs font-mono text-rose-400 font-semibold uppercase">
                            Live Recording & Neural Decoding
                          </span>
                        </div>
                        <span className="text-xs font-mono text-slate-400">Audio Latency: 220ms (Local Whisper)</span>
                      </div>

                      <div className="h-16 flex items-center justify-between gap-1 px-4 bg-dark-950 rounded-lg overflow-hidden">
                        {[40, 65, 85, 30, 95, 50, 75, 100, 45, 80, 60, 90, 35, 70, 85, 40, 95, 60, 80, 50, 90, 75, 45, 85, 65, 35, 95, 70, 50, 80].map((h, i) => (
                          <div
                            key={i}
                            className="flex-1 bg-gradient-to-t from-brand-600 via-brand-cyan to-emerald-400 rounded-full transition-all duration-150"
                            style={{
                              height: `${isPlaying ? Math.max(15, Math.floor(h * Math.random())) : h * 0.5}%`
                            }}
                          />
                        ))}
                      </div>
                    </div>

                    {/* Live Streaming Transcript Bubbles */}
                    <div className="space-y-2 text-left">
                      <div className="p-3 rounded-xl bg-dark-900/90 border border-brand-500/20 text-xs text-slate-200 flex items-start gap-3">
                        <span className="px-2 py-0.5 rounded bg-brand-500/20 text-brand-300 font-mono text-[10px] whitespace-nowrap">
                          Alex (Mic) • 00:14
                        </span>
                        <p className="leading-relaxed">
                          "We are prioritizing 100% on-device audio privacy. The raw audio must never leave the user's computer..."
                        </p>
                      </div>
                      <div className="p-3 rounded-xl bg-dark-900/90 border border-cyan-500/20 text-xs text-slate-200 flex items-start gap-3">
                        <span className="px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-mono text-[10px] whitespace-nowrap">
                          Sarah (System) • 00:28
                        </span>
                        <p className="leading-relaxed">
                          "Agreed. Users can select Ollama for 100% offline synthesis or connect Claude 3.7 / GPT-4o for complex multi-hour summits."
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* SCENE 3: Multi-Model AI Synthesis Engine */}
                {currentScene.id === 3 && (
                  <div className="space-y-4 animate-in fade-in duration-300">
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-left">
                      
                      <div className="p-3 rounded-xl bg-dark-900 border border-emerald-500/30 shadow-glow-emerald">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-white">Ollama Local</span>
                          <span className="text-[10px] font-mono text-emerald-400">100% Offline</span>
                        </div>
                        <p className="text-[11px] text-slate-400">Llama 3.3 / Qwen 2.5 / DeepSeek R1</p>
                        <div className="mt-2 text-[10px] font-mono text-emerald-300 flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> Zero Network Egress
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-dark-900 border border-amber-500/30">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-white">Anthropic Claude</span>
                          <span className="text-[10px] font-mono text-amber-400">Cloud API</span>
                        </div>
                        <p className="text-[11px] text-slate-400">Claude 3.7 Sonnet & 3.5 Haiku</p>
                        <div className="mt-2 text-[10px] font-mono text-amber-300 flex items-center gap-1">
                          <Sparkles className="w-3 h-3" /> Deep Nuance Reasoning
                        </div>
                      </div>

                      <div className="p-3 rounded-xl bg-dark-900 border border-cyan-500/30">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-xs font-bold text-white">Google Gemini</span>
                          <span className="text-[10px] font-mono text-cyan-400">Cloud API</span>
                        </div>
                        <p className="text-[11px] text-slate-400">Gemini 2.5 Flash & Pro (1M+ Tokens)</p>
                        <div className="mt-2 text-[10px] font-mono text-cyan-300 flex items-center gap-1">
                          <Zap className="w-3 h-3" /> Ultra-Fast Sub-Second
                        </div>
                      </div>

                    </div>

                    <div className="p-4 rounded-xl bg-dark-900 border border-white/10 font-mono text-xs text-left">
                      <div className="flex items-center justify-between text-slate-400 mb-2">
                        <span>Streaming JSON LLM Token Synthesis:</span>
                        <span className="text-brand-400">142 tokens/sec</span>
                      </div>
                      <div className="p-3 bg-dark-950 rounded-lg text-slate-300 overflow-x-auto text-[11px] leading-relaxed">
                        <span className="text-emerald-400 font-semibold">{`{ "executive_summary": ["Approved offline Whisper neural decoding...", "Agreed on v1.2.0 global CLI release..."], "key_decisions": [...], "action_items": [...] }`}</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* SCENE 4: Executive MOM & Action Matrix */}
                {currentScene.id === 4 && (
                  <div className="space-y-4 animate-in fade-in duration-300 text-left">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      
                      {/* Executive Summary Card */}
                      <div className="p-4 rounded-xl bg-dark-900 border border-white/10">
                        <div className="flex items-center gap-2 text-brand-400 font-display font-semibold text-xs uppercase tracking-wider mb-2">
                          <FileText className="w-4 h-4" />
                          Executive Summary
                        </div>
                        <ul className="space-y-2 text-xs text-slate-300">
                          <li className="flex items-start gap-2">
                            <span className="text-brand-400 mt-1">•</span>
                            <span>Standardized on-device Whisper STT for 100% privacy and zero cloud audio leakage.</span>
                          </li>
                          <li className="flex items-start gap-2">
                            <span className="text-brand-400 mt-1">•</span>
                            <span>Global terminal CLI release approved for Tuesday deployment.</span>
                          </li>
                        </ul>
                      </div>

                      {/* Interactive Action Items Card */}
                      <div className="p-4 rounded-xl bg-dark-900 border border-white/10">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center gap-2 text-emerald-400 font-display font-semibold text-xs uppercase tracking-wider">
                            <CheckCircle2 className="w-4 h-4" />
                            Action Item Matrix
                          </div>
                          <span className="text-[10px] font-mono text-slate-400">4 Deliverables</span>
                        </div>
                        <div className="space-y-2 text-xs">
                          <div className="p-2 rounded-lg bg-dark-950 border border-white/5 flex items-center justify-between">
                            <span className="text-slate-200">Devon: Audio loopback capture</span>
                            <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[10px] font-mono">High</span>
                          </div>
                          <div className="p-2 rounded-lg bg-dark-950 border border-white/5 flex items-center justify-between">
                            <span className="text-slate-200">Elena: Custom OpenAI auto-discovery</span>
                            <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-mono">Med</span>
                          </div>
                        </div>
                      </div>

                    </div>
                  </div>
                )}

                {/* SCENE 5: Semantic Q&A "Ask Your Meetings" */}
                {currentScene.id === 5 && (
                  <div className="space-y-3 animate-in fade-in duration-300 text-left">
                    <div className="p-3.5 rounded-xl bg-dark-900 border border-white/10 flex items-center gap-3">
                      <MessageSquare className="w-5 h-5 text-rose-400 flex-shrink-0" />
                      <div className="flex-1">
                        <span className="text-[10px] font-mono text-slate-400 block">User Question:</span>
                        <span className="text-xs font-semibold text-white">
                          "Who is responsible for the custom OpenAI model discovery and what is the deadline?"
                        </span>
                      </div>
                    </div>

                    <div className="p-4 rounded-xl bg-dark-900 border border-brand-500/30 text-xs text-slate-200 shadow-glow-brand">
                      <div className="flex items-center gap-2 text-brand-400 font-bold mb-1.5">
                        <Sparkles className="w-3.5 h-3.5" />
                        Minomeet AI Grounded Answer:
                      </div>
                      <p className="leading-relaxed text-slate-300 mb-2">
                        According to the architecture agreement at <span className="text-brand-300 font-mono bg-brand-500/10 px-1.5 py-0.5 rounded border border-brand-500/20">00:52</span>, 
                        <strong className="text-white"> Elena Rostova</strong> is assigned to implement dynamic custom OpenAI endpoint auto-model discovery, due on <strong className="text-emerald-400">Monday, 12:00 PM</strong>.
                      </p>
                      <div className="text-[10px] font-mono text-slate-400 flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                        Direct transcript citation verified with zero hallucination.
                      </div>
                    </div>
                  </div>
                )}

                {/* SCENE 6: 1-Click Email & Universal Export */}
                {currentScene.id === 6 && (
                  <div className="space-y-4 animate-in fade-in duration-300 text-left">
                    <div className="p-4 rounded-xl bg-dark-900 border border-white/10">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2 text-indigo-400 font-semibold text-xs">
                          <Mail className="w-4 h-4" />
                          Generated Follow-Up Email (Professional Tone)
                        </div>
                        <div className="flex gap-2">
                          <span className="px-2 py-0.5 rounded bg-brand-500/10 text-brand-300 text-[10px] font-mono">Ready to Copy</span>
                          <span className="px-2 py-0.5 rounded bg-white/5 text-slate-400 text-[10px] font-mono">Markdown / PDF</span>
                        </div>
                      </div>

                      <div className="p-3 bg-dark-950 rounded-lg text-xs font-mono text-slate-300 leading-relaxed border border-white/5">
                        <span className="text-slate-500">Subject: Meeting Recap: Q3 AI Infrastructure & Global Production</span><br /><br />
                        Hi Team,<br />
                        Thank you for attending today's alignment session. Here are our key takeaways and actionable deliverables for this sprint...
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 justify-end">
                      <button className="px-3 py-1.5 rounded-lg bg-dark-850 hover:bg-dark-800 text-xs font-medium text-slate-300 border border-white/10">
                        📄 Export to Markdown (.md)
                      </button>
                      <button className="px-3 py-1.5 rounded-lg bg-dark-850 hover:bg-dark-800 text-xs font-medium text-slate-300 border border-white/10">
                        📑 Export to PDF
                      </button>
                      <button className="px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-xs font-medium text-white shadow-md">
                        📋 Copy Email to Clipboard
                      </button>
                    </div>
                  </div>
                )}

              </div>

              {/* Scrubber & Scene Timeline Bar */}
              <div className="pt-4 border-t border-white/10">
                <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
                  <span>Scene {currentScene.id} / {videoScenes.length}</span>
                  <span className="text-brand-300">{currentScene.timestamp}</span>
                </div>

                {/* Progress Bar / Scrubber */}
                <div className="grid grid-cols-6 gap-2">
                  {videoScenes.map((scene, idx) => (
                    <button
                      key={scene.id}
                      onClick={() => setActiveSceneIndex(idx)}
                      className="group relative h-2 rounded-full overflow-hidden bg-dark-800 hover:bg-dark-750 transition-all"
                    >
                      <div
                        className={`h-full transition-all duration-300 ${
                          activeSceneIndex === idx
                            ? 'bg-gradient-to-r from-brand-500 to-brand-cyan shadow-glow-brand'
                            : activeSceneIndex > idx
                            ? 'bg-brand-600/70'
                            : 'bg-transparent'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>

            </div>

            {/* Detailed Mechanical Analysis Footer Drawer */}
            <div className="p-4 sm:p-6 bg-dark-850/80 border-t border-white/10 text-left">
              <div className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                <Cpu className="w-3.5 h-3.5 text-brand-400" />
                Engineering & Deep-Dive Analysis for Frame {currentScene.id}
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-3">
                {currentScene.detailedAnalysis}
              </p>
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-400">
                <ShieldCheck className="w-4 h-4 flex-shrink-0" />
                <span>Architecture Flow: {currentScene.architectureStep}</span>
              </div>
            </div>

          </div>
        )}

        {/* Frame Breakdown Tab */}
        {tabMode === 'frames' && (
          <FrameBreakdown
            activeSceneId={currentScene.id}
            onSelectScene={(id) => {
              setActiveSceneIndex(id - 1);
              setTabMode('motion_sim');
            }}
          />
        )}

      </div>
    </section>
  );
};
