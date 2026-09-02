import React, { useState, useEffect } from 'react';
import { 
  Mic, 
  Volume2, 
  Cpu, 
  FileText, 
  CheckSquare, 
  Mail, 
  MessageSquare, 
  Play, 
  Pause, 
  Sparkles, 
  ShieldCheck, 
  ExternalLink,
  ChevronRight,
  Terminal,
  Activity,
  Layers,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  Lock
} from 'lucide-react';
import { videoScenes } from '../../data/videoScenes';

interface InteractiveNodeGraphProps {
  onOpenVideoModal: () => void;
}

interface NodeData {
  id: string;
  label: string;
  sublabel: string;
  type: 'ingestion' | 'stt' | 'llm' | 'mom' | 'action' | 'email' | 'chat';
  badge: string;
  badgeColor: 'indigo' | 'cyan' | 'emerald' | 'amber' | 'rose' | 'violet';
  latency: string;
  status: string;
  evidence: string;
  details: string;
}

export const InteractiveNodeGraph: React.FC<InteractiveNodeGraphProps> = ({ onOpenVideoModal }) => {
  const [selectedNodeId, setSelectedNodeId] = useState<string>('mom');
  const [activeFrameIndex, setActiveFrameIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  const nodes: NodeData[] = [
    {
      id: 'mic',
      label: 'Hardware Microphone',
      sublabel: 'Web Audio API Local PCM',
      type: 'ingestion',
      badge: 'Input 1',
      badgeColor: 'indigo',
      latency: '12ms',
      status: 'Streaming 48kHz',
      evidence: '"We are prioritizing 100% on-device audio privacy. The raw audio must never leave the user machine..."',
      details: 'Captures native hardware microphone streams via browser Web Audio API with zero driver installation.'
    },
    {
      id: 'tab',
      label: 'System Audio Loopback',
      sublabel: 'Google Meet / Zoom / Slack',
      type: 'ingestion',
      badge: 'Input 2',
      badgeColor: 'cyan',
      latency: '15ms',
      status: 'Mixed Stream',
      evidence: '"From the product feedback, users love having both local Ollama models and cloud APIs like Claude 3.7..."',
      details: 'Intercepts attendee voices directly from the meeting browser tab without sending intrusive bot accounts into calls.'
    },
    {
      id: 'whisper',
      label: 'Whisper Neural Transcoder',
      sublabel: 'On-Device Speech-to-Text',
      type: 'stt',
      badge: 'Neural Engine',
      badgeColor: 'emerald',
      latency: '220ms',
      status: 'Zero Egress',
      evidence: '"Whisper neural transcription latency is now down to under 300ms on Apple Silicon and RTX GPUs..."',
      details: 'Locally decodes raw PCM audio buffers into timestamped, speaker-segmented speech tokens.'
    },
    {
      id: 'llm',
      label: 'Multi-Model AI Orchestration',
      sublabel: 'Ollama / Claude 3.7 / GPT-4o / Gemini',
      type: 'llm',
      badge: 'Reasoning Core',
      badgeColor: 'violet',
      latency: '850ms',
      status: '142 tok/s',
      evidence: 'Structured prompt with complete meeting transcripts, speaker labels, and target JSON schemas.',
      details: 'Selects the optimal LLM backend. Zero network egress when using Ollama; zero data retention for cloud APIs.'
    },
    {
      id: 'mom',
      label: 'Executive Minutes of Meeting',
      sublabel: 'Summaries & Key Decisions',
      type: 'mom',
      badge: 'Synthesis',
      badgeColor: 'amber',
      latency: 'Instant',
      status: 'Generated',
      evidence: '• Standardized on local Whisper STT with hybrid multi-model LLM routing.\n• Approved global terminal CLI distribution (minomeet).',
      details: 'Extracts high-level executive takeaways and tabular key decisions accompanied by business rationale.'
    },
    {
      id: 'action',
      label: 'Action Items Matrix',
      sublabel: 'Task Assignments & Due Dates',
      type: 'action',
      badge: 'Deliverables',
      badgeColor: 'emerald',
      latency: 'Instant',
      status: '4 Tasks Assigned',
      evidence: '[ ] Devon: Finalize FFmpeg loopback script (Due: Friday)\n[ ] Elena: Custom OpenAI auto-discovery (Due: Monday)',
      details: 'Automatically isolates actionable deliverables, assigns them to identified speakers, and formats due dates.'
    },
    {
      id: 'email',
      label: '1-Click Follow-Up Email',
      sublabel: 'Professional / Concise / Action',
      type: 'email',
      badge: 'Distribution',
      badgeColor: 'indigo',
      latency: 'Instant',
      status: 'Ready to Send',
      evidence: 'Subject: Meeting Recap: Q3 AI Infrastructure & Production Architecture\nHi Team, here are the key takeaways...',
      details: 'Generates tailored email drafts in 3 distinct tones ready to paste into Gmail or Outlook.'
    },
    {
      id: 'chat',
      label: 'Ask Your Meetings AI',
      sublabel: 'Semantic RAG & Citations',
      type: 'chat',
      badge: 'Q&A Assistant',
      badgeColor: 'rose',
      latency: '400ms',
      status: 'Grounded Query',
      evidence: 'Q: Who is leading the custom OpenAI endpoint discovery?\nA: Elena Rostova at timestamp 00:52.',
      details: 'Vectorized semantic search across all historical meetings with grounded timestamp citations.'
    }
  ];

  const selectedNode = nodes.find(n => n.id === selectedNodeId) || nodes[4];
  const currentScene = videoScenes[activeFrameIndex];

  // Auto-play timer for frame progression
  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setActiveFrameIndex((prev) => (prev + 1) % videoScenes.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  const getNodeColorClass = (color: string) => {
    switch (color) {
      case 'indigo': return 'bg-indigo-50 border-indigo-200 text-indigo-700 hover:border-indigo-400';
      case 'cyan': return 'bg-cyan-50 border-cyan-200 text-cyan-700 hover:border-cyan-400';
      case 'emerald': return 'bg-emerald-50 border-emerald-200 text-emerald-700 hover:border-emerald-400';
      case 'amber': return 'bg-amber-50 border-amber-200 text-amber-800 hover:border-amber-400';
      case 'rose': return 'bg-rose-50 border-rose-200 text-rose-700 hover:border-rose-400';
      case 'violet': return 'bg-violet-50 border-violet-200 text-violet-700 hover:border-violet-400';
      default: return 'bg-zinc-50 border-zinc-200 text-zinc-700 hover:border-zinc-400';
    }
  };

  return (
    <section id="interactive-graph" className="relative py-24 bg-[#FAFAFB] border-b border-zinc-200 overflow-hidden">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 border border-zinc-200 text-zinc-700 text-xs font-mono mb-4">
            <Activity className="w-3.5 h-3.5 text-indigo-600" />
            GraphRAG Observability & Meeting Trace Studio
          </div>
          
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-zinc-900 tracking-tight mb-4">
            Interactive Meeting Graph: <br />
            <span className="text-indigo-600">Click Any Node to Inspect The Evidence</span>
          </h2>

          <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
            Minomeet connects your dual-channel audio streams into on-device Whisper neurons, multi-model LLMs, and structured Minutes of Meeting (MOM).
          </p>
        </div>

        {/* Studio Workspace Container */}
        <div className="rounded-2xl bg-white border border-zinc-200 shadow-lifted overflow-hidden">
          
          {/* Studio Top Control Bar */}
          <div className="flex flex-wrap items-center justify-between px-6 py-3.5 bg-zinc-50/80 border-b border-zinc-200 gap-4">
            
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono font-bold text-zinc-800 uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                Active Trace Pipeline
              </span>
              <span className="text-zinc-300">|</span>
              <span className="text-xs font-mono text-zinc-500">
                Selected: <strong className="text-zinc-900">{selectedNode.label}</strong>
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={onOpenVideoModal}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-700 hover:text-zinc-900 bg-white border border-zinc-200 shadow-soft hover:bg-zinc-50 transition-all"
              >
                <Play className="w-3.5 h-3.5 text-indigo-600 fill-indigo-600" />
                <span>Watch Video Walkthrough</span>
                <ExternalLink className="w-3 h-3 text-zinc-400" />
              </button>
            </div>

          </div>

          {/* Main Grid: Interactive Canvas (Left) + Node Evidence Inspector (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[520px]">
            
            {/* Left: Interactive Graph Canvas */}
            <div className="lg:col-span-7 p-6 sm:p-8 bg-[#FAFAFB] border-r border-zinc-200 dotted-grid relative flex flex-col justify-between">
              
              <div className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider mb-4 flex items-center justify-between">
                <span>Data Flow Nodes & Neural Connections</span>
                <span className="text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  ● 0 Cloud Audio Egress
                </span>
              </div>

              {/* Node Layout Graph */}
              <div className="space-y-6 my-auto">
                
                {/* Level 1: Audio Ingestion Sources */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {nodes.slice(0, 2).map((node) => {
                    const isSelected = selectedNodeId === node.id;
                    return (
                      <div
                        key={node.id}
                        onClick={() => setSelectedNodeId(node.id)}
                        className={`p-3.5 rounded-xl border cursor-pointer transition-all duration-200 relative ${
                          isSelected 
                            ? 'bg-white border-zinc-900 shadow-cyber ring-1 ring-zinc-900' 
                            : 'bg-white border-zinc-200 shadow-soft hover:shadow-lifted hover:border-zinc-300'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold ${getNodeColorClass(node.badgeColor)}`}>
                            {node.badge}
                          </span>
                          <span className="text-[11px] font-mono text-zinc-500">{node.latency}</span>
                        </div>
                        <h4 className="font-display font-semibold text-xs text-zinc-900 flex items-center gap-1.5">
                          {node.id === 'mic' ? <Mic className="w-3.5 h-3.5 text-indigo-600" /> : <Volume2 className="w-3.5 h-3.5 text-cyan-600" />}
                          {node.label}
                        </h4>
                        <p className="text-[11px] text-zinc-500 mt-0.5 truncate">{node.sublabel}</p>
                      </div>
                    );
                  })}
                </div>

                {/* Animated Connecting Edge 1 */}
                <div className="flex items-center justify-center">
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-zinc-200 text-[10px] font-mono text-zinc-600 shadow-soft">
                    <span>Web Audio 48kHz PCM Buffer</span>
                    <span className="text-emerald-600 font-bold">↓</span>
                  </div>
                </div>

                {/* Level 2: Whisper STT & LLM Pipeline */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {nodes.slice(2, 4).map((node) => {
                    const isSelected = selectedNodeId === node.id;
                    return (
                      <div
                        key={node.id}
                        onClick={() => setSelectedNodeId(node.id)}
                        className={`p-3.5 rounded-xl border cursor-pointer transition-all duration-200 relative ${
                          isSelected 
                            ? 'bg-white border-zinc-900 shadow-cyber ring-1 ring-zinc-900' 
                            : 'bg-white border-zinc-200 shadow-soft hover:shadow-lifted hover:border-zinc-300'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold ${getNodeColorClass(node.badgeColor)}`}>
                            {node.badge}
                          </span>
                          <span className="text-[11px] font-mono text-zinc-500">{node.latency}</span>
                        </div>
                        <h4 className="font-display font-semibold text-xs text-zinc-900 flex items-center gap-1.5">
                          {node.id === 'whisper' ? <Cpu className="w-3.5 h-3.5 text-emerald-600" /> : <Sparkles className="w-3.5 h-3.5 text-violet-600" />}
                          {node.label}
                        </h4>
                        <p className="text-[11px] text-zinc-500 mt-0.5 truncate">{node.sublabel}</p>
                      </div>
                    );
                  })}
                </div>

                {/* Animated Connecting Edge 2 */}
                <div className="flex items-center justify-center">
                  <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-zinc-200 text-[10px] font-mono text-zinc-600 shadow-soft">
                    <span>Zero-Loss JSON Schema Synthesis</span>
                    <span className="text-indigo-600 font-bold">↓</span>
                  </div>
                </div>

                {/* Level 3: Output Synthesis Products */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {nodes.slice(4, 8).map((node) => {
                    const isSelected = selectedNodeId === node.id;
                    return (
                      <div
                        key={node.id}
                        onClick={() => setSelectedNodeId(node.id)}
                        className={`p-2.5 rounded-xl border cursor-pointer transition-all duration-200 text-left ${
                          isSelected 
                            ? 'bg-white border-zinc-900 shadow-cyber ring-1 ring-zinc-900' 
                            : 'bg-white border-zinc-200 shadow-soft hover:border-zinc-300'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1">
                          <span className={`px-1.5 py-0.2 rounded text-[9px] font-mono font-semibold ${getNodeColorClass(node.badgeColor)}`}>
                            {node.badge}
                          </span>
                        </div>
                        <h5 className="font-display font-semibold text-[11px] text-zinc-900 leading-tight">
                          {node.label}
                        </h5>
                      </div>
                    );
                  })}
                </div>

              </div>

              {/* Bottom Instruction Note */}
              <div className="text-[11px] font-mono text-zinc-500 pt-3 border-t border-zinc-200 flex items-center justify-between">
                <span>Click any node above to inspect its real-time payload →</span>
                <span className="text-indigo-600 font-medium">8 Traced Nodes</span>
              </div>

            </div>

            {/* Right: Node Evidence Inspector (GraphSight exact right sidebar) */}
            <div className="lg:col-span-5 p-6 sm:p-8 bg-white flex flex-col justify-between text-left">
              
              <div className="space-y-6">
                
                {/* Header */}
                <div className="flex items-start justify-between pb-4 border-b border-zinc-100">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase ${getNodeColorClass(selectedNode.badgeColor)}`}>
                        {selectedNode.badge}
                      </span>
                      <span className="text-xs font-mono text-zinc-400">•</span>
                      <span className="text-xs font-mono text-emerald-600 font-semibold">{selectedNode.status}</span>
                    </div>
                    <h3 className="font-display font-bold text-lg text-zinc-900">
                      {selectedNode.label}
                    </h3>
                    <p className="text-xs text-zinc-500 font-mono mt-0.5">{selectedNode.sublabel}</p>
                  </div>

                  <div className="p-2 rounded-lg bg-zinc-50 border border-zinc-200 text-zinc-700 text-xs font-mono font-bold">
                    {selectedNode.latency}
                  </div>
                </div>

                {/* Node Technical Details */}
                <div>
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400 mb-1.5">
                    Mechanism & Architecture
                  </h4>
                  <p className="text-xs text-zinc-700 leading-relaxed">
                    {selectedNode.details}
                  </p>
                </div>

                {/* Live Evidence / Payload Stream */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                      <Terminal className="w-3.5 h-3.5 text-indigo-600" />
                      Live Payload Evidence
                    </h4>
                    <span className="text-[10px] font-mono text-zinc-400">Grounded Output</span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#0E0E10] border border-zinc-800 text-zinc-200 font-mono text-xs whitespace-pre-wrap leading-relaxed max-h-48 overflow-y-auto">
                    {selectedNode.evidence}
                  </div>
                </div>

              </div>

              {/* Bottom Video Milestone Anchor */}
              <div className="pt-4 border-t border-zinc-100 mt-6 flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
                  <Clock className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Video Scene {currentScene.id}: {currentScene.timestamp}</span>
                </div>

                <button
                  onClick={onOpenVideoModal}
                  className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
                >
                  <span>Play Scene</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
