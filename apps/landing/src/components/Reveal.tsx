import { useEffect, useRef, useState, type ReactNode } from 'react';
import styled, { css } from 'styled-components';

type From = 'up' | 'scale' | 'line';

const hidden: Record<From, ReturnType<typeof css>> = {
  up: css`
    opacity: 0;
    transform: translateY(36px);
    filter: blur(10px);
  `,
  scale: css`
    opacity: 0;
    transform: translateY(40px) scale(0.96);
    filter: blur(10px);
  `,
  line: css`
    transform: scaleX(0);
    transform-origin: 0 50%;
  `,
};

const Box = styled.div<{ $shown: boolean; $from: From; $delay: number }>`
  ${({ $shown, $from }) => !$shown && hidden[$from]}
  transition:
    opacity 1s ${({ theme }) => theme.easing} ${({ $delay }) => $delay}ms,
    transform 1.2s ${({ theme }) => theme.easing} ${({ $delay }) => $delay}ms,
    filter 1s ${({ theme }) => theme.easing} ${({ $delay }) => $delay}ms;

  @media (prefers-reduced-motion: reduce) {
    opacity: 1;
    transform: none;
    filter: none;
  }
`;

interface Props {
  children?: ReactNode;
  /** Wait this long after coming into view, ms. */
  delay?: number;
  from?: From;
  className?: string;
}

/** Fades its content in once, the first time it scrolls into view. */
export function Reveal({ children, delay = 0, from = 'up', className }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px', threshold: 0.05 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <Box ref={ref} $shown={shown} $from={from} $delay={delay} className={className}>
      {children}
    </Box>
  );
}
