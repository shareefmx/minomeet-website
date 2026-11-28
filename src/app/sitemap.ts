import type { MetadataRoute } from 'next';
import { canonicalUrl } from '@/config/site.config';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const routes = ['/', '/download/', '/changelog/', '/privacy/', '/terms/'];

  return routes.map((route, idx) => ({
    url: canonicalUrl(route),
    lastModified: now,
    changeFrequency: route === '/changelog/' ? 'daily' : 'weekly',
    priority: idx === 0 ? 1.0 : 0.8,
  }));
}
