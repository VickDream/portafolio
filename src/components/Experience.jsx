import '../styles/Experience.css';

const STEPS = [
  {
    date: '2023',
    title: 'Primeros Pasos en la Web',
    description: 'Descubrí HTML, CSS y JavaScript. Construí mis primeros sitios estáticos.',
    tags: ['HTML5', 'CSS3', 'JavaScript'],
  },
  {
    date: '2024',
    title: 'El Salto a React',
    description: 'Adopté React para interfaces dinámicas. Aprendí componentes, props y estados.',
    tags: ['React', 'Vite', 'Git'],
  },
  {
    date: 'Actualidad',
    title: 'Enfoque en UX/UI y Rendimiento',
    description: 'Optimizo imágenes, animaciones y estructura de código para una web más rápida.',
    tags: ['UX/UI', 'Optimización', 'WebP'],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="full-section experience-section">
      <div className="timeline-container">

        <div className="timeline-header">
          <span className="timeline-eyebrow" data-reveal style={{ '--reveal-delay': 0 }}>
            02 — Trayectoria
          </span>
          <h2 data-reveal style={{ '--reveal-delay': 1 }}>Mi Trayectoria</h2>
          <p data-reveal style={{ '--reveal-delay': 2 }}>De los primeros pasos al código profesional.</p>
        </div>

        <div className="timeline">
          {STEPS.map((step, index) => (
            <div
              className="timeline-item"
              key={step.title}
              data-reveal
              style={{ '--reveal-delay': index + 3 }}
            >
              <div className="timeline-dot"></div>
              <div className="timeline-content">
                <span className="timeline-date">{step.date}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <div className="timeline-tags">
                  {step.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}