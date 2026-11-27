import { describe, expect, test } from 'bun:test';
import fs from 'node:fs';
import path from 'node:path';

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
});
