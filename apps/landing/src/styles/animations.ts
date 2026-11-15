import { css, keyframes } from 'styled-components';

/** The page's motion. Every animation is switched off by `prefers-reduced-motion` in global.ts. */

const wordIn = keyframes`
  from { transform: translateY(110%) rotate(5deg); opacity: 0; filter: blur(10px); }
  to { transform: none; opacity: 1; filter: blur(0); }
`;
const fadeUp = keyframes`
  from { opacity: 0; transform: translateY(18px); filter: blur(8px); }
  to { opacity: 1; transform: none; filter: blur(0); }
`;
const characterIn = keyframes`
  from { opacity: 0; transform: translateX(80px) scale(1.03); filter: blur(18px) brightness(1.8); }
  to { opacity: 1; transform: none; filter: blur(0) brightness(1); }
`;
const kenBurns = keyframes`
  from { transform: scale(1.04); }
  to { transform: scale(1.13) translate(-1%, -1%); }
`;
const float = keyframes`
  from { transform: translateY(0); }
  to { transform: translateY(-12px); }
`;
const shine = keyframes`
  from { background-position: 0% 50%; }
  to { background-position: 200% 50%; }
`;
const pulse = keyframes`
  from { box-shadow: 0 0 0 0 rgba(124,195,214,0.65); }
  to { box-shadow: 0 0 0 9px rgba(124,195,214,0); }
`;
const orbGlow = keyframes`
  from { box-shadow: 0 0 12px rgba(110,190,215,0.3); }
  to { box-shadow: 0 0 26px rgba(110,190,215,0.65); }
`;
const caret = keyframes`
  0%, 49.9% { opacity: 1; }
  50%, 100% { opacity: 0; }
`;
const marquee = keyframes`
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
`;
const bob = keyframes`
  from { transform: translateY(-2px); }
  to { transform: translateY(3px); }
`;
const shimmer = keyframes`
  0% { transform: translateX(-150%) skewX(-20deg); }
  40%, 100% { transform: translateX(320%) skewX(-20deg); }
`;
const drift = keyframes`
  from { transform: translate3d(0, 0, 0) scale(1); }
  to { transform: translate3d(var(--drift-x, -90px), -60px, 0) scale(1.18); }
`;

const E = 'cubic-bezier(.2,.7,.2,1)';

export const motion = {
  wordIn: (delayMs: number) => css`
    animation: ${wordIn} 1250ms ${E} ${delayMs}ms backwards;
  `,
  fadeUp: (delayMs: number) => css`
    animation: ${fadeUp} 1000ms ${E} ${delayMs}ms backwards;
  `,
  characterIn: css`
    animation: ${characterIn} 1900ms ${E} 450ms backwards;
  `,
  kenBurns: css`
    animation: ${kenBurns} 28s ease-in-out infinite alternate;
  `,
  float: css`
    animation: ${float} 4.2s ease-in-out infinite alternate;
  `,
  shine: css`
    animation: ${shine} 7s linear infinite;
  `,
  pulse: css`
    animation: ${pulse} 2s ease-out infinite;
  `,
  orbGlow: css`
    animation: ${orbGlow} 3s ease-in-out infinite alternate;
  `,
  caret: css`
    animation: ${caret} 1s steps(1) infinite;
  `,
  marquee: css`
    animation: ${marquee} 70s linear infinite;
  `,
  bob: css`
    animation: ${bob} 0.9s ease-in-out infinite alternate;
  `,
  shimmer: css`
    animation: ${shimmer} 4.2s ease-in-out 2.2s infinite;
  `,
  drift: (seconds: number) => css`
    animation: ${drift} ${seconds}s ease-in-out infinite alternate;
  `,
};
