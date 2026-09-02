import React, { useState, useEffect } from 'react';
import { 
  Zap, 
  Play, 
  Terminal, 
  Menu, 
  X,
  Star,
  ExternalLink,
  ChevronRight,
  ShieldCheck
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
    { label: 'Interactive Graph', href: '#interactive-graph' },
    { label: 'How It Works', href: '#two-brains' },
    { label: 'Studio Demo', href: '#studio-workspace' },
    { label: 'Architecture', href: '#architecture' },
    { label: 'Comparison', href: '#comparison' },
    { label: 'Quickstart', href: '#quickstart' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
      scrolled 
        ? 'bg-white/90 backdrop-blur-md border-b border-zinc-200/80 shadow-soft py-2.5' 
        : 'bg-paper/80 backdrop-blur-sm border-b border-zinc-200/60 py-3.5'
    }`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Brand Logo - GraphSight exact style */}
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-zinc-900 text-white shadow-cyber group-hover:bg-indigo-600 transition-colors">
              <Zap className="w-4 h-4 fill-white" />
            </div>
            
            <div className="flex items-center gap-2">
              <span className="font-display font-bold text-lg tracking-tight text-zinc-900">
                Minomeet
              </span>
              <span className="text-zinc-400 font-normal">·</span>
              <span className="text-xs font-mono font-medium px-2 py-0.5 rounded-md bg-zinc-100 border border-zinc-200 text-zinc-700">
                Studio
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="px-3 py-1.5 text-xs font-medium text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100/70 rounded-md transition-all"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Action CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            {/* Video Walkthrough */}
            <button
              onClick={onOpenVideo}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-700 hover:text-zinc-900 hover:bg-zinc-100 transition-all"
            >
              <Play className="w-3.5 h-3.5 text-indigo-600 fill-indigo-600" />
              <span>Video (3m 30s)</span>
            </button>

            {/* GitHub Stars Link */}
            <a
              href="https://github.com/shareefmx/minomeet"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-zinc-800 bg-white hover:bg-zinc-50 border border-zinc-200/90 shadow-soft transition-all"
            >
              <GithubIcon className="w-3.5 h-3.5 text-zinc-700" />
              <span>GitHub</span>
              <span className="px-1.5 py-0.2 rounded bg-amber-50 text-amber-700 border border-amber-200 font-mono text-[10px] font-semibold">
                ★ Star
              </span>
            </a>

            {/* Launch App / Quickstart CTA - GraphSight exact black button */}
            <button
              onClick={onOpenQuickstart}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white bg-zinc-900 hover:bg-black shadow-cyber transition-all transform active:scale-95"
            >
              <span>Get Started</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href="https://github.com/shareefmx/minomeet"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg bg-white border border-zinc-200 text-zinc-700"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-white border border-zinc-200 text-zinc-700"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-zinc-200 px-4 pt-3 pb-6 mt-2 shadow-lifted">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2 text-sm font-medium text-zinc-700 hover:text-zinc-900 hover:bg-zinc-50 rounded-lg"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-zinc-100 flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenVideo();
                }}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg text-xs font-semibold text-zinc-800 bg-zinc-50 border border-zinc-200"
              >
                <Play className="w-3.5 h-3.5 text-indigo-600 fill-indigo-600" />
                Watch Video Walkthrough
              </button>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenQuickstart();
                }}
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg text-xs font-semibold text-white bg-zinc-900"
              >
                <Terminal className="w-3.5 h-3.5" />
                Install via CLI
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
