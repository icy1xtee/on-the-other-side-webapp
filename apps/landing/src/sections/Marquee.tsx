import styled from 'styled-components';
import { Orb } from '@/components/Orb';
import { marquee } from '@/content';
import { motion } from '@/styles/animations';

const Strip = styled.div`
  position: relative;
  overflow: hidden;
  padding: 30px 0 34px;
  border-bottom: 1px solid ${({ theme }) => theme.colors.hairlineSoft};
  mask-image: linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent);
`;

const Track = styled.div`
  display: flex;
  width: max-content;
  ${motion.marquee}
`;

const Half = styled.div`
  display: flex;
  align-items: center;
  gap: 52px;
  padding-right: 52px;
  font-size: clamp(30px, 4.2vw, 60px);
  font-weight: 500;
  letter-spacing: -0.03em;
  white-space: nowrap;
  color: transparent;
  -webkit-text-stroke: 1px rgba(159, 214, 226, 0.3);
`;

const Separator = styled(Orb)`
  box-shadow: 0 0 16px rgba(110, 190, 215, 0.5);
`;

/** The phrases scroll endlessly: the track holds the list twice and slides by half of itself. */
export function Marquee() {
  return (
    <Strip aria-hidden="true">
      <Track>
        {[0, 1].map((copy) => (
          <Half key={copy}>
            {marquee.map((phrase) => (
              <Phrase key={phrase} text={phrase} />
            ))}
          </Half>
        ))}
      </Track>
    </Strip>
  );
}

function Phrase({ text }: { text: string }) {
  return (
    <>
      <span>{text}</span>
      <Separator $size={12} />
    </>
  );
}
