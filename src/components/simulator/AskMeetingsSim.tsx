import React, { useState } from 'react';
import { MessageSquare, Send, Sparkles, ShieldCheck, Clock, User, ArrowRight, CornerDownLeft } from 'lucide-react';

interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp?: string;
  citations?: string[];
}

export const AskMeetingsSim: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      sender: 'user',
      text: "What did the team agree on regarding audio privacy and data retention?"
    },
    {
      id: 'm2',
      sender: 'ai',
      text: "The team agreed on a strict 100% on-device privacy policy: all raw audio buffers and vector embeddings remain local to the user's computer. Zero audio streams or transcripts are uploaded to third-party servers.",
      citations: ["00:04 (Alex Rivera)", "00:18 (Sarah Chen)"]
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const suggestedQuestions = [
    "What tasks are assigned to Devon?",
    "When is the v1.2.0 global CLI release scheduled?",
    "Which AI models are supported for offline synthesis?"
  ];

  const handleSend = (textToSend?: string) => {
    const text = textToSend || inputValue;
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text
    };

    setMessages(prev => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    setTimeout(() => {
      let aiResponseText = "";
      let citations: string[] = [];

      if (text.toLowerCase().includes("devon")) {
        aiResponseText = "Devon Vance is assigned to finalize the FFmpeg multi-channel virtual audio loopback script for macOS & Windows, with a deadline of Friday, 5:00 PM.";
        citations = ["00:35 (Devon Vance)", "Action Matrix #1"];
      } else if (text.toLowerCase().includes("release") || text.toLowerCase().includes("v1.2.0") || text.toLowerCase().includes("cli")) {
        aiResponseText = "The v1.2.0 global CLI release (`minomeet`) is scheduled for next Tuesday at 10:00 AM, following Sarah's documentation review and Docker volume tests.";
        citations = ["Executive Summary #3", "Action Matrix #3"];
      } else if (text.toLowerCase().includes("offline") || text.toLowerCase().includes("model") || text.toLowerCase().includes("ollama")) {
        aiResponseText = "For 100% offline synthesis, Minomeet natively supports Ollama (Llama 3.3, Qwen 2.5, DeepSeek R1, Mistral) and local LM Studio / vLLM endpoints with automatic model discovery.";
        citations = ["00:18 (Sarah Chen)", "Settings Model Matrix"];
      } else {
        aiResponseText = `Based on the synthesized meeting records for "${text}", the decisions and transcripts confirm full consensus among Alex Rivera, Sarah Chen, and the engineering leads.`;
        citations = ["Meeting Transcript Index"];
      }

      setMessages(prev => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: aiResponseText,
          citations
        }
      ]);
      setIsTyping(false);
    }, 900);
  };

  return (
    <div className="space-y-4 text-left">
      
      {/* Header Info */}
      <div className="p-3.5 rounded-xl bg-dark-900 border border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400">
            <MessageSquare className="w-4 h-4" />
          </div>
          <div>
            <h4 className="font-display font-bold text-xs text-white">Ask Your Meetings AI</h4>
            <p className="text-[11px] text-slate-400">Semantic contextual Q&A across transcripts & archives</p>
          </div>
        </div>

        <span className="flex items-center gap-1 text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
          <ShieldCheck className="w-3 h-3" /> Grounded Citations
        </span>
      </div>

      {/* Suggested Quick Questions */}
      <div className="flex flex-wrap gap-1.5">
        {suggestedQuestions.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSend(q)}
            className="px-2.5 py-1 rounded-lg bg-dark-900 hover:bg-dark-850 border border-white/5 hover:border-brand-500/40 text-[11px] text-slate-300 transition-all flex items-center gap-1.5 group"
          >
            <Sparkles className="w-3 h-3 text-brand-400 group-hover:scale-110 transition-transform" />
            <span>{q}</span>
          </button>
        ))}
      </div>

      {/* Chat Messages Log */}
      <div className="p-4 rounded-xl bg-dark-950 border border-white/10 min-h-[220px] max-h-[300px] overflow-y-auto space-y-3">
        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
          >
            <div
              className={`max-w-[85%] p-3 rounded-xl text-xs leading-relaxed ${
                m.sender === 'user'
                  ? 'bg-brand-600 text-white rounded-br-none shadow-md'
                  : 'bg-dark-900 border border-white/10 text-slate-200 rounded-bl-none shadow-sm'
              }`}
            >
              {m.sender === 'ai' && (
                <div className="flex items-center gap-1.5 text-brand-400 font-bold mb-1 font-mono text-[10px]">
                  <Sparkles className="w-3 h-3" />
                  Minomeet Context Engine
                </div>
              )}
              <p>{m.text}</p>
              
              {m.citations && (
                <div className="mt-2 pt-1.5 border-t border-white/10 flex flex-wrap gap-1 items-center">
                  <span className="text-[9px] font-mono text-slate-400">Sources:</span>
                  {m.citations.map((c, i) => (
                    <span key={i} className="px-1.5 py-0.2 rounded bg-brand-500/10 text-brand-300 font-mono text-[9px]">
                      {c}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex items-center gap-2 text-slate-400 text-xs font-mono p-2">
            <span className="w-2 h-2 rounded-full bg-brand-400 animate-ping"></span>
            <span>Searching meeting embeddings & formulating grounded takeaway...</span>
          </div>
        )}
      </div>

      {/* Chat Input Bar */}
      <div className="relative flex items-center">
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder="Ask anything about decisions, assignments, deadlines..."
          className="w-full pl-4 pr-12 py-2.5 rounded-xl bg-dark-900 border border-white/10 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 transition-all"
        />
        <button
          onClick={() => handleSend()}
          disabled={!inputValue.trim()}
          className="absolute right-1.5 p-1.5 rounded-lg bg-brand-600 hover:bg-brand-500 disabled:opacity-40 text-white transition-all"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </div>

    </div>
  );
};

