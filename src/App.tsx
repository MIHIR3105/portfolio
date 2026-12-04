import { useScrollEffects } from './hooks/useScrollEffects';
import { useViewport } from './hooks/useViewport';
import { Header } from './components/layout/Header';
import { MobileDock } from './components/layout/MobileDock';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/hero/Hero';
import { About } from './components/about/About';
import { Journey } from './components/journey/Journey';
import { Projects } from './components/projects/Projects';
import { Toolbox } from './components/toolbox/Toolbox';
import { Contact } from './components/contact/Contact';

/**
 * Page shell. Sections stack in normal document flow and scroll natively (CSS smooth anchors only,
 * no scroll hijacking). The phone-only bottom dock is rendered by viewport class, not by CSS.
 */
export default function App() {
  const viewport = useViewport();
  useScrollEffects();

  return (
    <>
      <a className="skip-link" href="#about">
        Skip to content
      </a>
      <div className="scroll-progress" aria-hidden="true" />
      <Header viewport={viewport} />
      <main>
        <Hero />
        <About />
        <Journey />
        <Projects />
        <Toolbox />
        <Contact />
      </main>
      <Footer />
      {viewport === 'mobile' && <MobileDock />}
    </>
  );
}
