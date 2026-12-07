
import { useEffect, useState } from 'react';

import {
  AppProvider,
  useApp,
} from './context/AppContext';

import { ThemeProvider } from './context/ThemeContext';
import { UIProvider } from './context/UIContext';

import { ToastContainer } from './components/common';

import { HeroSection } from './sections/hero';
import { ProfileSection } from './sections/profile';
import { ProjectsSection } from './sections/projects';
import { ExperienceSection } from './sections/experience';
import { StackSection } from './sections/stack';
import { FundamentalsSection } from './sections/fundamentals';
import { BlogSection } from './sections/blog';
import { ContactSection } from './sections/contact';

import {
  ArrowUpRight,
  ArrowUp,
  Menu,
  X,
  Code2,
  
  Mail,
} from 'lucide-react';

// Estilos globales del footer
import './styles/footer.css';

/**
 * AppContent
 *
 * Contenido principal de DevBlog.
 *
 * Responsabilidades:
 * - Inicializar la aplicación.
 * - Renderizar el header fijo.
 * - Gestionar la navegación.
 * - Renderizar las secciones principales.
 * - Mostrar el footer global.
 * - Gestionar las notificaciones.
 */
function AppContent() {
  const { initializeApp } = useApp();

  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('main-content');

  const currentYear = new Date().getFullYear();

  // Inicialización
  useEffect(() => {
    initializeApp();
  }, [initializeApp]);

  // Detectar scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  // Detectar sección visible
  useEffect(() => {
    const sectionIds = [
      'main-content',
      'profile',
      'projects',
      'experience',
      'stack',
      'fundamentals',
      'blog',
      'contact',
    ];

    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              b.intersectionRatio - a.intersectionRatio,
          );

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-20% 0px -65% 0px',
        threshold: [0, 0.1, 0.25, 0.5],
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  // Controlar scroll del menú móvil
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // Cerrar menú
  const closeMenu = () => {
    setMenuOpen(false);
  };

  // Navegación
  const navigationItems = [
    { label: 'Inicio', href: '#main-content', id: 'main-content' },
    { label: 'Sobre mí', href: '#profile', id: 'profile' },
    { label: 'Proyectos', href: '#projects', id: 'projects' },
    { label: 'Experiencia', href: '#experience', id: 'experience' },
    { label: 'Stack', href: '#stack', id: 'stack' },
    { label: 'Fundamentos', href: '#fundamentals', id: 'fundamentals' },
    { label: 'Blog', href: '#blog', id: 'blog' },
  ];

  return (
    <>
      {/* ==========================================
          ESTILOS DEL HEADER
      ========================================== */}

      <style>{`
        .app-header {
          --header-primary: var(--primary, #B2E85A);
          --header-black: var(--black, #111111);
          --header-surface: var(--surface, #F4F3EF);

          position: fixed;
          top: 0;
          left: 0;
          z-index: 9999;
          width: 100%;
          padding: 16px 24px;
          pointer-events: none;
          transition: padding 0.25s ease;
        }

        .app-header *,
        .app-header *::before,
        .app-header *::after {
          box-sizing: border-box;
        }

        .app-header-container {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          width: min(1400px, 100%);
          min-height: 72px;
          margin: 0 auto;
          padding: 11px 17px;
          background: var(--header-surface);
          border: 2px solid var(--header-black);
          box-shadow: 6px 6px 0 var(--header-black);
          pointer-events: auto;
          transition: all 0.25s ease;
        }

        .app-header-scrolled {
          padding-top: 9px;
          padding-bottom: 9px;
        }

        .app-header-scrolled .app-header-container {
          min-height: 64px;
          box-shadow: 4px 4px 0 var(--header-black);
        }

        /* LOGO */

        .app-header-brand {
          display: flex;
          align-items: center;
          gap: 12px;
          flex-shrink: 0;
          color: var(--header-black);
          text-decoration: none;
        }

        .app-header-logo {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 45px;
          height: 45px;
          background: var(--header-primary);
          border: 2px solid var(--header-black);
          box-shadow: 3px 3px 0 var(--header-black);
          transition: transform 0.2s ease;
        }

        .app-header-brand:hover .app-header-logo {
          transform: rotate(-8deg);
        }

        .app-header-logo-dot {
          position: absolute;
          top: -5px;
          right: -5px;
          width: 11px;
          height: 11px;
          background: #F77F98;
          border: 2px solid var(--header-black);
        }

        .app-header-brand-text {
          display: flex;
          flex-direction: column;
          gap: 3px;
        }

        .app-header-brand-text strong {
          font-size: 22px;
          font-weight: 950;
          line-height: 1;
          letter-spacing: -1px;
        }

        .app-header-brand-text strong span {
          color: #82B934;
        }

        .app-header-brand-text small {
          color: #777;
          font-size: 8px;
          font-weight: 900;
          letter-spacing: 1px;
        }

        /* NAVEGACIÓN */

        .app-header-nav {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 3px;
          padding: 5px;
          background: #EAE9E4;
          border: 1px solid #11111120;
        }

        .app-header-link {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 11px 12px;
          color: #555;
          font-size: 11px;
          font-weight: 850;
          text-decoration: none;
          white-space: nowrap;
          transition: all 0.2s ease;
        }

        .app-header-link:hover {
          color: var(--header-black);
          background: white;
        }

        .app-header-link.active {
          color: var(--header-black);
          background: var(--header-primary);
          box-shadow: 2px 2px 0 var(--header-black);
        }

        .app-header-link-indicator {
          position: absolute;
          top: 4px;
          right: 5px;
          width: 5px;
          height: 5px;
          background: var(--header-black);
          border-radius: 50%;
        }

        /* ACCIONES */

        .app-header-actions {
          display: flex;
          align-items: center;
          gap: 13px;
          flex-shrink: 0;
        }

        .app-header-availability {
          display: flex;
          align-items: center;
          gap: 7px;
          color: #444;
          font-size: 9px;
          font-weight: 900;
          letter-spacing: 0.5px;
        }

        .app-header-availability span {
          width: 8px;
          height: 8px;
          background: #82C943;
          border: 1px solid var(--header-black);
          border-radius: 50%;
        }

        .app-header-contact {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
          padding: 13px 16px;
          background: var(--header-black);
          color: white;
          border: 2px solid var(--header-black);
          font-size: 10px;
          font-weight: 950;
          text-decoration: none;
          transition: all 0.2s ease;
        }

        .app-header-contact:hover {
          background: var(--header-primary);
          color: var(--header-black);
          transform: translate(-2px, -2px);
          box-shadow: 3px 3px 0 var(--header-black);
        }

        /* MENÚ MÓVIL */

        .app-header-menu-button {
          display: none;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          padding: 0;
          background: var(--header-primary);
          color: var(--header-black);
          border: 2px solid var(--header-black);
          box-shadow: 3px 3px 0 var(--header-black);
          cursor: pointer;
        }

        .app-mobile-menu {
          position: fixed;
          inset: 0;
          z-index: -1;
          overflow-y: auto;
          background: var(--header-surface);
          opacity: 0;
          visibility: hidden;
          pointer-events: none;
          transition: all 0.25s ease;
        }

        .app-mobile-menu-open {
          opacity: 1;
          visibility: visible;
          pointer-events: auto;
        }

        .app-mobile-menu-inner {
          display: flex;
          flex-direction: column;
          min-height: 100%;
          padding: 120px 25px 35px;
        }

        .app-mobile-heading {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 22px;
          color: var(--header-black);
          font-size: 12px;
          font-weight: 950;
          letter-spacing: 1.5px;
        }

        .app-mobile-links {
          display: flex;
          flex-direction: column;
          border-top: 2px solid var(--header-black);
        }

        .app-mobile-links a {
          display: grid;
          grid-template-columns: 38px 1fr 25px;
          align-items: center;
          gap: 12px;
          padding: 18px 10px;
          color: var(--header-black);
          border-bottom: 1px solid #11111130;
          font-size: 21px;
          font-weight: 950;
          text-decoration: none;
          transition: all 0.2s ease;
        }

        .app-mobile-links a:hover,
        .app-mobile-links a.active {
          padding-left: 18px;
          background: var(--header-primary);
        }

        .app-mobile-number {
          color: #999;
          font-size: 11px;
        }

        .app-mobile-contact {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-top: 30px;
          padding: 18px;
          background: var(--header-primary);
          color: var(--header-black);
          border: 2px solid var(--header-black);
          box-shadow: 5px 5px 0 var(--header-black);
          font-size: 13px;
          font-weight: 950;
          text-decoration: none;
        }

        .app-mobile-footer {
          margin-top: auto;
          padding-top: 40px;
          color: #888;
          font-size: 10px;
          font-weight: 900;
        }

        /* RESPONSIVE */

        @media (max-width: 1150px) {
          .app-header-container {
            gap: 10px;
          }

          .app-header-link {
            padding: 10px 8px;
            font-size: 10px;
          }

          .app-header-availability {
            display: none;
          }
        }

        @media (max-width: 900px) {
          .app-header {
            padding: 12px 15px;
          }

          .app-header-nav,
          .app-header-actions {
            display: none;
          }

          .app-header-menu-button {
            display: flex;
          }

          .app-header-container {
            min-height: 66px;
          }
        }

        @media (max-width: 480px) {
          .app-header {
            padding: 9px 12px;
          }

          .app-header-container {
            min-height: 61px;
            padding: 8px 11px;
          }

          .app-header-logo {
            width: 40px;
            height: 40px;
          }

          .app-header-brand-text strong {
            font-size: 20px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .app-header *,
          .app-mobile-menu * {
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {/* ==========================================
          ACCESIBILIDAD
      ========================================== */}

      <a className="skip-link" href="#main-content">
        Saltar al contenido principal
      </a>

      {/* ==========================================
          HEADER FIJO NEO-BRUTALISTA
      ========================================== */}

      <header
        className={`app-header ${scrolled ? 'app-header-scrolled' : ''}`}
      >
        <div className="app-header-container">

          {/* Marca */}
          <a
            href="#main-content"
            className="app-header-brand"
            onClick={closeMenu}
            aria-label="Isaí Reyes - Inicio"
          >
            <div className="app-header-logo">
              <Code2 size={23} strokeWidth={2.8} />
              <span className="app-header-logo-dot" />
            </div>

            <div className="app-header-brand-text">
              <strong>
                ISAÍ<span>.</span>
              </strong>
              <small>FULL STACK DEVELOPER</small>
            </div>
          </a>

          {/* Navegación desktop */}
          <nav
            className="app-header-nav"
            aria-label="Navegación principal"
          >
            {navigationItems.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`app-header-link ${isActive ? 'active' : ''}`}
                  aria-current={isActive ? 'location' : undefined}
                >
                  {item.label}

                  {isActive && (
                    <span className="app-header-link-indicator" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Acciones */}
          <div className="app-header-actions">

            <div className="app-header-availability">
              <span />
              DISPONIBLE
            </div>

            <a
              href="#contact"
              className="app-header-contact"
            >
              HABLEMOS
              <ArrowUpRight size={17} />
            </a>

          </div>

          {/* Botón menú móvil */}
          <button
            type="button"
            className="app-header-menu-button"
            onClick={() => setMenuOpen((previous) => !previous)}
            aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={menuOpen}
            aria-controls="app-mobile-menu"
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>

          {/* Menú móvil */}
          <div
            id="app-mobile-menu"
            className={`app-mobile-menu ${
              menuOpen ? 'app-mobile-menu-open' : ''
            }`}
            aria-hidden={!menuOpen}
            inert={!menuOpen}
          >
            <div className="app-mobile-menu-inner">

              <div className="app-mobile-heading">
                NAVEGACIÓN
                <Code2 size={20} />
              </div>

              <nav
                className="app-mobile-links"
                aria-label="Navegación móvil"
              >
                {navigationItems.map((item, index) => (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={closeMenu}
                    className={
                      activeSection === item.id ? 'active' : ''
                    }
                  >
                    <span className="app-mobile-number">
                      0{index + 1}
                    </span>

                    <span>{item.label}</span>

                    <ArrowUpRight size={20} />
                  </a>
                ))}
              </nav>

              <a
                href="#contact"
                className="app-mobile-contact"
                onClick={closeMenu}
              >
                ¿TRABAJAMOS JUNTOS?
                <ArrowUpRight size={20} />
              </a>

              <div className="app-mobile-footer">
                ISAÍ REYES © {currentYear}
              </div>

            </div>
          </div>

        </div>
      </header>

      {/* ==========================================
          CONTENIDO PRINCIPAL
      ========================================== */}

      <main id="main-content" className="app-main">

        <HeroSection />

        <ProfileSection />

        <ProjectsSection />

        <ExperienceSection />

        <StackSection />

        <FundamentalsSection />

        <BlogSection />

        <ContactSection />

      </main>

      {/* ==========================================
          FOOTER NEO-BRUTALISTA
      ========================================== */}

      <footer className="neo-footer">

        <div
          className="neo-footer-decoration neo-footer-decoration-one"
          aria-hidden="true"
        >
          +
        </div>

        <div
          className="neo-footer-decoration neo-footer-decoration-two"
          aria-hidden="true"
        >
          *
        </div>

        <div className="neo-footer-container">

          {/* Presentación */}
          <div className="neo-footer-top">

            <div>
              <div className="neo-footer-tag">
                ✦ FIN DEL RECORRIDO
              </div>

              <h2 className="neo-footer-title">
                Sigamos
                <br />
                construyendo<span>.</span>
              </h2>

              <p className="neo-footer-description">
                Transformando ideas en soluciones digitales,
                una línea de código a la vez.
              </p>
            </div>

            <div className="neo-footer-cta">

              <a
                href="mailto:TU_CORREO"
                className="neo-footer-button"
              >
                HABLEMOS DE TU PROYECTO
                <span aria-hidden="true">↗</span>
              </a>

              <div className="neo-footer-status">
                <span aria-hidden="true" />
                Desarrollador Full Stack
              </div>

            </div>

          </div>

          {/* Información y navegación */}
          <div className="neo-footer-grid">

            {/* Identidad */}
            <div className="neo-footer-column">

              <div className="neo-footer-brand">

                <div className="neo-footer-logo">
                  &lt;/&gt;
                </div>

                <strong>
                  ISAÍ REYES<span>.</span>
                </strong>

              </div>

              <p className="neo-footer-text">
                Desarrollador enfocado en backend,
                arquitectura de software y experiencias
                digitales.
              </p>

            </div>

            {/* Navegación */}
            <div className="neo-footer-column">

              <h3 className="neo-footer-heading">
                Explorar
              </h3>

              <nav
                className="neo-footer-links"
                aria-label="Navegación del footer"
              >
                <a href="#main-content">Inicio</a>
                <a href="#profile">Sobre mí</a>
                <a href="#projects">Proyectos</a>
                <a href="#experience">Experiencia</a>
                <a href="#stack">Tecnologías</a>
                <a href="#blog">Blog</a>
                <a href="#contact">Contacto</a>
              </nav>

            </div>

            {/* Redes sociales */}
            <div className="neo-footer-column">

              <h3 className="neo-footer-heading">
                Conecta
              </h3>

              <div className="neo-footer-links">

                <a
                  href="https://github.com/isairey"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                   GitHub ↗
                </a>

                <a
                  href="TU_LINKEDIN"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  LinkedIn ↗
                </a>

                <a href="mailto:TU_CORREO">
                  <Mail size={15} /> Correo electrónico ↗
                </a>

              </div>

            </div>

            {/* Especialidades */}
            <div className="neo-footer-column">

              <h3 className="neo-footer-heading">
                Especialidades
              </h3>

              <div className="neo-footer-tech">
                {[
                  'Java',
                  'Spring Boot',
                  'React',
                  'TypeScript',
                  'Python',
                  'PostgreSQL',
                  'Docker',
                  'Machine Learning',
                ].map((technology) => (
                  <span key={technology}>
                    {technology}
                  </span>
                ))}
              </div>

            </div>

          </div>

          {/* Texto decorativo */}
          <div
            className="neo-footer-marquee"
            aria-hidden="true"
          >
            <p>
              BUILD • CREATE • INNOVATE • BUILD • CREATE
            </p>
          </div>

          {/* Copyright */}
          <div className="neo-footer-bottom">

            <p>
              © {currentYear} ISAÍ REYES.
              TODOS LOS DERECHOS RESERVADOS.
            </p>

            <p>
              HECHO CON{' '}
              <span className="neo-footer-heart">♥</span>
              {' '}Y MUCHO CÓDIGO.
            </p>

            <a
              href="#main-content"
              className="neo-footer-up"
              aria-label="Volver al inicio"
              title="Volver al inicio"
            >
              <ArrowUp size={20} />
            </a>

          </div>

        </div>

      </footer>

      {/* ==========================================
          NOTIFICACIONES GLOBALES
      ========================================== */}

      <ToastContainer />

    </>
  );
}

/**
 * App
 *
 * Componente raíz de DevBlog.
 *
 * Gestiona los proveedores globales:
 * - AppProvider
 * - ThemeProvider
 * - UIProvider
 */
function App() {
  return (
    <AppProvider>
      <ThemeProvider>
        <UIProvider>
          <AppContent />
        </UIProvider>
      </ThemeProvider>
    </AppProvider>
  );
}

export default App;
