export const siteConfig = {
  appName: 'Minomeet',
  fullName: 'Minomeet AI',
  author: '@shareefmx',
  license: 'MIT',
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || 'https://minomeet.ai').replace(/\/$/, ''),
  basePath: (process.env.NEXT_PUBLIC_BASE_PATH || '').replace(/\/$/, ''),
  repo: {
    owner: 'shareefmx',
    name: 'Minomeet-Desktop-Application',
    url: 'https://github.com/shareefmx/Minomeet-Desktop-Application',
    releasesUrl: 'https://github.com/shareefmx/Minomeet-Desktop-Application/releases',
  },
  tagline: 'Meetings in. Minutes out.',
} as const;

export function withBasePath(path: string): string {
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${siteConfig.basePath}${normalized}`;
}
