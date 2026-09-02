import React from 'react';
import { Check, X, ShieldCheck, Sparkles, Zap, Lock, DollarSign } from 'lucide-react';

export const ComparisonTable: React.FC = () => {
  const comparisonItems = [
    {
      feature: "100% On-Device / Zero Cloud Audio Uploads",
      minomeet: true,
      otter: false,
      fireflies: false,
      granola: false,
      fathom: false,
      highlight: true
    },
    {
      feature: "Local Ollama LLM Inference (Offline AI)",
      minomeet: true,
      otter: false,
      fireflies: false,
      granola: false,
      fathom: false,
      highlight: true
    },
    {
      feature: "No Awkward Bot In Meeting Room",
      minomeet: true,
      otter: false,
      fireflies: false,
      granola: true,
      fathom: false,
      highlight: false
    },
    {
      feature: "Multi-Model Choice (Claude 3.7, GPT-4o, Gemini 2.5, Groq)",
      minomeet: true,
      otter: false,
      fireflies: false,
      granola: false,
      fathom: false,
      highlight: false
    },
    {
      feature: "Interactive Single-Key Terminal CLI ('minomeet' + 'o')",
      minomeet: true,
      otter: false,
      fireflies: false,
      granola: false,
      fathom: false,
      highlight: false
    },
    {
      feature: "Self-Hosted Docker Deployment with Persistent Volumes",
      minomeet: true,
      otter: false,
      fireflies: false,
      granola: false,
      fathom: false,
      highlight: false
    },
    {
      feature: "100% Free & Open-Source (MIT License)",
      minomeet: true,
      otter: false,
      fireflies: false,
      granola: false,
      fathom: false,
      highlight: true
    },
  ];

  return (
    <section id="comparison" className="relative py-24 bg-dark-950 border-b border-white/10 overflow-hidden">
      
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-500/10 blur-[130px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-mono mb-4">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            Competitive & Privacy Benchmark
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight mb-4">
            Why Minomeet Stands Apart <br />
            <span className="text-gradient">From Cloud Meeting Assistants</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            See how Minomeet compares against proprietary cloud meeting platforms that charge monthly fees and store your conversations on remote servers.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="rounded-2xl bg-dark-900 border border-white/10 shadow-2xl overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/10 bg-dark-850">
                <th className="p-4 sm:p-5 text-xs sm:text-sm font-semibold text-slate-300 min-w-[240px]">
                  Feature / Privacy Dimension
                </th>
                <th className="p-4 sm:p-5 text-xs sm:text-sm font-bold text-white bg-brand-600/20 border-x border-brand-500/30 text-center min-w-[150px]">
                  <div className="flex items-center justify-center gap-1.5 text-brand-300">
                    <Zap className="w-4 h-4 fill-brand-400" />
                    <span>Minomeet AI</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-400 block mt-0.5">100% Open Source</span>
                </th>
                <th className="p-4 sm:p-5 text-xs sm:text-sm font-medium text-slate-400 text-center min-w-[100px]">Otter.ai</th>
                <th className="p-4 sm:p-5 text-xs sm:text-sm font-medium text-slate-400 text-center min-w-[100px]">Fireflies.ai</th>
                <th className="p-4 sm:p-5 text-xs sm:text-sm font-medium text-slate-400 text-center min-w-[100px]">Granola</th>
                <th className="p-4 sm:p-5 text-xs sm:text-sm font-medium text-slate-400 text-center min-w-[100px]">Fathom</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-xs sm:text-sm">
              {comparisonItems.map((item, idx) => (
                <tr key={idx} className={item.highlight ? 'bg-white/[0.02]' : ''}>
                  <td className="p-4 sm:p-5 font-medium text-slate-200 flex items-center gap-2">
                    {item.highlight && <Sparkles className="w-3.5 h-3.5 text-brand-400 flex-shrink-0" />}
                    <span>{item.feature}</span>
                  </td>
                  
                  {/* Minomeet Column */}
                  <td className="p-4 sm:p-5 bg-brand-600/10 border-x border-brand-500/20 text-center">
                    <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500/20 text-emerald-400">
                      <Check className="w-4 h-4" />
                    </div>
                  </td>

                  {/* Otter */}
                  <td className="p-4 sm:p-5 text-center">
                    {item.otter ? (
                      <Check className="w-4 h-4 text-emerald-400 mx-auto" />
                    ) : (
                      <X className="w-4 h-4 text-slate-600 mx-auto" />
                    )}
                  </td>

                  {/* Fireflies */}
                  <td className="p-4 sm:p-5 text-center">
                    {item.fireflies ? (
                      <Check className="w-4 h-4 text-emerald-400 mx-auto" />
                    ) : (
                      <X className="w-4 h-4 text-slate-600 mx-auto" />
                    )}
                  </td>

                  {/* Granola */}
                  <td className="p-4 sm:p-5 text-center">
                    {item.granola ? (
                      <Check className="w-4 h-4 text-emerald-400 mx-auto" />
                    ) : (
                      <X className="w-4 h-4 text-slate-600 mx-auto" />
                    )}
                  </td>

                  {/* Fathom */}
                  <td className="p-4 sm:p-5 text-center">
                    {item.fathom ? (
                      <Check className="w-4 h-4 text-emerald-400 mx-auto" />
                    ) : (
                      <X className="w-4 h-4 text-slate-600 mx-auto" />
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </section>
  );
};
