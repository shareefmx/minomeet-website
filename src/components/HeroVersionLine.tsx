'use client';

import { useEffect, useState } from 'react';
import { siteConfig } from '@/config/site.config';
import {
  fetchLatestRelease,
  RELEASE_CACHE_KEY,
  RELEASE_CACHE_TTL_MS,
  type ReleasePickResult,
} from '@/lib/releases';

interface HeroVersionLineProps {
  initialVersion: string | null;
}

export function HeroVersionLine({ initialVersion }: HeroVersionLineProps) {
  const [version, setVersion] = useState<string | null>(initialVersion);

  useEffect(() => {
    let cancelled = false;

    const load = async () => {
      try {
        const raw = window.localStorage.getItem(RELEASE_CACHE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as {
            fetchedAt: number;
            data: ReleasePickResult;
          };
          if (
            parsed &&
            typeof parsed.fetchedAt === 'number' &&
            Date.now() - parsed.fetchedAt < RELEASE_CACHE_TTL_MS &&
            parsed.data?.version
          ) {
            if (!cancelled) setVersion(parsed.data.version);
            return;
          }
        }
      } catch {
        // Ignore storage errors
      }

      const fresh = await fetchLatestRelease();
      if (!cancelled && fresh.status !== 'fallback' && fresh.version) {
        setVersion(fresh.version);
      }
    };

    void load();
    return () => {
      cancelled = true;
    };
  }, []);

  const normalizedVersion = version
    ? version.startsWith('v')
      ? version
      : `v${version}`
    : null;

  return (
    <p className="mt-4 text-sm font-medium text-gray-600">
      Free, {siteConfig.license} licensed.{' '}
      {normalizedVersion ? `${normalizedVersion}. ` : ''}macOS (Apple Silicon).
    </p>
  );
}
