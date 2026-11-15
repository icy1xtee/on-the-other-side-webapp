import styled from 'styled-components';
import { Reveal } from './Reveal';

const Label = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 11px;
  letter-spacing: 0.28em;
  color: ${({ theme }) => theme.colors.textDim};
`;

const Number = styled.span`
  color: ${({ theme }) => theme.colors.accent};
`;

const Dash = styled.span`
  width: 28px;
  height: 1px;
  background: rgba(166, 219, 230, 0.4);
`;

/** «01 — ОБ ИГРЕ»: the number and name above a section's title. */
export function SectionLabel({ number, text }: { number: string; text: string }) {
  return (
    <Reveal>
      <Label>
        <Number>{number}</Number>
        <Dash />
        <span>{text}</span>
      </Label>
    </Reveal>
  );
}
