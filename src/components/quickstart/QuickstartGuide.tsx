import React, { useState } from 'react';
import { Terminal, Boxes, Code, Copy, Check, Sparkles, ExternalLink } from 'lucide-react';

export const QuickstartGuide: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'cli' | 'docker' | 'developer'>('cli');
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const snippets = {
    cli: `# 1. Clone the repository
git clone https://github.com/shareefmx/minomeet.git
cd minomeet

# 2. Install dependencies & Python Whisper requirements
npm install
pip install -r requirements.txt

# 3. Link global CLI (Run once)
npm link

# 4. Launch casually anytime from any directory:
minomeet
# (Press 'o' to open the app in your browser)`,

    docker: `# 1. Clone the repository
git clone https://github.com/shareefmx/minomeet.git
cd minomeet

# 2. Start container with persistent volumes in background
docker compose up -d

# 3. Open your browser at:
# 👉 http://localhost:5001

# View live container logs:
docker compose logs -f`,

    developer: `# 1. Setup Backend Server (Port 5001)
cd server
npm install
npm run dev

# 2. Setup Web Client (Port 5173) in separate terminal:
cd ../client
npm install
npm run dev`
  };

  const handleCopy = (tab: 'cli' | 'docker' | 'developer') => {
    navigator.clipboard.writeText(snippets[tab]);
    setCopiedCode(tab);
    setTimeout(() => setCopiedCode(null), 2000);
  };

  return (
    <section id="quickstart" className="relative py-24 bg-dark-950 border-b border-white/10 overflow-hidden">
      
      {/* Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-cyan/10 blur-[130px] rounded-full pointer-events-none -z-10" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-500/10 border border-brand-500/20 text-brand-300 text-xs font-mono mb-4">
            <Terminal className="w-3.5 h-3.5 text-brand-400" />
            Developer Ready
          </div>
          <h2 className="font-display font-bold text-3xl sm:text-5xl text-white tracking-tight mb-4">
            Up and Running <br />
            <span className="text-gradient">in Under 2 Minutes</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Choose your preferred deployment method. Minomeet is open-source under the MIT license and runs anywhere.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center justify-center gap-2 mb-6">
          <button
            onClick={() => setActiveTab('cli')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'cli'
                ? 'bg-brand-600 text-white shadow-md'
                : 'bg-dark-900 text-slate-400 hover:text-white border border-white/5'
            }`}
          >
            <Terminal className="w-3.5 h-3.5" />
            <span>Global Terminal CLI (Recommended)</span>
          </button>

          <button
            onClick={() => setActiveTab('docker')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'docker'
                ? 'bg-brand-600 text-white shadow-md'
                : 'bg-dark-900 text-slate-400 hover:text-white border border-white/5'
            }`}
          >
            <Boxes className="w-3.5 h-3.5" />
            <span>Docker Compose</span>
          </button>

          <button
            onClick={() => setActiveTab('developer')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
              activeTab === 'developer'
                ? 'bg-brand-600 text-white shadow-md'
                : 'bg-dark-900 text-slate-400 hover:text-white border border-white/5'
            }`}
          >
            <Code className="w-3.5 h-3.5" />
            <span>Manual Dev Setup</span>
          </button>
        </div>

        {/* Terminal Code Box */}
        <div className="rounded-2xl bg-dark-900 border border-white/10 shadow-2xl overflow-hidden text-left">
          
          <div className="flex items-center justify-between px-4 py-3 bg-dark-850 border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
              <span className="text-xs font-mono text-slate-400 ml-2">
                {activeTab === 'cli' && 'minomeet-setup.sh'}
                {activeTab === 'docker' && 'docker-compose.yml'}
                {activeTab === 'developer' && 'dev-environment.sh'}
              </span>
            </div>

            <button
              onClick={() => handleCopy(activeTab)}
              className="flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-mono text-slate-300 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all"
            >
              {copiedCode === activeTab ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  <span className="text-emerald-300">Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-400" />
                  <span>Copy Snippet</span>
                </>
              )}
            </button>
          </div>

          <div className="p-6 font-mono text-xs sm:text-sm text-slate-200 bg-dark-950 overflow-x-auto whitespace-pre leading-relaxed">
            {snippets[activeTab]}
          </div>

        </div>

      </div>
    </section>
  );
};

