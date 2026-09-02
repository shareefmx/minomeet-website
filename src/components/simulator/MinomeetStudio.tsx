import React, { useState } from 'react';
import { 
  Zap, 
  Mic, 
  FileText, 
  MessageSquare, 
  Settings, 
  ShieldCheck, 
  Cpu, 
  CheckSquare, 
  Mail, 
  Download, 
  Copy, 
  Check, 
  Play, 
  Square,
  Sparkles,
  Search,
  Send,
  Calendar,
  Clock,
  Users
} from 'lucide-react';
import { sampleMeeting } from '../../data/sampleMeeting';
import { ActionItem } from '../../types';

export const MinomeetStudio: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'notes' | 'recording' | 'email' | 'ask'>('notes');
  const [activeModel, setActiveModel] = useState<'Ollama' | 'Claude' | 'OpenAI' | 'Gemini'>('Ollama');
  const [actionItems, setActionItems] = useState<ActionItem[]>(sampleMeeting.actionItems);
  const [emailTone, setEmailTone] = useState<'professional' | 'concise' | 'actionOriented'>('professional');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMd, setCopiedMd] = useState(false);

  // Chat simulator state
  const [chatMessages, setChatMessages] = useState<{ sender: 'user' | 'ai'; text: string; citation?: string }[]>([
    {
      sender: 'user',
      text: "What did we agree on regarding local Whisper transcription and privacy?"
    },
    {
      sender: 'ai',
      text: "The team agreed on a strict zero-cloud egress policy: 100% of raw audio buffers remain on the local machine and are transcribed via on-device Whisper models with sub-300ms latency.",
      citation: "Transcript 00:04 (Alex Rivera) & 00:52 (Elena Rostova)"
    }
  ]);
  const [chatInput, setChatInput] = useState('');

  const toggleAction = (id: string) => {
    setActionItems(prev => prev.map(item => 
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(sampleMeeting.emailDrafts[emailTone]);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleCopyMd = () => {
    const md = `# ${sampleMeeting.title}\n\n## Executive Summary\n${sampleMeeting.executiveSummary.map(s => `- ${s}`).join('\n')}\n\n## Action Items\n${actionItems.map(a => `- [${a.completed ? 'x' : ' '}] ${a.task} (${a.assignee}) - Due: ${a.due}`).join('\n')}`;
    navigator.clipboard.writeText(md);
    setCopiedMd(true);
    setTimeout(() => setCopiedMd(false), 2000);
  };

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    const q = chatInput;
    setChatMessages(prev => [...prev, { sender: 'user', text: q }]);
    setChatInput('');

    setTimeout(() => {
      let answer = `Based on the transcribed notes for "${q}", the engineering team confirmed consensus with zero data leaving the local device.`;
      let citation = "Meeting Archive #1";

      if (q.toLowerCase().includes("devon") || q.toLowerCase().includes("loopback")) {
        answer = "Devon Vance is finalizing the FFmpeg dual audio loopback script for macOS and Windows, scheduled for completion by Friday, 5:00 PM.";
        citation = "Action Item #1 (00:35)";
      } else if (q.toLowerCase().includes("release") || q.toLowerCase().includes("cli")) {
        answer = "The v1.2.0 global terminal CLI release is scheduled for Tuesday morning at 10:00 AM.";
        citation = "Key Decision #2 (01:10)";
      }

      setChatMessages(prev => [...prev, { sender: 'ai', text: answer, citation }]);
    }, 700);
  };

  return (
    <section id="studio-workspace" className="py-24 bg-white border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-400 block mb-2">
            Interactive Product Sandbox
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-zinc-900 tracking-tight mb-3">
            Minomeet Studio Demo
          </h2>
          <p className="text-sm text-zinc-600">
            Interact with live waveforms, test executive summaries, toggle action item matrix tasks, and draft follow-up emails.
          </p>
        </div>

        {/* Studio Window Shell - GraphSight exact layout */}
        <div className="rounded-2xl bg-white border border-zinc-200 shadow-lifted overflow-hidden text-left">
          
          {/* Top Titlebar */}
          <div className="flex flex-wrap items-center justify-between px-6 py-3.5 bg-zinc-50 border-b border-zinc-200 gap-4">
            
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-[#FF5F57]"></div>
                <div className="w-3 h-3 rounded-full bg-[#FEBC2E]"></div>
                <div className="w-3 h-3 rounded-full bg-[#28C840]"></div>
              </div>
              <div className="h-4 w-[1px] bg-zinc-200 hidden sm:block"></div>
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-indigo-600" />
                <span className="text-xs font-display font-bold text-zinc-900">
                  Minomeet Studio
                </span>
                <span className="text-xs font-mono text-zinc-500">v1.2.0</span>
              </div>
            </div>

            {/* AI Engine Switcher */}
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-zinc-500 hidden sm:inline">Active Model:</span>
              <div className="flex items-center bg-white p-0.5 rounded-lg border border-zinc-200 text-xs font-mono shadow-soft">
                {(['Ollama', 'Claude', 'OpenAI', 'Gemini'] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => setActiveModel(m)}
                    className={`px-2.5 py-1 rounded-md transition-all ${
                      activeModel === m
                        ? 'bg-zinc-900 text-white font-bold'
                        : 'text-zinc-600 hover:text-zinc-900'
                    }`}
                  >
                    {m === 'Ollama' ? '⚡ Ollama (Local)' : m}
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Studio Navigation Tabs */}
          <div className="flex items-center gap-1 px-6 py-2 bg-zinc-50/50 border-b border-zinc-200 overflow-x-auto text-xs font-medium text-zinc-600">
            <button
              onClick={() => setActiveTab('notes')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                activeTab === 'notes' ? 'bg-white text-zinc-900 font-semibold shadow-soft border border-zinc-200' : 'hover:text-zinc-900'
              }`}
            >
              <FileText className="w-3.5 h-3.5 text-indigo-600" />
              <span>Minutes of Meeting</span>
            </button>

            <button
              onClick={() => setActiveTab('recording')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                activeTab === 'recording' ? 'bg-white text-zinc-900 font-semibold shadow-soft border border-zinc-200' : 'hover:text-zinc-900'
              }`}
            >
              <Mic className="w-3.5 h-3.5 text-red-600" />
              <span>Dual Audio Waveform</span>
            </button>

            <button
              onClick={() => setActiveTab('email')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                activeTab === 'email' ? 'bg-white text-zinc-900 font-semibold shadow-soft border border-zinc-200' : 'hover:text-zinc-900'
              }`}
            >
              <Mail className="w-3.5 h-3.5 text-amber-600" />
              <span>1-Click Email Recaps</span>
            </button>

            <button
              onClick={() => setActiveTab('ask')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
                activeTab === 'ask' ? 'bg-white text-zinc-900 font-semibold shadow-soft border border-zinc-200' : 'hover:text-zinc-900'
              }`}
            >
              <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
              <span>Ask Meetings AI</span>
            </button>
          </div>

          {/* Main Studio Body */}
          <div className="p-6 sm:p-8">
            
            {/* TAB 1: Minutes of Meeting (MOM) & Action Items */}
            {activeTab === 'notes' && (
              <div className="space-y-6">
                
                {/* Meeting Meta Card */}
                <div className="flex flex-wrap items-center justify-between pb-4 border-b border-zinc-100 gap-4">
                  <div>
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase bg-indigo-50 text-indigo-700 border border-indigo-200">
                      MOM SYNTHESIS
                    </span>
                    <h3 className="font-display font-bold text-xl text-zinc-900 mt-1">
                      {sampleMeeting.title}
                    </h3>
                    <div className="flex items-center gap-3 text-xs text-zinc-500 mt-1 font-mono">
                      <span>{sampleMeeting.date}</span>
                      <span>•</span>
                      <span>{sampleMeeting.duration}</span>
                    </div>
                  </div>

                  <button
                    onClick={handleCopyMd}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-zinc-900 hover:bg-black text-white text-xs font-semibold shadow-cyber transition-all"
                  >
                    {copiedMd ? <Check className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
                    <span>{copiedMd ? 'Copied Markdown' : 'Export .md'}</span>
                  </button>
                </div>

                {/* Executive Summary */}
                <div>
                  <h4 className="font-display font-bold text-sm text-zinc-900 mb-2 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-indigo-600" />
                    Executive Summary
                  </h4>
                  <ul className="space-y-2 text-xs sm:text-sm text-zinc-700">
                    {sampleMeeting.executiveSummary.map((s, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="text-indigo-600 font-bold">•</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Items Checklist */}
                <div className="pt-4 border-t border-zinc-100">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="font-display font-bold text-sm text-zinc-900 flex items-center gap-2">
                      <CheckSquare className="w-4 h-4 text-emerald-600" />
                      Action Items Matrix ({actionItems.filter(a => a.completed).length}/{actionItems.length})
                    </h4>
                    <span className="text-xs font-mono text-zinc-400">Click to complete task</span>
                  </div>

                  <div className="space-y-2">
                    {actionItems.map((act) => (
                      <div
                        key={act.id}
                        onClick={() => toggleAction(act.id)}
                        className={`p-3 rounded-xl border cursor-pointer transition-all flex items-center justify-between gap-3 ${
                          act.completed ? 'bg-zinc-50 border-zinc-200 opacity-60' : 'bg-white border-zinc-200 shadow-soft hover:border-zinc-300'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="checkbox"
                            checked={act.completed}
                            onChange={() => {}}
                            className="w-4 h-4 rounded text-indigo-600 cursor-pointer"
                          />
                          <span className={`text-xs sm:text-sm ${act.completed ? 'line-through text-zinc-400' : 'text-zinc-800 font-medium'}`}>
                            {act.task}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-[11px] font-mono text-zinc-500">
                          <span>{act.assignee}</span>
                          <span className="px-1.5 py-0.2 rounded bg-zinc-100 border border-zinc-200 text-zinc-700">
                            {act.due}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>
            )}

            {/* TAB 2: Dual Audio Waveform */}
            {activeTab === 'recording' && (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200">
                    <div className="flex items-center justify-between mb-3 text-xs">
                      <span className="font-bold text-zinc-900">Hardware Microphone</span>
                      <span className="font-mono text-indigo-700">PCM 48kHz</span>
                    </div>
                    <div className="h-14 flex items-center justify-between gap-1 px-3 bg-white rounded-lg border border-zinc-200 overflow-hidden">
                      {[40, 70, 90, 45, 80, 100, 50, 70, 85, 40, 95, 60, 75, 50, 90, 40, 70, 85, 30, 95].map((h, i) => (
                        <div key={i} className="flex-1 bg-indigo-500 rounded-full" style={{ height: `${h * 0.7}%` }} />
                      ))}
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200">
                    <div className="flex items-center justify-between mb-3 text-xs">
                      <span className="font-bold text-zinc-900">System Audio (Meet / Zoom)</span>
                      <span className="font-mono text-cyan-700">Loopback WebAudio</span>
                    </div>
                    <div className="h-14 flex items-center justify-between gap-1 px-3 bg-white rounded-lg border border-zinc-200 overflow-hidden">
                      {[50, 80, 40, 95, 60, 75, 85, 30, 90, 55, 70, 100, 45, 80, 60, 90, 35, 70, 85, 50].map((h, i) => (
                        <div key={i} className="flex-1 bg-cyan-500 rounded-full" style={{ height: `${h * 0.7}%` }} />
                      ))}
                    </div>
                  </div>

                </div>

                <div className="p-4 rounded-xl bg-zinc-50 border border-zinc-200">
                  <div className="text-xs font-mono font-bold uppercase text-zinc-500 mb-2">Live Speech Stream</div>
                  <p className="text-xs text-zinc-800 leading-relaxed font-mono">
                    "We are standardizing on-device Whisper STT so zero audio bytes leave client machines. Full MOM and Action Items are rendered automatically."
                  </p>
                </div>
              </div>
            )}

            {/* TAB 3: 1-Click Email Recaps */}
            {activeTab === 'email' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-zinc-100">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono text-zinc-500">Tone:</span>
                    <div className="flex gap-1 bg-zinc-100 p-1 rounded-lg text-xs font-mono">
                      {(['professional', 'concise', 'actionOriented'] as const).map((t) => (
                        <button
                          key={t}
                          onClick={() => setEmailTone(t)}
                          className={`px-2.5 py-1 rounded capitalize ${
                            emailTone === t ? 'bg-white font-bold text-zinc-900 shadow-soft' : 'text-zinc-600'
                          }`}
                        >
                          {t === 'actionOriented' ? 'Action' : t}
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={handleCopyEmail}
                    className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold shadow-soft"
                  >
                    {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedEmail ? 'Copied Draft' : 'Copy to Clipboard'}</span>
                  </button>
                </div>

                <div className="p-4 bg-zinc-50 rounded-xl border border-zinc-200 font-mono text-xs text-zinc-800 whitespace-pre-wrap leading-relaxed">
                  {sampleMeeting.emailDrafts[emailTone]}
                </div>
              </div>
            )}

            {/* TAB 4: Ask Meetings Assistant */}
            {activeTab === 'ask' && (
              <div className="space-y-4">
                <div className="p-4 bg-zinc-50 rounded-xl border border-zinc-200 space-y-3 min-h-[220px] max-h-[300px] overflow-y-auto">
                  {chatMessages.map((m, idx) => (
                    <div key={idx} className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}>
                      <div className={`max-w-[85%] p-3 rounded-xl text-xs leading-relaxed ${
                        m.sender === 'user' ? 'bg-zinc-900 text-white' : 'bg-white border border-zinc-200 text-zinc-800 shadow-soft'
                      }`}>
                        <p>{m.text}</p>
                        {m.citation && (
                          <div className="mt-1.5 pt-1 border-t border-zinc-100 text-[10px] font-mono text-indigo-600">
                            Citation: {m.citation}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                    placeholder="Ask anything about decisions, assignments, or deadlines..."
                    className="flex-1 px-4 py-2 rounded-xl bg-white border border-zinc-200 text-xs text-zinc-900 placeholder-zinc-400 focus:outline-none focus:border-zinc-900"
                  />
                  <button
                    onClick={handleSendMessage}
                    className="px-4 py-2 rounded-xl bg-zinc-900 text-white text-xs font-semibold hover:bg-black"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            )}

          </div>

          {/* Bottom Status Bar */}
          <div className="px-6 py-2.5 bg-zinc-50 border-t border-zinc-200 flex items-center justify-between text-[11px] font-mono text-zinc-500">
            <span className="flex items-center gap-1.5 text-emerald-700 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600"></span>
              Local Server Active (Port 5001)
            </span>
            <span>Zero Data Egress · On-Device Whisper</span>
          </div>

        </div>

      </div>
    </section>
  );
};
