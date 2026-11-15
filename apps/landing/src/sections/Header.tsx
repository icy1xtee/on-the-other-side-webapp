import { useLayoutEffect, useRef, useState } from 'react';
import styled, { css } from 'styled-components';
import { GitHubIcon } from '@/components/GitHubIcon';
import { Orb } from '@/components/Orb';
import { header, links, navItems, site } from '@/content';
import { useActiveSection } from '@/hooks/useActiveSection';
import { useScrollProgress } from '@/hooks/useScrollProgress';
import { useViewportWidth } from '@/hooks/useViewportWidth';
import { theme } from '@/styles/theme';

const Bar = styled.header<{ $scrolled: boolean }>`
  position: fixed;
  left: 0;
  right: 0;
  top: 0;
  z-index: 50;
  border-bottom: 1px solid transparent;
  transition:
    background 0.45s ease,
    border-color 0.45s ease,
    backdrop-filter 0.45s ease;
  ${({ $scrolled }) =>
    $scrolled &&
    css`
      background: rgba(6, 9, 14, 0.72);
      backdrop-filter: blur(16px) saturate(140%);
      border-bottom-color: rgba(255, 255, 255, 0.06);
    `}
`;

const Progress = styled.div`
  position: absolute;
  left: 0;
  right: 0;
  bottom: -1px;
  height: 1px;
  background: ${({ theme }) => theme.gradients.progress};
  transform-origin: 0 50%;
  transform: scaleX(0);
`;

const Row = styled.div`
  max-width: ${({ theme }) => theme.layout.maxWidth};
  margin: 0 auto;
  height: ${({ theme }) => theme.layout.headerHeight};
  padding: 0 ${({ theme }) => theme.layout.gutter};
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 24px;
`;

const Logo = styled.a`
  display: flex;
  align-items: center;
  gap: 14px;
  min-width: 0;
  color: ${({ theme }) => theme.colors.textSoft};
  text-decoration: none;

  &:hover {
    color: ${({ theme }) => theme.colors.textSoft};
  }
`;

const LogoText = styled.span`
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  font-family: ${({ theme }) => theme.fonts.mono};
  font-size: 12px;
  letter-spacing: 0.36em;
  white-space: nowrap;
`;

const Nav = styled.nav`
  position: relative;
  display: flex;
  gap: 2px;
  padding: 4px;
  border-radius: 999px;
`;

const Pill = styled.div`
  position: absolute;
  top: 4px;
  bottom: 4px;
  left: 0;
  width: 0;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.07);
  border: 1px solid rgba(255, 255, 255, 0.07);
  opacity: 0;
  pointer-events: none;
  transition:
    left 0.55s ${({ theme }) => theme.easing},
    width 0.55s ${({ theme }) => theme.easing},
    opacity 0.35s ease;
`;

const NavLink = styled.a`
  position: relative;
  height: 34px;
  padding: 0 15px;
  display: flex;
  align-items: center;
  border-radius: 999px;
  font-size: 14px;
  color: #aeb4bf;
  text-decoration: none;
  transition: color 0.25s;

  &:hover {
    color: #fff;
  }
`;

const Actions = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  flex: 0 0 auto;
`;

const GitHubLabel = styled.span`
  @media (max-width: 520px) {
    display: none;
  }
`;

const GitHubButton = styled.a`
  display: flex;
  align-items: center;
  gap: 8px;
  height: 36px;
  padding: 0 13px;
  border-radius: 10px;
  border: 1px solid rgba(255, 255, 255, 0.12);
  background: rgba(255, 255, 255, 0.04);
  color: #d6dae2;
  font-size: 13.5px;
  text-decoration: none;
  transition:
    background 0.25s,
    border-color 0.25s,
    color 0.25s;

  &:hover {
    background: rgba(255, 255, 255, 0.09);
    border-color: rgba(255, 255, 255, 0.22);
    color: #fff;
  }

  @media (max-width: 520px) {
    padding: 0 10px;
  }
`;

const PlayButton = styled.a`
  display: flex;
  align-items: center;
  height: 36px;
  padding: 0 15px;
  border-radius: 10px;
  background: ${({ theme }) => theme.colors.buttonFill};
  color: ${({ theme }) => theme.colors.onAccent};
  font-size: 13.5px;
  font-weight: 600;
  text-decoration: none;
  transition:
    background 0.25s,
    box-shadow 0.25s;

  &:hover {
    background: ${({ theme }) => theme.colors.buttonFillHover};
    color: ${({ theme }) => theme.colors.onAccent};
    box-shadow: 0 0 24px rgba(124, 195, 214, 0.45);
  }
`;

const sectionIds = navItems.map((item) => item.id);

export function Header() {
  const { scrolled, barRef } = useScrollProgress(24);
  const active = useActiveSection(sectionIds);
  const wide = useViewportWidth() >= theme.breakpoints.navLinks;
  const nav = useRef<HTMLElement>(null);
  const pill = useRef<HTMLDivElement>(null);
  const [pillReady, setPillReady] = useState(false);

  // The pill slides under the link of the section on screen.
  useLayoutEffect(() => {
    const link = active && nav.current?.querySelector<HTMLElement>(`[data-nav="${active}"]`);
    if (!link || !pill.current) {
      setPillReady(false);
      return;
    }
    pill.current.style.left = `${link.offsetLeft}px`;
    pill.current.style.width = `${link.offsetWidth}px`;
    setPillReady(true);
  }, [active, wide]);

  return (
    <Bar $scrolled={scrolled}>
      <Progress ref={barRef} />
      <Row>
        <Logo href="#top" aria-label={header.homeAria}>
          <Orb $size={24} $pulsing />
          <LogoText>{site.name}</LogoText>
        </Logo>
        {wide && (
          <Nav ref={nav}>
            <Pill ref={pill} style={{ opacity: pillReady ? 1 : 0 }} />
            {navItems.map((item) => (
              <NavLink key={item.id} data-nav={item.id} href={`#${item.id}`}>
                {item.label}
              </NavLink>
            ))}
          </Nav>
        )}
        <Actions>
          <GitHubButton href={links.repo} target="_blank" rel="noopener" aria-label="GitHub">
            <GitHubIcon size={16} />
            <GitHubLabel>{header.githubLabel}</GitHubLabel>
          </GitHubButton>
          <PlayButton href={site.playUrl}>{header.playLabel}</PlayButton>
        </Actions>
      </Row>
    </Bar>
  );
}
