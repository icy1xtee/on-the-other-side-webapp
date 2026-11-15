import { useEffect, useRef, type RefObject } from 'react';
import { useReducedMotion } from './useReducedMotion';

export interface Smoothed {
  /** The pointer's place over the screen, -1…1, eased. */
  x: number;
  y: number;
}

interface Targets {
  hero: RefObject<HTMLElement | null>;
  background: RefObject<HTMLElement | null>;
  character: RefObject<HTMLElement | null>;
  content: RefObject<HTMLElement | null>;
  spotlight: RefObject<HTMLElement | null>;
}

const SPOT_RADIUS = 380;

/**
 * The first screen's depth: layers shift against the pointer and the scroll at different rates,
 * the text fades as it scrolls away, a soft light follows the pointer. One animation frame loop,
 * idle once the hero is out of sight. Returns the eased pointer, which the particles read too.
 */
export function useHeroMotion({ hero, background, character, content, spotlight }: Targets) {
  const reduced = useReducedMotion();
  const smoothed = useRef<Smoothed>({ x: 0, y: 0 });

  useEffect(() => {
    const target = { x: 0, y: 0 };
    const spot = { x: -2000, y: 0, sx: -2000, sy: 0 };

    const onMove = (event: PointerEvent) => {
      const rect = hero.current?.getBoundingClientRect();
      if (!rect) {
        return;
      }
      target.x = (event.clientX / window.innerWidth - 0.5) * 2;
      target.y = (event.clientY / window.innerHeight - 0.5) * 2;
      spot.x = event.clientX - rect.left;
      spot.y = event.clientY - rect.top;
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    let frame = 0;
    const loop = () => {
      frame = requestAnimationFrame(loop);
      const m = smoothed.current;
      m.x += (target.x - m.x) * 0.06;
      m.y += (target.y - m.y) * 0.06;
      const y = window.scrollY;
      const height = hero.current?.offsetHeight ?? window.innerHeight;
      if (y > height) {
        return;
      }
      if (!reduced) {
        if (background.current) {
          background.current.style.transform = `translate3d(${m.x * -14}px, ${m.y * -10 + y * 0.28}px, 0)`;
        }
        if (character.current) {
          character.current.style.transform = `translate3d(${m.x * -34}px, ${m.y * -18 + y * 0.12}px, 0)`;
        }
        if (content.current) {
          content.current.style.transform = `translate3d(0, ${y * 0.32}px, 0)`;
          content.current.style.opacity = String(Math.max(0, 1 - y / (height * 0.7)));
        }
      }
      if (spotlight.current && spot.x > -1000) {
        spot.sx = spot.sx < -1000 ? spot.x : spot.sx + (spot.x - spot.sx) * 0.08;
        spot.sy += (spot.y - spot.sy) * 0.08;
        spotlight.current.style.transform = `translate3d(${spot.sx - SPOT_RADIUS}px, ${spot.sy - SPOT_RADIUS}px, 0)`;
      }
    };
    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
    };
  }, [reduced, hero, background, character, content, spotlight]);

  return smoothed;
}
