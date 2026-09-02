import React, { useState, useEffect } from 'react';
import { 
  Zap, 
  Play, 
  Terminal, 
  Menu, 
  X,
  Star
} from 'lucide-react';
import { GithubIcon } from '../common/Icons';

interface NavbarProps {
  onOpenVideo: () => void;
  onOpenQuickstart: () => void;
  onOpenStarModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenVideo, onOpenQuickstart, onOpenStarModal }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Video Analysis', href: '#video-studio' },
    { label: 'Live Simulator', href: '#live-simulator' },
    { label: 'Features', href: '#features' },
    { label: 'AI Engines', href: '#ai-engines' },
    { label: 'Architecture', href: '#architecture' },
    { label: 'Comparison', href: '#comparison' },
    { label: 'Quickstart', href: '#quickstart' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-dark-950/80 backdrop-blur-xl border-b border-white/10 shadow-2xl shadow-black/50 py-3' 
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo */}
          <a href="#" className="flex items-center gap-3 group">
            <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-brand-500 via-indigo-600 to-brand-cyan p-[1px] shadow-lg shadow-brand-500/25 group-hover:shadow-brand-500/40 transition-all">
              <div className="w-full h-full bg-dark-900 rounded-[11px] flex items-center justify-center">
                <Zap className="w-5 h-5 text-brand-400 fill-brand-400/20 group-hover:scale-110 transition-transform" />
              </div>
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
              </span>
            </div>
            
            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-xl tracking-tight text-white group-hover:text-brand-300 transition-colors">
                  Minomeet<span className="text-brand-400">.ai</span>
                </span>
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono font-medium bg-brand-500/10 text-brand-300 border border-brand-500/20">
                  v1.2.0
                </span>
              </div>
              <span className="text-[11px] text-slate-400 hidden sm:inline">Autonomous Meeting Intelligence</span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1 bg-dark-900/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/5 shadow-inner-glow">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3 py-1 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/5 rounded-full transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            {/* GitHub Stars CTA */}
            <a
              href="https://github.com/shareefmx/minomeet"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg text-xs font-medium text-slate-200 bg-dark-850 hover:bg-dark-800 border border-white/10 hover:border-brand-500/40 transition-all shadow-sm group"
            >
              <GithubIcon className="w-4 h-4 text-slate-300 group-hover:text-white" />
              <span>Star on GitHub</span>
              <span className="flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-brand-500/10 text-brand-300 border border-brand-500/20 font-mono text-[10px]">
                <Star className="w-2.5 h-2.5 fill-brand-400 text-brand-400" />
                ★ Star
              </span>
            </a>

            {/* Video Walkthrough CTA */}
            <button
              onClick={onOpenVideo}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-300 hover:text-white bg-dark-850/80 hover:bg-dark-800 border border-white/5 transition-all"
            >
              <Play className="w-3.5 h-3.5 text-brand-400 fill-brand-400" />
              <span>Watch Video</span>
            </button>

            {/* Launch App / Quickstart CTA */}
            <button
              onClick={onOpenQuickstart}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-brand-600 via-indigo-600 to-brand-cyan hover:from-brand-500 hover:to-cyan-400 shadow-md shadow-brand-600/30 hover:shadow-brand-500/50 transition-all transform hover:-translate-y-0.5"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Get Minomeet</span>
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href="https://github.com/shareefmx/minomeet"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-dark-850 border border-white/10 text-slate-300"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-dark-850 border border-white/10 text-slate-300 hover:text-white"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-dark-900/95 backdrop-blur-2xl border-b border-white/10 px-4 pt-3 pb-6 mt-2">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 rounded-lg"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-white/10 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenVideo();
                }}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg text-xs font-semibold text-slate-200 bg-dark-850 border border-white/10"
              >
                <Play className="w-3.5 h-3.5 text-brand-400 fill-brand-400" />
                Watch YouTube Walkthrough
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuickstart();
                }}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg text-xs font-semibold text-white bg-gradient-to-r from-brand-600 to-brand-cyan"
              >
                <Terminal className="w-3.5 h-3.5" />
                Get Minomeet Quickstart
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
