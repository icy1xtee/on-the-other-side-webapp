import { useLayoutEffect, useRef } from 'react';

/** Sizes the text so that it fills the width of its parent, and keeps it so on resize. */
export function useFitText(maxFontSize: number) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const element = ref.current;
    const parent = element?.parentElement;
    if (!element || !parent) {
      return;
    }
    const fit = () => {
      element.style.fontSize = '100px';
      const width = element.scrollWidth;
      if (width > 0) {
        element.style.fontSize = `${Math.min(maxFontSize, (100 * parent.clientWidth) / width) * 0.995}px`;
      }
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(parent);
    void document.fonts?.ready.then(fit);
    return () => observer.disconnect();
  }, [maxFontSize]);

  return ref;
}
