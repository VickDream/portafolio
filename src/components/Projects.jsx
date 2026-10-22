import { useCallback, useEffect, useRef, useState } from 'react';
import { projectsData } from '../data/proyects';
import useTilt from '../hooks/useTilt';
import '../styles/Projects.css';

function ProjectCard({ project }) {
  const cardRef = useRef(null);
  const tilt = useTilt();

  const handleMouseMove = (event) =>
    tilt.onMouseMove(cardRef, event, { max: 7, scale: 1.025 });
  const handleMouseLeave = () => tilt.onMouseLeave(cardRef);

  return (
    <a
      ref={cardRef}
      href={project.link}
      target="_blank"
      rel="noreferrer"
      className="project-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {project.img && (
        <div
          className="project-bg"
          style={{ backgroundImage: `url(${project.img})` }}
        />
      )}
      <div className="project-overlay" />
      <div className="project-glare" aria-hidden="true" />
      <div className="project-content">
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <span className="project-action">Ver Sitio &rarr;</span>
      </div>
    </a>
  );
}

export default function Projects() {
  const scrollRef = useRef(null);
  const [progress, setProgress] = useState(0);

  const scroll = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.querySelector('.project-card');
    const step = card ? card.offsetWidth + 24 : el.clientWidth / 2;
    el.scrollBy({ left: direction === 'left' ? -step : step, behavior: 'smooth' });
  };

  // Progreso del carrusel: da pistas de que hay más contenido a la derecha
  const updateProgress = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const value = max > 0 ? el.scrollLeft / max : 0;
    setProgress(value);
    el.classList.toggle('is-at-start', el.scrollLeft < 8);
    el.classList.toggle('is-at-end', el.scrollLeft >= max - 8);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateProgress();
    el.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress);
    return () => {
      el.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [updateProgress]);

  return (
    <section id="projects" className="full-section projects-section">
      <div className="projects-header">
        <span className="projects-eyebrow" data-reveal style={{ '--reveal-delay': 0 }}>
          03 — Trabajo
        </span>
        <h2 data-reveal style={{ '--reveal-delay': 1 }}>Proyectos Destacados</h2>
        <p className="projects-subtitle" data-reveal style={{ '--reveal-delay': 2 }}>
          Una selección de sitios que diseñé y desarrollé de punta a punta.
        </p>
      </div>

      <div className="carousel-container" data-reveal style={{ '--reveal-delay': 3 }}>
        <button
          type="button"
          className="carousel-btn prev"
          onClick={() => scroll('left')}
          aria-label="Proyectos anteriores"
        >
          &larr;
        </button>

        <div className="projects-carousel" ref={scrollRef}>
          {projectsData && projectsData.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        <button
          type="button"
          className="carousel-btn next"
          onClick={() => scroll('right')}
          aria-label="Siguientes proyectos"
        >
          &rarr;
        </button>

        <div className="carousel-progress" aria-hidden="true">
          <span
            className="carousel-progress-thumb"
            style={{ transform: `translateX(${progress * 100}%)` }}
          />
        </div>
      </div>
    </section>
  );
}