import '../styles/SectionNav.css';

const LABELS = {
  hero: 'Inicio',
  about: 'Sobre mí',
  experience: 'Trayectoria',
  projects: 'Proyectos',
  design: 'Diseño',
  socials: 'Contacto',
};

/**
 * Riel de navegación lateral. Da orientación (la persona siempre sabe dónde está)
 * y una salida rápida a cualquier sección sin tener que scrollear 5 pantallas.
 * Aparece sólo cuando se ha salido del hero para no competir con él.
 */
export default function SectionNav({ sections, active, visible, onNavigate }) {
  return (
    <nav
      className={`section-nav ${visible ? 'is-visible' : ''}`}
      aria-label="Navegación de secciones"
    >
      <div className="section-nav-inner">
        {sections.map((id, index) => (
          <button
            key={id}
            type="button"
            className={`section-nav-dot ${active === id ? 'is-active' : ''}`}
            onClick={() => onNavigate(id)}
            aria-label={`Ir a ${LABELS[id]}`}
            aria-current={active === id ? 'true' : undefined}
            title={`${LABELS[id]}  ·  Tecla ${index + 1}`}
          >
            <span className="section-nav-ring" aria-hidden="true" />
            <span className="section-nav-label">{LABELS[id]}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
