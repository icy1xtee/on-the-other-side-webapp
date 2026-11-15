import { useEffect, useRef, type RefObject } from 'react';
import styled from 'styled-components';
import type { Smoothed } from '@/hooks/useHeroMotion';
import { useReducedMotion } from '@/hooks/useReducedMotion';

const Canvas = styled.canvas`
  position: absolute;
  left: 0;
  top: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
`;

export type ParticleMode = 'dust' | 'rain' | 'off';

interface Dust {
  x: number;
  y: number;
  r: number;
  v: number;
  phase: number;
  a: number;
}

interface Drop {
  x: number;
  y: number;
  l: number;
  v: number;
  a: number;
}

const COUNT: Record<ParticleMode, number> = { dust: 70, rain: 170, off: 0 };

/** Dust motes drifting up or rain falling over the first screen. */
export function Particles({
  mode,
  pointer,
}: {
  mode: ParticleMode;
  /** The eased pointer: the motes lean away from it a little. */
  pointer: RefObject<Smoothed>;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const context = canvas?.getContext('2d');
    const count = reduced ? 0 : COUNT[mode];
    if (!canvas || !host || !context || count === 0) {
      return;
    }

    let width = 0;
    let height = 0;
    let dpr = 1;
    const size = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = host.offsetWidth;
      height = host.offsetHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
    };
    size();
    const observer = new ResizeObserver(size);
    observer.observe(host);

    const newDust = (initial: boolean): Dust => ({
      x: Math.random() * width,
      y: initial ? Math.random() * height : height + 10,
      r: 0.6 + Math.random() * 1.8,
      v: 0.12 + Math.random() * 0.4,
      phase: Math.random() * 6.28,
      a: 0.25 + Math.random() * 0.6,
    });
    const newDrop = (initial: boolean): Drop => ({
      x: Math.random() * width * 1.15,
      y: initial ? Math.random() * height : -40 - Math.random() * 200,
      l: 12 + Math.random() * 24,
      v: 9 + Math.random() * 9,
      a: 0.05 + Math.random() * 0.16,
    });

    const dust = mode === 'dust' ? Array.from({ length: count }, () => newDust(true)) : [];
    const drops = mode === 'rain' ? Array.from({ length: count }, () => newDrop(true)) : [];

    let frame = 0;
    const draw = (t: number) => {
      frame = requestAnimationFrame(draw);
      if (window.scrollY > height) {
        return;
      }
      context.setTransform(dpr, 0, 0, dpr, 0, 0);
      context.clearRect(0, 0, width, height);

      context.lineWidth = 1;
      for (const drop of drops) {
        drop.y += drop.v;
        drop.x -= drop.v * 0.18;
        if (drop.y - drop.l > height) {
          Object.assign(drop, newDrop(false));
        }
        context.strokeStyle = `rgba(170,205,240,${drop.a})`;
        context.beginPath();
        context.moveTo(drop.x, drop.y);
        context.lineTo(drop.x + drop.l * 0.18, drop.y - drop.l);
        context.stroke();
      }

      const lean = pointer.current.x * 0.12;
      for (const mote of dust) {
        mote.y -= mote.v;
        mote.x += Math.sin(t * 0.0004 + mote.phase) * 0.25 - lean;
        if (mote.y < -10) {
          Object.assign(mote, newDust(false));
        }
        const alpha = mote.a * (0.55 + 0.45 * Math.sin(t * 0.002 + mote.phase * 3));
        context.fillStyle = `rgba(120,200,230,${alpha * 0.16})`;
        context.beginPath();
        context.arc(mote.x, mote.y, mote.r * 4.5, 0, 6.283);
        context.fill();
        context.fillStyle = `rgba(205,240,248,${alpha})`;
        context.beginPath();
        context.arc(mote.x, mote.y, mote.r, 0, 6.283);
        context.fill();
      }
    };
    frame = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      context.clearRect(0, 0, canvas.width, canvas.height);
    };
  }, [mode, reduced, pointer]);

  return <Canvas ref={ref} aria-hidden="true" />;
}
