import React from 'react';
import { Mic, Volume2, Cpu, HardDrive, ShieldCheck, ArrowRight, Activity, Zap } from 'lucide-react';

export const AudioPipeline: React.FC = () => {
  return (
    <section className="relative py-20 bg-dark-950 border-b border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="p-8 sm:p-12 rounded-3xl bg-dark-900 border border-white/10 relative overflow-hidden">
          {/* Ambient Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-cyan/10 blur-[120px] rounded-full pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-6 space-y-4 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-cyan/10 border border-brand-cyan/20 text-brand-cyan text-xs font-mono">
                <Activity className="w-3.5 h-3.5" />
                Zero-Cloud Speech Engineering
              </div>
              
              <h2 className="font-display font-bold text-2xl sm:text-4xl text-white">
                How On-Device Whisper & <br />
                <span className="text-gradient">Dual Audio Loopback Work</span>
              </h2>

              <p className="text-sm text-slate-300 leading-relaxed">
                Traditional meeting assistants force you to invite invasive cloud bots like <span className="text-rose-400 font-mono">"Otter Notetaker"</span> or <span className="text-rose-400 font-mono">"Fireflies AI"</span> into sensitive corporate calls.
              </p>

              <p className="text-sm text-slate-300 leading-relaxed">
                Minomeet captures native audio directly from your browser's Web Audio API and hardware microphone, mixing the streams into high-precision 48kHz PCM buffers decoded by on-device Whisper neural weights.
              </p>

              <div className="pt-2 flex flex-wrap gap-4 text-xs font-mono text-slate-300">
                <div className="flex items-center gap-1.5 text-emerald-400">
                  <ShieldCheck className="w-4 h-4" />
                  <span>No Bot Invitations Needed</span>
                </div>
                <div className="flex items-center gap-1.5 text-cyan-400">
                  <Zap className="w-4 h-4" />
                  <span>&lt;300ms Transcription Latency</span>
                </div>
              </div>
            </div>

            {/* Pipeline Flow Diagram */}
            <div className="lg:col-span-6 space-y-3">
              
              <div className="p-4 rounded-xl bg-dark-950 border border-white/5 flex items-center justify-between text-left">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-brand-500/10 text-brand-400">
                    <Mic className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">Dual Audio Capture (Mic + Tab)</div>
                    <div className="text-[11px] text-slate-400">Web Audio API mixes speaker & mic streams</div>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-emerald-400 font-semibold">PCM 48kHz</span>
              </div>

              <div className="flex justify-center">
                <div className="w-0.5 h-4 bg-gradient-to-b from-brand-500 to-cyan-500"></div>
              </div>

              <div className="p-4 rounded-xl bg-dark-950 border border-white/5 flex items-center justify-between text-left">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400">
                    <Cpu className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">On-Device Whisper STT Engine</div>
                    <div className="text-[11px] text-slate-400">Neural speech-to-text decoding on local GPU/CPU</div>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-cyan-400 font-semibold">Zero Lag</span>
              </div>

              <div className="flex justify-center">
                <div className="w-0.5 h-4 bg-gradient-to-b from-cyan-500 to-emerald-500"></div>
              </div>

              <div className="p-4 rounded-xl bg-dark-950 border border-emerald-500/30 flex items-center justify-between text-left shadow-glow-emerald">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-emerald-500/10 text-emerald-400">
                    <HardDrive className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white">Local Persistent Data Store</div>
                    <div className="text-[11px] text-slate-400">Meeting transcripts, embeddings & MOM saved locally</div>
                  </div>
                </div>
                <span className="text-[10px] font-mono text-emerald-400 font-bold">100% Secure</span>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

