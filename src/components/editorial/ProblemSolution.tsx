import React from 'react';
import { ShieldAlert, ShieldCheck, XCircle, CheckCircle2, Lock, ArrowRight, Eye, Database } from 'lucide-react';

export const ProblemSolution: React.FC = () => {
  return (
    <section className="py-20 bg-white border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-400 block mb-2">
            Why We Built Minomeet
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-zinc-900 tracking-tight">
            The Problem with Cloud Notetakers <br />
            <span className="text-zinc-500">vs. On-Device Intelligence</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          
          {/* The Problem Card */}
          <div className="p-8 rounded-2xl bg-[#FAFAFB] border border-red-200/80 shadow-soft text-left relative overflow-hidden">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-xl bg-red-100 text-red-700">
                <ShieldAlert className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono font-bold text-red-700 uppercase tracking-wider">The Problem</span>
                <h3 className="font-display font-bold text-xl text-zinc-900">
                  Cloud Bots That Invade & Leak Data
                </h3>
              </div>
            </div>

            <p className="text-sm text-zinc-600 leading-relaxed mb-6">
              Legacy assistants (like Otter or Fireflies) send uninvited bot accounts into your confidential strategy calls, store sensitive corporate recordings on remote cloud servers, and charge recurring monthly subscriptions.
            </p>

            <div className="space-y-3 pt-4 border-t border-red-100 font-mono text-xs text-zinc-700">
              <div className="flex items-center gap-2 text-red-700">
                <XCircle className="w-4 h-4 flex-shrink-0" />
                <span>Invasive bot accounts in confidential meetings</span>
              </div>
              <div className="flex items-center gap-2 text-red-700">
                <XCircle className="w-4 h-4 flex-shrink-0" />
                <span>Audio recordings stored in third-party cloud databases</span>
              </div>
              <div className="flex items-center gap-2 text-red-700">
                <XCircle className="w-4 h-4 flex-shrink-0" />
                <span>Zero offline functionality or custom LLM choice</span>
              </div>
            </div>
          </div>

          {/* The Solution Card */}
          <div className="p-8 rounded-2xl bg-white border border-emerald-300 shadow-cyber-emerald text-left relative overflow-hidden">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-xl bg-emerald-100 text-emerald-800">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono font-bold text-emerald-800 uppercase tracking-wider">The Solution</span>
                <h3 className="font-display font-bold text-xl text-zinc-900">
                  An AI That Stays Local & Shows Its Work
                </h3>
              </div>
            </div>

            <p className="text-sm text-zinc-600 leading-relaxed mb-6">
              Minomeet runs natively on your machine. It captures dual-channel audio directly from the browser loopback and hardware mic, decodes speech with on-device Whisper, and generates verifiable, transparent Minutes of Meeting.
            </p>

            <div className="space-y-3 pt-4 border-t border-emerald-100 font-mono text-xs text-zinc-800">
              <div className="flex items-center gap-2 text-emerald-700 font-medium">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-emerald-600" />
                <span>100% on-device Whisper STT (zero cloud audio egress)</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-700 font-medium">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-emerald-600" />
                <span>Multi-model choice: Ollama offline or Claude 3.7 / GPT-4o</span>
              </div>
              <div className="flex items-center gap-2 text-emerald-700 font-medium">
                <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-emerald-600" />
                <span>Free, open source (MIT license) with instant CLI launch</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
