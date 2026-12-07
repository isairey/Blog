
import {
  ArrowDownRight,
  ArrowRight,
  BookOpen,
  Code2,
 
  Sparkles,
  Terminal,
} from 'lucide-react';

import './BlogSection.css';

import BlogFeatured from './components/BlogFeatured';
import BlogFilters from './components/BlogFilters';
import BlogGrid from './components/BlogGrid';

export default function BlogSection() {
  return (
    <section
      id="blog"
      className="blog-section"
      aria-labelledby="blog-section-title"
    >
      <div className="blog-section__container">

        {/* =====================================
            SECTION HEADER
        ====================================== */}

        <header className="blog-section__header">

          <div className="blog-section__header-top">
            <div className="blog-section__eyebrow">
              <span className="blog-section__eyebrow-icon">
                <BookOpen size={15} />
              </span>

              <span>Blog & Knowledge</span>

              <span className="blog-section__eyebrow-dot" />
              <span className="blog-section__eyebrow-status">
                Compartiendo conocimiento
              </span>
            </div>

            <span className="blog-section__section-number">
              03 <span>/</span> KNOWLEDGE
            </span>
          </div>

          <div className="blog-section__hero-content">

            <div className="blog-section__heading">
              <span className="blog-section__pretitle">
                IDEAS QUE SE CONVIERTEN EN CÓDIGO
              </span>

              <h2
                id="blog-section-title"
                className="blog-section__title"
              >
                Ideas, experiencias
                <br />
                y <span className="blog-section__title-highlight">
                  aprendizajes.
                </span>
              </h2>

              <p className="blog-section__description">
                Un espacio donde comparto conocimientos, experimentos,
                soluciones técnicas y experiencias construyendo software.
                Porque aprender también significa compartir.
              </p>

              <a
                href="#blog-articles"
                className="blog-section__explore-link"
              >
                <span>Explorar artículos</span>
                <ArrowDownRight size={18} />
              </a>
            </div>

            <div
              className="blog-section__visual"
              aria-hidden="true"
            >
              <div className="blog-section__visual-card">
                <div className="blog-section__visual-topbar">
                  <div className="blog-section__visual-dots">
                    <span />
                    <span />
                    <span />
                  </div>

                  <span>DEV_NOTES.TS</span>
                </div>

                <div className="blog-section__visual-code">
                  <span className="blog-section__code-line">
                    <span className="blog-section__code-number">01</span>
                    <span className="blog-section__code-purple">
                      const
                    </span>
                    {' '}knowledge =
                  </span>

                  <span className="blog-section__code-line">
                    <span className="blog-section__code-number">02</span>
                    {'  '}
                    <span className="blog-section__code-green">
                      learn()
                    </span>
                    ;
                  </span>

                  <span className="blog-section__code-line">
                    <span className="blog-section__code-number">03</span>
                    {'  '}
                    <span className="blog-section__code-purple">
                      while
                    </span>
                    {' (building) {'}
                  </span>

                  <span className="blog-section__code-line">
                    <span className="blog-section__code-number">04</span>
                    {'    '}
                    <span className="blog-section__code-green">
                      share()
                    </span>
                    ;
                  </span>

                  <span className="blog-section__code-line">
                    <span className="blog-section__code-number">05</span>
                    {'  }'}
                  </span>
                </div>

                <div className="blog-section__visual-footer">
                  <Terminal size={13} />
                  <span>Always learning, always building.</span>
                  <span className="blog-section__visual-cursor" />
                </div>
              </div>

              <div className="blog-section__visual-sticker">
                <Sparkles size={20} />
                <span>KEEP<br />BUILDING</span>
              </div>

              <div className="blog-section__visual-symbol">
                {'</>'}
              </div>

              <div className="blog-section__visual-square" />
            </div>
          </div>

          <div className="blog-section__header-bottom">
            <span>DESARROLLO · TECNOLOGÍA · APRENDIZAJE</span>

            <div className="blog-section__header-bottom-line" />

            <Code2 size={19} />
          </div>
        </header>

        {/* =====================================
            FEATURED ARTICLE
        ====================================== */}

        <section
          className="blog-section__featured"
          aria-labelledby="blog-featured-title"
        >
          <div className="blog-section__block-heading">
            <div className="blog-section__block-heading-left">
              <span className="blog-section__section-tag">
                <Sparkles size={13} />
                SELECCIÓN EDITORIAL
              </span>

              <h3
                id="blog-featured-title"
                className="blog-section__block-title"
              >
                Artículo destacado
                <span>.</span>
              </h3>
            </div>

            <span className="blog-section__block-index">
              FEATURED / 01
            </span>
          </div>

          <div className="blog-section__featured-content">
            <BlogFeatured />
          </div>
        </section>

        {/* =====================================
            ARTICLES
        ====================================== */}

        <section
          id="blog-articles"
          className="blog-section__articles"
          aria-labelledby="blog-articles-title"
        >
          <div className="blog-section__articles-header">

            <div className="blog-section__articles-heading">
              <span className="blog-section__section-tag blog-section__section-tag--green">
                <BookOpen size={13} />
                BIBLIOTECA DE CONOCIMIENTO
              </span>

              <h3
                id="blog-articles-title"
                className="blog-section__subtitle"
              >
                Ideas para explorar
                <span>.</span>
              </h3>

              <p className="blog-section__articles-description">
                Tutoriales, aprendizajes y experiencias desde el mundo
                del desarrollo de software.
              </p>
            </div>

            <div className="blog-section__articles-decoration">
              <span>READ</span>
              <span>LEARN</span>
              <span>BUILD</span>
            </div>
          </div>

          {/* Filters */}

          <div className="blog-section__filters">
            <BlogFilters />
          </div>

          {/* Article Grid */}

          <div className="blog-section__grid">
            <BlogGrid />
          </div>
        </section>

        {/* =====================================
            FOOTER CTA
        ====================================== */}

        <footer className="blog-section__footer">

          <div className="blog-section__footer-decoration">
            <Code2 size={42} strokeWidth={1.5} />
          </div>

          <div className="blog-section__footer-content">
            <span className="blog-section__footer-eyebrow">
              EL APRENDIZAJE NO TERMINA AQUÍ
            </span>

            <h3 className="blog-section__footer-title">
              Aprender, construir
              <br />
              y <span>compartir.</span>
            </h3>

            <p className="blog-section__footer-description">
              Cada proyecto representa una oportunidad para aprender
              algo nuevo, resolver problemas y compartirlo con la comunidad.
            </p>
          </div>

          <a
            href="https://github.com/isairey"
            target="_blank"
            rel="noopener noreferrer"
            className="blog-section__footer-link"
            aria-label="Explorar mis proyectos en GitHub"
          >
           
            <span>Explorar proyectos</span>

            <ArrowRight size={18} />
          </a>

          <span className="blog-section__footer-index">
            END OF SECTION / 03
          </span>
        </footer>

      </div>
    </section>
  );
}

