import { describe, expect, test } from 'bun:test';
import { detectClientOS } from '../src/lib/releases';

describe('detectClientOS', () => {
  test('detects macOS from desktop user agent and platform', () => {
    expect(
      detectClientOS(
        'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36',
        'MacIntel'
      )
    ).toBe('macos');
  });

  test('detects Windows from desktop user agent and platform', () => {
    expect(
      detectClientOS(
        'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        'Win32'
      )
    ).toBe('windows');
  });

  test('detects Linux from desktop user agent and platform', () => {
    expect(
      detectClientOS(
        'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36',
        'Linux x86_64'
      )
    ).toBe('linux');
  });

  test('returns unknown for mobile devices or empty strings', () => {
    expect(
      detectClientOS(
        'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15',
        'iPhone'
      )
    ).toBe('unknown');
    expect(
      detectClientOS(
        'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36',
        'Linux armv8l'
      )
    ).toBe('unknown');
    expect(detectClientOS('', '')).toBe('unknown');
  });
});
