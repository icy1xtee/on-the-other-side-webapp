import styled from 'styled-components';
import { Reveal } from '@/components/Reveal';
import { SectionLabel } from '@/components/SectionLabel';
import { Container, SectionTitle } from '@/components/primitives';
import {
  downloads,
  fileUrl,
  links,
  platformCards,
  primaryHref,
  site,
  type PlatformCard,
} from '@/content';
import { usePlatform } from '@/hooks/usePlatform';
import { trackGlow } from '@/lib/pointer';

const Section = styled.section`
  position: relative;
  padding: ${({ theme }) => theme.layout.sectionPadding} 0;
  border-top: 1px solid ${({ theme }) => theme.colors.hairlineSoft};
`;

const TopGlow = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  height: 520px;
  pointer-events: none;
  background: radial-gradient(50% 100% at 50% 0%, rgba(60, 120, 200, 0.14), rgba(5, 7, 11, 0) 70%);
`;

const Stack = styled(Container)`
  display: flex;
  flex-direction: column;
  gap: 56px;
`;

const Head = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: 28px;
`;

const HeadTitle = styled.div`
  display: flex;
  flex-direction: column;
  gap: 28px;
`;

const Release = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 10px;
`;

const ReleaseVersion = styled.div`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 10.5px;
  letter-spacing: 0.22em;
  color: ${({ theme }) => theme.colors.textDim};
`;

const ReleasesLink = styled.a`
  font-size: 15px;
  color: ${({ theme }) => theme.colors.accent};
  text-decoration: none;
  transition: color 0.25s;

  &:hover {
    color: ${({ theme }) => theme.colors.accentLight};
  }
`;

const Cards = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 250px), 1fr));
  gap: 16px;
`;

const Card = styled.div`
  position: relative;
  height: 100%;
  min-height: 330px;
  display: flex;
  flex-direction: column;
  gap: 22px;
  padding: 24px;
  border-radius: 20px;
  background:
    radial-gradient(
      420px circle at var(--mx, 50%) var(--my, -30%),
      rgba(124, 195, 214, 0.14),
      rgba(124, 195, 214, 0) 60%
    ),
    ${({ theme }) => theme.gradients.card};
  border: 1px solid ${({ theme }) => theme.colors.hairline};
  transition:
    transform 0.6s ${({ theme }) => theme.easing},
    border-color 0.35s,
    box-shadow 0.6s;

  &:hover {
    transform: translateY(-6px);
    border-color: ${({ theme }) => theme.colors.chipBorder};
    box-shadow: 0 30px 60px rgba(0, 0, 0, 0.45);
  }
`;

/** The ring around the card of the visitor's own system. */
const Ring = styled.div`
  position: absolute;
  inset: -1px;
  border-radius: 20px;
  border: 1px solid rgba(124, 195, 214, 0.55);
  box-shadow:
    0 0 50px rgba(80, 170, 200, 0.16),
    inset 0 0 30px rgba(80, 170, 200, 0.06);
  pointer-events: none;
`;

const CardTop = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

const Badge = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: grid;
  place-items: center;
  background: rgba(56, 130, 150, 0.16);
  border: 1px solid rgba(110, 190, 210, 0.3);
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 11px;
  letter-spacing: 0.12em;
  color: ${({ theme }) => theme.colors.accent};
`;

const YourSystem = styled.div`
  height: 24px;
  padding: 0 10px;
  display: flex;
  align-items: center;
  border-radius: 7px;
  background: rgba(56, 130, 150, 0.2);
  border: 1px solid rgba(110, 190, 210, 0.38);
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 9px;
  letter-spacing: 0.2em;
  color: ${({ theme }) => theme.colors.accent};
`;

const CardText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const CardName = styled.div`
  font-size: 22px;
  font-weight: 500;
  letter-spacing: -0.015em;
  color: ${({ theme }) => theme.colors.textStrong};
`;

const CardDescription = styled.div`
  font-size: 14px;
  line-height: 1.5;
  color: ${({ theme }) => theme.colors.textMuted};
`;

const CardActions = styled.div`
  margin-top: auto;
  display: flex;
  flex-direction: column;
  gap: 12px;
`;

const PrimaryAction = styled.a`
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 46px;
  padding: 0 16px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: ${({ theme }) => theme.colors.textStrong};
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
  transition:
    background 0.3s,
    border-color 0.3s,
    color 0.3s;

  &:hover {
    background: ${({ theme }) => theme.colors.buttonFill};
    border-color: ${({ theme }) => theme.colors.buttonFill};
    color: ${({ theme }) => theme.colors.onAccent};
  }
`;

const SecondaryLinks = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 10.5px;
  letter-spacing: 0.12em;
`;

const SecondaryLink = styled.a`
  color: ${({ theme }) => theme.colors.textDim};
  text-decoration: none;
  transition: color 0.25s;

  &:hover {
    color: ${({ theme }) => theme.colors.accent};
  }
`;

const Note = styled.div`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 10.5px;
  letter-spacing: 0.12em;
  color: #5d6573;
`;

function PlatformCardView({ card, detected }: { card: PlatformCard; detected: boolean }) {
  return (
    <Card onMouseMove={trackGlow}>
      {detected && <Ring aria-hidden="true" />}
      <CardTop>
        <Badge>{card.badge}</Badge>
        {detected && <YourSystem>{downloads.yourSystem}</YourSystem>}
      </CardTop>
      <CardText>
        <CardName>{card.name}</CardName>
        <CardDescription>{card.description}</CardDescription>
      </CardText>
      <CardActions>
        <PrimaryAction href={primaryHref(card)}>
          <span>{card.primary.label}</span>
          <span>{card.primary.arrow}</span>
        </PrimaryAction>
        {card.secondary.length > 0 && (
          <SecondaryLinks>
            {card.secondary.map((link) => (
              <SecondaryLink key={link.label} href={fileUrl(link.fileSuffix)}>
                {link.label}
              </SecondaryLink>
            ))}
          </SecondaryLinks>
        )}
        {card.note && <Note>{card.note}</Note>}
      </CardActions>
    </Card>
  );
}

export function Download() {
  const platform = usePlatform();
  return (
    <Section id="download">
      <TopGlow aria-hidden="true" />
      <Stack>
        <Head>
          <HeadTitle>
            <SectionLabel {...downloads.label} />
            <Reveal delay={80}>
              <SectionTitle>{downloads.title}</SectionTitle>
            </Reveal>
          </HeadTitle>
          <Reveal delay={160}>
            <Release>
              <ReleaseVersion>
                {downloads.versionLabel} {site.version} · {site.releaseDate}
              </ReleaseVersion>
              <ReleasesLink href={links.releases} target="_blank" rel="noopener">
                {downloads.allReleases}
              </ReleasesLink>
            </Release>
          </Reveal>
        </Head>
        <Cards>
          {platformCards.map((card, index) => (
            <Reveal key={card.id} delay={index * 90}>
              <PlatformCardView card={card} detected={card.id === platform} />
            </Reveal>
          ))}
        </Cards>
      </Stack>
    </Section>
  );
}
