import type { PlatformId } from '@/content';

interface NavigatorLike {
  userAgent?: string;
  platform?: string;
  userAgentData?: { platform?: string };
}

/**
 * The system the visitor is on, to highlight its download. Phones, tablets and Chromebooks, and
 * anything unknown, get the web build: there is nothing to install for them.
 */
export function detectPlatform(nav: NavigatorLike): PlatformId {
  const ua = nav.userAgent ?? '';
  if (/Android|iPhone|iPad|iPod|CrOS/i.test(ua)) {
    return 'web';
  }
  const hint = `${nav.userAgentData?.platform ?? nav.platform ?? ''} ${ua}`;
  if (/Win/i.test(hint)) {
    return 'windows';
  }
  if (/Mac/i.test(hint)) {
    return 'mac';
  }
  if (/Linux|X11/i.test(hint)) {
    return 'linux';
  }
  return 'web';
}
