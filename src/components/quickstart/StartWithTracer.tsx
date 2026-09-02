import React, { useState } from 'react';
import { Terminal, Copy, Check, Boxes, Code, Sparkles, ArrowRight } from 'lucide-react';

export const StartWithTracer: React.FC = () => {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const steps = [
    {
      step: "1 · install",
      title: "Clone & register global CLI command",
      command: "git clone https://github.com/shareefmx/minomeet.git\ncd minomeet\nnpm install\npip install -r requirements.txt\nnpm link",
      description: "Registers the global `minomeet` command on your system with zero global side-effects."
    },
    {
      step: "2 · record & synthesize",
      title: "Launch from any folder",
      command: "minomeet",
      description: "Spins up the on-device transcription worker and local backend on port 5001."
    },
    {
      step: "3 · open studio",
      title: "Press 'o' to open browser window",
      command: "# In your terminal, simply press key: 'o'",
      description: "Instantly launches http://localhost:5173 with dual audio capture and real-time MOM generation."
    }
  ];

  const handleCopy = (cmd: string, idx: number) => {
    navigator.clipboard.writeText(cmd);
    setCopiedIndex(idx);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <section id="quickstart" className="py-24 bg-[#FAFAFB] border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-400 block mb-2">
            Developer Setup
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-zinc-900 tracking-tight mb-3">
            Start with the CLI
          </h2>
          <p className="text-sm text-zinc-600">
            Open-source under MIT license. Nothing to sign up for, no cloud accounts required.
          </p>
        </div>

        {/* 3 Steps Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {steps.map((s, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-white border border-zinc-200 shadow-soft hover:shadow-lifted transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono font-bold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-md border border-indigo-200">
                    {s.step}
                  </span>
                  <button
                    onClick={() => handleCopy(s.command, idx)}
                    className="flex items-center gap-1 text-[11px] font-mono text-zinc-500 hover:text-zinc-900"
                  >
                    {copiedIndex === idx ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span className="text-emerald-700 font-semibold">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <h3 className="font-display font-bold text-base text-zinc-900 mb-2">
                  {s.title}
                </h3>

                <p className="text-xs text-zinc-500 leading-relaxed mb-4">
                  {s.description}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-[#0E0E10] border border-zinc-800 text-zinc-200 font-mono text-xs overflow-x-auto whitespace-pre leading-relaxed">
                {s.command}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
