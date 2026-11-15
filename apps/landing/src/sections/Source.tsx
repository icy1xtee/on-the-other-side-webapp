import styled from 'styled-components';
import { GitHubIcon } from '@/components/GitHubIcon';
import { Reveal } from '@/components/Reveal';
import { SectionLabel } from '@/components/SectionLabel';
import {
  SectionColumn,
  SectionText,
  SectionTitle,
  glassLink,
  solidLink,
} from '@/components/primitives';
import { links, source } from '@/content';
import { useClipboard } from '@/hooks/useClipboard';
import { chipButton } from '@/components/primitives';
import { motion } from '@/styles/animations';

const Section = styled.section`
  position: relative;
  padding: ${({ theme }) => theme.layout.sectionPadding} 0;
  border-top: 1px solid ${({ theme }) => theme.colors.hairlineSoft};
`;

const Glow = styled.div`
  position: absolute;
  left: -14%;
  top: 20%;
  width: 680px;
  height: 680px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(70, 150, 190, 0.13), rgba(70, 150, 190, 0) 65%);
  pointer-events: none;
  --drift-x: 90px;
  ${motion.drift(19)}
`;

const Grid = styled.div`
  position: relative;
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.layout.gutter};
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 440px), 1fr));
  gap: clamp(48px, 6vw, 96px);
  align-items: center;
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const SolidAction = styled.a`
  ${solidLink}
  gap: 10px;
  height: 48px;
  padding: 0 18px;
  border-radius: 12px;
  font-size: 15px;
`;

const GlassAction = styled.a`
  ${glassLink}
  height: 48px;
  padding: 0 18px;
  border-radius: 12px;
  font-size: 15px;
`;

const Terminal = styled.div`
  border-radius: 18px;
  overflow: hidden;
  background: linear-gradient(180deg, #0a0e16, #06080d);
  border: 1px solid ${({ theme }) => theme.colors.hairline};
  box-shadow:
    0 40px 90px rgba(0, 0, 0, 0.55),
    0 0 90px rgba(60, 140, 190, 0.08);
`;

const TerminalBar = styled.div`
  height: 46px;
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 10px 0 18px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
`;

const Light = styled.span`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
`;

const TerminalTitle = styled.span`
  margin-left: 10px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 11px;
  letter-spacing: 0.06em;
  color: ${({ theme }) => theme.colors.textFaint};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const CopyButton = styled.button`
  ${chipButton}
  margin-left: auto;
  flex: 0 0 auto;
  height: 28px;
  padding: 0 11px;
`;

const TerminalBody = styled.div`
  padding: 22px 22px 26px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 13.5px;
  line-height: 1.95;
  color: #c9ced7;
  overflow-x: auto;
`;

const Line = styled.div<{ $kind: 'command' | 'comment' | 'output' }>`
  white-space: nowrap;
  color: ${({ $kind, theme }) =>
    $kind === 'comment' ? '#4f5764' : $kind === 'output' ? theme.colors.accent : 'inherit'};
`;

const Prompt = styled.span`
  color: #6fa5b3;
`;

const Caret = styled.span`
  margin-left: 6px;
  color: ${({ theme }) => theme.colors.accent};
  ${motion.caret}
`;

export function Source() {
  const { copied, copy } = useClipboard(source.terminal.copyText);
  const lastIndex = source.terminal.lines.length - 1;

  return (
    <Section id="source">
      <Glow aria-hidden="true" />
      <Grid>
        <SectionColumn>
          <SectionLabel {...source.label} />
          <Reveal delay={80}>
            <SectionTitle>{source.title}</SectionTitle>
          </Reveal>
          <Reveal delay={160}>
            <SectionText $maxWidth="32em">{source.text}</SectionText>
          </Reveal>
          <Reveal delay={240}>
            <Actions>
              <SolidAction href={links.repo} target="_blank" rel="noopener">
                <GitHubIcon size={18} />
                <span>{source.actions.repo}</span>
              </SolidAction>
              <GlassAction href={links.newIssue} target="_blank" rel="noopener">
                {source.actions.reportBug}
              </GlassAction>
              <GlassAction href={links.contributing} target="_blank" rel="noopener">
                {source.actions.contribute}
              </GlassAction>
            </Actions>
          </Reveal>
        </SectionColumn>

        <Reveal delay={150} from="scale">
          <Terminal>
            <TerminalBar>
              <Light />
              <Light />
              <Light />
              <TerminalTitle>{source.terminal.title}</TerminalTitle>
              <CopyButton onClick={copy}>
                {copied ? source.terminal.copied : source.terminal.copy}
              </CopyButton>
            </TerminalBar>
            <TerminalBody>
              {source.terminal.lines.map((line, index) => (
                <Reveal key={line.text} delay={250 + index * 150}>
                  <Line $kind={line.kind}>
                    {line.kind === 'command' && <Prompt>$ </Prompt>}
                    {line.text}
                    {index === lastIndex && <Caret>▍</Caret>}
                  </Line>
                </Reveal>
              ))}
            </TerminalBody>
          </Terminal>
        </Reveal>
      </Grid>
    </Section>
  );
}
