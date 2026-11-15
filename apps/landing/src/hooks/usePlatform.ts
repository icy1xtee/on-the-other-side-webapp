import { useMemo } from 'react';
import { behavior, type PlatformId } from '@/content';
import { detectPlatform } from '@/lib/platform';

/** The platform to highlight: the one set in `behavior.platform`, or the visitor's own. */
export function usePlatform(): PlatformId {
  return useMemo(
    () => (behavior.platform === 'auto' ? detectPlatform(navigator as never) : behavior.platform),
    [],
  );
}
