import React from 'react';
import { Check, X, ShieldCheck, Sparkles, Zap, Lock } from 'lucide-react';

export const ComparisonTable: React.FC = () => {
  const comparisonItems = [
    {
      feature: "100% On-Device Audio (Zero Cloud Uploads)",
      minomeet: true,
      otter: false,
      fireflies: false,
      granola: false,
      fathom: false,
      highlight: true
    },
    {
      feature: "Local Offline Ollama LLM Inference",
      minomeet: true,
      otter: false,
      fireflies: false,
      granola: false,
      fathom: false,
      highlight: true
    },
    {
      feature: "Zero Bot Accounts in Meeting Room",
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
      feature: "Self-Hosted Docker Deployment with Persistent Storage",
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
    <section id="comparison" className="py-24 bg-[#FAFAFB] border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-zinc-400 block mb-2">
            Competitive Benchmark
          </span>
          <h2 className="font-display font-bold text-3xl sm:text-4xl text-zinc-900 tracking-tight mb-3">
            Minomeet vs. Cloud Notetakers
          </h2>
          <p className="text-sm text-zinc-600">
            Compare Minomeet's on-device privacy against proprietary cloud assistants that store your recordings on remote servers.
          </p>
        </div>

        {/* Comparison Table */}
        <div className="rounded-2xl bg-white border border-zinc-200 shadow-lifted overflow-x-auto text-left">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-zinc-200 bg-zinc-50/70">
                <th className="p-4 sm:p-5 text-xs sm:text-sm font-semibold text-zinc-700 min-w-[240px]">
                  Feature / Privacy Dimension
                </th>
                <th className="p-4 sm:p-5 text-xs sm:text-sm font-bold text-zinc-900 bg-indigo-50/70 border-x border-indigo-200 text-center min-w-[150px]">
                  <div className="flex items-center justify-center gap-1.5 text-indigo-700">
                    <Zap className="w-4 h-4 fill-indigo-600" />
                    <span>Minomeet AI</span>
                  </div>
                  <span className="text-[10px] font-mono text-emerald-700 block mt-0.5">100% Open Source</span>
                </th>
                <th className="p-4 sm:p-5 text-xs sm:text-sm font-medium text-zinc-500 text-center min-w-[100px]">Otter.ai</th>
                <th className="p-4 sm:p-5 text-xs sm:text-sm font-medium text-zinc-500 text-center min-w-[100px]">Fireflies.ai</th>
                <th className="p-4 sm:p-5 text-xs sm:text-sm font-medium text-zinc-500 text-center min-w-[100px]">Granola</th>
                <th className="p-4 sm:p-5 text-xs sm:text-sm font-medium text-zinc-500 text-center min-w-[100px]">Fathom</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100 text-xs sm:text-sm">
              {comparisonItems.map((item, idx) => (
                <tr key={idx} className={item.highlight ? 'bg-zinc-50/40' : ''}>
                  <td className="p-4 sm:p-5 font-medium text-zinc-800 flex items-center gap-2">
                    {item.highlight && <Sparkles className="w-3.5 h-3.5 text-indigo-600 flex-shrink-0" />}
                    <span>{item.feature}</span>
                  </td>
                  
                  {/* Minomeet Column */}
                  <td className="p-4 sm:p-5 bg-indigo-50/40 border-x border-indigo-100 text-center">
                    <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-100 text-emerald-700">
                      <Check className="w-4 h-4" />
                    </div>
                  </td>

                  {/* Competitors */}
                  <td className="p-4 sm:p-5 text-center">
                    {item.otter ? <Check className="w-4 h-4 text-emerald-600 mx-auto" /> : <X className="w-4 h-4 text-zinc-300 mx-auto" />}
                  </td>
                  <td className="p-4 sm:p-5 text-center">
                    {item.fireflies ? <Check className="w-4 h-4 text-emerald-600 mx-auto" /> : <X className="w-4 h-4 text-zinc-300 mx-auto" />}
                  </td>
                  <td className="p-4 sm:p-5 text-center">
                    {item.granola ? <Check className="w-4 h-4 text-emerald-600 mx-auto" /> : <X className="w-4 h-4 text-zinc-300 mx-auto" />}
                  </td>
                  <td className="p-4 sm:p-5 text-center">
                    {item.fathom ? <Check className="w-4 h-4 text-emerald-600 mx-auto" /> : <X className="w-4 h-4 text-zinc-300 mx-auto" />}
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
