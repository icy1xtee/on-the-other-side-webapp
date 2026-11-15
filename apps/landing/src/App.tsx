import styled from 'styled-components';
import { About } from '@/sections/About';
import { Contact } from '@/sections/Contact';
import { Download } from '@/sections/Download';
import { Footer } from '@/sections/Footer';
import { Header } from '@/sections/Header';
import { Hero } from '@/sections/Hero';
import { Marquee } from '@/sections/Marquee';
import { Source } from '@/sections/Source';

const Page = styled.div`
  position: relative;
  min-height: 100vh;
  overflow-x: clip;
  background: ${({ theme }) => theme.colors.page};
`;

export default function App() {
  return (
    <Page>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Download />
        <Source />
        <Contact />
      </main>
      <Footer />
    </Page>
  );
}
