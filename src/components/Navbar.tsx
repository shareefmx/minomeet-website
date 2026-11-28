'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Download, Github, Menu, X } from 'lucide-react';
import { siteConfig, withBasePath } from '@/config/site.config';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const firstMobileLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen]);

  useEffect(() => {
    if (mobileOpen) {
      firstMobileLinkRef.current?.focus();
    }
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-surface-border/90 bg-white/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-xl py-1 pr-2 text-ink-primary transition-opacity hover:opacity-85"
        >
          <Image
            src={withBasePath('/images/logo-128.webp')}
            alt={`${siteConfig.appName} logo`}
            width={32}
            height={32}
            priority
            className="h-8 w-8 rounded-lg"
          />
          <span className="text-base font-bold tracking-tight text-ink-primary">
            {siteConfig.fullName}
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {siteConfig.navLinks.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-surface-muted hover:text-ink-primary"
            >
              {item.label}
            </Link>
          ))}
          <a
            href={siteConfig.socialLinks.githubRepo}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-surface-muted hover:text-ink-primary"
          >
            <Github className="h-4 w-4" aria-hidden="true" />
            <span>GitHub</span>
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/download"
            className="btn-brand hidden items-center gap-2 whitespace-nowrap rounded-xl px-4 py-2 text-sm font-semibold sm:inline-flex"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download for Mac</span>
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-surface-border bg-white text-ink-primary transition-colors hover:bg-surface-subtle lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-surface-border bg-white px-4 pb-5 pt-3 shadow-soft lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {siteConfig.navLinks.map((item, idx) => (
              <Link
                key={item.href}
                ref={idx === 0 ? firstMobileLinkRef : undefined}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-ink-primary transition-colors hover:bg-surface-muted"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={siteConfig.socialLinks.githubRepo}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-medium text-ink-primary transition-colors hover:bg-surface-muted"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
              <span>GitHub</span>
            </a>
            <Link
              href="/download"
              onClick={() => setMobileOpen(false)}
              className="btn-brand mt-2 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download for Mac</span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
