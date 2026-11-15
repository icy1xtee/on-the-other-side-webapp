import { describe, expect, it } from 'vitest';
import { detectPlatform } from './platform';

describe('detectPlatform', () => {
  it('knows the desktop systems', () => {
    expect(detectPlatform({ platform: 'Win32', userAgent: 'Mozilla/5.0 (Windows NT 10.0)' })).toBe(
      'windows',
    );
    expect(detectPlatform({ platform: 'MacIntel', userAgent: 'Mozilla/5.0 (Macintosh)' })).toBe(
      'mac',
    );
    expect(
      detectPlatform({ platform: 'Linux x86_64', userAgent: 'Mozilla/5.0 (X11; Linux)' }),
    ).toBe('linux');
  });

  it('prefers the user-agent client hint over the legacy platform', () => {
    expect(detectPlatform({ platform: 'Win32', userAgentData: { platform: 'macOS' } })).toBe('mac');
  });

  it('sends phones, tablets and the unknown to the browser build', () => {
    expect(
      detectPlatform({ userAgent: 'Mozilla/5.0 (Linux; Android 14)', platform: 'Linux' }),
    ).toBe('web');
    expect(detectPlatform({ userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17)' })).toBe('web');
    expect(detectPlatform({})).toBe('web');
  });
});
