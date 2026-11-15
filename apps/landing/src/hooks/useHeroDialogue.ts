import { useEffect, useState } from 'react';
import { useReducedMotion } from './useReducedMotion';

interface Line {
  readonly text: string;
}

interface Options {
  typeMs: number;
  holdMs: number;
}

/**
 * The hero's dialogue: a line types itself out, stays a moment, then the next one comes. A click
 * (`advance`) shows the line whole, and the next click moves on.
 */
export function useHeroDialogue<T extends Line>(lines: readonly T[], { typeMs, holdMs }: Options) {
  const reduced = useReducedMotion();
  const [position, setPosition] = useState({ index: 0, typed: 0 });
  const line = lines[position.index] ?? lines[0];
  const length = line?.text.length ?? 0;
  const typedOut = position.typed >= length;

  useEffect(() => {
    if (!typedOut) {
      // With less motion a line shows whole at once.
      const delay = reduced ? 0 : typeMs;
      const timer = setTimeout(
        () => setPosition((p) => ({ ...p, typed: reduced ? length : p.typed + 1 })),
        delay,
      );
      return () => clearTimeout(timer);
    }
    const timer = setTimeout(
      () => setPosition((p) => ({ index: (p.index + 1) % lines.length, typed: 0 })),
      holdMs,
    );
    return () => clearTimeout(timer);
  }, [position, typedOut, reduced, typeMs, holdMs, length, lines.length]);

  const advance = () =>
    setPosition((p) =>
      p.typed < length
        ? { ...p, typed: length }
        : { index: (p.index + 1) % lines.length, typed: 0 },
    );

  return { line, text: line?.text.slice(0, position.typed) ?? '', advance };
}
