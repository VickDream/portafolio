import { useCallback, useEffect, useRef, useState } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Experience from './components/Experience';
import GraphicDesign from './components/GraphicDesign';
import Socials from './components/Socials';
import SectionNav from './components/SectionNav';
import ScrollProgress from './components/ScrollProgress';
import './App.css';

const SECTION_IDS = ["hero", "about", "experience", "projects", "socials"];

function App() {
  const containerRef = useRef(null);
  const [activeSection, setActiveSection] = useState("hero");
  const [isPastHero, setIsPastHero] = useState(false);

  /* Recorre el portafolio hasta una sección concreta.
     El scroll vive en .portfolio-container (no en window), por eso
     el scrollIntoView nativo no bastaba: aquí movemos el contenedor. */
  const scrollToSection = useCallback((id) => {
    const container = containerRef.current;
    const target = document.getElementById(id);
    if (!container || !target) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    container.scrollTo({
      top: target.offsetTop,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const sections = Array.from(container.querySelectorAll(".full-section"));

    if (!("IntersectionObserver" in window)) {
      container.classList.add("no-observer");
      sections.forEach((s) => s.classList.add("active"));
      return;
    }

    // Reveal: se activa una vez y se queda (menos ruido, menos repaints
    // y el contenido no desaparece al hacer scroll hacia arriba).
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, root: container },
    );

    // Sección activa: elige la que ocupa más pantalla, no la que cruza un umbral.
    // Evita el parpadeo del menú cuando dos secciones se solapan.
    const activeObserver = new IntersectionObserver(
      (entries) => {
        let best = null;
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          if (!best || entry.intersectionRatio > best.intersectionRatio)
            best = entry;
        });
        if (best) setActiveSection(best.target.id);
      },
      { threshold: [0.25, 0.5, 0.75], root: container },
    );

    sections.forEach((section) => {
      revealObserver.observe(section);
      activeObserver.observe(section);
    });

    const handleScroll = () => {
      setIsPastHero(container.scrollTop > window.innerHeight * 0.55);
    };
    handleScroll();
    container.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      revealObserver.disconnect();
      activeObserver.disconnect();
      container.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Atajo: las teclas 1-5 saltan a cada sección
  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return;
      const index = Number(event.key) - 1;
      if (index >= 0 && index < SECTION_IDS.length) {
        scrollToSection(SECTION_IDS[index]);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [scrollToSection]);

  return (
    <div className="portfolio-shell">
      <ScrollProgress containerRef={containerRef} />
      <SectionNav
        sections={SECTION_IDS}
        active={activeSection}
        visible={isPastHero}
        onNavigate={scrollToSection}
      />

      <main className="portfolio-container" ref={containerRef}>
        <Hero
          onScrollToProjects={() => scrollToSection("projects")}
          onNext={() => scrollToSection("about")}
        />
        <About />
        <Experience />
        <Projects />
        <GraphicDesign />
        <Socials />
      </main>
    </div>
  );
}

export default App;
