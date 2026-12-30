import { useCallback, useEffect, useRef, useState } from "react";
import { graphicDesignsData } from "../data/proyects";
import useTilt from "../hooks/useTilt";
import "../styles/GraphicDesign.css";

function GraphicCard({ design, onSelect }) {
  const cardRef = useRef(null);
  const tilt = useTilt();

  const handleMouseMove = (e) =>
    tilt.onMouseMove(cardRef, e, { max: 8, scale: 1.03 });
  const handleMouseLeave = () => tilt.onMouseLeave(cardRef);

  return (
    <div
      ref={cardRef}
      className="gd-card"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(design)}
      tabIndex={0}
      role="button"
      aria-label={`Ver detalles de ${design.title}`}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(design);
        }
      }}
    >
      <div
        className="gd-card-bg"
        style={{ backgroundImage: `url(/${design.img})` }}
      />
      <div className="gd-card-overlay" />
      <div className="gd-card-badge">{design.category}</div>
      <div className="gd-card-content">
        <span className="gd-card-year">{design.year}</span>
        <h3>{design.title}</h3>
        <span className="gd-card-action">Expandir diseño 🔍</span>
      </div>
    </div>
  );
}

export default function GraphicDesign() {
  const scrollRef = useRef(null);
  const [selectedDesign, setSelectedDesign] = useState(null);
  const [progress, setProgress] = useState(0);

  const scroll = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.querySelector(".gd-card");
    const step = card ? card.offsetWidth + 24 : 320;
    el.scrollBy({
      left: direction === "left" ? -step : step,
      behavior: "smooth",
    });
  };

  const updateProgress = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const value = max > 0 ? el.scrollLeft / max : 0;
    setProgress(value);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    updateProgress();
    el.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => {
      el.removeEventListener("scroll", updateProgress);
      window.removeEventListener("resize", updateProgress);
    };
  }, [updateProgress]);

  // Cierra el modal con la tecla ESC
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedDesign(null);
    };
    if (selectedDesign) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedDesign]);

  return (
    <section id="design" className="full-section gd-section">
      <div className="gd-header">
        <span
          className="gd-eyebrow"
          data-reveal
          style={{ "--reveal-delay": 0 }}
        >
          04 — Creatividad
        </span>
        <h2 data-reveal style={{ "--reveal-delay": 1 }}>
          Diseño Gráfico
        </h2>
        <p className="gd-subtitle" data-reveal style={{ "--reveal-delay": 2 }}>
          Poster art, branding e identidad visual elaborados con intención
          estética y comunicación clara.
        </p>
      </div>

      <div
        className="gd-carousel-container"
        data-reveal
        style={{ "--reveal-delay": 3 }}
      >
        <button
          type="button"
          className="carousel-btn prev"
          onClick={() => scroll("left")}
          aria-label="Diseños anteriores"
        >
          &larr;
        </button>

        <div className="gd-carousel" ref={scrollRef}>
          {graphicDesignsData &&
            graphicDesignsData.map((item) => (
              <GraphicCard
                key={item.id}
                design={item}
                onSelect={setSelectedDesign}
              />
            ))}
        </div>

        <button
          type="button"
          className="carousel-btn next"
          onClick={() => scroll("right")}
          aria-label="Siguientes diseños"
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

      {/* POPUP / MODAL FLUIDO */}
      {selectedDesign && (
        <div
          className="gd-modal-backdrop"
          onClick={() => setSelectedDesign(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="gd-modal-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="gd-modal-close"
              onClick={() => setSelectedDesign(null)}
              aria-label="Cerrar modal"
            >
              &times;
            </button>
            <div className="gd-modal-img-wrapper">
              <img src={`/${selectedDesign.img}`} alt={selectedDesign.title} />
            </div>
            <div className="gd-modal-info">
              <span className="gd-modal-cat">
                {selectedDesign.category} · {selectedDesign.year}
              </span>
              <h3>{selectedDesign.title}</h3>
              <p>{selectedDesign.description}</p>
              <div className="gd-modal-tags">
                {selectedDesign.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
