import React from 'react';
import { Star, Quote, Sparkles, CheckCircle2 } from 'lucide-react';
import { TestimonialItem } from '../../types';

export const Testimonials: React.FC = () => {
  const testimonials: TestimonialItem[] = [
    {
      name: "Marcus Aurelius Thorne",
      role: "VP of Engineering",
      company: "Stealth FinTech",
      avatar: "MT",
      content: "In financial services, we cannot allow meeting bots to store our confidential M&A or architecture calls in cloud silos. Minomeet + Ollama lets our 100+ engineers synthesize 100% private Minutes of Meeting right on their MacBooks.",
      highlight: "100% On-Device Privacy",
      stars: 5
    },
    {
      name: "Dr. Aris Thorne",
      role: "AI Research Lead",
      company: "Distributed Systems Lab",
      avatar: "AT",
      content: "The dual-channel loopback is flawless. It captures both my local mic and the Zoom audio stream with zero audio lag. The structured Action Matrix with assignees and due dates saves our lab hours every week.",
      highlight: "Dual Audio & Action Matrices",
      stars: 5
    },
    {
      name: "Siddharth Nair",
      role: "Staff Product Manager",
      company: "NextGen SaaS",
      avatar: "SN",
      content: "The 1-click follow-up email drafts are pure magic. Immediately after a 1-hour customer call, I toggle to 'Concise' tone, hit Copy, and send an executive recap to the client in under 10 seconds.",
      highlight: "1-Click Follow-Up Emails",
      stars: 5
    }
  ];

  return (
    <section className="relative py-24 bg-dark-900 border-b border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-300 text-xs font-mono mb-4">
            <Quote className="w-3.5 h-3.5 text-brand-400" />
            Community & Industry Adoption
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight mb-4">
            Loved by Developers, <br />
            <span className="text-gradient">Trusted by Privacy-First Teams</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Discover why engineering leaders and product teams are replacing bloated cloud meeting subscriptions with Minomeet.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="p-6 rounded-2xl bg-dark-950/80 border border-white/10 hover:border-brand-500/30 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(t.stars)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                    ))}
                  </div>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-brand-500/10 text-brand-300 border border-brand-500/20">
                    {t.highlight}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6 italic">
                  "{t.content}"
                </p>
              </div>

              <div className="pt-4 border-t border-white/5 flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-600 to-brand-cyan flex items-center justify-center font-display font-bold text-sm text-white shadow-md">
                  {t.avatar}
                </div>
                <div>
                  <div className="font-display font-semibold text-sm text-white">{t.name}</div>
                  <div className="text-[11px] text-slate-400">{t.role} • {t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

