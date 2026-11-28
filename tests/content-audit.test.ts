import { describe, expect, test } from 'bun:test';
import fs from 'node:fs';
import path from 'node:path';
import { siteConfig } from '../src/config/site.config';

function getAllSourceFiles(dir: string): string[] {
  const results: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...getAllSourceFiles(full));
    } else if (/\.(ts|tsx|css)$/.test(entry.name)) {
      results.push(full);
    }
  }
  return results;
}

describe('Style and content policy checks', () => {
  test('contains zero purple/violet/indigo Tailwind classes or hex codes in src/', () => {
    const files = getAllSourceFiles(path.join(process.cwd(), 'src'));
    const forbiddenPattern =
      /(bg|text|border|ring|from|to|via)-(purple|violet|indigo|fuchsia)-|#8b5cf6|#7c3aed|#6366f1|#4f46e5|#a855f7/i;

    for (const file of files) {
      const content = fs.readFileSync(file, 'utf8');
      expect(forbiddenPattern.test(content)).toBe(false);
    }
  });

  test('never hard-codes a static version in site.config.ts', () => {
    const cfg = fs.readFileSync(
      path.join(process.cwd(), 'src/config/site.config.ts'),
      'utf8'
    );
    expect(/version\s*:\s*['"]v?\d+\.\d+\.\d+['"]/.test(cfg)).toBe(false);
  });

  test('enforces PRODUCT FACTS boundaries (no invented reviews, ratings, user counts, or enterprise claims)', () => {
    const files = getAllSourceFiles(path.join(process.cwd(), 'src'));
    const combinedSource = files
      .map((f) => fs.readFileSync(f, 'utf8'))
      .join('\n')
      .toLowerCase();

    // Verify no invented social proof, pricing tiers, or unverified claims
    const forbiddenClaims = [
      '4.9/5',
      '5 stars',
      '10,000+ users',
      '100,000+',
      'soc 2',
      'hipaa',
      'gdpr certified',
      'trusted by',
      'fortune 500',
      'meetily',
      'posthog',
      'google analytics',
    ];

    for (const claim of forbiddenClaims) {
      expect(combinedSource.includes(claim)).toBe(false);
    }

    // Verify required product facts and privacy disclosures are present
    expect(siteConfig.features.length).toBe(8);
    expect(siteConfig.faqs.length).toBe(9);
    expect(combinedSource).toContain('parakeet tdt 0.6b v3');
    expect(combinedSource).toContain('qwen 3.5 4b');
    expect(combinedSource).toContain('google calendar');
    expect(combinedSource).toContain('not legal advice');
    expect(combinedSource).toContain('limited use');
    expect(combinedSource).toContain('myaccount.google.com/permissions');
  });
});
