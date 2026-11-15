import { useRef } from 'react';
import styled from 'styled-components';
import heroBackground from '@/assets/hero-bg.webp';
import heroCharacter from '@/assets/hero-character.webp';
import { GitHubIcon } from '@/components/GitHubIcon';
import { Particles } from '@/components/Particles';
import { chipButton, glassLink } from '@/components/primitives';
import { behavior, hero, links, platformCards, primaryHref, site } from '@/content';
import { useHeroDialogue } from '@/hooks/useHeroDialogue';
import { useHeroMotion } from '@/hooks/useHeroMotion';
import { usePlatform } from '@/hooks/usePlatform';
import { useViewportWidth } from '@/hooks/useViewportWidth';
import { magnetize, unmagnetize } from '@/lib/pointer';
import { motion } from '@/styles/animations';
import { theme } from '@/styles/theme';

const Section = styled.section`
  position: relative;
  height: 100vh;
  min-height: 720px;
  overflow: hidden;
  background:
    radial-gradient(60% 50% at 70% 45%, rgba(80, 130, 220, 0.32), rgba(5, 7, 11, 0) 70%),
    radial-gradient(70% 45% at 40% 95%, rgba(38, 72, 150, 0.38), rgba(5, 7, 11, 0) 70%),
    linear-gradient(180deg, #0b1222 0%, #0a1020 60%, #05070b 100%);
`;

const Layer = styled.div`
  position: absolute;
  will-change: transform;
`;

const BackgroundLayer = styled(Layer)`
  left: -3%;
  right: -3%;
  top: -5%;
  bottom: -5%;
`;

const Fill = styled.div`
  position: absolute;
  inset: 0;
`;

const BackgroundImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  ${motion.kenBurns}
`;

const Spotlight = styled.div`
  position: absolute;
  left: 0;
  top: 0;
  width: 760px;
  height: 760px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(130, 200, 235, 0.16), rgba(130, 200, 235, 0) 62%);
  mix-blend-mode: screen;
  pointer-events: none;
  transform: translate3d(-2000px, 0, 0);
`;

const Shade = styled.div`
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    linear-gradient(
      90deg,
      rgba(5, 7, 11, 0.94) 0%,
      rgba(5, 7, 11, 0.74) 32%,
      rgba(5, 7, 11, 0.14) 62%,
      rgba(5, 7, 11, 0) 100%
    ),
    linear-gradient(
      180deg,
      rgba(5, 7, 11, 0.5) 0%,
      rgba(5, 7, 11, 0) 18%,
      rgba(5, 7, 11, 0) 62%,
      #05070b 100%
    );
`;

const CharacterLayer = styled(Layer)`
  left: 57%;
  width: 31%;
  top: 9%;
  bottom: -3%;
  pointer-events: none;
`;

const CharacterEnter = styled(Fill)`
  ${motion.characterIn}
`;

const CharacterFloat = styled(Fill)`
  filter: drop-shadow(0 30px 60px rgba(0, 0, 0, 0.55));
  pointer-events: auto;
  ${motion.float}
`;

const CharacterImage = styled.img`
  width: 100%;
  height: 100%;
  object-fit: contain;
`;

const Content = styled.div`
  position: relative;
  z-index: 3;
  height: 100%;
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  padding: 110px ${({ theme }) => theme.layout.gutter} 220px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 28px;
  will-change: transform, opacity;
`;

const Eyebrow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 11px;
  letter-spacing: 0.28em;
  color: #9aa3b1;
  ${motion.fadeUp(100)}
`;

const Dot = styled.span`
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.accentBright};
  ${motion.pulse}
`;

const Title = styled.h1`
  margin: 0;
  font-size: clamp(52px, 7.6vw, 116px);
  line-height: 0.94;
  font-weight: 500;
  letter-spacing: -0.045em;
  color: ${({ theme }) => theme.colors.textStrong};
  display: flex;
  flex-wrap: wrap;
  column-gap: 0.24em;
`;

const WordMask = styled.span`
  display: inline-block;
  overflow: hidden;
  padding: 0.06em 0;
  margin: -0.06em 0;
`;

const Word = styled.span<{ $index: number }>`
  display: inline-block;
  ${({ $index }) => motion.wordIn(250 + $index * 110)}
`;

/** The accent word shines while its parent slides in: two animations, two elements. */
const Shine = styled.span`
  display: inline-block;
  padding-right: 0.04em;
  background: ${({ theme }) => theme.gradients.shine};
  background-size: 200% 100%;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  ${motion.shine}
`;

const LineBreak = styled.span`
  flex-basis: 100%;
  height: 0;
`;

const Lede = styled.p`
  margin: 0;
  max-width: 30em;
  font-size: clamp(17px, 1.4vw, 19px);
  line-height: 1.6;
  color: ${({ theme }) => theme.colors.textLede};
  text-wrap: pretty;
  ${motion.fadeUp(700)}
`;

const Buttons = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  ${motion.fadeUp(850)}
`;

const Magnet = styled.span`
  display: inline-flex;
  transition: transform 0.5s ${({ theme }) => theme.easing};
`;

const PrimaryButton = styled.a`
  position: relative;
  overflow: hidden;
  display: inline-flex;
  align-items: center;
  gap: 12px;
  height: 54px;
  padding: 0 24px 0 22px;
  border-radius: 14px;
  background: ${({ theme }) => theme.gradients.primaryButton};
  color: ${({ theme }) => theme.colors.onAccent};
  font-size: 16px;
  font-weight: 600;
  letter-spacing: -0.01em;
  text-decoration: none;
  box-shadow:
    0 10px 30px rgba(110, 190, 215, 0.28),
    inset 0 1px 0 rgba(255, 255, 255, 0.6);
  transition: box-shadow 0.4s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.onAccent};
    box-shadow:
      0 16px 48px rgba(110, 190, 215, 0.55),
      inset 0 1px 0 rgba(255, 255, 255, 0.6);
  }
`;

const Shimmer = styled.span`
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: 40%;
  background: linear-gradient(
    90deg,
    rgba(255, 255, 255, 0),
    rgba(255, 255, 255, 0.7),
    rgba(255, 255, 255, 0)
  );
  transform: translateX(-150%) skewX(-20deg);
  pointer-events: none;
  ${motion.shimmer}
`;

const ButtonText = styled.span`
  position: relative;
`;

const ButtonIcon = styled(ButtonText)`
  font-size: 18px;
  line-height: 1;
`;

const SecondaryButton = styled.a`
  ${glassLink}
  height: 54px;
  padding: 0 22px;
  border-radius: 14px;
  font-size: 16px;
  backdrop-filter: blur(10px);
`;

const GitHubSquare = styled.a`
  ${glassLink}
  justify-content: center;
  width: 54px;
  height: 54px;
  border-radius: 14px;
  backdrop-filter: blur(10px);
`;

const Meta = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 10.5px;
  letter-spacing: 0.22em;
  color: ${({ theme }) => theme.colors.textDim};
  ${motion.fadeUp(1000)}
`;

const MetaDot = styled.span`
  width: 3px;
  height: 3px;
  border-radius: 50%;
  background: #4a515d;
`;

const MetaLink = styled.a`
  color: ${({ theme }) => theme.colors.accent};
  text-decoration: none;
  transition: color 0.25s;

  &:hover {
    color: ${({ theme }) => theme.colors.accentLight};
  }
`;

const DialogueDock = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: clamp(20px, 4vh, 40px);
  z-index: 4;
  padding: 0 ${({ theme }) => theme.layout.gutter};
`;

const DialogueFrame = styled.div`
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  ${motion.fadeUp(1250)}
`;

const DialogueBox = styled.div`
  max-width: 880px;
  display: flex;
  align-items: flex-start;
  gap: 20px;
  padding: 18px 22px 20px;
  border-radius: 16px;
  background: linear-gradient(180deg, rgba(14, 18, 27, 0.84), rgba(8, 11, 17, 0.9));
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.35);
  backdrop-filter: blur(12px);
  cursor: pointer;
  transition: border-color 0.3s;

  &:hover {
    border-color: rgba(110, 190, 210, 0.34);
  }
`;

const DialogueBody = styled.div`
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 9px;
`;

const DialogueHead = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  min-height: 18px;
`;

const Speaker = styled.div`
  font-size: 17px;
  font-weight: 500;
  color: ${({ theme }) => theme.colors.textStrong};
  letter-spacing: -0.01em;
  line-height: 1;
`;

const SceneName = styled.div`
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 9.5px;
  letter-spacing: 0.2em;
  color: ${({ theme }) => theme.colors.textFaint};
  line-height: 1;
`;

const DialogueText = styled.p`
  margin: 0;
  font-size: 16.5px;
  line-height: 1.55;
  color: #d6dae2;
  min-height: 52px;
  text-wrap: pretty;
`;

const Caret = styled.span`
  color: ${({ theme }) => theme.colors.accent};
  margin-left: 2px;
  ${motion.caret}
`;

const ScrollButton = styled.button`
  ${chipButton}
  flex: 0 0 auto;
  align-self: flex-end;
  gap: 8px;
  height: 30px;
  padding: 0 12px;
`;

const Arrow = styled.span`
  font-size: 12px;
  line-height: 1;
  ${motion.bob}
`;

export function Hero() {
  const platform = usePlatform();
  const wideEnoughForCharacter = useViewportWidth() >= theme.breakpoints.heroCharacter;
  const dialogue = useHeroDialogue(hero.dialogue, {
    typeMs: behavior.heroTypeMs,
    holdMs: behavior.heroLineHoldMs,
  });

  const heroRef = useRef<HTMLElement>(null);
  const backgroundRef = useRef<HTMLDivElement>(null);
  const characterRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const pointer = useHeroMotion({
    hero: heroRef,
    background: backgroundRef,
    character: characterRef,
    content: contentRef,
    spotlight: spotlightRef,
  });

  const card = platformCards.find((c) => c.id === platform);
  const onWeb = platform === 'web' || !card;
  const primary = onWeb
    ? { label: hero.cta.play, href: site.playUrl, icon: '→' }
    : {
        label: hero.cta.download.replace('{platform}', card.name),
        href: primaryHref(card),
        icon: '↓',
      };
  const secondary = onWeb
    ? { label: hero.cta.allPlatforms, href: '#download' }
    : { label: hero.cta.play, href: site.playUrl };

  const scrollToAbout = (event: { stopPropagation: () => void }) => {
    event.stopPropagation();
    const about = document.getElementById('about');
    if (about) {
      window.scrollTo({
        top: about.getBoundingClientRect().top + window.scrollY,
        behavior: 'smooth',
      });
    }
  };

  const lastWord = hero.titleWords.length;

  return (
    <Section id="top" ref={heroRef}>
      <BackgroundLayer ref={backgroundRef}>
        <Fill>
          <BackgroundImage src={heroBackground} alt="" />
        </Fill>
      </BackgroundLayer>
      <Spotlight ref={spotlightRef} aria-hidden="true" />
      <Shade aria-hidden="true" />
      <Particles mode={behavior.particles} pointer={pointer} />

      {wideEnoughForCharacter && (
        <CharacterLayer ref={characterRef}>
          <CharacterEnter>
            <CharacterFloat>
              <CharacterImage src={heroCharacter} alt="" />
            </CharacterFloat>
          </CharacterEnter>
        </CharacterLayer>
      )}

      <Content ref={contentRef}>
        <Eyebrow>
          <Dot />
          <span>{hero.eyebrow}</span>
        </Eyebrow>
        <Title>
          {hero.titleWords.map((word, index) => (
            <WordMask key={word}>
              <Word $index={index}>{word}</Word>
            </WordMask>
          ))}
          <LineBreak aria-hidden="true" />
          <WordMask>
            <Word $index={lastWord}>
              <Shine>{hero.titleAccent}</Shine>
            </Word>
          </WordMask>
        </Title>
        <Lede>{hero.lede}</Lede>
        <Buttons>
          <Magnet onMouseMove={magnetize} onMouseLeave={unmagnetize}>
            <PrimaryButton href={primary.href}>
              <Shimmer aria-hidden="true" />
              <ButtonText>{primary.label}</ButtonText>
              <ButtonIcon>{primary.icon}</ButtonIcon>
            </PrimaryButton>
          </Magnet>
          <SecondaryButton href={secondary.href}>{secondary.label}</SecondaryButton>
          <GitHubSquare
            href={links.repo}
            target="_blank"
            rel="noopener"
            aria-label={hero.cta.githubAria}
          >
            <GitHubIcon size={20} />
          </GitHubSquare>
        </Buttons>
        <Meta>
          <span>
            {hero.meta.versionLabel} {site.version}
          </span>
          <MetaDot />
          <span>{site.license}</span>
          <MetaDot />
          <MetaLink href="#download">{hero.meta.otherPlatforms}</MetaLink>
        </Meta>
      </Content>

      <DialogueDock>
        <DialogueFrame>
          <DialogueBox
            role="button"
            tabIndex={0}
            aria-label={hero.nextLineAria}
            onClick={dialogue.advance}
            onKeyDown={(event) => {
              if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                dialogue.advance();
              }
            }}
          >
            <DialogueBody>
              <DialogueHead>
                {dialogue.line?.name && <Speaker>{dialogue.line.name}</Speaker>}
                <SceneName>{dialogue.line?.scene}</SceneName>
              </DialogueHead>
              <DialogueText>
                <span>{dialogue.text}</span>
                <Caret>▍</Caret>
              </DialogueText>
            </DialogueBody>
            <ScrollButton onClick={scrollToAbout} aria-label={hero.scrollAria}>
              <span>{hero.scrollHint}</span>
              <Arrow>↓</Arrow>
            </ScrollButton>
          </DialogueBox>
        </DialogueFrame>
      </DialogueDock>
    </Section>
  );
}
