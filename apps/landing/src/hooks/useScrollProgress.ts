import { useEffect, useRef, useState, type RefObject } from 'react';

/**
 * Whether the page is scrolled past `threshold` px (state, it changes rarely), and the reading
 * progress written straight into the bar's transform (it changes on every scroll event).
 */
export function useScrollProgress(threshold: number): {
  scrolled: boolean;
  barRef: RefObject<HTMLDivElement | null>;
} {
  const barRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const update = () => {
      const y = window.scrollY;
      setScrolled(y > threshold);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      }
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [threshold]);

  return { scrolled, barRef };
}
