import styled from 'styled-components';
import { Reveal } from '@/components/Reveal';
import { Container } from '@/components/primitives';
import { footer, site } from '@/content';
import { useFitText } from '@/hooks/useFitText';

const Root = styled.footer`
  position: relative;
  padding: 24px 0 32px;
  overflow: hidden;
`;

const Wordmark = styled.div`
  display: inline-block;
  font-size: 120px;
  font-weight: 600;
  letter-spacing: -0.055em;
  line-height: 0.92;
  padding-bottom: 0.06em;
  white-space: nowrap;
  background: linear-gradient(180deg, rgba(166, 219, 230, 0.3) 0%, rgba(166, 219, 230, 0.02) 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  user-select: none;
`;

const WordmarkBox = styled.div`
  width: 100%;
  overflow: hidden;
`;

const Bottom = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px 28px;
  margin-top: 28px;
  padding-top: 24px;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
  font-size: 13.5px;
  color: ${({ theme }) => theme.colors.textFaint};
`;

const Links = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 22px;
`;

const FooterLink = styled.a<{ $accent?: boolean }>`
  color: ${({ $accent, theme }) => ($accent ? theme.colors.accent : theme.colors.textMuted)};
  text-decoration: none;
  transition: color 0.25s;

  &:hover {
    color: ${({ theme }) => theme.colors.accentLight};
  }
`;

export function Footer() {
  const wordmark = useFitText(240);
  return (
    <Root>
      <Container>
        <Reveal>
          <WordmarkBox aria-hidden="true">
            <Wordmark ref={wordmark}>{site.name}</Wordmark>
          </WordmarkBox>
        </Reveal>
        <Bottom>
          <div>{footer.copyright}</div>
          <Links>
            {footer.links.map((link) => (
              <FooterLink key={link.label} href={link.href} target="_blank" rel="noopener">
                {link.label}
              </FooterLink>
            ))}
            <FooterLink href="#top" $accent>
              {footer.toTop}
            </FooterLink>
          </Links>
        </Bottom>
      </Container>
    </Root>
  );
}
