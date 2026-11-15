import type { MouseEvent } from 'react';

/** Hands the pointer's place inside the element to its CSS as `--mx` / `--my` (the card's glow). */
export function trackGlow(event: MouseEvent<HTMLElement>): void {
  const element = event.currentTarget;
  const rect = element.getBoundingClientRect();
  element.style.setProperty('--mx', `${event.clientX - rect.left}px`);
  element.style.setProperty('--my', `${event.clientY - rect.top}px`);
}

/** The button follows the pointer a little. */
export function magnetize(event: MouseEvent<HTMLElement>): void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return;
  }
  const element = event.currentTarget;
  const rect = element.getBoundingClientRect();
  const dx = (event.clientX - rect.left - rect.width / 2) * 0.16;
  const dy = (event.clientY - rect.top - rect.height / 2) * 0.3;
  element.style.transform = `translate(${dx}px, ${dy}px)`;
}

export function unmagnetize(event: MouseEvent<HTMLElement>): void {
  event.currentTarget.style.transform = '';
}
