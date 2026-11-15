import styled, { css } from 'styled-components';

export const Container = styled.div`
  position: relative;
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.layout.gutter};
`;

/** The small spaced-out mono caption the page uses everywhere. */
export const monoCaption = css`
  font-family: ${({ theme }) => theme.fonts.mono};
  text-transform: none;
`;

export const SectionTitle = styled.h2`
  margin: 0;
  font-size: clamp(36px, 4.4vw, 62px);
  line-height: 1.02;
  font-weight: 500;
  letter-spacing: -0.035em;
  color: ${({ theme }) => theme.colors.textStrong};
  text-wrap: balance;
`;

export const SectionText = styled.p<{ $maxWidth?: string }>`
  margin: 0;
  max-width: ${({ $maxWidth }) => $maxWidth ?? '34em'};
  font-size: 17px;
  line-height: 1.7;
  color: ${({ theme }) => theme.colors.textBody};
  text-wrap: pretty;
`;

export const SectionColumn = styled.div`
  display: flex;
  flex-direction: column;
  gap: 28px;
  min-width: 0;
`;

/** The page's one bright button. */
export const solidLink = css`
  display: inline-flex;
  align-items: center;
  background: ${({ theme }) => theme.colors.buttonFill};
  color: ${({ theme }) => theme.colors.onAccent};
  font-weight: 600;
  text-decoration: none;
  transition:
    background 0.3s,
    box-shadow 0.3s;

  &:hover {
    background: ${({ theme }) => theme.colors.buttonFillHover};
    color: ${({ theme }) => theme.colors.onAccent};
    box-shadow: 0 12px 36px rgba(110, 190, 215, 0.4);
  }
`;

/** A frosted button next to it. */
export const glassLink = css`
  display: inline-flex;
  align-items: center;
  background: ${({ theme }) => theme.colors.glass};
  border: 1px solid ${({ theme }) => theme.colors.glassBorder};
  color: ${({ theme }) => theme.colors.textSoft};
  font-weight: 500;
  text-decoration: none;
  transition:
    background 0.3s,
    border-color 0.3s,
    color 0.3s;

  &:hover {
    background: ${({ theme }) => theme.colors.glassHover};
    border-color: ${({ theme }) => theme.colors.glassBorderHover};
    color: #fff;
  }
`;

/** The small teal button of the mono caption kind («Листайте», «Копировать»). */
export const chipButton = css`
  display: flex;
  align-items: center;
  border-radius: 8px;
  background: ${({ theme }) => theme.colors.chip};
  border: 1px solid ${({ theme }) => theme.colors.chipBorder};
  color: ${({ theme }) => theme.colors.accent};
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 9.5px;
  letter-spacing: 0.2em;
  cursor: pointer;
  transition: background 0.25s;

  &:hover {
    background: ${({ theme }) => theme.colors.chipHover};
  }
`;
