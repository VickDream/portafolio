import { FaGithub, FaInstagram } from "react-icons/fa";
import "../styles/Socials.css";

export default function Socials() {
  return (
    <section id="socials" className="full-section socials-section">
      <div
        className="socials-content-wrapper"
        data-reveal
        style={{ "--reveal-delay": 0 }}
      >
        <span className="socials-eyebrow">04 — Contacto</span>

        <h2 className="socials-title">Conectemos</h2>
        <p className="socials-subtitle">
          ¿Tienes algún proyecto en mente? Hablemos. Respondo rápido y sin
          rodeos.
        </p>

        <a
          className="socials-cta"
          href="https://www.instagram.com/victorwosqueda/"
          target="_blank"
          rel="noreferrer"
        >
          <span className="socials-cta-dot" aria-hidden="true" />
          Escríbeme
          <span aria-hidden="true">&rarr;</span>
        </a>

        <div className="socials-divider" aria-hidden="true">
          <span>o sígueme en</span>
        </div>

        <div className="social-links">
          <a
            href="https://github.com/VickDream"
            target="_blank"
            rel="noreferrer"
            className="social-btn github"
            aria-label="GitHub"
            title="GitHub"
          >
            <span className="icon-box">
              <FaGithub />
            </span>
          </a>

          <a
            href="https://www.instagram.com/victorwosqueda/"
            target="_blank"
            rel="noreferrer"
            className="social-btn instagram"
            aria-label="Instagram"
            title="Instagram"
          >
            <span className="icon-box">
              <FaInstagram />
            </span>
          </a>
        </div>
      </div>

      <footer className="portfolio-footer">
        <span>© {new Date().getFullYear()} VickMetadeth</span>
        <span className="portfolio-footer-sep" aria-hidden="true">
          ·
        </span>
        <span>Diseñado y construido con intención</span>
      </footer>
    </section>
  );
}
