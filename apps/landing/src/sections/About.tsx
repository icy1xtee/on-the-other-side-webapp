import { useEffect, useState } from 'react';
import styled from 'styled-components';
import heroCharacter from '@/assets/hero-character.webp';
import { Reveal } from '@/components/Reveal';
import { SectionLabel } from '@/components/SectionLabel';
import { SectionColumn, SectionText, SectionTitle } from '@/components/primitives';
import { about, behavior, screenshots, screenshotsText } from '@/content';
import { motion } from '@/styles/animations';

const Section = styled.section`
  position: relative;
  padding: ${({ theme }) => theme.layout.sectionPadding} 0;
`;

const Glow = styled.div`
  position: absolute;
  right: -12%;
  top: 8%;
  width: 720px;
  height: 720px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(60, 120, 210, 0.16), rgba(60, 120, 210, 0) 65%);
  pointer-events: none;
  --drift-x: -90px;
  ${motion.drift(16)}
`;

const Grid = styled.div`
  position: relative;
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.layout.gutter};
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 460px), 1fr));
  gap: clamp(56px, 7vw, 110px);
  align-items: center;
`;

const Facts = styled.dl`
  margin: 8px 0 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 32px;
`;

const Fact = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 18px 0 20px;
`;

const FactLine = styled(Reveal)`
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 1px;
  background: ${({ theme }) => theme.colors.hairline};
  padding: 0;
`;

const Term = styled.dt`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 10px;
  letter-spacing: 0.24em;
  color: ${({ theme }) => theme.colors.textFaint};
`;

const Value = styled.dd`
  margin: 0;
  font-size: 16px;
  color: ${({ theme }) => theme.colors.textSoft};
`;

const Gallery = styled.div`
  display: flex;
  flex-direction: column;
  gap: 18px;
  min-width: 0;
`;

const Fan = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 11;
`;

/** Where each frame sits in the fan, by its place in the queue: the front one first. */
const resting = [
  'translate3d(0, 7%, 0) rotate(-1.5deg)',
  'translate3d(8%, -5%, 0) rotate(4deg) scale(0.93)',
  'translate3d(-8%, -13%, 0) rotate(-6deg) scale(0.86)',
];
const spread = [
  'translate3d(0, 9%, 0) rotate(-0.5deg) scale(1.02)',
  'translate3d(17%, -9%, 0) rotate(7deg) scale(0.93)',
  'translate3d(-17%, -17%, 0) rotate(-9deg) scale(0.86)',
];
const dimming = ['brightness(1)', 'brightness(0.6)', 'brightness(0.4)'];

const Frame = styled.div<{ $place: number; $spread: boolean; $count: number }>`
  position: absolute;
  left: 8%;
  width: 84%;
  top: 16%;
  aspect-ratio: 16 / 9;
  border-radius: 16px;
  overflow: hidden;
  background: #0b1222;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 30px 70px rgba(0, 0, 0, 0.55);
  cursor: pointer;
  color: #c9d4ea;
  transition:
    transform 0.9s ${({ theme }) => theme.easing},
    filter 0.9s ease;
  transform: ${({ $place, $spread }) => ($spread ? spread : resting)[$place] ?? 'none'};
  z-index: ${({ $count, $place }) => $count - $place};
  filter: ${({ $place }) => dimming[$place] ?? dimming[dimming.length - 1]};
`;

const FrameImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const Placeholder = styled.div`
  width: 100%;
  height: 100%;
  display: grid;
  place-items: center;
  padding: 16px;
  text-align: center;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 11px;
  letter-spacing: 0.12em;
  color: #5d6a80;
  background: repeating-linear-gradient(
    135deg,
    rgba(255, 255, 255, 0.025) 0 10px,
    rgba(255, 255, 255, 0) 10px 20px
  );
`;

const FrameCharacter = styled.div`
  position: absolute;
  left: 52%;
  width: 34%;
  top: 10%;
  bottom: 0;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
`;

const Controls = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 0 8%;
`;

const Caption = styled.div`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 10.5px;
  letter-spacing: 0.22em;
  color: ${({ theme }) => theme.colors.textDim};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;

  span {
    color: ${({ theme }) => theme.colors.accent};
  }
`;

const Dots = styled.div`
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 0 0 auto;
`;

const Dot = styled.button<{ $active: boolean }>`
  height: 6px;
  width: ${({ $active }) => ($active ? 22 : 6)}px;
  padding: 0;
  border: 0;
  border-radius: 3px;
  background: ${({ $active, theme }) => ($active ? theme.colors.accent : 'rgba(255,255,255,0.22)')};
  cursor: pointer;
  transition:
    width 0.5s ${({ theme }) => theme.easing},
    background 0.4s;
`;

export function About() {
  const count = screenshots.length;
  const [current, setCurrent] = useState(0);
  const [fanned, setFanned] = useState(false);

  // The fan turns by itself, except while the pointer is over it.
  useEffect(() => {
    if (fanned) {
      return;
    }
    const timer = setInterval(
      () => setCurrent((n) => (n + 1) % count),
      behavior.screenshotIntervalMs,
    );
    return () => clearInterval(timer);
  }, [fanned, count]);

  return (
    <Section id="about">
      <Glow aria-hidden="true" />
      <Grid>
        <SectionColumn>
          <SectionLabel {...about.label} />
          <Reveal delay={80}>
            <SectionTitle>{about.title}</SectionTitle>
          </Reveal>
          <Reveal delay={160}>
            <SectionText>{about.text}</SectionText>
          </Reveal>
          <Facts>
            {about.facts.map((fact, index) => (
              <Fact key={fact.term}>
                <FactLine delay={200 + index * 80} from="line" />
                <Term>{fact.term}</Term>
                <Value>{fact.value}</Value>
              </Fact>
            ))}
          </Facts>
        </SectionColumn>

        <Reveal delay={150} from="scale">
          <Gallery>
            <Fan onMouseEnter={() => setFanned(true)} onMouseLeave={() => setFanned(false)}>
              {screenshots.map((shot, index) => {
                const place = (index - current + count) % count;
                const label = screenshotsText.frameAria(index + 1, shot.caption);
                return (
                  <Frame
                    key={shot.caption}
                    role="button"
                    aria-label={label}
                    $place={place}
                    $spread={fanned}
                    $count={count}
                    onClick={() => setCurrent(place === 0 ? (index + 1) % count : index)}
                  >
                    {shot.image ? (
                      <FrameImage src={shot.image} alt="" />
                    ) : (
                      <Placeholder>{screenshotsText.placeholder(shot.caption)}</Placeholder>
                    )}
                    {shot.withCharacter && (
                      <FrameCharacter>
                        <img src={heroCharacter} alt="" />
                      </FrameCharacter>
                    )}
                  </Frame>
                );
              })}
            </Fan>
            <Controls>
              <Caption>
                {screenshotsText.frameWord} <span>{current + 1}</span> / {count} ·{' '}
                {screenshots[current]?.caption.toUpperCase()}
              </Caption>
              <Dots>
                {screenshots.map((shot, index) => (
                  <Dot
                    key={shot.caption}
                    $active={index === current}
                    aria-label={screenshotsText.frameAria(index + 1, shot.caption)}
                    onClick={() => setCurrent(index)}
                  />
                ))}
              </Dots>
            </Controls>
          </Gallery>
        </Reveal>
      </Grid>
    </Section>
  );
}
