import styled from 'styled-components';
import { Reveal } from '@/components/Reveal';
import { SectionLabel } from '@/components/SectionLabel';
import { SectionColumn, SectionText, SectionTitle } from '@/components/primitives';
import { contacts } from '@/content';

const Section = styled.section`
  position: relative;
  padding: ${({ theme }) => theme.layout.sectionPadding} 0 clamp(80px, 10vh, 120px);
  border-top: 1px solid ${({ theme }) => theme.colors.hairlineSoft};
`;

const Grid = styled.div`
  position: relative;
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.layout.gutter};
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr));
  gap: clamp(48px, 6vw, 96px);
  align-items: start;
`;

const Channels = styled.div`
  display: flex;
  flex-direction: column;
  border-bottom: 1px solid ${({ theme }) => theme.colors.hairline};
  min-width: 0;
`;

const Channel = styled.a`
  display: grid;
  grid-template-columns: 112px minmax(0, 1fr) auto;
  align-items: center;
  gap: 20px;
  padding: 24px 8px;
  border-top: 1px solid ${({ theme }) => theme.colors.hairline};
  color: ${({ theme }) => theme.colors.textSoft};
  text-decoration: none;
  transition:
    padding 0.5s ${({ theme }) => theme.easing},
    background 0.4s,
    color 0.3s;

  &:hover {
    padding-left: 22px;
    padding-right: 22px;
    background: rgba(124, 195, 214, 0.06);
    color: #fff;
  }
`;

const ChannelLabel = styled.span`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 10.5px;
  letter-spacing: 0.24em;
  color: ${({ theme }) => theme.colors.textFaint};
`;

const ChannelValue = styled.span`
  font-size: clamp(17px, 1.6vw, 21px);
  font-weight: 500;
  letter-spacing: -0.01em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const Arrow = styled.span`
  font-size: 18px;
  color: ${({ theme }) => theme.colors.accent};
`;

export function Contact() {
  return (
    <Section id="contact">
      <Grid>
        <SectionColumn>
          <SectionLabel {...contacts.label} />
          <Reveal delay={80}>
            <SectionTitle>{contacts.title}</SectionTitle>
          </Reveal>
          <Reveal delay={160}>
            <SectionText $maxWidth="30em">{contacts.text}</SectionText>
          </Reveal>
        </SectionColumn>
        <Reveal delay={200}>
          <Channels>
            {contacts.channels.map((channel) => (
              <Channel
                key={channel.label}
                href={channel.href}
                {...(channel.href.startsWith('mailto:')
                  ? {}
                  : { target: '_blank', rel: 'noopener' })}
              >
                <ChannelLabel>{channel.label}</ChannelLabel>
                <ChannelValue>{channel.value}</ChannelValue>
                <Arrow>↗</Arrow>
              </Channel>
            ))}
          </Channels>
        </Reveal>
      </Grid>
    </Section>
  );
}
