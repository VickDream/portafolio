import { useState, useEffect, useRef } from 'react';
import '../styles/Hero.css';

const words = ["Desarrollador Front-End", "Diseñador Gráfico"];

export default function Hero({ onScrollToProjects, onNext }) {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);
  const [loaded, setLoaded] = useState(false);

  // Estado para el efecto interactivo de la foto (Easter egg al hacer clic)
  const [isGlitchActive, setIsGlitchActive] = useState(false);
  const glitchTimer = useRef(null);

  // Entrada del hero: dispara el stagger sin esperar al observer
  useEffect(() => {
    const frame = requestAnimationFrame(() => setLoaded(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  // Si el usuario prefiere menos movimiento, mostramos el rol completo
  const prefersReducedMotion =
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  useEffect(() => {
    if (prefersReducedMotion) return;

    const fullText = words[currentWordIndex];
    let timer;

    if (!isDeleting) {
      if (currentText.length < fullText.length) {
        timer = setTimeout(() => {
          setCurrentText(fullText.substring(0, currentText.length + 1));
        }, typingSpeed);
      } else {
        timer = setTimeout(() => {
          setIsDeleting(true);
          setTypingSpeed(100);
        }, 2000);
      }
    } else if (currentText.length > 0) {
      timer = setTimeout(() => {
        setCurrentText(fullText.substring(0, currentText.length - 1));
      }, typingSpeed);
    } else {
      timer = setTimeout(() => {
        setIsDeleting(false);
        setCurrentWordIndex((prev) => (prev + 1) % words.length);
        setTypingSpeed(150);
      }, 0);
    }

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, typingSpeed, prefersReducedMotion]);

  const handleImageClick = () => {
    setIsGlitchActive(true);
    clearTimeout(glitchTimer.current);
    glitchTimer.current = setTimeout(() => setIsGlitchActive(false), 800); // Duración del efecto interactivo
  };

  useEffect(() => () => clearTimeout(glitchTimer.current), []);

  return (
    <section id="hero" className={`full-section hero-section ${loaded ? 'active is-loaded' : ''}`}>
      <div className="hero-container">

        {/* Columna Izquierda: Textos y botones */}
        <div className="hero-text-content">
          <span className="hero-subtitle">
            <span className="hero-status-dot" aria-hidden="true" />
            Hola, mi nombre es
          </span>

          <h1 className="hero-title">Víctor Mosqueda</h1>

          <p className="hero-description">
            <span className="hero-role">{prefersReducedMotion ? words[0] : currentText}</span>
            <span className="typing-cursor" aria-hidden="true">|</span>
          </p>

          <p className="hero-pitch">
            Construyo interfaces que se sienten simples: código limpio por dentro,
            diseño cuidado por fuera.
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="hero-btn hero-btn-primary"
              onClick={onScrollToProjects}
            >
              <span>Ver Proyectos</span>
              <span className="hero-btn-arrow" aria-hidden="true">&rarr;</span>
            </button>
            <a href="#contacto" className="hero-btn hero-btn-ghost">Hablemos</a>
          </div>
        </div>

        {/* Columna Derecha: Foto con halo y toque interactivo */}
        <div className="hero-image-content">
          <div
            className={`hero-img-wrapper ${isGlitchActive ? 'interactive-pulse' : ''}`}
            onClick={handleImageClick}
            title="¡Haz clic!"
          >
            <span className="hero-img-halo" aria-hidden="true" />
            <span className="hero-img-ring" aria-hidden="true" />
            <img
              src="me.webp"
              alt="Víctor Mosqueda"
              className="hero-img"
              width="420"
              height="420"
              fetchPriority="high"
            />
            <div className="hero-img-fade" aria-hidden="true" />
          </div>
        </div>

      </div>

      {/* Indicador de scroll: ahora con contraste real */}
      <button
        type="button"
        className="scroll-indicator"
        onClick={onNext}
        aria-label="Bajar a la siguiente sección"
      >
        <span>Desliza para explorar</span>
        <div className="scroll-mouse">
          <div className="scroll-wheel" />
        </div>
      </button>
    </section>
  );
}