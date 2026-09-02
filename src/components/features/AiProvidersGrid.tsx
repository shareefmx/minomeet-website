import React, { useState } from 'react';
import { Cpu, ShieldCheck, Zap, Sparkles, CheckCircle2, ArrowRight, ExternalLink } from 'lucide-react';
import { supportedAIModels } from '../../data/aiModels';

export const AiProvidersGrid: React.FC = () => {
  const [selectedProvider, setSelectedProvider] = useState<string>('All');

  const providers = ['All', 'Ollama', 'Anthropic', 'OpenAI', 'Google', 'Groq', 'Custom'];

  const filteredModels = selectedProvider === 'All'
    ? supportedAIModels
    : supportedAIModels.filter(m => m.provider === selectedProvider);

  return (
    <section id="ai-engines" className="relative py-24 bg-dark-900 border-t border-b border-white/10 overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-brand-500/10 blur-[130px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-xs font-mono mb-4">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            Dynamic Multi-Model Orchestration
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight mb-4">
            Choose Your AI Brain: <br />
            <span className="text-gradient">Local Offline or Frontier Cloud</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Switch effortlessly between 100% offline local inference (zero data egress) and frontier cloud models with automatic JSON schema validation.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {providers.map((p) => (
            <button
              key={p}
              onClick={() => setSelectedProvider(p)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                selectedProvider === p
                  ? 'bg-brand-600 text-white shadow-md shadow-brand-500/25'
                  : 'bg-dark-950 text-slate-400 hover:text-white border border-white/5 hover:border-white/15'
              }`}
            >
              {p}
            </button>
          ))}
        </div>

        {/* AI Models Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredModels.map((model) => (
            <div
              key={model.id}
              className="p-6 rounded-2xl bg-dark-950/80 border border-white/10 hover:border-brand-500/40 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider ${
                    model.provider === 'Ollama' 
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' 
                      : 'bg-brand-500/20 text-brand-300 border border-brand-500/30'
                  }`}>
                    {model.provider}
                  </span>
                  <span className="text-xs font-mono text-slate-400">{model.speed}</span>
                </div>

                <h3 className="font-display font-bold text-lg text-white group-hover:text-brand-300 transition-colors mb-2">
                  {model.name}
                </h3>

                <p className="text-xs text-slate-400 leading-relaxed mb-6">
                  {model.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">Privacy Mode:</span>
                  <span className="font-mono text-emerald-400 font-semibold flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    {model.privacy}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">Context Window:</span>
                  <span className="font-mono text-slate-300">{model.contextWindow}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

