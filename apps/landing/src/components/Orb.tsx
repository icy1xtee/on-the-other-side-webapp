import styled from 'styled-components';
import { motion } from '@/styles/animations';

/** The glowing sphere: the logo's mark and the marquee's separator. */
export const Orb = styled.span<{ $size: number; $pulsing?: boolean }>`
  display: block;
  flex: 0 0 auto;
  width: ${({ $size }) => $size}px;
  height: ${({ $size }) => $size}px;
  border-radius: 50%;
  background: ${({ theme }) => theme.gradients.orb};
  box-shadow: 0 0 ${({ $size }) => Math.round($size * 0.75)}px rgba(110, 190, 215, 0.4);
  ${({ $pulsing }) => $pulsing && motion.orbGlow}
`;
