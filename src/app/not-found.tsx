import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center justify-center bg-hero-glow px-4 py-24">
      <div className="max-w-md text-center">
        <span className="rounded-full border border-surface-border bg-white px-3 py-1 font-mono text-xs font-semibold text-brand-700">
          404
        </span>
        <h1 className="mt-4 text-3xl font-bold tracking-tight text-ink-primary">
          Page not found
        </h1>
        <p className="mt-3 text-sm text-ink-secondary">
          Minomeet is launching soon. Return to the home page.
        </p>
        <div className="mt-6">
          <Link
            href="/"
            className="btn-brand inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
