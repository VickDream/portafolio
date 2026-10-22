import { useRef } from 'react';
import '../styles/About.css';

const SKILLS = [
  'Front-End',
  'UX/UI',
  'Clean Code',
  'Diseño Responsivo',
  'Animaciones',
  'Accesibilidad',
  'React',
  'CSS Moderno',
];

export default function About() {
  const cardRef = useRef(null);

  // Spotlight: la luz sigue al puntero. Se escribe en variables CSS
  // para no provocar re-render de React en cada movimiento.
  const handleMouseMove = (event) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    el.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  };

  return (
    <section id="about" className="full-section about-section">
      <div className="about-content" ref={cardRef} onMouseMove={handleMouseMove}>

        <div className="about-text">
          <span className="about-eyebrow" data-reveal style={{ '--reveal-delay': 0 }}>
            01 — Sobre mí
          </span>

          <h2 data-reveal style={{ '--reveal-delay': 1 }}>Sobre Mí</h2>

          <p data-reveal style={{ '--reveal-delay': 2 }}>
            Desarrollador con una fuerte sensibilidad hacia el diseño y la experiencia de usuario.
            Me apasiona construir soluciones digitales que no solo funcionen con precisión bajo el capó,
            sino que también se sientan intuitivas, limpias y agradables de usar.
          </p>

          <p className="about-highlight" data-reveal style={{ '--reveal-delay': 3 }}>
            Disfruto cerrando la brecha entre la lógica del código y la estética visual
            para crear productos funcionales que realmente conecten con las personas.
          </p>

          <div className="about-skills" data-reveal style={{ '--reveal-delay': 4 }}>
            {SKILLS.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </div>

        {/* Marquesina: refuerza las especialidades sin ocupar más altura */}
        <div className="about-marquee" aria-hidden="true">
          <div className="about-marquee-track">
            {[...SKILLS, 'Diseño con intención'].map((skill) => (
              <span key={`a-${skill}`}>{skill}</span>
            ))}
            {[...SKILLS, 'Diseño con intención'].map((skill) => (
              <span key={`b-${skill}`}>{skill}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}