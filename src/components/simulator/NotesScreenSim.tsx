import React, { useState } from 'react';
import { 
  FileText, 
  CheckSquare, 
  Square, 
  Mail, 
  Download, 
  Copy, 
  Check, 
  ListOrdered, 
  Sparkles, 
  Calendar, 
  Clock, 
  Users,
  ShieldCheck,
  Share2
} from 'lucide-react';
import { sampleMeeting } from '../../data/sampleMeeting';
import { ActionItem } from '../../types';

export const NotesScreenSim: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'summary' | 'decisions' | 'actions' | 'email' | 'transcript'>('summary');
  const [actionItems, setActionItems] = useState<ActionItem[]>(sampleMeeting.actionItems);
  const [emailTone, setEmailTone] = useState<'professional' | 'concise' | 'actionOriented'>('professional');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedMarkdown, setCopiedMarkdown] = useState(false);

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

  const handleCopyMarkdown = () => {
    const md = `# ${sampleMeeting.title}\n\n## Executive Summary\n${sampleMeeting.executiveSummary.map(s => `- ${s}`).join('\n')}\n\n## Action Items\n${actionItems.map(a => `- [${a.completed ? 'x' : ' '}] ${a.task} (${a.assignee}) - Due: ${a.due}`).join('\n')}`;
    navigator.clipboard.writeText(md);
    setCopiedMarkdown(true);
    setTimeout(() => setCopiedMarkdown(false), 2000);
  };

  return (
    <div className="space-y-6 text-left">
      
      {/* Meeting Header Card */}
      <div className="p-4 sm:p-5 rounded-xl bg-dark-900 border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="px-2 py-0.5 rounded bg-brand-500/20 text-brand-300 font-mono text-[10px] font-semibold">
              MOM SYNTHESIZED
            </span>
            <span className="text-xs text-slate-400 flex items-center gap-1">
              <Calendar className="w-3 h-3 text-slate-500" />
              {sampleMeeting.date}
            </span>
            <span className="text-xs text-slate-400 flex items-center gap-1">
              <Clock className="w-3 h-3 text-slate-500" />
              {sampleMeeting.duration}
            </span>
          </div>
          <h3 className="font-display font-bold text-lg sm:text-xl text-white">
            {sampleMeeting.title}
          </h3>
          <div className="flex items-center gap-1 text-xs text-slate-400 mt-1">
            <Users className="w-3.5 h-3.5 text-slate-500" />
            <span>{sampleMeeting.participants.join(', ')}</span>
          </div>
        </div>

        {/* Export & Copy Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={handleCopyMarkdown}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-dark-800 hover:bg-dark-750 text-xs font-semibold text-slate-300 border border-white/10 transition-all"
          >
            {copiedMarkdown ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Download className="w-3.5 h-3.5 text-slate-400" />}
            <span>{copiedMarkdown ? 'Copied MD' : 'Export .md'}</span>
          </button>
          
          <button
            onClick={() => setActiveTab('email')}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 text-xs font-semibold text-white shadow-md shadow-brand-500/20"
          >
            <Mail className="w-3.5 h-3.5" />
            <span>Email Recap</span>
          </button>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-1 p-1 bg-dark-900 rounded-xl border border-white/10 overflow-x-auto">
        <button
          onClick={() => setActiveTab('summary')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
            activeTab === 'summary' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
          }`}
        >
          <FileText className="w-3.5 h-3.5" />
          <span>Executive Summary</span>
        </button>

        <button
          onClick={() => setActiveTab('decisions')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
            activeTab === 'decisions' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
          }`}
        >
          <ListOrdered className="w-3.5 h-3.5" />
          <span>Key Decisions</span>
        </button>

        <button
          onClick={() => setActiveTab('actions')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
            activeTab === 'actions' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
          }`}
        >
          <CheckSquare className="w-3.5 h-3.5" />
          <span>Action Items ({actionItems.filter(a => a.completed).length}/{actionItems.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('email')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
            activeTab === 'email' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
          }`}
        >
          <Mail className="w-3.5 h-3.5" />
          <span>1-Click Email</span>
        </button>

        <button
          onClick={() => setActiveTab('transcript')}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
            activeTab === 'transcript' ? 'bg-brand-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
          }`}
        >
          <span>Full Transcript</span>
        </button>
      </div>

      {/* Tab 1: Executive Summary */}
      {activeTab === 'summary' && (
        <div className="p-5 rounded-xl bg-dark-900 border border-white/10 space-y-4 animate-in fade-in duration-200">
          <div className="flex items-center justify-between pb-2 border-b border-white/10">
            <h4 className="font-display font-bold text-sm text-white flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-400" />
              High-Impact Synthesis
            </h4>
            <span className="text-[11px] font-mono text-emerald-400">Synthesized by Claude 3.7 / Ollama</span>
          </div>

          <ul className="space-y-3">
            {sampleMeeting.executiveSummary.map((item, index) => (
              <li key={index} className="flex items-start gap-3 text-xs sm:text-sm text-slate-200 leading-relaxed">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-400 mt-2 flex-shrink-0" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Tab 2: Key Decisions */}
      {activeTab === 'decisions' && (
        <div className="space-y-3 animate-in fade-in duration-200">
          {sampleMeeting.keyDecisions.map((dec, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-dark-900 border border-white/10 space-y-2">
              <div className="flex items-center justify-between">
                <h4 className="font-semibold text-sm text-white flex items-center gap-2">
                  <span className="w-5 h-5 rounded-md bg-brand-500/20 text-brand-300 font-mono text-xs flex items-center justify-center font-bold">
                    {idx + 1}
                  </span>
                  {dec.decision}
                </h4>
              </div>
              <div className="text-xs text-slate-300 pl-7 leading-relaxed">
                <span className="text-slate-500 font-medium">Rationale:</span> {dec.rationale}
              </div>
              <div className="text-xs text-brand-300 pl-7 font-mono">
                <span className="text-slate-500">Projected Impact:</span> {dec.impact}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 3: Action Items Matrix (Interactive Checkmarks) */}
      {activeTab === 'actions' && (
        <div className="space-y-2.5 animate-in fade-in duration-200">
          <div className="text-xs text-slate-400 mb-1 flex items-center justify-between">
            <span>Click any item to toggle task completion state:</span>
            <span className="font-mono text-brand-300">Live Interactive State</span>
          </div>

          {actionItems.map((act) => (
            <div
              key={act.id}
              onClick={() => toggleAction(act.id)}
              className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-start justify-between gap-3 ${
                act.completed 
                  ? 'bg-dark-950/60 border-emerald-500/30 text-slate-500' 
                  : 'bg-dark-900 border-white/10 hover:border-brand-500/40 text-slate-200'
              }`}
            >
              <div className="flex items-start gap-3">
                <button className="mt-0.5 text-slate-400 hover:text-white">
                  {act.completed ? (
                    <CheckSquare className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Square className="w-4 h-4 text-slate-500" />
                  )}
                </button>
                <div>
                  <span className={`text-xs sm:text-sm font-medium ${act.completed ? 'line-through text-slate-500' : 'text-slate-100'}`}>
                    {act.task}
                  </span>
                  <div className="flex items-center gap-3 text-[11px] font-mono text-slate-400 mt-1">
                    <span>Assignee: <strong className="text-slate-300">{act.assignee}</strong></span>
                    <span>•</span>
                    <span>Due: {act.due}</span>
                  </div>
                </div>
              </div>

              <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold ${
                act.priority === 'High' 
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' 
                  : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
              }`}>
                {act.priority}
              </span>
            </div>
          ))}
        </div>
      )}

      {/* Tab 4: 1-Click Follow-Up Email */}
      {activeTab === 'email' && (
        <div className="p-4 sm:p-5 rounded-xl bg-dark-900 border border-white/10 space-y-4 animate-in fade-in duration-200">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-slate-400">Tone Preset:</span>
              <div className="flex items-center gap-1 bg-dark-950 p-1 rounded-lg border border-white/5 text-xs font-mono">
                {(['professional', 'concise', 'actionOriented'] as const).map((tone) => (
                  <button
                    key={tone}
                    onClick={() => setEmailTone(tone)}
                    className={`px-2.5 py-1 rounded capitalize ${
                      emailTone === tone ? 'bg-brand-600 text-white font-bold' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    {tone === 'actionOriented' ? 'Action' : tone}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleCopyEmail}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-md shadow-emerald-600/20 transition-all"
            >
              {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedEmail ? 'Copied to Clipboard!' : 'Copy Email Draft'}</span>
            </button>
          </div>

          <div className="p-4 bg-dark-950 rounded-lg border border-white/5 font-mono text-xs text-slate-200 whitespace-pre-wrap leading-relaxed max-h-72 overflow-y-auto">
            {sampleMeeting.emailDrafts[emailTone]}
          </div>
        </div>
      )}

      {/* Tab 5: Full Transcript */}
      {activeTab === 'transcript' && (
        <div className="space-y-2 max-h-80 overflow-y-auto pr-1 animate-in fade-in duration-200">
          {sampleMeeting.transcripts.map((line, idx) => (
            <div key={idx} className="p-3 rounded-lg bg-dark-900 border border-white/5 text-xs">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-bold text-brand-300">{line.speaker}</span>
                <span className="text-[10px] font-mono text-slate-500">{line.time}</span>
                <span className="text-[10px] font-mono px-1.5 py-0.2 rounded bg-white/5 text-slate-400">
                  {line.channel}
                </span>
              </div>
              <p className="text-slate-300 leading-relaxed">{line.text}</p>
            </div>
          ))}
        </div>
      )}

    </div>
  );
};

